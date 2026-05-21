import { createHash, randomBytes, randomUUID } from "node:crypto";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import type { AuditInput, AuditResult } from "@/types/audit";

function hashEmail(email: string) {
  return createHash("sha256").update(email.toLowerCase().trim()).digest("hex");
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function saveAudit(result: AuditResult, requestFingerprint: string) {
  const supabase = createSupabaseAdmin();
  const id = randomUUID();
  const confirmationToken = randomBytes(24).toString("hex");

  if (!supabase) {
    return { audit: { ...result, id }, confirmationToken };
  }

  const { error } = await supabase.from("audits").insert({
    id,
    lead_email_hash: hashEmail(result.input.lead.email),
    lead_email: result.input.lead.email,
    lead_name: result.input.lead.name,
    company: result.input.lead.company,
    company_size: result.input.lead.companySize,
    confirmation_token_hash: hashToken(confirmationToken),
    request_fingerprint: requestFingerprint,
    input: result.input,
    result,
    monthly_spend: result.totals.monthlySpend,
    annual_savings: result.totals.annualSavings
  });

  if (error) {
    console.error("Failed to persist audit", error);
    return { audit: { ...result, id }, confirmationToken };
  }

  return { audit: { ...result, id }, confirmationToken };
}

export async function getAudit(id: string): Promise<AuditResult | null> {
  const supabase = createSupabaseAdmin();
  if (!supabase) return null;

  const { data, error } = await supabase.from("audits").select("result").eq("id", id).single();
  if (error) return null;
  return data?.result as AuditResult;
}

export async function countRecentAudits(input: AuditInput, requestFingerprint: string) {
  const supabase = createSupabaseAdmin();
  if (!supabase) return 0;

  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error } = await supabase
    .from("audits")
    .select("id", { count: "exact", head: true })
    .or(`request_fingerprint.eq.${requestFingerprint},lead_email_hash.eq.${hashEmail(input.lead.email)}`)
    .gte("created_at", since);

  if (error) return 0;
  return count ?? 0;
}

export async function confirmLeadEmail(token: string) {
  const supabase = createSupabaseAdmin();
  if (!supabase) return false;

  const { error } = await supabase
    .from("audits")
    .update({ email_confirmed_at: new Date().toISOString() })
    .eq("confirmation_token_hash", hashToken(token))
    .is("email_confirmed_at", null);

  return !error;
}

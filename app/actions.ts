"use server";

import { headers } from "next/headers";
import { auditInputSchema } from "@/lib/validation";
import { generateAuditSummary } from "@/services/ai-summary";
import { runAudit } from "@/services/audit-engine";
import { countRecentAudits, saveAudit } from "@/services/audit-repository";
import { sendConfirmationEmail } from "@/services/email";
import type { AuditResult } from "@/types/audit";

export type AuditActionState =
  | { ok: true; audit: AuditResult }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

async function fingerprintRequest() {
  const headerBag = await headers();
  const ip = headerBag.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const userAgent = headerBag.get("user-agent") ?? "unknown";
  return `${ip}:${userAgent.slice(0, 80)}`;
}

export async function createAudit(payload: unknown): Promise<AuditActionState> {
  const parsed = auditInputSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>
    };
  }

  const requestFingerprint = await fingerprintRequest();
  const recentCount = await countRecentAudits(parsed.data, requestFingerprint);
  if (recentCount >= 8) {
    return {
      ok: false,
      error: "Too many audits were created recently. Please wait a bit before trying again."
    };
  }

  const baseResult = runAudit(parsed.data);
  const summary = await generateAuditSummary(baseResult);
  const { audit, confirmationToken } = await saveAudit({ ...baseResult, summary }, requestFingerprint);
  await sendConfirmationEmail(audit, confirmationToken);

  return { ok: true, audit };
}

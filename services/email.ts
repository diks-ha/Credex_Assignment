import type { AuditResult } from "@/types/audit";

export async function sendConfirmationEmail(audit: AuditResult, token: string) {
  if (!process.env.RESEND_API_KEY || !process.env.NEXT_PUBLIC_APP_URL) return;

  const confirmUrl = `${process.env.NEXT_PUBLIC_APP_URL}/confirm/${token}`;
  const auditUrl = `${process.env.NEXT_PUBLIC_APP_URL}/audit/${audit.id}`;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "SpendLens <audit@updates.spendlens.ai>",
        to: audit.input.lead.email,
        subject: `Confirm your ${audit.input.lead.company} AI spend audit`,
        html: `
          <p>Hi ${audit.input.lead.name},</p>
          <p>Your AI spend audit is ready. Confirm your email to keep receiving the saved link and follow-up checklist.</p>
          <p><a href="${confirmUrl}">Confirm email</a></p>
          <p>Audit link: <a href="${auditUrl}">${auditUrl}</a></p>
        `
      })
    });
  } catch (error) {
    console.error("Confirmation email failed", error);
  }
}

import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { fallbackSummary } from "@/services/audit-engine";
import type { AuditResult } from "@/types/audit";

export async function generateAuditSummary(result: Omit<AuditResult, "summary">) {
  const fallback = fallbackSummary(result);
  const prompt = [
    "Write one concise executive summary paragraph for an AI spend audit.",
    "Use only the numeric facts provided. Do not invent vendors, prices, or savings.",
    `Company: ${result.input.lead.company}`,
    `Monthly spend: ${result.totals.monthlySpend}`,
    `Estimated annual savings: ${result.totals.annualSavings}`,
    `Waste rate: ${Math.round(result.totals.wasteRate * 100)}%`,
    `Top recommendation: ${result.recommendations[0]?.reason ?? "No major savings recommendation found"}`
  ].join("\n");

  try {
    if (process.env.ANTHROPIC_API_KEY) {
      const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
      const message = await anthropic.messages.create({
        model: process.env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-20241022",
        max_tokens: 140,
        temperature: 0.2,
        messages: [{ role: "user", content: prompt }]
      });
      const text = message.content.find((block) => block.type === "text")?.text;
      return text?.trim() || fallback;
    }

    if (process.env.OPENAI_API_KEY) {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const response = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.2,
        max_tokens: 140,
        messages: [{ role: "user", content: prompt }]
      });
      return response.choices[0]?.message.content?.trim() || fallback;
    }
  } catch (error) {
    console.error("AI summary failed", error);
  }

  return fallback;
}

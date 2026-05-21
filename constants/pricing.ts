import type { AiToolId } from "@/types/audit";

export type PricingPlan = {
  id: string;
  toolId: AiToolId;
  label: string;
  monthlySeatPrice?: number;
  includedUsage?: string;
  bestFor: string;
  source: string;
  sourceUrl: string;
};

export const PRICING_LAST_REVIEWED = "2026-05-21";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "chatgpt-plus",
    toolId: "chatgpt",
    label: "ChatGPT Plus",
    monthlySeatPrice: 20,
    includedUsage: "Individual usage",
    bestFor: "Founders and occasional solo power users",
    source: "OpenAI ChatGPT pricing",
    sourceUrl: "https://openai.com/chatgpt/pricing"
  },
  {
    id: "chatgpt-team",
    toolId: "chatgpt",
    label: "ChatGPT Team",
    monthlySeatPrice: 30,
    includedUsage: "Business workspace with higher limits",
    bestFor: "Small teams that need shared workspace controls",
    source: "OpenAI ChatGPT pricing",
    sourceUrl: "https://openai.com/chatgpt/pricing"
  },
  {
    id: "claude-pro",
    toolId: "claude",
    label: "Claude Pro",
    monthlySeatPrice: 20,
    includedUsage: "Individual usage",
    bestFor: "Individual users who need Claude's reasoning and writing quality",
    source: "Anthropic Claude pricing",
    sourceUrl: "https://www.anthropic.com/pricing"
  },
  {
    id: "claude-team",
    toolId: "claude",
    label: "Claude Team",
    monthlySeatPrice: 30,
    includedUsage: "Team workspace and admin controls",
    bestFor: "Teams that need Claude collaboration and admin controls",
    source: "Anthropic Claude pricing",
    sourceUrl: "https://www.anthropic.com/pricing"
  },
  {
    id: "cursor-pro",
    toolId: "cursor",
    label: "Cursor Pro",
    monthlySeatPrice: 20,
    includedUsage: "Individual coding assistant",
    bestFor: "Engineers who use AI coding daily",
    source: "Cursor pricing",
    sourceUrl: "https://cursor.com/pricing"
  },
  {
    id: "cursor-business",
    toolId: "cursor",
    label: "Cursor Business",
    monthlySeatPrice: 40,
    includedUsage: "Team admin and privacy controls",
    bestFor: "Engineering teams needing centralized policy and billing",
    source: "Cursor pricing",
    sourceUrl: "https://cursor.com/pricing"
  },
  {
    id: "copilot-business",
    toolId: "github_copilot",
    label: "GitHub Copilot Business",
    monthlySeatPrice: 19,
    includedUsage: "Business coding assistant",
    bestFor: "Engineering teams already standardized on GitHub",
    source: "GitHub Copilot pricing",
    sourceUrl: "https://github.com/features/copilot/plans"
  },
  {
    id: "gemini-business",
    toolId: "gemini",
    label: "Gemini Business",
    monthlySeatPrice: 20,
    includedUsage: "Google Workspace AI assistant",
    bestFor: "Teams deeply using Google Workspace",
    source: "Google Workspace Gemini pricing",
    sourceUrl: "https://workspace.google.com/pricing.html"
  },
  {
    id: "openai-gpt-4o-mini",
    toolId: "openai_api",
    label: "OpenAI GPT-4o mini API",
    includedUsage: "$0.15 input / $0.60 output per 1M tokens",
    bestFor: "High-volume summarization, classification, and extraction",
    source: "OpenAI API pricing",
    sourceUrl: "https://openai.com/api/pricing"
  },
  {
    id: "anthropic-haiku",
    toolId: "anthropic_api",
    label: "Claude Haiku API",
    includedUsage: "Low-cost Anthropic model tier",
    bestFor: "Latency-sensitive support and analysis workloads",
    source: "Anthropic API pricing",
    sourceUrl: "https://www.anthropic.com/pricing#api"
  }
];

export const TOOL_LABELS: Record<AiToolId, string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  cursor: "Cursor",
  github_copilot: "GitHub Copilot",
  gemini: "Gemini",
  openai_api: "OpenAI API",
  anthropic_api: "Anthropic API",
  other: "Other AI Tool"
};

export function findSeatPlan(toolId: AiToolId, planName: string) {
  const normalized = planName.toLowerCase();
  return PRICING_PLANS.find(
    (plan) =>
      plan.toolId === toolId &&
      plan.monthlySeatPrice &&
      (normalized.includes(plan.label.toLowerCase()) ||
        plan.label.toLowerCase().includes(normalized) ||
        normalized.includes(plan.id.replace(`${toolId}-`, "")))
  );
}

export function cheapestSeatPlan(toolId: AiToolId) {
  return PRICING_PLANS.filter((plan) => plan.toolId === toolId && plan.monthlySeatPrice).sort(
    (a, b) => (a.monthlySeatPrice ?? 0) - (b.monthlySeatPrice ?? 0)
  )[0];
}

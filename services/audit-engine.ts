import { cheapestSeatPlan, findSeatPlan, TOOL_LABELS } from "@/constants/pricing";
import type { AuditInput, AuditRecommendation, AuditResult, AuditToolInput } from "@/types/audit";

const MIN_MEANINGFUL_SAVINGS = 5;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function money(value: number) {
  return Math.round(value * 100) / 100;
}

function unusedSeatRecommendation(tool: AuditToolInput): AuditRecommendation | null {
  const unusedSeats = Math.max(tool.seats - tool.activeUsers, 0);
  if (unusedSeats === 0) return null;

  const unitCost = tool.monthlyCost / tool.seats;
  const monthlySavings = money(unusedSeats * unitCost);
  if (monthlySavings < MIN_MEANINGFUL_SAVINGS) return null;

  const inactiveRate = unusedSeats / tool.seats;
  return {
    id: `${tool.toolId}-unused-seats`,
    toolLabel: tool.vendorName || TOOL_LABELS[tool.toolId],
    currentPlan: tool.planName,
    recommendedPlan: `${tool.activeUsers || 1} active paid seats`,
    reason: `${unusedSeats} of ${tool.seats} seats appear inactive, creating avoidable recurring spend.`,
    monthlySavings,
    annualSavings: money(monthlySavings * 12),
    confidence: clamp(0.72 + inactiveRate * 0.2, 0.72, 0.94),
    severity: inactiveRate >= 0.4 ? "critical" : inactiveRate >= 0.25 ? "high" : "medium",
    action: "Remove inactive seats before the next billing cycle and assign an owner for quarterly access reviews."
  };
}

function overProvisionedRecommendation(tool: AuditToolInput): AuditRecommendation | null {
  const currentUnitCost = tool.monthlyCost / tool.seats;
  const knownPlan = findSeatPlan(tool.toolId, tool.planName);
  const cheaperPlan = cheapestSeatPlan(tool.toolId);

  if (!cheaperPlan?.monthlySeatPrice) return null;
  const targetUsers = Math.max(tool.activeUsers, 1);
  const targetMonthlyCost = cheaperPlan.monthlySeatPrice * targetUsers;
  const isLightUsage = tool.usageIntensity === "light";
  const isAboveMarket = currentUnitCost > cheaperPlan.monthlySeatPrice * 1.2;
  const isTeamPlanWithLowUsage = Boolean(
    knownPlan?.monthlySeatPrice && knownPlan.monthlySeatPrice > cheaperPlan.monthlySeatPrice && isLightUsage
  );

  if (!isAboveMarket && !isTeamPlanWithLowUsage) return null;

  const normalizedCurrentCost = currentUnitCost * targetUsers;
  const monthlySavings = money(Math.max(normalizedCurrentCost - targetMonthlyCost, 0));
  if (monthlySavings < MIN_MEANINGFUL_SAVINGS) return null;

  return {
    id: `${tool.toolId}-rightsize-plan`,
    toolLabel: tool.vendorName || TOOL_LABELS[tool.toolId],
    currentPlan: tool.planName,
    recommendedPlan: cheaperPlan.label,
    reason: `Current effective seat cost is $${currentUnitCost.toFixed(0)}, while a defensible baseline for similar usage is $${cheaperPlan.monthlySeatPrice}.`,
    monthlySavings,
    annualSavings: money(monthlySavings * 12),
    confidence: knownPlan ? 0.82 : 0.68,
    severity: monthlySavings >= 300 ? "high" : "medium",
    action: "Pilot the lower-cost plan with light users while keeping heavy users on the premium tier."
  };
}

function apiSpendRecommendation(tool: AuditToolInput): AuditRecommendation | null {
  const isApi = tool.toolId === "openai_api" || tool.toolId === "anthropic_api";
  if (!isApi || tool.monthlyCost < 100) return null;

  const reductionRate = tool.usageIntensity === "light" ? 0.45 : tool.usageIntensity === "normal" ? 0.25 : 0.12;
  const monthlySavings = money(tool.monthlyCost * reductionRate);

  return {
    id: `${tool.toolId}-model-routing`,
    toolLabel: TOOL_LABELS[tool.toolId],
    currentPlan: tool.planName,
    recommendedPlan: tool.toolId === "openai_api" ? "Route commodity calls to GPT-4o mini" : "Route commodity calls to Claude Haiku",
    reason: "API workloads usually mix premium reasoning calls with cheaper summarization, extraction, support, and classification calls.",
    monthlySavings,
    annualSavings: money(monthlySavings * 12),
    confidence: tool.usageIntensity === "heavy" ? 0.62 : 0.76,
    severity: monthlySavings >= 500 ? "critical" : monthlySavings >= 150 ? "high" : "medium",
    action: "Add model routing, per-feature budgets, cached prompts, and alerting before migrating production traffic."
  };
}

export function runAudit(input: AuditInput): Omit<AuditResult, "summary"> {
  const recommendations = input.tools.flatMap((tool) =>
    [unusedSeatRecommendation(tool), overProvisionedRecommendation(tool), apiSpendRecommendation(tool)].filter(
      Boolean
    ) as AuditRecommendation[]
  );

  const monthlySpend = money(input.tools.reduce((sum, tool) => sum + tool.monthlyCost, 0));
  const totalSeats = input.tools.reduce((sum, tool) => sum + tool.seats, 0);
  const activeSeats = input.tools.reduce((sum, tool) => sum + Math.min(tool.activeUsers, tool.seats), 0);
  const monthlySavings = money(recommendations.reduce((sum, recommendation) => sum + recommendation.monthlySavings, 0));
  const annualSavings = money(monthlySavings * 12);

  const topRisks = [
    totalSeats > activeSeats ? "Inactive paid seats are the fastest savings lever." : "",
    recommendations.some((item) => item.id.includes("model-routing"))
      ? "API spend should be governed with model routing and budget alerts."
      : "",
    input.tools.length > 4 ? "Tool sprawl may be diluting adoption and negotiation leverage." : ""
  ].filter(Boolean);

  return {
    input,
    totals: {
      monthlySpend,
      annualSpend: money(monthlySpend * 12),
      monthlySavings,
      annualSavings,
      wasteRate: monthlySpend === 0 ? 0 : clamp(monthlySavings / monthlySpend, 0, 1),
      activeSeatRate: totalSeats === 0 ? 1 : clamp(activeSeats / totalSeats, 0, 1)
    },
    recommendations: recommendations.sort((a, b) => b.monthlySavings - a.monthlySavings),
    topRisks,
    generatedAt: new Date().toISOString()
  };
}

export function fallbackSummary(result: Omit<AuditResult, "summary">) {
  const company = result.input.lead.company;
  const savings = Math.round(result.totals.annualSavings);
  const waste = Math.round(result.totals.wasteRate * 100);
  const topAction = result.recommendations[0]?.action ?? "Keep monthly reviews in place as usage grows.";

  if (savings <= 0) {
    return `${company} has a healthy AI spend baseline today. The next priority is governance: keep owners, usage thresholds, and renewal dates visible before spend compounds.`;
  }

  return `${company} can likely recover about $${savings.toLocaleString()} per year, with estimated waste at ${waste}% of current AI spend. The highest-leverage move is to ${topAction.toLowerCase()}`;
}

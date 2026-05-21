import { describe, expect, it } from "vitest";
import { fallbackSummary, runAudit } from "@/services/audit-engine";
import type { AuditInput } from "@/types/audit";

const baseLead = {
  name: "Ava Founder",
  email: "ava@example.com",
  company: "Acme AI",
  companySize: "11-50",
  role: "Founder"
};

function audit(overrides: Partial<AuditInput> = {}): AuditInput {
  return {
    lead: baseLead,
    tools: [],
    ...overrides
  };
}

describe("audit engine", () => {
  it("calculates inactive seat savings defensibly", () => {
    const result = runAudit(
      audit({
        tools: [
          { toolId: "chatgpt", planName: "ChatGPT Team", seats: 10, activeUsers: 6, monthlyCost: 300, usageIntensity: "normal" }
        ]
      })
    );

    expect(result.totals.monthlySavings).toBe(180);
    expect(result.recommendations[0].severity).toBe("critical");
  });

  it("does not recommend negative savings when all seats are active", () => {
    const result = runAudit(
      audit({
        tools: [
          { toolId: "cursor", planName: "Cursor Pro", seats: 4, activeUsers: 4, monthlyCost: 80, usageIntensity: "heavy" }
        ]
      })
    );

    expect(result.totals.monthlySavings).toBe(0);
    expect(result.recommendations).toHaveLength(0);
  });

  it("routes normal API workloads to cheaper model tiers", () => {
    const result = runAudit(
      audit({
        tools: [
          { toolId: "openai_api", planName: "GPT-4 class production traffic", seats: 1, activeUsers: 1, monthlyCost: 1000, usageIntensity: "normal" }
        ]
      })
    );

    expect(result.recommendations[0].monthlySavings).toBe(250);
    expect(result.recommendations[0].recommendedPlan).toContain("GPT-4o mini");
  });

  it("handles zero active users without dividing by zero", () => {
    const result = runAudit(
      audit({
        tools: [
          { toolId: "claude", planName: "Claude Team", seats: 3, activeUsers: 0, monthlyCost: 90, usageIntensity: "light" }
        ]
      })
    );

    expect(result.totals.activeSeatRate).toBe(0);
    expect(result.totals.monthlySavings).toBeGreaterThan(0);
  });

  it("generates a useful fallback summary without AI", () => {
    const partial = runAudit(
      audit({
        tools: [
          { toolId: "github_copilot", planName: "Copilot Business", seats: 8, activeUsers: 4, monthlyCost: 152, usageIntensity: "normal" }
        ]
      })
    );

    expect(fallbackSummary(partial)).toContain("Acme AI");
    expect(fallbackSummary(partial)).toContain("year");
  });
});

export type AiToolId =
  | "chatgpt"
  | "claude"
  | "cursor"
  | "github_copilot"
  | "gemini"
  | "openai_api"
  | "anthropic_api"
  | "other";

export type UsageIntensity = "light" | "normal" | "heavy";

export type AuditToolInput = {
  toolId: AiToolId;
  vendorName?: string;
  planName: string;
  seats: number;
  monthlyCost: number;
  activeUsers: number;
  usageIntensity: UsageIntensity;
  notes?: string;
};

export type LeadInput = {
  name: string;
  email: string;
  company: string;
  companySize: string;
  role?: string;
};

export type AuditInput = {
  lead: LeadInput;
  tools: AuditToolInput[];
  goals?: string;
};

export type RecommendationSeverity = "critical" | "high" | "medium" | "low";

export type AuditRecommendation = {
  id: string;
  toolLabel: string;
  currentPlan: string;
  recommendedPlan: string;
  reason: string;
  monthlySavings: number;
  annualSavings: number;
  confidence: number;
  severity: RecommendationSeverity;
  action: string;
};

export type AuditTotals = {
  monthlySpend: number;
  annualSpend: number;
  monthlySavings: number;
  annualSavings: number;
  wasteRate: number;
  activeSeatRate: number;
};

export type AuditResult = {
  id?: string;
  input: AuditInput;
  totals: AuditTotals;
  recommendations: AuditRecommendation[];
  summary: string;
  topRisks: string[];
  generatedAt: string;
};

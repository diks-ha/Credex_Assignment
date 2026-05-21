import { z } from "zod";

export const usageIntensitySchema = z.enum(["light", "normal", "heavy"]);

export const toolInputSchema = z.object({
  toolId: z.enum([
    "chatgpt",
    "claude",
    "cursor",
    "github_copilot",
    "gemini",
    "openai_api",
    "anthropic_api",
    "other"
  ]),
  vendorName: z.string().max(80).optional(),
  planName: z.string().min(2, "Plan name is required").max(80),
  seats: z.coerce.number().int().min(1).max(500),
  monthlyCost: z.coerce.number().min(0).max(250000),
  activeUsers: z.coerce.number().int().min(0).max(500),
  usageIntensity: usageIntensitySchema,
  notes: z.string().max(300).optional()
});

export const auditInputSchema = z.object({
  lead: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    company: z.string().min(2).max(100),
    companySize: z.string().min(1).max(40),
    role: z.string().max(80).optional()
  }),
  tools: z.array(toolInputSchema).min(1).max(12),
  goals: z.string().max(500).optional()
});

export type AuditFormValues = z.infer<typeof auditInputSchema>;

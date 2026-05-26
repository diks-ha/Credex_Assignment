"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Copy, Loader2, Plus, ShieldCheck, Trash2, TrendingDown } from "lucide-react";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { createAudit } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TOOL_LABELS } from "@/constants/pricing";
import { useAuditDraft } from "@/hooks/use-audit-draft";
import { auditInputSchema, type AuditFormValues } from "@/lib/validation";
import { formatCurrency, percent } from "@/lib/utils";
import type { AiToolId, AuditResult, UsageIntensity } from "@/types/audit";

const toolOptions = Object.entries(TOOL_LABELS) as [AiToolId, string][];
const defaultValues: AuditFormValues = {
  lead: { name: "", email: "", company: "", companySize: "11-50", role: "" },
  tools: [
    {
      toolId: "chatgpt",
      planName: "ChatGPT Team",
      seats: 10,
      activeUsers: 7,
      monthlyCost: 300,
      usageIntensity: "normal",
      vendorName: "",
      notes: ""
    }
  ],
  goals: ""
};

export function AuditWorkspace() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");
  const { draft, setDraft, clearDraft } = useAuditDraft();

  const form = useForm<AuditFormValues>({
    resolver: zodResolver(auditInputSchema),
    defaultValues: { ...defaultValues, ...draft }
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "tools"
  });

  useEffect(() => {
    const subscription = form.watch((value) => setDraft(value as Partial<AuditFormValues>));
    return () => subscription.unsubscribe();
  }, [form, setDraft]);

  const watchedTools = form.watch("tools");
  const estimatedSpend = useMemo(
    () => watchedTools.reduce((sum, tool) => sum + Number(tool.monthlyCost || 0), 0),
    [watchedTools]
  );

  function onSubmit(values: AuditFormValues) {
    setError("");
    startTransition(async () => {
      const response = await createAudit(values);
      if (!response.ok) {
        setError(response.error);
        return;
      }
      clearDraft();
      setResult(response.audit);
      window.history.replaceState(null, "", response.audit.id ? `/?audit=${response.audit.id}` : "/");
    });
  }

  const shareUrl =
    typeof window !== "undefined" && result?.id ? `${window.location.origin}/audit/${result.id}` : "";

  return (
    <>
      <section className={result ? "container grid gap-6 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-12" : "container py-8 lg:py-12"}>
        <div className="space-y-6">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
            Deterministic savings logic. AI summary only.
          </div>
          <h1 className="text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
            Find the AI tools quietly taxing your runway.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Audit ChatGPT, Claude, Cursor, Copilot, Gemini, OpenAI, Anthropic, and team tools in minutes.
            Get realistic savings, shareable results, and a crisp founder-ready summary.
          </p>
        </div>

        <Card className="shadow-glow">
          <CardHeader>
            <CardTitle>AI Spend Intake</CardTitle>
            <CardDescription>Use current monthly invoices or admin dashboards for the strongest result.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" error={form.formState.errors.lead?.name?.message}>
                  <Input {...form.register("lead.name")} placeholder="Diksha Mall" autoComplete="name" />
                </Field>
                <Field label="Work email" error={form.formState.errors.lead?.email?.message}>
                  <Input {...form.register("lead.email")} placeholder="you@startup.com" autoComplete="email" />
                </Field>
                <Field label="Company" error={form.formState.errors.lead?.company?.message}>
                  <Input {...form.register("lead.company")} placeholder="Credex Labs" autoComplete="organization" />
                </Field>
                <Field label="Company size">
                  <select className="h-10 w-full rounded-md border bg-background px-3 text-sm" {...form.register("lead.companySize")}>
                    {["1-10", "11-50", "51-200", "201-500", "500+"].map((size) => (
                      <option key={size}>{size}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold">Tools</h2>
                    <p className="text-sm text-muted-foreground">Monthly spend entered: {formatCurrency(estimatedSpend)}</p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      append({
                        toolId: "cursor",
                        planName: "Cursor Pro",
                        seats: 3,
                        activeUsers: 3,
                        monthlyCost: 60,
                        usageIntensity: "normal"
                      })
                    }
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                    Add
                  </Button>
                </div>

                {fields.map((field, index) => (
                  <div key={field.id} className="rounded-lg border bg-secondary/30 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-medium">Tool {index + 1}</p>
                      {fields.length > 1 ? (
                        <Button type="button" variant="ghost" size="icon" aria-label="Remove tool" onClick={() => remove(index)}>
                          <Trash2 className="h-4 w-4" aria-hidden />
                        </Button>
                      ) : null}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <Field label="Vendor">
                        <select className="h-10 w-full rounded-md border bg-background px-3 text-sm" {...form.register(`tools.${index}.toolId`)}>
                          {toolOptions.map(([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Plan">
                        <Input {...form.register(`tools.${index}.planName`)} placeholder="Team, Pro, API..." />
                      </Field>
                      <Field label="Monthly cost">
                        <Input type="number" min="0" step="1" {...form.register(`tools.${index}.monthlyCost`)} />
                      </Field>
                      <Field label="Paid seats">
                        <Input type="number" min="1" {...form.register(`tools.${index}.seats`)} />
                      </Field>
                      <Field label="Active users">
                        <Input type="number" min="0" {...form.register(`tools.${index}.activeUsers`)} />
                      </Field>
                      <Field label="Usage">
                        <select
                          className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                          {...form.register(`tools.${index}.usageIntensity`)}
                        >
                          {(["light", "normal", "heavy"] satisfies UsageIntensity[]).map((usage) => (
                            <option key={usage} value={usage}>
                              {usage}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                ))}
              </div>

              <Field label="Optimization goal">
                <Textarea {...form.register("goals")} placeholder="Cut duplicate seats, prepare for renewal, reduce API burn..." />
              </Field>

              {error ? <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}

              <Button type="submit" className="w-full sm:w-auto" disabled={isPending}>
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <TrendingDown className="h-4 w-4" aria-hidden />}
                Generate audit
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </form>
          </CardContent>
        </Card>
        </div>

        {result ? (
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <ResultsPanel result={result} shareUrl={shareUrl} />
          </aside>
        ) : null}
      </section>

      {!result ? (
        <footer className="border-t bg-background/70 py-8 backdrop-blur">
          <div className="container">
            <ResultsPanel result={null} />
          </div>
        </footer>
      ) : null}
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function ResultsPanel({ result, shareUrl }: { result: AuditResult | null; shareUrl?: string }) {
  if (!result) {
    return (
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Audit Preview</CardTitle>
          <CardDescription>Your results page is designed to be screenshot-ready and shareable.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {["Annual savings estimate", "Top recommendations", "AI-polished executive summary", "Public audit link"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-md border bg-background p-3 text-sm">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-glow">
      <CardHeader>
        <CardTitle>{result.input.lead.company} Audit</CardTitle>
        <CardDescription>{new Date(result.generatedAt).toLocaleDateString()} spend review</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <Metric label="Monthly spend" value={formatCurrency(result.totals.monthlySpend)} />
          <Metric label="Annual savings" value={formatCurrency(result.totals.annualSavings)} tone="good" />
          <Metric label="Waste rate" value={percent(result.totals.wasteRate)} />
          <Metric label="Seat adoption" value={percent(result.totals.activeSeatRate)} />
        </div>

        <div className="rounded-lg border bg-background p-4">
          <p className="text-sm leading-6 text-muted-foreground">{result.summary}</p>
        </div>

        <div className="space-y-3">
          {result.recommendations.slice(0, 4).map((recommendation) => (
            <div key={recommendation.id} className="rounded-lg border bg-background p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{recommendation.toolLabel}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{recommendation.reason}</p>
                </div>
                <span className="whitespace-nowrap rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                  {formatCurrency(recommendation.monthlySavings)}/mo
                </span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{recommendation.action}</p>
            </div>
          ))}
        </div>

        {shareUrl ? (
          <Button type="button" variant="outline" className="w-full" onClick={() => navigator.clipboard.writeText(shareUrl)}>
            <Copy className="h-4 w-4" aria-hidden />
            Copy share URL
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "good" }) {
  return (
    <div className="rounded-lg border bg-background p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={tone === "good" ? "mt-1 text-xl font-semibold text-primary" : "mt-1 text-xl font-semibold"}>{value}</p>
    </div>
  );
}

# Prompts

## Production Summary Prompt

```text
Write one concise executive summary paragraph for an AI spend audit.
Use only the numeric facts provided. Do not invent vendors, prices, or savings.
Company: {company}
Monthly spend: {monthlySpend}
Estimated annual savings: {annualSavings}
Waste rate: {wasteRate}
Top recommendation: {topRecommendation}
```

## Why It Is Written This Way

The prompt is intentionally narrow because the model is not the source of financial truth. It receives only facts already calculated by the deterministic audit engine. The instruction "Do not invent vendors, prices, or savings" is the most important guardrail because hallucinated savings would destroy trust. The max token count is low because the product needs an executive paragraph, not a generic consulting report.

## What I Tried That Did Not Work

I considered asking the model to generate recommendations directly, but that created two problems: the output was less testable, and the same input could produce slightly different savings language on each run. I also considered a longer prompt with tone examples, but the output became too salesy. The current prompt keeps AI in the role of summary writer, while code remains responsible for calculations, severity, and recommended actions.

## Fallback

If Anthropic and OpenAI fail or are not configured, `fallbackSummary` in `services/audit-engine.ts` generates a concise deterministic paragraph. That makes local demos, CI, and production provider outages safer.

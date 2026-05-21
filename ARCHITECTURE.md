# Architecture

SpendLens separates financial logic, AI generation, persistence, and UI because each layer has different correctness requirements.

## Request Flow

1. The client form validates with React Hook Form and Zod.
2. `createAudit` server action validates again on the server.
3. `runAudit` calculates savings using deterministic pricing and usage rules.
4. `generateAuditSummary` asks Anthropic or OpenAI for a short summary, with fallback text if the provider fails.
5. `saveAudit` persists lead and result data in Supabase.
6. The public audit page reads the saved JSON result by ID and renders shareable metadata.

## Key Decisions

- Financial calculations do not depend on AI. This avoids hallucinated savings and makes the engine testable.
- Supabase uses a service role key only in server code. No privileged key reaches the browser.
- Public audit pages read saved results, not recalculated inputs, so shared URLs remain stable.
- Email confirmation is token-hashed in the database. Raw confirmation tokens are sent only once.
- The app tolerates missing AI and email providers so evaluation and local demos still work.

## Scaling Notes

The first scaling bottleneck is not compute, it is pricing data freshness. A production version should add a scheduled pricing review workflow, admin overrides, and vendor-specific renewal metadata. For high traffic, move abuse limits into Redis or Supabase RPC with stricter IP hashing.

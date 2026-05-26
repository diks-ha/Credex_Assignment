# Architecture

SpendLens separates UI, validation, deterministic financial logic, AI prose generation, persistence, and email confirmation so each layer can fail independently without corrupting the audit math.

## System Diagram

```mermaid
flowchart TD
  A["User enters AI tools and spend"] --> B["React Hook Form + Zod client validation"]
  B --> C["createAudit server action"]
  C --> D["Server-side Zod validation"]
  D --> E["Deterministic audit engine"]
  E --> F["AI summary service"]
  F --> G{"AI provider available?"}
  G -->|"Anthropic/OpenAI works"| H["Polished executive summary"]
  G -->|"Provider fails or missing"| I["Fallback summary"]
  H --> J["Supabase audits table"]
  I --> J
  J --> K["Shareable /audit/[id] page"]
  J --> L["Email confirmation token"]
  L --> M["/confirm/[token]"]
```

## Data Flow

The user enters company, email, company size, tool, plan, seats, active users, monthly cost, usage intensity, and optional goals. The browser validates shape and saves a draft locally with Zustand so the form survives refreshes. On submit, the server action validates the payload again, applies basic abuse protection using request fingerprint and email hash, then calls `runAudit`.

`runAudit` calculates monthly spend, annual spend, inactive-seat waste, over-provisioned plan savings, API model-routing savings, confidence, severity, and top risks. The result is passed to the summary service, which gives Anthropic first chance, then OpenAI, then a deterministic fallback. Supabase stores the input, result JSON, lead fields, email hash, confirmation token hash, and summary. Public audit pages read the stored result by ID and render stable Open Graph metadata.

## Why This Stack

Next.js App Router gives fast Vercel deployment, server actions, dynamic metadata, and colocated routes. TypeScript, Zod, and Vitest make the financial engine safer. Tailwind and shadcn-style primitives are fast enough for a 7-day assignment while still producing a premium SaaS UI. Supabase is the right default because this is a lead-gen product, not a complex backend platform yet. Anthropic/OpenAI are intentionally isolated because summaries are useful, but not business-critical.

## 10k Audits/Day Plan

At 10k audits/day, I would move abuse protection into Redis or a Supabase RPC with row-level rate buckets, add background jobs for AI summaries and confirmation emails, and store audit snapshots separately from lead PII. I would add a pricing-data admin table with versioned effective dates so old audits remain explainable after vendor price changes. Public audit pages should use cache headers and possibly ISR-style revalidation. I would also add observability around audit completion, AI fallback rate, Supabase latency, email delivery, and share-page opens.

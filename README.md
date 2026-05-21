# SpendLens AI Spend Audit

SpendLens is a production-minded Next.js 15 SaaS app that helps startups audit recurring AI spend, identify wasted seats and over-provisioned plans, calculate monthly and annual savings, capture leads, and publish shareable audit URLs.

## Why this product works

AI tooling now spreads across engineering, support, marketing, and founder workflows. The waste pattern is predictable: unused seats, duplicated subscriptions, premium plans assigned to light users, and API workloads routed to expensive models by default. SpendLens turns that mess into a clear audit artifact a founder can share with finance or engineering.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS and shadcn-style component primitives
- React Hook Form, Zod, Zustand persistence
- Supabase Postgres for audits and lead capture
- Anthropic/OpenAI for concise narrative summaries only
- Vitest for deterministic audit-engine coverage
- Vercel-ready environment setup and GitHub Actions CI

## Local Setup

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example`. The app runs without Supabase or AI keys, using fallback summaries and local response IDs. Public share URLs require Supabase because Vercel serverless functions do not provide durable local storage.

## Environment Variables

- `NEXT_PUBLIC_APP_URL`: deployed URL, used for Open Graph and email links.
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key for inserts and confirmation updates.
- `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`: optional AI summary provider.
- `RESEND_API_KEY`: optional email confirmation delivery.
- `EMAIL_FROM`: sender identity for confirmation emails.

## Deployment

1. Create a Supabase project and run [supabase/schema.sql](/C:/Users/diksh/OneDrive/Documents/Credex_Assignment/supabase/schema.sql).
2. Add environment variables in Vercel.
3. Deploy with Vercel's Next.js preset.
4. Confirm `/`, `/audit/[id]`, and `/confirm/[token]` render in production.

## Product Surface

- Premium mobile-first SaaS landing/workspace
- Multi-tool spend intake
- Persistent draft state
- Deterministic recommendations
- AI-polished summary with safe fallback
- Lead capture and email confirmation
- Public audit URLs with Open Graph metadata
- Basic abuse throttling by email hash and request fingerprint

# SpendLens AI Spend Audit

SpendLens is a Next.js 15 SaaS app for seed-stage founders and startup operators who need to find wasted spend across ChatGPT, Claude, Cursor, Copilot, Gemini, OpenAI API, and Anthropic API. It turns a short spend intake into deterministic savings recommendations, an AI-polished executive summary, lead capture, and shareable audit URLs.

## Demo

- Deployed URL: (https://credex-assignment-ivory.vercel.app/)


### Screenshots

These must be replaced with real deployed screenshots before final submission.

1. Home/intake screen: `C:\Users\diksh\OneDrive\Documents\Credex_Assignment\images\intake_01.png`
2. Audit results screen: `C:\Users\diksh\OneDrive\Documents\Credex_Assignment\images\result.png`
3. Public share URL screen: `C:\Users\diksh\OneDrive\Documents\Credex_Assignment\images\public_audit.png`

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Copy `.env.example` to `.env.local` when wiring Supabase, AI summaries, and email confirmation.

## Deploy

1. Create a Supabase project and run [supabase/schema.sql](/C:/Users/diksh/OneDrive/Documents/Credex_Assignment/supabase/schema.sql).
2. Add the Vercel environment variables from `.env.example`.
3. Deploy with the Vercel Next.js preset.
4. Set `NEXT_PUBLIC_APP_URL` to the production URL so Open Graph and confirmation links resolve correctly.

## Decisions

1. Deterministic audit engine over AI-generated math. Financial recommendations must be explainable, testable, and safe; AI only writes summary prose.
2. Supabase over a custom backend. The assignment needs persistence, public URLs, and lead capture quickly; Supabase gives Postgres durability without slowing product delivery.
3. Server actions for audit creation. The form stays simple while secrets, abuse checks, persistence, and AI calls remain server-only.
4. Zustand persistence for drafts. A long intake form should survive refreshes without introducing auth or account setup friction.
5. Graceful provider fallback. Missing Anthropic/OpenAI/Resend keys should not break the audit; local demos and CI still work.

## Quality Gates

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

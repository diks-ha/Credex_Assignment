# Reflection

## 1. The hardest bug you hit this week, and how you debugged it

The hardest bug was the local runtime crash that showed `Cannot find module './78.js'`, followed by React's invalid hook call warning and `useInsertionEffect` being read from null. My first hypothesis was that I had broken the Rules of Hooks, but the stack trace pointed at `.next/server/webpack-runtime.js` and then at `C:\Users\diksh\node_modules\next`, which was not the project's local dependency path. That shifted the hypothesis to a stale Next server using the wrong dependency tree. I checked `npm ls next react react-dom` inside the project and confirmed the local tree had a single React/React DOM pair. I then inspected running Node processes and found stale dev processes. The fix was to stop the old Node processes, delete only the verified project `.next` cache, rebuild, and restart through `npm run dev` so it used local `node_modules/.bin/next`. The lesson was that React hook errors can be symptoms of duplicate runtime packages, not necessarily a bad component.

## 2. A decision you reversed mid-week, and what made you reverse it

I initially treated the audit preview as a right-side panel on the main page because SaaS calculators often show a persistent preview beside the form. After seeing the page feel too dense, I reversed that decision and moved the empty preview into a footer-style section below the form. The reason was product clarity: before submission, the right rail looked like a second primary surface competing with the intake. After an audit is generated, the results panel deserves that high-attention placement, but before that moment the preview is only supporting reassurance. This also improved mobile flow because the form is now the only first task, and the preview sits naturally after the user understands the input process. The reversal was small technically but meaningful from a design standpoint: empty states should reduce anxiety, not steal focus from the job to be done.

## 3. What you would build in week 2 if you had it

In week 2 I would build three things: stronger evidence capture, richer sharing, and operational analytics. Evidence capture means importing invoices or CSV exports from expense tools, then mapping transactions to known AI vendors. That would make the audit less dependent on manual entry. Richer sharing means a generated image/PDF card with annual savings, top recommendations, and a Credex CTA, because founders are more likely to share a clean artifact than a raw dashboard. Operational analytics means tracking completed audits, annual savings discovered, confirmed emails, public share opens, and consultation clicks. I would also add pricing versioning, so every recommendation can say which vendor pricing snapshot was used. Finally, I would build a Credex-specific consultation handoff: once a startup sees waste, the next step is not just canceling seats, but deciding whether the recovered spend can extend runway or fund growth.

## 4. How you used AI tools

AI was useful for acceleration, but I did not trust it with financial truth. I used AI assistance to draft UI structure, documentation, edge-case thinking, and concise copy. I did not let AI invent pricing, user interviews, deployment proof, or savings logic. The specific moment AI was wrong was in the audit engine: the initial savings logic allowed inactive-seat savings and plan-rightsizing savings to stack on the same dollars. A Vitest test exposed that a ChatGPT Team example produced inflated savings. I corrected the logic so rightsizing calculates incremental savings after normalizing to active users. That is exactly the boundary I want in a real SaaS product: AI can polish narrative, but deterministic code and tests must own money calculations. The product itself follows that same principle by using LLMs only for summary text and fallbacking safely if the provider fails.

## 5. Self-rating

**Discipline: 7/10.** I shipped a working product slice with tests and docs, but the git-history requirement is still weak and needs earlier commits across more days.

**Code quality: 8/10.** The core engine is typed, deterministic, tested, and separated from provider integrations; the next quality jump would be Playwright and repository integration tests.

**Design sense: 8/10.** The UI is focused, premium, and mobile-aware, and the preview placement reversal improved hierarchy.

**Problem-solving: 8/10.** I debugged the stale Next/runtime issue by following the stack trace and validating dependency hypotheses instead of guessing at React components.

**Entrepreneurial thinking: 7/10.** The product has a clear lead-gen wedge and savings story, but it still needs real interviews and deployment analytics to prove demand.

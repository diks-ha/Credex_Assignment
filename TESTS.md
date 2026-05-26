# Tests

Automated tests are in [tests/audit-engine.test.ts](/C:/Users/diksh/OneDrive/Documents/Credex_Assignment/tests/audit-engine.test.ts). They run with Vitest and cover the deterministic audit engine.

## How To Run

```bash
npm test
```

Recommended full quality gate:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Test List

1. `calculates inactive seat savings defensibly`  
   Covers unused paid seats and verifies monthly savings plus severity.

2. `does not recommend negative savings when all seats are active`  
   Covers the no-waste case so the engine does not manufacture savings.

3. `routes normal API workloads to cheaper model tiers`  
   Covers OpenAI API spend and verifies model-routing savings guidance.

4. `handles zero active users without dividing by zero`  
   Covers an edge case where every paid seat is inactive.

5. `generates a useful fallback summary without AI`  
   Covers the deterministic fallback summary used when Anthropic/OpenAI fails or is missing.

## CI

[.github/workflows/ci.yml](/C:/Users/diksh/OneDrive/Documents/Credex_Assignment/.github/workflows/ci.yml) runs `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` on pull requests and pushes to `main`.

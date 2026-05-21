# Tests

Vitest covers the deterministic audit engine.

Current coverage includes:

- Inactive seat savings.
- No false savings when all seats are active.
- API model-routing recommendation.
- Zero-active-user edge case.
- Fallback summary generation.

Run:

```bash
npm test
npm run typecheck
npm run build
```

The next tests to add before a real launch are Playwright form coverage, Supabase repository integration tests, and email confirmation route tests.

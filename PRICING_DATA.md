# Pricing Data

Pricing data lives in [constants/pricing.ts](/C:/Users/diksh/OneDrive/Documents/Credex_Assignment/constants/pricing.ts). Last reviewed: 2026-05-21.

## Sources

- OpenAI ChatGPT pricing: https://openai.com/chatgpt/pricing
- OpenAI API pricing: https://openai.com/api/pricing
- Anthropic pricing: https://www.anthropic.com/pricing
- Cursor pricing: https://cursor.com/pricing
- GitHub Copilot plans: https://github.com/features/copilot/plans
- Google Workspace pricing: https://workspace.google.com/pricing.html

## Method

The audit engine uses pricing as a defensible baseline, not as the sole source of truth. The user-entered invoice amount remains primary because discounts, annual contracts, taxes, and credits vary by startup.

Recommendations are generated when:

- Paid seats exceed active users.
- Effective per-seat cost is materially above the lowest defensible plan for similar usage.
- API workloads are large enough to benefit from routing commodity tasks to cheaper models.

AI is never used to invent or modify savings math.

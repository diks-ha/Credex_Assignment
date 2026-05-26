# Pricing Data

Pricing data lives in [constants/pricing.ts](/C:/Users/diksh/OneDrive/Documents/Credex_Assignment/constants/pricing.ts). Verified against vendor or official documentation on 2026-05-26.

## ChatGPT

- Plus: $20/month — https://openai.com/chatgpt/pricing — verified 2026-05-26
- Team/Business baseline: $30/user/month billed monthly — https://openai.com/chatgpt/pricing — verified 2026-05-26

## Claude

- Pro: $20/month baseline — https://www.anthropic.com/pricing — verified 2026-05-26
- Team: $30/member/month billed monthly — https://support.anthropic.com/en/articles/9267289-how-is-my-bill-calculated — verified 2026-05-26

## Cursor

- Pro: $20/month baseline — https://cursor.com/pricing — verified 2026-05-26
- Business: $40/user/month baseline — https://cursor.com/pricing — verified 2026-05-26

## GitHub Copilot

- Business: $19/user/month — https://docs.github.com/en/billing/managing-billing-for-github-copilot/about-billing-for-github-copilot — verified 2026-05-26

## Gemini

- Gemini Business baseline: $20/user/month — https://workspace.google.com/pricing.html — verified 2026-05-26

## OpenAI API

- GPT-4o mini: $0.15/1M input tokens and $0.60/1M output tokens — https://openai.com/api/pricing — verified 2026-05-26

## Anthropic API

- Claude Haiku API is used as the cheaper Anthropic routing baseline in the app. The current code does not calculate token-level Anthropic API dollars; it recommends model routing using user-entered monthly invoice spend. Source: https://docs.anthropic.com/en/docs/about-claude/pricing — verified 2026-05-26

## Method

The audit engine treats user-entered monthly invoice spend as the source of truth because discounts, tax, annual billing, and credits vary. Vendor pricing is used as a defensible comparison baseline for inactive seats, over-provisioned subscriptions, and API routing opportunities. AI is never allowed to generate or modify the financial math.

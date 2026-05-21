# AI Prompts

AI is used only for natural-language summary polish. The app sends numeric facts and asks the model not to invent vendors, prices, or savings.

Core prompt:

```text
Write one concise executive summary paragraph for an AI spend audit.
Use only the numeric facts provided. Do not invent vendors, prices, or savings.
Company: ...
Monthly spend: ...
Estimated annual savings: ...
Waste rate: ...
Top recommendation: ...
```

The fallback summary in `services/audit-engine.ts` is the source of resilience. If Anthropic/OpenAI is unavailable, the product still returns a useful audit.

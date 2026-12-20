# Pricing Sources

**Critical:** the bundled `src/lib/catalog.ts` is marked `illustrative`. It is not a verified current price feed. Before submission, replace every model ID and price with an exact SKU and capture the provider's official page, pricing unit, cache rules, batch rules, region, context tier, and date checked. Do not claim a price was verified unless you checked it yourself.

| Provider | Official pricing page |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq (hosted open-weight) | https://groq.com/pricing/ |

For every exact model, document:
`<model>: input $X / output $Y per 1M tokens — <official URL> — checked YYYY-MM-DD`

Also document cache writes, cache reads, cache minimums/TTL, batch discount eligibility, batch completion SLA, long-context tiers, regional price differences, and any free-tier or promotional exclusions. The current starter does not yet model cache-write cost or all provider-specific conditions.

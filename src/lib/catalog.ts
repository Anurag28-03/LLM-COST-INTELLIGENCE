export type Model = {
  id: string; provider: string; name: string; tier: "frontier" | "balanced" | "economy";
  inputPerMillion: number; outputPerMillion: number;
  cacheReadPerMillion?: number; batchDiscount?: number;
  sourceUrl: string; checkedAt: string; status: "illustrative" | "verified";
};

/**
 * DEMO DATA ONLY. Verify every value against the linked official pricing page
 * immediately before submission. Do not represent illustrative values as live quotes.
 * All prices are USD per 1M tokens.
 */
export const models: Model[] = [
  { id:"openai-frontier", provider:"OpenAI", name:"GPT flagship (replace with current SKU)", tier:"frontier", inputPerMillion:2, outputPerMillion:8, sourceUrl:"https://openai.com/api/pricing/", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"openai-mid", provider:"OpenAI", name:"GPT mid-tier (replace with current SKU)", tier:"balanced", inputPerMillion:0.4, outputPerMillion:1.6, sourceUrl:"https://openai.com/api/pricing/", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"openai-small", provider:"OpenAI", name:"GPT small (replace with current SKU)", tier:"economy", inputPerMillion:0.1, outputPerMillion:0.4, sourceUrl:"https://openai.com/api/pricing/", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"anthropic-frontier", provider:"Anthropic", name:"Claude Opus 5", tier:"frontier", inputPerMillion:5, outputPerMillion:25, cacheReadPerMillion:0.5, batchDiscount:0.5, sourceUrl:"https://platform.claude.com/docs/en/about-claude/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"anthropic-mid", provider:"Anthropic", name:"Claude Sonnet 5", tier:"balanced", inputPerMillion:2, outputPerMillion:10, cacheReadPerMillion:0.2, batchDiscount:0.5, sourceUrl:"https://platform.claude.com/docs/en/about-claude/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"anthropic-small", provider:"Anthropic", name:"Claude Haiku (verify current SKU)", tier:"economy", inputPerMillion:0.8, outputPerMillion:4, cacheReadPerMillion:0.08, batchDiscount:0.5, sourceUrl:"https://platform.claude.com/docs/en/about-claude/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"gemini-frontier", provider:"Google", name:"Gemini Pro (verify current SKU)", tier:"frontier", inputPerMillion:1.25, outputPerMillion:10, sourceUrl:"https://ai.google.dev/gemini-api/docs/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"gemini-mid", provider:"Google", name:"Gemini Flash (mid)", tier:"balanced", inputPerMillion:0.3, outputPerMillion:2.5, sourceUrl:"https://ai.google.dev/gemini-api/docs/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"gemini-small", provider:"Google", name:"Gemini Flash-Lite", tier:"economy", inputPerMillion:0.1, outputPerMillion:0.4, sourceUrl:"https://ai.google.dev/gemini-api/docs/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"mistral-frontier", provider:"Mistral", name:"Mistral Large (verify current SKU)", tier:"frontier", inputPerMillion:0.7, outputPerMillion:2.1, sourceUrl:"https://mistral.ai/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"mistral-mid", provider:"Mistral", name:"Mistral Medium (verify current SKU)", tier:"balanced", inputPerMillion:0.4, outputPerMillion:2, sourceUrl:"https://mistral.ai/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"mistral-small", provider:"Mistral", name:"Mistral Small", tier:"economy", inputPerMillion:0.15, outputPerMillion:0.6, sourceUrl:"https://mistral.ai/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"deepseek-frontier", provider:"DeepSeek", name:"DeepSeek Pro (verify current SKU)", tier:"frontier", inputPerMillion:0.66, outputPerMillion:1.98, sourceUrl:"https://api-docs.deepseek.com/quick_start/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"deepseek-mid", provider:"DeepSeek", name:"DeepSeek Flash (mid)", tier:"balanced", inputPerMillion:0.3, outputPerMillion:1.2, sourceUrl:"https://api-docs.deepseek.com/quick_start/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"deepseek-small", provider:"DeepSeek", name:"DeepSeek Flash (economy)", tier:"economy", inputPerMillion:0.15, outputPerMillion:0.6, sourceUrl:"https://api-docs.deepseek.com/quick_start/pricing", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"groq-frontier", provider:"Groq", name:"Llama hosted (large)", tier:"frontier", inputPerMillion:0.59, outputPerMillion:0.79, sourceUrl:"https://groq.com/pricing/", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"groq-mid", provider:"Groq", name:"Llama hosted (70B class)", tier:"balanced", inputPerMillion:0.59, outputPerMillion:0.79, sourceUrl:"https://groq.com/pricing/", checkedAt:"2026-12-20", status:"illustrative" },
  { id:"groq-small", provider:"Groq", name:"Llama hosted (small)", tier:"economy", inputPerMillion:0.05, outputPerMillion:0.08, sourceUrl:"https://groq.com/pricing/", checkedAt:"2026-12-20", status:"illustrative" }
];

export const providers = [...new Set(models.map(m => m.provider))];
export function getModel(id: string) { return models.find(m => m.id === id); }

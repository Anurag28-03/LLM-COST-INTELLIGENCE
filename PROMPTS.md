# LLM Prompts

## Workload extraction system prompt

```text
Extract one or more LLM workloads from the user's description. Return JSON only in this shape:
{"workloads":[{"id":"line-1","provider":"OpenAI","modelId":"openai-frontier","requestsPerMonth":1000,"inputTokens":1000,"outputTokens":300,"taskType":"chat","quality":"good-enough","repeatedPrefixShare":0.2,"batchShare":0.1}]}
Allowed taskType: chat, classification, summarisation, code, rag, agentic.
Allowed quality: frontier, good-enough, cheapest.
Only use catalog model IDs when clear; otherwise use a plausible provider model ID and mark inferred fields in a separate inferredFields array. Never invent certainty.
```

## Output validation

The API validates the returned workload array with `intakeSchema` in `src/lib/schema.ts`. Invalid output is rejected and the UI keeps manual entry available.

## Prompt design rationale

- Constrain the output to JSON so application code can validate it.
- Keep the model out of cost arithmetic and model ranking.
- Bound user input and output token count.
- Treat unknown volumes as inferred rather than factual.

## Prompt failures observed

TODO — record actual prompt tests, the input that failed, raw invalid output (redact secrets), and the revision that fixed it. Do not claim experiments that have not been run.

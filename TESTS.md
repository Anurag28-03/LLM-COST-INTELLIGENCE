# Tests

Run with `npm test`.

## Automated test inventory

| File | Coverage | Command |
|---|---|---|
| `src/lib/cost-engine.test.ts` | baseline monthly spend | `npm test` |
| `src/lib/cost-engine.test.ts` | zero token workload | `npm test` |
| `src/lib/cost-engine.test.ts` | downgrade does not increase cost | `npm test` |
| `src/lib/cost-engine.test.ts` | caching is bounded by eligible repeated input | `npm test` |
| `src/lib/cost-engine.test.ts` | sequential levers do not double-count | `npm test` |
| `src/lib/cost-engine.test.ts` | portfolio aggregation | `npm test` |
| `src/lib/schema.test.ts` | valid LLM output accepted | `npm test` |
| `src/lib/schema.test.ts` | malformed LLM output rejected | `npm test` |

Add integration tests for AI timeout/fallback, report persistence, lead validation, and rate-limit enforcement before submission.

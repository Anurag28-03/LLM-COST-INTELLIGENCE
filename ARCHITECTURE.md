# Architecture

## System diagram

```mermaid
flowchart TD
  U[Visitor] --> UI[Next.js client]
  UI --> LS[Local storage: draft workloads]
  UI --> IN[POST /api/intake]
  IN --> LLM[LLM provider]
  LLM --> Z[Zod schema validation]
  Z --> UI
  UI --> CE[Deterministic cost engine]
  CE --> R[Results and lever breakdown]
  UI --> RP[POST /api/reports]
  RP --> DB[(Supabase)]
  UI --> LP[POST /api/leads]
  LP --> DB
  LP --> EM[Resend email]
  PUB[Public report route] --> DB
```

## Plain-English input to report

1. User describes their workload.
2. `/api/intake` checks input type and a 4,000-character maximum.
3. The server sends a constrained JSON extraction prompt to the LLM.
4. Returned JSON is parsed and validated using Zod.
5. Invalid output, timeout, missing key, or provider failure returns an error; manual entry remains available.
6. User reviews and edits the extracted fields.
7. The cost engine computes costs from the selected catalogue and workload volumes.
8. The user can save a report to Supabase and share a public URL. Email/company information is stored separately in `leads`, not in public report JSON.

## Stack rationale

- Next.js + React + TypeScript: typed UI and server-side endpoints in one deployable application.
- Tailwind CSS: custom responsive UI without a purchased dashboard template.
- Zod: runtime validation at API boundaries.
- Supabase/Postgres: relational persistence with JSONB for report snapshots.
- Recharts: simple lever contribution visualization.
- Vitest: fast deterministic unit tests.
- Resend: transactional email provider.

## Cost and latency controls

Implemented: 4,000-character input limit, JSON-only response, output token cap, manual fallback, no LLM involvement in arithmetic.

Required before production: shared IP rate limiter (e.g. Redis/Upstash), durable daily spend ledger, request timeout, provider retry policy, idempotency, alerting, and hard rejection after the daily budget is exhausted. `DAILY_AI_BUDGET_USD` is documented but not yet enforced by the starter endpoint. Do not expose provider keys in the browser.

## Scaling to 10,000 reports/day

Move calculation into a stateless service, use a shared Redis rate limiter and queue asynchronous email/OG generation, add database indexes and connection pooling, cache immutable catalogue versions, store report snapshots with a pricing-version identifier, and monitor p95 latency, errors, AI token spend and database saturation. Separate public report reads from private lead records and apply retention policies.

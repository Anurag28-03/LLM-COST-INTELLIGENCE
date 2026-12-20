# TokenPilot — LLM Cost Optimizer

TokenPilot is a full-stack starter for developers and engineering leads who want to estimate LLM API spend and compare model, caching, batch, routing, and committed-capacity strategies. It provides editable multi-line workload inputs, a deterministic cost engine, an optional AI intake endpoint, and a dark analytics interface.

> **Important:** This is an implementation starter, not a submission-ready claim of completed work. The bundled model prices are explicitly illustrative and must be replaced with verified official prices. Real customer interviews, deployment, screenshots, video, production rate limiting, and six days of honest build-log entries remain to be completed.

## Quick start

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.

AI intake works only after setting `OPENAI_API_KEY`. Without it, the manual form continues to work. Reports and leads require Supabase; see `supabase/schema.sql`. Email requires Resend configuration.

## Environment variables

| Variable | Purpose |
|---|---|
| `OPENAI_API_KEY` | Server-only AI intake key |
| `OPENAI_MODEL` | Model used for extraction |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only database key |
| `RESEND_API_KEY` | Transactional email |
| `EMAIL_FROM` | Verified sender |
| `DAILY_AI_BUDGET_USD` | Intended hard daily AI spend ceiling; durable enforcement still needs implementation |

## Deploy

Push to GitHub and import the repository into Vercel. Add environment variables in Vercel, apply `supabase/schema.sql`, and deploy. Verify server-only secrets are never prefixed with `NEXT_PUBLIC_`.

## Current implementation status

- [x] Multi-line workload editor and local persistence
- [x] Six task types and three quality requirements
- [x] Deterministic cost calculation and lever breakdown
- [x] Basic optional AI intake route with schema validation
- [x] Supabase report/lead API scaffolding
- [x] Public report route
- [ ] Verified current provider catalogue and exact cache/batch rules
- [ ] Durable IP rate limiting and daily AI budget ledger
- [ ] OG image and X/Twitter card metadata
- [ ] Automated tests, CI, deployment, screenshots and demo video
- [ ] Real customer conversations and final business research

## Decisions

1. **Next.js App Router:** frontend and server routes live in one typed project, reducing deployment complexity for a small MVP.
2. **Deterministic math:** the LLM extracts workload facts only; calculations and recommendations are code, so outputs can be tested and reproduced.
3. **Manual fallback:** AI failure never blocks workload entry.
4. **Local storage before account creation:** users can experiment without login; server storage is used only when they save a report.
5. **Sequential levers:** model selection is applied first, followed by caching, batch, routing and committed capacity, so the same spend is not discounted twice. The assumptions are estimates and need production-grade provider-specific logic.

## Screenshots and demo

Add at least three genuine screenshots after running the application:
- `docs/screenshots/01-home.png`
- `docs/screenshots/02-workload.png`
- `docs/screenshots/03-results.png`

Demo video: **TODO — record and add a real walkthrough URL.**

## Deployed URL

**TODO — add the live Vercel/Netlify URL after deployment.**

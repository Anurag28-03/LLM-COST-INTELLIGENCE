# Deployment Checklist

- [ ] Replace every illustrative model price and model ID with a verified current SKU.
- [ ] Add official price URL, date checked, cache write/read rules, batch rules, context tier, and region.
- [ ] Validate model quality tiers against task-specific public benchmarks and your own test set.
- [ ] Configure Supabase and run `supabase/schema.sql`.
- [ ] Configure AI key, model, Resend key and verified sender as server-only environment variables.
- [ ] Implement shared IP rate limiting and a durable daily LLM spend cap before exposing AI intake publicly.
- [ ] Add consent, privacy policy, retention and abuse-reporting details.
- [ ] Run lint, type-check and tests; fix all failures.
- [ ] Deploy and test the live URL on mobile and desktop.
- [ ] Run Lighthouse and meet the assignment thresholds.
- [ ] Capture three genuine screenshots and record a real demo video.
- [ ] Complete six truthful dated build-log entries and make meaningful commits across at least five distinct days.
- [ ] Conduct and document three real customer conversations; never fabricate quotes.
- [ ] Complete the retrospective based on actual development decisions and bugs.

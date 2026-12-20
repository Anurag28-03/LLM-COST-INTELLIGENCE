# Product Metrics

## North Star

**Qualified optimization reports generated per month**: reports with a complete workload, reviewed assumptions, and a measurable opportunity or an explicit “already efficient” outcome. This measures delivered value and lead quality better than daily active users for a tool people may use only a few times per year.

## Input metrics

1. Workload completion rate: visitors who finish at least one valid workload.
2. Report share rate: completed reports that generate a public share.
3. Qualified lead rate: reports that lead to a consented email or booked call.

## First instrumentation

Track anonymous session ID, landing-page source, workload-started, workload-completed, AI-intake success/failure, manual fallback, report-generated, share-clicked, lead-submitted, and call-booked. Do not log raw prompts, email addresses, or company names in analytics events. Establish consent and retention rules.

## Direction-change threshold

If fewer than 20% of visitors complete a workload after 200 qualified visits, investigate onboarding and token estimation before adding features. If most completed reports show negligible savings, reposition around price-change monitoring and invoice verification rather than implying every team can save money.

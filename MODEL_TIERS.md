# Model Tiers

The starter uses a deliberately simple provisional tier field (`frontier`, `balanced`, `economy`) to demonstrate the recommendation pipeline. It is **not a defensible benchmark ranking** and must not be presented as one.

Before submission, create a task-specific matrix for chat, classification/extraction, summarisation, code generation, RAG/Q&A, and agentic/multi-step workloads. For each model placement, cite a public benchmark, leaderboard, or provider documentation link and explain the task-specific judgment. Record context window, tool use, structured output, latency, and reliability constraints. Quality tiers must be reviewed against the actual use case, not inferred from price.

Quality mapping currently used by code:
- `frontier`: only frontier catalogue entries are eligible.
- `good-enough`: at least balanced tier when the current model is frontier; otherwise the current tier floor.
- `cheapest`: any tier is eligible.

This is a placeholder policy, not an empirical quality guarantee.

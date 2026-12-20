import { z } from "zod";

export const workloadSchema = z.object({
  id: z.string().min(1),
  provider: z.string().min(1),
  modelId: z.string().min(1),
  requestsPerMonth: z.number().positive().max(1_000_000_000),
  inputTokens: z.number().nonnegative().max(10_000_000),
  outputTokens: z.number().nonnegative().max(10_000_000),
  taskType: z.enum(["chat", "classification", "summarisation", "code", "rag", "agentic"]),
  quality: z.enum(["frontier", "good-enough", "cheapest"]),
  repeatedPrefixShare: z.number().min(0).max(1),
  batchShare: z.number().min(0).max(1)
});

export const intakeSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(20)
});

export type Workload = z.infer<typeof workloadSchema>;

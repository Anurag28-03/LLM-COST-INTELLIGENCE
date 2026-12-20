import { describe,it,expect } from "vitest";
import { intakeSchema } from "./schema";
const valid={workloads:[{id:"line-1",provider:"OpenAI",modelId:"openai-frontier",requestsPerMonth:1000,inputTokens:500,outputTokens:200,taskType:"chat",quality:"good-enough",repeatedPrefixShare:.2,batchShare:.1}]};
describe("AI intake schema",()=>{
  it("accepts valid structured workload output",()=>{ expect(intakeSchema.safeParse(valid).success).toBe(true); });
  it("rejects invalid task types and out-of-range shares",()=>{ const bad=structuredClone(valid); (bad.workloads[0] as any).taskType="guessing"; (bad.workloads[0] as any).batchShare=1.5; expect(intakeSchema.safeParse(bad).success).toBe(false); });
});

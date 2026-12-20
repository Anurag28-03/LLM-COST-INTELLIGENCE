import { describe,it,expect } from "vitest";
import { calculateLine, calculatePortfolio, monthlyModelCost } from "./cost-engine";
import type { Workload } from "./schema";
const base:Workload={id:"test",provider:"OpenAI",modelId:"openai-frontier",requestsPerMonth:1000,inputTokens:1000,outputTokens:500,taskType:"chat",quality:"frontier",repeatedPrefixShare:0,batchShare:0};
describe("cost engine",()=>{
  it("calculates baseline monthly spend per million tokens",()=>{ expect(monthlyModelCost(base,{id:"x",provider:"x",name:"x",tier:"frontier",inputPerMillion:2,outputPerMillion:4,sourceUrl:"",checkedAt:"",status:"illustrative"})).toBe(4); });
  it("returns zero for a zero-token workload",()=>{ expect(monthlyModelCost({...base,inputTokens:0,outputTokens:0},{id:"x",provider:"x",name:"x",tier:"frontier",inputPerMillion:2,outputPerMillion:4,sourceUrl:"",checkedAt:"",status:"illustrative"})).toBe(0); });
  it("does not recommend a more expensive model for a frontier-only request",()=>{ const r=calculateLine(base); expect(r.optimizedCost).toBeLessThanOrEqual(r.currentCost); });
  it("does not apply cache savings when repeated prefix share is zero",()=>{ const r=calculateLine({...base,modelId:"anthropic-frontier"}); expect(r.levers.find(x=>x.name==="Prompt caching")?.savings).toBe(0); });
  it("keeps total sequential lever savings within baseline spend",()=>{ const r=calculateLine({...base,modelId:"anthropic-frontier",repeatedPrefixShare:1,batchShare:1,quality:"cheapest"}); const total=r.levers.reduce((s,x)=>s+x.savings,0); expect(total).toBeLessThanOrEqual(r.currentCost+1e-9); expect(r.optimizedCost).toBeGreaterThanOrEqual(0); });
  it("aggregates portfolio lines",()=>{ const r=calculatePortfolio([base,{...base,id:"two"}]); expect(r.lines).toHaveLength(2); expect(r.currentMonthly).toBeCloseTo(2*monthlyModelCost(base,(awaitlessModel()))); });
});
function awaitlessModel(){ return {id:"openai-frontier",provider:"OpenAI",name:"GPT flagship",tier:"frontier" as const,inputPerMillion:2,outputPerMillion:8,sourceUrl:"",checkedAt:"",status:"illustrative" as const}; }

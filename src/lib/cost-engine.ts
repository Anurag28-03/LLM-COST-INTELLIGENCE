import { models, getModel, type Model } from "./catalog";
import type { Workload } from "./schema";

export type Lever = { name: string; savings: number; explanation: string };
export type LineResult = {
  workload: Workload; currentModel: Model; recommendedModel: Model;
  currentCost: number; optimizedCost: number; levers: Lever[];
  options: Model[];
};

const tierRank = { economy: 1, balanced: 2, frontier: 3 } as const;
function meetsQuality(candidate: Model, current: Model, quality: Workload["quality"]) {
  if (quality === "frontier") return candidate.tier === "frontier";
  if (quality === "good-enough") return tierRank[candidate.tier] >= Math.min(2, tierRank[current.tier]);
  return true;
}
export function monthlyModelCost(w: Workload, model: Model) {
  return w.requestsPerMonth * (
    w.inputTokens * model.inputPerMillion + w.outputTokens * model.outputPerMillion
  ) / 1_000_000;
}
function cheapestCandidate(w: Workload, current: Model) {
  const candidates = models.filter(m => meetsQuality(m, current, w.quality));
  return candidates.sort((a,b) => monthlyModelCost(w,a)-monthlyModelCost(w,b))[0] ?? current;
}

export function calculateLine(w: Workload): LineResult {
  const current = getModel(w.modelId);
  if (!current) throw new Error(`Unknown model: ${w.modelId}`);
  const recommendation = cheapestCandidate(w, current);
  const currentCost = monthlyModelCost(w, current);
  const downgradeCost = monthlyModelCost(w, recommendation);
  let running = downgradeCost;
  const levers: Lever[] = [];
  // Apply levers in a fixed sequence to prevent overlapping savings:
  // 1) choose a replacement model; 2) cache only on that selected model;
  // 3) batch only the non-cached portion; 4) route easy traffic; 5) capacity discount.
  const downgradeSaving = Math.max(0, currentCost - downgradeCost);
  levers.push({ name:"Model selection", savings:downgradeSaving, explanation:"Cheapest catalog model satisfying the selected quality floor." });

  const cacheEligibleInput = w.inputTokens * w.repeatedPrefixShare;
  const cacheReadRate = recommendation.cacheReadPerMillion;
  const cacheSaving = cacheReadRate === undefined ? 0 :
    w.requestsPerMonth * cacheEligibleInput * (recommendation.inputPerMillion-cacheReadRate) / 1_000_000;
  const actualCacheSaving = Math.min(running, Math.max(0, cacheSaving));
  running -= actualCacheSaving;
  levers.push({ name:"Prompt caching", savings:actualCacheSaving, explanation: cacheReadRate === undefined ? "No cache-read rate configured for this model." : "Applied to repeated-prefix tokens on the selected model." });

  const batchSaving = running * w.batchShare * (recommendation.batchDiscount ?? 0);
  running -= batchSaving;
  levers.push({ name:"Batch processing", savings:batchSaving, explanation:"Applied only to the batch-eligible share remaining after caching." });

  const routableShare = w.taskType === "classification" || w.taskType === "summarisation" ? 0.2 : 0.1;
  const routingSaving = running * routableShare * 0.15; // Conservative 15% blended saving on routed share.
  running -= routingSaving;
  levers.push({ name:"Smart routing", savings:routingSaving, explanation:`Assumes ${Math.round(routableShare*100)}% of requests are easy and can use a model costing 15% less; validate quality before rollout.` });

  const capacitySaving = running * 0.20;
  running -= capacitySaving;
  levers.push({ name:"Meterline committed capacity", savings:capacitySaving, explanation:"Illustrative additional 20% discount on remaining list-price spend, as specified in the brief." });

  const options = models.filter(m => meetsQuality(m,current,w.quality))
    .sort((a,b) => monthlyModelCost(w,a)-monthlyModelCost(w,b)).slice(0,3);
  return { workload:w, currentModel:current, recommendedModel:recommendation, currentCost,
    optimizedCost:Math.max(0,running), levers, options };
}
export function calculatePortfolio(workloads: Workload[]) {
  const lines = workloads.map(calculateLine);
  const current = lines.reduce((s,l)=>s+l.currentCost,0);
  const optimized = lines.reduce((s,l)=>s+l.optimizedCost,0);
  return { lines, currentMonthly:current, optimizedMonthly:optimized,
    monthlySavings:Math.max(0,current-optimized), annualSavings:Math.max(0,(current-optimized)*12),
    leverTotals: lines.flatMap(l=>l.levers).reduce<Record<string,number>>((acc,l)=>{
      acc[l.name]=(acc[l.name]??0)+l.savings; return acc;
    },{}) };
}

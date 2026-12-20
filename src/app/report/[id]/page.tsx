import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata> {
  const {id}=await params;
  return { title:"Shared LLM Cost Report | TokenPilot", description:"A public LLM cost optimization estimate.",
    openGraph:{ title:"LLM cost optimization report", description:"See the estimated savings and optimization breakdown.", images:[`/report/${id}/opengraph-image`] },
    twitter:{ card:"summary_large_image", title:"LLM cost optimization report", images:[`/report/${id}/opengraph-image`] } };
}
export default async function SharedReport({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  if(!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) notFound();
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY);
  const {data,error}=await db.from("reports").select("result,created_at").eq("id",id).single();
  if(error||!data) notFound();
  const r=data.result;
  return <main className="mx-auto max-w-4xl px-6 py-12"><p className="text-sm text-teal-300">TOKENPILOT · PUBLIC REPORT</p><h1 className="mt-3 text-3xl font-bold">LLM cost optimization report</h1><p className="mt-2 text-sm text-slate-400">Generated {new Date(data.created_at).toLocaleDateString()} · Personal and company details are not included.</p><div className="mt-8 grid gap-4 sm:grid-cols-3">{[["Current monthly",r.currentMonthly],["Optimized monthly",r.optimizedMonthly],["Annual savings",r.annualSavings]].map(([label,value])=><div className="rounded-xl border border-slate-700 bg-slate-900 p-5" key={label}><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-2xl font-bold">${Number(value).toFixed(2)}</p></div>)}</div><h2 className="mt-10 text-xl font-bold">Workload breakdown</h2><div className="mt-4 space-y-3">{r.lines.map((line:any)=><div key={line.workload.id} className="rounded-xl border border-slate-700 bg-slate-900 p-4"><p className="font-semibold">{line.currentModel.name} → {line.recommendedModel.name}</p><p className="mt-1 text-sm text-slate-400">Monthly saving: ${(line.currentCost-line.optimizedCost).toFixed(2)}</p></div>)}</div></main>;
}

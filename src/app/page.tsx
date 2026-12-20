 "use client";
import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Bot, Calculator, ChevronRight, Plus, Sparkles, Trash2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { models, providers } from "@/lib/catalog";
import { calculatePortfolio } from "@/lib/cost-engine";
import type { Workload } from "@/lib/schema";

const initial: Workload = { id:"workload-1", provider:"OpenAI", modelId:"openai-frontier", requestsPerMonth:40000,
  inputTokens:1800, outputTokens:450, taskType:"chat", quality:"good-enough", repeatedPrefixShare:.35, batchShare:.2 };
const money = (n:number) => n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
export default function Home() {
  const [workloads,setWorkloads] = useState<Workload[]>([initial]);
  const [description,setDescription] = useState("");
  const [notice,setNotice] = useState("Demo pricing is illustrative. Verify official prices before relying on estimates.");
  const [aiBusy,setAiBusy] = useState(false);
  useEffect(()=>{ try { const saved=localStorage.getItem("tokenpilot-workloads"); if(saved) setWorkloads(JSON.parse(saved)); } catch {} },[]);
  useEffect(()=>{ localStorage.setItem("tokenpilot-workloads",JSON.stringify(workloads)); },[workloads]);
  const report = useMemo(()=>calculatePortfolio(workloads),[workloads]);
  const update = (id:string, patch:Partial<Workload>) => setWorkloads(prev=>prev.map(w=>w.id===id?{...w,...patch}:w));
  const add = () => setWorkloads(prev=>[...prev,{...initial,id:crypto.randomUUID(),provider:"OpenAI",modelId:"openai-frontier",taskType:"classification"}]);
  const intake = async () => {
    if(!description.trim()) { setNotice("Describe your workload first."); return; }
    setAiBusy(true); setNotice("AI intake is not configured yet. Use the editable manual workload form below.");
    try {
      const response=await fetch("/api/intake",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({description})});
      if(response.ok) { const data=await response.json(); if(data.workloads?.length) setWorkloads(data.workloads); setNotice("Extracted workload loaded. Review every inferred value before calculating."); }
    } catch { /* graceful manual fallback */ }
    finally { setAiBusy(false); }
  };
  const [savedUrl,setSavedUrl] = useState("");
  const [email,setEmail] = useState("");
  const [saving,setSaving] = useState(false);
  const [leadBusy,setLeadBusy] = useState(false);
  const saveReport = async () => {
    setSaving(true); setSavedUrl("");
    try {
      const res=await fetch("/api/reports",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({workloads})});
      const data=await res.json();
      if(!res.ok) throw new Error(data.error??"Could not save report");
      setSavedUrl(`${window.location.origin}${data.url}`);
      setNotice("Report saved. Copy the public link below.");
    } catch(e) { setNotice(e instanceof Error?e.message:"Report save failed."); }
    finally { setSaving(false); }
  };
  const saveLead = async () => {
    if(!savedUrl) { setNotice("Save a report before requesting an emailed copy."); return; }
    setLeadBusy(true);
    try {
      const reportId=savedUrl.split("/").pop();
      const res=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,reportId})});
      const data=await res.json();
      if(!res.ok) throw new Error(data.error??"Could not save email");
      setNotice("Email saved. Check your inbox if email delivery is configured.");
    } catch(e) { setNotice(e instanceof Error?e.message:"Email capture failed."); }
    finally { setLeadBusy(false); }
  };
  const chartData=Object.entries(report.leverTotals).map(([name,savings])=>({name,savings:Number(savings.toFixed(2))}));
  return <main className="min-h-screen">
    <header className="border-b border-slate-800 px-6 py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3"><div className="rounded-xl bg-teal-300/10 p-2 text-teal-300"><Activity/></div><div><div className="text-lg font-bold tracking-tight">tokenpilot<span className="text-teal-300">.</span></div><div className="text-xs muted">LLM COST INTELLIGENCE</div></div></div>
        <div className="hidden text-sm muted sm:block">No account required · Private by default</div>
      </div>
    </header>
    <div className="mx-auto max-w-7xl px-5 py-10">
      <section className="mb-9 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
        <div className="py-4"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-300/5 px-3 py-1 text-xs text-teal-200"><Sparkles size={14}/> Find waste in your AI bill</div>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Your LLM bill is negotiable. <span className="accent">Find out by how much.</span></h1>
          <p className="mt-5 max-w-xl leading-7 muted">Model swaps, prompt caching, batch pricing and smarter routing — one transparent estimate, with the assumptions shown.</p>
        </div>
        <div className="panel p-5">
          <div className="mb-3 flex items-center gap-2 font-semibold"><Bot size={18} className="accent"/> Describe your workload</div>
          <textarea className="field min-h-32 resize-y" value={description} onChange={e=>setDescription(e.target.value)} placeholder={'Example: We run a support bot on a frontier model, 40k chats per month, around 1,800 input and 450 output tokens. The system prompt is repeated and ticket tagging runs overnight.'}/>
          <div className="mt-3 flex items-center justify-between gap-3"><span className="text-xs muted">AI extraction is optional; manual mode always works.</span><button className="btn flex items-center gap-2" onClick={intake} disabled={aiBusy}>{aiBusy?"Working…":"Extract workload"} <ChevronRight size={16}/></button></div>
        </div>
      </section>
      <div className="mb-5 rounded-lg border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-sm text-amber-100">{notice}</div>
      <section className="mb-6 flex flex-wrap items-center gap-3">
        <button className="btn" onClick={saveReport} disabled={saving}>{saving?"Saving report…":"Save & create share link"}</button>
        {savedUrl && <button className="rounded-lg border border-teal-300/50 px-4 py-2 text-sm text-teal-200" onClick={()=>navigator.clipboard.writeText(savedUrl)}>Copy public link</button>}
        {savedUrl && <span className="max-w-full break-all text-xs text-slate-400">{savedUrl}</span>}
      </section>
      {savedUrl && <section className="panel mb-6 flex flex-wrap items-end gap-3 p-4">
        <label className="min-w-56 flex-1"><span className="mb-1 block text-xs muted">Email me this report</span><input className="field" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label>
        <button className="btn" disabled={leadBusy||!email} onClick={saveLead}>{leadBusy?"Sending…":"Email report"}</button>
      </section>}
      <section className="grid gap-4 md:grid-cols-3">
        <Metric label="Current monthly spend" value={money(report.currentMonthly)} icon={<Calculator/>}/>
        <Metric label="Optimized monthly spend" value={money(report.optimizedMonthly)} icon={<ArrowDownRight/>}/>
        <Metric label="Potential annual savings" value={money(report.annualSavings)} icon={<ArrowUpRight/>} highlight/>
      </section>
      <section className="mt-9 grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
        <div className="panel p-5">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-bold">Your workloads</h2><p className="mt-1 text-sm muted">Edit assumptions. Changes recalculate instantly.</p></div><button onClick={add} className="flex items-center gap-2 rounded-lg border border-slate-600 px-3 py-2 text-sm"><Plus size={16}/> Add line</button></div>
          <div className="space-y-5">
            {workloads.map((w,i)=><div key={w.id} className="rounded-xl border border-slate-700/80 p-4">
              <div className="mb-3 flex items-center justify-between"><span className="text-sm font-semibold">Workload {i+1}</span>{workloads.length>1&&<button aria-label="Remove workload" onClick={()=>setWorkloads(p=>p.filter(x=>x.id!==w.id))} className="muted"><Trash2 size={16}/></button>}</div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Provider"><select className="field" value={w.provider} onChange={e=>{const p=e.target.value;const first=models.find(m=>m.provider===p)!;update(w.id,{provider:p,modelId:first.id});}}>{providers.map(p=><option key={p}>{p}</option>)}</select></Field>
                <Field label="Model"><select className="field" value={w.modelId} onChange={e=>update(w.id,{modelId:e.target.value})}>{models.filter(m=>m.provider===w.provider).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></Field>
                <Field label="Requests / month"><input className="field" type="number" min="1" value={w.requestsPerMonth} onChange={e=>update(w.id,{requestsPerMonth:Math.max(1,Number(e.target.value))})}/></Field>
                <Field label="Average input tokens / request"><input className="field" type="number" min="0" value={w.inputTokens} onChange={e=>update(w.id,{inputTokens:Math.max(0,Number(e.target.value))})}/></Field>
                <Field label="Average output tokens / request"><input className="field" type="number" min="0" value={w.outputTokens} onChange={e=>update(w.id,{outputTokens:Math.max(0,Number(e.target.value))})}/></Field>
                <Field label="Task type"><select className="field" value={w.taskType} onChange={e=>update(w.id,{taskType:e.target.value as Workload["taskType"]})}>{[["chat","Chat"],["classification","Classification / extraction"],["summarisation","Summarisation"],["code","Code generation"],["rag","RAG / Q&A"],["agentic","Agentic / multi-step"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></Field>
                <Field label="Quality requirement"><select className="field" value={w.quality} onChange={e=>update(w.id,{quality:e.target.value as Workload["quality"]})}><option value="frontier">Must stay frontier</option><option value="good-enough">Good enough is fine</option><option value="cheapest">Cheapest that works</option></select></Field>
                <Field label={`Repeated prefix: ${Math.round(w.repeatedPrefixShare*100)}%`}><input className="w-full accent-teal-300" type="range" min="0" max="1" step=".05" value={w.repeatedPrefixShare} onChange={e=>update(w.id,{repeatedPrefixShare:Number(e.target.value)})}/></Field>
                <Field label={`Batch eligible: ${Math.round(w.batchShare*100)}%`}><input className="w-full accent-teal-300" type="range" min="0" max="1" step=".05" value={w.batchShare} onChange={e=>update(w.id,{batchShare:Number(e.target.value)})}/></Field>
              </div>
            </div>)}
          </div>
        </div>
        <div className="space-y-6">
          <div className="panel p-5"><h2 className="text-lg font-bold">Savings by lever</h2><p className="mt-1 text-sm muted">Sequential estimates; no stacked discounts on the same spend.</p><div className="mt-5 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} layout="vertical" margin={{left:12,right:15}}><CartesianGrid stroke="#24374b" strokeDasharray="3 3"/><XAxis type="number" tick={{fill:"#91a4ba",fontSize:11}}/><YAxis type="category" dataKey="name" width={145} tick={{fill:"#c5d1df",fontSize:11}}/><Tooltip formatter={(v)=>money(Number(v))} contentStyle={{background:"#0d1b2b",border:"1px solid #294057",borderRadius:10}}/><Bar dataKey="savings" fill="#56d6bd" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer></div></div>
          <div className="panel p-5"><h2 className="mb-4 text-lg font-bold">Line-by-line recommendation</h2>{report.lines.map((line,i)=><div key={line.workload.id} className="border-b border-slate-700 py-4 last:border-0"><div className="flex justify-between gap-3"><div><div className="text-sm font-semibold">{line.currentModel.name}</div><div className="mt-1 text-xs muted">Consider {line.recommendedModel.name}</div></div><div className="text-right"><div className="font-semibold accent">{money(line.currentCost-line.optimizedCost)}</div><div className="text-xs muted">estimated monthly saving</div></div></div><div className="mt-2 text-xs muted">Top alternatives: {line.options.map(m=>m.name).join(" · ")}</div></div>)}</div>
          <div className="panel p-5"><h2 className="text-lg font-bold">Pricing transparency</h2><p className="mt-2 text-sm leading-6 muted">The bundled catalogue is demonstration data, not a live price feed. Each model links to its provider's official pricing page. Confirm model availability, cache eligibility, batch rules and prices before making a purchasing decision.</p><div className="mt-3 text-xs muted">{models.length} catalogue entries · {models.filter(m=>m.status==="illustrative").length} illustrative entries</div></div>
        </div>
      </section>
      <footer className="mt-12 border-t border-slate-800 py-6 text-xs muted">TokenPilot · Estimates are directional, not guaranteed. Always validate quality on representative production traffic.</footer>
    </div>
  </main>;
}
function Metric({label,value,icon,highlight=false}:{label:string;value:string;icon:React.ReactNode;highlight?:boolean}) { return <div className="panel p-5"><div className="flex items-center justify-between text-sm muted"><span>{label}</span><span className={highlight?"accent":""}>{icon}</span></div><div className={`mt-3 text-3xl font-bold tracking-tight ${highlight?"accent":""}`}>{value}</div></div>; }
function Field({label,children}:{label:string;children:React.ReactNode}) { return <label className="block"><span className="mb-1.5 block text-xs muted">{label}</span>{children}</label>; }

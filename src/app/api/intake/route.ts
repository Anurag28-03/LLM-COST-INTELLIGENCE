import { NextRequest, NextResponse } from "next/server";
import { intakeSchema } from "@/lib/schema";

const systemPrompt = `Extract one or more LLM workloads from the user's description. Return JSON only in this shape:
{"workloads":[{"id":"line-1","provider":"OpenAI","modelId":"openai-frontier","requestsPerMonth":1000,"inputTokens":1000,"outputTokens":300,"taskType":"chat","quality":"good-enough","repeatedPrefixShare":0.2,"batchShare":0.1}]}
Allowed taskType: chat, classification, summarisation, code, rag, agentic.
Allowed quality: frontier, good-enough, cheapest.
Only use catalog model IDs when clear; otherwise use a plausible provider model ID and mark inferred fields in a separate inferredFields array. Never invent certainty.`;
export async function POST(req:NextRequest) {
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0]??"unknown";
  const key=process.env.OPENAI_API_KEY;
  const body=await req.json().catch(()=>null);
  if(!body || typeof body.description!=="string" || body.description.length>4000)
    return NextResponse.json({error:"Description must be text under 4,000 characters."},{status:400});
  if(!key) return NextResponse.json({error:"AI is not configured. Continue with the manual form."},{status:503});
  // Production deployment: replace this in-memory placeholder with a shared Redis/Upstash
  // limiter and a durable daily token-cost ledger keyed by date. Never trust client IP alone.
  void ip;
  try {
    const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",
      headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:process.env.OPENAI_MODEL??"gpt-4.1-mini",temperature:0,
        response_format:{type:"json_object"},max_tokens:1200,
        messages:[{role:"system",content:systemPrompt},{role:"user",content:body.description}]})});
    if(!response.ok) throw new Error("LLM request failed");
    const payload=await response.json();
    const parsed=JSON.parse(payload.choices?.[0]?.message?.content??"{}");
    const validated=intakeSchema.safeParse(parsed);
    if(!validated.success) return NextResponse.json({error:"AI returned invalid workload data. Use the manual form."},{status:422});
    return NextResponse.json(validated.data);
  } catch {
    return NextResponse.json({error:"AI intake failed. Your manual form is still available."},{status:502});
  }
}

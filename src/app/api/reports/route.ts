import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { intakeSchema } from "@/lib/schema";
import { calculatePortfolio } from "@/lib/cost-engine";

export async function POST(req:NextRequest) {
  const body=await req.json().catch(()=>null);
  const parsed=intakeSchema.safeParse(body?.workloads ? {workloads:body.workloads} : null);
  if(!parsed.success) return NextResponse.json({error:"Invalid report data."},{status:400});
  if(!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
    return NextResponse.json({error:"Report storage is not configured."},{status:503});
  const reportId=randomUUID();
  const result=calculatePortfolio(parsed.data.workloads);
  const supabase=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY);
  const {error}=await supabase.from("reports").insert({id:reportId,workloads:parsed.data.workloads,result,created_at:new Date().toISOString()});
  if(error) return NextResponse.json({error:"Could not save report."},{status:500});
  return NextResponse.json({id:reportId,url:`/report/${reportId}`});
}

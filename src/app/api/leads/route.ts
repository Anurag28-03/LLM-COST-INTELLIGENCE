import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
const schema=z.object({email:z.email(),reportId:z.uuid().optional(),company:z.string().max(120).optional(),role:z.string().max(120).optional(),spendBand:z.string().max(80).optional()});
export async function POST(req:NextRequest) {
  const input=schema.safeParse(await req.json().catch(()=>null));
  if(!input.success) return NextResponse.json({error:"Enter a valid email address."},{status:400});
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({error:"Storage unavailable."},{status:503});
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY);
  const {error}=await db.from("leads").insert({email:input.data.email,report_id:input.data.reportId,company:input.data.company,role:input.data.role,spend_band:input.data.spendBand});
  if(error) return NextResponse.json({error:"Could not save your email."},{status:500});
  if(process.env.RESEND_API_KEY && process.env.EMAIL_FROM && input.data.reportId) {
    const resend=new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({from:process.env.EMAIL_FROM,to:input.data.email,subject:"Your TokenPilot report",html:`<p>Your report is ready: <a href="${process.env.NEXT_PUBLIC_APP_URL??""}/report/${input.data.reportId}">Open report</a></p>`});
  }
  return NextResponse.json({ok:true});
}

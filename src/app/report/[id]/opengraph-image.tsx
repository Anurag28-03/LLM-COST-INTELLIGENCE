import { ImageResponse } from "next/og";
import { createClient } from "@supabase/supabase-js";
export const runtime = "edge";
export const alt = "TokenPilot LLM cost optimization report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  let savings="Savings report";
  if(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY);
    const {data}=await db.from("reports").select("result").eq("id",id).single();
    if(data?.result) savings=`$${Number(data.result.annualSavings).toLocaleString("en-US",{maximumFractionDigits:0})} annual savings`;
  }
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:80,background:"#07111f",color:"#e8eef7",fontFamily:"Arial"}}>
    <div style={{fontSize:28,color:"#56d6bd",letterSpacing:5}}>TOKENPILOT</div>
    <div style={{fontSize:64,fontWeight:700,marginTop:35}}>Your LLM spend,</div>
    <div style={{fontSize:64,fontWeight:700,color:"#56d6bd"}}>optimized.</div>
    <div style={{fontSize:42,marginTop:35}}>{savings}</div>
    <div style={{fontSize:22,color:"#91a4ba",marginTop:28}}>A transparent estimate of model and pricing opportunities</div>
  </div>,size);
}

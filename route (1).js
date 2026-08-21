import {deposit} from "../../../../lib/starindopay";
export const runtime="nodejs";
export async function POST(req){
 try{
  const {depositId}=await req.json();
  if(!depositId)return Response.json({message:"depositId wajib."},{status:400});
  const cookies={sid:process.env.SID||"",user_id:process.env.USER_ID||"",user_key:process.env.USER_KEY||"",csrf_cookie:process.env.CSRF_COOKIE||""};
  // Reuse the connector's authenticated status page without waiting/polling.
  const axios=(await import("axios")).default;
  const cheerio=(await import("cheerio")).default;
  const base="https://starindopay.com";
  const cookie=Object.entries(cookies).filter(([,v])=>v).map(([k,v])=>`${k}=${v}`).join("; ");
  const r=await axios.get(`${base}/akun/deposit/view/${encodeURIComponent(depositId)}`,{headers:{cookie},timeout:15000});
  const $=cheerio.load(r.data); const success=$(".status-success").length>0;
  let text=""; $("table tr").each((_,el)=>{const c=$(el).find("td");if($(c[0]).text().trim().toLowerCase()==="status")text=$(c[1]).text().trim()});
  return Response.json({depositId,status:success?"SUKSES":text||"PENDING"});
 }catch(e){return Response.json({message:e.message||"Gagal cek status."},{status:500})}
}
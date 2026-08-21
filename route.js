import {deposit} from "../../../../lib/starindopay";
export const runtime="nodejs";
export async function POST(req){
 try{
  const {amount}=await req.json();
  if(!Number.isInteger(amount)||amount<1000)return Response.json({message:"Nominal tidak valid."},{status:400});
  const cookies={sid:process.env.SID||"",user_id:process.env.USER_ID||"",user_key:process.env.USER_KEY||"",csrf_cookie:process.env.CSRF_COOKIE||""};
  if(!cookies.user_id||!cookies.user_key)return Response.json({message:"Credential StarindoPay belum diatur di Vercel Environment Variables."},{status:500});
  const {info}=await deposit({cookies,nominal:amount,pollInterval:10000,timeout:120000});
  return Response.json({depositId:info.depositId,nominal:info.nominal,fee:info.fee,net:info.net,qrisText:info.qrisText,qrisImage:info.qrisImage,expired:info.expired,partnerReff:info.partnerReff});
 }catch(e){console.error(e);return Response.json({message:e.message||"Gagal membuat QRIS."},{status:500})}
}
 "use client";
import {useState} from "react";
export default function Home(){
 const [amount,setAmount]=useState(""); const [p,setP]=useState(null); const [err,setErr]=useState(""); const [busy,setBusy]=useState(false);
 async function create(){
  setErr("");setP(null);const n=Number(amount);
  if(!Number.isInteger(n)||n<1000)return setErr("Nominal minimal Rp1.000.");
  setBusy(true);
  try{const r=await fetch("/api/qris/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({amount:n})});const d=await r.json();if(!r.ok)throw Error(d.message||"Gagal");setP(d)}
  catch(e){setErr(e.message)}finally{setBusy(false)}
 }
 return <main><div className="wrap"><div className="brand">PPOB <span>QRIS</span></div><h1>Bayar top-up<br/><em>via QRIS.</em></h1><p className="desc">QRIS dibuat dari connector StarindoPay yang Anda berikan.</p>
 <section className="card"><label>Nominal</label><input inputMode="numeric" value={amount} onChange={e=>setAmount(e.target.value.replace(/\D/g,""))} placeholder="25000"/><button onClick={create} disabled={busy}>{busy?"Membuat QRIS...":"Buat QRIS"}</button>{err&&<p className="err">{err}</p>}
 {p&&<div className="payment"><h2>Scan QRIS</h2>{p.qrisImage&&<img src={p.qrisImage} alt="QRIS"/>}<p>Deposit ID: <b>{p.depositId}</b></p><p>Nominal: Rp {Number(p.nominal).toLocaleString("id-ID")}</p>{p.expired&&<p>Expired: {p.expired}</p>}<textarea readOnly value={p.qrisText||""}/><p className="muted">Status bisa dicek lewat endpoint status menggunakan Deposit ID.</p></div>}</section></div></main>
}
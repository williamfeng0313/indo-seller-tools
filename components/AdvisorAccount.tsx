"use client";
import {useEffect,useState} from "react";
import {getApps,initializeApp} from "firebase/app";
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,sendEmailVerification,signInWithEmailAndPassword,sendPasswordResetEmail,signOut} from "firebase/auth";
import BatchProfit from "./BatchProfit";
import config from "../firebase-web.json";

function auth(){
 return getAuth(getApps()[0]??initializeApp(config));
}
type Pass={live?:boolean,until:number,count:number};
export type Usage={used:number,limit:number,pass?:Pass};
export async function advisorRequest(payload:Record<string,string>){
 const client=auth();
 await client.authStateReady();
 const u=client.currentUser;
 const token=u?.emailVerified?await u.getIdToken():null;
 const res=await fetch("https://indo-seller-tools.pages.dev/tools/advisor-insight",{
   method:"POST",headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},
   credentials:"omit",cache:"no-store",body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)
 });
 const data=await res.json();
 return {data,status:res.status};
}

export default function Account({id,usage,refresh}:{id:boolean,usage:Usage|null,refresh:()=>void}){
 const t=(a:string,b:string)=>id?b:a;
 const [email,setEmail]=useState("");
 const [mode,setMode]=useState("login");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 useEffect(()=>{
   if(!config.apiKey)return;
   return onAuthStateChanged(auth(),u=>{
   setEmail(u?.emailVerified?u.email||"":"");
   refresh();
   });
 },[refresh]);
 if(!config.apiKey)return <p role="status">{t("Account service unavailable. Calculators still work.","Layanan akun belum tersedia. Kalkulator tetap berfungsi.")}</p>;
 const modes:Record<string,string>={login:t("Sign in","Masuk"),signup:t("Register","Daftar"),reset:t("Reset password","Atur ulang sandi"),resend:t("Resend verification","Kirim ulang verifikasi")};
 async function submit(form:HTMLFormElement){
   if(busy)return;
   setBusy(true);setMessage("");
   const fields=new FormData(form);
   const address=String(fields.get("email")).trim(),password=String(fields.get("password"));
   const client=auth();
   client.languageCode=id?"id":"en";
   try{
     if(mode==="reset"){
       await sendPasswordResetEmail(client,address);
       setMessage(t("If registered, check your email for a reset link.","Jika terdaftar, periksa email untuk tautan reset."));
     }else{
       const {user}=await (mode==="signup"?createUserWithEmailAndPassword:signInWithEmailAndPassword)(client,address,password);
       if(!user.emailVerified){
         try{
           if(mode!=="login")await sendEmailVerification(user);
           setMessage(mode==="login"?t("Verify your email first or resend the link.","Verifikasi email dulu atau kirim ulang tautan."):t("Check your inbox and spam folder. Verify once, then sign in with your password.","Periksa kotak masuk dan spam. Verifikasi sekali, lalu masuk dengan sandi."));
         }finally{await signOut(client)}
       }
     }
     form.reset();setMode("login");
   }catch(e){
     const code=(e as {code?:string}).code;
     setMessage(code==="auth/too-many-requests"?t("Too many attempts. Try later.","Terlalu banyak percobaan. Coba lagi nanti."):t("Could not complete this request. Check your details, try signing in or reset your password.","Permintaan gagal. Periksa data, coba masuk atau atur ulang sandi."));
   }finally{setBusy(false)}
 }
 return <section id="account" data-clarity-mask="true" className="my-5 rounded-2xl border border-emerald-900/15 bg-white p-5 text-sm">
 <div className="flex flex-wrap items-center justify-between gap-3">
 <strong className="break-all">{email||t("Guest","Tamu")} · {usage?Math.max(0,usage.limit-usage.used)+" / "+usage.limit+t(" AI tips left"," saran AI tersisa"):t("Quota not yet available","Kuota belum tersedia")}</strong>
 {email&&<button className="underline" onClick={()=>signOut(auth())}>{t("Sign out","Keluar")}</button>}</div>
 <p className="mt-2 text-slate-600">{t("3 tips per guest IP or 10 per verified account. Resets at 07:00 WIB. Cached tips count. Calculators are unlimited.","3 saran per IP tamu atau 10 per akun terverifikasi. Reset pukul 07.00 WIB. Saran tersimpan tetap dihitung. Kalkulator tanpa batas.")}</p>
 {email&&usage?.pass&&<TopUp key={email} email={email} id={id} active={usage.limit===50} pass={usage.pass} refresh={refresh}/>}
 {!email&&<details className="mt-3" open><summary className="cursor-pointer font-bold text-emerald-800">{modes.login} / {modes.signup}</summary>
 <div className="my-3 flex flex-wrap gap-3">{Object.entries(modes).map(([k,v])=><button key={k} disabled={busy} aria-pressed={k===mode} className={k===mode?"font-bold underline":"cursor-pointer"} onClick={()=>{setMode(k);setMessage("")}}>{v}</button>)}</div>
 <form method="post" className="flex flex-wrap items-end gap-3" onSubmit={e=>{e.preventDefault();void submit(e.currentTarget)}}>
 <label className="flex-1">Email<input className="mt-1 block w-full min-w-44 rounded-lg border border-slate-300 p-3" type="email" name="email" required autoComplete="email"/></label>
 {mode!=="reset"&&<label className="flex-1">{t("Password","Kata sandi")}{mode==="signup"?" (8+)":""}<input className="mt-1 block w-full min-w-44 rounded-lg border border-slate-300 p-3" type="password" name="password" required minLength={mode==="signup"?8:1} autoComplete={mode==="signup"?"new-password":"current-password"}/></label>}
 <button disabled={busy} className="rounded-lg bg-emerald-900 px-5 py-3 font-bold text-white">{busy?"…":modes[mode]}</button></form>
 <p role="status" className="mt-2">{message}</p></details>}
 </section>
}

function TopUp({email,id,pass,refresh,active}:{active:boolean,email:string,id:boolean,pass:Pass,refresh:()=>void}){
 const t=(en:string,indo:string)=>id?indo:en;
 const [stage,setStage]=useState<"ready"|"opening"|"waiting"|"delay"|"error">("ready");
 useEffect(()=>{
   if(stage!=="waiting")return;
   let active=true;
   const timer=setInterval(async()=>{
     try{
       const {data}=await advisorRequest({action:"status"});
       if(active && data.pass?.count>pass.count)refresh();
     }catch{/* Refresh remains available if the status endpoint is offline. */}
   },3000);
   const timeout=setTimeout(()=>setStage("delay"),45000);
   return ()=>{active=false;clearInterval(timer);clearTimeout(timeout)};
 },[stage,pass.count,refresh]);
 async function buy(){
   setStage("opening");
   try{
     const {status,data}=await advisorRequest({action:"checkout"});
     if(status!==200||!!data.live!==!!pass.live||!data.token?.startsWith(pass.live?"live_":"test_")||!data.ref)throw Error();
     const {initializePaddle}=await import("@paddle/paddle-js");
     const paddle=await initializePaddle({environment:pass.live?"production":"sandbox",token:data.token,eventCallback:event=>{
       if(event.name==="checkout.completed")setStage("waiting");
       if(event.name==="checkout.closed")setStage(old=>old==="opening"?"ready":old);
       if(event.name==="checkout.error")setStage("error");
     }});
     if(!paddle||auth().currentUser?.email!==email)throw Error();
     paddle.Checkout.open({
       items:[{priceId:data.price,quantity:1}],customData:{indo_pass:data.ref},
       customer:{email},settings:{displayMode:"overlay",allowLogout:false,showAddDiscounts:false}
     });
   }catch{setStage("error")}
 }
 const expiry=pass.until?new Date(pass.until).toLocaleString(id?"id-ID":"en-US",{timeZone:"Asia/Jakarta"}):"";
 return <section className="mt-4 rounded-xl bg-emerald-950 p-5 text-white">
   <p className="text-xs font-semibold text-amber-200">{pass.live?t("One-time payment via Paddle","Pembayaran satu kali via Paddle"):t("PADDLE TEST · No real charge","UJI PADDLE · Tanpa biaya nyata")}</p>
   <h2 className="mt-2 text-xl font-bold">IndoSeller Pro · US$9.99 / {t("30 days","30 hari")}</h2>
   <p className="mt-1 text-emerald-50">{t("Compare 100 SKUs, spot losses, export CSV reports and get 50 AI tips a day. Each purchase adds 30 days to your remaining time. No automatic renewal.","Bandingkan 100 SKU, temukan kerugian, ekspor laporan CSV dan dapatkan 50 saran AI per hari. Setiap pembelian menambah 30 hari ke sisa masa aktif. Tanpa perpanjangan otomatis.")}</p>
   {active && pass.until>0&&<BatchProfit id={id}/>}
   {expiry&&<p className="mt-3 font-bold">{pass.live?t("Access ends","Akses berakhir"):t("Test pass ends","Masa uji berakhir")} {expiry} WIB</p>}
   <div className="mt-4 flex flex-wrap items-center gap-4">
    <button className="rounded-lg bg-white px-4 py-3 font-semibold text-emerald-950 disabled:opacity-60" disabled={stage==="opening"||stage==="waiting"||stage==="delay"} onClick={buy}>{stage==="opening"?"…":pass.live?t("Buy 30 days · US$9.99","Beli 30 hari · US$9.99"):t("Test a 30-day purchase","Uji pembelian 30 hari")}</button>
    <button className="underline" onClick={refresh}>{t("Refresh membership","Periksa keanggotaan")}</button>
   </div>
   <p role="status" className="mt-2">{stage==="waiting"?t("Confirming payment…","Memeriksa pembayaran…"):stage==="delay"?t("Confirmation is delayed. Refresh your membership before trying again.","Konfirmasi tertunda. Periksa keanggotaan sebelum mencoba lagi."):stage==="error"?t("Checkout unavailable. Refresh and try again.","Pembayaran tidak tersedia. Muat ulang dan coba lagi."):""}</p>
 </section>
}

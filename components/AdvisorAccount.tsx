"use client";
import {useEffect,useState} from "react";
import {getApps,initializeApp} from "firebase/app";
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,sendEmailVerification,signInWithEmailAndPassword,sendPasswordResetEmail,signOut} from "firebase/auth";
import config from "../firebase-web.json";

function auth(){
 return getAuth(getApps()[0]??initializeApp(config));
}
export type Usage={used:number,limit:number};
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
 {!email&&<details className="mt-3" open><summary className="cursor-pointer font-bold text-emerald-800">{modes.login} / {modes.signup}</summary>
 <div className="my-3 flex flex-wrap gap-3">{Object.entries(modes).map(([k,v])=><button key={k} disabled={busy} aria-pressed={k===mode} className={k===mode?"font-bold underline":"cursor-pointer"} onClick={()=>{setMode(k);setMessage("")}}>{v}</button>)}</div>
 <form method="post" className="flex flex-wrap items-end gap-3" onSubmit={e=>{e.preventDefault();void submit(e.currentTarget)}}>
 <label className="flex-1">Email<input className="mt-1 block w-full min-w-44 rounded-lg border border-slate-300 p-3" type="email" name="email" required autoComplete="email"/></label>
 {mode!=="reset"&&<label className="flex-1">{t("Password","Kata sandi")}{mode==="signup"?" (8+)":""}<input className="mt-1 block w-full min-w-44 rounded-lg border border-slate-300 p-3" type="password" name="password" required minLength={mode==="signup"?8:1} autoComplete={mode==="signup"?"new-password":"current-password"}/></label>}
 <button disabled={busy} className="rounded-lg bg-emerald-900 px-5 py-3 font-bold text-white">{busy?"…":modes[mode]}</button></form>
 <p role="status" className="mt-2">{message}</p></details>}
 </section>
}

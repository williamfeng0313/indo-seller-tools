import config from "../../firebase-web.json";
import {membership} from "../../server/indo-pass.mjs";
const pending = new Map();
const initialized = new WeakSet();
const headers = {
  "Cache-Control":"no-store","X-Robots-Tag":"noindex",
  "Access-Control-Allow-Origin":"https://indosellertools.com",
  "Access-Control-Allow-Headers":"Authorization,Content-Type",
  "Access-Control-Allow-Methods":"POST,OPTIONS",
  "Access-Control-Max-Age":"600"
};
const reply = (data,status=200)=>Response.json(data,{status,headers});

async function identity(request,env) {
  const token=request.headers.get("Authorization");
  if(!token) return null;
  if(!config.apiKey || !/^Bearer [\w.-]{40,4096}$/.test(token)) return false;
  const res=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+config.apiKey,{
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({idToken:token.slice(7)}),signal:AbortSignal.timeout(5000)
  });
  if(res.status===400)return false;
  if(!res.ok)throw Error();
  const user=(await res.json()).users?.[0];
  if(!user?.localId || !user.emailVerified || user.disabled)return false;
  return {uid:user.localId,email:user.email,pro:(env.PRO_UIDS||"").split(",").includes(user.localId)};
}

export async function onRequest({request,env,waitUntil}) {
  if(request.headers.get("Origin")!==headers["Access-Control-Allow-Origin"])return reply({},403);
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
  if(request.method!=="POST")return reply({},405);
  if(request.headers.get("content-type")!=="application/json" || Number(request.headers.get("content-length")||Infinity)>512)return reply({},400);
  const data=await request.json().catch(()=>null);
  if(!data || (data.action!=="status" && data.action!=="checkout" && (data.action!=="advice" ||
    !["en","id"].includes(data.language)||!["Shopee","TikTok Shop","Tokopedia","Lazada"].includes(data.platform)||
    !["beauty","fashion","food","home","electronics","other"].includes(data.category)||
    !["loss","below","floor","ready","lowCapital"].includes(data.state))))return reply({},400);
  try {
    const user=await identity(request,env);
    if(user===false)return reply({},401);
    const ip=request.headers.get("CF-Connecting-IP");
    if(!user&&!ip)return reply({},403);
    const db=env.QUOTA;
    const day=new Date().toISOString().slice(0,10);
    if(data.action==="checkout"){
      const purchase=await membership(env,user,true);
      return purchase?reply(purchase):reply({},403);
    }
    const pass=await membership(env,user);
    const limit=(user?.pro || pass?.until>Date.now())?50:user?10:3;
    const sql=(s,...v)=>db.prepare(s).bind(...v);
    if(!initialized.has(db)){
      await db.prepare("CREATE TABLE IF NOT EXISTS daily(day TEXT,actor TEXT,uses INTEGER DEFAULT 0,salt TEXT,PRIMARY KEY(day,actor))").run();
      initialized.add(db);
    }
    let salt=await sql("SELECT salt FROM daily WHERE day=? AND actor='seed'",day).first("salt");
    if(!salt){
      await sql("INSERT OR IGNORE INTO daily(day,actor,salt) VALUES(?,'seed',?)",day,crypto.randomUUID()).run();
      salt=await sql("SELECT salt FROM daily WHERE day=? AND actor='seed'",day).first("salt");
      waitUntil(sql("DELETE FROM daily WHERE day<?",day).run());
    }
    const bytes=new TextEncoder().encode(salt+(user?"user:"+user.uid:"ip:"+ip));
    const actor=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest("SHA-256",bytes))));
    const count=async()=>await sql("SELECT uses FROM daily WHERE day=? AND actor=?",day,actor).first("uses")||0;
    if(data.action==="status")return reply({limit,used:await count(),...(pass?{pass}:{})});
    const row=await sql("INSERT INTO daily(day,actor,uses) VALUES(?,?,1) ON CONFLICT(day,actor) DO UPDATE SET uses=uses+1 WHERE uses<? RETURNING uses",day,actor,limit).first();
    if(!row)return reply({limit,used:limit},429);
    try {
      const result=await generate(data,env);
      return reply({...result,limit,used:row.uses});
    } catch {
      await sql("UPDATE daily SET uses=uses-1 WHERE day=? AND actor=?",day,actor).run();
      return reply({limit,used:await count()},503);
    }
  }catch{return reply({},503)}
}

async function generate({language,platform,category,state},env){
  const key="https://indosellertools.com/tools/advisor-insight/v1/"+[language,platform,category,state].join("/");

    const cache=caches.default;
    const cached=await cache.match(key);
    if(cached)return cached.json();
    if(!pending.has(key)){
      pending.set(key,(async()=>{
        const situation={loss:"losing money per order",below:"profit below target",floor:"exactly at the margin target, avoid discounts or extra spending",ready:"margin above target",lowCapital:"budget cannot cover one unit"}[state];
        const prompt="Respond only in "+(language==="id"?"Bahasa Indonesia":"English")+". Advise an Indonesian "+platform+" seller of "+category+" products with this situation: "+situation+". Write two practical short sentences, one cost check and one low-risk sales experiment specific to the category. No numbers, invented facts, promises, platform policies, markdown or links. If below target avoid discounts and paid ads.";
        const result=await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"user",content:prompt}],temperature:0.25,max_tokens:140,stream:false});
        const advice=result?.response?.trim();
        if(!advice||advice.length>650||/[0-9%<>]|https?:|www\./i.test(advice))throw Error("invalid");
        await cache.put(key,Response.json({advice},{headers:{"Cache-Control":"public, max-age=86400"}}));
        return {advice};
      })().finally(()=>pending.delete(key)));
    }
    return pending.get(key);
}

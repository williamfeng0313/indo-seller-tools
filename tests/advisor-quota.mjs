import {DatabaseSync} from "node:sqlite";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const source=readFileSync("functions/tools/advisor-insight.js","utf8").replace(/^import config .*$/m,'const config={apiKey:"test"};');
const {onRequest}=await import("data:text/javascript;base64,"+Buffer.from(source.replace("../../server/indo-pass.mjs",new URL("../server/indo-pass.mjs",import.meta.url).href)).toString("base64"));
const db=new DatabaseSync(":memory:");
function prepare(query,...args){
 const stmt=db.prepare(query);
 return {bind:(...values)=>prepare(query,...values),run:async()=>stmt.run(...args),first:async key=>{
   const row=stmt.get(...args);
   return key?row?.[key]:row;
 }};
}
let user=null;
globalThis.fetch=async()=>Response.json({users:[user]});
globalThis.caches={default:{match:async()=>null,put:async()=>{}}};
const env={QUOTA:{prepare},PRO_UIDS:"paid",AI:{run:async()=>({response:"Check costs."})}};
const call=async(action="advice",method="POST")=>{
 const body=JSON.stringify({action,language:"id",platform:"Shopee",category:"food",state:"loss",pro:true});
 const headers={"Content-Type":"application/json","Content-Length":String(body.length),Origin:"https://indosellertools.com","CF-Connecting-IP":"192.0.2.1"};
 if(user)headers.Authorization="Bearer "+"a".repeat(50);
 const request=new Request("https://example.org/tools/advisor-insight",{method,headers,body:method==="POST"?body:undefined});
 return onRequest({env,request,waitUntil:()=>{}});
};
assert.equal((await call("advice","GET")).status,405);
assert.equal((await call("advice","OPTIONS")).status,204);
assert.equal((await call("bad")).status,400);
const ai=env.AI;
env.AI=null;
assert.equal((await call()).status,503);
env.AI=ai;
assert.equal((await (await call("status")).json()).used,0);
for(const limit of [3,10,50]){
 if(limit>3){
   user={emailVerified:false,localId:limit===10?"regular":"paid"};
   assert.equal((await call()).status,401);
   user.emailVerified=true;
 }
 const results=await Promise.all(Array.from({length:limit+4},()=>call()));
 assert.equal(results.filter(x=>x.status===200).length,limit);
 assert.equal(results.filter(x=>x.status===429).length,4);
 assert.deepEqual(await (await call("status")).json(),{limit,used:limit});
 console.log("Passed quota",limit);
}
user=null;
assert.deepEqual(await (await call("status")).json(),{limit:3,used:3});
const RealDate=Date;
globalThis.Date=class extends RealDate {constructor(){super(RealDate.now()+86400000)}};
assert.deepEqual(await (await call("status")).json(),{limit:3,used:0});
assert.equal(db.prepare("SELECT count(*) AS n FROM daily WHERE actor!='seed'").get().n,0);
globalThis.Date=RealDate;
console.log("Passed logout and daily rollover");

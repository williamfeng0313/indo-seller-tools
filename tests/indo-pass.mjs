import {DatabaseSync} from "node:sqlite";
import {createHmac,randomUUID} from "node:crypto";
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const source=readFileSync("server/indo-pass.mjs","utf8").replace("new Set([","new Set([requireTestDigest,");
const testMail="test@example.org";
const digest=Buffer.from(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(testMail))).toString("hex");
const {membership,webhook}=await import("data:text/javascript;base64,"+Buffer.from(source.replace("requireTestDigest",JSON.stringify(digest))).toString("base64"));
const db=new DatabaseSync(":memory:");
function prepare(query,...args){
 const stmt=db.prepare(query);
 return {bind:(...values)=>prepare(query,...values),run:async()=>stmt.run(...args),
 first:async key=>stmt.get(...args)?.[key],all:async()=>({results:stmt.all(...args)})};
}
const secret="pdl_ntfset_"+randomUUID();
const env={QUOTA:{prepare},INDO_PADDLE_TEST:JSON.stringify({secret,token:"test_abc"})};
const user={email:testMail,uid:"one"};
assert.equal(await membership(env,{uid:"other",email:"other@example.org"},true),null);
const {ref,price}=await membership(env,user,true);
const day=86400000, now=Date.now();
const purchase=id=>({id,status:"completed",custom_data:{indo_pass:ref},items:[{quantity:1,price:{id:price,unit_price:{amount:"999",currency_code:"USD"}}}],payments:[{status:"captured",amount:"999"}]});
async function send(data,time=now,type="transaction.completed",age=0,invalid=false){
 const ts=Math.floor(Date.now()/1000)-age;
 const body=JSON.stringify({event_type:type,occurred_at:new Date(time).toISOString(),data});
 const h=createHmac("sha256",invalid?"invalid":secret).update(ts+":"+body).digest("hex");
 return webhook(new Request("https://example.org",{method:"POST",headers:{"Paddle-Signature":"ts="+ts+";h1="+h},body}),env);
}
assert.equal(await send(purchase("a"),now,undefined,10),401);
assert.equal(await send(purchase("a"),now,undefined,0,true),401);
await send({...purchase("a"),payments:[]});
await send({...purchase("a"),subscription_id:"recurring"});
await send({...purchase("a"),custom_data:{indo_pass:"other"}});
assert.equal((await membership(env,user)).count,0);
await send(purchase("b"),now+day);
await send(purchase("a"));
await send(purchase("a"));
assert.deepEqual(await membership(env,user),{count:2,until:now+60*day});
assert.equal((await membership(env,{...user,uid:"two"})).count,0);
const refund=id=>send({transaction_id:id,status:"approved",action:"refund",type:"full"},now,"adjustment.updated");
await refund("b");
await refund("c");
await send(purchase("c"));
assert.deepEqual(await membership(env,user),{count:1,until:now+30*day});
await send(purchase("d"),now+40*day);
assert.equal((await membership(env,user)).until,now+70*day);
console.log("Payment verification, isolation, stacking, late renewal, refunds and duplicate events passed");

env.INDO_PADDLE_LIVE=JSON.stringify({secret:"pdl_ntfset_live_test",token:"live_mock"});
const live=await membership(env,user,true);
assert.equal(live.live,true);
assert.notEqual(live.ref,ref);
assert.notEqual(live.price,price);
assert.equal((await membership(env,user)).count,0);
assert.equal(await send(purchase("test")),401);
assert.equal((await membership(env,{email:"new@example.org",uid:"new"},true)).live,true);
env.INDO_PADDLE_LIVE=JSON.stringify({secret,token:"live_mock"});
const order=purchase("a");
order.custom_data.indo_pass=live.ref;
await send(order);
assert.equal((await membership(env,user)).count,0);
order.items[0].price.id=live.price;
await send(order);
await send(order);
assert.equal((await membership(env,user)).until,now+30*day);
await refund("a");
assert.equal((await membership(env,user)).count,0);
delete env.INDO_PADDLE_LIVE;
assert.equal((await membership(env,user)).until,now+70*day);
console.log("Live pass and test pass isolation passed");

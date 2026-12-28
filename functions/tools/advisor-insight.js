const pending = new Map();
const reply = (data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex"}});
export async function onRequest({request,env}) {
  if(request.method!=="POST")return reply({},405);
  if(request.headers.get("origin")!=="https://indosellertools.com")return reply({},403);
  const size=Number(request.headers.get("content-length"));
  if(!(size>0&&size<=256)||!request.headers.get("content-type")?.startsWith("application/json"))return reply({},400);
  const body=await request.json().catch(()=>null);
  const {language,platform,category,state}=body||{};
  if(!["en","id"].includes(language)||!["Shopee","TikTok Shop","Tokopedia","Lazada"].includes(platform)||
    !["beauty","fashion","food","home","electronics","other"].includes(category)||
    !["loss","below","ready","lowCapital"].includes(state))return reply({},400);
  const key="https://indosellertools.com/tools/advisor-insight/v1/"+[language,platform,category,state].join("/");
  try {
    const cache=caches.default;
    const cached=await cache.match(key);
    if(cached)return reply(await cached.json());
    if(!pending.has(key)){
      pending.set(key,(async()=>{
        const situation={loss:"losing money per order",below:"profit below target",ready:"margin meets target",lowCapital:"budget cannot cover one unit"}[state];
        const prompt="Respond only in "+(language==="id"?"Bahasa Indonesia":"English")+". Give an Indonesian "+platform+" seller of "+category+" products with this situation: "+situation+". Write two practical short sentences, one cost check and one low-risk sales experiment specific to the category. No numbers, invented facts, promises, platform policies, markdown or links. If below target avoid discounts and paid ads.";
        const result=await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"user",content:prompt}],temperature:0.25,max_tokens:140,stream:false});
        const advice=result?.response?.trim();
        if(!advice||advice.length>650||/[0-9%<>]|https?:|www\./i.test(advice))throw Error("invalid");
        await cache.put(key,Response.json({advice},{headers:{"Cache-Control":"public, max-age=86400"}}));
        return {advice};
      })().finally(()=>pending.delete(key)));
    }
    return reply(await pending.get(key));
  } catch {return reply({error:"unavailable"},503)}
}

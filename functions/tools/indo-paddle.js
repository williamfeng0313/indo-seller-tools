import {webhook} from "../../server/indo-pass.mjs";

export async function onRequest({request,env}) {
  if(request.method!=="POST")return new Response(null,{status:405});
  try {
    return new Response(null,{status:await webhook(request,env)});
  } catch {
    return new Response(null,{status:500});
  }
}

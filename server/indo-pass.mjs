const price = "pri_01maxxn2sqbe49y9gg54mg48pv";
const duration = 30 * 86400000;
const testers = new Set([
  "4493629191e29f0a426dfed110cd8b0559dbdfeb7b541f31676ea78dd6c778ae",
  "7678915e03d84c44ab7248e148664bcce85ecaa27e7e5e674f856f8f07425e3b"
]);
const utf8 = new TextEncoder();
const ready = new WeakSet();

function settings(env) {
  const cfg = JSON.parse(env.INDO_PADDLE_TEST || "{}");
  return cfg.token?.startsWith("test_") && cfg.secret?.startsWith("pdl_ntfset_") ? cfg : null;
}

async function initialize(db) {
  if (ready.has(db)) return;
  await db.prepare("CREATE TABLE IF NOT EXISTS sandbox_accounts(uid TEXT PRIMARY KEY, ref TEXT UNIQUE NOT NULL)").run();
  await db.prepare("CREATE TABLE IF NOT EXISTS sandbox_passes(txn TEXT PRIMARY KEY, ref TEXT, paid INTEGER, revoked INTEGER DEFAULT 0)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS sandbox_pass_ref ON sandbox_passes(ref,paid)").run();
  ready.add(db);
}

export async function membership(env,user,checkout=false) {
  if (!user?.email || !env.INDO_PADDLE_TEST) return null;
  const hash = await crypto.subtle.digest("SHA-256",utf8.encode(user.email.toLowerCase()));
  if (!testers.has(Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join(""))) return null;
  const cfg = settings(env);
  if (!cfg) return null;
  const db = env.QUOTA;
  await initialize(db);
  if (checkout) {
    await db.prepare("INSERT OR IGNORE INTO sandbox_accounts(uid,ref) VALUES(?,?)").bind(user.uid,crypto.randomUUID()).run();
    const ref = await db.prepare("SELECT ref FROM sandbox_accounts WHERE uid=?").bind(user.uid).first("ref");
    return {ref,price,token:cfg.token};
  }
  const {results} = await db.prepare("SELECT paid FROM sandbox_passes JOIN sandbox_accounts USING(ref) WHERE uid=? AND revoked=0 ORDER BY paid").bind(user.uid).all();
  const until = results.reduce((end,row)=>Math.max(end,row.paid)+duration,0);
  return {until,count:results.length};
}

async function authentic(header,raw,secret) {
  const parts = header.split(";");
  const ts = parts.find(s=>/^ts=\d+$/.test(s))?.slice(3);
  if (!ts || Math.abs(Date.now()/1000-Number(ts))>5) return false;
  const key = await crypto.subtle.importKey("raw",utf8.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["verify"]);
  for (const part of parts) {
    if (!/^h1=[0-9a-f]{64}$/i.test(part)) continue;
    const sig = Uint8Array.from(part.slice(3).match(/../g),hex=>parseInt(hex,16));
    if (await crypto.subtle.verify("HMAC",key,sig,utf8.encode(ts+":"+raw))) return true;
  }
  return false;
}

export async function webhook(request,env) {
  const cfg = settings(env);
  if (!cfg) return 503;
  if (Number(request.headers.get("content-length"))>262144) return 413;
  const body = await request.text();
  if (!await authentic(request.headers.get("Paddle-Signature")||"",body,cfg.secret)) return 401;
  const {event_type:type,data,occurred_at:at} = JSON.parse(body);
  const db = env.QUOTA;
  if (type==="transaction.completed") {
    const ref = data.custom_data?.indo_pass;
    if (!ref || data.items?.length!==1 || data.items[0].price?.id!==price) return 200;
    const item = data.items[0];
    const paid = Date.parse(at);
    if (data.status!=="completed" || data.subscription_id || item.price.billing_cycle ||
        item.quantity!==1 || item.price.unit_price?.amount!=="999" ||
        item.price.unit_price?.currency_code!=="USD" || !Number.isFinite(paid) ||
        !data.payments?.some(p=>p.status==="captured" && Number(p.amount)>0)) return 200;
    await initialize(db);
    // A previously received refund leaves a tombstone, even if delivery was out of order.
    await db.prepare("INSERT OR IGNORE INTO sandbox_passes(txn,ref,paid) SELECT ?,ref,? FROM sandbox_accounts WHERE ref=?")
      .bind(data.id,paid,ref).run();
  } else if (["adjustment.created","adjustment.updated"].includes(type) &&
      data.status==="approved" && (data.action==="chargeback" || (data.action==="refund" && data.type==="full"))) {
    await initialize(db);
    await db.prepare("INSERT INTO sandbox_passes(txn,revoked) VALUES(?,1) ON CONFLICT(txn) DO UPDATE SET revoked=1").bind(data.transaction_id).run();
  }
  return 200;
}

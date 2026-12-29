export function onRequestGet({env}) {
  const cfg=JSON.parse(env.INDO_PADDLE_LIVE || "{}");
  const enabled=/^live_[a-zA-Z0-9_]+$/.test(cfg.token) && cfg.secret?.startsWith("pdl_ntfset_");
  const scripts=enabled?`<script src="https://cdn.paddle.com/paddle/v2/paddle.js"></script>
<script>Paddle.Initialize({token:${JSON.stringify(cfg.token)}});</script>`:"";
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Checkout | Indo Seller Tools</title>
<style>body{background:#f3f7f5;color:#103e33;font:18px/1.6 system-ui;max-width:36rem;margin:12vh auto;padding:2rem}a{color:#006047}</style>
<main><strong>Indo Seller Tools</strong><h1>Checkout</h1>
<p>${enabled?"If you followed a payment link, review your order in the Paddle window.":"Checkout is temporarily unavailable."}</p>
<p>To start a new purchase or check your pass, <a href="/tools/ai-seller-advisor#account">open your Advisor account</a>.</p>
<a href="/refund-policy">Refund policy</a> · <a href="/terms">Terms</a> · <a href="/privacy-policy">Privacy</a></main>${scripts}</html>`,
  {headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex","Referrer-Policy":"strict-origin-when-cross-origin"}});
}

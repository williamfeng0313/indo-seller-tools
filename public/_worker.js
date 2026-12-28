export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.indosellertools.com") {
      url.hostname = "indosellertools.com";
      url.protocol = "https:";
      const moved = {
        "/tools/tiktok-margin-calculator": "/tools/tiktok-shop-margin-calculator",
        "/tools/shopee-profit-calculator": "/tools/marketplace-profit-analyzer"
      };
      if (Object.hasOwn(moved, url.pathname)) url.pathname = moved[url.pathname];
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  }
};

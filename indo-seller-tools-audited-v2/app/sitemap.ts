import type { MetadataRoute } from "next";

const baseUrl = "https://www.indosellertools.com";

const paths = [
  "",
  "/tools",
  "/blog",
  "/about",
  "/contact",
  "/privacy-policy",
  "/methodology",

  "/tools/shopee-fee-calculator",
  "/tools/shopee-affiliate-calculator",
  "/tools/shopee-ads-roi-calculator",
  "/tools/shopee-cod-calculator",
  "/tools/shopee-live-profit-calculator",
  "/tools/tiktok-profit-calculator",
  "/tools/tiktok-affiliate-calculator",
  "/tools/tiktok-live-profit-calculator",
  "/tools/lazada-fee-calculator",
  "/tools/tokopedia-fee-calculator",
  "/tools/marketplace-profit-analyzer",
  "/tools/marketplace-price-calculator",
  "/tools/marketplace-fee-comparison",
  "/tools/product-title-generator",
  "/tools/whatsapp-reply-generator",

  "/blog/how-much-does-tiktok-shop-charge-sellers",
  "/blog/how-much-profit-should-shopee-sellers-make",
  "/blog/how-to-calculate-shopee-roi",
  "/blog/how-to-calculate-tiktok-shop-profit",
  "/blog/how-to-price-products-on-shopee",
  "/blog/shopee-cod-vs-non-cod",
  "/blog/shopee-live-vs-tiktok-live",
  "/blog/shopee-vs-tiktok-shop",
  "/blog/tiktok-affiliate-commission-explained",
  "/blog/why-tiktok-sellers-lose-money",

  "/id",
  "/id/tools",
  "/id/blog/biaya-tiktok-shop-seller",
  "/id/tools/kalkulator-biaya-shopee",
  "/id/tools/kalkulator-profit-tiktok-shop",
  "/id/tools/kalkulator-komisi-tiktok",
  "/id/tools/kalkulator-biaya-lazada",
  "/id/tools/generator-judul-produk",
  "/id/tools/analisis-profit-marketplace",
  "/id/tools/kalkulator-harga-jual-marketplace",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}

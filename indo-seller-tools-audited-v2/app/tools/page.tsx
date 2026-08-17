import Link from "next/link";

export const metadata = {
  title: "Marketplace Seller Tools - Profit, Pricing & Promotion",
  description:
    "Profit-first calculators for Shopee, TikTok Shop, Lazada, Tokopedia, affiliate commission, ads, COD, live selling, pricing, and marketplace analysis.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools",
    languages: {
      en: "https://www.indosellertools.com/tools",
      id: "https://www.indosellertools.com/id/tools",
      "x-default": "https://www.indosellertools.com/tools",
    },
  },
};

const groups = [
  {
    title: "Core profit & pricing",
    description: "Use these first. They answer whether the order, price, or business is economically viable.",
    tools: [
      ["Shopee Calculator", "Fees, net profit, break-even price, cost buffer, and stress test.", "/tools/shopee-fee-calculator"],
      ["TikTok Shop Profit Calculator", "Platform fee, affiliate, ads, discount, break-even, and affiliate ceiling.", "/tools/tiktok-profit-calculator"],
      ["Marketplace Profit Analyzer", "Period-level profit with completed orders, failed orders, ads, margin, and ROAS.", "/tools/marketplace-profit-analyzer"],
      ["Selling Price Calculator", "Reverse-calculate the price needed for a target profit or target margin.", "/tools/marketplace-price-calculator"],
      ["Marketplace Fee Comparison", "Run the same product assumptions across multiple marketplaces.", "/tools/marketplace-fee-comparison"],
    ],
  },
  {
    title: "Promotion decisions",
    description: "Use these before increasing affiliate commission, ad spend, COD exposure, or live-selling costs.",
    tools: [
      ["Shopee Affiliate Impact", "Creator payout, seller profit, margin, and commission ceiling before break-even.", "/tools/shopee-affiliate-calculator"],
      ["TikTok Affiliate Impact", "Measure creator commission against seller economics instead of sales volume alone.", "/tools/tiktok-affiliate-calculator"],
      ["Shopee Ads ROI", "ROAS, profit after ads, contribution before ads, and break-even ad spend.", "/tools/shopee-ads-roi-calculator"],
      ["Shopee COD Risk", "Model expected profit after successful COD orders and failed-delivery loss.", "/tools/shopee-cod-calculator"],
      ["Shopee Live Profit", "Session-level revenue, fees, affiliate, crew, ads, profit per order, and break-even live revenue.", "/tools/shopee-live-profit-calculator"],
      ["TikTok Live Profit", "Evaluate a whole live session instead of treating live costs as a single-product fee.", "/tools/tiktok-live-profit-calculator"],
    ],
  },
  {
    title: "Other marketplaces & seller utilities",
    description: "Smaller tools for platform checks, listing work, and customer-service workflows.",
    tools: [
      ["Lazada Fee Calculator", "Use your Lazada fee rate to estimate total cost, profit, and margin.", "/tools/lazada-fee-calculator"],
      ["Tokopedia Fee Calculator", "Use your Tokopedia fee rate to estimate order economics.", "/tools/tokopedia-fee-calculator"],
      ["Product Title Builder", "Build title variants from real product attributes and keywords; no fake marketplace data.", "/tools/product-title-generator"],
      ["WhatsApp Reply Builder", "Create editable customer-service reply templates from issue, status, and next action.", "/tools/whatsapp-reply-generator"],
    ],
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 text-black sm:px-6 sm:py-14">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-sm text-gray-500 hover:text-black">← Home</Link>
          <Link href="/id/tools" className="text-sm underline">Bahasa Indonesia →</Link>
        </div>

        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Tool library</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Marketplace Seller Decision Tools</h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Fewer overlapping calculators, clearer jobs. Start with profit and pricing, then use a specialist tool only when the decision is genuinely different.
          </p>
        </header>

        <div className="mt-14 space-y-16">
          {groups.map((group) => (
            <section key={group.title}>
              <h2 className="text-2xl font-bold sm:text-3xl">{group.title}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-gray-600">{group.description}</p>
              <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.tools.map(([title, description, href]) => (
                  <Link key={href} href={href} className="rounded-2xl border p-5 transition hover:shadow-md">
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{description}</p>
                    <p className="mt-4 text-sm font-medium">Open tool →</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-gray-50 p-7 sm:p-9">
          <h2 className="text-2xl font-bold">Why there are fewer pages now</h2>
          <p className="mt-4 max-w-4xl leading-7 text-gray-700">
            Fee, margin, ROI, and profit often use the same underlying order economics. Instead of splitting tiny variations into separate pages, the core calculators now expose several decision metrics in one place. Specialist URLs remain only where the workflow is meaningfully different, such as affiliate, ads, COD, or live sessions.
          </p>
          <Link href="/methodology" className="mt-5 inline-block text-sm font-medium underline">Calculation methodology →</Link>
        </section>
      </section>
    </main>
  );
}

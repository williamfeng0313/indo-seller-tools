import Navbar from "@/components/Navbar";
import Link from "next/link";

export const metadata = {
  title: "Indo Seller Tools - Profit-First Tools for Marketplace Sellers",
  description:
    "Free profit-first tools for marketplace sellers: calculate Shopee and TikTok Shop profit, break-even price, affiliate impact, ads, COD risk, and selling price.",
  alternates: {
    canonical: "https://www.indosellertools.com",
    languages: {
      en: "https://www.indosellertools.com",
      id: "https://www.indosellertools.com/id",
      "x-default": "https://www.indosellertools.com",
    },
  },
};

const tools = [
  {
    title: "Shopee Profit Guard",
    description: "Check fees, net profit, break-even price, and how much extra cost an order can absorb before it becomes unprofitable.",
    href: "/tools/shopee-fee-calculator",
    label: "Order economics",
  },
  {
    title: "TikTok Shop Profit Calculator",
    description: "Model platform fee, affiliate commission, ads, discount, and the maximum affiliate rate before break-even.",
    href: "/tools/tiktok-profit-calculator",
    label: "Order economics",
  },
  {
    title: "Marketplace Profit Analyzer",
    description: "Move beyond one order: analyze completed orders, failed orders, ads, margin, break-even price, and ROAS for a period.",
    href: "/tools/marketplace-profit-analyzer",
    label: "Business economics",
  },
  {
    title: "Selling Price Calculator",
    description: "Work backward from costs and a target profit or margin to a minimum viable selling price.",
    href: "/tools/marketplace-price-calculator",
    label: "Pricing",
  },
  {
    title: "Shopee Affiliate Impact",
    description: "See creator payout, seller profit, and the commission ceiling before the order reaches break-even.",
    href: "/tools/shopee-affiliate-calculator",
    label: "Promotion decision",
  },
  {
    title: "Shopee Ads ROI",
    description: "Separate product contribution from ad spend and see ROAS, profit after ads, and break-even ad spend.",
    href: "/tools/shopee-ads-roi-calculator",
    label: "Promotion decision",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navbar />

      <div className="mx-auto flex max-w-6xl justify-end px-6 py-3">
        <Link href="/id" className="text-sm text-gray-500 hover:text-black">
          Bahasa Indonesia →
        </Link>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center md:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
          Profit-first decision tools
        </p>
        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Know the profit before you chase the order.
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600 md:text-xl">
          Calculate marketplace costs, affiliate impact, break-even price, ad economics, and profit using the rates from your own seller dashboard.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/tools/shopee-fee-calculator" className="rounded-2xl bg-black px-7 py-4 font-medium text-white">
            Check Shopee Profit
          </Link>
          <Link href="/tools/tiktok-profit-calculator" className="rounded-2xl border px-7 py-4 font-medium hover:bg-gray-50">
            Check TikTok Profit
          </Link>
          <Link href="/tools" className="rounded-2xl border px-7 py-4 font-medium hover:bg-gray-50">
            Browse Tools
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl bg-gray-50 p-8 md:p-10">
          <p className="text-sm font-semibold text-gray-500">The core rule</p>
          <h2 className="mt-2 text-3xl font-bold">GMV is not profit.</h2>
          <p className="mt-5 max-w-3xl leading-8 text-gray-700">
            A marketplace order can look attractive until platform fees, affiliate commission, ads, discounts, shipping subsidies, packaging, and product cost are combined. These tools are built to expose that combined cost before you scale.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-500">Start here</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Decision tools, not fee tables</h2>
          </div>
          <Link href="/tools" className="text-sm font-medium underline">See the full tool library →</Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="rounded-2xl border p-6 transition hover:shadow-md">
              <p className="text-sm text-gray-500">{tool.label}</p>
              <h3 className="mt-2 text-xl font-semibold">{tool.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{tool.description}</p>
              <p className="mt-5 text-sm font-medium">Open tool →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-3xl font-bold">Use your real rates</h2>
        <p className="mt-5 leading-8 text-gray-700">
          Marketplace fee structures can vary by category, program, campaign, and seller account. Indo Seller Tools therefore avoids pretending one universal fee is correct for everyone: enter the rate shown in your own seller dashboard, then test the business decision around it.
        </p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm">
          <Link href="/methodology" className="font-medium underline">Read the methodology →</Link>
          <Link href="/about" className="font-medium underline">About the project →</Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-500">Guides</p>
            <h2 className="mt-2 text-3xl font-bold">Turn the numbers into decisions</h2>
          </div>
          <Link href="/blog" className="text-sm font-medium underline">All guides →</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Link href="/blog/how-to-price-products-on-shopee" className="rounded-2xl border p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold">How to Price Products on Shopee</h3>
            <p className="mt-3 text-gray-600">Build price from costs, percentage deductions, and the profit you actually need.</p>
          </Link>
          <Link href="/blog/how-to-calculate-tiktok-shop-profit" className="rounded-2xl border p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold">How to Calculate TikTok Shop Profit</h3>
            <p className="mt-3 text-gray-600">Separate revenue from product cost, fee, affiliate, shipping, and promotion spend.</p>
          </Link>
          <Link href="/blog/how-much-does-tiktok-shop-charge-sellers" className="rounded-2xl border p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold">What Costs Should TikTok Shop Sellers Count?</h3>
            <p className="mt-3 text-gray-600">A framework for combining platform and seller-funded costs without relying on one universal fee.</p>
          </Link>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-5 px-6 py-8 text-sm text-gray-500">
          <span>© 2026 Indo Seller Tools</span>
          <Link href="/privacy-policy" className="hover:text-black">Privacy</Link>
          <Link href="/contact" className="hover:text-black">Contact</Link>
          <Link href="/methodology" className="hover:text-black">Methodology</Link>
        </div>
      </footer>
    </main>
  );
}

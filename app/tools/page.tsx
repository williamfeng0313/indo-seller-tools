import Link from "next/link";

export const metadata = {
  title: "Marketplace Analysis Tools - Indo Seller Tools",
  description: "Useful marketplace calculators for profit, selling price, fees, commission, margin, and platform comparison.",
  alternates: { canonical: "https://indosellertools.com/tools" },
};

const advancedTools = [
  {
    title: "Marketplace Profit Analyzer",
    description: "Analyze monthly orders, failed orders, fees, affiliate commission, ads, profit, break-even price, and ROAS.",
    href: "/tools/marketplace-profit-analyzer",
  },
  {
    title: "Marketplace Selling Price Calculator",
    description: "Calculate the minimum selling price needed for a target profit or target margin.",
    href: "/tools/marketplace-price-calculator",
  },
  {
    title: "Marketplace Fee Comparison",
    description: "Compare estimated profit across Shopee, TikTok Shop, Tokopedia, and Lazada.",
    href: "/tools/marketplace-fee-comparison",
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 text-black sm:px-6 sm:py-14">
      <section className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-sm text-gray-500 hover:text-black">← Back to Home</Link>
          <Link href="/id/tools" className="text-sm underline">Bahasa Indonesia →</Link>
        </div>

        <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">Marketplace Analysis Tools</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
          Start with the advanced analysis tools, or browse the complete library of marketplace calculators.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {advancedTools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="rounded-2xl border p-5 transition hover:shadow-md">
              <h2 className="text-xl font-semibold">{tool.title}</h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">{tool.description}</p>
              <p className="mt-4 text-sm font-medium">Open tool →</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href="/categories/ecommerce-tools" className="rounded-xl border p-5 hover:bg-gray-50">
            <h2 className="text-lg font-semibold">All Ecommerce Seller Tools</h2>
            <p className="mt-2 text-sm text-gray-600">Browse the complete English tool library.</p>
          </Link>
          <Link href="/categories/calculators" className="rounded-xl border p-5 hover:bg-gray-50">
            <h2 className="text-lg font-semibold">All Calculators</h2>
            <p className="mt-2 text-sm text-gray-600">Browse fee, profit, ROI, commission, and margin calculators.</p>
          </Link>
        </div>
      </section>
    </main>
  );
}

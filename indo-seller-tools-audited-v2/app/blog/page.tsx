import Link from "next/link";

export const metadata = {
  title: "Marketplace Profit Guides | Indo Seller Tools",
  description: "Practical guides for marketplace seller unit economics: profit, pricing, affiliate commission, ads, COD, live selling, Shopee, and TikTok Shop.",
  alternates: { canonical: "https://www.indosellertools.com/blog" },
};

const guides = [
  ["How Much Profit Should Shopee Sellers Make?", "A framework for setting your own minimum margin instead of copying a universal benchmark.", "/blog/how-much-profit-should-shopee-sellers-make"],
  ["How to Price Products on Shopee", "Build price from fixed costs, percentage deductions, and target profit.", "/blog/how-to-price-products-on-shopee"],
  ["How to Calculate Shopee ROI", "Separate ROI, profit margin, and ad ROAS.", "/blog/how-to-calculate-shopee-roi"],
  ["Shopee COD vs Prepaid", "Compare expected profit using successful orders and failed-delivery loss.", "/blog/shopee-cod-vs-non-cod"],
  ["Shopee vs TikTok Shop", "Compare the same SKU using actual seller economics instead of a generic winner list.", "/blog/shopee-vs-tiktok-shop"],
  ["Shopee Live vs TikTok Live", "Use session-level profit, profit per order, and break-even live revenue.", "/blog/shopee-live-vs-tiktok-live"],
  ["How to Calculate TikTok Shop Profit", "Combine fee, affiliate, ads, discounts, shipping, and product cost.", "/blog/how-to-calculate-tiktok-shop-profit"],
  ["TikTok Affiliate Commission Explained", "Calculate creator payout and the seller's break-even commission ceiling.", "/blog/tiktok-affiliate-commission-explained"],
  ["Why TikTok Shop Orders Can Grow While Profit Shrinks", "Understand stacked costs and disappearing contribution per order.", "/blog/why-tiktok-sellers-lose-money"],
  ["How Much Does TikTok Shop Take From Sellers?", "Count the full seller-funded cost stack instead of one headline fee.", "/blog/how-much-does-tiktok-shop-charge-sellers"],
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <section className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-gray-500 hover:text-black">← Home</Link>
        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Seller economics</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Marketplace Profit Guides</h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">No invented universal fee tables or margin benchmarks. Each guide is built around formulas, seller-entered rates, and decision boundaries you can test.</p>
        </header>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map(([title, description, href]) => (
            <Link key={href} href={href} className="rounded-2xl border p-6 transition hover:shadow-md">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-3 leading-7 text-gray-600">{description}</p>
              <p className="mt-5 text-sm font-medium">Read guide →</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

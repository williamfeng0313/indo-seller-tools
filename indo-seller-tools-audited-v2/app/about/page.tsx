import Link from "next/link";

export const metadata = {
  title: "About Indo Seller Tools",
  description: "Indo Seller Tools is an independent profit-first calculator project for marketplace sellers in Indonesia.",
  alternates: { canonical: "https://www.indosellertools.com/about" },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <article className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-gray-500 hover:text-black">← Home</Link>
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">About</p>
        <h1 className="mt-4 text-4xl font-bold md:text-5xl">Indo Seller Tools</h1>
        <p className="mt-6 text-lg leading-8 text-gray-700">
          Indo Seller Tools is a free, independent set of decision calculators for marketplace sellers. The focus is simple: expose the economics behind an order before the seller changes price, affiliate commission, ad spend, discount, COD exposure, or live-selling budget.
        </p>
        <p className="mt-6 leading-8 text-gray-700">
          The project is intentionally different from a fee-database site or a full ERP. Most calculators ask the seller to enter the rate and costs that actually apply to the store, then calculate profit, margin, break-even boundaries, and decision buffers from those inputs.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Link href="/tools" className="rounded-2xl border p-6 hover:shadow-md"><h2 className="text-xl font-semibold">Use the tools</h2><p className="mt-3 text-gray-600">Start with order profit, pricing, or a period-level analyzer.</p></Link>
          <Link href="/methodology" className="rounded-2xl border p-6 hover:shadow-md"><h2 className="text-xl font-semibold">Read the methodology</h2><p className="mt-3 text-gray-600">See the formulas, limitations, and data policy behind the calculators.</p></Link>
        </div>
        <p className="mt-12 text-sm leading-7 text-gray-500">
          Indo Seller Tools is not affiliated with Shopee, TikTok, Tokopedia, or Lazada. Results are estimates based on user-entered assumptions.
        </p>
      </article>
    </main>
  );
}

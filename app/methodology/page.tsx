import Link from "next/link";

export const metadata = {
  title: "Calculator Methodology - Indo Seller Tools",
  description: "Learn how Indo Seller Tools calculates marketplace fees, profit, margin, break-even price, target price, and ROAS.",
  alternates: { canonical: "https://indosellertools.com/methodology" },
};

export default function MethodologyPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 text-black sm:px-6 sm:py-14">
      <article className="mx-auto max-w-3xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">Calculator Methodology</h1>
        <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
          The calculators use the numbers entered by the user. Default values are examples and should be replaced with current rates from the seller dashboard.
        </p>

        <section className="mt-10 space-y-8">
          <div>
            <h2 className="text-2xl font-bold">Profit</h2>
            <p className="mt-3 leading-7 text-gray-700">Profit equals revenue after discounts minus product cost, shipping, packaging, marketplace fees, payment fees, affiliate commission, advertising, and other entered costs.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Profit margin</h2>
            <p className="mt-3 leading-7 text-gray-700">Profit margin is net profit divided by net revenue. It shows how much of each sales rupiah remains after the entered costs.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Break-even and target price</h2>
            <p className="mt-3 leading-7 text-gray-700">The price tools solve for a selling price that covers fixed costs and percentage deductions. A target margin adds the requested margin to the calculation.</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Important limitation</h2>
            <p className="mt-3 leading-7 text-gray-700">Marketplace rates can change by country, category, payment method, campaign, and seller program. Results are estimates and do not replace platform statements or professional financial advice.</p>
          </div>
        </section>
      </article>
    </main>
  );
}

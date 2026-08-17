import Link from "next/link";

export const metadata = {
  title: "Calculator Methodology & Data Policy - Indo Seller Tools",
  description: "See how Indo Seller Tools calculates profit, margin, ROI, break-even price, affiliate ceilings, ad break-even, COD risk, and live-session profit.",
  alternates: { canonical: "https://www.indosellertools.com/methodology" },
};

const formulas = [
  ["Order profit", "Net sales − product cost − platform/promotion costs − seller operating costs"],
  ["Profit margin", "Net profit ÷ net sales"],
  ["ROI", "Net profit ÷ total entered cost"],
  ["ROAS", "Attributed revenue ÷ ad spend"],
  ["Break-even price", "The selling price at which profit becomes zero under the entered assumptions"],
  ["Affiliate ceiling", "The commission rate at which the modeled order reaches zero profit; it is a boundary, not a recommendation"],
  ["COD expected profit", "Success rate × profit on delivered orders − failure rate × unrecovered failed-order loss"],
  ["Live-session profit", "Completed-order revenue − product, percentage, ads, host/crew, shipping-support, and other entered session costs"],
];

export default function MethodologyPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <article className="mx-auto max-w-4xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>
        <header className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Transparency</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Calculator Methodology & Data Policy</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Indo Seller Tools is built around seller-entered inputs. It does not claim one public fee table is correct for every category, campaign, or seller account.
          </p>
        </header>

        <section className="mt-12 rounded-3xl bg-gray-50 p-8">
          <h2 className="text-2xl font-bold">The rule behind every calculator</h2>
          <p className="mt-4 leading-8 text-gray-700">
            Replace example values with the numbers shown in your own seller dashboard, transaction report, ad report, or operating records. The tool then applies transparent arithmetic to those inputs.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-bold">Core formulas</h2>
          <div className="mt-7 space-y-4">
            {formulas.map(([name, formula]) => (
              <div key={name} className="rounded-2xl border p-5">
                <h3 className="font-semibold">{name}</h3>
                <p className="mt-2 leading-7 text-gray-600">{formula}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-bold">What the tools deliberately do not do</h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 leading-8 text-gray-700">
            <li>They do not present an automatically updated official fee schedule.</li>
            <li>They do not label a universal margin, ROI, ROAS, or affiliate rate as "good" for every seller.</li>
            <li>They do not treat a break-even boundary as a business recommendation.</li>
            <li>They do not replace marketplace settlement statements, accounting records, tax advice, or professional financial advice.</li>
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-bold">How to verify a result</h2>
          <ol className="mt-6 space-y-4 leading-8 text-gray-700">
            <li><strong>1.</strong> Run a historical order or period using known inputs.</li>
            <li><strong>2.</strong> Compare the modeled payout and profit with the actual settlement and operating records.</li>
            <li><strong>3.</strong> If they differ, identify the missing cost or a fee applied on a different base.</li>
            <li><strong>4.</strong> Update the assumptions before using the tool for a future decision.</li>
          </ol>
        </section>

        <section className="mt-14 border-t pt-10">
          <h2 className="text-2xl font-bold">Independent project</h2>
          <p className="mt-4 leading-8 text-gray-700">
            Indo Seller Tools is an independent calculator project and is not an official product of Shopee, TikTok, Tokopedia, or Lazada. Marketplace names are used to describe the seller scenario being modeled.
          </p>
        </section>
      </article>
    </main>
  );
}

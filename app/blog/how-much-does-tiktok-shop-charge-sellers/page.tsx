import Link from "next/link";

export const metadata = {
  title: "TikTok Shop Seller Fees in Indonesia: Rp150,000 Order Example",
  description:
    "Follow a Rp150,000 sale from platform fee and affiliate commission to Rp45,000 profit. Use your own fee rate in the free calculator.",
  alternates: {
    canonical:
      "https://indosellertools.com/blog/how-much-does-tiktok-shop-charge-sellers",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-black px-6 py-16">
      <article className="max-w-4xl mx-auto">
        <Link
          href="/blog"
          className="text-sm text-gray-500 hover:text-black"
        >
          ← Back to Blog
        </Link>

        <header className="mt-10">
          <p className="text-sm font-medium text-gray-500">
            TikTok Shop Seller Guide
          </p>

          <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
            TikTok Shop seller fees in Indonesia: what do you keep?
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            On a Rp150,000 order, an illustrative 5% platform fee costs Rp7,500. An optional 10% affiliate commission costs another Rp15,000. That leaves Rp127,500 before product cost, shipping, packaging and ads.
          </p>
        </header>

        <section className="mt-12 rounded-3xl bg-gray-50 p-8">
          <h2 className="text-2xl font-bold">How much does TikTok Shop take per sale?</h2>
          <p className="mt-5 text-gray-700 leading-8">
            Use the fee amount and eligible order value on your settlement statement. Divide the fee by that value and multiply by 100 to check the effective rate. In this example, Rp7,500 ÷ Rp150,000 × 100 = 5%. The 5% and 10% figures are assumptions, not published rates.
          </p>
          <p className="mt-5 text-gray-700 leading-8">
            With Rp82,500 in other costs, the affiliate sale earns Rp45,000. A direct sale with the same costs and no affiliate commission earns Rp60,000. Check the actual fee base for each deduction before comparing orders.
          </p>
          <Link className="mt-5 inline-block underline font-semibold" href="/tools/tiktok-shop-fee-calculator">Calculate your platform fee in rupiah →</Link>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <Link
              href="/tools/tiktok-profit-calculator"
              className="rounded-2xl bg-black text-white p-5 hover:bg-gray-800 transition"
            >
              <h3 className="text-xl font-semibold">
                TikTok Profit Calculator
              </h3>

              <p className="mt-3 text-gray-300 leading-7">
                Calculate TikTok Shop fees, ads, affiliate commission, profit,
                and margin.
              </p>
            </Link>

            <Link
              href="/tools/tiktok-commission-calculator"
              className="rounded-2xl border bg-white p-5 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold">
                TikTok Commission Calculator
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Estimate TikTok Shop commission and seller profit.
              </p>
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Main TikTok Shop Costs Sellers Should Calculate
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            The amount TikTok Shop takes from sellers is not only about the
            platform fee. Sellers should calculate the full cost of selling
            before deciding whether a product is profitable.
          </p>

          <ul className="mt-6 list-disc pl-6 space-y-3 text-gray-700 leading-8">
            <li>Platform fees or seller fees</li>
            <li>Transaction fees</li>
            <li>Affiliate commission</li>
            <li>Advertising costs</li>
            <li>Shipping subsidies</li>
            <li>Voucher and discount costs</li>
            <li>Packaging and handling costs</li>
            <li>Returns or failed delivery costs</li>
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Platform Fee Example
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            Suppose you sell a product for Rp100,000.
          </p>

          <div className="mt-6 rounded-2xl bg-gray-50 p-6 text-gray-700 leading-8">
            Selling price: Rp100,000
            <br />
            Platform fee rate: 5%
            <br />
            Platform fee: Rp5,000
            <br />
            Revenue after platform fee: Rp95,000
          </div>

          <p className="mt-6 text-gray-700 leading-8">
            But this is not the final profit. Sellers still need to subtract
            product cost, shipping, ads, affiliate commission, vouchers, and
            other costs.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            The Hidden Cost: TikTok Affiliate Commission
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            For many sellers, affiliate commission can be larger than the
            platform fee. TikTok affiliate commission is the commission paid to
            creators or affiliates when they help sell a product.
          </p>

          <div className="mt-6 rounded-2xl bg-gray-50 p-6 text-gray-700 leading-8">
            If the selling price is Rp100,000:
            <br />
            10% affiliate commission = Rp10,000
            <br />
            20% affiliate commission = Rp20,000
            <br />
            30% affiliate commission = Rp30,000
          </div>

          <p className="mt-6 text-gray-700 leading-8">
            Affiliate campaigns can increase exposure and orders, but sellers
            should calculate commission before setting prices or joining
            campaigns.
          </p>

          <Link
            href="/tools/tiktok-commission-calculator"
            className="mt-6 inline-block rounded-xl bg-black px-6 py-3 text-white font-medium hover:bg-gray-800"
          >
            Use TikTok Commission Calculator →
          </Link>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Real TikTok Shop Profit Example
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            Here is a more complete example:
          </p>

          <div className="mt-6 rounded-2xl bg-gray-50 p-6 text-gray-700 leading-8">
            Selling price: Rp150,000
            <br />
            Product cost: Rp60,000
            <br />
            TikTok platform fee 5%: Rp7,500
            <br />
            Affiliate commission 10%: Rp15,000
            <br />
            Shipping subsidy: Rp10,000
            <br />
            Packaging: Rp2,500
            <br />
            Ads: Rp10,000
            <br />
            <br />
            <strong>
              Total cost: Rp105,000
              <br />
              Net profit: Rp45,000
              <br />
              Profit margin: 30%
            </strong>
          </div>

          <p className="mt-6 text-gray-700 leading-8">
            In this example, the seller still has profit. But if the seller
            increases ads, gives more discounts, or raises affiliate commission,
            the margin can quickly become thin.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Simple Formula for TikTok Shop Seller Profit
          </h2>

          <div className="mt-6 rounded-2xl bg-gray-50 p-6">
            <p className="font-semibold leading-8">
              Platform Fee = Selling Price × Platform Fee Rate
            </p>

            <p className="mt-3 font-semibold leading-8">
              Affiliate Commission = Selling Price × Affiliate Commission Rate
            </p>

            <p className="mt-3 font-semibold leading-8">
              Total Cost = Product Cost + Shipping + Ads + Platform Fee +
              Affiliate Commission + Packaging + Discounts
            </p>

            <p className="mt-3 font-semibold leading-8">
              Profit = Selling Price - Total Cost
            </p>

            <p className="mt-3 font-semibold leading-8">
              Margin = Profit / Selling Price
            </p>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Why Sellers Should Not Only Look at GMV
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            GMV and order volume are useful signals, but they do not show real
            profit. A seller can receive many orders and still earn weak profit
            if fees, ads, commission, shipping, and discounts are too high.
          </p>

          <p className="mt-4 text-gray-700 leading-8">
            Before joining campaigns or increasing ad budget, sellers should
            calculate expected profit margin per product.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            How To Protect Your Margin
          </h2>

          <ul className="mt-6 list-disc pl-6 space-y-3 text-gray-700 leading-8">
            <li>Calculate profit before scaling ads.</li>
            <li>Track platform fees and affiliate commission regularly.</li>
            <li>Do not judge campaigns only by orders or GMV.</li>
            <li>Control discount and voucher costs.</li>
            <li>Use a calculator before changing commission rates.</li>
          </ul>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <Link
              href="/tools/tiktok-profit-calculator"
              className="border rounded-2xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-semibold">
                TikTok Profit Calculator
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Calculate fees, ads, commission, profit, and margin.
              </p>
            </Link>

            <Link
              href="/blog/tiktok-affiliate-commission-explained"
              className="border rounded-2xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-semibold">
                TikTok Affiliate Commission Explained
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Learn how affiliate commission affects seller profitability.
              </p>
            </Link>
          </div>
        </section>

        <section className="mt-20 border-t pt-12">
          <h2 className="text-3xl font-bold">
            Frequently Asked Questions
          </h2>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="text-xl font-semibold">
                How much does TikTok Shop take from sellers?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                The amount can vary depending on platform fees, affiliate
                commission, ads, discounts, shipping subsidies, and campaign
                setup. Sellers should calculate all costs before setting
                product prices.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">
                Does TikTok affiliate commission reduce seller profit?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Yes. Affiliate commission is a selling cost. If it is not
                included in the pricing calculation, it can reduce profit margin
                significantly.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">
                Are TikTok Shop fees the only cost sellers should calculate?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                No. Sellers should also calculate product cost, shipping,
                ads, affiliate commission, packaging, vouchers, discounts, and
                returns.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">
                Should sellers calculate fees before running ads?
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Yes. Ads can increase sales, but sellers should check whether
                the product still has enough margin after ad costs and other
                fees.
              </p>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
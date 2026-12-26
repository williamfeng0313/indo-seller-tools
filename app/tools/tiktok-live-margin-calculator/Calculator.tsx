
"use client";

import ToolHero from "@/components/ToolHero";

import Link from "next/link";
import { useState } from "react";

export default function Calculator() {
const [price, setPrice] = useState(0);
const [productCost, setProductCost] = useState(0);
const [shippingCost, setShippingCost] = useState(0);
const [packagingCost, setPackagingCost] = useState(0);
const [liveHostCost, setLiveHostCost] = useState(0);
const [feePercent, setFeePercent] = useState(0);

const platformFee = (price * feePercent) / 100;

const totalCost =
  productCost +
  shippingCost +
  packagingCost +
  liveHostCost +
  platformFee;

const profit = price - totalCost;



const margin =
  price > 0 ? ((profit / price) * 100).toFixed(1) : 0;



  return (
    <main className="min-h-screen bg-white text-black px-6 py-16">
      
      <Link
      href="/"
      className="text-sm text-gray-500 hover:text-black"
      >
      ← Back to Home
      </Link>

      {/* Hero */}
      
      <ToolHero
        title="TikTok Live Margin Calculator"
        description="Calculate TikTok Live profit margins instantly."
      />



      {/* Calculator */}
      <section className="max-w-4xl mx-auto mt-16 grid md:grid-cols-2 gap-10">

        {/* Inputs */}
        <div className="border rounded-2xl p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Input Costs
          </h2>

          
<div className="space-y-5">

  <div>
    <label className="block mb-2 font-medium">
      Product Price
    </label>

    <input
      type="number"
      value={price}
      className="w-full border rounded-xl px-4 py-3"
      onChange={(e) => setPrice(Number(e.target.value))}
    />
  </div>

  <div>
    <label className="block mb-2 font-medium">
      Product Cost
    </label>

    <input
      type="number"
      className="w-full border rounded-xl px-4 py-3"
      onChange={(e) => setProductCost(Number(e.target.value))}
    />
  </div>

  <div>
    <label className="block mb-2 font-medium">
      Shipping Cost
    </label>

    <input
      type="number"
      className="w-full border rounded-xl px-4 py-3"
      onChange={(e) => setShippingCost(Number(e.target.value))}
    />
  </div>

  <div>
    <label className="block mb-2 font-medium">
      Packaging Cost
    </label>

    <input
      type="number"
      className="w-full border rounded-xl px-4 py-3"
      onChange={(e) => setPackagingCost(Number(e.target.value))}
    />
  </div>
  
  <div>
  <label className="block mb-2 font-medium">
    Live host cost per order (Rp)
  </label>

  <input
    type="number"
    className="w-full border rounded-xl px-4 py-3"
    onChange={(e) => setLiveHostCost(Number(e.target.value))}
  />
  </div>
  
  <div>
    <label className="block mb-2 font-medium">
      TikTok Fee %
    </label>

    <input
      type="number"
      className="w-full border rounded-xl px-4 py-3"
      onChange={(e) => setFeePercent(Number(e.target.value))}
    />
  </div>

</div>

</div>
        {/* Results */}
        <div className="border rounded-2xl p-8 bg-black text-white">

          <h2 className="text-2xl font-semibold mb-8">
            Profit Results
          </h2>

          <div className="space-y-6">

            <div>
              <p className="text-gray-400">
                Net Profit
              </p>

              <h3 className="
              text-3xl
              md:text-4xl
              font-bold
              ">
                Rp {profit}
              </h3>
            </div>


           
             <div>
               <p className="text-gray-400">
                 Profit Margin
               </p>

               <h3 className="
               text-3xl
               md:text-4xl
               font-bold
               ">
            
                 {margin}%
               </h3>
             </div>



          </div>
        </div>

      </section>

      {/* SEO Content */}
      <section className="max-w-4xl mx-auto mt-24">

        <h2 className="text-3xl font-bold">
        How TikTok Live Margins Work
        </h2>

        <p className="mt-6 text-gray-700 leading-8">
        
        TikTok Live sellers in Indonesia need to monitor profit margins carefully during livestream campaigns.

        High sales volume does not always mean high profitability because livestream discounts, 
        affiliate commissions and operational costs can reduce margins significantly.

        </p>

      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto mt-24">

        <h2 className="text-3xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="mt-10 space-y-8">

          <div>
            <h3 className="text-xl font-semibold">
            What is a good TikTok Live profit margin?
            </h3>

            <p className="mt-2 text-gray-600">
            Compare your margin with your target after allocating the host fee across orders and including the platform fee.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
            Why do TikTok Live margins decrease?
            </h3>

            <p className="mt-2 text-gray-600">
            Heavy discounts, creator commissions and shipping subsidies can reduce TikTok Live profit margins significantly.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}


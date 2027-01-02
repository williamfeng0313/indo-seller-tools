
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
const [discount, setDiscount] = useState(0);

const discountedPrice =
  price - (price * discount) / 100;

const totalCost =
  productCost +
  shippingCost +
  packagingCost +
  liveHostCost;

const beforeFees = discountedPrice - totalCost;



const share =
  discountedPrice > 0
    ? ((beforeFees / discountedPrice) * 100).toFixed(1)
    : 0;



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
        title="Shopee Discount Calculator"
        description="See how much remains after a seller-funded discount and the costs you enter, before platform fees."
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
     Discount %
    </label>

    <input
      type="number"
      className="w-full border rounded-xl px-4 py-3"
      onChange={(e) => setDiscount(Number(e.target.value))}
    />
  </div>

</div>

</div>
        {/* Results */}
        <div className="border rounded-2xl p-8 bg-black text-white">

          <h2 className="text-2xl font-semibold mb-8">
            Before platform fees
          </h2>
          <p className="mb-6 text-gray-200">
            Platform fees, affiliate commissions and ads are excluded. Deduct any applicable charges once to estimate your profit.
          </p>

          <div className="space-y-6">

           <div>
             <p className="text-gray-400">
              Discounted Price
             </p>

             <h3 className="
              text-3xl
              md:text-4xl
              font-bold
              ">
              
          
              Rp {discountedPrice.toLocaleString("id-ID")}
             </h3>
            </div>
            
            
            
            
            <div>
              <p className="text-gray-400">
                Amount left before platform fees
              </p>

              <h3 className="
              text-3xl
              md:text-4xl
              font-bold
              ">
                Rp {beforeFees.toLocaleString("id-ID")}
              </h3>
            </div>


           
             <div>
               <p className="text-gray-400">
                 Share of discounted price left before fees
               </p>

               <h3 className="
              text-3xl
               md:text-4xl
               font-bold
               ">
                 {discountedPrice > 0 ? `${share}%` : "—"}
               </h3>
             </div>



          </div>
        </div>

      </section>

      {/* SEO Content */}
      <section className="max-w-4xl mx-auto mt-24">

        <h2 className="text-3xl font-bold">
        How much is left after a 20% Shopee discount?
        </h2>
        <p className="mt-6 text-gray-700 leading-8">
          A 20% seller discount on Rp100.000 brings the price to Rp80.000.
          With Rp50.000 for the product, Rp6.000 for shipping, Rp2.000 for
          packaging and Rp2.000 for the host, you have Rp20.000 left before
          platform fees. That is 25% of the discounted price.
        </p>
        <p className="mt-4 text-gray-700 leading-8">
          If the platform charged 10% of Rp80.000, you would deduct Rp8.000,
          leaving Rp12.000 before other expenses. This rate is only an example.
          Check your actual deductions on the order statement or{" "}
          <Link className="underline" href="/blog/shopee-discount-limit">
            calculate your maximum discount for a target profit
          </Link>.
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
            What is a good Shopee discount strategy?
            </h3>

            <p className="mt-2 text-gray-600">
            Many sellers combine moderate discounts with free shipping to maximize conversions while protecting profit margins.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
            How do discounts reduce Shopee profits?
            </h3>

            <p className="mt-2 text-gray-600">
            Large discounts can reduce net margins quickly, especially for low-ticket products with high shipping costs.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}


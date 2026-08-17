"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

function Field({ label, value, onChange, suffix, hint }: { label: string; value: number; onChange: (value: number) => void; suffix?: string; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <div className="relative">
        <input type="number" min="0" value={value || ""} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className="w-full rounded-xl border px-4 py-3 pr-14" />
        {suffix ? <span className="absolute right-4 top-3 text-gray-400">{suffix}</span> : null}
      </div>
      {hint ? <span className="mt-2 block text-xs leading-5 text-gray-500">{hint}</span> : null}
    </label>
  );
}

export default function Calculator() {
  const [revenue, setRevenue] = useState(100000);
  const [productCost, setProductCost] = useState(50000);
  const [platformFeeRate, setPlatformFeeRate] = useState(0);
  const [otherOrderCosts, setOtherOrderCosts] = useState(7000);
  const [adSpend, setAdSpend] = useState(12000);

  const result = useMemo(() => {
    const platformFee = revenue * (platformFeeRate / 100);
    const contributionBeforeAds = revenue - productCost - platformFee - otherOrderCosts;
    const profitAfterAds = contributionBeforeAds - adSpend;
    const roas = adSpend > 0 ? revenue / adSpend : 0;
    const profitToAdSpend = adSpend > 0 ? profitAfterAds / adSpend : 0;
    const margin = revenue > 0 ? (profitAfterAds / revenue) * 100 : 0;
    const breakEvenAdSpend = Math.max(0, contributionBeforeAds);
    const adBuffer = Math.max(0, breakEvenAdSpend - adSpend);
    return { platformFee, contributionBeforeAds, profitAfterAds, roas, profitToAdSpend, margin, breakEvenAdSpend, adBuffer };
  }, [adSpend, otherOrderCosts, platformFeeRate, productCost, revenue]);

  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <section className="mx-auto max-w-6xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>
        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Ad economics</p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">Shopee Ads ROI Calculator</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Separate product contribution from advertising spend. See ROAS, profit after ads, and the maximum ad spend the order can absorb before break-even.
          </p>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 md:p-8">
            <h2 className="text-2xl font-bold">Order assumptions</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Revenue attributed to ads" value={revenue} onChange={setRevenue} />
              <Field label="Product cost" value={productCost} onChange={setProductCost} />
              <Field label="Shopee fee rate" value={platformFeeRate} onChange={setPlatformFeeRate} suffix="%" hint="Use the rate that applies to your seller account." />
              <Field label="Other order costs" value={otherOrderCosts} onChange={setOtherOrderCosts} hint="Packaging, seller-funded shipping, affiliate, discount, etc." />
              <Field label="Ad spend" value={adSpend} onChange={setAdSpend} />
            </div>
          </div>

          <div className="rounded-3xl bg-black p-6 text-white md:p-8">
            <p className="text-sm text-gray-400">Profit after ads</p>
            <p className="mt-2 text-4xl font-bold md:text-5xl">{rupiah.format(result.profitAfterAds)}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><p className="text-sm text-gray-400">ROAS</p><p className="mt-1 text-2xl font-semibold">{result.roas.toFixed(2)}×</p></div>
              <div><p className="text-sm text-gray-400">Net margin</p><p className="mt-1 text-2xl font-semibold">{result.margin.toFixed(1)}%</p></div>
              <div><p className="text-sm text-gray-400">Contribution before ads</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.contributionBeforeAds)}</p></div>
              <div><p className="text-sm text-gray-400">Break-even ad spend</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.breakEvenAdSpend)}</p></div>
              <div><p className="text-sm text-gray-400">Remaining ad buffer</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.adBuffer)}</p></div>
              <div><p className="text-sm text-gray-400">Profit / ad spend</p><p className="mt-1 text-2xl font-semibold">{result.profitToAdSpend.toFixed(2)}×</p></div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="text-3xl font-bold">ROAS is not profit</h2>
          <p className="mt-5 leading-8 text-gray-700">
            ROAS compares attributed revenue with ad spend. It does not subtract product cost, marketplace fee, packaging, shipping support, affiliate commission, or discounts. This tool shows both ROAS and profit after those entered costs so you can avoid scaling a campaign that produces revenue but weak economics.
          </p>
          <p className="mt-5 leading-8 text-gray-700">
            There is no universal "good ROAS" in this calculator. Your break-even point depends on your own contribution before ads.
          </p>
          <div className="mt-8 flex flex-wrap gap-5 text-sm">
            <Link href="/tools/shopee-fee-calculator" className="font-medium underline">Shopee order profit →</Link>
            <Link href="/tools/marketplace-profit-analyzer" className="font-medium underline">Analyze a full period →</Link>
          </div>
        </section>
      </section>
    </main>
  );
}

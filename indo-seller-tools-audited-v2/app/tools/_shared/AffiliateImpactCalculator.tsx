"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function Field({ label, value, onChange, suffix }: { label: string; value: number; onChange: (value: number) => void; suffix?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-gray-800">{label}</span>
      <div className="relative">
        <input
          type="number"
          min="0"
          step="any"
          value={value || ""}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black focus:ring-1 focus:ring-black"
        />
        {suffix ? <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">{suffix}</span> : null}
      </div>
    </label>
  );
}

function Metric({ label, value, note, dark = false }: { label: string; value: string; note?: string; dark?: boolean }) {
  return (
    <div className={dark ? "rounded-xl border border-neutral-700 p-4" : "rounded-xl bg-gray-50 p-4"}>
      <p className={dark ? "text-xs text-gray-400" : "text-xs text-gray-500"}>{label}</p>
      <p className="mt-1 break-words text-xl font-bold">{value}</p>
      {note ? <p className={dark ? "mt-1 text-xs leading-5 text-gray-400" : "mt-1 text-xs leading-5 text-gray-500"}>{note}</p> : null}
    </div>
  );
}

export default function AffiliateImpactCalculator({
  platform,
  profitToolHref,
}: {
  platform: "Shopee" | "TikTok Shop";
  profitToolHref: string;
}) {
  const [price, setPrice] = useState(100000);
  const [productCost, setProductCost] = useState(50000);
  const [platformFeePercent, setPlatformFeePercent] = useState(0);
  const [affiliatePercent, setAffiliatePercent] = useState(0);
  const [otherCost, setOtherCost] = useState(5000);
  const [testRate, setTestRate] = useState(15);

  const result = useMemo(() => {
    const platformRate = Math.min(Math.max(platformFeePercent, 0), 100) / 100;
    const affiliateRate = Math.min(Math.max(affiliatePercent, 0), 100) / 100;
    const affiliatePayout = price * affiliateRate;
    const platformFee = price * platformRate;
    const baseCost = productCost + otherCost + platformFee;
    const totalCost = baseCost + affiliatePayout;
    const profit = price - totalCost;
    const margin = price > 0 ? (profit / price) * 100 : 0;
    const roomBeforeBreakEven = Math.max(price - baseCost, 0);
    const maxAffiliatePercent = price > 0 ? Math.max(0, Math.min(100 - platformFeePercent, (roomBeforeBreakEven / price) * 100)) : 0;
    const testAffiliatePayout = price * Math.min(Math.max(testRate, 0), 100) / 100;
    const testProfit = price - baseCost - testAffiliatePayout;
    return {
      affiliatePayout,
      platformFee,
      totalCost,
      profit,
      margin,
      maxAffiliatePercent,
      testAffiliatePayout,
      testProfit,
    };
  }, [affiliatePercent, otherCost, platformFeePercent, price, productCost, testRate]);

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">CREATOR COMMISSION DECISION</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{platform} Affiliate Commission Calculator</h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            See the creator payout, seller profit and the approximate affiliate commission ceiling before the order reaches break-even.
          </p>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border p-5 sm:p-6">
            <h2 className="text-xl font-bold">Inputs</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Selling price" value={price} onChange={setPrice} />
              <Field label="Product cost" value={productCost} onChange={setProductCost} />
              <Field label={`${platform} platform fee`} value={platformFeePercent} onChange={setPlatformFeePercent} suffix="%" />
              <Field label="Affiliate commission" value={affiliatePercent} onChange={setAffiliatePercent} suffix="%" />
              <Field label="Other seller cost per order" value={otherCost} onChange={setOtherCost} />
            </div>
          </div>

          <div className="rounded-2xl bg-black p-5 text-white sm:p-6">
            <p className="text-sm text-gray-400">Seller profit after affiliate</p>
            <p className="mt-2 text-3xl font-bold sm:text-4xl">{rupiah.format(result.profit)}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Metric dark label="Creator payout" value={rupiah.format(result.affiliatePayout)} />
              <Metric dark label="Platform fee" value={rupiah.format(result.platformFee)} />
              <Metric dark label="Profit margin" value={`${result.margin.toFixed(1)}%`} />
              <Metric dark label="Max affiliate before break-even" value={`${result.maxAffiliatePercent.toFixed(1)}%`} note="Scenario limit from your inputs, not a recommended rate." />
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border p-5 sm:p-6">
          <div className="grid gap-5 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="text-sm font-semibold text-gray-500">COMMISSION TEST</p>
              <h2 className="mt-1 text-xl font-bold">What happens at another commission rate?</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">Test a creator offer before you publish it.</p>
            </div>
            <Field label="Test affiliate commission" value={testRate} onChange={setTestRate} suffix="%" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="Test creator payout" value={rupiah.format(result.testAffiliatePayout)} />
            <Metric label="Test seller profit" value={rupiah.format(result.testProfit)} />
            <Metric label="Profit change" value={rupiah.format(result.testProfit - result.profit)} />
          </div>
        </section>

        <section className="mt-14 border-t pt-10">
          <h2 className="text-2xl font-bold">What this calculator is for</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-700">
            Affiliate commission is not automatically good or bad. The useful question is whether the extra creator payout still leaves enough profit for the SKU. This calculator isolates that decision instead of pretending there is one ideal commission rate for every product.
          </p>
        </section>

        <section className="mt-10">
          <Link href={profitToolHref} className="inline-block rounded-xl border px-5 py-3 font-medium hover:bg-gray-50">
            Need full unit economics? Open the main profit calculator →
          </Link>
        </section>

        <p className="mt-10 text-xs leading-5 text-gray-500">Use current fee data from your seller account. Results are estimates based on the inputs you provide.</p>
      </div>
    </main>
  );
}

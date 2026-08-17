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
  const [price, setPrice] = useState(100000);
  const [productCost, setProductCost] = useState(50000);
  const [successfulOrderCosts, setSuccessfulOrderCosts] = useState(12000);
  const [failureRate, setFailureRate] = useState(0);
  const [failedOrderLoss, setFailedOrderLoss] = useState(18000);

  const result = useMemo(() => {
    const safeFailureRate = Math.min(100, Math.max(0, failureRate));
    const failure = safeFailureRate / 100;
    const success = 1 - failure;
    const successfulProfit = price - productCost - successfulOrderCosts;
    const expectedProfitPerAttempt = success * successfulProfit - failure * failedOrderLoss;
    const expectedRevenuePerAttempt = success * price;
    const expectedMargin = expectedRevenuePerAttempt > 0 ? (expectedProfitPerAttempt / expectedRevenuePerAttempt) * 100 : 0;
    const denominator = successfulProfit + failedOrderLoss;
    const breakEvenFailureRate = denominator > 0 && successfulProfit > 0 ? (successfulProfit / denominator) * 100 : 0;
    const profitPer100Attempts = expectedProfitPerAttempt * 100;

    return { successfulProfit, expectedProfitPerAttempt, expectedMargin, breakEvenFailureRate, profitPer100Attempts };
  }, [failedOrderLoss, failureRate, price, productCost, successfulOrderCosts]);

  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <section className="mx-auto max-w-6xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>
        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">COD risk model</p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">Shopee COD Profit Risk Calculator</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Model the economics of successful COD orders and failed deliveries. This calculator does not assume a universal Shopee COD fee; enter the seller-funded cost and failed-order loss that apply to your operation.
          </p>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 md:p-8">
            <h2 className="text-2xl font-bold">Your COD assumptions</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Selling price" value={price} onChange={setPrice} hint="Collected only when the order succeeds." />
              <Field label="Product cost" value={productCost} onChange={setProductCost} />
              <Field label="Other cost on a successful order" value={successfulOrderCosts} onChange={setSuccessfulOrderCosts} hint="Marketplace fee, packaging, seller-funded shipping, handling, etc." />
              <Field label="Estimated failed COD rate" value={failureRate} onChange={setFailureRate} suffix="%" hint="Use your own historical failed / refused delivery rate." />
              <Field label="Loss per failed COD order" value={failedOrderLoss} onChange={setFailedOrderLoss} hint="Enter only the cost you do not recover after a failed order." />
            </div>
          </div>

          <div className="rounded-3xl bg-black p-6 text-white md:p-8">
            <p className="text-sm text-gray-400">Expected profit per COD order attempt</p>
            <p className="mt-2 text-4xl font-bold md:text-5xl">{rupiah.format(result.expectedProfitPerAttempt)}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><p className="text-sm text-gray-400">Profit if delivered</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.successfulProfit)}</p></div>
              <div><p className="text-sm text-gray-400">Expected margin on collected revenue</p><p className="mt-1 text-2xl font-semibold">{result.expectedMargin.toFixed(1)}%</p></div>
              <div><p className="text-sm text-gray-400">Break-even failed-order rate</p><p className="mt-1 text-2xl font-semibold">{result.breakEvenFailureRate.toFixed(1)}%</p></div>
              <div><p className="text-sm text-gray-400">Expected profit / 100 attempts</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.profitPer100Attempts)}</p></div>
            </div>
            <p className="mt-8 rounded-2xl border border-gray-800 p-4 text-sm leading-6 text-gray-300">
              The break-even failed-order rate is a scenario boundary, not a recommended target. Compare it with your own operational data.
            </p>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="text-3xl font-bold">Why this is different from a fee calculator</h2>
          <p className="mt-5 leading-8 text-gray-700">
            COD risk is not only a percentage fee. A refused or failed delivery can create return shipping, handling, packaging, customer-service, or inventory delay costs. The useful question is therefore: after both successful and failed orders are weighted together, is COD still profitable for this product?
          </p>
          <h2 className="mt-12 text-3xl font-bold">Formula</h2>
          <div className="mt-5 rounded-2xl bg-gray-50 p-6 leading-8 text-gray-700">
            Expected profit per attempt = success rate × profit on a delivered order − failed-order rate × loss on a failed order.
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-sm">
            <Link href="/tools/shopee-fee-calculator" className="font-medium underline">Shopee order profit →</Link>
            <Link href="/blog/shopee-cod-vs-non-cod" className="font-medium underline">COD decision guide →</Link>
          </div>
        </section>
      </section>
    </main>
  );
}

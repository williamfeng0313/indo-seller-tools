"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function NumberField({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">{label}</span>
      <div className="relative">
        <input
          type="number"
          min="0"
          value={value || ""}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className="w-full rounded-xl border px-4 py-3 pr-12 outline-none focus:border-black"
        />
        {suffix ? (
          <span className="absolute right-4 top-3 text-gray-400">{suffix}</span>
        ) : null}
      </div>
    </label>
  );
}

export default function QuickProfitCheck() {
  const [price, setPrice] = useState(100000);
  const [productCost, setProductCost] = useState(50000);
  const [marketplaceFee, setMarketplaceFee] = useState(5);
  const [affiliateFee, setAffiliateFee] = useState(10);
  const [otherCost, setOtherCost] = useState(15000);

  const result = useMemo(() => {
    const combinedRate = Math.max(marketplaceFee, 0) + Math.max(affiliateFee, 0);
    const percentageCost = price * (combinedRate / 100);
    const totalCost = productCost + otherCost + percentageCost;
    const profit = price - totalCost;
    const margin = price > 0 ? (profit / price) * 100 : 0;
    return { percentageCost, totalCost, profit, margin };
  }, [affiliateFee, marketplaceFee, otherCost, price, productCost]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-3xl border bg-gray-50 p-6 md:p-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
            Quick profit check
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Check whether one order is actually profitable
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Enter your own numbers. The calculator does not assume a fixed marketplace fee,
            because platform rates can differ by category, program, and campaign.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            <NumberField label="Selling price" value={price} onChange={setPrice} />
            <NumberField label="Product cost" value={productCost} onChange={setProductCost} />
            <NumberField
              label="Marketplace fee"
              value={marketplaceFee}
              onChange={setMarketplaceFee}
              suffix="%"
            />
            <NumberField
              label="Affiliate commission"
              value={affiliateFee}
              onChange={setAffiliateFee}
              suffix="%"
            />
            <div className="sm:col-span-2">
              <NumberField
                label="Shipping, packaging, ads, and other cost per order"
                value={otherCost}
                onChange={setOtherCost}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-black p-6 text-white">
            <p className="text-sm text-gray-400">Estimated net profit per order</p>
            <p className="mt-2 text-4xl font-bold">{rupiah.format(result.profit)}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-gray-800 p-4">
                <p className="text-gray-400">Profit margin</p>
                <p className="mt-2 text-2xl font-semibold">{result.margin.toFixed(1)}%</p>
              </div>
              <div className="rounded-xl border border-gray-800 p-4">
                <p className="text-gray-400">Total cost</p>
                <p className="mt-2 text-xl font-semibold">{rupiah.format(result.totalCost)}</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-6 text-gray-300">
              {result.profit < 0
                ? "This order is losing money. Raise the selling price, reduce costs, or lower the fee burden."
                : result.margin < 10
                  ? "The order is profitable, but the margin is thin and vulnerable to returns or extra promotion costs."
                  : "The order is profitable based on the numbers entered. Run a full scenario before scaling."}
            </p>

            <Link
              href="/tools/marketplace-profit-analyzer"
              className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 font-medium text-black hover:bg-gray-100"
            >
              Run full profit analysis →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

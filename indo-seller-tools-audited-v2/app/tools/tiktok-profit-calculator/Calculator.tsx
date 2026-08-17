"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

type NumberInputProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  helper?: string;
};

function NumberInput({ label, value, onChange, suffix, helper }: NumberInputProps) {
  return (
    <label className="block min-w-0">
      <span className="block text-sm font-medium text-gray-700">{label}</span>
      <div className="relative mt-2">
        <input
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={value || ""}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-black outline-none transition focus:border-black focus:ring-1 focus:ring-black"
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
            {suffix}
          </span>
        ) : null}
      </div>
      {helper ? <span className="mt-1.5 block text-xs leading-5 text-gray-500">{helper}</span> : null}
    </label>
  );
}

function Metric({ label, value, description, dark = false }: { label: string; value: string; description?: string; dark?: boolean }) {
  return (
    <div className={dark ? "rounded-xl bg-neutral-900 p-4" : "rounded-xl bg-gray-50 p-4"}>
      <p className={dark ? "text-xs text-gray-400" : "text-xs text-gray-500"}>{label}</p>
      <p className={dark ? "mt-1 break-words text-lg font-semibold text-white" : "mt-1 break-words text-lg font-semibold text-black"}>{value}</p>
      {description ? <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p> : null}
    </div>
  );
}

function clampPercent(value: number) {
  return Math.min(Math.max(value, 0), 100);
}

export default function Calculator() {
  const [price, setPrice] = useState(100000);
  const [productCost, setProductCost] = useState(50000);
  const [platformFeePercent, setPlatformFeePercent] = useState(0);
  const [affiliatePercent, setAffiliatePercent] = useState(0);
  const [adsPerOrder, setAdsPerOrder] = useState(0);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [sellerDiscountPercent, setSellerDiscountPercent] = useState(0);
  const [packagingCost, setPackagingCost] = useState(2500);
  const [shippingSubsidy, setShippingSubsidy] = useState(0);
  const [fixedPlatformFee, setFixedPlatformFee] = useState(0);
  const [otherCost, setOtherCost] = useState(0);
  const [stressAffiliateIncrease, setStressAffiliateIncrease] = useState(2);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const discountRate = clampPercent(sellerDiscountPercent) / 100;
    const platformRate = clampPercent(platformFeePercent) / 100;
    const affiliateRate = clampPercent(affiliatePercent) / 100;

    const sellerDiscount = price * discountRate;
    const netSales = Math.max(price - sellerDiscount, 0);
    const platformFee = netSales * platformRate;
    const affiliateFee = netSales * affiliateRate;

    const fixedCosts = productCost + packagingCost + adsPerOrder + shippingSubsidy + fixedPlatformFee + otherCost;
    const totalCost = fixedCosts + platformFee + affiliateFee;
    const profit = netSales - totalCost;
    const margin = netSales > 0 ? (profit / netSales) * 100 : 0;
    const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;

    const retainedRate = (1 - discountRate) * (1 - platformRate - affiliateRate);
    const breakEvenPrice = retainedRate > 0 ? fixedCosts / retainedRate : 0;
    const extraCostBuffer = Math.max(profit, 0);
    const extraPercentBuffer = netSales > 0 && profit > 0 ? (profit / netSales) * 100 : 0;
    const maxAffiliateBeforeBreakEven = Math.max(
      0,
      Math.min(100 - platformFeePercent, affiliatePercent + extraPercentBuffer)
    );

    const stressRate = clampPercent(stressAffiliateIncrease) / 100;
    const stressedProfit = netSales - netSales * (platformRate + affiliateRate + stressRate) - fixedCosts;

    const payoutBeforeOperatingCosts = netSales - platformFee - affiliateFee - fixedPlatformFee;

    let status = "PROFITABLE";
    let statusText = "With the current inputs, the order still produces positive profit.";
    if (profit < 0) {
      status = "LOSS";
      statusText = "The current price does not cover the costs and commissions you entered.";
    } else if (Math.abs(profit) < 1) {
      status = "BREAK-EVEN";
      statusText = "The order is effectively at break-even with the current inputs.";
    }

    return {
      sellerDiscount,
      netSales,
      platformFee,
      affiliateFee,
      totalCost,
      profit,
      margin,
      roi,
      retainedRate,
      breakEvenPrice,
      extraCostBuffer,
      extraPercentBuffer,
      maxAffiliateBeforeBreakEven,
      stressedProfit,
      payoutBeforeOperatingCosts,
      status,
      statusText,
    };
  }, [
    adsPerOrder,
    affiliatePercent,
    fixedPlatformFee,
    otherCost,
    packagingCost,
    platformFeePercent,
    price,
    productCost,
    sellerDiscountPercent,
    shippingSubsidy,
    stressAffiliateIncrease,
  ]);

  const copySummary = async () => {
    const summary = [
      "TikTok Shop Profit Check - Indo Seller Tools",
      `Selling price: ${rupiah.format(price)}`,
      `Net sales after seller discount: ${rupiah.format(result.netSales)}`,
      `Platform fee: ${rupiah.format(result.platformFee)}`,
      `Affiliate commission: ${rupiah.format(result.affiliateFee)}`,
      `Net profit: ${rupiah.format(result.profit)}`,
      `Margin: ${result.margin.toFixed(1)}%`,
      `Break-even price: ${result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Not available"}`,
      `Max affiliate rate before break-even: ${result.maxAffiliateBeforeBreakEven.toFixed(1)}%`,
      "Recalculate: https://www.indosellertools.com/tools/tiktok-profit-calculator",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>
          <Link href="/id/tools/kalkulator-profit-tiktok-shop" className="text-sm underline">Bahasa Indonesia →</Link>
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">TikTok Shop unit economics before you scale</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            TikTok Shop Profit Calculator: Fees, Affiliate & Break-Even
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Calculate the real profit of one TikTok Shop order after platform fees, affiliate commission,
            ads and seller-funded costs. Then see your break-even price and how much affiliate commission the SKU can still afford.
          </p>
        </header>

        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-700 sm:p-5">
          <strong>Use your own current rates.</strong> Platform and program charges can change and may differ by category or seller setup.
          Enter the figures shown in your Seller Center or transaction data instead of treating a public fee table as permanent.
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <h2 className="text-xl font-bold sm:text-2xl">Core order inputs</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">Start with the five inputs that drive this scenario.</p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <NumberInput label="Selling price" value={price} onChange={setPrice} />
              <NumberInput label="Product cost / HPP" value={productCost} onChange={setProductCost} />
              <NumberInput label="TikTok Shop fee rate" value={platformFeePercent} onChange={setPlatformFeePercent} suffix="%" />
              <NumberInput label="Affiliate commission" value={affiliatePercent} onChange={setAffiliatePercent} suffix="%" />
              <NumberInput label="Ads cost per order" value={adsPerOrder} onChange={setAdsPerOrder} helper="Use blended ad spend divided by attributed orders if you track it that way." />
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced((value) => !value)}
              className="mt-6 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold transition hover:border-black"
            >
              {showAdvanced ? "Hide extra costs ↑" : "Add voucher, packing, shipping & other costs ↓"}
            </button>

            {showAdvanced ? (
              <div className="mt-6 border-t border-gray-200 pt-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput label="Seller-funded discount / voucher" value={sellerDiscountPercent} onChange={setSellerDiscountPercent} suffix="%" />
                  <NumberInput label="Packaging cost" value={packagingCost} onChange={setPackagingCost} />
                  <NumberInput label="Shipping subsidy per order" value={shippingSubsidy} onChange={setShippingSubsidy} />
                  <NumberInput label="Fixed platform cost per order" value={fixedPlatformFee} onChange={setFixedPlatformFee} />
                  <NumberInput label="Other cost per order" value={otherCost} onChange={setOtherCost} />
                </div>
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl bg-black p-5 text-white sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-400">Net profit per order</p>
                <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">{rupiah.format(result.profit)}</p>
              </div>
              <div className="rounded-full border border-neutral-700 px-3 py-1.5 text-xs font-bold tracking-wide">{result.status}</div>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-400">{result.statusText}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Metric dark label="Profit margin" value={`${result.margin.toFixed(1)}%`} />
              <Metric dark label="ROI on total cost" value={`${result.roi.toFixed(1)}%`} />
              <Metric dark label="Break-even selling price" value={result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Not available"} />
              <Metric dark label="Extra cost buffer" value={rupiah.format(result.extraCostBuffer)} description="Extra cost the order can absorb before profit reaches zero." />
              <Metric dark label="Max affiliate rate before break-even" value={`${result.maxAffiliateBeforeBreakEven.toFixed(1)}%`} description="A scenario limit from your current inputs, not a recommended commission rate." />
            </div>

            <button type="button" onClick={copySummary} className="mt-6 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-100">
              {copied ? "Summary copied ✓" : "Copy result summary"}
            </button>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gray-500">Affiliate stress test</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl">What if affiliate commission increases?</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Test an extra commission rate before offering creators a higher payout.
              </p>
            </div>
            <label className="block">
              <span className="block text-xs font-medium text-gray-500">Commission increase</span>
              <select
                value={stressAffiliateIncrease}
                onChange={(event) => setStressAffiliateIncrease(Number(event.target.value))}
                className="mt-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-black"
              >
                <option value={1}>+1%</option>
                <option value={2}>+2%</option>
                <option value={3}>+3%</option>
                <option value={5}>+5%</option>
                <option value={10}>+10%</option>
              </select>
            </label>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="Current profit" value={rupiah.format(result.profit)} />
            <Metric label={`Profit with +${stressAffiliateIncrease}% affiliate`} value={rupiah.format(result.stressedProfit)} />
            <Metric label="Profit change" value={rupiah.format(result.stressedProfit - result.profit)} />
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold sm:text-2xl">Order economics breakdown</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Metric label="Seller discount" value={rupiah.format(result.sellerDiscount)} />
            <Metric label="TikTok Shop fee" value={rupiah.format(result.platformFee)} />
            <Metric label="Affiliate commission" value={rupiah.format(result.affiliateFee)} />
            <Metric label="Payout before operating costs" value={rupiah.format(result.payoutBeforeOperatingCosts)} />
            <Metric label="Total cost" value={rupiah.format(result.totalCost)} />
            <Metric label="Extra percentage buffer" value={`${result.extraPercentBuffer.toFixed(1)}%`} />
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold">Why this calculator is different</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-bold">No stale fee assumption</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">You enter the rate that applies to your own seller setup.</p>
            </div>
            <div>
              <h3 className="font-bold">Affiliate ceiling</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">See the approximate commission level where the current SKU reaches break-even.</p>
            </div>
            <div>
              <h3 className="font-bold">Decision before scale</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Stress-test commissions before increasing creator payouts or ad spend.</p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Related seller tools</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link href="/tools/tiktok-affiliate-calculator" className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">TikTok Affiliate Calculator</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Focus on creator commission and seller payout.</p>
            </Link>
            <Link href="/tools/marketplace-price-calculator" className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">Selling Price Calculator</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Reverse-calculate a price for a target margin or profit.</p>
            </Link>
            <Link href="/tools/marketplace-profit-analyzer" className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">Marketplace Profit Analyzer</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Model monthly profit, failed orders and advertising.</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            <details className="rounded-2xl border p-5">
              <summary className="cursor-pointer font-semibold">Does this use the official current TikTok Shop fee?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">No fixed fee table is assumed. Enter the current rate shown for your seller account or transaction scenario.</p>
            </details>
            <details className="rounded-2xl border p-5">
              <summary className="cursor-pointer font-semibold">Is the maximum affiliate rate a recommendation?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">No. It is only the break-even limit produced by the numbers you entered. Your actual commission decision should also consider conversion, return risk and creator quality.</p>
            </details>
            <details className="rounded-2xl border p-5">
              <summary className="cursor-pointer font-semibold">Why include ads per order?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">A product can look profitable before acquisition cost but become unprofitable after ads. Adding a per-order ad cost makes the unit economics visible.</p>
            </details>
          </div>
        </section>

        <p className="mt-10 text-xs leading-5 text-gray-500">
          Note: results are estimates based on user inputs and are not an official TikTok Shop fee statement. Verify current seller charges in Seller Center and transaction reports.
        </p>
      </div>
    </main>
  );
}

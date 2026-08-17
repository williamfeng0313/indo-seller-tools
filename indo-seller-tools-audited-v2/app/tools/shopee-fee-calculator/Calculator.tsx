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

function Metric({
  label,
  value,
  description,
  dark = false,
}: {
  label: string;
  value: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className={dark ? "rounded-xl bg-neutral-900 p-4" : "rounded-xl bg-gray-50 p-4"}>
      <p className={dark ? "text-xs text-gray-400" : "text-xs text-gray-500"}>{label}</p>
      <p className={dark ? "mt-1 break-words text-lg font-semibold text-white" : "mt-1 break-words text-lg font-semibold text-black"}>
        {value}
      </p>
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
  const [packagingCost, setPackagingCost] = useState(2500);
  const [shopeeFeePercent, setShopeeFeePercent] = useState(0);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [affiliatePercent, setAffiliatePercent] = useState(0);
  const [sellerDiscountPercent, setSellerDiscountPercent] = useState(0);
  const [adsPerOrder, setAdsPerOrder] = useState(0);
  const [shippingSubsidy, setShippingSubsidy] = useState(0);
  const [fixedPlatformFee, setFixedPlatformFee] = useState(0);
  const [otherCost, setOtherCost] = useState(0);
  const [stressFeeIncrease, setStressFeeIncrease] = useState(2);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const discountRate = clampPercent(sellerDiscountPercent) / 100;
    const shopeeRate = clampPercent(shopeeFeePercent) / 100;
    const affiliateRate = clampPercent(affiliatePercent) / 100;

    const sellerDiscount = price * discountRate;
    const netSales = Math.max(price - sellerDiscount, 0);
    const shopeeFee = netSales * shopeeRate;
    const affiliateFee = netSales * affiliateRate;
    const sellerPayout = netSales - shopeeFee - affiliateFee - fixedPlatformFee;

    const fixedCosts =
      productCost +
      packagingCost +
      adsPerOrder +
      shippingSubsidy +
      otherCost +
      fixedPlatformFee;

    const totalCost = fixedCosts + shopeeFee + affiliateFee;
    const profit = netSales - totalCost;
    const margin = netSales > 0 ? (profit / netSales) * 100 : 0;
    const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;

    const retainedRate = (1 - discountRate) * (1 - shopeeRate - affiliateRate);
    const breakEvenPrice = retainedRate > 0 ? fixedCosts / retainedRate : 0;
    const extraCostBuffer = Math.max(profit, 0);
    const maxExtraFeePercent = netSales > 0 && profit > 0 ? (profit / netSales) * 100 : 0;

    const stressRate = clampPercent(stressFeeIncrease) / 100;
    const stressedProfit =
      netSales - netSales * (shopeeRate + affiliateRate + stressRate) - fixedCosts;

    const totalDeductions = sellerDiscount + shopeeFee + affiliateFee + fixedPlatformFee;

    let status = "PROFITABLE";
    let statusText = "With the inputs above, this order still produces a positive profit.";
    if (profit < 0) {
      status = "LOSS";
      statusText = "The current selling price does not cover all costs you entered.";
    } else if (Math.abs(profit) < 1) {
      status = "BREAK-EVEN";
      statusText = "The order is effectively at break-even with the current inputs.";
    }

    return {
      sellerDiscount,
      netSales,
      shopeeFee,
      affiliateFee,
      sellerPayout,
      totalCost,
      totalDeductions,
      profit,
      margin,
      roi,
      breakEvenPrice,
      extraCostBuffer,
      maxExtraFeePercent,
      stressedProfit,
      status,
      statusText,
      retainedRate,
    };
  }, [
    adsPerOrder,
    affiliatePercent,
    fixedPlatformFee,
    otherCost,
    packagingCost,
    price,
    productCost,
    sellerDiscountPercent,
    shippingSubsidy,
    shopeeFeePercent,
    stressFeeIncrease,
  ]);

  const copySummary = async () => {
    const summary = [
      "Shopee Profit Check - Indo Seller Tools",
      `Selling price: ${rupiah.format(price)}`,
      `Sales after seller discount: ${rupiah.format(result.netSales)}`,
      `Estimated payout before operating costs: ${rupiah.format(result.sellerPayout)}`,
      `Net profit: ${rupiah.format(result.profit)}`,
      `Margin: ${result.margin.toFixed(1)}%`,
      `ROI: ${result.roi.toFixed(1)}%`,
      `Break-even price: ${result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Not available"}`,
      `Status: ${result.status}`,
      "Recalculate: https://www.indosellertools.com/tools/shopee-fee-calculator",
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
          <Link href="/tools" className="text-sm text-gray-500 hover:text-black">
            ← All tools
          </Link>
          <Link href="/id/tools/kalkulator-biaya-shopee" className="text-sm underline">
            Bahasa Indonesia →
          </Link>
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">Profit guard for each Shopee order</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Shopee Calculator: Fees, Profit, Break-Even & Cost Buffer
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Use the fee rate that actually applies to your shop, then see net profit, margin, ROI,
            break-even price and how much extra cost the order can absorb before it turns into a loss.
          </p>
        </header>

        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-700 sm:p-5">
          <strong>Why is there no automatic Shopee fee table?</strong> Fee structures can vary by category,
          program, promotion and seller setup. Enter the latest rate shown in Seller Centre or your transaction
          report so the calculation reflects your own shop instead of a potentially stale public table.
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Core order inputs</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Start simple. Add promotion and acquisition costs only when they apply.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <NumberInput label="Selling price" value={price} onChange={setPrice} />
              <NumberInput label="Product cost / HPP" value={productCost} onChange={setProductCost} />
              <NumberInput label="Packaging cost" value={packagingCost} onChange={setPackagingCost} />
              <NumberInput
                label="Total Shopee fee rate"
                value={shopeeFeePercent}
                onChange={setShopeeFeePercent}
                suffix="%"
                helper="Use the percentage that is relevant to your shop and order scenario."
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced((value) => !value)}
              className="mt-6 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold transition hover:border-black"
            >
              {showAdvanced ? "Hide extra costs ↑" : "Add affiliate, voucher, ads & other costs ↓"}
            </button>

            {showAdvanced ? (
              <div className="mt-6 border-t border-gray-200 pt-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput label="Affiliate commission" value={affiliatePercent} onChange={setAffiliatePercent} suffix="%" />
                  <NumberInput
                    label="Seller-funded discount / voucher"
                    value={sellerDiscountPercent}
                    onChange={setSellerDiscountPercent}
                    suffix="%"
                  />
                  <NumberInput label="Ads cost per order" value={adsPerOrder} onChange={setAdsPerOrder} />
                  <NumberInput label="Shipping subsidy per order" value={shippingSubsidy} onChange={setShippingSubsidy} />
                  <NumberInput
                    label="Fixed platform cost per order"
                    value={fixedPlatformFee}
                    onChange={setFixedPlatformFee}
                    helper="Optional fixed charge if one applies to your order scenario."
                  />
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
              <div className="rounded-full border border-neutral-700 px-3 py-1.5 text-xs font-bold tracking-wide">
                {result.status}
              </div>
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-400">{result.statusText}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Metric dark label="Profit margin" value={`${result.margin.toFixed(1)}%`} />
              <Metric dark label="ROI on total cost" value={`${result.roi.toFixed(1)}%`} />
              <Metric
                dark
                label="Break-even selling price"
                value={result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Not available"}
              />
              <Metric
                dark
                label="Extra cost buffer"
                value={rupiah.format(result.extraCostBuffer)}
                description="Approximate extra cost the order can absorb before profit reaches zero."
              />
              <Metric
                dark
                label="Extra fee buffer"
                value={`${result.maxExtraFeePercent.toFixed(1)}%`}
                description="Approximate extra percentage cost relative to sales after seller discount."
              />
            </div>

            <button
              type="button"
              onClick={copySummary}
              className="mt-6 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-100"
            >
              {copied ? "Summary copied ✓" : "Copy result summary"}
            </button>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gray-500">Stress test</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl">What if percentage costs increase?</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Test an extra percentage cost without changing the main scenario. This shows how fragile the order is to a new fee, promo or affiliate increase.
              </p>
            </div>

            <label className="block">
              <span className="block text-xs font-medium text-gray-500">Extra percentage cost</span>
              <select
                value={stressFeeIncrease}
                onChange={(event) => setStressFeeIncrease(Number(event.target.value))}
                className="mt-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-black"
              >
                <option value={1}>+1%</option>
                <option value={2}>+2%</option>
                <option value={3}>+3%</option>
                <option value={5}>+5%</option>
              </select>
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="Current profit" value={rupiah.format(result.profit)} />
            <Metric label={`Profit with +${stressFeeIncrease}% cost`} value={rupiah.format(result.stressedProfit)} />
            <Metric label="Profit change" value={rupiah.format(result.stressedProfit - result.profit)} />
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold sm:text-2xl">Where the money goes</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Revenue can look healthy while the order is not. Break down the deductions before you scale it.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Metric label="Seller discount" value={rupiah.format(result.sellerDiscount)} />
            <Metric label="Shopee fee" value={rupiah.format(result.shopeeFee)} />
            <Metric label="Affiliate commission" value={rupiah.format(result.affiliateFee)} />
            <Metric label="Platform & promo deductions" value={rupiah.format(result.totalDeductions)} />
            <Metric label="Payout before operating costs" value={rupiah.format(result.sellerPayout)} />
            <Metric label="Total cost" value={rupiah.format(result.totalCost)} />
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-gray-500">01</p>
              <h2 className="mt-2 text-lg font-bold">Use your real fee rate</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                This calculator does not force one public fee table onto every seller. Use the rate from your own shop and order scenario.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">02</p>
              <h2 className="mt-2 text-lg font-bold">Find the boundary</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Break-even price and cost buffer show how much room is left before a promotion, affiliate increase or ad cost turns the order negative.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">03</p>
              <h2 className="mt-2 text-lg font-bold">Stress-test before scaling</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Test extra percentage costs before joining a campaign or increasing acquisition spend.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">How to use this Shopee calculator</h2>
          <ol className="mt-5 space-y-3 text-sm leading-7 text-gray-700">
            <li><strong>1.</strong> Enter selling price, product cost, packaging and the Shopee fee rate that applies to your case.</li>
            <li><strong>2.</strong> Add affiliate, seller vouchers, ads, shipping subsidy and other costs when relevant.</li>
            <li><strong>3.</strong> Review net profit, margin, ROI, break-even price and remaining cost buffer.</li>
            <li><strong>4.</strong> Run the stress test before increasing discounts, commissions or ad spend.</li>
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Use the right tool for the decision</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link href="/tools/shopee-fee-calculator" className="rounded-2xl border border-black p-5">
              <p className="text-xs font-semibold text-gray-500">PER ORDER · SHOPEE</p>
              <h3 className="mt-2 text-lg font-bold">Shopee Profit Guard</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Check whether one order remains profitable after fees and promotion costs.</p>
            </Link>
            <Link href="/tools/marketplace-price-calculator" className="rounded-2xl border border-gray-200 p-5 transition hover:border-black">
              <p className="text-xs font-semibold text-gray-500">REVERSE PRICING</p>
              <h3 className="mt-2 text-lg font-bold">Selling Price Calculator</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Find the selling price needed for a target margin or target profit.</p>
            </Link>
            <Link href="/tools/marketplace-profit-analyzer" className="rounded-2xl border border-gray-200 p-5 transition hover:border-black">
              <p className="text-xs font-semibold text-gray-500">MONTHLY SCENARIO</p>
              <h3 className="mt-2 text-lg font-bold">Marketplace Profit Analyzer</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Model monthly orders, failed orders, ads, ROAS and total profit.</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">What does this Shopee calculator calculate?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                It estimates profit per order using the numbers you provide: selling price, cost of goods, Shopee fees and optional promotion or acquisition costs.
              </p>
            </details>
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">What Shopee fee rate should I enter?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Use the latest percentage that applies to your own category, seller program and order scenario. Check Seller Centre or your transaction report rather than relying on an old public table.
              </p>
            </details>
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">Why can a high-revenue order still lose money?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Revenue can be reduced by product cost, platform fees, seller-funded discounts, affiliate commission, ads, packaging, shipping subsidies and other per-order costs.
              </p>
            </details>
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">What is the difference between break-even price and target selling price?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Break-even is the approximate price where profit reaches zero. If you want a price that achieves a specific profit or margin target, use the Marketplace Selling Price Calculator.
              </p>
            </details>
          </div>
        </section>

        <p className="mt-10 text-xs leading-5 text-gray-500">
          Note: results are estimates based on user inputs and are not an official Shopee fee statement. Marketplace fee structures can change. Verify your latest rates in Seller Centre and transaction reports.
        </p>
      </div>
    </main>
  );
}

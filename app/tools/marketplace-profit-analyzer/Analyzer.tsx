"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function NumberInput({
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
    <label className="block min-w-0">
      <span
        className="block font-medium text-gray-700"
        style={{ marginBottom: "8px", fontSize: "14px" }}
      >
        {label}
      </span>
      <div className="relative">
        <input
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={value || ""}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className="w-full border border-gray-300 bg-white text-base outline-none transition focus:border-black focus:ring-1 focus:ring-black"
          style={{
            borderRadius: "12px",
            padding: suffix ? "11px 42px 11px 14px" : "11px 14px",
            minHeight: "46px",
          }}
        />
        {suffix ? (
          <span
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400"
            style={{ right: "14px", fontSize: "13px" }}
          >
            {suffix}
          </span>
        ) : null}
      </div>
    </label>
  );
}

function SelectInput({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span
        className="block font-medium text-gray-700"
        style={{ marginBottom: "8px", fontSize: "14px" }}
      >
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border border-gray-300 bg-white text-base outline-none transition focus:border-black focus:ring-1 focus:ring-black"
        style={{ borderRadius: "12px", padding: "11px 14px", minHeight: "46px" }}
      >
        {children}
      </select>
    </label>
  );
}

function LightMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50" style={{ borderRadius: "12px", padding: "14px 15px" }}>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 break-words text-base font-semibold text-black">{value}</p>
    </div>
  );
}

function DarkMetric({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ borderRadius: "12px", background: "#171717", padding: "14px 15px" }}>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-base font-semibold text-white">{value}</p>
    </div>
  );
}

export default function Analyzer() {
  const [platform, setPlatform] = useState("TikTok Shop");
  const [sellingPrice, setSellingPrice] = useState(100000);
  const [orders, setOrders] = useState(100);
  const [productCost, setProductCost] = useState(50000);
  const [shipping, setShipping] = useState(8000);
  const [packaging, setPackaging] = useState(2500);
  const [otherCost, setOtherCost] = useState(1500);
  const [platformFee, setPlatformFee] = useState(5);
  const [paymentFee, setPaymentFee] = useState(1);
  const [affiliateFee, setAffiliateFee] = useState(10);
  const [discount, setDiscount] = useState(0);
  const [adSpend, setAdSpend] = useState(500000);
  const [failedOrderRate, setFailedOrderRate] = useState(5);
  const [failedOrderLoss, setFailedOrderLoss] = useState(10000);
  const [targetMargin, setTargetMargin] = useState(20);

  const result = useMemo(() => {
    const safeFailedOrderRate = Math.min(Math.max(failedOrderRate, 0), 100);
    const safeDiscount = Math.min(Math.max(discount, 0), 100);
    const safeTargetMargin = Math.min(Math.max(targetMargin, 0), 99);
    const completedOrders = orders * (1 - safeFailedOrderRate / 100);
    const failedOrders = Math.max(orders - completedOrders, 0);
    const netPrice = sellingPrice * (1 - safeDiscount / 100);
    const revenue = netPrice * completedOrders;
    const feeRate =
      (Math.max(platformFee, 0) +
        Math.max(paymentFee, 0) +
        Math.max(affiliateFee, 0)) /
      100;
    const percentageFees = revenue * feeRate;
    const variableCostPerOrder = productCost + shipping + packaging + otherCost;
    const variableCosts = variableCostPerOrder * completedOrders;
    const failedOrderCosts = failedOrders * failedOrderLoss;
    const totalCost = percentageFees + variableCosts + failedOrderCosts + adSpend;
    const profit = revenue - totalCost;
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
    const profitPerOrder = completedOrders > 0 ? profit / completedOrders : 0;
    const adCostPerOrder = completedOrders > 0 ? adSpend / completedOrders : 0;
    const failedLossPerOrder = completedOrders > 0 ? failedOrderCosts / completedOrders : 0;
    const fixedCostPerOrder = variableCostPerOrder + adCostPerOrder + failedLossPerOrder;
    const retainedRate = (1 - safeDiscount / 100) * (1 - feeRate);
    const breakEvenPrice = retainedRate > 0 ? fixedCostPerOrder / retainedRate : 0;
    const targetDenominator =
      (1 - safeDiscount / 100) * (1 - feeRate - safeTargetMargin / 100);
    const targetPrice = targetDenominator > 0 ? fixedCostPerOrder / targetDenominator : 0;
    const maxAdSpend = revenue - percentageFees - variableCosts - failedOrderCosts;
    const roas = adSpend > 0 ? revenue / adSpend : 0;
    const breakEvenRoas = maxAdSpend > 0 ? revenue / maxAdSpend : 0;

    const warnings: string[] = [];
    if (completedOrders <= 0) warnings.push("There are no completed orders to analyze.");
    if (profit < 0) warnings.push("This scenario loses money after all entered costs.");
    if (profit >= 0 && margin < 10)
      warnings.push("Margin is below 10%, so small cost changes can erase profit.");
    if (safeFailedOrderRate >= 10)
      warnings.push("The failed-order rate materially reduces profit.");
    if (adSpend > Math.max(maxAdSpend, 0))
      warnings.push("Ad spend is above the calculated break-even budget.");

    return {
      completedOrders,
      revenue,
      percentageFees,
      failedOrderCosts,
      totalCost,
      profit,
      margin,
      profitPerOrder,
      breakEvenPrice,
      targetPrice,
      maxAdSpend,
      roas,
      breakEvenRoas,
      warnings,
    };
  }, [
    adSpend,
    affiliateFee,
    discount,
    failedOrderLoss,
    failedOrderRate,
    orders,
    otherCost,
    packaging,
    paymentFee,
    platformFee,
    productCost,
    sellingPrice,
    shipping,
    targetMargin,
  ]);

  const copySummary = async () => {
    const summary = [
      `${platform} profit scenario`,
      `Selling price: ${rupiah.format(sellingPrice)}`,
      `Completed orders: ${result.completedOrders.toFixed(0)}`,
      `Monthly revenue: ${rupiah.format(result.revenue)}`,
      `Total cost: ${rupiah.format(result.totalCost)}`,
      `Net profit: ${rupiah.format(result.profit)}`,
      `Profit margin: ${result.margin.toFixed(1)}%`,
      `Break-even price: ${rupiah.format(result.breakEvenPrice)}`,
      `Target price (${targetMargin}% margin): ${rupiah.format(result.targetPrice)}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Clipboard access can be blocked by the browser.
    }
  };

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/tools" className="text-sm text-gray-500 hover:text-black">
            ← All tools
          </Link>
          <Link href="/id/tools/analisis-profit-marketplace" className="text-sm underline">
            Bahasa Indonesia →
          </Link>
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">Full scenario analysis</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Marketplace Profit Analyzer
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Model monthly marketplace sales with your own fees, commission, ad spend,
            failed orders, and operating costs.
          </p>
        </header>

        <section
          className="mt-8 border border-gray-200 bg-gray-50"
          style={{ borderRadius: "18px", padding: "24px" }}
        >
          <h2 className="text-xl font-bold sm:text-2xl">Scenario inputs</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Replace the example values with current numbers from your seller dashboard.
          </p>

          <div className="mt-6">
            <SelectInput label="Platform label" value={platform} onChange={setPlatform}>
              <option>Shopee</option>
              <option>TikTok Shop</option>
              <option>Tokopedia</option>
              <option>Lazada</option>
              <option>Other marketplace</option>
            </SelectInput>
          </div>

          <div
            className="mt-6 grid grid-cols-1 md:grid-cols-2"
            style={{ gap: "18px 22px" }}
          >
            <NumberInput label="Listed selling price" value={sellingPrice} onChange={setSellingPrice} />
            <NumberInput label="Gross orders per month" value={orders} onChange={setOrders} />
            <NumberInput label="Product cost / completed order" value={productCost} onChange={setProductCost} />
            <NumberInput label="Shipping subsidy / order" value={shipping} onChange={setShipping} />
            <NumberInput label="Packaging / order" value={packaging} onChange={setPackaging} />
            <NumberInput label="Other cost / order" value={otherCost} onChange={setOtherCost} />
            <NumberInput label="Marketplace fee" value={platformFee} onChange={setPlatformFee} suffix="%" />
            <NumberInput label="Payment / transaction fee" value={paymentFee} onChange={setPaymentFee} suffix="%" />
            <NumberInput label="Affiliate commission" value={affiliateFee} onChange={setAffiliateFee} suffix="%" />
            <NumberInput label="Seller-funded discount" value={discount} onChange={setDiscount} suffix="%" />
            <NumberInput label="Monthly ad spend" value={adSpend} onChange={setAdSpend} />
            <NumberInput label="Failed-order rate" value={failedOrderRate} onChange={setFailedOrderRate} suffix="%" />
            <NumberInput label="Loss per failed order" value={failedOrderLoss} onChange={setFailedOrderLoss} />
            <NumberInput label="Target profit margin" value={targetMargin} onChange={setTargetMargin} suffix="%" />
          </div>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Analysis result</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Review profitability first, then use the break-even metrics for pricing and ads.
              </p>
            </div>
            <button
              type="button"
              onClick={copySummary}
              className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-gray-50"
            >
              Copy summary
            </button>
          </div>

          <div
            className="mt-6 bg-black text-white"
            style={{ borderRadius: "18px", padding: "22px" }}
          >
            <p className="text-sm text-gray-400">Estimated monthly net profit</p>
            <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">
              {rupiah.format(result.profit)}
            </p>
            <p className="mt-3 text-sm leading-6 text-gray-300">
              {result.completedOrders.toFixed(0)} completed orders at a {result.margin.toFixed(1)}% margin.
            </p>

            <div
              className="mt-5 grid grid-cols-1 sm:grid-cols-2"
              style={{ gap: "10px" }}
            >
              <DarkMetric label="Monthly revenue" value={rupiah.format(result.revenue)} />
              <DarkMetric label="Total cost" value={rupiah.format(result.totalCost)} />
              <DarkMetric label="Profit / order" value={rupiah.format(result.profitPerOrder)} />
              <DarkMetric label="Profit margin" value={`${result.margin.toFixed(1)}%`} />
            </div>
          </div>

          <div
            className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            style={{ gap: "12px" }}
          >
            <LightMetric label="Break-even selling price" value={rupiah.format(result.breakEvenPrice)} />
            <LightMetric label={`Price for ${targetMargin}% margin`} value={rupiah.format(result.targetPrice)} />
            <LightMetric label="Maximum break-even ad spend" value={rupiah.format(Math.max(result.maxAdSpend, 0))} />
            <LightMetric label="Actual / break-even ROAS" value={`${result.roas.toFixed(2)}x / ${result.breakEvenRoas.toFixed(2)}x`} />
            <LightMetric label="Percentage fees" value={rupiah.format(result.percentageFees)} />
            <LightMetric label="Failed-order loss" value={rupiah.format(result.failedOrderCosts)} />
          </div>

          {result.warnings.length > 0 ? (
            <div
              className="mt-5 border border-gray-200 bg-white"
              style={{ borderRadius: "14px", padding: "18px" }}
            >
              <h3 className="font-bold">Risk checks</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-700">
                {result.warnings.map((warning) => (
                  <li key={warning}>• {warning}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        <section className="mt-12 grid gap-6 border-t pt-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold">What this tool includes</h2>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              Completed orders, failed orders, percentage fees, operating costs,
              monthly ads, break-even price, target price, and ROAS.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold">Use your current marketplace rates</h2>
            <p className="mt-3 text-sm leading-7 text-gray-700">
              Marketplace fees can change by category, campaign, and seller program.
              The default values are examples only.
            </p>
            <Link href="/methodology" className="mt-3 inline-block text-sm font-medium underline">
              Read the calculation methodology →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function Field({ label, value, onChange, suffix, hint }: { label: string; value: number; onChange: (value: number) => void; suffix?: string; hint?: string }) {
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
      {hint ? <span className="mt-1 block text-xs leading-5 text-gray-500">{hint}</span> : null}
    </label>
  );
}

function Metric({ label, value, dark = false, note }: { label: string; value: string; dark?: boolean; note?: string }) {
  return (
    <div className={dark ? "rounded-xl border border-neutral-700 p-4" : "rounded-xl bg-gray-50 p-4"}>
      <p className={dark ? "text-xs text-gray-400" : "text-xs text-gray-500"}>{label}</p>
      <p className="mt-1 break-words text-xl font-bold">{value}</p>
      {note ? <p className={dark ? "mt-1 text-xs leading-5 text-gray-400" : "mt-1 text-xs leading-5 text-gray-500"}>{note}</p> : null}
    </div>
  );
}

export default function LiveProfitCalculator({
  platform,
  hubHref,
  relatedHref,
}: {
  platform: "Shopee Live" | "TikTok Live";
  hubHref: string;
  relatedHref: string;
}) {
  const [revenue, setRevenue] = useState(1000000);
  const [orders, setOrders] = useState(20);
  const [cogs, setCogs] = useState(450000);
  const [platformFeePercent, setPlatformFeePercent] = useState(0);
  const [affiliatePercent, setAffiliatePercent] = useState(0);
  const [adsCost, setAdsCost] = useState(0);
  const [hostCrewCost, setHostCrewCost] = useState(0);
  const [shippingSubsidy, setShippingSubsidy] = useState(0);
  const [otherCost, setOtherCost] = useState(0);

  const result = useMemo(() => {
    const platformRate = Math.min(Math.max(platformFeePercent, 0), 100) / 100;
    const affiliateRate = Math.min(Math.max(affiliatePercent, 0), 100) / 100;
    const percentageCost = revenue * (platformRate + affiliateRate);
    const fixedSessionCosts = adsCost + hostCrewCost + otherCost;
    const variableOrderCosts = cogs + shippingSubsidy;
    const totalCost = fixedSessionCosts + variableOrderCosts + percentageCost;
    const profit = revenue - totalCost;
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
    const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;
    const profitPerOrder = orders > 0 ? profit / orders : 0;
    const revenuePerOrder = orders > 0 ? revenue / orders : 0;
    const variableCostRate = revenue > 0 ? variableOrderCosts / revenue : 0;
    const contributionRate = 1 - platformRate - affiliateRate - variableCostRate;
    const breakEvenRevenue = contributionRate > 0 ? fixedSessionCosts / contributionRate : 0;
    const revenueGap = revenue - breakEvenRevenue;
    const extraCostBuffer = Math.max(profit, 0);
    return {
      percentageCost,
      totalCost,
      profit,
      margin,
      roi,
      profitPerOrder,
      revenuePerOrder,
      breakEvenRevenue,
      revenueGap,
      extraCostBuffer,
    };
  }, [affiliatePercent, adsCost, cogs, hostCrewCost, orders, otherCost, platformFeePercent, revenue, shippingSubsidy]);

  const isShopee = platform === "Shopee Live";

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">SESSION-LEVEL P&L</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{platform} Profit Calculator</h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Measure one livestream as a mini P&L: revenue, cost of goods, platform fees, affiliate commission,
            ads, host or crew cost, shipping subsidies and other session expenses.
          </p>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border p-5 sm:p-6">
            <h2 className="text-xl font-bold sm:text-2xl">Live session inputs</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">Use completed-order revenue after buyer-facing discounts so the session math stays consistent.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Completed-order revenue" value={revenue} onChange={setRevenue} />
              <Field label="Completed orders" value={orders} onChange={setOrders} />
              <Field label="Cost of goods sold" value={cogs} onChange={setCogs} />
              <Field label={`${isShopee ? "Shopee" : "TikTok Shop"} fee rate`} value={platformFeePercent} onChange={setPlatformFeePercent} suffix="%" hint="Use the rate that applies to your current seller setup." />
              <Field label="Affiliate commission" value={affiliatePercent} onChange={setAffiliatePercent} suffix="%" />
              <Field label="Live ads cost" value={adsCost} onChange={setAdsCost} />
              <Field label="Host / crew cost" value={hostCrewCost} onChange={setHostCrewCost} />
              <Field label="Shipping subsidy" value={shippingSubsidy} onChange={setShippingSubsidy} />
              <Field label="Other session cost" value={otherCost} onChange={setOtherCost} />
            </div>
          </div>

          <div className="rounded-2xl bg-black p-5 text-white sm:p-6">
            <p className="text-sm text-gray-400">Session net profit</p>
            <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">{rupiah.format(result.profit)}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Metric dark label="Profit margin" value={`${result.margin.toFixed(1)}%`} />
              <Metric dark label="ROI on session cost" value={`${result.roi.toFixed(1)}%`} />
              <Metric dark label="Profit per completed order" value={rupiah.format(result.profitPerOrder)} />
              <Metric dark label="Revenue per completed order" value={rupiah.format(result.revenuePerOrder)} />
              <Metric dark label="Break-even live revenue" value={rupiah.format(result.breakEvenRevenue)} note="Approximate revenue required to cover fixed live costs if the current product-cost and shipping mix stays similar." />
              <Metric dark label="Extra cost buffer" value={rupiah.format(result.extraCostBuffer)} />
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border p-5 sm:p-6">
          <h2 className="text-xl font-bold sm:text-2xl">Session diagnosis</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="Percentage fees & affiliate" value={rupiah.format(result.percentageCost)} />
            <Metric label="Total session cost" value={rupiah.format(result.totalCost)} />
            <Metric label="Revenue vs break-even" value={rupiah.format(result.revenueGap)} note={result.revenueGap >= 0 ? "Above break-even." : "Below break-even."} />
            <Metric label="Completed orders" value={orders.toLocaleString("en-US")} />
          </div>
        </section>

        <section className="mt-14 border-t pt-10">
          <h2 className="text-2xl font-bold">Why this is different from a normal marketplace calculator</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div><h3 className="font-bold">Session, not SKU</h3><p className="mt-2 text-sm leading-6 text-gray-600">Host and crew costs only make sense when you judge the whole livestream, not one product in isolation.</p></div>
            <div><h3 className="font-bold">Break-even live revenue</h3><p className="mt-2 text-sm leading-6 text-gray-600">See how much completed-order revenue the session needs before the live operation pays for itself.</p></div>
            <div><h3 className="font-bold">Profit per completed order</h3><p className="mt-2 text-sm leading-6 text-gray-600">High GMV can hide weak unit economics. This exposes the profit left by each completed order.</p></div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Related tools</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Link href={hubHref} className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">{isShopee ? "Shopee Order Profit Calculator" : "TikTok Shop Order Profit Calculator"}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Use this when you want to test one SKU or one order instead of a whole live session.</p>
            </Link>
            <Link href={relatedHref} className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">Affiliate Calculator</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Isolate creator commission and its impact on seller profit.</p>
            </Link>
          </div>
        </section>

        <p className="mt-10 text-xs leading-5 text-gray-500">
          Note: this is a scenario calculator based on your inputs. It does not provide an official or automatically updated marketplace fee schedule.
        </p>
      </div>
    </main>
  );
}

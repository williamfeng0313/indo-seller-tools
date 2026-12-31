"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

type Platform = {
  name: string;
  fee: number;
  affiliate: number;
};

const initialPlatforms: Platform[] = [
  { name: "Shopee", fee: 8, affiliate: 0 },
  { name: "TikTok Shop", fee: 5, affiliate: 10 },
  { name: "Tokopedia", fee: 6, affiliate: 0 },
  { name: "Lazada", fee: 7, affiliate: 0 },
];

function NumberInput({
  label,
  value,
  onChange,
  suffix,
  compact = false,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  compact?: boolean;
}) {
  return (
    <label className="block min-w-0">
      <span
        className="block font-medium text-gray-700"
        style={{ marginBottom: compact ? "6px" : "8px", fontSize: "14px" }}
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
            borderRadius: compact ? "10px" : "12px",
            padding: compact ? "9px 38px 9px 12px" : "11px 42px 11px 14px",
            minHeight: compact ? "42px" : "46px",
          }}
        />

        {suffix ? (
          <span
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400"
            style={{ right: "13px", fontSize: "13px" }}
          >
            {suffix}
          </span>
        ) : null}
      </div>
    </label>
  );
}

export default function Comparison() {
  const [price, setPrice] = useState(100000);
  const [productCost, setProductCost] = useState(50000);
  const [shipping, setShipping] = useState(8000);
  const [packaging, setPackaging] = useState(2500);
  const [adsPerOrder, setAdsPerOrder] = useState(5000);
  const [platforms, setPlatforms] = useState(initialPlatforms);

  const results = useMemo(() => {
    return platforms
      .map((platform) => {
        const feeAmount = price * ((platform.fee + platform.affiliate) / 100);
        const totalCost = productCost + shipping + packaging + adsPerOrder + feeAmount;
        const profit = price - totalCost;
        const margin = price > 0 ? (profit / price) * 100 : 0;

        return {
          ...platform,
          feeAmount,
          totalCost,
          profit,
          margin,
        };
      })
      .sort((a, b) => b.profit - a.profit);
  }, [adsPerOrder, packaging, platforms, price, productCost, shipping]);

  const updatePlatform = (
    name: string,
    key: "fee" | "affiliate",
    value: number,
  ) => {
    setPlatforms((current) =>
      current.map((platform) =>
        platform.name === name ? { ...platform, [key]: value } : platform,
      ),
    );
  };

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">
          ← All tools
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">Side-by-side scenario</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Compare marketplace fees and profit per order in Indonesia
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Compare estimated profit per order across Shopee, TikTok Shop,
            Tokopedia, and Lazada using the same product costs.
          </p>
        </header>

        <section
          className="mt-8 border border-gray-200 bg-gray-50"
          style={{ borderRadius: "18px", padding: "24px" }}
        >
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Common product assumptions</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Use the same price and operating costs so the comparison stays fair.
            </p>
          </div>

          <div
            className="mt-6 grid grid-cols-1 md:grid-cols-2"
            style={{ gap: "18px 22px" }}
          >
            <NumberInput label="Selling price" value={price} onChange={setPrice} />
            <NumberInput label="Product cost" value={productCost} onChange={setProductCost} />
            <NumberInput label="Shipping subsidy" value={shipping} onChange={setShipping} />
            <NumberInput label="Packaging" value={packaging} onChange={setPackaging} />
            <NumberInput label="Ads per order" value={adsPerOrder} onChange={setAdsPerOrder} />
          </div>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Platform comparison</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Replace the example fee rates with the current rates from your seller dashboard.
              </p>
            </div>
            <p className="text-xs text-gray-400">Best profit shown first</p>
          </div>

          <div
            className="mt-6 grid grid-cols-1 md:grid-cols-2"
            style={{ gap: "22px" }}
          >
            {results.map((platform, index) => (
              <article
                key={platform.name}
                className="bg-white shadow-sm"
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "16px",
                  padding: "20px",
                }}
              >
                <div className="flex items-start justify-between" style={{ gap: "16px" }}>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center" style={{ gap: "8px" }}>
                      <h3 className="text-lg font-bold leading-tight">{platform.name}</h3>
                      {index === 0 ? (
                        <span
                          className="bg-black font-semibold text-white"
                          style={{
                            borderRadius: "999px",
                            padding: "4px 9px",
                            fontSize: "11px",
                            lineHeight: 1.2,
                          }}
                        >
                          Best result
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-gray-500" style={{ marginTop: "6px" }}>
                      Margin {platform.margin.toFixed(1)}%
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-xs uppercase tracking-wide text-gray-400">Profit / order</p>
                    <p
                      className={`break-words font-bold ${
                        platform.profit < 0 ? "text-red-600" : "text-black"
                      }`}
                      style={{ marginTop: "4px", fontSize: "20px", lineHeight: 1.2 }}
                    >
                      {rupiah.format(platform.profit)}
                    </p>
                  </div>
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-2"
                  style={{ gap: "14px", marginTop: "18px" }}
                >
                  <NumberInput
                    compact
                    label="Platform fee"
                    value={platform.fee}
                    onChange={(value) => updatePlatform(platform.name, "fee", value)}
                    suffix="%"
                  />
                  <NumberInput
                    compact
                    label="Affiliate commission"
                    value={platform.affiliate}
                    onChange={(value) => updatePlatform(platform.name, "affiliate", value)}
                    suffix="%"
                  />
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-2"
                  style={{ gap: "10px", marginTop: "16px" }}
                >
                  <div
                    className="bg-gray-50"
                    style={{ borderRadius: "10px", padding: "11px 12px" }}
                  >
                    <p className="text-xs text-gray-500">Percentage fees / order</p>
                    <p className="font-semibold" style={{ marginTop: "4px", fontSize: "14px" }}>
                      {rupiah.format(platform.feeAmount)}
                    </p>
                  </div>

                  <div
                    className="bg-gray-50"
                    style={{ borderRadius: "10px", padding: "11px 12px" }}
                  >
                    <p className="text-xs text-gray-500">Total cost / order</p>
                    <p className="font-semibold" style={{ marginTop: "4px", fontSize: "14px" }}>
                      {rupiah.format(platform.totalCost)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="profit-example" className="mt-10 rounded-2xl border border-gray-200 p-5 sm:p-7">
          <h2 id="profit-example" className="text-xl font-bold">Does a lower platform fee always mean more profit?</h2>
          <p className="mt-3 text-sm leading-7 text-gray-700">
            No. Affiliate commissions can outweigh a lower fee. When comparing Shopee and TikTok Shop,
            use the same product and check the deductions on each settlement statement.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-700">
            In this fixed example, a Rp100,000 sale costs Rp50,000 for the product, Rp8,000 for the
            seller’s share of shipping, Rp2,500 for packaging and Rp5,000 for ads. That leaves Rp34,500 before fees.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-4">
              <h3 className="font-semibold">A · 8% platform fee, no affiliate</h3>
              <p>Rp34,500 − Rp8,000 = <strong>Rp26,500</strong></p>
              <p className="text-sm">26.5% margin</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <h3 className="font-semibold">B · 5% platform fee, 10% affiliate</h3>
              <p>Rp34,500 − Rp15,000 = <strong>Rp19,500</strong></p>
              <p className="text-sm">19.5% margin</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-gray-700">
            B leaves Rp7,000 less per order. Try reducing B’s affiliate rate to 3% in the calculator above
            to match A. These illustrative rates apply to the full selling price. Check your own fee bases,
            refunds and other deductions before setting prices.
          </p>
          <Link className="mt-3 inline-block text-sm font-semibold underline" lang="id" href="/id/tools/kalkulator-biaya-shopee">
            Hitung biaya Shopee dalam bahasa Indonesia →
          </Link>
        </section>

        <section
          className="mt-10 grid grid-cols-1 border-t border-gray-200 pt-8 md:grid-cols-2"
          style={{ gap: "20px 24px" }}
        >
          <div>
            <h2 className="text-xl font-bold">Use current marketplace rates</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              The default percentages are examples only. Marketplace fees can change by category,
              seller program, and campaign.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold">Need a full monthly model?</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Use the profit analyzer for monthly order volume, failed orders, ad spend,
              break-even price, target margin, and ROAS.
            </p>
            <Link
              href="/tools/marketplace-profit-analyzer"
              className="mt-4 inline-block text-sm font-semibold underline"
            >
              Open Marketplace Profit Analyzer →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

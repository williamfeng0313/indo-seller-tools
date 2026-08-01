"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

function NumberInput({ label, value, onChange, suffix }: { label: string; value: number; onChange: (value: number) => void; suffix?: string }) {
  return <label className="block min-w-0"><span className="block font-medium text-gray-700" style={{ marginBottom: "8px", fontSize: "14px" }}>{label}</span><div className="relative"><input type="number" min="0" step="any" inputMode="decimal" value={value || ""} onChange={(e) => onChange(Number(e.target.value) || 0)} className="w-full border border-gray-300 bg-white text-base outline-none transition focus:border-black focus:ring-1 focus:ring-black" style={{ borderRadius: "12px", padding: suffix ? "11px 42px 11px 14px" : "11px 14px", minHeight: "46px" }} />{suffix ? <span className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ right: "14px", fontSize: "13px" }}>{suffix}</span> : null}</div></label>;
}

function SelectInput({ label, value, onChange, children }: { label: string; value: number; onChange: (value: number) => void; children: React.ReactNode }) {
  return <label className="block min-w-0"><span className="block font-medium text-gray-700" style={{ marginBottom: "8px", fontSize: "14px" }}>{label}</span><select value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full border border-gray-300 bg-white text-base outline-none transition focus:border-black focus:ring-1 focus:ring-black" style={{ borderRadius: "12px", padding: "11px 14px", minHeight: "46px" }}>{children}</select></label>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="bg-gray-50" style={{ borderRadius: "12px", padding: "14px 15px" }}><p className="text-xs text-gray-500">{label}</p><p className="mt-1 break-words text-base font-semibold">{value}</p></div>; }
function roundUp(value: number, step: number) { return step > 0 ? Math.ceil(value / step) * step : value; }

export default function Calculator() {
  const [productCost, setProductCost] = useState(50000);
  const [shipping, setShipping] = useState(8000);
  const [packaging, setPackaging] = useState(2500);
  const [adsPerOrder, setAdsPerOrder] = useState(5000);
  const [otherCost, setOtherCost] = useState(1500);
  const [platformFee, setPlatformFee] = useState(5);
  const [affiliateFee, setAffiliateFee] = useState(10);
  const [discount, setDiscount] = useState(0);
  const [targetMode, setTargetMode] = useState<"margin" | "profit">("margin");
  const [targetMargin, setTargetMargin] = useState(20);
  const [targetProfit, setTargetProfit] = useState(20000);
  const [roundingStep, setRoundingStep] = useState(1000);

  const result = useMemo(() => {
    const safeDiscount = Math.min(Math.max(discount, 0), 100);
    const safeTargetMargin = Math.min(Math.max(targetMargin, 0), 99);
    const fixedCost = productCost + shipping + packaging + adsPerOrder + otherCost;
    const rate = (Math.max(platformFee, 0) + Math.max(affiliateFee, 0)) / 100;
    const discountFactor = 1 - safeDiscount / 100;
    const denominator = targetMode === "margin" ? discountFactor * (1 - rate - safeTargetMargin / 100) : discountFactor * (1 - rate);
    const rawPrice = denominator > 0 ? (targetMode === "margin" ? fixedCost / denominator : (fixedCost + targetProfit) / denominator) : 0;
    const recommendedPrice = roundUp(rawPrice, roundingStep);
    const netSellingPrice = recommendedPrice * discountFactor;
    const percentageFees = netSellingPrice * rate;
    const profit = netSellingPrice - percentageFees - fixedCost;
    const margin = netSellingPrice > 0 ? (profit / netSellingPrice) * 100 : 0;
    const burden = recommendedPrice - netSellingPrice + percentageFees;
    return { fixedCost, rawPrice, recommendedPrice, percentageFees, profit, margin, burden, feasible: denominator > 0 };
  }, [adsPerOrder, affiliateFee, discount, otherCost, packaging, platformFee, productCost, roundingStep, shipping, targetMargin, targetMode, targetProfit]);

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3"><Link href="/id/tools" className="text-sm text-gray-500 hover:text-black">← Semua tools</Link><Link href="/tools/marketplace-price-calculator" className="text-sm underline">English →</Link></div>
        <header className="mt-8 max-w-3xl"><p className="text-sm font-semibold text-gray-500">Kalkulator harga terbalik</p><h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Kalkulator Harga Jual Marketplace</h1><p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">Hitung harga jual minimal setelah modal, fee marketplace, komisi affiliate, diskon, dan target profit.</p></header>

        <section className="mt-8 border border-gray-200 bg-gray-50" style={{ borderRadius: "18px", padding: "24px" }}>
          <h2 className="text-xl font-bold sm:text-2xl">Masukkan struktur biaya</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">Gunakan biaya per order dan fee marketplace terbaru milik kamu.</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2" style={{ gap: "18px 22px" }}>
            <NumberInput label="Modal produk" value={productCost} onChange={setProductCost} />
            <NumberInput label="Subsidi ongkir" value={shipping} onChange={setShipping} />
            <NumberInput label="Biaya packing" value={packaging} onChange={setPackaging} />
            <NumberInput label="Biaya iklan / order" value={adsPerOrder} onChange={setAdsPerOrder} />
            <NumberInput label="Biaya lain / order" value={otherCost} onChange={setOtherCost} />
            <NumberInput label="Fee marketplace" value={platformFee} onChange={setPlatformFee} suffix="%" />
            <NumberInput label="Komisi affiliate" value={affiliateFee} onChange={setAffiliateFee} suffix="%" />
            <NumberInput label="Diskon ditanggung seller" value={discount} onChange={setDiscount} suffix="%" />
          </div>

          <div className="mt-7 bg-white" style={{ borderRadius: "14px", padding: "18px" }}>
            <p className="font-semibold">Pilih target</p>
            <div className="mt-4 grid grid-cols-2" style={{ gap: "10px" }}>
              <button type="button" onClick={() => setTargetMode("margin")} className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${targetMode === "margin" ? "bg-black text-white" : "bg-gray-100 text-black"}`}>Target margin</button>
              <button type="button" onClick={() => setTargetMode("profit")} className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${targetMode === "profit" ? "bg-black text-white" : "bg-gray-100 text-black"}`}>Target profit</button>
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2" style={{ gap: "18px 22px" }}>
              {targetMode === "margin" ? <NumberInput label="Target margin profit" value={targetMargin} onChange={setTargetMargin} suffix="%" /> : <NumberInput label="Target profit / order" value={targetProfit} onChange={setTargetProfit} />}
              <SelectInput label="Pembulatan harga ke atas" value={roundingStep} onChange={setRoundingStep}><option value={100}>Rp100</option><option value={500}>Rp500</option><option value={1000}>Rp1.000</option><option value={5000}>Rp5.000</option><option value={10000}>Rp10.000</option></SelectInput>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Rekomendasi harga jual</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">Harga dibulatkan ke atas supaya target profit tidak hilang karena pembulatan.</p>
          <div className="mt-6 bg-black text-white" style={{ borderRadius: "18px", padding: "22px" }}>
            <p className="text-sm text-gray-400">Harga jual minimal</p>
            <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">{result.feasible ? rupiah.format(result.recommendedPrice) : "Target tidak memungkinkan"}</p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2" style={{ gap: "10px" }}><div style={{ borderRadius: "12px", background: "#171717", padding: "14px 15px" }}><p className="text-xs text-gray-400">Estimasi profit</p><p className="mt-1 text-base font-semibold">{rupiah.format(result.profit)}</p></div><div style={{ borderRadius: "12px", background: "#171717", padding: "14px 15px" }}><p className="text-xs text-gray-400">Margin hasil</p><p className="mt-1 text-base font-semibold">{result.margin.toFixed(1)}%</p></div></div>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2" style={{ gap: "12px" }}><Metric label="Harga sebelum pembulatan" value={rupiah.format(result.rawPrice)} /><Metric label="Biaya tetap / order" value={rupiah.format(result.fixedCost)} /><Metric label="Fee persentase" value={rupiah.format(result.percentageFees)} /><Metric label="Beban fee + diskon" value={rupiah.format(result.burden)} /></div>
          {!result.feasible ? <div className="mt-5 border border-gray-200" style={{ borderRadius: "14px", padding: "18px" }}><p className="text-sm leading-6 text-gray-700">Total fee, diskon, dan target margin terlalu tinggi. Turunkan salah satu angka.</p></div> : null}
        </section>

        <section className="mt-12 grid gap-6 border-t pt-10 md:grid-cols-2"><div><h2 className="text-xl font-bold">Kenapa harga perlu dihitung terbalik?</h2><p className="mt-3 text-sm leading-7 text-gray-700">Fee persentase membuat markup sederhana sering tidak akurat. Kalkulator ini mencari harga yang tetap mencapai target setelah potongan.</p></div><div><h2 className="text-xl font-bold">Uji dengan skenario bulanan</h2><p className="mt-3 text-sm leading-7 text-gray-700">Setelah menemukan harga, cek lagi dengan jumlah order, order gagal, dan biaya iklan bulanan.</p><Link href="/id/tools/analisis-profit-marketplace" className="mt-3 inline-block text-sm font-medium underline">Buka Analisis Profit Marketplace →</Link></div></section>
      </div>
    </main>
  );
}

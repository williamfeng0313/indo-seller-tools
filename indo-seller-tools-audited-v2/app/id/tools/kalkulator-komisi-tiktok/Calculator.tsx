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
  const [productCost, setProductCost] = useState(45000);
  const [platformFeeRate, setPlatformFeeRate] = useState(0);
  const [affiliateRate, setAffiliateRate] = useState(0);
  const [otherCosts, setOtherCosts] = useState(8000);

  const result = useMemo(() => {
    const platformFee = price * (platformFeeRate / 100);
    const creatorPayout = price * (affiliateRate / 100);
    const baseCost = productCost + platformFee + otherCosts;
    const profit = price - baseCost - creatorPayout;
    const margin = price > 0 ? (profit / price) * 100 : 0;
    const maxAffiliateRate = price > 0 ? Math.max(0, ((price - baseCost) / price) * 100) : 0;
    const commissionBuffer = Math.max(0, maxAffiliateRate - affiliateRate);
    return { platformFee, creatorPayout, profit, margin, maxAffiliateRate, commissionBuffer };
  }, [affiliateRate, otherCosts, platformFeeRate, price, productCost]);

  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <section className="mx-auto max-w-6xl">
        <Link href="/id/tools" className="text-sm text-gray-500 hover:text-black">← Semua tools</Link>
        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Affiliate economics</p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">Kalkulator Komisi TikTok Affiliate</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Jangan hanya lihat berapa payout creator. Cek juga profit seller, margin, dan batas komisi affiliate sebelum produk mencapai titik impas.
          </p>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 md:p-8">
            <h2 className="text-2xl font-bold">Masukkan ekonomi produk</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Harga jual" value={price} onChange={setPrice} />
              <Field label="Modal produk" value={productCost} onChange={setProductCost} />
              <Field label="Fee TikTok Shop" value={platformFeeRate} onChange={setPlatformFeeRate} suffix="%" hint="Gunakan rate yang berlaku di Seller Center kamu." />
              <Field label="Komisi affiliate / creator" value={affiliateRate} onChange={setAffiliateRate} suffix="%" />
              <Field label="Biaya seller lain" value={otherCosts} onChange={setOtherCosts} hint="Packing, subsidi ongkir, voucher, handling, dll." />
            </div>
          </div>

          <div className="rounded-3xl bg-black p-6 text-white md:p-8">
            <p className="text-sm text-gray-400">Profit seller setelah affiliate</p>
            <p className="mt-2 text-4xl font-bold md:text-5xl">{rupiah.format(result.profit)}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><p className="text-sm text-gray-400">Payout creator</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.creatorPayout)}</p></div>
              <div><p className="text-sm text-gray-400">Fee platform</p><p className="mt-1 text-2xl font-semibold">{rupiah.format(result.platformFee)}</p></div>
              <div><p className="text-sm text-gray-400">Margin seller</p><p className="mt-1 text-2xl font-semibold">{result.margin.toFixed(1)}%</p></div>
              <div><p className="text-sm text-gray-400">Komisi maksimum sebelum impas</p><p className="mt-1 text-2xl font-semibold">{result.maxAffiliateRate.toFixed(1)}%</p></div>
              <div className="sm:col-span-2"><p className="text-sm text-gray-400">Buffer komisi tersisa</p><p className="mt-1 text-2xl font-semibold">{result.commissionBuffer.toFixed(1)} poin persentase</p></div>
            </div>
            <p className="mt-8 rounded-2xl border border-gray-800 p-4 text-sm leading-6 text-gray-300">
              Batas komisi adalah titik impas berdasarkan angka yang kamu masukkan, bukan rekomendasi komisi untuk creator.
            </p>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="text-3xl font-bold">Cara pakai angka ini</h2>
          <p className="mt-5 leading-8 text-gray-700">
            Uji beberapa tingkat komisi sebelum menjalankan campaign. Jika komisi naik tetapi biaya produk, fee platform, voucher, dan biaya operasional tetap sama, ruang profit seller akan menyempit. Tool ini menunjukkan batas matematis sebelum profit menjadi nol.
          </p>
          <div className="mt-8 flex flex-wrap gap-5 text-sm">
            <Link href="/id/tools/kalkulator-profit-tiktok-shop" className="font-medium underline">Hitung semua biaya TikTok →</Link>
            <Link href="/id/blog/biaya-tiktok-shop-seller" className="font-medium underline">Panduan biaya TikTok →</Link>
          </div>
        </section>
      </section>
    </main>
  );
}

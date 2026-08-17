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
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">{suffix}</span>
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

    let status = "UNTUNG";
    let statusText = "Dengan input saat ini, order masih menghasilkan profit positif.";
    if (profit < 0) {
      status = "BONCOS";
      statusText = "Harga saat ini belum menutup biaya dan komisi yang kamu masukkan.";
    } else if (Math.abs(profit) < 1) {
      status = "IMPAS";
      statusText = "Dengan input saat ini, order berada sangat dekat dengan titik impas.";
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
      "Cek Profit TikTok Shop - Indo Seller Tools",
      `Harga jual: ${rupiah.format(price)}`,
      `Penjualan setelah diskon seller: ${rupiah.format(result.netSales)}`,
      `Fee platform: ${rupiah.format(result.platformFee)}`,
      `Komisi affiliate: ${rupiah.format(result.affiliateFee)}`,
      `Profit bersih: ${rupiah.format(result.profit)}`,
      `Margin: ${result.margin.toFixed(1)}%`,
      `Harga impas: ${result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Tidak dapat dihitung"}`,
      `Batas affiliate sebelum impas: ${result.maxAffiliateBeforeBreakEven.toFixed(1)}%`,
      "Hitung ulang: https://www.indosellertools.com/id/tools/kalkulator-profit-tiktok-shop",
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
          <Link href="/id/tools" className="text-sm text-gray-500 hover:text-black">← Semua tools</Link>
          <Link href="/tools/tiktok-profit-calculator" className="text-sm underline">English →</Link>
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">Cek unit economics sebelum scale</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Kalkulator TikTok Shop: Fee, Affiliate, Profit & Harga Impas
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Hitung profit satu order setelah fee TikTok Shop, komisi affiliate, iklan, voucher, dan biaya seller.
            Lalu lihat harga impas serta batas komisi affiliate sebelum order menjadi boncos.
          </p>
        </header>

        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-700 sm:p-5">
          <strong>Pakai angka tokomu sendiri.</strong> Struktur biaya dan program dapat berubah serta berbeda menurut kategori atau setup seller.
          Gunakan fee terbaru dari Seller Center atau laporan transaksi, bukan menganggap satu tabel publik berlaku selamanya.
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <h2 className="text-xl font-bold sm:text-2xl">Angka utama per order</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">Mulai dari lima angka yang paling cepat mengubah keputusan.</p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <NumberInput label="Harga jual" value={price} onChange={setPrice} />
              <NumberInput label="Modal / HPP produk" value={productCost} onChange={setProductCost} />
              <NumberInput label="Fee TikTok Shop" value={platformFeePercent} onChange={setPlatformFeePercent} suffix="%" />
              <NumberInput label="Komisi affiliate" value={affiliatePercent} onChange={setAffiliatePercent} suffix="%" />
              <NumberInput label="Biaya iklan per order" value={adsPerOrder} onChange={setAdsPerOrder} helper="Gunakan rata-rata biaya iklan per order sesuai cara tracking tokomu." />
            </div>

            <button type="button" onClick={() => setShowAdvanced((value) => !value)} className="mt-6 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold transition hover:border-black">
              {showAdvanced ? "Sembunyikan biaya tambahan ↑" : "Tambahkan voucher, packing, ongkir & biaya lain ↓"}
            </button>

            {showAdvanced ? (
              <div className="mt-6 border-t border-gray-200 pt-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput label="Diskon / voucher ditanggung seller" value={sellerDiscountPercent} onChange={setSellerDiscountPercent} suffix="%" />
                  <NumberInput label="Biaya packing" value={packagingCost} onChange={setPackagingCost} />
                  <NumberInput label="Subsidi ongkir per order" value={shippingSubsidy} onChange={setShippingSubsidy} />
                  <NumberInput label="Biaya tetap platform per order" value={fixedPlatformFee} onChange={setFixedPlatformFee} />
                  <NumberInput label="Biaya lain per order" value={otherCost} onChange={setOtherCost} />
                </div>
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl bg-black p-5 text-white sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-400">Profit bersih per order</p>
                <p className="mt-2 break-words text-3xl font-bold sm:text-4xl">{rupiah.format(result.profit)}</p>
              </div>
              <div className="rounded-full border border-neutral-700 px-3 py-1.5 text-xs font-bold tracking-wide">{result.status}</div>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-400">{result.statusText}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Metric dark label="Margin profit" value={`${result.margin.toFixed(1)}%`} />
              <Metric dark label="ROI terhadap total biaya" value={`${result.roi.toFixed(1)}%`} />
              <Metric dark label="Harga impas" value={result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Tidak dapat dihitung"} />
              <Metric dark label="Buffer biaya ekstra" value={rupiah.format(result.extraCostBuffer)} description="Tambahan biaya yang masih bisa ditahan sebelum profit menjadi nol." />
              <Metric dark label="Batas affiliate sebelum impas" value={`${result.maxAffiliateBeforeBreakEven.toFixed(1)}%`} description="Batas dari skenario input, bukan rekomendasi komisi." />
            </div>

            <button type="button" onClick={copySummary} className="mt-6 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-100">
              {copied ? "Ringkasan disalin ✓" : "Salin ringkasan hasil"}
            </button>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gray-500">Stress test affiliate</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl">Kalau komisi affiliate naik, masih untung?</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">Uji kenaikan komisi sebelum menawarkan payout lebih tinggi ke creator.</p>
            </div>
            <label className="block">
              <span className="block text-xs font-medium text-gray-500">Kenaikan komisi</span>
              <select value={stressAffiliateIncrease} onChange={(event) => setStressAffiliateIncrease(Number(event.target.value))} className="mt-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-black">
                <option value={1}>+1%</option>
                <option value={2}>+2%</option>
                <option value={3}>+3%</option>
                <option value={5}>+5%</option>
                <option value={10}>+10%</option>
              </select>
            </label>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="Profit sekarang" value={rupiah.format(result.profit)} />
            <Metric label={`Profit jika affiliate +${stressAffiliateIncrease}%`} value={rupiah.format(result.stressedProfit)} />
            <Metric label="Perubahan profit" value={rupiah.format(result.stressedProfit - result.profit)} />
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold sm:text-2xl">Bedah economics per order</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Metric label="Diskon seller" value={rupiah.format(result.sellerDiscount)} />
            <Metric label="Fee TikTok Shop" value={rupiah.format(result.platformFee)} />
            <Metric label="Komisi affiliate" value={rupiah.format(result.affiliateFee)} />
            <Metric label="Dana sebelum biaya operasional" value={rupiah.format(result.payoutBeforeOperatingCosts)} />
            <Metric label="Total biaya" value={rupiah.format(result.totalCost)} />
            <Metric label="Buffer persentase" value={`${result.extraPercentBuffer.toFixed(1)}%`} />
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold">Kenapa kalkulator ini berbeda?</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div><h3 className="font-bold">Tidak menebak fee</h3><p className="mt-2 text-sm leading-6 text-gray-600">Kamu memasukkan rate yang benar-benar berlaku di tokomu.</p></div>
            <div><h3 className="font-bold">Ada batas affiliate</h3><p className="mt-2 text-sm leading-6 text-gray-600">Lihat level komisi perkiraan ketika SKU mencapai titik impas.</p></div>
            <div><h3 className="font-bold">Uji sebelum scale</h3><p className="mt-2 text-sm leading-6 text-gray-600">Stress-test komisi sebelum menaikkan payout creator atau budget iklan.</p></div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Tools terkait</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link href="/id/tools/kalkulator-komisi-tiktok" className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">Kalkulator Komisi TikTok</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Fokus pada payout affiliate dan pendapatan seller.</p>
            </Link>
            <Link href="/id/tools/kalkulator-harga-jual-marketplace" className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">Kalkulator Harga Jual</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Cari harga untuk target margin atau target profit.</p>
            </Link>
            <Link href="/id/tools/analisis-profit-marketplace" className="rounded-2xl border p-5 transition hover:border-black">
              <h3 className="font-bold">Analisis Profit Marketplace</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Uji skenario bulanan, order gagal, iklan dan profit total.</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold">Pertanyaan umum</h2>
          <div className="mt-5 space-y-3">
            <details className="rounded-2xl border p-5"><summary className="cursor-pointer font-semibold">Apakah tool ini memakai fee resmi TikTok Shop terbaru?</summary><p className="mt-3 text-sm leading-7 text-gray-700">Tool tidak mengunci satu tabel fee. Masukkan rate terbaru yang berlaku pada akun atau skenario transaksimu.</p></details>
            <details className="rounded-2xl border p-5"><summary className="cursor-pointer font-semibold">Apakah batas affiliate adalah rekomendasi komisi?</summary><p className="mt-3 text-sm leading-7 text-gray-700">Bukan. Itu hanya batas titik impas berdasarkan angka yang kamu masukkan. Keputusan komisi tetap perlu mempertimbangkan conversion, return, dan kualitas creator.</p></details>
            <details className="rounded-2xl border p-5"><summary className="cursor-pointer font-semibold">Kenapa biaya iklan dihitung per order?</summary><p className="mt-3 text-sm leading-7 text-gray-700">SKU bisa terlihat untung sebelum acquisition cost tetapi boncos setelah iklan. Memasukkan biaya iklan per order membuat unit economics lebih terlihat.</p></details>
          </div>
        </section>

        <p className="mt-10 text-xs leading-5 text-gray-500">Catatan: hasil adalah estimasi berdasarkan input pengguna dan bukan pernyataan fee resmi TikTok Shop. Cocokkan biaya terbaru dengan Seller Center dan laporan transaksi.</p>
      </div>
    </main>
  );
}

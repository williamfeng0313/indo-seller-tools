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
      {description ? (
        <p className={dark ? "mt-1 text-xs leading-5 text-gray-500" : "mt-1 text-xs leading-5 text-gray-500"}>
          {description}
        </p>
      ) : null}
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

    const operatingCost =
      productCost +
      packagingCost +
      adsPerOrder +
      shippingSubsidy +
      otherCost;

    const totalCost =
      productCost +
      packagingCost +
      adsPerOrder +
      shippingSubsidy +
      otherCost +
      shopeeFee +
      affiliateFee +
      fixedPlatformFee;

    const profit = netSales - totalCost;
    const margin = netSales > 0 ? (profit / netSales) * 100 : 0;

    const retainedRate =
      (1 - discountRate) * (1 - shopeeRate - affiliateRate);
    const fixedCostsForBreakEven =
      productCost +
      packagingCost +
      adsPerOrder +
      shippingSubsidy +
      otherCost +
      fixedPlatformFee;

    const breakEvenPrice =
      retainedRate > 0 ? fixedCostsForBreakEven / retainedRate : 0;

    const extraCostBuffer = Math.max(profit, 0);
    const maxExtraFeePercent =
      netSales > 0 && profit > 0 ? (profit / netSales) * 100 : 0;

    const stressRate = clampPercent(stressFeeIncrease) / 100;
    const stressedProfit =
      netSales -
      netSales * (shopeeRate + affiliateRate + stressRate) -
      fixedCostsForBreakEven;

    const totalDeductions =
      sellerDiscount + shopeeFee + affiliateFee + fixedPlatformFee;

    let status = "UNTUNG";
    let statusText = "Dengan input saat ini, order masih menghasilkan profit positif.";
    if (profit < 0) {
      status = "BONCOS";
      statusText = "Harga saat ini belum menutup seluruh biaya yang kamu masukkan.";
    } else if (Math.abs(profit) < 1) {
      status = "IMPAS";
      statusText = "Dengan input saat ini, order berada sangat dekat dengan titik impas.";
    }

    return {
      sellerDiscount,
      netSales,
      shopeeFee,
      affiliateFee,
      sellerPayout,
      operatingCost,
      totalCost,
      totalDeductions,
      profit,
      margin,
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
      "Cek Profit Shopee - Indo Seller Tools",
      `Harga jual: ${rupiah.format(price)}`,
      `Penjualan setelah diskon seller: ${rupiah.format(result.netSales)}`,
      `Estimasi dana diterima sebelum biaya operasional: ${rupiah.format(result.sellerPayout)}`,
      `Profit bersih: ${rupiah.format(result.profit)}`,
      `Margin: ${result.margin.toFixed(1)}%`,
      `Harga impas: ${result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Tidak dapat dihitung"}`,
      `Status: ${result.status}`,
      "Hitung ulang: https://www.indosellertools.com/id/tools/kalkulator-biaya-shopee",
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
          <Link href="/id/tools" className="text-sm text-gray-500 hover:text-black">
            ← Semua tools
          </Link>
          <Link href="/tools/shopee-fee-calculator" className="text-sm underline">
            English →
          </Link>
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold text-gray-500">Cek profit per order sebelum ikut promo</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Kalkulator Shopee: Cek Profit, Potongan & Harga Impas
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Masukkan biaya Shopee sesuai akunmu, lalu cek profit bersih, margin, harga impas,
            dan seberapa besar kenaikan biaya yang masih bisa ditahan sebelum boncos.
          </p>
        </header>

        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-700 sm:p-5">
          <strong>Kenapa fee tidak diisi otomatis?</strong> Biaya Shopee dapat berbeda menurut kategori,
          program, promo, dan kondisi akun. Gunakan angka terbaru dari Seller Centre agar simulasi lebih relevan
          dan tidak bergantung pada tabel fee yang bisa cepat usang.
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Masukkan angka utama</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Mulai dari empat angka ini. Buka biaya tambahan hanya jika memang kamu memakainya.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <NumberInput label="Harga jual produk" value={price} onChange={setPrice} />
              <NumberInput label="Modal / HPP produk" value={productCost} onChange={setProductCost} />
              <NumberInput label="Biaya packing" value={packagingCost} onChange={setPackagingCost} />
              <NumberInput
                label="Total fee Shopee"
                value={shopeeFeePercent}
                onChange={setShopeeFeePercent}
                suffix="%"
                helper="Isi persentase yang relevan dari Seller Centre / struktur biaya tokomu."
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced((value) => !value)}
              className="mt-6 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold transition hover:border-black"
            >
              {showAdvanced ? "Sembunyikan biaya tambahan ↑" : "Tambahkan affiliate, voucher, iklan & biaya lain ↓"}
            </button>

            {showAdvanced ? (
              <div className="mt-6 border-t border-gray-200 pt-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput
                    label="Komisi affiliate"
                    value={affiliatePercent}
                    onChange={setAffiliatePercent}
                    suffix="%"
                  />
                  <NumberInput
                    label="Diskon / voucher ditanggung seller"
                    value={sellerDiscountPercent}
                    onChange={setSellerDiscountPercent}
                    suffix="%"
                  />
                  <NumberInput label="Biaya iklan / order" value={adsPerOrder} onChange={setAdsPerOrder} />
                  <NumberInput
                    label="Subsidi ongkir / order"
                    value={shippingSubsidy}
                    onChange={setShippingSubsidy}
                  />
                  <NumberInput
                    label="Biaya tetap platform / order"
                    value={fixedPlatformFee}
                    onChange={setFixedPlatformFee}
                    helper="Opsional. Isi jika ada biaya tetap per pesanan yang berlaku untuk tokomu."
                  />
                  <NumberInput label="Biaya lain / order" value={otherCost} onChange={setOtherCost} />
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
              <div className="rounded-full border border-neutral-700 px-3 py-1.5 text-xs font-bold tracking-wide">
                {result.status}
              </div>
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-400">{result.statusText}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Metric dark label="Margin profit" value={`${result.margin.toFixed(1)}%`} />
              <Metric
                dark
                label="Harga impas"
                value={result.retainedRate > 0 ? rupiah.format(result.breakEvenPrice) : "Tidak dapat dihitung"}
              />
              <Metric
                dark
                label="Buffer biaya ekstra"
                value={rupiah.format(result.extraCostBuffer)}
                description="Tambahan biaya maksimum sebelum profit menjadi nol."
              />
              <Metric
                dark
                label="Buffer fee tambahan"
                value={`${result.maxExtraFeePercent.toFixed(1)}%`}
                description="Perkiraan ruang fee ekstra terhadap penjualan setelah diskon."
              />
            </div>

            <button
              type="button"
              onClick={copySummary}
              className="mt-6 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-100"
            >
              {copied ? "Ringkasan disalin ✓" : "Salin ringkasan hasil"}
            </button>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gray-500">Stress test</p>
              <h2 className="mt-1 text-xl font-bold sm:text-2xl">Kalau biaya naik, masih untung?</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Uji kenaikan biaya persentase tanpa mengubah data utama. Ini membantu melihat seberapa rapuh marginmu terhadap perubahan fee atau program promo.
              </p>
            </div>

            <label className="block">
              <span className="block text-xs font-medium text-gray-500">Simulasi kenaikan</span>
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
            <Metric label="Profit sekarang" value={rupiah.format(result.profit)} />
            <Metric label={`Profit jika biaya +${stressFeeIncrease}%`} value={rupiah.format(result.stressedProfit)} />
            <Metric
              label="Perubahan profit"
              value={rupiah.format(result.stressedProfit - result.profit)}
            />
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold sm:text-2xl">Bedah potongan per order</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Jangan hanya melihat omzet. Lihat ke mana uang dari satu order pergi.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Metric label="Diskon seller" value={rupiah.format(result.sellerDiscount)} />
            <Metric label="Fee Shopee" value={rupiah.format(result.shopeeFee)} />
            <Metric label="Komisi affiliate" value={rupiah.format(result.affiliateFee)} />
            <Metric label="Total potongan platform/promo" value={rupiah.format(result.totalDeductions)} />
            <Metric
              label="Dana diterima sebelum biaya operasional"
              value={rupiah.format(result.sellerPayout)}
            />
            <Metric label="Total semua biaya" value={rupiah.format(result.totalCost)} />
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-gray-500">01</p>
              <h2 className="mt-2 text-lg font-bold">Pakai fee milik tokomu</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Kalkulator tidak memaksa satu angka fee untuk semua seller. Masukkan biaya yang benar-benar relevan untuk kategori dan programmu.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">02</p>
              <h2 className="mt-2 text-lg font-bold">Cari batas, bukan cuma profit</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Harga impas dan buffer biaya menunjukkan kapan promo, affiliate, atau iklan mulai membuat order tidak sehat.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500">03</p>
              <h2 className="mt-2 text-lg font-bold">Stress-test sebelum promo</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Simulasikan kenaikan biaya 1–5 poin persentase untuk melihat apakah margin masih bertahan.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Cara menggunakan Kalkulator Shopee</h2>
          <ol className="mt-5 space-y-3 text-sm leading-7 text-gray-700">
            <li><strong>1.</strong> Masukkan harga jual, HPP, packing, dan total fee Shopee yang relevan.</li>
            <li><strong>2.</strong> Jika perlu, tambahkan affiliate, voucher seller, iklan, subsidi ongkir, dan biaya lain.</li>
            <li><strong>3.</strong> Lihat profit bersih, margin, harga impas, dan buffer biaya.</li>
            <li><strong>4.</strong> Jalankan stress test sebelum ikut promo atau menaikkan budget iklan.</li>
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Tool mana yang harus dipakai?</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Link href="/id/tools/kalkulator-biaya-shopee" className="rounded-2xl border border-black p-5">
              <p className="text-xs font-semibold text-gray-500">PER ORDER · SHOPEE</p>
              <h3 className="mt-2 text-lg font-bold">Kalkulator Shopee</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Cek cepat apakah satu order masih sehat setelah semua potongan.</p>
            </Link>
            <Link href="/id/tools/kalkulator-harga-jual-marketplace" className="rounded-2xl border border-gray-200 p-5 transition hover:border-black">
              <p className="text-xs font-semibold text-gray-500">REVERSE PRICING</p>
              <h3 className="mt-2 text-lg font-bold">Kalkulator Harga Jual</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Cari harga jual minimal untuk target margin atau target profit.</p>
            </Link>
            <Link href="/id/tools/analisis-profit-marketplace" className="rounded-2xl border border-gray-200 p-5 transition hover:border-black">
              <p className="text-xs font-semibold text-gray-500">SKENARIO BULANAN</p>
              <h3 className="mt-2 text-lg font-bold">Analisis Profit Marketplace</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Uji order bulanan, iklan, order gagal, ROAS, dan profit total.</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-bold">Pertanyaan umum</h2>
          <div className="mt-5 space-y-3">
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">Apa itu Kalkulator Shopee?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Kalkulator Shopee ini adalah simulasi profit per order untuk seller Indonesia. Tool menghitung potongan, biaya operasional, profit bersih, margin, dan harga impas berdasarkan angka yang kamu masukkan.
              </p>
            </details>
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">Berapa biaya admin Shopee?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Tidak ada satu persentase yang aman dipakai untuk semua seller karena struktur biaya dapat berbeda menurut kategori, program, promo, dan kebijakan yang berlaku. Gunakan angka terbaru dari Seller Centre atau laporan transaksi tokomu.
              </p>
            </details>
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">Kenapa profit Shopee bisa lebih kecil dari perkiraan?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Seller sering hanya menghitung HPP dan fee utama, tetapi melewatkan affiliate, voucher seller, iklan per order, packing, subsidi ongkir, atau biaya tetap per pesanan.
              </p>
            </details>
            <details className="rounded-2xl border border-gray-200 p-5">
              <summary className="cursor-pointer font-semibold">Apa beda harga impas dan target harga jual?</summary>
              <p className="mt-3 text-sm leading-7 text-gray-700">
                Harga impas adalah perkiraan harga minimum agar profit tidak negatif. Jika ingin menentukan harga berdasarkan target margin atau target profit tertentu, gunakan Kalkulator Harga Jual Marketplace.
              </p>
            </details>
          </div>
        </section>

        <p className="mt-10 text-xs leading-5 text-gray-500">
          Catatan: hasil adalah estimasi berdasarkan input pengguna dan bukan pernyataan fee resmi Shopee. Struktur biaya marketplace dapat berubah. Selalu cocokkan dengan Seller Centre dan laporan transaksi terbaru.
        </p>
      </div>
    </main>
  );
}

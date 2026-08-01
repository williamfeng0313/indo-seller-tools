"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function Field({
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
          className="w-full rounded-xl border px-4 py-3 pr-12"
        />
        {suffix ? <span className="absolute right-4 top-3 text-gray-400">{suffix}</span> : null}
      </div>
    </label>
  );
}

export default function QuickProfitCheckId() {
  const [price, setPrice] = useState(100000);
  const [cost, setCost] = useState(50000);
  const [marketplaceFee, setMarketplaceFee] = useState(5);
  const [affiliateFee, setAffiliateFee] = useState(10);
  const [otherCost, setOtherCost] = useState(15000);

  const result = useMemo(() => {
    const combinedRate = Math.max(marketplaceFee, 0) + Math.max(affiliateFee, 0);
    const percentageCost = price * (combinedRate / 100);
    const totalCost = cost + otherCost + percentageCost;
    const profit = price - totalCost;
    const margin = price > 0 ? (profit / price) * 100 : 0;
    return { totalCost, profit, margin };
  }, [affiliateFee, cost, marketplaceFee, otherCost, price]);

  return (
    <section className="mt-16 rounded-3xl border bg-gray-50 p-6 md:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
        Cek profit cepat
      </p>
      <h2 className="mt-3 text-3xl font-bold">Apakah satu order benar-benar untung?</h2>
      <p className="mt-4 max-w-3xl leading-7 text-gray-600">
        Masukkan angka milik kamu sendiri. Tarif marketplace tidak dibuat tetap karena dapat
        berbeda menurut kategori, program, dan campaign.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Harga jual" value={price} onChange={setPrice} />
          <Field label="Modal produk" value={cost} onChange={setCost} />
          <Field label="Fee marketplace" value={marketplaceFee} onChange={setMarketplaceFee} suffix="%" />
          <Field label="Komisi affiliate" value={affiliateFee} onChange={setAffiliateFee} suffix="%" />
          <div className="sm:col-span-2">
            <Field
              label="Ongkir, packing, iklan, dan biaya lain per order"
              value={otherCost}
              onChange={setOtherCost}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-black p-6 text-white">
          <p className="text-sm text-gray-400">Estimasi profit bersih per order</p>
          <p className="mt-2 text-4xl font-bold">{rupiah.format(result.profit)}</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-gray-800 p-4">
              <p className="text-sm text-gray-400">Margin</p>
              <p className="mt-2 text-2xl font-semibold">{result.margin.toFixed(1)}%</p>
            </div>
            <div className="rounded-xl border border-gray-800 p-4">
              <p className="text-sm text-gray-400">Total biaya</p>
              <p className="mt-2 text-xl font-semibold">{rupiah.format(result.totalCost)}</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6 text-gray-300">
            {result.profit < 0
              ? "Order ini rugi. Naikkan harga atau kurangi biaya sebelum menjalankan promosi."
              : result.margin < 10
                ? "Masih untung, tetapi marginnya tipis dan mudah habis oleh retur atau biaya tambahan."
                : "Skenario ini untung berdasarkan angka yang dimasukkan. Lanjutkan dengan analisis bulanan."}
          </p>
          <Link
            href="/id/tools/analisis-profit-marketplace"
            className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 font-medium text-black"
          >
            Analisis profit lengkap →
          </Link>
        </div>
      </div>
    </section>
  );
}

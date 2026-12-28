"use client";
import {floorPrice} from "../components/sellerMath";
import { useState } from "react";

export default function DiscountLimit({ id = false, guide=false }: { id?: boolean; guide?:boolean }) {
  const [inputs, setInputs] = useState(["100000","60000","10","12000"]);
  const [price,cost,fee,profit] = inputs.map(Number);
  const valid = inputs.every(v => v.trim() && Number.isFinite(+v) && +v >= 0 && +v <= 1e9 && /^\d+(\.\d{1,2})?$/.test(v)) &&
    [price,cost,profit].every(Number.isInteger) && price > 0 && fee < 100;
  const floor = valid ? floorPrice(cost,profit,fee) : 0;
  const rp = (n:number) => "Rp " + n.toLocaleString("id-ID");
  const fields = id ? ["Harga awal (Rp)","Total biaya per unit (Rp)","Biaya platform (%)","Target laba (Rp)"] :
    ["List price (Rp)","Total unit cost (Rp)","Platform fee (%)","Target profit (Rp)"];
  return <section id="discount-limit" className="mx-auto my-8 max-w-6xl rounded-3xl bg-emerald-950 p-6 text-white md:p-9">
    <h2 className="text-2xl font-bold">{id ? "Batas diskon untuk target laba" : "How much can I discount?"}</h2>
    <p className="mt-2 text-sm text-emerald-100">{id ? "Masukkan biaya produk, kemasan dan biaya tetap. Persentase biaya dihitung dari harga setelah diskon." : "Include product, packaging and fixed charges in unit cost. The fee applies to the discounted price."}</p>
    <div className="my-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{fields.map((name,i)=>
      <label key={name} className="text-sm">{name}
        <input type="number" min="0" step={i===2?"0.01":"1"} value={inputs[i]} onChange={e=>setInputs(inputs.map((v,j)=>i===j?e.target.value:v))}
          className="mt-2 block w-full rounded-xl bg-white px-3 py-3 text-base text-gray-950" />
      </label>)}</div>
    <div aria-live="polite" className="rounded-xl bg-emerald-100 p-4 text-emerald-950">
      {!valid ? (id ? "Gunakan harga positif, rupiah bulat, dan biaya 0–99,99%." : "Use a positive price, whole nonnegative rupiah and a fee of 0–99.99%.") :
        <><strong className="block text-xl">{floor>price ? (id?"Naikkan harga sebesar ":"Raise your price by ")+rp(floor-price) :
          (id?"Diskon maksimum ":"Maximum discount ")+rp(price-floor)+" · "+Math.floor((price-floor)*100/price)+(id?"% (persen bulat)":"% in whole percentages")}</strong>
          {id?"Harga jual minimum ":"Minimum sale price "}{rp(floor)}</>}
    </div>
    {!guide&&<a className="mt-4 inline-block underline" href={id?"/id/blog/batas-diskon-shopee":"/blog/shopee-discount-limit"}>{id?"Contoh diskon dan voucher Shopee":"Shopee discount and voucher examples"} →</a>}</section>;
}

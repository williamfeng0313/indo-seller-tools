"use client";
import {useState} from "react";
const fields=["Harga jual setelah diskon toko","HPP produk","Potongan platform dan komisi","Biaya lain per pesanan","Target laba per pesanan"];
const demo=["100000","55000","10000","5000","10000"];
const money=(v:number)=>"Rp"+new Intl.NumberFormat("id-ID").format(v);
const ratio=(price:number,limit:number)=>(Math.ceil(price*100/limit)/100).toFixed(2).replace(".",",")+"×";
export default function Roas(){
  const [inputs,setInputs]=useState(demo);
  const [price,cost,fee,other,target]=inputs.map(Number);
  const margin=price-cost-fee-other,limit=margin-target;
  const valid=price>0&&inputs.every(v=>/^\d{1,12}$/.test(v));
  return <section className="my-8 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 md:p-8">
    <h2 className="text-xl font-bold">Coba angka tokomu</h2>
    <p>Isi rupiah bulat tanpa titik. Gunakan 0 jika tidak ada biaya.</p>
    <div className="my-5 grid gap-4 sm:grid-cols-2">{fields.map((label,i)=>
      <label className="font-medium" key={label}>{label} (Rp)
        <input inputMode="numeric" maxLength={12} className="block mt-1 rounded-lg bg-white border border-slate-400 w-full p-3" value={inputs[i]} onChange={e=>setInputs(inputs.map((v,j)=>i===j?e.target.value:v))}/>
      </label>)}</div>
    <div role="status" className="bg-emerald-950 text-white rounded-xl p-5 leading-8 break-words">
      {!valid?"Masukkan harga positif dan semua biaya dalam rupiah bulat.":<>
        <p>Sisa sebelum iklan: {money(margin)}</p>
        {margin<=0?<p>Tanpa iklan pun {margin===0?"laba sudah nol":"produk sudah rugi"}. Cek harga jual dan biaya dulu.</p>:<>
          <p>ROAS impas: <strong>{ratio(price,margin)}</strong></p>
          {limit>0?<><p>Batas iklan per pesanan: <strong>{money(limit)}</strong></p>
          <p>ROAS minimum untuk target laba: <strong>{ratio(price,limit)}</strong></p></>:<p>{limit===0?"Target hanya tercapai tanpa biaya iklan.":"Target melebihi sisa sebelum iklan. Turunkan target atau ubah harga."}</p>}
        </>}
      </>}
    </div>
    <button type="button" className="mt-4 font-semibold underline" onClick={()=>setInputs(demo)}>Kembalikan contoh</button>
  </section>;
}

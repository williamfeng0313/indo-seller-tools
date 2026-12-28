"use client";
import Account,{advisorRequest,type Usage} from "./AdvisorAccount";
import {useState,useRef,useCallback} from "react";
import {advise} from "./sellerMath";

const initial=["5000000","100000","50000","5000","5000","10","5","25"];
const rp=(v:number)=>"Rp "+Math.round(v).toLocaleString("id-ID");
const platforms=["Shopee","TikTok Shop","Tokopedia","Lazada"];
const categories=["beauty","fashion","food","home","electronics","other"];
const input="mt-1 block w-full min-w-0 rounded-xl border border-slate-300 bg-white p-3 text-base font-medium text-slate-950 focus:outline-emerald-700";

export default function Advisor({id=false}:{id?:boolean}){
 const t=(a:string,b:string)=>id?b:a;
 const [values,setValues]=useState(initial),[platform,setPlatform]=useState(platforms[0]),[category,setCategory]=useState(categories[0]);
 const [tip,setTip]=useState(""),[loading,setLoading]=useState(false);
 const seq=useRef(0);
 const [usage,setUsage]=useState<Usage|null>(null);
 const identity=useRef(0);
 const refresh=useCallback(()=>{
   const version=++identity.current;
   seq.current++;setTip("");setLoading(false);setUsage(null);
   advisorRequest({action:"status"}).then(({data})=>{
     if(version===identity.current&&data.limit)setUsage(prev=>prev??data);
   }).catch(()=>{});
 },[]);
 const r=advise(values);
 const labels=id?["Modal tersedia","Harga jual","Harga pokok produk","Kemasan & biaya tetap","Iklan per pesanan","Biaya platform","Komisi afiliasi","Target margin laba"]:["Available capital","Sale price","Product cost","Packing & fixed costs","Ads per order","Platform fee","Affiliate commission","Target profit margin"];
 function clear(){seq.current++;setTip("");setLoading(false)}
 async function ask(){
   if(!r||loading)return;
   const n=++seq.current;
   setLoading(true);setTip("");
   try{
     const version=identity.current;
     const {data,status}=await advisorRequest({action:"advice",language:id?"id":"en",platform,category,state:r.state});
     if(version!==identity.current)return;
     if(data.limit)setUsage(prev=>({...prev,used:data.used,limit:data.limit}));
     if(status===429){
       if(n===seq.current)setTip(t("Daily limit reached. Guests can sign in or return at 07:00 WIB.","Kuota habis. Jika masih tamu, masuk atau kembali pukul 07.00 WIB."));
       return;
     }
     if(status!==200||!data.advice)throw Error();
     if(n===seq.current)setTip(data.advice);
   }catch{if(n===seq.current)setTip(t("AI is unavailable. Your calculations and local plan are still available.","AI belum tersedia. Hasil hitung dan rencana dasar tetap bisa digunakan."))}
   finally{if(n===seq.current)setLoading(false)}
 }
 const dash=t("Target out of reach","Target belum tercapai");
 const pct=(v:number)=>v.toLocaleString(id?"id-ID":"en-US",{maximumFractionDigits:2})+"%";
 return <main lang={id?"id":"en"} data-clarity-mask="true" className="min-h-screen bg-[#f2f6f3] text-[#113d32]">
 <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
 <nav className="flex flex-wrap justify-between gap-3 text-sm font-bold"><a href={id?"/id":"/"}>← Indo Seller Tools</a><a lang="zh-Hans" href="/zh">中文利润计算器</a><a href={id?"/tools/ai-seller-advisor":"/id/tools/ai-seller-advisor"}>{t("Bahasa Indonesia","English")} ↗</a></nav>
 <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-5xl">AI Seller Advisor</h1>
 <p className="mt-3 mb-7 max-w-2xl text-slate-600">{t("Can this order pay for a promotion? Enter your costs to see what you can spend and still hit your margin.","Masih ada ruang untuk promo? Masukkan biaya untuk melihat batas pengeluaran agar target margin tetap tercapai.")}</p>
 <Account id={id} usage={usage} refresh={refresh}/>
 <div className="grid items-start gap-5 lg:grid-cols-2">
 <section className="rounded-3xl border border-emerald-950/10 bg-white p-5 sm:p-7">
 <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-bold">{t("One order","Per pesanan")}</h2>
 <button className="cursor-pointer text-sm font-semibold underline" onClick={()=>{clear();setValues(initial);setPlatform(platforms[0]);setCategory(categories[0])}}>{t("Reset example","Atur ulang contoh")}</button></div>
 <p className="my-4 text-sm text-slate-600">{t("Sample rates only. Use your own settlement statement. Switching platforms does not change your fees.","Tarif hanya contoh. Gunakan rincian penghasilan toko Anda. Ganti platform tidak mengubah biaya.")}</p>
 <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 text-sm font-semibold">
 <label>Marketplace<select className={input} value={platform} onChange={e=>{clear();setPlatform(e.target.value)}}>{platforms.map(x=><option key={x}>{x}</option>)}</select></label>
 <label>{t("Category","Kategori")}<select className={input} value={category} onChange={e=>{clear();setCategory(e.target.value)}}>{categories.map((x,i)=><option value={x} key={x}>{(id?["Kecantikan","Fashion","Makanan","Rumah tangga","Elektronik","Lainnya"]:["Beauty","Fashion","Food","Home","Electronics","Other"])[i]}</option>)}</select></label>
 {labels.map((label,i)=><label key={label}>{label} ({i<5?"Rp":"%"})<input className={input} inputMode={i<5?"numeric":"decimal"} value={values[i]} onChange={e=>{clear();setValues(values.map((x,j)=>i===j?e.target.value.replace(",","."):x))}}/></label>)}
 </div>
 <p className="mt-5 text-sm text-slate-600">{t("Use whole rupiah without separators. Both rates apply to the sale price after seller discounts. Include any seller-paid shipping in fixed costs.","Masukkan rupiah bulat tanpa pemisah ribuan. Biaya dan komisi dihitung dari harga setelah diskon toko. Sertakan ongkir penjual dalam biaya tetap.")}</p>
 </section>
 {!r?<p role="alert" className="rounded-2xl bg-amber-50 p-6 text-amber-950">{t("Check all fields. Use positive sale price and product cost. Fees, commission and target margin must total less than 100%.","Periksa semua kolom. Harga jual dan harga pokok harus positif. Total biaya persentase, komisi dan target margin harus di bawah 100%.")}</p>:
 <div className="grid gap-4">
 <section className="rounded-3xl bg-[#073f33] p-5 text-white sm:p-7">
 <p className="font-medium text-emerald-100">{t("Minimum price for your target margin","Harga minimum untuk target margin")}</p>
 <strong className="mt-2 block break-words text-3xl font-bold tracking-tight sm:text-4xl">{rp(r.minimum)}</strong>
 <p className="mt-2 text-sm text-emerald-100">{r.discount>=0?t("Maximum seller discount: ","Diskon toko maksimal: ")+rp(r.discount):t("Raise the selling price by ","Naikkan harga jual sebesar ")+rp(-r.discount)}</p>
 <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
 {[[t("Profit per sale","Laba per penjualan"),rp(r.profit)],[t("Current margin","Margin saat ini"),pct(r.margin)],[t("Max ads per order","Batas iklan per pesanan"),r.adCap<0?dash:rp(r.adCap)],[t("Max affiliate rate","Batas komisi afiliasi"),r.commissionCap<0?dash:pct(r.commissionCap)]].map(([k,v])=><div key={k}><dt className="text-sm text-emerald-100">{k}</dt><dd className="break-words text-lg font-bold">{v}</dd></div>)}</dl>
 <p className="mt-5 text-sm text-emerald-100">{t("Each limit holds the other costs fixed. Don’t combine the maximums. A negative allowance means cutting that expense alone cannot reach the target.","Setiap batas menganggap biaya lain tetap. Jangan gunakan semua batas sekaligus. Jika target belum tercapai, memangkas satu biaya saja tidak cukup.")}</p>
 </section>
 <section className="rounded-3xl border border-emerald-950/10 bg-white p-5 sm:p-7">
 <h2 className="text-xl font-bold">{t("Next move","Langkah berikutnya")}</h2>
 <p className="mt-3">{r.state==="lowCapital"?t("Your budget cannot fund one order. Check upfront costs before listing.","Modal belum cukup untuk satu pesanan. Periksa biaya awal sebelum menjual."):r.discount<0?t("Hold promotions. Recheck packaging costs and commission before increasing the price.","Tunda promo. Cek biaya kemasan dan komisi sebelum menaikkan harga."):r.discount===0?t("You are at the price floor. Try improving your listing without a discount.","Harga sudah di batas minimum. Perbaiki halaman produk tanpa diskon."):t("Test a small voucher on a few orders. Compare actual payouts against your target before expanding.","Uji voucher kecil pada beberapa pesanan. Bandingkan penghasilan aktual dengan target sebelum memperluas promo.")}</p>
 <p className="mt-2 text-sm text-slate-600">{t("Upfront budget covers up to ","Modal awal cukup untuk maksimal ")}{r.units.toLocaleString("id-ID")}{t(" orders before payouts, including ads. This is not a sales forecast."," pesanan sebelum pencairan, termasuk iklan. Ini bukan prediksi penjualan.")}</p>
 <button onClick={ask} disabled={loading} className="mt-5 w-full cursor-pointer rounded-xl bg-emerald-700 px-3 py-3 font-semibold text-white disabled:opacity-60">{loading?t("Preparing…","Menyiapkan…"):t("Get AI advice for ","Minta saran AI untuk ")+platform}</button>
 <p className="mt-3 text-xs leading-5 text-slate-600">{t("Only language, platform, category and scenario go to Cloudflare AI. Your figures stay here. Tips may be reused. Verify before acting.","Hanya bahasa, platform, kategori dan situasi dikirim ke Cloudflare AI. Angka tetap di perangkat Anda. Saran bisa digunakan kembali. Periksa sebelum bertindak.")} <a className="underline" href="/privacy-policy">{t("Privacy","Privasi")}</a></p>
 <div role="status">{tip&&<p className="mt-4 rounded-xl bg-emerald-50 p-4">{tip}</p>}</div>
 </section></div>}
 </div></div></main>
}

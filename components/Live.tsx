"use client";
import Link from "next/link";
import {useState} from "react";
import {live} from "./business";
const labels=["Selling price per order","Product cost per order","Seller shipping per order","Packaging per order","Platform fee (%)","Host fee per stream","Ads per stream","Paid orders"];
const rp=(n:number)=>"Rp "+Math.round(n).toLocaleString("id-ID");
export default function Live({platform}:{platform:string}){
 const [values,set]=useState(["100000","55000","5000","2000","8","300000","150000","20"]);
 const r=live(values);
 return <main className="min-h-screen bg-[#f2f6f3] px-4 py-8 text-[#113d32]" data-clarity-mask="true"><div className="mx-auto max-w-5xl">
 <Link href="/" className="font-bold">← Indo Seller Tools</Link>
 <h1 className="mt-8 text-4xl font-bold">{platform} Live Profit Calculator</h1>
 <p className="my-5">Enter rupiah without separators. Replace the example fee with your own {platform} settlement rate. Include seller-funded discounts in your selling price.</p>
 <div className="grid items-start gap-5 md:grid-cols-2">
 <section className="grid gap-4 rounded-3xl bg-white p-6 sm:grid-cols-2">
 {labels.map((label,i)=><label key={label} className="text-sm font-semibold">{label}<input className="mt-2 block w-full rounded-lg border border-slate-300 p-3 text-base" inputMode="decimal" value={values[i]} onChange={e=>set(values.map((x,j)=>j===i?e.target.value.replace(",","."):x))}/></label>)}
 </section>
 <section aria-live="polite" className="rounded-3xl bg-emerald-950 p-6 text-white">
 {r?<><p>Net profit per stream</p><strong className="my-4 block break-words text-3xl">{rp(r.profit)}</strong>
 <dl>{[["Revenue",rp(r.revenue)],["Profit margin",r.margin.toFixed(1)+"%"],["ROI on costs",r.roi===null?"—":r.roi.toFixed(1)+"%"],["Break-even orders",r.breakEven??"Unreachable"],["Host cost per order",rp(r.hostPerOrder)]].map(([k,v])=><div key={k} className="flex flex-wrap justify-between gap-2 border-t border-white/20 py-3"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl></>:<p>Use nonnegative amounts, a positive price, fees from 0 to 100% and 1–100,000 whole orders.</p>}
 </section></div>
 <h2 className="mt-8 text-xl font-bold">How many orders cover the live session?</h2>
 <p className="my-3">Divide total host and advertising costs by what remains from one sale after product, shipping, packaging and platform fees. Round up to a whole order. A negative contribution means more orders increase the loss. Margin divides profit by revenue. ROI divides profit by all included costs.</p>
 <a className="underline" href={platform==="Shopee"?"/tools/tiktok-live-profit-calculator":"/tools/shopee-live-profit-calculator"}>Try {platform==="Shopee"?"TikTok":"Shopee"} Live →</a>
 </div></main>
}

"use client";
import {useState} from "react";
import {analyse,csvCell} from "./business";
const example="SKU,Price,Cost,Extra,Fee,Ads\nBAG-01,100000,60000,5000,10,7000\nBAG-02,85000,70000,6000,12,3000";
export default function BatchProfit({id}:{id:boolean}){
 const [raw,set]=useState(""),[losses,filter]=useState(false);
 const t=(a:string,b:string)=>id?b:a;
 const rows=analyse(raw);
 const invalid=rows?.filter(r=>r.error).map(r=>r.error);
 const good=(rows??[]).flatMap(row=>row.sku?[row]:[]);
 const loss=good.filter(r=>r.profit!<0);
 const visible=losses?loss:good;
 const heads=["SKU",t("Profit (Rp)","Laba (Rp)"),"Margin (%)",t("Max ads (Rp)","Batas iklan (Rp)")];
 function download(){
   const data=[heads.join(","),...visible.map(r=>[csvCell(r.sku!),r.profit,r.margin,r.cap].join(","))].join("\r\n");
   const url=URL.createObjectURL(new Blob(["\uFEFF"+data],{type:"text/csv;charset=utf-8"}));
   const a=document.createElement("a");a.href=url;a.download="indo-profit.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <section className="mt-5 rounded-xl bg-white p-4 text-emerald-950">
 <h3 className="text-lg font-bold">{t("Pro · Compare up to 100 SKUs","Pro · Bandingkan hingga 100 SKU")}</h3>
 <p className="my-2">{t("Paste six columns from Excel or CSV. One row per item, amounts in rupiah without thousands separators. Use a dot for decimals. Data stays in this tab.","Tempel enam kolom dari Excel atau CSV. Satu baris per produk, rupiah tanpa pemisah ribuan. Gunakan titik untuk desimal. Data tetap di tab ini.")}</p>
 <label className="font-semibold">{t("SKU, price, cost, other costs, fee (%), ads per order","SKU, harga, modal, biaya lain, biaya (%), iklan per pesanan")}
 <textarea rows={5} maxLength={24000} className="my-3 block w-full rounded-lg border p-3 font-mono" placeholder={example} value={raw} onChange={e=>set(e.target.value)}/></label>
 <button className="underline" onClick={()=>set(raw?"":example)}>{raw?t("Clear","Hapus"):t("Try sample","Coba contoh")}</button>
 {raw&&(!rows||invalid?.length?<p role="alert">{!rows?t("Enter 1–100 rows.","Masukkan 1–100 baris.") : t("Check data rows: ","Periksa baris data: ")+invalid?.join(", ")}</p>:<>
 <div className="my-3 flex flex-wrap justify-between gap-3"><label><input type="checkbox" checked={losses} onChange={e=>filter(e.target.checked)}/> {t("Losses only","Hanya rugi")} ({loss.length}/{good.length})</label>
 <button disabled={!visible.length} className="font-bold underline disabled:opacity-40" onClick={download}>{t("Export visible rows","Ekspor baris terlihat")} · CSV</button></div>
 <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr>{heads.map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead><tbody>{visible.map((r,i)=><tr key={i} className={r.profit!<0?"bg-rose-50 text-rose-900":"border-t"}>{[r.sku,r.profit,r.margin,r.cap].map((v,j)=><td key={j} className="p-2">{v}</td>)}</tr>)}</tbody></table></div>
 <p className="mt-3">{t("Max ads is the break-even ad budget per order. Zero means there is no room for ads. A negative profit may persist even with no ads.","Batas iklan adalah anggaran per pesanan saat impas. Nol berarti tidak ada ruang untuk iklan. Produk bisa tetap rugi tanpa iklan.")}</p></>)}
 </section>
}

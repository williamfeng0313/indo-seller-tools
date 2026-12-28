"use client";
import Link from "next/link";
import {useState,type ReactNode} from "react";

const field="mt-1 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-950";
const grid="grid gap-4 sm:grid-cols-2";
function Sheet({id,title,sub,children}:{id:boolean,title:string,sub:string,children:ReactNode}){
 return <main lang={id?"id":"en"} data-clarity-mask="true" className="min-h-screen bg-[#f2f6f3] px-4 py-8 text-[#113d32]"><div className="mx-auto max-w-3xl">
 <Link href={id?"/id":"/"} className="font-bold">← Indo Seller Tools</Link>
 <h1 className="mt-10 text-4xl font-bold tracking-tight">{title}</h1>
 <p className="my-5 text-slate-600">{sub}</p>
 <div className="grid gap-5 rounded-3xl border border-emerald-950/10 bg-white p-5 text-sm font-semibold sm:p-8">{children}</div>
 </div></main>
}
function Copy({value,id}:{value:string,id:boolean}){
 const [result,setResult]=useState("");
 return <button type="button" className="rounded-lg bg-emerald-700 px-4 py-2 text-white disabled:opacity-50" disabled={!value} onClick={async()=>{
 try{await navigator.clipboard.writeText(value);setResult(id?"Tersalin":"Copied")}
 catch{setResult(id?"Pilih dan salin teks":"Select text to copy")}
 setTimeout(()=>setResult(""),2000);
 }}>{result||(id?"Salin":"Copy")}</button>
}
const cases=[
 ["COD refusal","COD ditolak","Maaf atas kendalanya. Apakah paket ditolak karena kendala pembayaran atau kondisi paket? Silakan cek status COD di aplikasi sebelum memesan kembali.","Sorry about the trouble. Was delivery declined because of payment or the parcel condition? Please check the COD status in the app before reordering."],
 ["Shipping delay","Pengiriman terlambat","Mohon maaf paket belum tiba. Bisa informasikan status pelacakan terakhir di aplikasi? Kami akan bantu cek langkah berikutnya.","Sorry your parcel has not arrived. What is the latest tracking status in the app? We can help check the next step."],
 ["Negative review","Ulasan negatif","Terima kasih atas masukannya. Maaf produk belum sesuai harapan. Boleh ceritakan kendalanya lewat chat pribadi agar kami bisa membantu?","Thank you for the feedback. Sorry the item fell short. Could you describe the issue in a private chat so we can help?"],
 ["Return or refund","Retur atau pengembalian dana","Mohon maaf atas kendalanya. Silakan cek opsi pengembalian pada detail pesanan di aplikasi dan siapkan foto kondisi barang jika diminta.","Sorry about the issue. Please check the return options in your order details and keep a photo of the item in case it is requested."],
 ["Price negotiation","Tawar harga","Terima kasih sudah tertarik. Berapa jumlah yang ingin dipesan? Kami bisa cek pilihan harga untuk jumlah tersebut.","Thanks for your interest. How many would you like to order? We can check the price for that quantity."]
];
export function Replies({id=false}:{id?:boolean}){
 const [choice,setChoice]=useState(1),[indo,setIndo]=useState(true),[name,setName]=useState(""),[edit,setEdit]=useState<string|null>(null);
 const greeting=indo?"Halo":"Hi";
 const text=edit??(greeting+(name.trim()?" "+name.trim():"")+"! "+cases[choice][indo?2:3]);
 return <Sheet id={id} title={id?"Templat balasan WhatsApp":"WhatsApp reply templates"} sub={id?"Pilih situasi, sesuaikan pesan, lalu salin. Jangan masukkan data pribadi pelanggan.":"Choose a situation, edit the reply and copy it. Keep customer details private. These templates work locally."}>
 <a className="underline" href={id?"/tools/whatsapp-reply-generator":"/id/tools/balasan-whatsapp"}>{id?"English":"Bahasa Indonesia"}</a>
 <div className={grid}><label>{id?"Situasi":"Situation"}<select className={field} value={choice} onChange={e=>{setChoice(+e.target.value);setEdit(null)}}>{cases.map((v,i)=><option key={i} value={i}>{v[id?1:0]}</option>)}</select></label>
 <label>{id?"Bahasa balasan":"Reply language"}<select className={field} value={indo?"id":"en"} onChange={e=>{setIndo(e.target.value==="id");setEdit(null)}}><option value="id">Bahasa Indonesia</option><option value="en">English</option></select></label></div>
 <label>{id?"Sapaan (opsional)":"Salutation (optional)"}<input className={field} placeholder="Kak" maxLength={30} value={name} onChange={e=>{setName(e.target.value);setEdit(null)}}/></label>
 <label>{id?"Edit balasan":"Edit reply"}<textarea lang={indo?"id":"en"} className={field} rows={5} value={text} onChange={e=>setEdit(e.target.value)}/></label>
 <div className="flex justify-between gap-3"><button onClick={()=>setEdit(null)}>{id?"Pulihkan templat":"Reset template"}</button><Copy value={text} id={id}/></div>
 <p className="font-normal">{id?"Mengubah pilihan akan mengganti draf. Pesan tidak dikirim otomatis.":"Changing a field replaces your draft. Nothing is sent automatically."}</p>
 </Sheet>
}
export function Titles({id=false}:{id?:boolean}){
 const [parts,set]=useState(["","","","",""]),[shop,setShop]=useState("Shopee");
 const [product,brand,model,attr,keyword]=parts.map(x=>x.trim().replace(/\s+/g," "));
 const words=new Set<string>(),duplicates=new Set<string>();
 const order=shop==="Shopee"?[brand,product,model,attr]:[product,attr,brand,model];
 const title=product?order.join(" ").split(/\s+/).filter(x=>{
   if(!x)return false;
   const k=x.toLowerCase();
   if(words.has(k)&&/^[a-z]{3,}$/i.test(x)){duplicates.add(x);return false}
   words.add(k);return true;
 }).join(" "):"";
 const missing=keyword.toLowerCase().split(/\s+/).filter(x=>x&&!words.has(x));
 const labels=id?["Jenis produk","Merek","Model","Bahan, warna atau ukuran","Kata kunci yang ingin dicek"]:["Product type","Brand","Model","Material, colour or size","Keywords to check"];
 return <Sheet id={id} title={id?"Generator judul produk":"Product title builder"} sub={id?"Gunakan atribut asli produk. Pilihan platform mengubah urutan kata. Cek kembali sebelum menerbitkan.":"Use verified product details. Platform presets suggest different word orders. Check the draft against your listing before publishing."}>
 <a href={id?"/tools/product-title-generator":"/id/tools/generator-judul-produk"} className="underline">{id?"English":"Bahasa Indonesia"}</a>
 <div className={grid}><label>Marketplace<select value={shop} onChange={e=>setShop(e.target.value)} className={field}><option>Shopee</option><option>TikTok Shop</option></select></label>
 {labels.map((v,i)=><label key={v}>{v}{i===0?" *":""}<input className={field} value={parts[i]} placeholder={["Tas ransel","Merek","X1","Hitam 20 L","tas hitam"][i]} maxLength={100} onChange={e=>set(parts.map((p,j)=>j===i?e.target.value:p))}/></label>)}</div>
 <div className="rounded-2xl bg-emerald-50 p-5" aria-live="polite">
 <p className="break-words text-lg">{title||(id?"Masukkan jenis produk":"Enter a product type")}</p>
 <p className="my-3 font-normal">{Array.from(title).length} {id?"karakter":"characters"}</p>
 {keyword&&<p>{missing.length?(id?"Belum ada: ":"Missing keywords: ")+missing.join(", "):(id?"Kata kunci lengkap":"All keywords covered")}</p>}
 {!!duplicates.size&&<p>{id?"Duplikat dihapus: ":"Repeated words removed: "}{Array.from(duplicates).join(", ")}</p>}
 {!attr&&<p>{id?"Tambahkan ukuran atau bahan bila diketahui.":"Add size or material if known."}</p>}
 <div className="mt-4"><Copy value={title} id={id}/></div></div></Sheet>
}

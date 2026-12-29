import DiscountLimit from "../app/DiscountLimit";
const en="/blog/shopee-discount-limit",local="/id/blog/batas-diskon-shopee",base="https://indosellertools.com";
export function meta(id:boolean){
  const url=base+(id?local:en);
  return {title:id?"Cara Menghitung Batas Diskon Shopee agar Tetap Untung":"Shopee Discount Calculator for Indonesian Sellers",description:id?"Hitung harga jual minimum dan batas voucher toko dengan contoh modal, biaya platform, dan target laba dalam rupiah.":"Calculate your minimum sale price and maximum seller voucher in rupiah. Compare 15%, 20% and 25% discounts against a profit target.",alternates:{canonical:url,languages:{en:base+en,"id-ID":base+local,"x-default":base+en}}};
}
export default function Guide({id=false}:{id?:boolean}){
  const t=(a:string,b:string)=>id?b:a;
  const m=meta(id);
  return <main lang={id?"id":"en"} className="mx-auto max-w-4xl px-5 py-10 leading-7 text-slate-800">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Article",headline:m.title,description:m.description,inLanguage:id?"id-ID":"en",mainEntityOfPage:m.alternates.canonical,author:{"@type":"Organization",name:"Indo Seller Tools",url:base}})}}/>
    <nav className="flex justify-between text-emerald-800 underline"><a href={id?"/id":"/"}>Indo Seller Tools</a><a href={id?en:local}>{id?"English":"Bahasa Indonesia"}</a></nav>
    <h1 className="mt-10 mb-5 text-3xl font-bold text-emerald-950">{m.title}</h1>
    <p>{t("Can you offer 20% off a Rp 100.000 product on Shopee? Yes, if your unit cost is Rp 60.000, the fee is 10% of the discounted price and your profit target is Rp 12.000. A 25% discount leaves only Rp 7.500.","Berapa diskon maksimal untuk produk Rp 100.000 di Shopee? Jika biaya per unit Rp 60.000, biaya platform 10% dari harga setelah diskon, dan target laba Rp 12.000, batasnya 20%. Diskon 25% menyisakan laba Rp 7.500.")}</p>
    <p className="mt-3">{t("The 10% fee is an example. Use the actual deductions on your settlement statement. Include packaging and fixed charges once.","Angka 10% hanya contoh. Cek potongan aktual di rincian penghasilan pesanan. Masukkan biaya kemasan dan biaya tetap satu kali saja.")}</p>
    <DiscountLimit id={id} guide/>
    <h2 className="text-xl font-bold">{t("How to calculate the minimum price","Cara menghitung harga jual minimum")}</h2>
    <p>{t("Add unit cost and target profit, then divide by the share of the sale you keep.","Jumlahkan biaya per unit dan target laba, lalu bagi dengan persentase penjualan yang Anda terima.")}</p>
    <p className="my-4 rounded-xl bg-emerald-50 p-4 font-bold">(Rp 60.000 + Rp 12.000) ÷ 90% = Rp 80.000</p>
    <table className="w-full text-left text-sm"><caption className="mb-3 text-left">{t("Profit per item at three discount levels (Rp)","Laba per produk untuk tiga pilihan diskon (Rp)")}</caption>
    <thead><tr>{[t("Discount","Diskon"),t("Price","Harga"),t("Fee","Biaya"),t("Profit","Laba")].map(x=><th key={x}>{x}</th>)}</tr></thead>
    <tbody>{[15,20,25].map(d=><tr key={d} className="border-b"><td className="py-3">{d}%</td>{[100000-d*1000,10000-d*100,30000-d*900].map((v,i)=><td key={i}>{v.toLocaleString("id-ID")}</td>)}</tr>)}</tbody></table>
    <h2 className="mt-8 text-xl font-bold">{t("Can I add a store voucher?","Bisa tambah voucher toko?")}</h2>
    <p>{t("After a 15% markdown, the price is Rp 85.000. A seller-funded Rp 5.000 voucher takes it to the Rp 80.000 floor. This example assumes the fee is calculated after both discounts. If your fee uses a different base or a cap, check the final payout separately.","Setelah diskon 15%, harga menjadi Rp 85.000. Voucher toko Rp 5.000 yang ditanggung penjual menurunkan harga ke batas Rp 80.000. Contoh ini menghitung biaya setelah kedua potongan. Jika dasar pengenaan atau batas biaya berbeda, cek kembali dana yang diterima.")}</p>
    <a className="mt-6 inline-block text-emerald-800 underline" href={id?"/id/tools/kalkulator-biaya-shopee":"/tools/shopee-fee-calculator"}>{t("Check Shopee fees","Cek biaya Shopee")} →</a>
  {id&&<a className="block my-5 text-emerald-800 underline font-semibold" href="/id/tools/kalkulator-roas-shopee">Hitung ROAS impas Shopee dan batas biaya iklan →</a>}</main>
}

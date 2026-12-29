import Roas from "./Roas";
const title="Kalkulator ROAS Shopee dan Batas Biaya Iklan per Pesanan";
const description="Hitung ROAS impas, biaya iklan maksimum per pesanan dan target laba setelah HPP, potongan Shopee dan biaya kemasan. Coba simulasi dalam rupiah.";
const url="https://indosellertools.com/id/tools/kalkulator-roas-shopee";
export const metadata={title,description,alternates:{canonical:url},openGraph:{title,description,url,locale:"id_ID"}};
export default function Page(){
  return <main lang="id" className="max-w-3xl mx-auto px-5 py-12 text-slate-950 leading-7">
    <a href="/id/tools" className="text-emerald-800 underline">← Semua alat penjual</a>
    <h1 className="mt-7 mb-4 text-4xl font-bold tracking-tight">{title}</h1>
    <p>Berapa ROAS agar iklan Shopee tidak rugi? Bagi harga jual bersih setelah diskon toko dengan sisa uang sebelum biaya iklan. Jika harga jual Rp100.000 dan sisanya Rp30.000, ROAS impas adalah 3,333…×. Gunakan minimal <strong>3,34×</strong> bila memakai dua angka desimal.</p>
    <Roas/>
    <h2 className="text-2xl font-bold mb-3">Apakah ROAS 4× sudah untung?</h2>
    <p>Dalam contoh ini, ya. Dari harga Rp100.000, kurangi HPP Rp55.000, potongan platform Rp10.000 dan kemasan Rp5.000. Tersisa Rp30.000. Pada ROAS 4×, biaya iklan per pesanan Rp25.000 sehingga laba tersisa Rp5.000.</p>
    <table className="my-5 text-left w-full text-sm"><caption className="text-left mb-2 font-bold">Hasil per pesanan dengan harga jual Rp100.000</caption>
      <thead><tr><th>ROAS</th><th>Biaya iklan</th><th>Laba setelah iklan</th></tr></thead>
      <tbody>{[["2,5×","Rp40.000","−Rp10.000"],["4×","Rp25.000","Rp5.000"],["5×","Rp20.000","Rp10.000"]].map(row=><tr className="border-t" key={row[0]}>{row.map(cell=><td className="py-3" key={cell}>{cell}</td>)}</tr>)}</tbody>
    </table>
    <h2 className="text-2xl font-bold mb-3">Cara menentukan target ROAS</h2>
    <p>Kurangi sisa sebelum iklan dengan laba yang ingin dipertahankan. Untuk laba Rp10.000, batas iklan adalah Rp30.000 − Rp10.000 = Rp20.000. Jadi target ROAS minimum adalah Rp100.000 ÷ Rp20.000 = 5×.</p>
    <p className="my-4">Jika ada 12 pesanan dari iklan dengan nilai yang sama, batas total iklan menjadi 12 × Rp20.000 = Rp240.000. Untuk produk dengan margin berbeda, hitung setiap produk secara terpisah.</p>
    <p>Gunakan potongan aktual dari rincian transaksi. Angka contoh bukan tarif resmi Shopee. Jangan hitung voucher toko dua kali. Masukkan subsidi ongkir penjual, cadangan retur dan biaya lain yang ingin diperhitungkan. Samakan dasar omzet dengan laporan iklan sebelum membandingkan hasil.</p>
    <nav className="mt-7 flex flex-wrap gap-5 text-emerald-800 underline"><a href="/id/tools/kalkulator-biaya-shopee">Hitung potongan Shopee</a><a href="/id/blog/batas-diskon-shopee">Cek batas diskon toko</a></nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebApplication",name:title,url,description,inLanguage:"id",applicationCategory:"BusinessApplication",operatingSystem:"Web browser"})}}/>
  </main>;
}

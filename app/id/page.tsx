import Directory from "@/components/Directory";
import DiscountLimit from "../DiscountLimit";


export const metadata = {
  title: "Indo Seller Tools | Kalkulator Shopee & TikTok Shop",
  description:
    "IndoSellerTools membantu penjual Indonesia menghitung biaya Shopee dan TikTok Shop, laba per produk, serta batas diskon dalam rupiah.",
  alternates: {
    canonical: "https://indosellertools.com/id",
    languages: {
      en: "https://indosellertools.com",
      id: "https://indosellertools.com/id",
    },
  },
};

export default function IndonesianHomePage() {
  return (
    <main lang="id" className="min-h-screen bg-white text-black">
      <Directory id />
      <section className="max-w-6xl mx-auto px-5">
        <DiscountLimit id />
        <a className="block my-5 text-emerald-800 underline font-semibold" href="/id/tools/kalkulator-roas-shopee">Hitung ROAS impas Shopee dan batas biaya iklan →</a>
        <p className="mt-4">Jualan di Lazada? <a className="text-emerald-800 underline" href="/id/tools/kalkulator-biaya-lazada">Hitung biaya Lazada dan laba bersih per pesanan</a>.</p>
        <section className="mt-10 bg-gray-50 rounded-3xl p-8 md:p-10">
          <h2 className="text-3xl font-bold">
            Omzet Bukan Profit
          </h2>

          <p className="mt-5 text-gray-700 leading-8">
            Banyak seller online terlihat ramai order, tetapi profit bersihnya
            kecil karena biaya seperti ongkir, packing, fee marketplace, iklan,
            voucher, dan komisi affiliate tidak dihitung sejak awal.
          </p>

          <p className="mt-5 text-xl font-semibold">
            Profit = Harga Jual - Semua Biaya
          </p>
        </section>

        <section className="mt-24 border-t pt-12">
          <h2 className="text-3xl font-bold">
            Kenapa seller perlu menghitung profit?
          </h2>

          <p className="mt-6 text-gray-700 leading-8">
            Banyak seller online fokus pada omzet, tetapi lupa menghitung biaya
            marketplace, ongkir, biaya packing, voucher, diskon, iklan, dan
            komisi affiliate. Akibatnya, order terlihat banyak tetapi profit
            sebenarnya kecil.
          </p>

          <p className="mt-4 text-gray-700 leading-8">
            Indo Seller Tools (IndoSellerTools) dibuat untuk membantu seller Indonesia mengecek
            angka dasar sebelum listing produk, menjalankan promo, atau
            menaikkan budget iklan.
          </p>
        </section>
      </section>
    </main>
  );
}
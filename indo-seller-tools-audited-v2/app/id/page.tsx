import Link from "next/link";

export const metadata = {
  title: "Tools Profit untuk Seller Online Indonesia - Indo Seller Tools",
  description:
    "Tools gratis untuk seller Indonesia untuk menghitung profit Shopee, TikTok Shop, harga impas, komisi affiliate, harga jual, dan biaya marketplace.",
  alternates: {
    canonical: "https://www.indosellertools.com/id",
    languages: {
      en: "https://www.indosellertools.com",
      id: "https://www.indosellertools.com/id",
      "x-default": "https://www.indosellertools.com",
    },
  },
};

const featured = [
  ["Kalkulator Shopee", "Fee + profit + harga impas + buffer biaya sebelum order menjadi boncos.", "/id/tools/kalkulator-biaya-shopee"],
  ["Kalkulator Profit TikTok Shop", "Fee + affiliate + iklan + diskon + batas komisi sebelum impas.", "/id/tools/kalkulator-profit-tiktok-shop"],
  ["Analisis Profit Marketplace", "Lihat ekonomi bisnis per periode, bukan hanya satu order.", "/id/tools/analisis-profit-marketplace"],
  ["Kalkulator Harga Jual", "Balikkan rumus: mulai dari target profit, lalu cari harga jual minimum.", "/id/tools/kalkulator-harga-jual-marketplace"],
  ["Kalkulator Komisi TikTok", "Uji dampak komisi creator terhadap profit seller.", "/id/tools/kalkulator-komisi-tiktok"],
  ["Generator Judul Produk", "Susun variasi judul dari atribut dan keyword nyata produk kamu.", "/id/tools/generator-judul-produk"],
];

export default function IndonesianHomePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="text-sm text-gray-500 hover:text-black">← English</Link>
          <Link href="/id/tools" className="text-sm underline">Semua tools →</Link>
        </div>

        <section className="py-16 text-center md:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Profit-first tools</p>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
            Sebelum Mengejar Order, Cek Profitnya.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Hitung biaya marketplace, affiliate, iklan, harga impas, dan profit menggunakan rate yang benar-benar berlaku di toko kamu.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/id/tools/kalkulator-biaya-shopee" className="rounded-2xl bg-black px-7 py-4 font-medium text-white">Cek Profit Shopee</Link>
            <Link href="/id/tools/kalkulator-profit-tiktok-shop" className="rounded-2xl border px-7 py-4 font-medium hover:bg-gray-50">Cek Profit TikTok</Link>
            <Link href="/id/tools" className="rounded-2xl border px-7 py-4 font-medium hover:bg-gray-50">Lihat Tools</Link>
          </div>
        </section>

        <section className="rounded-3xl bg-gray-50 p-8 md:p-10">
          <p className="text-sm font-semibold text-gray-500">Aturan utama</p>
          <h2 className="mt-2 text-3xl font-bold">Omzet bukan profit.</h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            Order bisa terlihat bagus sampai fee marketplace, affiliate, iklan, voucher, subsidi ongkir, packing, dan modal produk dihitung bersama. Indo Seller Tools fokus pada keputusan setelah semua biaya masuk.
          </p>
        </section>

        <section className="py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-500">Mulai dari sini</p>
              <h2 className="mt-2 text-3xl font-bold">Tools yang punya pekerjaan berbeda</h2>
            </div>
            <Link href="/id/tools" className="text-sm font-medium underline">Semua tools →</Link>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map(([title, description, href]) => (
              <Link key={href} href={href} className="rounded-2xl border p-6 transition hover:shadow-md">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{description}</p>
                <p className="mt-5 text-sm font-medium">Buka tool →</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t py-14">
          <h2 className="text-3xl font-bold">Kenapa tidak memakai satu fee otomatis?</h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            Karena angka yang berlaku untuk satu seller belum tentu berlaku untuk seller lain. Gunakan fee dari Seller Centre kamu sendiri. Tool kemudian membantu menjawab pertanyaan yang lebih penting: masih untung atau tidak, harga impas berapa, dan berapa biaya tambahan yang masih bisa ditanggung.
          </p>
        </section>
      </section>
    </main>
  );
}

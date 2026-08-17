import Link from "next/link";

export const metadata = {
  title: "Tools Seller Marketplace Indonesia - Profit, Harga & Komisi",
  description:
    "Tools gratis untuk seller Indonesia: kalkulator Shopee, profit TikTok Shop, komisi affiliate, Lazada, harga jual, analisis profit, dan generator judul produk.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools",
    languages: {
      en: "https://www.indosellertools.com/tools",
      id: "https://www.indosellertools.com/id/tools",
      "x-default": "https://www.indosellertools.com/tools",
    },
  },
};

const tools = [
  ["Kalkulator Shopee", "Cek fee, profit bersih, harga impas, buffer biaya, dan stress test sebelum promo.", "/id/tools/kalkulator-biaya-shopee", "Shopee"],
  ["Kalkulator Profit TikTok Shop", "Hitung fee, affiliate, iklan, diskon, harga impas, dan batas komisi sebelum boncos.", "/id/tools/kalkulator-profit-tiktok-shop", "TikTok Shop"],
  ["Kalkulator Komisi TikTok", "Lihat payout creator, profit seller, margin, dan batas komisi affiliate sebelum impas.", "/id/tools/kalkulator-komisi-tiktok", "Affiliate"],
  ["Analisis Profit Marketplace", "Analisis profit periode, order gagal, ads, margin, harga impas, dan ROAS.", "/id/tools/analisis-profit-marketplace", "Bisnis"],
  ["Kalkulator Harga Jual Marketplace", "Hitung harga jual minimum dari biaya, fee, komisi, diskon, dan target profit.", "/id/tools/kalkulator-harga-jual-marketplace", "Pricing"],
  ["Kalkulator Biaya Lazada", "Masukkan fee Lazada toko kamu lalu hitung total biaya, profit, dan margin.", "/id/tools/kalkulator-biaya-lazada", "Lazada"],
  ["Generator Judul Produk", "Susun variasi judul dari atribut dan keyword produk yang benar-benar kamu masukkan.", "/id/tools/generator-judul-produk", "Listing"],
];

export default function Page() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-black">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/id" className="text-sm text-gray-500 hover:text-black">← Beranda</Link>
          <Link href="/tools" className="text-sm underline">English →</Link>
        </div>

        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Tools seller Indonesia</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Hitung Keputusan, Bukan Hanya Fee</h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Mulai dari pertanyaan paling penting: setelah semua biaya masuk, apakah order, promo, atau harga jual ini masih menghasilkan profit?
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map(([title, description, href, label]) => (
            <Link key={href} href={href} className="rounded-2xl border p-6 transition hover:shadow-md">
              <p className="text-sm text-gray-500">{label}</p>
              <h2 className="mt-2 text-xl font-semibold">{title}</h2>
              <p className="mt-3 leading-7 text-gray-600">{description}</p>
              <p className="mt-5 text-sm font-medium">Buka tool →</p>
            </Link>
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-gray-50 p-8">
          <h2 className="text-2xl font-bold">Gunakan angka dari Seller Centre kamu</h2>
          <p className="mt-4 max-w-4xl leading-8 text-gray-700">
            Fee marketplace dapat berbeda menurut kategori, program, campaign, dan akun seller. Karena itu kalkulator tidak menganggap satu angka fee berlaku untuk semua toko. Masukkan rate yang benar-benar berlaku di toko kamu, lalu gunakan hasilnya untuk menguji profit, harga impas, atau batas biaya tambahan.
          </p>
        </section>
      </section>
    </main>
  );
}

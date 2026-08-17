import Calculator from "./Calculator";

export const metadata = {
  title: "Kalkulator Shopee Indonesia - Cek Profit, Biaya Admin & Harga Impas",
  description:
    "Kalkulator Shopee untuk seller Indonesia. Cek biaya admin, affiliate, voucher, iklan, profit bersih, margin, harga impas, dan risiko boncos per order.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/kalkulator-biaya-shopee",
    languages: {
      en: "https://www.indosellertools.com/tools/shopee-fee-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-biaya-shopee",
      "x-default": "https://www.indosellertools.com/tools/shopee-fee-calculator",
    },
  },
  openGraph: {
    title: "Kalkulator Shopee Indonesia - Cek Profit & Harga Impas",
    description:
      "Hitung profit Shopee per order, potongan seller, margin, harga impas, dan buffer biaya sebelum boncos.",
    url: "https://www.indosellertools.com/id/tools/kalkulator-biaya-shopee",
    type: "website",
    locale: "id_ID",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Apa itu Kalkulator Shopee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kalkulator Shopee adalah simulasi profit per order untuk seller Indonesia. Tool menghitung potongan, biaya operasional, profit bersih, margin, dan harga impas berdasarkan angka yang dimasukkan pengguna.",
      },
    },
    {
      "@type": "Question",
      name: "Berapa biaya admin Shopee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Struktur biaya dapat berbeda menurut kategori, program, promo, dan kebijakan yang berlaku. Gunakan angka terbaru dari Seller Centre atau laporan transaksi toko untuk simulasi yang lebih relevan.",
      },
    },
    {
      "@type": "Question",
      name: "Kenapa profit Shopee bisa lebih kecil dari perkiraan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Profit dapat lebih kecil jika seller melewatkan biaya seperti affiliate, voucher seller, iklan per order, packing, subsidi ongkir, atau biaya tetap per pesanan.",
      },
    },
  ],
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kalkulator Shopee Indonesia",
  url: "https://www.indosellertools.com/id/tools/kalkulator-biaya-shopee",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  inLanguage: "id-ID",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "IDR",
  },
  description:
    "Kalkulator Shopee untuk mengecek profit bersih, biaya, margin, harga impas, dan buffer biaya per order.",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Calculator />
    </>
  );
}

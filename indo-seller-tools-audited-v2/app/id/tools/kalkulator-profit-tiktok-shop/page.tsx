import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Kalkulator TikTok Shop Indonesia - Fee, Affiliate & Profit",
  description:
    "Kalkulator TikTok Shop untuk seller Indonesia. Hitung fee, komisi affiliate, iklan, profit bersih, margin, harga impas, dan batas komisi sebelum boncos.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/kalkulator-profit-tiktok-shop",
    languages: {
      en: "https://www.indosellertools.com/tools/tiktok-profit-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-profit-tiktok-shop",
      "x-default": "https://www.indosellertools.com/tools/tiktok-profit-calculator",
    },
  },
  openGraph: {
    title: "Kalkulator TikTok Shop Indonesia - Cek Profit Sebelum Scale",
    description: "Hitung profit per order, harga impas, dan batas komisi affiliate berdasarkan biaya tokomu sendiri.",
    url: "https://www.indosellertools.com/id/tools/kalkulator-profit-tiktok-shop",
    type: "website",
    locale: "id_ID",
  },
};

export default function Page() {
  return <Calculator />;
}

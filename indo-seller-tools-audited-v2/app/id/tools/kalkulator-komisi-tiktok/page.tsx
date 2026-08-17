import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Kalkulator Komisi TikTok Affiliate - Profit & Batas Impas",
  description: "Hitung payout creator, profit seller, margin, dan batas komisi TikTok affiliate sebelum produk mencapai titik impas.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/kalkulator-komisi-tiktok",
    languages: {
      en: "https://www.indosellertools.com/tools/tiktok-affiliate-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-komisi-tiktok",
      "x-default": "https://www.indosellertools.com/tools/tiktok-affiliate-calculator",
    },
  },
};

export default function Page() {
  return <Calculator />;
}

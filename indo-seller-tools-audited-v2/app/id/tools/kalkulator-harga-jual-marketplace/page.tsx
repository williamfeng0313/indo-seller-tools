import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Kalkulator Harga Jual Marketplace - Target Profit & Margin",
  description: "Hitung harga jual minimum marketplace berdasarkan modal, fee persentase, komisi affiliate, diskon, target profit, dan target margin.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/kalkulator-harga-jual-marketplace",
    languages: {
      en: "https://www.indosellertools.com/tools/marketplace-price-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-harga-jual-marketplace",
      "x-default": "https://www.indosellertools.com/tools/marketplace-price-calculator",
    },
  },
};

export default function Page() { return <Calculator />; }

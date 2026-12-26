import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Kalkulator Harga Jual Marketplace",
  description: "Hitung harga jual minimal marketplace berdasarkan modal, fee, komisi affiliate, diskon, target profit, dan target margin.",
  alternates: {
    canonical: "https://indosellertools.com/id/tools/kalkulator-harga-jual-marketplace",
    languages: { en: "https://indosellertools.com/tools/marketplace-price-calculator", id: "https://indosellertools.com/id/tools/kalkulator-harga-jual-marketplace" },
  },
};

export default function Page() {
  return <Calculator />;
}

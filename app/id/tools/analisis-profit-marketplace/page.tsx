import type { Metadata } from "next";
import Analyzer from "./Analyzer";

export const metadata: Metadata = {
  title: "Analisis Profit Marketplace Indonesia",
  description: "Analisis fee marketplace, komisi affiliate, iklan, order gagal, profit bersih, margin, harga impas, dan ROAS.",
  alternates: {
    canonical: "https://indosellertools.com/id/tools/analisis-profit-marketplace",
    languages: { en: "https://indosellertools.com/tools/marketplace-profit-analyzer", id: "https://indosellertools.com/id/tools/analisis-profit-marketplace" },
  },
};

export default function Page() {
  return <Analyzer />;
}

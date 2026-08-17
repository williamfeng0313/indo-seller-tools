import type { Metadata } from "next";
import Analyzer from "./Analyzer";

export const metadata: Metadata = {
  title: "Analisis Profit Marketplace - Order, Fee, Iklan & ROAS",
  description: "Analisis fee marketplace, komisi affiliate, iklan, order gagal, profit bersih, margin, harga impas, dan ROAS per periode.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/analisis-profit-marketplace",
    languages: {
      en: "https://www.indosellertools.com/tools/marketplace-profit-analyzer",
      id: "https://www.indosellertools.com/id/tools/analisis-profit-marketplace",
      "x-default": "https://www.indosellertools.com/tools/marketplace-profit-analyzer",
    },
  },
};

export default function Page() { return <Analyzer />; }

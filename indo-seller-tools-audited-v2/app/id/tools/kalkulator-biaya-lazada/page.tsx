import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Kalkulator Biaya Lazada Indonesia - Fee, Profit & Margin",
  description: "Masukkan fee Lazada yang berlaku di toko kamu lalu hitung modal, ongkir, packing, total biaya, profit bersih, dan margin.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/kalkulator-biaya-lazada",
    languages: {
      en: "https://www.indosellertools.com/tools/lazada-fee-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-biaya-lazada",
      "x-default": "https://www.indosellertools.com/tools/lazada-fee-calculator",
    },
  },
};

export default function Page() { return <Calculator />; }

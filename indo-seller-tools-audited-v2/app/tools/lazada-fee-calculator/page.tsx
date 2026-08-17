import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Lazada Fee & Profit Calculator Indonesia",
  description: "Use your Lazada seller fee rate to estimate marketplace fee, product cost, shipping, packaging, net profit, and margin.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/lazada-fee-calculator",
    languages: {
      en: "https://www.indosellertools.com/tools/lazada-fee-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-biaya-lazada",
      "x-default": "https://www.indosellertools.com/tools/lazada-fee-calculator",
    },
  },
};

export default function Page() { return <Calculator />; }

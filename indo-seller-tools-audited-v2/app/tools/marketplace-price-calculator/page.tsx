import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Marketplace Selling Price Calculator - Target Profit & Margin",
  description: "Calculate the minimum marketplace selling price required for a target profit or margin after costs, percentage fees, affiliate commission, and discounts.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/marketplace-price-calculator",
    languages: {
      en: "https://www.indosellertools.com/tools/marketplace-price-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-harga-jual-marketplace",
      "x-default": "https://www.indosellertools.com/tools/marketplace-price-calculator",
    },
  },
};

export default function Page() { return <Calculator />; }

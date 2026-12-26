import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Marketplace Selling Price Calculator",
  description: "Calculate the minimum marketplace selling price required for a target profit or margin after costs, fees, affiliate commission, and discounts.",
  alternates: {
    canonical: "https://indosellertools.com/tools/marketplace-price-calculator",
    languages: { en: "https://indosellertools.com/tools/marketplace-price-calculator", id: "https://indosellertools.com/id/tools/kalkulator-harga-jual-marketplace" },
  },
};

export default function Page() {
  return <Calculator />;
}

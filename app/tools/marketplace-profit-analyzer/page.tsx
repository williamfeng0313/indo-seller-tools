import type { Metadata } from "next";
import Analyzer from "./Analyzer";

export const metadata: Metadata = {
  title: "Marketplace Profit Analyzer",
  description: "Analyze marketplace fees, affiliate commission, ads, failed orders, net profit, margin, break-even price, target price, and ROAS.",
  alternates: {
    canonical: "https://indosellertools.com/tools/marketplace-profit-analyzer",
    languages: { en: "https://indosellertools.com/tools/marketplace-profit-analyzer", id: "https://indosellertools.com/id/tools/analisis-profit-marketplace" },
  },
};

export default function Page() {
  return <Analyzer />;
}

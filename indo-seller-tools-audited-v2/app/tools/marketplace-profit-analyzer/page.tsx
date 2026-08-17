import type { Metadata } from "next";
import Analyzer from "./Analyzer";

export const metadata: Metadata = {
  title: "Marketplace Profit Analyzer - Orders, Fees, Ads & ROAS",
  description: "Analyze marketplace fees, affiliate commission, ads, failed orders, net profit, margin, break-even price, target price, and ROAS.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/marketplace-profit-analyzer",
    languages: {
      en: "https://www.indosellertools.com/tools/marketplace-profit-analyzer",
      id: "https://www.indosellertools.com/id/tools/analisis-profit-marketplace",
      "x-default": "https://www.indosellertools.com/tools/marketplace-profit-analyzer",
    },
  },
};

export default function Page() { return <Analyzer />; }

import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Shopee Ads ROI Calculator - ROAS, Profit & Break-Even",
  description: "Calculate Shopee ad ROAS, profit after ads, contribution before ads, and break-even ad spend using your own seller costs and fee rate.",
  alternates: { canonical: "https://www.indosellertools.com/tools/shopee-ads-roi-calculator" },
};

export default function Page() {
  return <Calculator />;
}

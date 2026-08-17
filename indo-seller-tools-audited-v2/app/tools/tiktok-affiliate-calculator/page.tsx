import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "TikTok Affiliate Commission Calculator Indonesia",
  description: "Calculate TikTok affiliate creator payout, seller profit, margin and the commission ceiling before a SKU reaches break-even.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/tiktok-affiliate-calculator",
    languages: {
      en: "https://www.indosellertools.com/tools/tiktok-affiliate-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-komisi-tiktok",
      "x-default": "https://www.indosellertools.com/tools/tiktok-affiliate-calculator",
    },
  },
};

export default function Page() { return <Calculator />; }

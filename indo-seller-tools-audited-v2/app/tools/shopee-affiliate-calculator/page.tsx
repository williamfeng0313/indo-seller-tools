import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Shopee Affiliate Commission Calculator Indonesia",
  description: "Calculate Shopee affiliate creator payout, seller profit, margin and the commission rate where the order reaches break-even.",
  alternates: { canonical: "https://www.indosellertools.com/tools/shopee-affiliate-calculator" },
};

export default function Page() { return <Calculator />; }

import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Shopee Live Profit Calculator Indonesia - Session P&L",
  description: "Calculate Shopee Live session profit, margin, ROI, host costs, affiliate fees, ads, profit per order and break-even live revenue.",
  alternates: { canonical: "https://www.indosellertools.com/tools/shopee-live-profit-calculator" },
};

export default function Page() {
  return <Calculator />;
}

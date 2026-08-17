import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "TikTok Live Profit Calculator Indonesia - Session P&L",
  description: "Calculate TikTok Live session profit, margin, ROI, host costs, affiliate commission, ads, profit per order and break-even live revenue.",
  alternates: { canonical: "https://www.indosellertools.com/tools/tiktok-live-profit-calculator" },
};

export default function Page() {
  return <Calculator />;
}

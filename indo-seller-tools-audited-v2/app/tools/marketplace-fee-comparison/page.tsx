import type { Metadata } from "next";
import Comparison from "./Comparison";

export const metadata: Metadata = {
  title: "Marketplace Fee Comparison Calculator",
  description: "Compare Shopee, TikTok Shop, Tokopedia, and Lazada profit using your own fee and affiliate rates.",
  alternates: { canonical: "https://www.indosellertools.com/tools/marketplace-fee-comparison" },
};

export default function Page() {
  return <Comparison />;
}

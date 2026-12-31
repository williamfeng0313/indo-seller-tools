import type { Metadata } from "next";
import Comparison from "./Comparison";

export const metadata: Metadata = {
  title: "Shopee vs TikTok Shop Fees in Indonesia | Compare Profit per Order",
  description: "Compare Shopee, TikTok Shop, Tokopedia and Lazada using your own fees. See what remains from a Rp100,000 order after costs and affiliate commissions.",
  alternates: { canonical: "https://indosellertools.com/tools/marketplace-fee-comparison" },
};

export default function Page() {
  return <Comparison />;
}

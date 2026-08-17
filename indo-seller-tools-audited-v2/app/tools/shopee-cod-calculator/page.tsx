import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Shopee COD Profit Risk Calculator Indonesia",
  description: "Model Shopee COD profit after successful orders, failed deliveries, and unrecovered failed-order costs. Includes a break-even failed-order rate.",
  alternates: { canonical: "https://www.indosellertools.com/tools/shopee-cod-calculator" },
};

export default function Page() {
  return <Calculator />;
}

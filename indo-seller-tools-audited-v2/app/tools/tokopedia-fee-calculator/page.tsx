import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Tokopedia Fee & Profit Calculator Indonesia",
  description: "Use your Tokopedia seller fee rate to estimate marketplace fee, product cost, shipping, packaging, net profit, and margin.",
  alternates: { canonical: "https://www.indosellertools.com/tools/tokopedia-fee-calculator" },
};

export default function Page() { return <Calculator />; }

import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Shopee Calculator Indonesia - Fees, Profit & Break-Even",
  description:
    "Free Shopee calculator for Indonesian sellers. Estimate fees, affiliate cost, seller discounts, net profit, margin, ROI, break-even price and cost buffer per order.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/shopee-fee-calculator",
    languages: {
      en: "https://www.indosellertools.com/tools/shopee-fee-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-biaya-shopee",
      "x-default": "https://www.indosellertools.com/tools/shopee-fee-calculator",
    },
  },
  openGraph: {
    title: "Shopee Calculator Indonesia - Fees, Profit & Break-Even",
    description:
      "Check profit per order, break-even price and cost buffer using the Shopee fee rate that actually applies to your shop.",
    url: "https://www.indosellertools.com/tools/shopee-fee-calculator",
    type: "website",
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Shopee Calculator Indonesia",
  url: "https://www.indosellertools.com/tools/shopee-fee-calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "IDR",
  },
  description:
    "A free Shopee profit calculator for fees, seller discounts, affiliate cost, ROI, break-even price and per-order cost buffer.",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <Calculator />
    </>
  );
}

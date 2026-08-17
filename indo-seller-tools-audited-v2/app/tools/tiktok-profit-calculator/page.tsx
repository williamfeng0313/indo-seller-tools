import type { Metadata } from "next";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "TikTok Shop Profit Calculator Indonesia - Fees & Affiliate",
  description:
    "Calculate TikTok Shop profit after platform fees, affiliate commission, ads, vouchers and seller costs. See break-even price and affiliate commission buffer.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/tiktok-profit-calculator",
    languages: {
      en: "https://www.indosellertools.com/tools/tiktok-profit-calculator",
      id: "https://www.indosellertools.com/id/tools/kalkulator-profit-tiktok-shop",
      "x-default": "https://www.indosellertools.com/tools/tiktok-profit-calculator",
    },
  },
  openGraph: {
    title: "TikTok Shop Profit Calculator Indonesia",
    description: "Check unit economics, affiliate commission ceiling and break-even price before scaling a TikTok Shop SKU.",
    url: "https://www.indosellertools.com/tools/tiktok-profit-calculator",
    type: "website",
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "TikTok Shop Profit Calculator Indonesia",
  url: "https://www.indosellertools.com/tools/tiktok-profit-calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
  description: "A free TikTok Shop unit-economics calculator for platform fees, affiliate commission, ads, profit and break-even analysis.",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <Calculator />
    </>
  );
}

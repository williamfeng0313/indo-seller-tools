
import Calculator from "./Calculator";

export const metadata = {
  alternates: {
    canonical: "https://indosellertools.com/tools/shopee-fee-calculator",
    languages: { en: "https://indosellertools.com/tools/shopee-fee-calculator", id: "https://indosellertools.com/id/tools/kalkulator-biaya-shopee" },
  },
  title: "Shopee Fee Calculator Indonesia",
  description:
    "Free Shopee Fee Calculator for Indonesian sellers. Calculate Shopee commissions, seller fees and net profit instantly.",
};

export default function Page() {
  return <Calculator />;
}


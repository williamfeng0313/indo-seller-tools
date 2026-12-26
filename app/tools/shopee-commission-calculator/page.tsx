import Calculator from "./Calculator";

export const metadata = {
  alternates: {
    canonical: "https://indosellertools.com/tools/shopee-commission-calculator",
    languages: { en: "https://indosellertools.com/tools/shopee-commission-calculator", id: "https://indosellertools.com/id/tools/kalkulator-komisi-shopee" },
  },
  title: "Shopee Commission Calculator Indonesia",
  description:
    "Free Shopee commission calculator for Indonesian sellers.",
};

export default function Page() {
  return <Calculator />;
}
import type { Metadata } from "next";
import Builder from "./Builder";

export const metadata: Metadata = {
  title: "Shopee Product Title Generator & Marketplace Title Builder",
  description:
    "Build clearer product titles for Shopee, TikTok Shop, Tokopedia and Lazada using real product attributes, keyword coverage and title-length checks.",
  alternates: {
    canonical: "https://www.indosellertools.com/tools/product-title-generator",
    languages: {
      en: "https://www.indosellertools.com/tools/product-title-generator",
      id: "https://www.indosellertools.com/id/tools/generator-judul-produk",
      "x-default": "https://www.indosellertools.com/tools/product-title-generator",
    },
  },
};

export default function Page() {
  return <Builder />;
}

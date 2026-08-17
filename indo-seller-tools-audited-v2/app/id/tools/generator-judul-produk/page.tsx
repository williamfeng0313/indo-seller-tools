import type { Metadata } from "next";
import Builder from "./Builder";

export const metadata: Metadata = {
  title: "Generator Judul Produk Shopee & Marketplace Indonesia",
  description:
    "Susun judul produk Shopee, TikTok Shop, Tokopedia dan Lazada dari atribut nyata, lalu cek panjang judul dan cakupan kata kunci tanpa klaim palsu.",
  alternates: {
    canonical: "https://www.indosellertools.com/id/tools/generator-judul-produk",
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

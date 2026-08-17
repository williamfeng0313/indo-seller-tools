import type { Metadata } from "next";
import Builder from "./Builder";

export const metadata: Metadata = {
  title: "WhatsApp Seller Reply Builder - Customer Service Templates",
  description: "Build editable WhatsApp customer-service replies for product availability, shipping, delays, complaints, COD, and returns. English and Bahasa Indonesia.",
  alternates: { canonical: "https://www.indosellertools.com/tools/whatsapp-reply-generator" },
};

export default function Page() { return <Builder />; }

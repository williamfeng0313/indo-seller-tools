"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Intent = "availability" | "shipping" | "delay" | "complaint" | "cod" | "return" | "custom";

const templates: Record<Intent, (data: Record<string, string>) => string> = {
  availability: ({ greeting, customer, product, business, nextStep }) =>
    `${greeting}${customer}. Thank you for contacting ${business}. ${product || "The product"} is currently available. ${nextStep || "Please send the preferred variant and delivery area so we can confirm the order."}`,
  shipping: ({ greeting, customer, product, business, status, nextStep }) =>
    `${greeting}${customer}. Thank you for contacting ${business}. Shipping for ${product || "this product"} depends on the destination and courier selected at checkout. ${status ? `Current information: ${status}. ` : ""}${nextStep || "Please share the destination area if you would like us to check the available options."}`,
  delay: ({ greeting, customer, product, business, status, nextStep }) =>
    `${greeting}${customer}. We are sorry that the order from ${business} is taking longer than expected. ${status ? `Current status: ${status}. ` : ""}${nextStep || "We are checking the shipment and will send the next update as soon as it is available."}`,
  complaint: ({ greeting, customer, product, business, status, nextStep }) =>
    `${greeting}${customer}. We are sorry about the issue with ${product || "your order"} from ${business}. ${status ? `${status}. ` : ""}${nextStep || "Please send a photo or short video of the problem and the order number so we can review the best resolution."}`,
  cod: ({ greeting, customer, product, business, nextStep }) =>
    `${greeting}${customer}. Thank you for your interest in ${product || "our product"} from ${business}. COD availability depends on the delivery area and the marketplace checkout option. ${nextStep || "Please check whether COD appears at checkout before placing the order."}`,
  return: ({ greeting, customer, product, business, status, nextStep }) =>
    `${greeting}${customer}. We are sorry that ${product || "the order"} did not meet expectations. ${status ? `${status}. ` : ""}${nextStep || "Please send the order number, reason for return, and supporting photo so we can guide you through the applicable return process."}`,
  custom: ({ greeting, customer, business, status, nextStep }) =>
    `${greeting}${customer}. Thank you for contacting ${business}. ${status ? `${status}. ` : ""}${nextStep || "Please share the details you need help with and we will respond as clearly as possible."}`,
};

export default function Builder() {
  const [intent, setIntent] = useState<Intent>("availability");
  const [language, setLanguage] = useState("English");
  const [tone, setTone] = useState("Professional");
  const [customer, setCustomer] = useState("Customer");
  const [business, setBusiness] = useState("our store");
  const [product, setProduct] = useState("");
  const [status, setStatus] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [copied, setCopied] = useState(false);

  const reply = useMemo(() => {
    const greeting = tone === "Friendly" ? "Hi " : tone === "Concise" ? "Hello " : "Hello ";
    let text = templates[intent]({ greeting, customer, business, product, status, nextStep });
    if (language === "Bahasa Indonesia") {
      const idTemplates: Record<Intent, string> = {
        availability: `${greeting}${customer}. Terima kasih sudah menghubungi ${business}. ${product || "Produk tersebut"} saat ini tersedia. ${nextStep || "Silakan kirim varian yang diinginkan dan area pengiriman agar kami bisa membantu konfirmasi pesanan."}`,
        shipping: `${greeting}${customer}. Terima kasih sudah menghubungi ${business}. Ongkir untuk ${product || "produk ini"} tergantung tujuan dan kurir yang dipilih saat checkout. ${status ? `Informasi saat ini: ${status}. ` : ""}${nextStep || "Silakan kirim area tujuan jika ingin kami bantu mengecek pilihan pengiriman."}`,
        delay: `${greeting}${customer}. Mohon maaf pesanan dari ${business} membutuhkan waktu lebih lama dari perkiraan. ${status ? `Status saat ini: ${status}. ` : ""}${nextStep || "Kami sedang mengecek pengiriman dan akan mengirim pembaruan berikutnya setelah tersedia."}`,
        complaint: `${greeting}${customer}. Mohon maaf atas kendala pada ${product || "pesanan"} dari ${business}. ${status ? `${status}. ` : ""}${nextStep || "Silakan kirim foto atau video singkat kendala beserta nomor pesanan agar kami dapat mengecek solusi yang sesuai."}`,
        cod: `${greeting}${customer}. Terima kasih sudah tertarik dengan ${product || "produk kami"} dari ${business}. Ketersediaan COD tergantung area pengiriman dan opsi saat checkout. ${nextStep || "Silakan cek apakah opsi COD muncul sebelum menyelesaikan pesanan."}`,
        return: `${greeting}${customer}. Mohon maaf ${product || "pesanan"} belum sesuai harapan. ${status ? `${status}. ` : ""}${nextStep || "Silakan kirim nomor pesanan, alasan retur, dan foto pendukung agar kami dapat menjelaskan proses retur yang berlaku."}`,
        custom: `${greeting}${customer}. Terima kasih sudah menghubungi ${business}. ${status ? `${status}. ` : ""}${nextStep || "Silakan kirim detail bantuan yang dibutuhkan dan kami akan menjawab sejelas mungkin."}`,
      };
      text = idTemplates[intent];
    }
    return text.replace(/\s+/g, " ").trim();
  }, [business, customer, intent, language, nextStep, product, status, tone]);

  const copy = async () => {
    await navigator.clipboard.writeText(reply);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-black">
      <div className="mx-auto max-w-6xl">
        <Link href="/tools" className="text-sm text-gray-500 hover:text-black">← All tools</Link>
        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">Customer-service template builder</p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">WhatsApp Seller Reply Builder</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Build a reply from the issue, order status, and next action. The tool is template-based,
            so you can review every sentence before sending it to a customer.
          </p>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 md:p-8">
            <h2 className="text-2xl font-bold">Reply details</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Issue</span>
                <select value={intent} onChange={(e) => setIntent(e.target.value as Intent)} className="w-full rounded-xl border px-4 py-3">
                  <option value="availability">Product availability</option>
                  <option value="shipping">Shipping question</option>
                  <option value="delay">Order delay</option>
                  <option value="complaint">Product complaint</option>
                  <option value="cod">COD question</option>
                  <option value="return">Return request</option>
                  <option value="custom">General reply</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Language</span>
                <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full rounded-xl border px-4 py-3">
                  <option>English</option>
                  <option>Bahasa Indonesia</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Tone</span>
                <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full rounded-xl border px-4 py-3">
                  <option>Professional</option>
                  <option>Friendly</option>
                  <option>Concise</option>
                </select>
              </label>
              {[
                ["Customer name", customer, setCustomer],
                ["Store / business name", business, setBusiness],
                ["Product", product, setProduct],
                ["Current status or explanation", status, setStatus],
                ["Requested next step / resolution", nextStep, setNextStep],
              ].map(([label, value, setter]) => (
                <label key={String(label)} className={`block ${label === "Requested next step / resolution" ? "sm:col-span-2" : ""}`}>
                  <span className="mb-2 block text-sm font-medium">{String(label)}</span>
                  <input value={String(value)} onChange={(e) => (setter as (value: string) => void)(e.target.value)} className="w-full rounded-xl border px-4 py-3" />
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-black p-6 text-white md:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold">Draft reply</h2>
              <button type="button" onClick={copy} className="rounded-xl border border-gray-700 px-4 py-2 text-sm hover:bg-gray-900">
                {copied ? "Copied" : "Copy reply"}
              </button>
            </div>
            <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-gray-200">{reply}</p>
            <div className="mt-8 rounded-2xl border border-gray-800 p-5 text-sm leading-6 text-gray-400">
              Check names, order facts, refund promises, shipping estimates, and platform policy before sending.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

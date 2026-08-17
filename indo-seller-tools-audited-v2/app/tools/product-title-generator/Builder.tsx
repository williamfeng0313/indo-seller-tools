"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

function clean(parts: string[]) {
  return parts
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function Builder() {
  const [platform, setPlatform] = useState("Shopee");
  const [product, setProduct] = useState("Sepatu Wanita");
  const [brand, setBrand] = useState("");
  const [material, setMaterial] = useState("Ringan");
  const [model, setModel] = useState("Casual");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("Putih");
  const [benefit, setBenefit] = useState("Nyaman untuk Harian");
  const [audience, setAudience] = useState("Kerja dan Jalan Santai");
  const [primaryKeyword, setPrimaryKeyword] = useState("sepatu wanita casual");
  const [secondaryKeyword, setSecondaryKeyword] = useState("sepatu putih wanita");
  const [copied, setCopied] = useState("");

  const titles = useMemo(() => {
    const attribute = clean([brand, product, model, material, color, size]);
    const benefitLine = clean([attribute, benefit, audience ? `untuk ${audience}` : ""]);
    const keywordLine = clean([primaryKeyword, brand, model, material, color, benefit]);
    const compact = clean([product, model, color, size, benefit]);
    const audienceFirst = clean([product, audience ? `untuk ${audience}` : "", model, material, color]);
    const secondary = clean([secondaryKeyword, brand, material, size, benefit]);
    return Array.from(new Set([benefitLine, keywordLine, compact, audienceFirst, secondary])).filter(Boolean);
  }, [audience, benefit, brand, color, material, model, primaryKeyword, product, secondaryKeyword, size]);

  const keywords = [primaryKeyword, secondaryKeyword]
    .map((keyword) => keyword.trim().toLowerCase())
    .filter(Boolean);

  const copyTitle = async (title: string) => {
    await navigator.clipboard.writeText(title);
    setCopied(title);
    window.setTimeout(() => setCopied(""), 1500);
  };

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-black">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/tools" className="text-sm text-gray-500 hover:text-black">
            ← All tools
          </Link>
          <Link href="/id/tools/generator-judul-produk" className="text-sm underline">
            Bahasa Indonesia →
          </Link>
        </div>

        <header className="mt-10 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
            Structured title builder
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">Marketplace Product Title Builder</h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Build titles from real product attributes, then check length and keyword coverage. The
            tool is rule-based and does not claim to access marketplace search data.
          </p>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border p-6 md:p-8">
            <h2 className="text-2xl font-bold">Product attributes</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Platform</span>
                <select value={platform} onChange={(e) => setPlatform(e.target.value)} className="w-full rounded-xl border px-4 py-3">
                  <option>Shopee</option>
                  <option>TikTok Shop</option>
                  <option>Tokopedia</option>
                  <option>Lazada</option>
                </select>
              </label>
              {[
                ["Product type", product, setProduct],
                ["Brand", brand, setBrand],
                ["Model / style", model, setModel],
                ["Material / feature", material, setMaterial],
                ["Color", color, setColor],
                ["Size / variant", size, setSize],
                ["Main benefit", benefit, setBenefit],
                ["Target use / audience", audience, setAudience],
                ["Primary keyword", primaryKeyword, setPrimaryKeyword],
                ["Secondary keyword", secondaryKeyword, setSecondaryKeyword],
              ].map(([label, value, setter]) => (
                <label key={String(label)} className="block">
                  <span className="mb-2 block text-sm font-medium">{String(label)}</span>
                  <input
                    value={String(value)}
                    onChange={(e) => (setter as (value: string) => void)(e.target.value)}
                    className="w-full rounded-xl border px-4 py-3"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-black p-6 text-white md:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-400">Generated for</p>
                <h2 className="mt-1 text-2xl font-bold">{platform}</h2>
              </div>
              <p className="text-xs text-gray-400">{titles.length} unique structures</p>
            </div>

            <div className="mt-6 space-y-4">
              {titles.map((title) => {
                const lower = title.toLowerCase();
                const covered = keywords.filter((keyword) => lower.includes(keyword)).length;
                return (
                  <div key={title} className="rounded-2xl border border-gray-800 p-5">
                    <p className="leading-7">{title}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
                      <span>{title.length} characters · {covered}/{keywords.length || 0} keyword phrases included</span>
                      <button type="button" onClick={() => copyTitle(title)} className="rounded-lg border border-gray-700 px-3 py-2 text-white hover:bg-gray-900">
                        {copied === title ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-8 border-t pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">A practical title structure</h2>
            <p className="mt-5 leading-8 text-gray-700">
              Start with the product type, then add attributes that help a buyer distinguish the
              listing: brand, model, material, color, size, main benefit, and intended use. Remove
              claims that cannot be verified and avoid repeating the same keyword unnaturally.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">What this tool does not know</h2>
            <p className="mt-5 leading-8 text-gray-700">
              It does not know live search volume, marketplace ranking rules, category limits, or
              whether a claim is legally permitted. Check the final title against the current
              platform policy and your actual product information.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

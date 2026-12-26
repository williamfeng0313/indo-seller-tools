"use client";
import { useEffect, useState } from "react";
import { entries, groups } from "./resources";
import s from "./Directory.module.css";

const key = "ist.saved.v1";
export default function Directory({ id = false }: { id?: boolean }) {
  const tr = (en: string, bahasa: string) => id ? bahasa : en;
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState(-1);
  const [saved,setSaved] = useState<string[]>([]);
  const [temporary,setTemporary] = useState(false);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(list)) setSaved(entries.filter(e => list.includes(e.url)).map(e => e.url));
    } catch { setTemporary(true); }
  }, []);
  function toggle(url: string) {
    const next = saved.includes(url) ? saved.filter(v => v !== url) : [...saved,url];
    setSaved(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { setTemporary(true); }
  }
  const results = entries.filter(e => {
    if (category === -2 && !saved.includes(e.url)) return false;
    if (category >= 0 && category !== e.g) return false;
    const keywords = [e.en,e.id,e.url,e.local,e.tags,...groups[e.g],e.url.startsWith("/") ? "calculator kalkulator tools" : ""].join(" ").toLowerCase();
    return query.trim().toLowerCase().split(/\s+/).every(q => keywords.includes(q));
  });
  return <div className={s.hub} id="tools">
    <div className={s.inner}>
      <nav className={s.nav} aria-label={tr("Main","Utama")}>
        <a href={id?"/id":"/"} className={s.brand}><b>IS</b>Indo Seller Tools</a>
        <a href="#discount-limit">{tr("Discount planner","Batas diskon")}</a>
        <a href="/blog">{tr("Guides","Panduan")}</a>
        <a href={id?"/":"/id"} lang={id?"en":"id"}>{tr("Bahasa Indonesia","English")} ⇄</a>
      </nav>
      <header className={s.hero}>
        <div><small>INDONESIA &nbsp; / &nbsp; SELLER HUB</small>
        <h1>{tr("Seller tools & marketplace links","Tools & tautan seller Indonesia")}</h1>
        <p>{tr("Manage your store, price products and plan your next campaign.","Kelola toko, tentukan harga jual, dan rencanakan promo.")}</p></div>
        <label className={s.search}>
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label={tr("Search tools and sites","Cari tools dan situs")} placeholder={tr("Search Shopee, fees, shipping…","Cari Shopee, biaya, ongkir…")} />
        </label>
      </header>
      <div className={s.panel}>
        <aside>
          {[[tr("All resources","Semua"),-1],[tr("★ Saved","★ Favorit"),-2],...groups.map((g,i)=>[g[Number(id)],i])].map(([label,n])=>
            <button key={n} type="button" aria-pressed={category===n} onClick={()=>setCategory(Number(n))}>{label}<span>{n===-1?entries.length:n===-2?saved.length:entries.filter(e=>e.g===n).length}</span></button>)}
        </aside>
        <div className={s.list}>
          <div className={s.status}><span aria-live="polite">{results.length} {tr("resources","hasil")}</span>
          <span>{temporary?tr("Saved for this session","Favorit sementara"):tr("★ Saved on this browser","★ Disimpan di browser ini")}</span></div>
          {groups.map((group,i)=>{
            const items=results.filter(e=>e.g===i);
            if (!items.length) return null;
            return <section key={i}><h2>{group[Number(id)]}</h2><div className={s.grid}>
              {items.map(e=>{
                const url=id && e.local?e.local:e.url;
                const external=url.startsWith("https://");
                const label=tr(e.en,e.id);
                const active=saved.includes(e.url);
                return <article key={e.url}>
                  <a href={url} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined}>
                    <strong>{label} {external?"↗":"→"}</strong>
                    <span>{external?new URL(url).hostname.replace(/^www\./,""):e.url.includes("generator")?tr("Generator","Generator"):tr("Calculator","Kalkulator")}{id&&!external&&!e.local?" · EN":""}</span>
                  </a>
                  <button type="button" aria-label={tr("Save ","Simpan ")+label} aria-pressed={active} onClick={()=>toggle(e.url)}>{active?"★":"☆"}</button>
                </article>
              })}
            </div></section>
          })}
          {!results.length && <div className={s.empty}><p>{category===-2&&!saved.length?tr("Select a star to save a shortcut.","Pilih bintang untuk menyimpan favorit."):tr("No matches. Try a shorter search.","Tidak ada hasil. Coba kata lain.")}</p>
            <button type="button" onClick={()=>{setQuery("");setCategory(-1)}}>{tr("Show all","Lihat semua")}</button></div>}
          <p className={s.note}>{tr("↗ External sites open in a new tab. Check the domain before signing in.","↗ Situs eksternal terbuka di tab baru. Periksa domain sebelum masuk.")}</p>
          <div className={s.more}><a href={id?"/id/tools":"/tools"}>{tr("All tools","Semua tools")} →</a><a href="/categories/calculators">{tr("Calculators","Kalkulator")} →</a><a href="/categories/ecommerce-tools">E-commerce →</a></div>
        </div>
      </div>
    </div>
  </div>
}

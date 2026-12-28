"use client";
import { useEffect, useState, useRef } from "react";
import { entries, groups } from "./resources";
import s from "./Directory.module.css";

import { HubIcon, ResourceIcon, type IconName } from "./HubIcon";
const navIcons: IconName[] = ["all","star","shop","price","research","ads","live","ship"];
const key = "ist.saved.v1";
export default function Directory({ id = false }: { id?: boolean }) {
  const tr = (en: string, bahasa: string) => id ? bahasa : en;
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState(-1);
  const [saved,setSaved] = useState<string[]>([]);
  const [temporary,setTemporary] = useState(false);
  useEffect(() => {
    function syncSaved(){
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(list)) setSaved(entries.filter(e => list.some(url=>typeof url==="string"&&url.replace(/-live-(roi|margin)-calculator$/,"-live-profit-calculator")===e.url)).map(e => e.url));
    } catch { setTemporary(true); }
  }
    const task=window.setTimeout(syncSaved,0);
    window.addEventListener("storage",syncSaved);
    return ()=>{window.clearTimeout(task);window.removeEventListener("storage",syncSaved)};
  }, []);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function focusSearch(e: KeyboardEvent) {
      if (e.key !== "/" || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented || e.isComposing) return;
      if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest("input,textarea,select"))) return;
      e.preventDefault();
      search.current?.focus();
    }
    window.addEventListener("keydown",focusSearch);
    return () => window.removeEventListener("keydown",focusSearch);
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
  return <div className={s.hub} lang={id?"id":"en"} id="tools">
    <div className={s.inner}>
      <nav className={s.nav} aria-label={tr("Main","Utama")}>
        <a href={id?"/id":"/"} className={s.brand}><b>IS</b>Indo Seller Tools</a>
        <a style={{color:"#067450",fontWeight:750}} href={id?"/id/tools/ai-seller-advisor":"/tools/ai-seller-advisor"}>AI Seller Advisor</a>
        <a href={(id?"/id":"")+"/tools/ai-seller-advisor#account"}>{tr("Sign in / Register","Masuk / Daftar")}</a>
        <a href="#discount-limit">{tr("Discount planner","Batas diskon")}</a>
        <a href="/blog">{tr("Seller guides","Panduan (EN)")}</a>
        <a href="/zh" lang="zh-Hans" title="印尼电商卖家服务">中文</a>
        <a href={id?"/":"/id"} lang={id?"en":"id"}><HubIcon name="globe" size={16}/>{tr("Bahasa Indonesia","English")}</a>
      </nav>
      <header className={s.hero}>
        <div><small>SELLER HUB &nbsp; / &nbsp; ID</small>
        <h1>{tr("Seller tools & shortcuts","Tools & tautan seller Indonesia")}</h1>
        <p>{entries.length} {tr("resources across 6 categories","pilihan dalam 6 kategori")}</p></div>
        <label className={s.search}>
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input ref={search} aria-keyshortcuts="/" type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label={tr("Search tools and sites","Cari tools dan situs")} placeholder={tr("Search Shopee, fees, shipping…","Cari Shopee, biaya, ongkir…")} />
        {!query && <kbd aria-hidden="true">/</kbd>}</label>
      </header>
      <div className={s.panel}>
        <aside>
          {[[tr("All resources","Semua"),-1],[tr("Saved","Favorit"),-2],...groups.map((g,i)=>[g[Number(id)],i])].map(([label,n],i)=>
            <button key={n} type="button" aria-pressed={category===n} onClick={()=>setCategory(Number(n))}><HubIcon name={navIcons[i]}/>{label}<span>{n===-1?entries.length:n===-2?saved.length:entries.filter(e=>e.g===n).length}</span></button>)}
        </aside>
        <div className={s.list}>
          <div aria-live="polite" className={query||category!==-1||temporary?s.status:"sr-only"}>
            <span>{results.length} {tr("resources","hasil")}</span>
            {temporary && <span>{tr("Saved for this session","Favorit sementara")}</span>}
            {(query||category!==-1)&&<button onClick={()=>{setQuery("");setCategory(-1)}}>{tr("Reset filters","Atur ulang")}</button>}
          </div>
          {[1,3,4,5,2,0].map(i=>{
            const group=groups[i];
            const items=results.filter(e=>e.g===i);
            if (!items.length) return null;
            return <section key={i}><div className={s.heading}><h2>{group[Number(id)]}</h2>{i===0&&<span><HubIcon name="external" size={15}/>{tr("Opens in a new tab","Buka di tab baru")}</span>}</div><div className={s.grid}>
              {items.map(e=>{
                const url=id && e.local?e.local:e.url;
                const external=url.startsWith("https://");
                const label=tr(e.en,e.id);
                const active=saved.includes(e.url);
                return <article key={e.url}>
                  <a href={url} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined}>
                    <ResourceIcon name={e.en}/><strong>{label}</strong>
                    <span>{external?new URL(url).hostname.replace(/^www\./,""):e.url.includes("generator")?"Generator":tr("Calculator","Kalkulator")}{id&&!external&&!e.local?" · EN":""}{external&&<HubIcon name="external" size={14}/>}</span>
                  </a>
                  <button type="button" aria-label={tr("Save ","Simpan ")+label} aria-pressed={active} onClick={()=>toggle(e.url)}><HubIcon name="star" size={20}/></button>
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

const icons = {
  all: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  star: "M12 2.5l3 6.3 7 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.7 2 9.8l7-1z",
  shop: "M4 10v11h16V10M2 10l2-7h16l2 7q-2 4-5 0-3 4-5 0-3 4-5 0-3 4-5 0M9 21v-6h6v6",
  price: "M4 20L20 4M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  research: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M6 11l3-3 2 3 3-3",
  ads: "M3 13V8l16-5v15L3 13zM6 14l2 7h4l-2-6M22 9v3",
  live: "M3 5h18v14H3zM10 9l5 3-5 3z",
  ship: "M2 17V5h12v12H8M14 9h4l4 5v3h-2M14 17h2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  bag: "M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3M14 12h-3a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3h-3",
  note: "M14 3v13a5 5 0 1 1-5-5M14 3c0 4 3 6 7 6",
  box: "M12 3L2 8v9l10 5 10-5V8L12 3zM2 8l10 5 10-5M12 13v9M7 5.5l10 5",
  chat: "M4 17a9 9 0 1 1 4 3l-6 2zM8 10h8M8 14h5",
  compare: "M3 7h17l-4-4M21 17H4l4 4",
  trend: "M3 18l7-7 4 4 7-10M14 5h7v7",
  pen: "M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4",
  external: "M6 18L18 6M7 6h11v11",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20"
};
export type IconName = keyof typeof icons;
export function HubIcon({name, size=19}: {name: IconName; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

export function ResourceIcon({name}: {name:string}) {
  const [color, icon]: [string,IconName] =
    name.startsWith("Tokopedia &") ? ["#142425","note"] :
    name.includes("Shopee") ? ["#e54920","bag"] :
    name.includes("Tokopedia") ? ["#11834b","shop"] :
    name.includes("TikTok") ? ["#142425","note"] :
    name.includes("Lazada") ? ["#5b42c5","box"] :
    name.includes("WhatsApp") ? ["#087c56","chat"] :
    name.includes("Canva") ? ["#087991","pen"] :
    name.includes("JNE") ? ["#25478b","ship"] :
    name.includes("Pos Indonesia") ? ["#c35418","ship"] :
    name.includes("Compare") ? ["#0b7561","compare"] :
    name.includes("profit") ? ["#0b7561","trend"] :
    name.includes("title") ? ["#376b89","pen"] : ["#0b7561","price"];
  return <i style={{backgroundColor:color}}><HubIcon name={icon} size={23}/></i>;
}

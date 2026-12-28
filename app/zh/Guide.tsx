import type {ReactNode} from "react";

const pages = [
  ["seller-tools","印尼电商运营工具","从上架到复盘，按工作环节选择工具","按选品、上架、促销和结算四个环节查找印尼卖家工具，附中印尼语对照与订单复盘清单。"],
  ["shopee-profit","印尼 Shopee 利润计算","店铺券发多少才不亏？","对比 Shopee 印尼站发券前后的单笔利润、保本价与目标利润率，区分卖家承担的折扣和平台补贴。"],
  ["tiktok-shop","印尼 TikTok Shop 卖家服务","达人佣金和广告预算怎么分？","查找印尼 TikTok Shop 卖家中心，按成交价和目标利润率测算达人佣金上限、单笔广告费与目标广告回报。"]
] as const;
const path=(i:number)=>"/zh/"+pages[i][0];
export function meta(i:number){
  const [,name,heading,description]=pages[i];
  const title=name+"｜"+heading+" | Indo Seller Tools";
  const url="https://indosellertools.com"+path(i);
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url,locale:"zh_CN",type:"article"}};
}
export function Topics({current=-1}:{current?:number}){
  return <nav aria-label="中文专题" className="my-6 grid gap-3 sm:grid-cols-3">
    {pages.map(([,name,heading],i)=>i===current?null:<a key={name} href={path(i)} className="rounded-2xl border border-emerald-900/10 bg-white p-5 hover:border-emerald-600">
      <strong className="block text-emerald-900">{name} →</strong><span className="text-sm text-slate-600">{heading}</span>
    </a>)}
  </nav>
}
export default function Guide({index,children}:{index:number;children:ReactNode}){
 const [,name,heading,description]=pages[index],url=meta(index).alternates.canonical;
 const crumbs=[["印尼电商卖家服务","https://indosellertools.com/zh"],[name,url]];
 const schema={"@context":"https://schema.org","@type":"WebPage",name,url,description,inLanguage:"zh-Hans",isPartOf:{"@type":"WebSite",name:"Indo Seller Tools",url:"https://indosellertools.com/"},breadcrumb:{"@type":"BreadcrumbList",itemListElement:crumbs.map(([name,item],i)=>({"@type":"ListItem",name,item,position:i+1}))}};
 return <main lang="zh-Hans" className="min-h-screen bg-[#f2f6f3] text-[#103c31] leading-7">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8">
    <nav className="mb-6 flex flex-wrap gap-2 text-sm"><a className="font-bold" href="/zh">印尼电商卖家服务</a> / {name}</nav>
    <header className="rounded-3xl bg-[#063d30] p-6 text-white sm:p-10">
      <a href="/" className="text-sm font-semibold text-emerald-200">Indo Seller Tools</a>
      <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{name}</h1><p className="mt-3 text-lg">{heading}</p>
    </header>
    <article className="my-6 space-y-5 [&_h2]:text-xl [&_h2]:font-bold [&_a]:font-semibold [&_a]:text-emerald-800 [&_a]:underline [&_a]:underline-offset-4">{children}</article>
    <Topics current={index}/><a href="/zh">← 返回中文工具首页</a>
  </div>
 </main>
}

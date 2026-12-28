import {Topics} from "./Guide";
import Estimate from "./Estimate";
const url="https://indosellertools.com/zh";
const title="印尼电商卖家服务｜Shopee、TikTok Shop 利润计算与卖家后台 | Indo Seller Tools";
const description="面向中文卖家的印尼电商工具导航。用印尼盾测算单笔利润、最低售价和促销空间，查找 Shopee、TikTok Shop、Tokopedia 与 Lazada 的费用工具。";
export const metadata={title,description,alternates:{canonical:url},openGraph:{title,description,url,locale:"zh_CN",siteName:"Indo Seller Tools",type:"website"}};
const tools=[
 ["Shopee 印尼站","核算平台扣费，判断店铺券是否会吃掉利润。","/tools/shopee-fee-calculator","费用计算"],
 ["TikTok Shop 印尼站","先扣达人佣金，再判断一笔订单能承担多少广告费。","/tools/tiktok-shop-profit-calculator","利润测算"],
 ["Tokopedia","比较同款商品在不同平台的成交价和费用。","/tools/tokopedia-fee-calculator","费用计算"],
 ["Lazada 印尼站","把进货、包装和卖家承担的运费计入每单成本。","/tools/lazada-fee-calculator","费用计算"]
];
const schema={"@context":"https://schema.org","@type":"CollectionPage",name:"印尼电商卖家服务",url,description,inLanguage:"zh-Hans",isPartOf:{"@type":"WebSite",name:"Indo Seller Tools",alternateName:"IndoSellerTools",url:"https://indosellertools.com/"},mainEntity:{"@type":"ItemList",itemListElement:tools.map(([name,description,path],i)=>({"@type":"ListItem",name,description,position:i+1,url:new URL(path,url).href}))}};
export default function Chinese(){
 return <main lang="zh-Hans" className="min-h-screen bg-[#f2f6f3] text-[#103c31] leading-7">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8">
   <nav className="mb-6 flex flex-wrap items-center gap-4 text-sm"><a className="mr-auto font-bold" href="/">Indo Seller Tools</a><a href="/" lang="en">English</a><a href="/id" lang="id">Bahasa Indonesia</a></nav>
   <header className="rounded-3xl bg-[#063d30] p-6 text-white sm:p-10">
    <h1 className="text-3xl font-bold sm:text-4xl">印尼电商卖家服务</h1>
    <p className="my-5 max-w-2xl text-emerald-50">在印尼开店，一单到底赚多少？Indo Seller Tools 提供免费的中文利润计算器、平台费用工具和卖家后台入口。无需注册，输入订单金额就能算出最低售价。</p>
    <div className="flex flex-wrap items-center gap-5"><a className="rounded-xl bg-emerald-200 px-5 py-3 font-bold text-emerald-950" href="#profit">测算我的利润 ↓</a><a href="#platforms">平台工具</a><a href="#centers">卖家后台</a></div>
   </header>
   <Topics/><Estimate/>
   <article className="mb-8 space-y-3 px-2">
    <h2 className="text-xl font-bold">卖 10 万印尼盾，能赚多少？</h2>
    <p>以一笔 Rp 100.000 的订单为例，进货 Rp 50.000，包装和运费 Rp 5.000，广告 Rp 5.000。假设平台费率为 10%、达人佣金率为 5%，两项合计扣除 Rp 15.000。剩下的利润是 Rp 25.000，销售利润率为 25%。</p>
    <p>如果再发一张卖家承担的 Rp 5.000 优惠券，按相同费率计算，利润降至 Rp 20.750，利润率约为 21.84%。如果目标是 25%，这张券就超出了预算。</p>
    <p className="rounded-xl bg-emerald-100 p-4 font-medium">最低售价 =（进货成本 + 每单固定支出 + 每单广告费）÷（1 − 平台费率 − 达人佣金率 − 目标利润率）</p>
   </article>
   <h2 id="platforms" className="text-xl font-bold">按平台选择卖家工具</h2>
   <div className="my-5 grid gap-4 sm:grid-cols-2">{tools.map(([name,desc,path,label])=><a key={path} href={path} className="rounded-2xl border border-emerald-900/10 bg-white p-5 hover:border-emerald-600"><h3 className="font-bold">{name}</h3><p className="my-2 text-slate-600">{desc}</p><span className="font-medium text-emerald-800">{label}（英文） →</span></a>)}</div>
   <section className="space-y-4 rounded-2xl bg-white p-6">
    <h2 id="centers" className="text-xl font-bold">印尼卖家后台在哪里登录？</h2>
    <p>已有店铺可以前往 <a className="underline" href="https://seller.shopee.co.id/">Shopee 印尼卖家中心</a> 或 <a className="underline" href="https://seller-id.tokopedia.com/">Tokopedia 与 TikTok Shop 卖家中心</a>。请在平台官方域名登录，本站无需店铺密码。</p>
    <h2 className="text-xl font-bold">需要定价或推广建议？</h2>
    <p>打开 AI Seller Advisor，选择平台和品类，查看广告费及达人佣金上限。两项上限分别计算，不能同时用满。可选 <a href="/tools/ai-seller-advisor" className="underline">英语版</a> 或 <a href="/id/tools/ai-seller-advisor" className="underline">印尼语版</a>。</p>
    <h2 className="text-xl font-bold">可以代入驻或代运营吗？</h2>
    <p>本站是独立的自助工具网站，不代办入驻、公司注册、仓储物流或店铺运营。费率以卖家后台实际结算为准。</p>
   </section>
   <footer className="flex flex-wrap gap-6 py-6 text-sm"><a href="/methodology">计算方法（英文）</a><a href="/about">关于我们（英文）</a><a href="/privacy-policy">隐私政策（英文）</a></footer>
  </div>
 </main>
}

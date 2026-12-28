import Guide,{meta} from "../Guide";
export const metadata=meta(0);
const tasks=[
 ["选平台","比较同一件商品在不同平台的到手收入","Biaya layanan · 服务费","先统一成交价和进货成本，再按各店结算单填写扣费。对比单笔利润，不只看费率。","/tools/marketplace-fee-comparison","平台费用对比（英语）"],
 ["做上架","把商品特征写成印尼语标题","Nama produk · 商品名称","先写商品类型，再补材质、尺寸和用途。例如蓝色 500 毫升不锈钢水杯可以写成 Botol Minum Stainless Steel 500 ml Biru。","/id/tools/generator-judul-produk","商品标题生成器（印尼语）"],
 ["报活动","确定店铺优惠券金额","Voucher toko · 店铺券","用活动前价格试算利润，再扣掉自己承担的券额。若使用结算后的成交价，别重复扣券。","/zh/shopee-profit","Shopee 发券测算（中文）"],
 ["做推广","拆分佣金与广告费","Komisi afiliasi · 达人佣金","先从成交额中留出目标利润，再看余下预算能否同时覆盖达人佣金和广告费。","/zh/tiktok-shop","TikTok Shop 推广测算（中文）"]
];
export default function Page(){return <Guide index={0}>
 <p>选择印尼电商运营工具，可以从眼前的任务开始。还没上架，先比较平台费用和商品标题。已经出单，先对账，再决定是发券还是找达人。</p>
 <div className="grid gap-4 sm:grid-cols-2">{tasks.map(([stage,title,term,body,path,label],i)=><section key={stage} className="space-y-3 rounded-2xl bg-white p-6">
   <strong className="text-sm text-emerald-700">0{i+1} · {stage}</strong><h2>{title}</h2><p className="text-sm text-slate-500">{term}</p><p>{body}</p><a href={path}>{label} →</a>
 </section>)}</div>
 <h2>第一笔订单怎么复盘？</h2>
 <ol className="list-decimal space-y-2 pl-6"><li>记录折后售价、卖家承担的运费和平台扣款，核对实际到账金额。</li><li>从到账金额扣除尚未计入的进货、包装、广告和售后费用。已经扣过的项目无需再扣。</li><li>例如到账 Rp 82.000，尚有进货 Rp 50.000、包装 Rp 3.000 和广告 Rp 7.000，单笔剩余 Rp 22.000。若折后售价为 Rp 100.000，销售利润率就是 22%。</li></ol>
 <p>可以用<a href="/zh#profit">中文单笔利润计算器</a>复核。表格里的成交价指折后售价，不是平台结算到账金额。</p>
 </Guide>}

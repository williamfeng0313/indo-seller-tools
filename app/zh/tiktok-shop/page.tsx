import Guide,{meta} from "../Guide";
import Scenario from "../Scenario";
export const metadata=meta(2);
export default function Page(){return <Guide index={2}>
 <p>印尼 TikTok Shop 卖家可以从这里<a href="https://seller-id.tokopedia.com/">进入 Tokopedia 与 TikTok Shop 卖家中心</a>。准备找达人或投广告时，先从每单收入中预留目标利润，再分配佣金和广告费。本站提供自助测算，不代办入驻或撮合达人。</p>
 <Scenario/>
 <h2>给达人 12% 的佣金，还能花多少广告费？</h2>
 <p>假设成交价 Rp 150.000，每单成本 Rp 85.000，平台费率 8%，达人佣金率 12%，目标利润率 20%。扣掉平台费 Rp 12.000、佣金 Rp 18.000 和目标利润 Rp 30.000，每单还剩 Rp 5.000 可以投广告。</p>
 <p className="rounded-xl bg-emerald-100 p-4">每单广告费上限 = 成交价 ×（1 − 平台费率 − 达人佣金率 − 目标利润率）− 每单固定成本</p>
 <h2>怎样判断投放是否达标？</h2>
 <p>广告回报率（ROAS）是广告带来的成交额除以广告支出。按上例，Rp 150.000 ÷ Rp 5.000 = 30 倍。若实际只有 15 倍，平均广告成本就达到 Rp 10.000，超过预算 Rp 5.000。</p>
 <p>只比较同一归因周期、同一批有效订单。如果部分订单没有达人佣金，建议分开测算。寄样和退货成本可先按有效成交单量分摊，再计入固定成本。</p>
 <p>需要按品类选择推广方式？试用 AI Seller Advisor 的<a href="/id/tools/ai-seller-advisor">印尼语版</a>或<a href="/tools/ai-seller-advisor">英语版</a>。</p>
 </Guide>}

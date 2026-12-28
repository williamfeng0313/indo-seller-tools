import Guide,{meta} from "../Guide";
import Scenario from "../Scenario";
export const metadata=meta(1);
export default function Page(){return <Guide index={1}>
 <p>计算印尼 Shopee 单笔利润，先用售价减去卖家承担的折扣，再扣平台费用和每单成本。想知道最多能发多少券，用原售价减去达到目标利润率的最低售价即可。</p>
 <Scenario shop/>
 <h2>为什么发一万盾的券，利润只少九千盾？</h2>
 <p>假设售价 Rp 100.000，每单固定成本 Rp 60.000，平台按折后价收取 10%。发券前平台费 Rp 10.000，利润 Rp 30.000。卖家让利 Rp 10.000 后，平台费降到 Rp 9.000，利润为 Rp 21.000，利润率约为 23.33%。</p>
 <p>如果目标利润率是 20%，最低成交价为 Rp 60.000 ÷（1 − 10% − 20%），向上取整为 Rp 85.715。因此卖家最多承担 Rp 14.285 的优惠。</p>
 <h2>平台补贴也要扣吗？</h2>
 <p>以订单结算明细为准。例如买家获得 Rp 15.000 优惠，平台补贴 Rp 10.000 且卖家只承担 Rp 5.000，就只填 Rp 5.000。若实际计费基数不同或存在封顶，请按实际扣款复核，避免把补贴重复算作成本。</p>
 <p><a href="https://seller.shopee.co.id/">进入 Shopee 印尼卖家中心</a>核对账单。涉及达人分佣时，可改用<a href="/zh#profit">带佣金的利润计算器</a>。</p>
 </Guide>}

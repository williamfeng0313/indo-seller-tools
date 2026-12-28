"use client";
import {useState} from "react";
import {advise,unitProfit} from "../../components/sellerMath";
const money=(x:number)=>"Rp "+Math.round(x).toLocaleString("id-ID");
export default function Scenario({shop=false}:{shop?:boolean}){
 const sample=shop?["100000","60000","10","20","10000"]:["150000","85000","8","20","12"];
 const [values,set]=useState(sample);
 const [price,cost,fee,target,variable]=values.map(Number);
 const valid=values.every((v,i)=>(i<2||(shop&&i===4)?/^\d+$/:/^\d+([.,]\d{1,2})?$/).test(v)&&+v<=1e10)&&(!shop||variable<price);
 const calc=valid?advise(["0",values[0],values[1],"0","0",values[2],shop?"0":values[4],values[3]]):null;
 const after=calc&&shop?unitProfit(price-variable,cost,fee):null;
 const labels=["折扣前售价（Rp）","每单固定成本（Rp）","平台综合费率（%）","目标销售利润率（%）","卖家承担券额（Rp）"];
 if(!shop){labels[0]="折后成交价（Rp）";labels[4]="达人佣金率（%）"}
 return <section className="space-y-4 rounded-3xl bg-white p-5 sm:p-8" data-clarity-mask="true">
 <div className="flex flex-wrap justify-between gap-2"><h2>{shop?"店铺券利润对比":"达人佣金与广告预算计算器"}</h2><button className="cursor-pointer underline" onClick={()=>set(sample)}>恢复示例</button></div>
 <p className="text-sm text-slate-600">示例费率不代表平台报价。固定成本包括进货、包装、卖家承担的运费{shop?"及每单广告费":"，不含广告费和达人佣金"}。金额用整数，百分比最多两位小数。</p>
 <div className="grid gap-4 sm:grid-cols-2">{labels.map((name,i)=><label key={name} className="text-sm font-semibold">{name}<input className="mt-1 block w-full rounded-xl border border-slate-300 p-3 text-base font-normal focus:outline-emerald-700" inputMode={i<2||(shop&&i===4)?"numeric":"decimal"} value={values[i]} onChange={e=>set(values.map((v,j)=>i===j?e.target.value.replace(",","."):v))}/></label>)}</div>
 {!calc?<p role="alert">请检查输入。售价和成本须为正数，券额须低于售价，各项费率与目标利润率之和须低于 100%。</p>:
 <div aria-live="polite" className="space-y-3 rounded-2xl bg-emerald-950 p-5 text-white">
 {after?<><p>发券前利润 {money(calc.profit)} → 发券后利润 {money(after.profit)}</p><strong className="block text-xl">券后利润率 {after.margin.toFixed(2)}%</strong>
 <p>保本价 {money(Math.ceil(cost*10000/(10000-Math.round(fee*100))))}，目标最低售价 {money(calc.minimum)}。</p>
 <p>{calc.discount<0?"发券前已低于目标，需提价 "+money(-calc.discount):"最多可发 "+money(calc.discount)+" 的券。"+(variable>calc.discount?"当前券额超出 "+money(variable-calc.discount):"当前券额满足目标。")}</p></>:
 <><strong className="block text-xl">{calc.adCap<0?"不投广告也低于目标":"每单广告费上限 "+money(calc.adCap)}</strong>
 <p>{calc.adCap>0?"目标广告回报率（ROAS）至少 "+(Math.ceil(price*100/calc.adCap)/100).toFixed(2)+" 倍。":"当前没有付费投放空间。"}</p>
 <p>{calc.commissionCap<0?"取消佣金仍达不到目标，请复核售价与成本。":"不投广告时，达人佣金率上限为 "+calc.commissionCap+"%。不能同时用满两项上限。"}</p></>}
 </div>}
 </section>
}

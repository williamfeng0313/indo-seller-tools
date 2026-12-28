"use client";
import {useState} from "react";
import {advise} from "../../components/sellerMath";
const labels=["成交价（Rp）","进货成本（Rp）","包装、运费等固定支出（Rp）","每单广告费（Rp）","平台综合费率（%）","达人佣金率（%）","目标利润率（%）"];
const sample=["100000","50000","5000","5000","10","5","25"];
const money=(v:number)=>"Rp "+Math.round(v).toLocaleString("id-ID");
export default function Estimate(){
  const [fields,setFields]=useState(sample);
  const r=advise(["0",...fields]);
  return <section id="profit" data-clarity-mask="true" className="my-8 rounded-3xl border border-emerald-900/10 bg-white p-5 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xl font-bold">印尼电商单笔利润计算器</h2>
      <button className="cursor-pointer text-sm text-emerald-800 underline" onClick={()=>setFields(sample)}>恢复示例</button>
    </div>
    <p className="mt-3 text-sm text-slate-600">按一件商品一单计算。金额请输入不带分隔符的整数。示例费率仅用于演算，请按实际订单填写。</p>
    <div className="my-5 grid gap-4 sm:grid-cols-2">{labels.map((label,i)=>
      <label className="text-sm font-medium" key={label}>{label}
        <input className="mt-1 block w-full rounded-xl border border-slate-300 p-3 text-base tabular-nums focus:outline-emerald-700" inputMode={i<4?"numeric":"decimal"} value={fields[i]} onChange={e=>setFields(fields.map((v,j)=>i===j?e.target.value.replace(",","."):v))}/>
      </label>)}</div>
    {!r?<p role="alert">请检查金额与费率。成交价和进货成本须大于零，平台费率、达人佣金率和目标利润率之和须低于 100%。</p>:
      <div aria-live="polite" className="rounded-2xl bg-emerald-950 p-5 text-white">
        <dl className="grid gap-4 sm:grid-cols-3">{[["预计单笔利润",money(r.profit)],["销售利润率",r.margin.toFixed(2)+"%"],["达到目标的最低售价",money(r.minimum)]].map(([label,v])=><div key={label}><dt className="text-sm text-emerald-200">{label}</dt><dd className="mt-1 break-words text-xl font-bold">{v}</dd></div>)}</dl>
        <p className="mt-4 border-t border-white/20 pt-3">{r.discount<0?"保持成本不变，售价还需提高 "+money(-r.discount):r.discount===0?"刚好达到目标利润率，已没有额外折扣空间。":"保持其他成本不变，店铺最多可再让利 "+money(r.discount)}</p>
      </div>}
    <p className="mt-4 text-sm text-slate-600">按两项费率都以折后成交价计费估算，利润四舍五入到整印尼盾，最低售价向上取整。如有封顶、不同计费基数或平台补贴，请对照结算单复核。输入金额只在本机计算。</p>
  </section>
}

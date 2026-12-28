export function live(values:string[]){
 if(values.length!==8||values.some(v=>!/^\d{1,10}(\.\d{1,2})?$/.test(v)))return null;
 const [price,cost,shipping,packing,fee,host,ads,orders]=values.map(Number);
 if(!price||!Number.isInteger(orders)||!orders||orders>100000||fee>100)return null;
 const revenue=price*orders;
 const fixed=host+ads;
 const unit=price-cost-shipping-packing-price*fee/100;
 const total=(price-unit)*orders+fixed;
 const profit=revenue-total;
 return {revenue,profit,margin:profit/revenue*100,roi:total?profit/total*100:null,
   breakEven:unit>0?Math.max(1,Math.ceil(fixed/unit)):unit===0&&!fixed?1:null,hostPerOrder:host/orders};
}
export function analyse(input:string){
 const lines=input.trim().replace(/^\uFEFF/,"").split(/\r?\n/);
 if(lines[0]?.toUpperCase().startsWith("SKU,")||lines[0]?.toUpperCase().startsWith("SKU\t"))lines.shift();
 if(!lines.length||lines.length>100)return null;
 const rows=lines.map((line,i)=>{
  const [sku,...fields]=line.split(/[,\t;]/).map(s=>s.trim());
  if(!sku||sku.length>80||fields.length!==5||fields.some(x=>!/^\d{1,10}(\.\d{1,2})?$/.test(x)))return {error:i+1};
  const [price,cost,extra,fee,ads]=fields.map(Number);
  if(!price||fee>100)return {error:i+1};
  const cap=price*(100-fee)/100-cost-extra;
  const profit=Math.round((cap-ads)*100)/100;
  return {sku,profit,margin:(profit/price*100).toFixed(2),cap:Math.max(0,Math.floor(cap)),error:0};
 });
 return rows;
}
export function csvCell(value:string){
 const safe=/^[=+@\-\s]/.test(value)?"'"+value:value;
 return '"'+safe.replaceAll('"','""')+'"';
}

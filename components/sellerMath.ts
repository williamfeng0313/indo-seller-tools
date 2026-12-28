export const floorPrice=(cost:number,profit:number,rate:number)=>
  Math.ceil((cost+profit)*10000/(10000-Math.round(rate*100)));

export function unitProfit(price:number,cost:number,rate:number){
  const percentageCost=price*rate/100;
  const totalCost=cost+percentageCost;
  const profit=price-totalCost;
  return {percentageCost,totalCost,profit,margin:price>0?profit*100/price:0};
}

export function advise(inputs:string[]){
  if(inputs.length!==8||inputs.some((v,i)=>!(i<5?/^[0-9]+$/:/^[0-9]+([.][0-9]{1,2})?$/).test(v)||+v>1e10))return null;
  const [budget,price,product,extra,ads,fee,affiliate,target]=inputs.map(Number);
  const rate=fee+affiliate;
  if(!price||!product||Math.round((rate+target)*100)>=10000)return null;
  const cost=product+extra+ads;
  const {profit,margin}=unitProfit(price,cost,rate);
  const minimum=floorPrice(cost,0,rate+target);
  const headroom=price*(10000-Math.round((rate+target)*100))-cost*10000;
  const adCap=Math.floor((headroom+ads*10000)/10000);
  const commissionCap=Math.floor((headroom+price*Math.round(affiliate*100))/price)/100;
  const units=Math.floor(budget/cost);
  const state=!units?"lowCapital":price<floorPrice(cost,0,rate)?"loss":price<minimum?"below":price===minimum?"floor":"ready";
  return {profit,margin,minimum,units,adCap,commissionCap,state,discount:price-minimum,price};
}

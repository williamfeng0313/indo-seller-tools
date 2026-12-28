import assert from "node:assert/strict";
import {advise,floorPrice} from "../components/sellerMath.ts";
const calc=(price,fee=10,budget=5000000)=>advise([budget,price,50000,5000,5000,fee,5,25].map(String));
assert.equal(floorPrice(60000,12000,10),80000);
assert.deepEqual(calc(100000),{price:100000,minimum:100000,profit:25000,margin:25,discount:0,adCap:5000,commissionCap:5,units:83,state:"floor"});
assert.equal(calc(110000).state,"ready");
assert.equal(calc(90000).state,"below");
assert.equal(calc(55000).state,"loss");
assert.equal(calc(100000,10,35000).state,"lowCapital");
assert.equal(calc(100000,70),null);
assert.equal(calc(0),null);
for(let i=0;i<7000;i+=7){
 const r=calc(120000,i/100);
 const exact=60000*10000/(7000-i);
 assert.equal(r.minimum,Math.ceil(exact));
}
console.log("PASS: floor, budget, commission, ads, invalid input and 1000 fee scenarios");

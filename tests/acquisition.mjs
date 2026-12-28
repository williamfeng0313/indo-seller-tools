import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {live,analyse,csvCell} from "../components/business.ts";
import ts from "typescript";
const example=["100000","55000","5000","2000","8","300000","150000","20"];
assert.deepEqual(live(example),{revenue:2000000,profit:150000,roi:150000/1850000*100,margin:7.5,breakEven:15,hostPerOrder:15000});
assert.equal(live([...example.slice(0,7),"15"]).profit,0);
assert.equal(live([...example.slice(0,7),"0"]),null);
assert.equal(live(["1",...example.slice(1)]).breakEven,null);
const line="A,100000,60000,5000,10,7000";
assert.deepEqual(analyse(line)[0],{sku:"A",profit:18000,margin:"18.00",cap:25000,error:0});
assert.equal(analyse(Array(100).fill(line).join("\n")).length,100);
assert.equal(analyse(Array(101).fill(line).join("\n")),null);
assert.equal(analyse("SKU\tprice\tcost\textra\tfee\tads\nA\t85000\t70000\t6000\t12\t3000")[0].profit,-4200);
assert.equal(analyse("B,1,2,3,101,4")[0].error,1);
assert.equal(csvCell("=2+3"),'"\'=2+3"');
const files=["tools/whatsapp-reply-generator","tools/product-title-generator","id/tools/generator-judul-produk","id/tools/balasan-whatsapp"];
for(const f of files){
 const html=readFileSync("out/"+f+".html","utf8");
 assert.doesNotMatch(html,/AI-powered|AI.generated|with AI|Terlaris 2026|Gratis Ongkir/i);
}
const redirects=readFileSync("out/_redirects","utf8"),map=readFileSync("out/sitemap.xml","utf8");
for(const shop of ["shopee","tiktok"]){
 const dest="/tools/"+shop+"-live-profit-calculator";
 assert.match(readFileSync("out"+dest+".html","utf8"),/Break-even orders/);
 for(const metric of ["roi","margin"]){
   const old=dest.replace("profit",metric);
   assert.ok(!map.includes(old)&&map.includes(dest));
   assert.ok(redirects.includes(old+" https://indosellertools.com"+dest+" 301"));
 }
}
// Exercise the client handlers with a minimal in-memory state store.
const src=readFileSync("components/SellerCopy.tsx","utf8");
const js=ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
let state=[],i=0;
const jsx=(type,props)=>({type,props});
const tool={};
const mock=name=>name==="react"?{useState(v){const k=i++;return [state[k]??v,x=>state[k]=x]}}:{jsx,jsxs:jsx};
new Function("exports","require",js)(tool,mock);
function render(name){
 i=0;
 const nodes=[];
 function walk(n){if(Array.isArray(n))n.forEach(walk);else if(n?.props){nodes.push(n);walk(n.props.children)}}
 walk(tool[name]({}));
 return tag=>nodes.filter(n=>n.type===tag).map(n=>n.props);
}
const replies=new Set();
for(let n=0;n<5;n++){
 render("Replies")("select")[0].onChange({target:{value:String(n)}});
 replies.add(render("Replies")("textarea")[0].value);
}
assert.equal(replies.size,5);
state=[];
for(const [j,value] of ["Tas Tas","Merek","X1","Hitam","tas kulit"].entries()){
 render("Titles")("input")[j].onChange({target:{value}});
}
const summary=JSON.stringify(render("Titles")("p"));
assert.match(summary,/Merek Tas X1 Hitam/);
assert.match(summary,/Missing keywords: kulit/);
console.log("Live break-even, SKU limits, CSV, templates, title diagnostics and redirects passed");

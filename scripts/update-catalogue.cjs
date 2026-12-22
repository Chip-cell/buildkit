// Merge sourced additions into the self-contained distribution without losing history.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');
let html=fs.readFileSync(file,'utf8');
const match=html.match(/(<script id="bk-embedded-data">\s*)window\.__BK_EMBEDDED__=(.*?);\s*\n/);
if(!match)throw new Error('Embedded catalogue missing');
const data=JSON.parse(match[2]);
const additions=JSON.parse(fs.readFileSync(path.join(root,'data/laptop-additions-2026-10-24.json'),'utf8'));
for(const {laptop,priceRecord} of additions){
  const index=data.laptops.findIndex(x=>x.id===laptop.id);
  if(index>=0)data.laptops[index]=laptop;else data.laptops.push(laptop);
  const old=data.prices.laptops[laptop.id];
  const history=[...old?.history||[],...priceRecord.history||[]];
  data.prices.laptops[laptop.id]={...priceRecord,history:history.filter((x,i)=>history.findIndex(y=>JSON.stringify(y)===JSON.stringify(x))===i)};
}
// Dated evidence files are applied oldest first, so the newest correction and price check win.
const dated=prefix=>fs.readdirSync(path.join(root,'data')).filter(f=>new RegExp('^'+prefix+'-\\d{4}-\\d{2}-\\d{2}\\.json$').test(f)).sort().map(f=>({day:f.slice(-15,-5),rows:JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8'))}));
const steps=[...dated('laptop-corrections').map(x=>({...x,kind:0})),...dated('price-rechecks').map(x=>({...x,kind:1}))].sort((a,b)=>a.day.localeCompare(b.day)||a.kind-b.kind);
for(const {rows} of dated('component-additions'))for(const {group,component,priceRecord} of rows){
  const list=data.components[group],at=list.findIndex(x=>x.id===component.id);if(at>=0)list[at]=component;else list.push(component);
  const old=data.prices.components[component.id],history=[...old?.history||[],...priceRecord.history||[]];
  if(!old||!(old.offers?.[0]?.priceAttemptedAt>priceRecord.offers[0].priceAttemptedAt))data.prices.components[component.id]={...priceRecord,history:history.filter((x,i)=>history.findIndex(y=>JSON.stringify(y)===JSON.stringify(x))===i)};
}
const applyPriceRechecks=require('./apply-price-rechecks.cjs');
for(const step of steps){
  if(step.kind===1){applyPriceRechecks(data,step.rows);if(!(data.prices.componentPriceLastVerified>step.day))data.prices.componentPriceLastVerified=step.day;if(!(data.prices.laptopPriceLastVerified>step.day))data.prices.laptopPriceLastVerified=step.day;continue;}
  for(const correction of step.rows){const L=data.laptops.find(x=>x.id===correction.id);if(!L)throw Error('Missing corrected record '+correction.id);Object.assign(L,correction.values);L.fieldEvidence={...L.fieldEvidence,...correction.fieldEvidence};
    if(correction.values.pn)for(const offer of [...L.offers||[],...data.prices.laptops[L.id]?.offers||[]]){if(offer.priceAttemptedAt>step.day)continue;offer.sku=correction.values.pn;offer.skuCorrectedAt=step.day;offer.skuSourceUrl=correction.fieldEvidence.pn.sourceUrl;}}
}
const ids=new Set();
for(const L of data.laptops){if(ids.has(L.id))throw new Error('Duplicate id '+L.id);ids.add(L.id);}
const offers=Object.values(data.prices.laptops).flatMap(x=>x.offers||[]);
data.laptopAudit={auditDate:steps.at(-1)?.day||'2026-10-24',finalCount:data.laptops.length,rawExactInStockRecordCount:offers.filter(o=>o.exactSkuMatch===true&&o.inStock===true&&o.linkStatus==='VERIFIED').length,exactOfferCount:offers.filter(o=>o.exactSkuMatch===true).length,sourcedConfigurations:additions.length,newSourcedConfigurations:additions.filter(x=>!x.updatesExistingRecord).length,refreshedConfigurations:additions.filter(x=>x.updatesExistingRecord).length,finderPolicy:'Observed store prices exclude owner estimates. Product-page checks and retailer listings remain distinct. All-specifications mode exposes unpriced models with All Budgets. Runtime URL and freshness checks can exclude raw offers.',generatedBy:'scripts/update-catalogue.cjs; raw evidence counts are not a claim of current checkout stock'};
html=html.replace(match[0],match[1]+'window.__BK_EMBEDDED__='+JSON.stringify(data)+';\n');
fs.writeFileSync(file,html);
console.log(data.laptops.length+' configurations; '+additions.length+' sourced additions merged.');
// Match benchmark scores again, because a correction can change which chip a laptop has.
require('./build-benchmarks.cjs');

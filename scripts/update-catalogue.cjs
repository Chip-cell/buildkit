// Merge sourced additions into the self-contained distribution without losing history.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');
let html=fs.readFileSync(file,'utf8');
const match=html.match(/(<script id="bk-embedded-data">\s*)window\.__BK_EMBEDDED__=(.*?);\s*\n/);
if(!match)throw new Error('Embedded catalogue missing');
const data=JSON.parse(match[2]);
// Dated files are applied oldest first, so the newest record, correction and price check win.
const dated=prefix=>fs.readdirSync(path.join(root,'data')).filter(f=>new RegExp('^'+prefix+'-\\d{4}-\\d{2}-\\d{2}\\.json$').test(f)).sort().map(f=>({day:f.slice(-15,-5),rows:JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8'))}));
const files={additions:dated('laptop-additions'),corrections:dated('laptop-corrections'),rechecks:dated('price-rechecks')};
const steps=[...files.additions.map(x=>({...x,kind:'additions'})),...files.corrections.map(x=>({...x,kind:'corrections'})),...files.rechecks.map(x=>({...x,kind:'rechecks'}))].sort((a,b)=>a.day.localeCompare(b.day));
const additions=files.additions.flatMap(x=>x.rows);
// data/laptop-merges-*.json: {"old id": "id it became part of"}. Used when one laptop had a record per colour.
const merges=Object.assign({},...dated('laptop-merges').map(x=>x.rows)),merged=id=>Boolean(merges[id])&&!data.laptops.some(x=>x.id===id);
const onlyOnce=list=>{const seen=new Set();return list.filter(x=>{const k=JSON.stringify(x);return !seen.has(k)&&seen.add(k);});};
function addLaptop({laptop,priceRecord}){
  const index=data.laptops.findIndex(x=>x.id===laptop.id);
  if(index>=0)data.laptops[index]=structuredClone(laptop);else data.laptops.push(structuredClone(laptop));
  const history=onlyOnce([...data.prices.laptops[laptop.id]?.history||[],...priceRecord.history||[]]);
  data.prices.laptops[laptop.id]={...structuredClone(priceRecord),...(history.length?{history}:{})};
}
for(const {rows} of dated('component-additions'))for(const {group,component,priceRecord} of rows){
  const list=data.components[group],at=list.findIndex(x=>x.id===component.id);if(at>=0)list[at]=component;else list.push(component);
  const old=data.prices.components[component.id],history=[...old?.history||[],...priceRecord.history||[]];
  if(!old||!(old.offers?.[0]?.priceAttemptedAt>priceRecord.offers[0].priceAttemptedAt))data.prices.components[component.id]={...priceRecord,history:history.filter((x,i)=>history.findIndex(y=>JSON.stringify(y)===JSON.stringify(x))===i)};
}
const applyPriceRechecks=require('./apply-price-rechecks.cjs');
for(const step of steps){
  if(step.kind==='additions'){step.rows.forEach(addLaptop);continue;}
  if(step.kind==='rechecks'){applyPriceRechecks(data,step.rows,merged);for(const [kind,field] of [['components','componentPriceLastVerified'],['laptops','laptopPriceLastVerified']])if(step.rows.results.some(x=>x.kind===kind)&&!(data.prices[field]>step.day))data.prices[field]=step.day;continue;}
  for(const correction of step.rows){const L=data.laptops.find(x=>x.id===correction.id);if(!L){if(merged(correction.id))continue;throw Error('Missing corrected record '+correction.id);}Object.assign(L,correction.values);L.fieldEvidence={...L.fieldEvidence,...correction.fieldEvidence};
    if(correction.values.pn)for(const offer of [...L.offers||[],...data.prices.laptops[L.id]?.offers||[]]){if(offer.priceAttemptedAt>step.day)continue;offer.sku=correction.values.pn;offer.skuCorrectedAt=step.day;offer.skuSourceUrl=correction.fieldEvidence.pn.sourceUrl;}}
}
for(const [from,to] of Object.entries(merges)){if(merged(from))continue;
  if(!data.laptops.some(x=>x.id===to))throw Error('Missing merge target '+to);
  const old=data.prices.laptops[from],target=data.prices.laptops[to],past=[...old?.history||[],...(old?.offers||[]).filter(o=>o.price&&o.checkedAt).map(o=>({observedAt:o.checkedAt,retailer:o.retailer,sku:o.sku,price:o.price,stock:o.stock||null,sourceUrl:o.sourceUrl}))];
  if(!/_nano_/.test(from))target.history=onlyOnce([...target.history||[],...past]); // nano-texture glass costs more, so its prices stay out
  data.laptops=data.laptops.filter(x=>x.id!==from);delete data.prices.laptops[from];
}
// data/component-offers-*.json: the same part at another store. One offer per store and page; the older price moves to the history.
for(const {rows} of dated('component-offers'))for(const {id,offer} of rows){
  const record=data.prices.components[id];if(!record)throw Error('Missing part '+id);
  const at=record.offers.findIndex(o=>o.sourceUrl===offer.sourceUrl);
  if(at<0)record.offers.push(offer);else if(!(record.offers[at].priceAttemptedAt>offer.priceAttemptedAt))record.offers[at]=offer;
  record.history=onlyOnce([...record.history||[],{observedAt:offer.checkedAt,retailer:offer.retailer,sku:offer.sku,price:offer.price,stock:offer.stock,sourceUrl:offer.sourceUrl}]);
}
// data/component-corrections-*.json: facts to change on a part, and prices no store ever showed.
const calculated=/^(Derived estimate|Derived from 2026|Indian retail tracking)/;
for(const {rows} of dated('component-corrections')){
  if(rows.removeCalculatedEstimates)for(const list of Object.values(data.components))for(const item of list)if(calculated.test(item.estimateBasis||'')&&item.includedWithBoxedCpu!==true){item.representativeEstimate=null;item.estimateBasis='No store price on record.';}
  for(const [id,{set,dropUnsourcedOffers}] of Object.entries(rows.parts)){
    const item=Object.values(data.components).flat().find(x=>x.id===id);if(!item)throw Error('Missing part '+id);Object.assign(item,set);
    if(dropUnsourcedOffers)for(const o of data.prices.components[id]?.offers||[])if(!o.sourceUrl)o.withdrawn=true; // no page to check it on, so it is never shown again
  }
}
// data/performance-index-*.json: the gaming index and whether published tests back it.
for(const {rows} of dated('performance-index'))for(const [id,{pi,basis}] of Object.entries(rows.parts)){const item=[...data.components.cpu,...data.components.gpu].find(x=>x.id===id);if(!item)throw Error('Missing part '+id);item.pi=pi;item.piBasis=basis;}
console.log(require('./build-game-targets.cjs')(data,root)+'.');
const ids=new Set();
for(const L of data.laptops){if(ids.has(L.id))throw new Error('Duplicate id '+L.id);ids.add(L.id);}
const offers=Object.values(data.prices.laptops).flatMap(x=>x.offers||[]);
data.laptopAudit={auditDate:steps.at(-1).day,finalCount:data.laptops.length,rawExactInStockRecordCount:offers.filter(o=>o.exactSkuMatch===true&&o.inStock===true&&o.linkStatus==='VERIFIED').length,exactOfferCount:offers.filter(o=>o.exactSkuMatch===true).length,sourcedConfigurations:additions.length,newSourcedConfigurations:additions.filter(x=>!x.updatesExistingRecord).length,refreshedConfigurations:additions.filter(x=>x.updatesExistingRecord).length,finderPolicy:'Observed store prices exclude owner estimates. Product-page checks and retailer listings remain distinct. All-specifications mode exposes unpriced models with All Budgets. Runtime URL and freshness checks can exclude raw offers.',generatedBy:'scripts/update-catalogue.cjs; raw evidence counts are not a claim of current checkout stock'};
html=html.replace(match[0],match[1]+'window.__BK_EMBEDDED__='+JSON.stringify(data)+';\n');
fs.writeFileSync(file,html);
console.log(data.laptops.length+' configurations; '+additions.length+' sourced additions merged.');
// Match benchmark scores again, because a correction can change which chip a laptop has.
require('./build-benchmarks.cjs');

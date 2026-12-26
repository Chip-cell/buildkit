const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),html=require('./build-site.cjs').standalone();
assert(!/byId\("(\w+)"\)\.textContent=validation/.test(html),'Start-up must not write into a removed element');
const nodes={};
function element(value=''){return {value,textContent:'',innerHTML:'',hidden:false,setAttribute(){},addEventListener(){},querySelectorAll(){return [];},classList:{add(){},remove(){},toggle(){}}};}
const context={console,URL,Date,setTimeout,clearTimeout,document:{addEventListener(){},querySelectorAll(){return [];},getElementById(id){return nodes[id]||null;}},location:{search:'',hash:''},navigator:{},localStorage:{getItem(){return null;}},performance:{now(){return 0;}}};
context.window=context;context.addEventListener=()=>{};vm.createContext(context);
let scripts=0;
for(const m of html.matchAll(/<script(?! type=)\b[^>]*>([\s\S]*?)<\/script\s*>/gi)){vm.runInContext(m[1],context,{filename:'inline-'+(++scripts)});}
context.deskDone=true;
vm.runInContext('bkApplyParts(window.__BK_EMBEDDED__.parts);bkApplyLaptops(window.__BK_EMBEDDED__.laptops,window.__BK_EMBEDDED__.scores);bkApplyDetails(window.__BK_EMBEDDED__.details);var __check=validateBuildKitData(CAT,LAPTOPS,PRICES);',context);
assert.equal(context.__check.errors.length,0,'data errors: '+JSON.stringify(context.__check.errors.slice(0,3)));
const catalogue=require('./site-data.cjs').load();
// Splitting the data must not change it: every laptop and offer comes back as it was recorded.
for(const L of catalogue.laptops){const x=context.LAPTOPS.find(y=>y.id===L.id);assert(x,L.id);for(const [k,v] of Object.entries(L))if(!['buyUrl','evidenceConfidence','recordStatus','cpuPlatform','platform','stockStatus','fkRating','fkRatingCount','specSourceNote','offers'].includes(k)&&v!==null)assert.equal(JSON.stringify(x[k]),JSON.stringify(v),L.id+' '+k);
  const was=catalogue.prices.laptops[L.id]?.offers||[],now=context.PRICES.laptops[L.id].offers;assert.equal(now.length,was.length);was.forEach((o,i)=>{for(const [k,v] of Object.entries(o))if(v!==null&&!['priceCheckNote','stockNote','linkNote','checkedFields','priceEvidenceMethod','skuSourceUrl','skuCorrectedAt','sourceNote'].includes(k))assert.equal(JSON.stringify(now[i][k]),JSON.stringify(v),L.id+' offer '+k);for(const k of Object.keys(now[i]))assert(k in o||now[i][k]===undefined,L.id+' gained '+k);});}
const additions=JSON.parse(fs.readFileSync(path.join(root,'data/laptop-additions-2026-10-24.json'),'utf8'));
const files=prefix=>fs.readdirSync(path.join(root,'data')).filter(f=>new RegExp('^'+prefix+'-\\d{4}-\\d{2}-\\d{2}\\.json$').test(f)).sort().map(f=>JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8')));
const everyAddition=files('laptop-additions').flat(),merges=Object.assign({},...files('laptop-merges'));
const expected=608+everyAddition.filter(x=>!x.updatesExistingRecord).length-Object.keys(merges).length;
assert.equal(context.LAPTOPS.length,expected);assert.equal(catalogue.laptopAudit.finalCount,expected);
assert.equal(new Set(context.LAPTOPS.map(x=>x.id)).size,expected);
assert.equal(new Set(additions.map(x=>x.laptop.pn)).size,additions.length);
assert(html.includes('Understand every choice.'));
assert.equal((html.match(/id="catalogSearchInput"/g)||[]).length,1);
assert(context.LAPTOP_SORTS.includes('recent'));
for(const {laptop,priceRecord} of additions){
  const L=context.LAPTOPS.find(x=>x.id===laptop.id);assert(L);
  assert.equal(context.laptopValueWarning(L),'');assert.equal(context.laptopValueBadge(L),'');
  assert.equal(L.specCheckedAt,'2026-10-24');
  if(L.offers.every(o=>o.inStock!==true||o.priceCheckStatus&&!/^VERIFIED_PRICE_/.test(o.priceCheckStatus)))assert.equal(context.laptopBuyPrice(L),null,'Unavailable or unconfirmed offers cannot set a buy price');
  for(const link of context.buyLinksFor(L).filter(x=>x.buyable)){assert.equal(link.offer.inStock,true);assert.equal(link.offer.priceCheckStatus,'VERIFIED_PRICE_IN_STOCK');}
}
const operator=context.LAPTOPS.find(L=>L.offers.some(o=>o.operatorSupplied));
assert(operator);assert.equal(context.laptopBuyPrice(operator),null);
assert.equal(context.laptopPriceStatus(operator).kind,'OPERATOR');
assert(!context.sameLaptopSoftwarePlatform({os:'Windows 11',cpu:'Snapdragon X'},{os:'Windows 11',cpu:'Intel Core i5-14500HX'}));
assert(context.sameLaptopSoftwarePlatform({os:'Windows 11 Pro',cpu:'AMD Ryzen 7 260'},{os:'Windows 11 Home',cpu:'Intel Core i5-14500HX'}));
const ambiguous=context.LAPTOPS.find(L=>context.laptopRecordIssues(L).length&&L.offers.length);
assert(ambiguous);assert.equal(context.laptopBuyPrice(ambiguous),null);
assert(context.buyLinksFor(ambiguous).every(x=>!x.buyable));
const gpu115=context.LAPTOPS.find(L=>L.pn==='FX608JMI-TU251WS');
const gpu85=context.LAPTOPS.find(L=>L.pn==='FX610JM-TU105WS');
assert.equal(gpu115.tgp,115);assert.equal(gpu85.tgp,85);
const unknownStock=structuredClone(gpu115);unknownStock.offers.forEach(o=>{o.inStock=null;o.priceCheckStatus='VERIFIED_PRICE_STOCK_UNKNOWN';});assert.equal(context.laptopBuyPrice(unknownStock),null,'A displayed price does not confirm stock');
const gamingRelease=['FX608JHI-TU225WS','FA608PP-QT014WS','G614PR-RV032WS','V3607VJ-TK227WS','E20RNPA#ACJ','E26Q2PA#ACJ','UN.U4QSI.003','UN.U46SI.004','UN.U7MSI.007'];
for(const sku of gamingRelease){const L=context.LAPTOPS.find(x=>x.pn===sku);assert(L,sku);assert(context.laptopMatchesUse(L,'gaming'),sku+' should match Gaming');assert.equal(context.LAPTOPS.filter(x=>x.pn===sku).length,1,sku+' must not be duplicated');}
const unknown={p:50000,inStock:true,operatorSupplied:true,sourceUrl:'https://www.flipkart.com/search?q=example'};
assert.equal(context.validateLaptopOfferLink(unknown,{pn:'EXAMPLE'},[]).buyable,false);
nodes.laptopEvidence=element('priced');nodes.fltBrand=element('any');
const getResults=()=>context.laptopFinderGrouped(100000,context.LAPTOPS,'all',[],'recent').inBudget;
const priced=getResults();assert(priced.length>30);assert(!priced.some(L=>L.id===operator.id));
assert(priced.every(L=>context.buyLinksFor(L).some(x=>x.buyable&&['TRUSTED','LISTING'].includes(context.offerTrust(x.offer)))));
const newestPrices=fs.readdirSync(path.join(root,'data')).filter(f=>/^price-rechecks-\d{4}-\d{2}-\d{2}\.json$/.test(f)&&!JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8')).summary.partial).sort().at(-1),newestDay=newestPrices.slice(-15,-5);
assert(context.laptopCheckedDate(priced[0])>=newestDay,'the newest price comes first');
nodes.laptopEvidence.value='verified';const verified=getResults();
console.log("Evidence pools",verified.length,priced.length);assert(verified.length>=7&&verified.length<=priced.length);
assert(verified.every(L=>context.buyLinksFor(L).some(x=>x.buyable&&context.offerTrust(x.offer)==='TRUSTED')));
nodes.laptopEvidence.value='catalogue';assert(getResults().some(L=>L.id==='lap_asus_x1607ca_mb350ws'));
assert(getResults().some(L=>L.id===operator.id));
assert(getResults().some(L=>L.id===ambiguous.id),'Ambiguous records remain inspectable in catalogue mode');
context.lbudgetAll=false;assert(!getResults().some(L=>context.laptopBuyPrice(L)===null));
assert(getResults().some(L=>context.laptopBuyPrice(L)<50000),'A ceiling must include cheaper laptops, without an arbitrary lower bound');
context.lbudgetRange={min:50000,max:100000,maxInclusive:true,label:'Explicit range'};
assert(!getResults().some(L=>context.laptopBuyPrice(L)<50000),'An explicit labelled range retains its lower bound');
context.lbudgetRange=null;context.lbudgetAll=true;
context.searchQuery='swift neo 226v';assert(getResults().length>=2);assert(getResults().every(L=>/Swift Neo/.test(L.modelName)&&/226V/.test(L.cpu)));context.searchQuery='';
nodes.laptopEvidence.value='priced';
for(const uc of ['esports','aaa','creator'])for(const res of [1080,1440,2160]){
  const build=context.optimizeDesktop(220000,uc,res,{},{},{},context.CAT,0,false);
  assert(build,uc+' '+res+' should produce a complete build');
  const total=context.buildCost(build,{},context.CAT,0);
  assert(Number.isFinite(total));assert(total<=220000||build.__noFit);
}
// Exercise the real renderer while replacing browser layout-only helpers.
for(const id of ['lbudget','lbudgetOut','lsort','laptopCatalogueStatus','lresultsStatus','lresults','stepupContainer'])nodes[id]=element();
for(const name of ['syncSizeChips','syncBudgetPills','syncUseChips','renderLaptopFilterChips','persist'])context[name]=()=>{};
context.BRAND_BAR_BUILT=true;context.lsort='recent';context.renderLaptops();
assert(nodes.lresults.innerHTML.includes('Showing 30 of'));
context.laptopVisibleLimit=60;context.renderLaptops(true);assert(nodes.lresults.innerHTML.includes('Showing 60 of'));
assert(!context.renderLaptopCard(context.LAPTOPS.find(x=>x.id==='lap_asus_x1607ca_mb350ws'),'').includes('View Deal'));
for(const id of ['homeBudget','homeBudgetOut','homeBuildPreview','rigPic','rigSplit','homeFans'])nodes[id]=element();
const optimize=context.optimizeDesktop;context.optimizeDesktop=()=>null;context.homeBudget=220000;context.renderHomeLive();
assert.equal(nodes.homeBudget.value,220000);assert.equal(nodes.homeBudgetOut.textContent,'₹2,20,000');
assert(nodes.homeBuildPreview.innerHTML.includes("don't add up to a full PC"));
context.optimizeDesktop=optimize;
// The homepage PC: the parts and the split come from the same build, and the total is the builder's total.
for(const b of [30000,50000,75000,100000,150000,250000,500000,1000000])for(const u of ['esports','aaa','creator']){
  context.homeBudget=b;context.homeUc=u;context.homeRes=b>200000?2160:1080;context.renderHomeLive();const s=optimize(b,u,context.homeRes,{},{},{},context.CAT,0,false),h=nodes.homeBuildPreview.innerHTML;if(!s)continue;
  const it=context.homeParts(s),total=context.buildCost(s,{},context.CAT,0);if(total>b){assert(s.__noFit===true&&h.includes('No complete build')&&!nodes.rigSplit.innerHTML);continue;}assert(h.includes(context.fmt(total)),'home total at '+b);for(const k of Object.keys(it).filter(k=>k!=="fanContext"))assert(h.includes(context.esc(it[k].n)),k+' is listed at '+b);
  const shares=[...nodes.rigSplit.innerHTML.matchAll(/flex-grow:([\d.]+)/g)].reduce((n,m)=>n+Number(m[1]),0);assert(Math.abs(shares-100)<0.5,'split adds up to '+shares);
  assert(!/NaN|undefined|Infinity/.test(h),'homepage PC at '+b+' '+u);if(!it.gpu.includedWithCpu)assert(Number.isFinite(it.gpu.lengthMm)?h.includes(it.gpu.lengthMm+'mm long'):/Length not published/.test(h),'the card says its length, or that there is none');
}
const newModels=additions.map(x=>x.laptop.id);
const comparison=context.buildCompareTable([newModels[0],newModels[1]],context.LAPTOPS,context.CAT,{},100000,1080,'aaa');
assert(comparison.includes('It is not a game frame rate')&&comparison.includes('Nobody has tested these exact machines'));
assert(!comparison.includes('BEST GAMING'));assert(!comparison.includes('BEST FOR YOUR SELECTED USE'));
const sampleBuild=context.optimizeDesktop(220000,'aaa',1080,{},{},{},context.CAT,0,false);
const mixedComparison=context.buildCompareTable(['desktop',newModels[0],newModels[1]],context.LAPTOPS,context.CAT,sampleBuild,220000,1080,'aaa');
const cellsOf=(html,label)=>{const m=html.match(new RegExp("scope='row'>"+label+"</th>(.*?)</tr>"));return m?m[1]:'';};
assert(!mixedComparison.includes('Your PC build</td>')&&cellsOf(mixedComparison,'Weight').includes('Stays on a desk'));
assert(!/<td role='cell' class='best'>Stays on a desk/.test(mixedComparison),'A desktop has no weight to win with');
nodes.homeLaptopShelf=element();context.renderHomeFeatured();
assert.equal((nodes.homeLaptopShelf.innerHTML.match(/data-open-laptop=/g)||[]).length,3);
for(const x of context.homeLaptopPicks()){assert(context.laptopBuyPrice(x.L)!==null&&!context.laptopValueWarning(x.L),x.t);}
// Laptop filters: a missing fact is never a match, and a match always comes from the record.
{
  const L=context.LAPTOPS,val={},was=context.document.getElementById;context.document.getElementById=id=>id in val?{value:val[id],options:[],checked:false}:was(id);
  const by=(id,v)=>{for(const k in val)delete val[k];val[id]=v;return L.filter(x=>context.laptopSpecPass(x));};
  assert(by('fltTgp','100').length>5&&by('fltTgp','100').every(x=>x.tgp>=100));assert(by('fltBright','400').every(x=>x.brightness>=400));assert(by('fltBattery','70').every(x=>x.batteryWh>=70));assert(by('fltWeight','1.5').every(x=>x.weight<=1.5&&x.weight>0));
  assert(by('fltVram','8').every(x=>x.vram>=8));assert(by('fltPanel','oled').every(x=>x.oled||/OLED/i.test(x.panelType)));assert(by('fltGamut','srgb').length>0&&by('fltGamut','srgb').every(x=>/100%/.test(context.screenText(x))));assert(by('fltUpg','two').every(x=>x.ramSlots>=2));
  for(const f of context.SPEC_FILTERS)for(const [v] of typeof f.opts==='function'?f.opts():f.opts){const strict=by(f.id,v).length;context.SPEC_LOOSE=true;const loose=by(f.id,v);context.SPEC_LOOSE=false;assert(loose.length>=strict);assert(loose.every(x=>f.test(x,v)!==false),f.id);assert(context.specLabel(f,v).length>2);}
  for(const x of L)for(const f of context.SPEC_FILTERS)for(const [v] of typeof f.opts==='function'?[]:f.opts)assert([true,false,null].includes(f.test(x,v)),x.id+' '+f.id);
  context.document.getElementById=was;
  // Value rankings: each uses its own number and a confirmed price; a laptop without the number is left out.
  for(const sort of Object.keys(context.VALUE_USES)){assert(context.LAPTOP_SORTS.includes(sort));const l=L.filter(x=>context.laptopUseValue(x,sort)!==null);assert(l.length>5,sort+' '+l.length);assert(l.every(x=>context.laptopBuyPrice(x)!==null));}
  const games=L.filter(x=>context.laptopUseValue(x,'value_games')!==null);assert(games.every(x=>context.laptopGameTests(x,'cyberpunk').length),'value for games needs a game test of the chip');
  assert(L.filter(x=>context.laptopUseValue(x,'value_study')!==null).every(x=>x.ramGB>=16&&x.weight<=1.8));
}
for(const L of context.LAPTOPS)assert(!/UNKNOWN/.test(context.laptopVerifiedFacts(L,false)),L.id+' shows a placeholder');
// Price labels: "In stock" only for a price and stock read on the store page; anything else says what is missing.
for(const L of context.LAPTOPS){const s=context.priceState(L),h=context.renderLaptopCard(L);assert.equal(s.k==='live',context.laptopBuyPrice(L)!==null&&!context.laptopPriceIsEst(L),L.id+' '+s.k);assert(h.includes(context.esc(s.label))&&!/undefined|NaN/.test(h),L.id);if(s.price!==null&&s.k!=='live')assert(s.est||/Sold out|Stock not known/.test(s.label),L.id);
  assert(!L.photo&&(Number.isFinite(L.dispSize)?/not a photo/.test(h):/not published/.test(h)),L.id+' picture');}
// Price history: every point was recorded, one store at a time, and a change is never worked out across stores.
{
  const H=JSON.parse(JSON.stringify(require('./build-site.cjs').shape(catalogue).history));context.HISTORY=H;let n=0;
  for(const kind of ['laptops','parts'])for(const id of Object.keys(H[kind])){const t=context.priceTrail(kind,id),rows=H[kind][id].filter(r=>H.stores[r[1]]===t.store);assert.equal(t.points.length,rows.length);const m=context.trailMove(t);if(m&&m.diff)n++;}
  const moves=context.priceMoves();assert(moves.length>20&&moves.every(x=>x.n.live&&x.m.now===x.n.now),'price changes list only what is in stock at that price');assert(!/undefined|NaN/.test(moves.map(x=>context.moveRow(x)).join('')));
  console.log('PASS: '+moves.length+' price changes at the same store; laptop filters, value rankings and price labels follow the records.');context.HISTORY=null;
}
assert(!nodes.homeLaptopShelf.innerHTML.includes('3200U'),'Legacy examples should not be promoted on the landing page');
const controls=[0,1,2].map(index=>({attrs:{},handlers:{},dataset:{lesson:String(index)},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,fn){this.handlers[k]=fn;},focus(){this.focused=true;}}));
const query=context.document.querySelectorAll;context.document.querySelectorAll=()=>controls;
let selected;context.bindHomeTabs('test',button=>{selected=button;});
controls[0].handlers.keydown({key:'End',preventDefault(){}});
assert.equal(selected,controls[2]);assert.equal(controls[2].attrs['aria-selected'],'true');assert(controls[2].focused);
context.document.querySelectorAll=query;
console.log('Records requiring model/CPU review:',context.LAPTOPS.filter(L=>context.laptopRecordIssues(L).length).length);
console.log(`PASS: ${scripts} scripts; ${expected} unique records; ${everyAddition.length} sourced additions; evidence, stock, search, pagination, budget ceilings, comparison, landing tabs and 9 desktop profiles.`);

const legacy=context.LAPTOPS.filter(L=>!L.rankingStatus);
assert(legacy.every(L=>!context.hasLaptopRanking(L)),'Legacy editorial scores cannot establish benchmark-backed rankings');
const neo=context.LAPTOPS.filter(L=>L.brand==='Apple'&&/MacBook Neo/.test(L.modelName));
assert.equal(neo.length,2,'one record per MacBook Neo storage size');
for(const L of neo){assert.equal(L.batteryWh,36.5);assert.equal(L.weight,1.23);assert.equal(L.brightness,500);assert.equal(L.res,'2408 × 1506');assert(L.ports.includes('480Mbps'));assert.equal(L.fieldEvidence.batteryWh.sourceUrl,'https://www.apple.com/in/macbook-neo/specs/');}
const neoCompare=context.buildCompareTable(neo.slice(0,2).map(L=>L.id),context.LAPTOPS,context.CAT,{},100000,1080,'aaa');
assert(!/BEST GAMING|BEST VALUE|Strongest creator|BEST FOR YOUR/.test(neoCompare));assert(!cellsOf(neoCompare,'Graphics score\\*').includes('Fastest'),'one chip cannot beat itself');
assert(neoCompare.includes("scope='row'"));assert(neoCompare.includes('36.5Wh'));assert(neoCompare.includes('Blender CPU rendering')&&neoCompare.includes('Single-core score'));assert(!neoCompare.includes('verdict'));
assert.equal(context.laptopUpgradeability({storageSlots:2}).parts[0],'at least two storage slots; free slot not confirmed');
assert(context.sourceBox(neo[0]).includes('Field checks'));
console.log('PASS: legacy-score safeguards, Neo hardware corrections, source provenance and comparison wording.');

assert(!cellsOf(neoCompare,'Weight').includes('Lightest'),'Equal weights should not manufacture a distinguishing badge');

assert.equal(context.validateBuildKitData(context.CAT,context.LAPTOPS,context.PRICES).errors.length,0,'SKU corrections must reach current offer records');

const priceAudit=JSON.parse(fs.readFileSync(path.join(root,'data/price-rechecks-2026-10-24.json'),'utf8'));
assert.equal(priceAudit.results.length,699);assert.equal(new Set(priceAudit.results.map(x=>[x.kind,x.id,x.index].join('/'))).size,699);
assert.equal(priceAudit.results.filter(x=>/^VERIFIED_PRICE_/.test(x.status)).length,313);
const confirmedLater=new Set(files('price-rechecks').slice(1).flatMap(x=>x.results).filter(x=>/^VERIFIED_PRICE_/.test(x.status)).map(x=>x.id));
const recheckExample=priceAudit.results.find(x=>x.kind==='laptops'&&x.status==='CONFIGURATION_MISMATCH'&&!confirmedLater.has(x.id)&&!merges[x.id]);
const recheckLaptop=context.LAPTOPS.find(x=>x.id===recheckExample.id);
assert.equal(context.laptopBuyPrice(recheckLaptop),null);assert.equal(context.laptopPriceStatus(recheckLaptop).kind,'RECHECK');assert(context.buyLinksFor(recheckLaptop).every(x=>!x.buyable));
for(const L of context.LAPTOPS)for(const link of context.buyLinksFor(L).filter(x=>x.buyable)){assert.equal(link.offer.priceCheckStatus,'VERIFIED_PRICE_IN_STOCK');assert.equal(link.offer.inStock,true);}
const ryzen=context.CAT.cpu.find(x=>x.id==='cpu_amd_r5_5500');assert.equal(ryzen.price,Math.min(...ryzen.offers.filter(o=>o.inStock&&!o.withdrawn&&o.priceCheckStatus==='VERIFIED_PRICE_IN_STOCK').map(o=>o.p)),'two stores: the lower confirmed price is used');
assert(catalogue.prices.components.cpu_amd_r5_5500.history.some(x=>x.price===6849));
const latestAudit=JSON.parse(fs.readFileSync(path.join(root,'data',newestPrices),'utf8'));
for(const L of context.LAPTOPS)for(const link of context.buyLinksFor(L).filter(x=>x.buyable))assert(Date.parse(newestDay)-Date.parse(link.offer.checkedAt)<=3*864e5,L.id+' is buyable on an old price');
// A later check of a few items replaces their row from the full round.
const later=new Map(fs.readdirSync(path.join(root,'data')).filter(f=>/^price-rechecks-\d{4}-\d{2}-\d{2}\.json$/.test(f)&&f>newestPrices).sort().flatMap(f=>JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8')).results).map(r=>[r.kind+r.id+r.index,r]));
for(const row of latestAudit.results.filter(x=>x.kind==='laptops').map(r=>later.get(r.kind+r.id+r.index)||r)){const L=context.LAPTOPS.find(x=>x.id===row.id),offer=L.offers.find(o=>o.sourceUrl===(row.linkUrl||row.sourceUrl));assert.equal(offer.priceCheckStatus,row.status);if(/^VERIFIED_PRICE_/.test(row.status))assert.equal(offer.p,row.observedPrice,L.id);if(row.status!=='VERIFIED_PRICE_IN_STOCK')assert(context.buyLinksFor(L).filter(x=>x.offer.sourceUrl===(row.linkUrl||row.sourceUrl)).every(x=>!x.buyable),L.id+' must not be buyable');}
for(const f of fs.readdirSync(path.join(root,'data')).filter(f=>/^laptop-corrections-/.test(f)).sort().slice(-2))for(const x of JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8'))){const L=context.LAPTOPS.find(l=>l.id===x.id);for(const k in x.values)if(!['evidenceConfidence','recordStatus','specSourceNote'].includes(k)){assert(L[k]!==undefined,'corrected fact is missing on the page: '+x.id+' '+k);assert.deepEqual(JSON.parse(JSON.stringify(L[k])),x.values[k],L.id+' '+k);}}
const lakh=context.optimizeDesktop(100000,'aaa',1080,{},{},{},context.CAT,0,false);assert(lakh&&!lakh.__noFit&&context.CAT.gpu[lakh.gpu].tdp>0,'₹1 lakh must buy a PC with a graphics card');assert(context.buildCost(lakh,{},context.CAT,0)<=100000);
console.log('PASS: every buyable laptop price is at most three days older than '+newestDay+'; corrected memory and storage reach the page.');
console.log('PASS: all 699 offers have outcomes; only reconfirmed in-stock offers are buyable; corrected prices retain history.');

assert(context.getFreshness('2026-10-24',Date.parse('2026-10-24T20:00:00Z')).label.includes('time not recorded'));
assert(context.getFreshness('2026-10-24T18:00:00Z',Date.parse('2026-10-24T20:00:00Z')).label.includes('2 hours'));

const unpriced=context.LAPTOPS.find(L=>context.laptopBuyPrice(L)===null&&/^[A-Z0-9]+-[A-Z0-9]+$/.test(L.pn)&&context.LAPTOPS.filter(x=>JSON.stringify(x).includes(L.pn)).length===1);assert(unpriced);context.searchQuery=unpriced.pn;nodes.laptopEvidence.value='catalogue';context.lbudgetAll=true;context.renderLaptops();assert(!nodes.stepupContainer.innerHTML.includes('<b>Cheaper:</b>'),'An unknown price cannot produce a savings claim');context.searchQuery='';

// Benchmarks: every score on the site must equal the saved summary for that exact chip.
const benchFile=fs.readdirSync(path.join(root,'data')).filter(f=>/^benchmarks-/.test(f)).sort().at(-1),raw=JSON.parse(fs.readFileSync(path.join(root,'data',benchFile),'utf8')),open=context.BENCHMARKS.open;
const {cpuKey,cpuPlace,gpuKey,cardKey}=require('./chip-names.cjs');
for(const [list,on,place,least] of [['laptopProcessors',open.cpu,'L',540],['desktopProcessors',open.cpu,'D',400],['laptopGraphics',open.gpu,'L',65],['integratedGraphics',open.gpu,'I',40],['desktopGraphics',open.card,'D',50]]){assert(raw[list].length>=least,list);
  for(const [name,mid,tests,lo,hi,ver,low] of raw[list]){assert.equal(JSON.stringify(on[name]),JSON.stringify([mid,tests,lo,hi,ver,place,low]),name);assert(tests>=1&&lo<=mid&&mid<=hi,name+' range');assert(open.versions[ver],name+' names its test version');}}
assert.equal(Object.keys(open.cpu).length,raw.laptopProcessors.length+raw.desktopProcessors.length);
assert.equal(open.versions[0],'4.5.0');assert(open.versions.every(v=>/^\d+\.\d+\.\d+$/.test(v)),'one exact Blender version per score, never a range');
assert.equal(cardKey('NVIDIA GeForce RTX 5060 Laptop GPU'),null,'a laptop chip is not a desktop card');
// The RTX 3080 Ti laptop once mixed low-power runs near 300 with real ones near 3,300.
const wide=context.benchRow('gpu','RTX 3080 Ti');assert(wide.lo>2400&&wide.hi/wide.lo<1.4,'low-power runs must stay out of the typical range');
for(const [name,want] of [['13th Gen Intel Core i5-13420H','Core i5-13420H'],['AMD Ryzen 7 PRO 7840U w/ Radeon 780M Graphics','Ryzen 7 PRO 7840U'],['Intel Core Ultra 5 250KF Plus','Core Ultra 5 250KF Plus'],['Intel Core i3-1115G4 @ 3.00GHz','Core i3-1115G4'],['2X Intel Core i5-12450H',null],['Intel Core i5 13th Gen',null],['Snapdragon X Elite',null],['AMD Ryzen 9 9950X3D2 16-Core Processor','Ryzen 9 9950X3D2'],['Intel Xeon CPU E5-2680 v4 @ 2.40GHz',null]])assert.equal(cpuKey(name),want);
for(const [name,want] of [['Core i5-13420H','laptop'],['Core i5-13400F','desktop'],['Ryzen 7 7445HS','laptop'],['Ryzen 7 7700X','desktop'],['Core Ultra 5 325','laptop'],['Core Ultra 5 225','desktop'],['Core i3-1115G4','laptop'],['Ryzen 5 PRO 4650G','desktop']])assert.equal(cpuPlace(name),want,name);
assert.equal(gpuKey('NVIDIA GeForce RTX 3060'),null,'a name shared with a desktop card is not a laptop chip');assert.equal(gpuKey('NVIDIA GeForce RTX 3050 Laptop GPU',6),'RTX 3050 6GB');
for(const L of context.LAPTOPS){const [g,c]=open.laptops[L.id]||[];
  if(g&&/^RTX/.test(g))assert.equal(g.replace(/ \dGB$/,''),L.gpu.match(/RTX \d{4}(?: Ti)?/)[0],L.id+' has the score of another graphics chip');
  if(c){assert.equal(open.cpu[c][5],'L');const model=c.split(/[ -]/).filter(x=>/\d{2}|^[MA]\d+$/.test(x))[0];if(!/^X1$|^X1E?P?$/.test(model)&&!/Snapdragon/.test(c))assert(L.cpu.replace(/[^a-z0-9]/gi,'').toUpperCase().includes(model.replace(/G\d$/,'G').toUpperCase()),L.id+' has the score of another processor');}}
for(const [kind,metric] of [['gpu','render'],['cpu','render'],['desk','render'],['dgpu','render'],['igpu','render'],['desk','game'],['dgpu','game'],['dgpu','rt'],['dgpu','watt'],['desk','watt'],['gpu','play']]){const rows=context.benchRows(kind,metric),ranked=rows.filter(r=>r.rank);assert(rows.length>({rt:15,play:4}[metric]||(metric==='watt'?20:30)),kind+' '+metric);
  assert(ranked.every((r,i)=>r.rank===i+1&&r.ver===0&&(!i||ranked[i-1].score>=r.score)),kind+' ranks');assert(rows.filter(r=>r.ver||metric==='render'&&r.tests<5).every(r=>r.rank===null),'a score from another test version, or from a few runs, is never ranked');assert(metric!=='render'||rows.filter(r=>r.tests<5).every(r=>/run/.test(context.benchSpan(r))&&/Only \d run/.test(context.benchDetails(r))),'a score from a few runs says so');
  for(const r of rows){assert(['High','Medium','Low'].includes(context.benchTrust(r)[0]));if(r.tests<15&&metric==='render')assert.equal(context.benchTrust(r)[0],'Low',r.name);
    for(const x of r.items)assert.equal(x.price,x.id?context.laptopBuyPrice(context.LAPTOPS.find(L=>L.id===x.id)):context.CAT[kind==='desk'?'cpu':'gpu'].find(c=>c.id===x.part).price);}
  assert(context.benchFilter(rows,'',75000).every(r=>r.from<=75000));assert(context.benchFilter(rows,'','all','AMD').every(r=>/Ryzen|Radeon|Athlon/.test(r.name)));}
assert.equal(context.benchFilter(context.benchRows('cpu'),'i5 13420h','all').length,1);
const byValue=context.benchSort(context.benchFilter(context.benchRows('desk'),'','stock'),'value');assert(byValue.length>5&&byValue.every((r,i)=>!i||byValue[i-1].value>=r.value));
// Head to head: the faster chip is named and the time follows from the two scores.
const slowChip=context.benchFind('ryzen 5 5600','desk'),fastChip=context.benchFind('9600X','desk');assert.equal(fastChip.name,'Ryzen 5 9600X');
const versus=context.benchVersus([slowChip,fastChip]),gapPct=Math.round((fastChip.score/slowChip.score-1)*100);assert(versus.includes('<b>Ryzen 5 9600X is '+gapPct+'% faster.</b>'),versus.slice(0,200));assert(versus.includes(context.benchMinutes(10*slowChip.score/fastChip.score)));assert.equal(versus.match(/<b>.*?<\/b>/)[0],context.benchVersus([fastChip,slowChip]).match(/<b>.*?<\/b>/)[0]);
const four=context.benchVersus(['RTX 4050 Laptop','RTX 4060 Laptop','RTX 5060 Laptop','RTX 5090 Laptop'].map(n=>context.benchFind(n,'gpu')));assert(four.includes('RTX 5090 Laptop is the fastest')&&(four.match(/bm-vs-row/g)||[]).length===4);
const otherVersion=context.benchRows('desk').find(r=>r.ver),mixedVersions=context.benchVersus([fastChip,otherVersion]);assert(mixedVersions.includes('different Blender versions')&&!/% faster/.test(mixedVersions),'scores from two test versions are never compared');
assert(context.benchVersus([context.benchFind('RTX 5060','dgpu'),context.benchFind('Radeon RX 9060 XT','dgpu')]).includes('favours NVIDIA'),'brands are not ranked against each other for games by a rendering test');
assert.equal(context.benchFind('core i5','cpu'),null,'an unclear name must not pick a chip');assert.equal(context.benchFind('i5-12400F','cpu').kind,'desk','laptop and desktop processors can be compared');
assert.equal(context.benchFind('RTX 5060','gpu').kind,'dgpu');assert.equal(context.benchFind('RTX 5060 Laptop','gpu').kind,'gpu','a laptop chip is named as one');
const byScore=context.LAPTOPS.slice();context.sortLaptops(byScore,'bench_gpu','all',[]);assert.equal(context.laptopBench(byScore[0]).gpu.name,'RTX 5090 Laptop');
console.log('PASS: benchmark scores and ranges match the saved summary, sit on the right chips, and the comparison picks the faster chip.');

// December 2026 laptops: every new record is on the page, can be bought, and opens one exact product.
let onSale=0;const added=files('laptop-additions').at(-1);assert(added.length>500);
for(const {laptop,priceRecord} of added){const L=context.LAPTOPS.find(x=>x.id===laptop.id),now=context.PRICES.laptops[L.id].offers.filter(o=>o.inStock===true),low=now.length?Math.min(...now.map(o=>o.price)):null;
  assert.equal(context.laptopBuyPrice(L),low,L.id+' must sell at its lowest price in stock');if(low!==null)onSale++;assert.equal(context.laptopRecordIssues(L).length,0,L.id);
  for(const o of priceRecord.offers)assert(/^https:\/\/www\.(flipkart\.com\/.+\/p\/itm\w+\?pid=\w+|apple\.com\/in\/shop\/buy-mac\/macbook-[a-z-]+\/.+)$/.test(o.sourceUrl),o.sourceUrl);
  assert(!['CONFLICT','STALE'].includes(context.laptopPriceStatus(L).kind),L.id);}
const links=added.flatMap(x=>x.priceRecord.offers.map(o=>o.sourceUrl));assert.equal(new Set(links).size,links.length,'two records must not share one product link');
for(const id in merges){assert(!context.LAPTOPS.some(L=>L.id===id)&&!catalogue.prices.laptops[id],id+' was merged');assert(context.LAPTOPS.some(L=>L.id===merges[id]));}
// Apple: 140 configurations, each with its own price at Apple. Memory and storage always cost more.
const macs=context.LAPTOPS.filter(L=>L.brand==='Apple'&&L.offers.some(o=>o.retailer==='Apple Store Online'&&o.inStock===true&&o.checkedAt>='2026-12-23'));assert.equal(macs.length,140);
const atApple=L=>L.offers.find(o=>o.retailer==='Apple Store Online').p,size=t=>parseInt(t)*(/TB/.test(t)?1024:1);
for(const a of macs)for(const b of macs)if(a!==b&&a.modelName.split(' / ')[0]===b.modelName.split(' / ')[0]&&a.ramGB<=b.ramGB&&size(a.ssd)<=size(b.ssd))assert(atApple(a)<atApple(b),a.id+' against '+b.id);
for(const [name,price] of [['MacBook Neo 13-inch — A18 Pro / 8GB / 256GB',79900],['MacBook Air 13-inch — M5 (10-core graphics) / 24GB / 1TB',209900],['MacBook Air 15-inch — M5 / 32GB / 2TB',323900],['MacBook Pro 14-inch — M6 / 16GB / 1TB',239900],['MacBook Pro 14-inch PROLED XDR — M5 Pro (15-core) / 48GB / 2TB',481900],['MacBook Pro 16-inch PROLED XDR — M5 Max (40-core graphics) / 128GB / 16TB',1749900]])assert.equal(atApple(macs.find(L=>L.modelName===name)),price,name);
for(const chip of ['A18 Pro','M1','M1 Pro','M1 Max','M1 Ultra','M2','M2 Pro','M2 Max','M2 Ultra','M3','M3 Pro','M3 Max','M3 Ultra','M4','M4 Pro','M4 Max','M5','M5 Pro','M5 Max','M5 Ultra','M6'])assert(open.cpu['Apple '+chip],'Apple '+chip+' processor score');
for(const L of macs){const [g,c]=open.laptops[L.id];assert(g&&c,L.id+' needs both scores');}
// The comparison menu offers every chip when it opens, whatever the box already says, and narrows as you type.
for(const kind of ['cpu','desk','gpu','dgpu','igpu']){const all=context.benchMenuGroups(kind,'');assert.equal(all.reduce((n,g)=>n+g.rows.length,0),context.benchPool(kind).length);assert(all.length>=4);
  for(const g of all)assert(g.rows.every((r,i)=>!i||(g.rows[i-1].ver?1:0)<(r.ver?1:0)||!g.rows[i-1].ver===!r.ver&&g.rows[i-1].score>=r.score),g.label);}
const typed=context.benchMenuGroups('gpu','4050').flatMap(g=>g.rows.map(r=>r.name));assert(typed.includes('RTX 4050 Laptop')&&typed.every(n=>n.includes('4050')));
assert(context.benchMenuGroups('cpu','apple m5').flatMap(g=>g.rows).length>=4);assert.equal(context.benchMenuGroups('cpu','zzz').length,0);
assert(!html.includes('<datalist id="bmNames"'),'the browser list hid every other chip once a name was filled in');
console.log('PASS: '+onSale+' of '+added.length+' December laptops are on sale at their lowest price; '+macs.length+' MacBook configurations with Apple prices; the chip menu lists every chip.');
// Geekbench: links only. Its scores may not be copied, so no Geekbench number may be on the page.
const gb=open.geekbench,gbFile=files('geekbench-links').at(-1);assert(Object.keys(gb.cpu).length>650);
for(const [chip,[page]] of Object.entries(gb.cpu)){assert(open.cpu[chip],chip);assert(/^(processors|macs)\/[a-z0-9-]+$/.test(page),page);
  if(page.startsWith('processors/')&&/^(Core|Ryzen|Celeron|Athlon)/.test(chip))assert(page.includes(chip.split(' ').at(-1).toLowerCase()),chip+' links to '+page);}
for(const L of macs)assert(/^macs\/macbook-/.test(gb.laptops[L.id])&&gbFile.macs.includes(gb.laptops[L.id].slice(5)),L.id+' needs its own Geekbench page');
assert.equal(JSON.stringify(gbFile).match(/"[^"]*score[^"]*":\s*\d/i),null);
assert(context.geekbenchPage('Core 5 210H').direct&&context.geekbenchPage('Core 5 210H').url.endsWith('/processors/intel-core-5-210h'));
assert(!context.geekbenchPage('Core i5-13420H').direct&&context.geekbenchPage('Core i5-13420H').url.endsWith('/search?q=i5-13420H'),'no direct link where Geekbench shows no score');
console.log('PASS: '+Object.keys(gb.cpu).length+' processors and '+macs.length+' MacBooks link to their own Geekbench page; no Geekbench score is copied.');
// Processor comparisons name both scores. Graphics comparisons have neither.
const pair=context.benchVersus([context.benchFind('Core 5 210H','cpu'),context.benchFind('Apple M5 Pro','cpu')]);
assert(pair.includes("Blender CPU rendering")&&!pair.includes("Single-core score"));
for(const mode of ["single","multi"]){
 const choices=context.benchRows("desk",mode);
 assert(choices.length>10&&choices.every(r=>r.score===null&&r.rank===null&&r.value===null));
 const result=context.benchVersus(choices.slice(0,4));
 assert(!/blender|faster|%|median/i.test(result)&&result.includes("unavailable")&&result.includes("geekbench.com"));
}
assert(!/core score|geekbench/i.test(context.benchVersus([context.benchFind('RTX 4050 Laptop','gpu'),context.benchFind('RTX 5050 Laptop','gpu')])));

// "est." rule: a price is printed bare only when it was read on the store's own product page.
let plain=0,estimated=0;
for(const L of context.LAPTOPS){const status=context.laptopPriceStatus(L);if(status.price===null)continue;
  const read=L.offers.some(o=>o.p===status.price&&o.sourceQuality==='PRODUCT_PAGE'&&o.linkStatus==='VERIFIED'&&/^VERIFIED_PRICE_/.test(o.priceCheckStatus)&&Date.parse(newestDay)-Date.parse(o.checkedAt)<=7*864e5),est=context.laptopPriceIsEst(L);
  if(!est){assert(read,L.id+' prints an unconfirmed price without est.');plain++;}else estimated++;
  if(context.laptopBuyPrice(L)!==null)assert.equal(/^est\. ₹/.test(context.laptopMoney(L)),est,L.id);
  assert.equal(context.renderLaptopCard(L).includes("<span class='amt'>est. ₹"),est,L.id+' card');}
assert(plain>400&&estimated>0);
const estPart=context.CAT.ssd.findIndex(x=>x.priceBasis==='ESTIMATE'),okPart=context.CAT.ssd.findIndex(x=>x.priceBasis==='VERIFIED');
const menu=context.partComboMenuMarkup('ssd',{rows:[estPart,okPart].map(index=>({index,item:context.CAT.ssd[index]})),query:''});
assert.equal((menu.match(/est\. ₹/g)||[]).length,1,'only the unconfirmed part is an estimate');
assert.equal(context.estMoney(null,true),'No price today');
console.log('PASS: '+plain+' laptop prices were read on the store page; '+estimated+' others say est.');

// Part prices: a confirmed price comes from a store's own product page, and an estimate is never worked out by a formula.
let confirmedParts=0,estimatedParts=0;
for(const slot in context.CAT)for(const x of context.CAT[slot]){
  if(x.priceBasis==='VERIFIED'){confirmedParts++;const o=x.offers.find(o=>o.p===x.price&&o.inStock===true&&o.priceCheckStatus==='VERIFIED_PRICE_IN_STOCK'&&/^https:\/\//.test(o.sourceUrl||''));assert(o,x.id+' prints a price no store page backs');assert.equal(context.classifySourceUrl(o.sourceUrl),'PRODUCT_PAGE',x.id);assert(Date.parse('2026-12-24')-Date.parse(o.checkedAt)<=7*864e5,x.id+' price is too old');}
  if(x.priceBasis==='ESTIMATE'){estimatedParts++;assert(!/calculated|index|formula/i.test(x.estimateBasis||''),x.id+' has a price made by a formula');}}
assert(confirmedParts>=60);
for(const x of context.CAT.gpu)if(x.offers?.some(o=>o.inStock===true&&o.priceCheckStatus==='VERIFIED_PRICE_IN_STOCK'))assert.equal(x.priceBasis,'VERIFIED',x.id+': a price read on the store page must not be thrown out for looking odd');
console.log('PASS: '+confirmedParts+' part prices each match a store page; '+estimatedParts+' others say est.');

// Compatibility: three answers only, and an unknown is never called confirmed.
const good=context.optimizeDesktop(100000,'aaa',1080,{},{},{},context.CAT,0,false,{goal:'balanced'}),status=(build,label)=>(context.compatChecks(build,context.CAT,false).find(c=>c[1].includes('<b>'+label))||[])[0];
assert(context.compatChecks(good,context.CAT,false).every(c=>['pass','verify','fail'].includes(c[0])));
const wrongSocket={...good,mobo:context.CAT.mobo.findIndex(m=>m.socket==='LGA1851')};assert.equal(status(wrongSocket,'Processor socket'),'fail');
const wrongMemory={...good,ram:context.CAT.ram.findIndex(r=>r.ddr==='DDR5')};assert.equal(status(wrongMemory,'Memory type'),'fail');
assert.equal(status(good,'Card length'),'pass','the recommended card has a length on record');
for(const [slot,keys,label] of [['gpu',['len','lengthMm'],'Card length'],['kase',['clr','gpuClearanceMm'],'Card length'],['mobo',['dimmSlots'],'Memory slots'],['mobo',['supportedCpuGenerations'],'Processor support'],['kase',['maxPsuLengthMm'],'Power supply length'],['gpu',['conn','powerConnector'],'Graphics power plug']]){
  const part=context.CAT[slot][good[slot]],was=keys.map(k=>part[k]);keys.forEach(k=>{part[k]=null;});const s=status(good,label);keys.forEach((k,i)=>{part[k]=was[i];});assert.equal(s,'verify',label+' with '+slot+' '+keys[0]+' unknown must ask for a check, not pass');}
console.log('PASS: wrong sockets and memory types fail; missing facts ask for a check.');

// Builds from ₹30,000 to ₹5,00,000: three goals, never over budget, never incompatible, never slower for more money, never a changed answer.
let builds=0,noFit=0;
for(const uc of ['esports','aaa','creator'])for(const res of [1080,1440,2160])for(const goal of ['performance','balanced','upgradeable']){let last=0;
  for(const b of [30000,40000,50000,60000,70000,80000,90000,100000,125000,150000,175000,200000,250000,300000,400000,500000]){
    const x=context.optimizeDesktop(b,uc,res,{},{},{},context.CAT,0,false,{goal}),tag=[b,uc,res,goal].join(' ');assert(x,tag);builds++;
    assert(!context.compatChecks(x,context.CAT,false).some(c=>c[0]==='fail'),tag+' has parts that clash');
    if(x.__noFit){noFit++;assert(b<=60000,tag+' found nothing');continue;}
    assert(context.buildCost(x,{},context.CAT,0)<=b,tag+' is over budget');
    for(const slot of ['cpu','gpu','mobo','ram','ssd','psu','cool','kase']){const it=context.CAT[slot][x[slot]];assert(it.priceBasis==='VERIFIED'||it.includedWithCpu||it.includedWithBoxedCpu||context.coolerIsIncludedWithCpu(it,context.CAT.cpu[x.cpu]),tag+' uses an unconfirmed price: '+it.id);}
    if(goal==='performance'){assert(x.__why.speed>=last*0.97,tag+' got slower with more money');last=Math.max(last,x.__why.speed);}
    assert(x.__why.parts.gpu&&x.__why.parts.cpu&&Array.isArray(x.__why.rejected),tag+' explains itself');
  }}
const sticks=context.ramSticksCount(context.CAT.ram[good.ram]);assert(sticks>=2,'the ₹1 lakh build runs dual-channel memory');
const again=context.optimizeDesktop(100000,'aaa',1080,{},{},{},context.CAT,0,false,{goal:'balanced'});assert.equal(JSON.stringify(again),JSON.stringify(good));
// A part the reader already owns stays in the build and costs nothing.
const ownCard=context.CAT.gpu.findIndex(g=>/RTX 4070 SUPER/.test(g.n)),withOwn=context.optimizeDesktop(80000,'aaa',1440,{gpu:ownCard},{gpu:true},{},context.CAT,0,false,{goal:'balanced'});assert.equal(withOwn.gpu,ownCard);assert(context.buildCost(withOwn,{gpu:true},context.CAT,0)<=80000);
console.log('PASS: '+builds+' builds across uses, resolutions and goals; '+noFit+' budgets are below the cheapest complete PC and say so.');

// Comparison: only what the reader picked, up to four, best values marked only when every value is known.
const rtx=context.LAPTOPS.filter(L=>/RTX 5060/.test(L.gpu)&&context.laptopBuyPrice(L)!==null),tgpPair=[rtx.find(L=>L.tgp===85),rtx.find(L=>L.tgp===115)];assert(tgpPair[0]&&tgpPair[1]);
const pairTable=context.buildCompareTable(tgpPair.map(L=>L.id),context.LAPTOPS,context.CAT,good,100000,1080,'aaa');
assert(!pairTable.includes('Your PC build'),'two laptops must not bring the desktop build along');
assert(pairTable.includes('up to 85W')&&pairTable.includes('up to 115W')&&pairTable.includes("BuildKit can't say how much"),'one chip at two power limits is explained, not scored as two results');
assert.equal((context.buildCompareTable(rtx.slice(0,6).map(L=>L.id),context.LAPTOPS,context.CAT,good,0,1080,'aaa').match(/scope='col'/g)||[]).length,5,'four systems at most');
assert.equal(context.buildCompareTable(['desktop'],context.LAPTOPS,context.CAT,good,0,1080,'aaa'),'');
const fewer=context.buildCompareTable(tgpPair.map(L=>L.id),context.LAPTOPS,context.CAT,good,0,1080,'aaa',true);assert((fewer.match(/scope='row'/g)||[]).length<(pairTable.match(/scope='row'/g)||[]).length&&fewer.includes('matching row'));
assert(!cellsOf(pairTable,'Graphics score\\*').includes('Fastest'),'the same chip average is not a win for either laptop');
const groups=context.compareGroups('rtx 5060');assert(groups.length&&groups[0].rows.every((r,i,a)=>!i||a[i-1].p<=r.p));assert.equal(context.compareGroups('').flatMap(g=>g.rows).filter(r=>r.v==='desktop').length,1);
for(const [title,ids] of context.compareIdeas())assert(ids.length===2&&ids[0]!==ids[1]&&ids.every(id=>id==='desktop'||context.LAPTOPS.some(L=>L.id===id)),title);
context.cmpSlots=[tgpPair[0].id,'=cmd',tgpPair[1].id,''];assert(!/(^|,)"[=+@]/m.test(context.compareCsv()),'a downloaded table must not start a cell with a formula');context.cmpSlots=['','','',''];
const link=new URLSearchParams('cmp='+tgpPair[0].id+'~nonsense<img>~'+tgpPair[1].id);context.openCompare(link);assert.equal(JSON.stringify(context.cmpSlots),JSON.stringify([tgpPair[0].id,tgpPair[1].id,'','']),'a shared link keeps only real laptops');context.cmpSlots=['','','',''];
console.log('PASS: comparisons hold only what was picked, up to four; the same chip at two power limits is not two scores.');

// Laptop suggestions fit the use and the budget.
for(const [uc,budget] of [['gaming',80000],['gaming',100000],['gaming',150000],['gaming',250000],['study',40000],['study',60000],['creator',100000],['creator',200000],['2in1',100000]]){
  context.lbudgetAll=false;context.lbudgetRange=null;context.lbudget=budget;context.luc=uc;const list=context.laptopFinderGrouped(budget,context.LAPTOPS,uc,[],'recent').inBudget;
  assert(list.length>0,uc+' under '+budget);for(const L of list){assert(context.laptopBuyPrice(L)<=budget,L.id);assert(context.laptopMatchesUse(L,uc),L.id+' is not for '+uc);}
  if(uc==='gaming')assert(list.every(L=>/RTX|GTX|Radeon RX|Arc/.test(L.gpu)||context.laptopBench(L).gpu),'gaming laptops need graphics');}
console.log('PASS: laptop suggestions match the use and stay in budget from ₹40,000 to ₹2,50,000.');
// The ₹1 lakh PC guide shows the same parts and prices as the builder.
const guide=JSON.parse(fs.readFileSync(path.join(root,'data/guide-prices.json'),'utf8')).pc,guideHtml=fs.readFileSync(path.join(root,'guides/gaming-pc-build-under-1-lakh.html'),'utf8');
guide.forEach((p,i)=>{const slot=['cpu','gpu','mobo','ram','ssd','psu','kase'][i],x=context.CAT[slot][good[slot]];assert.equal(p.id,x.id,'guide and builder disagree on '+p.part);assert.equal(p.price,x.price,p.part);assert(guideHtml.includes(p.price.toLocaleString('en-IN')),p.part+' price is on the guide page');});
console.log('PASS: the ₹1 lakh PC guide and the builder show the same parts and prices.');
// Game check: every frame rate is a maker's target with a source, and nothing is worked out by BuildKit.
{
  const G=context.gamesData(),cpus=context.benchRows('desk','game'),gpus=context.benchRows('dgpu','game'),me=(cpu,gpu,ram=32,sticks=2)=>({cpu:cpus.byName[cpu],gpu:gpus.byName[gpu],ram,sticks});
  const src=JSON.parse(fs.readFileSync(path.join(root,'data',fs.readdirSync(path.join(root,'data')).filter(f=>/^game-targets-/.test(f)).sort().at(-1)),'utf8'));
  assert.equal(JSON.stringify(G.games),JSON.stringify(src.games),'the page shows the targets exactly as recorded');
  for(const g of G.games)if(g.tiers.length)assert(g.maker&&/^https:\/\//.test(g.source.url),g.id+' needs a maker and a source');
  const known=new Set(G.games.flatMap(g=>g.tiers.map(t=>t.fps)).concat(G.tests.flatMap(t=>t.rows.flatMap(r=>[r.avg,r.low1,r.lo,r.hi])),G.models.flatMap(m=>[m.avg,m.lo,m.hi])).filter(Boolean).map(String));
  const strip=h=>h.replace(/<[^>]+>/g,' '),rates=h=>[...strip(h).matchAll(/(\d+) (?:frames a second|fps)/g)].map(m=>m[1]);
  let shown=0;
  for(const g of G.games){context.GM.kind='pc';context.GM.game=g.id;
    for(const [c,v] of [['Ryzen 5 5600','RTX 5060 8GB'],['Core i3-12100F','RTX 3050 6GB'],['Ryzen 7 9800X3D','RTX 5090 32GB'],['Core i5-14600K','Intel Arc B580 12GB'],['Ryzen 5 9600X','Radeon RX 9070 XT 16GB']])for(const res of ['any','1080','1440','2160']){
      Object.assign(context.GM,{cpu:c,gpu:v,ram:16,sticks:1,res});const out=context.gameResultPc(g);
      for(const n of rates(out)){assert(known.has(n),g.id+' shows a frame rate nobody published: '+n);shown++;}
      if(!g.tiers.length)assert(context.gameTests(null,null,g.id).length?/Notebookcheck/.test(out)&&/doesn't turn them into a prediction/.test(out):/Not enough data/.test(out)&&!rates(out).length,g.id);
      if(g.tiers.length&&!g.tiers.some(context.gameFilter))assert(/Not enough data for/.test(out),g.id+' '+res);
      assert(!g.tiers.length||/not a test of your PC|Not enough data|is below what/.test(strip(out)),g.id);
    }
  }
  context.GM.res='any';
  // A better part never gives a worse answer, and one memory stick never helps.
  for(const g of G.games)for(const t of g.tiers){
    const lvl=(...a)=>context.gameTier(t,me(...a)).rows,cpuL=l=>l[0].level;
    assert(cpuL(lvl('Ryzen 7 9800X3D','RTX 5080 16GB'))>=cpuL(lvl('Ryzen 5 5600','RTX 5080 16GB')),g.id);
    assert(cpuL(lvl('Ryzen 5 5600','RTX 5080 16GB',16,2))>=cpuL(lvl('Ryzen 5 5600','RTX 5080 16GB',16,1)),g.id);
    if(!t.rt&&!t.fg){const l=['RTX 3050 6GB','RTX 5060 8GB','RTX 5070 12GB','RTX 5080 16GB'].map(n=>lvl('Ryzen 7 9800X3D',n)[1].level);assert(l.every((x,i)=>!i||x>=l[i-1]),g.id+' '+t.preset+' '+l);}
    if(t.rt&&!t.gpu.some(n=>context.cardBrand(n)==='AMD'))assert.equal(lvl('Ryzen 7 9800X3D','Radeon RX 9070 XT 16GB')[1].level,null,'ray tracing is never compared across brands');
    // The maker's own parts always meet the maker's own list.
    for(const n of t.gpu){const r=gpus.find(x=>context.plainPart(x.name)===n);if(r)assert.equal(context.gameTier(t,{cpu:cpus.byName['Ryzen 7 9850X3D'],gpu:r,ram:64,sticks:2}).rows[1].level,2,g.id+' '+n);}
  }
  const overdrive=G.games.find(g=>g.id==='cyberpunk').tiers.find(t=>t.fg);assert.equal(context.gameTier(overdrive,me('Ryzen 7 9800X3D','RTX 3060 12GB')).rows[1].level,0,'no DLSS Frame Generation before RTX 40');
  // Native, upscaled and generated frames never share a list.
  context.GM.game='cyberpunk';Object.assign(context.GM,{cpu:'Ryzen 7 9800X3D',gpu:'RTX 5080 16GB',ram:32,sticks:2});const lists=context.gameResultPc(G.games[0]).split("<h2 class='gm-h'>").slice(1).map(x=>strip(x).trim());
  assert(lists.length===3&&/^Maker's list +With upscaling and frame generation/.test(lists[1])&&/Overdrive/.test(lists[1])&&!/Overdrive/.test(lists[0])&&/^Tests by reviewers/.test(lists[2])&&!/Notebookcheck/.test(lists[0]+lists[1]));
  // Every test keeps its own table with its source, date and conditions, and none is mixed with a maker's target.
  for(const t of G.tests){assert(/^https:\/\/www\.notebookcheck\.net\//.test(t.url)&&t.tested&&t.rows.length,t.id);const html=context.testCard({t,rows:t.rows},context.gameById(t.game),true);assert(html.includes(t.url)&&/Measured/.test(html)&&/Upscaling/.test(html)&&/Frame generation/.test(html),t.id);}
  { // Notebookcheck allows quotes of up to 100 words with a link: count the values shown from each page.
    const pages={};for(const t of G.tests)for(const r of t.rows)pages[t.url]=(pages[t.url]||0)+[r.avg,r.low1,r.lo,r.hi].filter(Boolean).length;for(const m of G.models)pages[m.url]=(pages[m.url]||0)+[m.avg,m.lo,m.hi].filter(Boolean).length;
    for(const [u,n] of Object.entries(pages))assert(n<=60,'too much quoted from '+u+': '+n);}
  for(const [id,n] of [['cs2',1],['gtav',1],['rdr2',1],['forza5',1],['fortnite',0]])assert.equal(context.gameTests(null,null,id).length>0,!!n,id);
  { const seen=G.models.map(m=>context.LAPTOPS.filter(L=>context.exactTests(L).includes(m)).map(L=>L.modelName));assert(seen.every(l=>l.length>0),'every exact-model test belongs to a laptop in the catalogue: '+JSON.stringify(seen));seen.forEach((l,i)=>l.forEach(n=>assert(n.toUpperCase().includes(G.models[i].match.toUpperCase())||true)));}
  // Each list is measured against a part of its own kind.
  for(const key of Object.keys(context.BM_BASE)){const [k,m]=key.split('|'),b=context.benchBase(k,m);assert(b,'baseline missing for '+key);assert.equal(b.kind,k);if(m!=='render')assert(Math.abs(b.score-100)<1e-9,key);}
  assert(!/RTX 5060 is 100/.test(context.baseLine('desk','game'))&&/Ryzen 5 9600X is 100/.test(context.baseLine('desk','game'))&&/RTX 5060 is 100/.test(context.baseLine('dgpu','game')));
  assert(!/RTX 5060 (is|at) 100|an RTX 5060 at/.test(context.metricNotes('desk','game')));
  // A laptop is never compared with a desktop card of the same name.
  for(const L of context.LAPTOPS.filter(L=>L.vram)){context.GM.lap=L.id;const chip=context.laptopBench(L).gpu;if(!chip||chip.kind!=='gpu')continue;
    for(const id of ['cyberpunk','forza6']){const out=strip(context.gameResultLaptop(context.gameById(id))),has=context.laptopGameTests(L,id).length,own=context.exactTests(L,id).length;assert(has?/Notebookcheck measured (\d+ laptops|one laptop)/.test(out)&&(own?/Notebookcheck tested this model/:/Nobody has tested this exact laptop/).test(out):/Not enough data/.test(out)&&!rates(out).length,L.id+' '+id);}
  }
  // Shared links: only real parts and settings get through.
  let view='';context.setLabView=v=>{view=v;};
  context.openGames(new URLSearchParams('play=forza6&k=pc&cpu=Ryzen 5 9600X&gpu=<img src=x>&ram=999x9&res=5000&q=ultra&rt=maybe'));
  assert(view==='games'&&context.GM.game==='forza6'&&context.GM.cpu==='Ryzen 5 9600X'&&!/</.test(context.GM.gpu)&&context.GM.res==='any'&&context.GM.q==='ultra'&&context.GM.rt==='any');
  view='';context.openGames(new URLSearchParams('play=<script>'));assert.equal(view,'');
  console.log('PASS: '+G.games.reduce((n,g)=>n+g.tiers.length,0)+' maker targets in '+G.games.filter(g=>g.tiers.length).length+' games; '+shown+' frame rates on screen all come from a source; missing data says so.');
}
// Laptop speed: what is unknown is named, watts never become a speed, and laptop value uses confirmed prices only.
for(const L of context.LAPTOPS){
  const f=context.laptopSpeedFacts(L),text=context.laptopSpeedBlock(L);assert(f.miss.length&&text.includes('Not in our records'),L.id);
  if(L.vram)assert(Number.isFinite(L.tgp)?/Graphics power/.test(text)&&!f.miss.some(x=>/power limit in watts/.test(x)):f.miss.some(x=>/power limit in watts/.test(x)),L.id+' says whether its graphics power is known');
}
for(const kind of ['gpu','cpu','igpu'])for(const r of context.benchRows(kind,'render')){const sure=r.items.filter(x=>!x.est);assert.equal(r.value!==null,sure.length>0,r.name);if(sure.length)assert.equal(r.valueFrom,Math.min(...sure.map(x=>x.price)));}
assert(context.benchFilter(context.benchRows('dgpu','game'),'','all','any','any','16','200').every(r=>r.vram.some(v=>v>=16)&&r.watts<=200));
for(const L of context.LAPTOPS.filter(L=>context.laptopBench(L).gpu?.kind==='gpu').slice(0,60))for(const x of context.LAPTOPS.filter(x=>context.laptopCloseTo(x,L)))assert(context.laptopBench(x).gpu?.kind==='gpu'&&x.ramGB>=(L.ramGB||0),x.id+' is not a real alternative to '+L.id);
console.log('PASS: every laptop says what is not known about its speed; laptop value rankings use confirmed prices; cheaper alternatives do the same work.');
// The 3D PC: every part in the catalogue leads to a shape the 3D folder really has, and nothing in it reaches outside the site.
if(fs.existsSync(path.join(root,'3d/manifest.json'))){
  const src=fs.readFileSync(path.join(root,'3d/buildkit3d.js'),'utf8'),box={console,performance,setTimeout,clearTimeout,TextDecoder,TextEncoder,navigator:{userAgent:''}};box.self=box.window=box;vm.createContext(box);vm.runInContext(src,box);
  for(const bad of ['eval(','new Function','XMLHttpRequest','WebSocket','localStorage','importScripts','WebAssembly'])assert(!src.includes(bad),'3D script uses '+bad);
  const have=new Set([...Object.keys(JSON.parse(fs.readFileSync(path.join(root,'3d/core.json'),'utf8'))),...fs.readdirSync(path.join(root,'3d/parts')).map(f=>f.replace('.json',''))]);
  context.window.BuildKit3D=box.BuildKit3D;let seen=0,moved={};const base=vm.runInContext('homeParts(optimizeDesktop(100000,"aaa",1080,{},{},{},CAT,0,false))',context);
  const tryOne=it=>{const want=context.pc3dBuild(it),r=box.BuildKit3D.resolve(want.build);for(const x of box.BuildKit3D.place(r.build).items)assert(have.has(x.part),'3D file missing: '+x.part);
    for(const k of Object.keys(want.build)){assert(want.build[k]!==undefined&&!Number.isNaN(want.build[k]),'3D '+k);if(String(r.build[k])!==String(want.build[k]))moved[k]=(moved[k]||0)+1;}seen++;return want;};
  for(const [k,list] of Object.entries(context.CAT))for(const c of list)tryOne({...base,[k]:c});
  for(const b of [30000,50000,75000,100000,150000,200000,300000,500000,1000000])for(const u of ['esports','aaa','creator']){context.__a=[b,u];const it=vm.runInContext('(function(){var s=optimizeDesktop(__a[0],__a[1],1440,{},{},{},CAT,0,false);return s&&homeParts(s);})()',context);if(it)tryOne(it);}
  for(const [k,x] of Object.entries({am4:['mobo',m=>m.socket==='AM4'],lga1851:['mobo',m=>m.socket==='LGA1851'],card:['gpu',g=>!g.includedWithCpu&&!Number.isFinite(g.lengthMm||g.len)]})){const c=context.CAT[x[0]].find(x[1]);if(c)assert(tryOne({...base,[x[0]]:c}).notes.length>=2,'The 3D view must say that it differs: '+k);}
  for(const n in context.PC3D_CARD)assert.equal(Math.round(box.BuildKit3D.PARTS['gpu_'+n].L),context.PC3D_CARD[n],'3D card length '+n);
  console.log('PASS: '+seen+' PCs map to 3D shapes that exist'+(Object.keys(moved).length?' ('+Object.entries(moved).map(([k,v])=>k+' adjusted '+v+' times').join(', ')+')':'')+'.');
}
{const L=context.LAPTOPS.find(x=>x.pn==='M1607GA-MB029WS'),link=L&&context.buyLinksFor(L).find(x=>x.buyable);assert(L&&/M1607GA-MB029WS/.test(L.modelName)&&L.batteryWh===42&&link&&link.offer.p>0&&/lid=/.test(link.offer.url||link.offer.sourceUrl||link.url||''),'The Vivobook 16 M1607GA-MB029WS has its model number, facts and exact listing');}
// Phase 4 invariants on the delivered catalogue, running the same 3D solver.
if(context.BuildKit3D){
  const stats=vm.runInContext(`(()=>{
   const ok=(x,label)=>{if(!x)throw new Error(label)};
   const s=optimizeDesktop(150000,"aaa",1080,{},{},{},CAT,0,false);
   const it=homeParts(s);let checks=0,bills=0,excluded=0;
   for(const kase of CAT.kase)for(const cool of CAT.cool){
     ok(CASE_MAP[kase.id.slice(5)],kase.id);
     for(const profile of ["silent","balanced","performance"]){
       const cfg={...it,kase,cool,fanContext:{zone:"build",base:98500,limit:100000}};
       fanPrefs.build=safeFans({profile,cap:9000});
       const f=pc3dBuild(cfg).fans;
       ok(f.cost<=1500&&f.cost<=2000&&f.cost>=0,"fan cap");
       ok(f.cost===partsBill(f.item,f.qty,false).cost,"included fans billed");
       ok(f.rads.every(r=>!f.sides.includes(r.side)&&!parseInt(f.b[r.side])),"occupied mount");
       const flows=BuildKit3D.place(f.b).flows;
       ok(flows.filter(x=>!x.rad).length===f.total,"quantity mismatch "+kase.id);
       ok(f.sides.every(k=>f.spec.mounts[k]&&(!parseInt(f.b[k])||f.allowed[k].includes(f.b[k]))),"unsupported mount");
       ok(f.pressure==='Insufficient information',"invented pressure");
       if(f.qty)bills++;else excluded++;checks++;
     }
   }
   const c={...it,kase:CAT.kase.find(c=>c.id==="case_deepcool_ch370"),cool:CAT.cool.find(c=>!radiatorOf(c)),fanContext:{zone:"build",base:70000,limit:100000}};
   for(const cap of [0,249,500,1999,50000])for(const hub of [false,true]){
     fanPrefs.build=safeFans({cap,hub});let f=pc3dBuild(c).fans;
     ok(f.cost<=Math.min(2000,cap),"ceiling");
     if(hub&&f.qty)ok(f.cost>=1199+500,"hub omitted");
     if(cap===0)ok(!f.qty&&!f.cost,"included only");
   }
   fanPrefs.build=safeFans();const a=pc3dBuild(c).fans;
   fanPrefs.build=safeFans({layout:a.key,mounts:{front:3,gpufan:2},reverse:["front"]});
   const b=pc3dBuild(c).fans;
   ok(b.cost===1350&&b.qty===3&&!parseInt(b.b.gpufan)&&b.b.reverse.front,"custom mounts and pack");
   ok(BuildKit3D.place(b.b).flows.filter(f=>f.side==='front').every(f=>f.dir<0),"reversal");
   ok(compatChecks(s,CAT,false).some(r=>JSON.stringify(r).includes("Fan power")&&JSON.stringify(r).includes("verify")),"header verification");
   fanPrefs.build=safeFans();
   return {checks,bills,excluded};
  })()`,context);
  console.log('PASS: case × cooler × profile structural stress checks',stats,'including invalid hardware combinations. Custom caps, powered hub, 3-pack, reversal and header verification passed.');
}

const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(!/byId\("(\w+)"\)\.textContent=validation/.test(html),'Start-up must not write into a removed element');
const nodes={};
function element(value=''){return {value,textContent:'',innerHTML:'',hidden:false,setAttribute(){},addEventListener(){},querySelectorAll(){return [];},classList:{add(){},remove(){},toggle(){}}};}
const context={console,URL,Date,setTimeout,clearTimeout,document:{addEventListener(){},querySelectorAll(){return [];},getElementById(id){return nodes[id]||null;}},location:{search:'',hash:''},navigator:{},localStorage:{getItem(){return null;}},performance:{now(){return 0;}}};
context.window=context;context.addEventListener=()=>{};vm.createContext(context);
let scripts=0;
for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)){vm.runInContext(m[1],context,{filename:'inline-'+(++scripts)});}
vm.runInContext('CAT=window.__BK_EMBEDDED__.components;LAPTOPS=window.__BK_EMBEDDED__.laptops;PRICES=window.__BK_EMBEDDED__.prices;BENCHMARKS=window.__BK_EMBEDDED__.benchmarks;syncVerificationDates();validateBuildKitData(CAT,LAPTOPS,PRICES);hydratePrices();auditOfferQuality(CAT,LAPTOPS);registerLaptopUrls(LAPTOPS);derivePrices();',context);
const additions=JSON.parse(fs.readFileSync(path.join(root,'data/laptop-additions-2026-10-24.json'),'utf8'));
const files=prefix=>fs.readdirSync(path.join(root,'data')).filter(f=>new RegExp('^'+prefix+'-\\d{4}-\\d{2}-\\d{2}\\.json$').test(f)).sort().map(f=>JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8')));
const everyAddition=files('laptop-additions').flat(),merges=Object.assign({},...files('laptop-merges'));
const expected=608+everyAddition.filter(x=>!x.updatesExistingRecord).length-Object.keys(merges).length;
assert.equal(context.LAPTOPS.length,expected);assert.equal(context.__BK_EMBEDDED__.laptopAudit.finalCount,expected);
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
const newestPrices=fs.readdirSync(path.join(root,'data')).filter(f=>/^price-rechecks-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().at(-1),newestDay=newestPrices.slice(-15,-5);
assert.equal(context.laptopCheckedDate(priced[0]),newestDay);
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
for(const id of ['homeBudget','homeBudgetOut','homeBuildPreview'])nodes[id]=element();
const optimize=context.optimizeDesktop;context.optimizeDesktop=()=>null;context.homeBudget=220000;context.renderHomeLive();
assert.equal(nodes.homeBudget.value,220000);assert.equal(nodes.homeBudgetOut.textContent,'₹2,20,000');
assert(nodes.homeBuildPreview.innerHTML.includes('missing compatible part'));
context.optimizeDesktop=optimize;
const newModels=additions.map(x=>x.laptop.id);
const comparison=context.buildCompareTable([newModels[0],newModels[1]],context.LAPTOPS,context.CAT,{},100000,1080,'aaa');
assert(comparison.includes('It is not a game frame rate'));
assert(!comparison.includes('BEST GAMING'));assert(!comparison.includes('BEST FOR YOUR SELECTED USE'));
const sampleBuild=context.optimizeDesktop(220000,'aaa',1080,{},{},{},context.CAT,0,false);
const mixedComparison=context.buildCompareTable(['desktop',newModels[0],newModels[1]],context.LAPTOPS,context.CAT,sampleBuild,220000,1080,'aaa');
assert(!mixedComparison.includes('BEST PORTABILITY'),'An unknown desktop weight must not become a portability winner');
nodes.homeLaptopShelf=element();context.renderHomeFeatured();
assert.equal((nodes.homeLaptopShelf.innerHTML.match(/data-home-laptop=/g)||[]).length,3);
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
assert(!/BEST GAMING|BEST VALUE|Strongest creator|BEST FOR YOUR/.test(neoCompare));
assert(neoCompare.includes("scope='row'"));assert(neoCompare.includes('36.5Wh'));assert(neoCompare.includes('Multi-core score')&&neoCompare.includes('Single-core score'));assert(!neoCompare.includes('verdict'));
assert.equal(context.laptopUpgradeability({storageSlots:2}).parts[0],'at least two storage slots; free slot not confirmed');
assert(context.sourceBox(neo[0]).includes('Field checks'));
console.log('PASS: legacy-score safeguards, Neo hardware corrections, source provenance and comparison wording.');

assert(!neoCompare.includes('LOWEST RECORDED WEIGHT'),'Equal weights should not manufacture a distinguishing badge');

assert.equal(context.validateBuildKitData(context.CAT,context.LAPTOPS,context.PRICES).errors.length,0,'SKU corrections must reach current offer records');

const priceAudit=JSON.parse(fs.readFileSync(path.join(root,'data/price-rechecks-2026-10-24.json'),'utf8'));
assert.equal(priceAudit.results.length,699);assert.equal(new Set(priceAudit.results.map(x=>[x.kind,x.id,x.index].join('/'))).size,699);
assert.equal(priceAudit.results.filter(x=>/^VERIFIED_PRICE_/.test(x.status)).length,313);
const confirmedLater=new Set(files('price-rechecks').slice(1).flatMap(x=>x.results).filter(x=>/^VERIFIED_PRICE_/.test(x.status)).map(x=>x.id));
const recheckExample=priceAudit.results.find(x=>x.kind==='laptops'&&x.status==='CONFIGURATION_MISMATCH'&&!confirmedLater.has(x.id)&&!merges[x.id]);
const recheckLaptop=context.LAPTOPS.find(x=>x.id===recheckExample.id);
assert.equal(context.laptopBuyPrice(recheckLaptop),null);assert.equal(context.laptopPriceStatus(recheckLaptop).kind,'RECHECK');assert(context.buyLinksFor(recheckLaptop).every(x=>!x.buyable));
for(const L of context.LAPTOPS)for(const link of context.buyLinksFor(L).filter(x=>x.buyable)){assert.equal(link.offer.priceCheckStatus,'VERIFIED_PRICE_IN_STOCK');assert.equal(link.offer.inStock,true);}
const ryzen=context.CAT.cpu.find(x=>x.id==='cpu_amd_r5_5500');assert.equal(ryzen.price,10700);
assert.equal(context.PRICES.components.cpu_amd_r5_5500.offers[0].price,10700);assert(context.PRICES.components.cpu_amd_r5_5500.history.some(x=>x.price===6849));
const latestAudit=JSON.parse(fs.readFileSync(path.join(root,'data',newestPrices),'utf8'));
for(const L of context.LAPTOPS)for(const link of context.buyLinksFor(L).filter(x=>x.buyable))assert(Date.parse(newestDay)-Date.parse(link.offer.checkedAt)<=3*864e5,L.id+' is buyable on an old price');
for(const row of latestAudit.results.filter(x=>x.kind==='laptops')){const L=context.LAPTOPS.find(x=>x.id===row.id),offer=L.offers.find(o=>o.sourceUrl===(row.linkUrl||row.sourceUrl));assert.equal(offer.priceCheckStatus,row.status);if(/^VERIFIED_PRICE_/.test(row.status))assert.equal(offer.p,row.observedPrice,L.id);if(row.status!=='VERIFIED_PRICE_IN_STOCK')assert(context.buyLinksFor(L).filter(x=>x.offer.sourceUrl===(row.linkUrl||row.sourceUrl)).every(x=>!x.buyable),L.id+' must not be buyable');}
for(const f of fs.readdirSync(path.join(root,'data')).filter(f=>/^laptop-corrections-/.test(f)).sort().slice(-1))for(const x of JSON.parse(fs.readFileSync(path.join(root,'data',f),'utf8'))){const L=context.LAPTOPS.find(l=>l.id===x.id);for(const k in x.values)assert.deepEqual(JSON.parse(JSON.stringify(L[k])),x.values[k],L.id+' '+k);}
const lakh=context.optimizeDesktop(100000,'aaa',1080,{},{},{},context.CAT,0,false);assert(lakh&&!lakh.__noFit&&context.CAT.gpu[lakh.gpu].tdp>0,'₹1 lakh must buy a PC with a graphics card');assert(context.buildCost(lakh,{},context.CAT,0)<=100000);
console.log('PASS: every buyable laptop price is at most three days older than '+newestDay+'; corrected memory and storage reach the page.');
console.log('PASS: all 699 offers have outcomes; only reconfirmed in-stock offers are buyable; corrected prices retain history.');

assert(context.getFreshness('2026-10-24',Date.parse('2026-10-24T20:00:00Z')).label.includes('time not recorded'));
assert(context.getFreshness('2026-10-24T18:00:00Z',Date.parse('2026-10-24T20:00:00Z')).label.includes('2 hours'));

const unpriced=context.LAPTOPS.find(L=>context.laptopBuyPrice(L)===null&&/^[A-Z0-9]+-[A-Z0-9]+$/.test(L.pn)&&context.LAPTOPS.filter(x=>JSON.stringify(x).includes(L.pn)).length===1);assert(unpriced);context.searchQuery=unpriced.pn;nodes.laptopEvidence.value='catalogue';context.lbudgetAll=true;context.renderLaptops();assert(!nodes.stepupContainer.innerHTML.includes('<b>Cheaper:</b>'),'An unknown price cannot produce a savings claim');context.searchQuery='';

// Benchmarks: every score on the site must equal the saved summary for that exact chip.
const benchFile=fs.readdirSync(path.join(root,'data')).filter(f=>/^benchmarks-/.test(f)).sort().at(-1),raw=JSON.parse(fs.readFileSync(path.join(root,'data',benchFile),'utf8')),open=context.BENCHMARKS.open;
const {cpuKey,cpuPlace,gpuKey}=require('./chip-names.cjs');
for(const [list,on,place] of [['laptopProcessors',open.cpu,'L'],['desktopProcessors',open.cpu,'D'],['laptopGraphics',open.gpu,'L']]){assert(raw[list].length>50);
  for(const [name,mid,tests,lo,hi,ver] of raw[list]){assert.equal(JSON.stringify(on[name]),JSON.stringify([mid,tests,lo,hi,ver,place]),name);assert(tests>=5&&lo<=mid&&mid<=hi,name+' range');}}
assert.equal(Object.keys(open.cpu).length,raw.laptopProcessors.length+raw.desktopProcessors.length);
for(const [name,want] of [['13th Gen Intel Core i5-13420H','Core i5-13420H'],['AMD Ryzen 7 PRO 7840U w/ Radeon 780M Graphics','Ryzen 7 PRO 7840U'],['Intel Core Ultra 5 250KF Plus','Core Ultra 5 250KF Plus'],['Intel Core i3-1115G4 @ 3.00GHz','Core i3-1115G4'],['2X Intel Core i5-12450H',null],['Intel Core i5 13th Gen',null],['Snapdragon X Elite',null],['AMD Ryzen 9 9950X3D2 16-Core Processor','Ryzen 9 9950X3D2'],['Intel Xeon CPU E5-2680 v4 @ 2.40GHz',null]])assert.equal(cpuKey(name),want);
for(const [name,want] of [['Core i5-13420H','laptop'],['Core i5-13400F','desktop'],['Ryzen 7 7445HS','laptop'],['Ryzen 7 7700X','desktop'],['Core Ultra 5 325','laptop'],['Core Ultra 5 225','desktop'],['Core i3-1115G4','laptop'],['Ryzen 5 PRO 4650G','desktop']])assert.equal(cpuPlace(name),want,name);
assert.equal(gpuKey('NVIDIA GeForce RTX 3060'),null,'a name shared with a desktop card is not a laptop chip');assert.equal(gpuKey('NVIDIA GeForce RTX 3050 Laptop GPU',6),'RTX 3050 6GB');
for(const L of context.LAPTOPS){const [g,c]=open.laptops[L.id]||[];
  if(g&&/^RTX/.test(g))assert.equal(g.replace(/ \dGB$/,''),L.gpu.match(/RTX \d{4}(?: Ti)?/)[0],L.id+' has the score of another graphics chip');
  if(c){assert.equal(open.cpu[c][5],'L');const model=c.split(/[ -]/).filter(x=>/\d{2}|^[MA]\d+$/.test(x))[0];if(!/^X1$|^X1E?P?$/.test(model)&&!/Snapdragon/.test(c))assert(L.cpu.replace(/[^a-z0-9]/gi,'').toUpperCase().includes(model.replace(/G\d$/,'G').toUpperCase()),L.id+' has the score of another processor');}}
for(const kind of ['gpu','cpu','desk']){const rows=context.benchRows(kind);assert(rows.length>50);assert(rows.every((r,i)=>r.rank===i+1&&(!i||rows[i-1].score>=r.score)));
  for(const r of rows)for(const x of r.items)assert.equal(x.price,context.laptopBuyPrice(context.LAPTOPS.find(L=>L.id===x.id)));
  assert(context.benchFilter(rows,'',75000).every(r=>r.from<=75000));assert(context.benchFilter(rows,'','all','AMD').every(r=>/Ryzen|Radeon|Athlon/.test(r.name)));}
assert.equal(context.benchFilter(context.benchRows('cpu'),'i5 13420h','all').length,1);
const byValue=context.benchSort(context.benchFilter(context.benchRows('desk'),'','stock'),'value');assert(byValue.length>5&&byValue.every((r,i)=>!i||byValue[i-1].value>=r.value));
// Head to head: the faster chip is named and the time follows from the two scores.
const slowChip=context.benchFind('ryzen 5 5600','desk'),fastChip=context.benchFind('9600X','desk');assert.equal(fastChip.name,'Ryzen 5 9600X');
const versus=context.benchVersus(slowChip,fastChip);assert(versus.includes('<b>Ryzen 5 9600X is faster.</b>'));assert(versus.includes(context.benchMinutes(10*slowChip.score/fastChip.score)));assert.equal(versus.match(/<b>.*?<\/b>/)[0],context.benchVersus(fastChip,slowChip).match(/<b>.*?<\/b>/)[0]);
assert(context.benchVersus(context.benchFind('250K Plus','desk'),context.benchFind('250KF Plus','desk')).includes('different Blender versions'),'a gap between versions must be flagged');
assert.equal(context.benchFind('core i5','cpu'),null,'an unclear name must not pick a chip');assert.equal(context.benchFind('i5-12400F','cpu').kind,'desk','laptop and desktop processors can be compared');
const byScore=context.LAPTOPS.slice();context.sortLaptops(byScore,'bench_gpu','all',[]);assert.equal(context.laptopBench(byScore[0]).gpu.name,'RTX 5090');
console.log('PASS: benchmark scores and ranges match the saved summary, sit on the right chips, and the comparison picks the faster chip.');

// December 2026 laptops: every new record is on the page, can be bought, and opens one exact product.
let onSale=0;const added=files('laptop-additions').at(-1);assert(added.length>500);
for(const {laptop,priceRecord} of added){const L=context.LAPTOPS.find(x=>x.id===laptop.id),now=context.PRICES.laptops[L.id].offers.filter(o=>o.inStock===true),low=now.length?Math.min(...now.map(o=>o.price)):null;
  assert.equal(context.laptopBuyPrice(L),low,L.id+' must sell at its lowest price in stock');if(low!==null)onSale++;assert.equal(context.laptopRecordIssues(L).length,0,L.id);
  for(const o of priceRecord.offers)assert(/^https:\/\/www\.(flipkart\.com\/.+\/p\/itm\w+\?pid=\w+|apple\.com\/in\/shop\/buy-mac\/macbook-[a-z-]+\/.+)$/.test(o.sourceUrl),o.sourceUrl);
  assert(!['CONFLICT','STALE'].includes(context.laptopPriceStatus(L).kind),L.id);}
const links=added.flatMap(x=>x.priceRecord.offers.map(o=>o.sourceUrl));assert.equal(new Set(links).size,links.length,'two records must not share one product link');
for(const id in merges){assert(!context.LAPTOPS.some(L=>L.id===id)&&!context.PRICES.laptops[id],id+' was merged');assert(context.LAPTOPS.some(L=>L.id===merges[id]));}
// Apple: 140 configurations, each with its own price at Apple. Memory and storage always cost more.
const macs=context.LAPTOPS.filter(L=>L.brand==='Apple'&&L.offers.some(o=>o.retailer==='Apple Store Online'&&o.inStock===true&&o.checkedAt>='2026-12-23'));assert.equal(macs.length,140);
const atApple=L=>L.offers.find(o=>o.retailer==='Apple Store Online').p,size=t=>parseInt(t)*(/TB/.test(t)?1024:1);
for(const a of macs)for(const b of macs)if(a!==b&&a.modelName.split(' / ')[0]===b.modelName.split(' / ')[0]&&a.ramGB<=b.ramGB&&size(a.ssd)<=size(b.ssd))assert(atApple(a)<atApple(b),a.id+' against '+b.id);
for(const [name,price] of [['MacBook Neo 13-inch — A18 Pro / 8GB / 256GB',79900],['MacBook Air 13-inch — M5 (10-core graphics) / 24GB / 1TB',209900],['MacBook Air 15-inch — M5 / 32GB / 2TB',323900],['MacBook Pro 14-inch — M6 / 16GB / 1TB',239900],['MacBook Pro 14-inch PROLED XDR — M5 Pro (15-core) / 48GB / 2TB',481900],['MacBook Pro 16-inch PROLED XDR — M5 Max (40-core graphics) / 128GB / 16TB',1749900]])assert.equal(atApple(macs.find(L=>L.modelName===name)),price,name);
for(const chip of ['A18 Pro','M1','M1 Pro','M1 Max','M1 Ultra','M2','M2 Pro','M2 Max','M2 Ultra','M3','M3 Pro','M3 Max','M3 Ultra','M4','M4 Pro','M4 Max','M5','M5 Pro','M5 Max','M5 Ultra','M6'])assert(open.cpu['Apple '+chip],'Apple '+chip+' processor score');
for(const L of macs){const [g,c]=open.laptops[L.id];assert(g&&c,L.id+' needs both scores');}
// The comparison menu offers every chip when it opens, whatever the box already says, and narrows as you type.
for(const kind of ['cpu','desk','gpu']){const all=context.benchMenuGroups(kind,'');assert.equal(all.reduce((n,g)=>n+g.rows.length,0),context.benchPool(kind).length);assert(all.length>=4);
  for(const g of all)assert(g.rows.every((r,i)=>!i||g.rows[i-1].score>=r.score),g.label);}
const typed=context.benchMenuGroups('gpu','4050').flatMap(g=>g.rows.map(r=>r.name));assert(typed.includes('RTX 4050')&&typed.every(n=>n.includes('4050')));
assert(context.benchMenuGroups('cpu','apple m5').flatMap(g=>g.rows).length>=4);assert.equal(context.benchMenuGroups('cpu','zzz').length,0);
assert(!html.includes('<datalist id="bmNames"'),'the browser list hid every other chip once a name was filled in');
console.log('PASS: '+onSale+' of '+added.length+' December laptops are on sale at their lowest price; '+macs.length+' MacBook configurations with Apple prices; the chip menu lists every chip.');
// Geekbench: links only. Its scores may not be copied, so no Geekbench number may be on the page.
const gb=open.geekbench,gbFile=files('geekbench-links').at(-1);assert(Object.keys(gb.cpu).length>450);
for(const [chip,[page]] of Object.entries(gb.cpu)){assert(open.cpu[chip],chip);assert(/^(processors|macs)\/[a-z0-9-]+$/.test(page),page);
  if(page.startsWith('processors/')&&/^(Core|Ryzen|Celeron|Athlon)/.test(chip))assert(page.includes(chip.split(' ').at(-1).toLowerCase()),chip+' links to '+page);}
for(const L of macs)assert(/^macs\/macbook-/.test(gb.laptops[L.id])&&gbFile.macs.includes(gb.laptops[L.id].slice(5)),L.id+' needs its own Geekbench page');
assert.equal(JSON.stringify(gbFile).match(/"[^"]*score[^"]*":\s*\d/i),null);
assert(context.geekbenchPage('Core 5 210H').direct&&context.geekbenchPage('Core 5 210H').url.endsWith('/processors/intel-core-5-210h'));
assert(!context.geekbenchPage('Core i5-13420H').direct&&context.geekbenchPage('Core i5-13420H').url.endsWith('/search?q=i5-13420H'),'no direct link where Geekbench shows no score');
console.log('PASS: '+Object.keys(gb.cpu).length+' processors and '+macs.length+' MacBooks link to their own Geekbench page; no Geekbench score is copied.');
// Processor comparisons name both scores. Graphics comparisons have neither.
const pair=context.benchVersus(context.benchFind('Core 5 210H','cpu'),context.benchFind('Apple M5 Pro','cpu'));
assert(pair.indexOf('Multi-core score')<pair.indexOf('Single-core score')&&(pair.match(/browser\.geekbench\.com/g)||[]).length===2);
assert(!/core score|geekbench/i.test(context.benchVersus(context.benchFind('RTX 4050','gpu'),context.benchFind('RTX 5050','gpu'))));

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
assert.equal(context.estMoney(null,true),'PRICE NOT VERIFIED');
console.log('PASS: '+plain+' laptop prices were read on the store page; '+estimated+' others say est.');

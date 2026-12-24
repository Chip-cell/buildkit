var CAT=null,LAPTOPS=[],PRICES=null,BENCHMARKS=null;
/* §68-78 loading screen: stamped as early as this script block parses, i.e. essentially
   page-load time, since the loading screen markup itself is static HTML painted before
   any script runs. Used only to enforce a brief minimum presentation window so a
   near-instant load doesn't just flash -- never to fake a longer wait. */
var LOADING_SHOWN_AT=Date.now();
var SLOTS=[["cpu","CPU"],["mobo","Board"],["gpu","GPU"],["ram","Memory"],["ssd","Storage"],["cool","Cooler"],["kase","Case"],["psu","Power"]];
var sel={cpu:0,mobo:0,gpu:0,ram:0,ssd:0,cool:0,kase:0,psu:0},manual={},lockedMap={},ownedMap={};
var budget=100000,uc="aaa",res=1080,includeWindows=false,wifiReq=false,goal="balanced",aside={monitor:0,desk:0,ups:0};
var homeBudget=100000,homeUc="aaa",homeRes=1080,homeRaf=0;
/* §40 — one place for the laptop budget range. */
var LAPTOP_BUDGET_MIN=25000, LAPTOP_BUDGET_MAX=800000, LAPTOP_BUDGET_STEP=5000, laptopRaf=0;
var lbudget=100000,luc="all",lpri=["perf"],lsort="recent",cmpSlots=["","","",""];
/* rev 8 -- with no budget ceiling, "best fit" ranks on raw capability, so the landing
   view opened with a ₹2,39,990 Strix and a ₹1,82,990 Zenbook: correct by the metric,
   useless as a first impression. Until the visitor picks a sort for themselves, an
   unbounded list ranks by value instead. Touching the dropdown ends the substitution
   for the session -- their choice always wins, including choosing "best fit". */
var lsortTouched=false;
function effectiveLaptopSort(){
  return (!lsortTouched && lbudgetAll && lsort==="best_fit") ? "best_overall" : lsort;
}
/* Keep the visible dropdown honest about the order actually on screen. */
function syncLaptopSortControl(){
  var el=byId("lsort");
  if(el&&el.value!==effectiveLaptopSort())el.value=effectiveLaptopSort();
}
/* rev 4 — the screen-size <select> is gone from the sidebar, so the pills hold this
   state directly. Reading it from a variable rather than re-querying the DOM matters:
   laptopPassesFilters() runs once per laptop per render, 588 times, and a
   querySelector in that loop is 588 DOM walks for one value that never changes
   mid-render. lbudgetAll lifts the price-band ceiling entirely. */
/* rev 7 — open on the whole catalogue. This used to default to false, which meant the
   first view was the band CONTAINING lbudget (₹1,00,000 -> the ₹1L–₹1.5L band): 91 of 608
   laptops, nothing under ₹1 lakh, and no indication that a filter was responsible. A
   discovery page has to show the catalogue before it starts narrowing it. restore() still
   overrides this for a returning visitor who chose a band. */
var lsize="all",lbudgetAll=true;
/* rev 5 — luc is a SINGLE choice now, defaulting to "all". It was a multi-select array
   defaulting to ["gaming"], which is why a first-time visitor saw the catalogue ranked
   as if they only cared about frame rates. */
var searchQuery="";
/* THE BUDGET BUG. The quick pills used to write their number straight into lbudget, and
   laptopPriceBand() then picked the band CONTAINING that number. Bands are [min,max), so
   the pill labelled "₹50k–₹1L" wrote 100000, which lands in the ₹1,00,000–₹1,50,000 band —
   it showed you the range ABOVE the one on the label. Every pill was off by one band, and
   "Under ₹25k" could never match anything because the lowest band starts at ₹25,000.
   Presets now carry their own explicit range, so the label and the result agree. */
var BUDGET_PRESETS={
  "25000":  {key:"25000",  min:0,      max:25000,    label:"Under ₹25,000"},
  "50000":  {key:"50000",  min:25000,  max:50000,    label:"₹25,000–₹50,000"},
  "100000": {key:"100000", min:50000,  max:100000,   label:"₹50,000–₹1,00,000"},
  /* There was no pill for ₹1L–₹1.5L, the busiest range after ₹50K–₹1L: every laptop in it
     sat in the gap between "₹50k–₹1L" and "₹1.5L+" and no quick pill could reach it. */
  "125000": {key:"125000", min:100000, max:150000,   label:"₹1,00,000–₹1,50,000"},
  "150000": {key:"150000", min:150000, max:Infinity, label:"₹1,50,000+"}
};
var lbudgetRange=null;
/* "all" means every use weighted equally, not a silent fallback to gaming. */
function activeUses(){
  return luc==="all" ? ["gaming","study","creator","2in1"] : [luc];
}
/* rev 7 — the primary-use chips used to re-rank only; they now filter as well.
   The mapping is explicit rather than a substring test because the catalogue's tag
   vocabulary does not spell the chip keys: the tags are "Students", "Creators",
   "2-in-1", "Office", "Gaming", "Portability", "Budget", "Workstation", "Value".
   A .includes(luc) test would return ZERO for "study" ("students" does not contain
   "study") and ZERO for "2in1" ("2-in-1" does not contain "2in1") -- the same class
   of bug as the OS filter above. normTag() strips punctuation so "2-in-1" -> "2in1". */
var USE_TAG_MATCH={
  gaming : ["gaming"],
  study  : ["students","student","office","budget","portability"],
  creator: ["creators","creator","workstation"],
  "2in1" : ["2in1","convertible","tablet"]
};
function normTag(t){ return String(t||"").toLowerCase().replace(/[^a-z0-9]/g,""); }
function laptopMatchesUse(L,use){
  if(!use||use==="all")return true;
  var want=USE_TAG_MATCH[use];
  if(!want)return true;                      /* unknown key: never filter to nothing */
  var tags=(L.categoryTags||[]).map(normTag);
  for(var i=0;i<tags.length;i++){ if(want.indexOf(tags[i])>=0)return true; }
  /* A gaming machine is a gaming machine whether or not somebody tagged it one.
     Tier 1 -- RTX 2050, GTX 1650, RX 6500M -- counts: those are the cheapest discrete
     cards in the catalogue and the ones a budget buyer is actually shopping for, so
     holding the bypass at tier 2 would hide exactly the wrong end of the range. */
  if(use==="gaming"&&isDedicatedGpu(L)&&(Number(L.gpuTier)||0)>=1)return true;
  if(use==="2in1"&&(L.twoInOne===true||L.touch===true))return true;
  return false;
}
var partSearch={};

/* §32 — every string that originates in the data files goes through esc() before it
   reaches innerHTML. The JSON is ours today, but a future price backend must not be able
   to inject markup through a retailer or product name. */
/* Naming-guide currency marker (§0/§69). Update this date whenever the CURRENT HARDWARE
   NAMING SNAPSHOT in the guide is re-checked against first-party manufacturer pages.
   The naming explanations themselves are timeless; only the snapshot ages. */
var GUIDE_NAMING_LAST_VERIFIED = "2026-08-15";
/* §28 — one source of truth for the desktop budget range. Every slider, clamp, quick
   button, URL/localStorage restore and search parser must use these. */
var DESKTOP_BUDGET_MIN=30000, DESKTOP_BUDGET_MAX=1000000, DESKTOP_BUDGET_STEP=5000;
/* §34 — compact labels (₹50K … ₹5L) exactly like the laptop quick budgets. The slider
   output still shows the full Indian-formatted amount. */
function shortBudget(v){
  if(v>=100000){var l=v/100000;return "\u20B9"+(l%1===0?l:l.toFixed(2).replace(/0$/,""))+"L";}
  return "\u20B9"+Math.round(v/1000)+"K";
}
/* §1 — endpoint labels are generated from the constants at startup, so the UI can never
   again claim a ₹2.5L maximum while the slider actually runs to ₹5L. */
function syncBudgetRangeLabels(){
  document.querySelectorAll('[data-budget-ends="desktop"]').forEach(function(el){
    var sp=el.querySelectorAll("span");
    if(sp.length>=2){ sp[0].textContent=shortBudget(DESKTOP_BUDGET_MIN); sp[1].textContent=shortBudget(DESKTOP_BUDGET_MAX); }
  });
  ["homeBudget","budget"].forEach(function(id){
    var el=document.getElementById(id);
    if(el){ el.min=DESKTOP_BUDGET_MIN; el.max=DESKTOP_BUDGET_MAX; el.step=DESKTOP_BUDGET_STEP; }
  });
}
function clampDesktopBudget(v){var n=Number(v);if(!Number.isFinite(n))return 100000;
  return Math.max(DESKTOP_BUDGET_MIN,Math.min(DESKTOP_BUDGET_MAX,Math.round(n/DESKTOP_BUDGET_STEP)*DESKTOP_BUDGET_STEP));}
/* §96 (launch) -- these WERE hard-coded date literals, which is exactly the bug that shipped:
   data/prices.json was genuinely re-verified on a later date and the page kept advertising the
   old one, because nothing tied the displayed date to the data actually embedded beside it. They
   are now derived from the loaded prices document by syncVerificationDates(), called from init()
   the moment PRICES exists, so a refresh of the data moves the displayed date automatically with
   zero template edits. Initialised to null (not a date) on purpose: getFreshness(null) degrades
   to "No dated observation" rather than inventing a date, so a prices.json missing these fields
   under-claims instead of over-claiming. */
var LAPTOP_DATA_LAST_VERIFIED = null;
var LAPTOP_PRICE_LAST_VERIFIED = null;
var COMPONENT_PRICE_LAST_VERIFIED = null;
var PRICE_SNAPSHOT_DATE = null;
function syncVerificationDates(){
  var p = (typeof PRICES === "object" && PRICES) ? PRICES : {};
  /* PRICES.verified is the document-level "this whole snapshot was collected on" date and is
     the correct fallback for any per-section date a given prices.json doesn't carry. */
  PRICE_SNAPSHOT_DATE = p.verified || null;
  LAPTOP_DATA_LAST_VERIFIED = p.laptopDataLastVerified || p.verified || null;
  LAPTOP_PRICE_LAST_VERIFIED = p.laptopPriceLastVerified || p.verified || null;
  COMPONENT_PRICE_LAST_VERIFIED = p.componentPriceLastVerified || p.verified || null;
}
/* Renders a snapshot date the way a reader should understand it: a dated observation, not a
   live feed. Falls back to the raw ISO string if Intl is unavailable for any reason. */
/* §97 (release) -- the freshness banner is a function, not an inline string built once during
   init(), so a genuine live refresh can re-render it with the new snapshot's dates instead of
   leaving the old ones on screen next to new prices. */
function renderFreshBand(){
  var el=byId("freshband");if(!el)return;
  /* One plain sentence about how old the prices are. Buyable prices all come from the latest check. */
  var day=LAPTOP_PRICE_LAST_VERIFIED===COMPONENT_PRICE_LAST_VERIFIED?"<b>Store prices checked "+esc(snapshotDateLabel(LAPTOP_PRICE_LAST_VERIFIED))+snapshotAgeSuffix(LAPTOP_PRICE_LAST_VERIFIED)+".</b>":
    "<b>Laptop prices checked "+esc(snapshotDateLabel(LAPTOP_PRICE_LAST_VERIFIED))+snapshotAgeSuffix(LAPTOP_PRICE_LAST_VERIFIED)+". PC part prices checked "+esc(snapshotDateLabel(COMPONENT_PRICE_LAST_VERIFIED))+snapshotAgeSuffix(COMPONENT_PRICE_LAST_VERIFIED)+".</b>";
  el.innerHTML=day+" They can change at any time, so check the store page before you pay.";
}
/* " (51 days ago)" -- the real age of a snapshot date, or "" when it is today or unknown. */
function snapshotAgeSuffix(dateStr){
  if(!dateStr)return "";
  var t=new Date(/T/.test(dateStr)?dateStr:dateStr+"T00:00:00Z").getTime();
  if(!Number.isFinite(t))return "";
  var days=Math.floor((Date.now()-t)/86400000);
  return days>=1?" ("+days+" day"+(days===1?"":"s")+" ago)":"";
}
function snapshotDateLabel(dateStr){
  if(!dateStr)return "date not recorded";
  try{
    var d=new Date(/T/.test(dateStr)?dateStr:dateStr+"T00:00:00Z");
    if(!Number.isFinite(d.getTime()))return String(dateStr);
    return d.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  }catch(e){return String(dateStr);}
}
function esc(v){return v===null||v===undefined?"":String(v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function byId(id){return document.getElementById(id);}
function money(n){return n===null||!Number.isFinite(n)?"No price today":fmt(n);}
/* "est." goes in front of every price that was not confirmed on the store's own product page.
   One rule for laptops and one for PC parts, used by every surface that prints a price. */
function estMoney(n,est){return (est&&Number.isFinite(n)&&n>0?"est. ":"")+money(n);}
function laptopPriceIsEst(L){
  var s=laptopPriceStatus(L);
  if(s.kind==="LISTING"||s.kind==="OPERATOR"||s.kind==="INDICATIVE"||s.kind==="RECHECK")return true;
  /* Sold out or stock unknown: bare only if the store page showed that price in the latest check. */
  if(s.kind==="REFERENCE")return !(L.offers||[]).some(function(o){return o.p===s.price&&!offerIsEst(o)&&Date.parse(String(PRICES.laptopPriceLastVerified).slice(0,10))-Date.parse(String(o.checkedAt).slice(0,10))<=7*864e5;});
  var shown=buyLinksFor(L).filter(function(x){return x.buyable&&x.offer&&x.offer.p===s.price;});
  return shown.length>0&&!shown.some(function(x){return offerTrust(x.offer)==="TRUSTED";});
}
function offerIsEst(o){return !(o&&o.exactSkuMatch===true&&o.linkStatus==="VERIFIED"&&o.sourceQuality==="PRODUCT_PAGE");}
function laptopMoney(L){return estMoney(laptopBuyPrice(L),laptopPriceIsEst(L));}
function partIsEst(item){return !!item&&item.priceBasis==="ESTIMATE";}
function safeText(v){return v===null||v===undefined||v===""?"UNKNOWN":String(v);}
function currentOffer(item){return lowestOffer(item);}
/* One plain line under each part: where its price comes from. */
function priceNote(k,item){
  if(!item)return "";
  if(ownedMap[k])return "You own this, so it adds nothing to the total.";
  if(item.includedWithCpu===true||k==="cool"&&sel&&coolerIsIncludedWithCpu(item,CAT.cpu[sel.cpu]))return "Comes free with the processor.";
  var offers=trustedOffers(item),low=lowestOffer(item);
  if(offers.length&&low){
    var stores=Array.from(new Set(offers.map(function(o){return o.retailer;}))),day=snapshotDateLabel(String(low.checkedAt||"").slice(0,10)),old=/STALE|AGING|UNUSABLE/.test(trustFreshnessState(low));
    return (stores.length>1?"Lowest of "+stores.length+" stores, read":"Price read")+" on "+day+"."+(old?" Check it again before you buy.":"")+(low.quantity>1?" For "+low.quantity+" sticks at "+fmt(low.unitPrice)+" each.":"");
  }
  if(item.priceBasis==="ESTIMATE")return "We have not seen this price on a store page. Check before you buy.";
  var gone=(item.offers||[]).filter(function(o){return offerTrust(o)==="OUT_OF_STOCK";})[0];
  return gone?"Out of stock when we checked. Last price "+money(gone.p)+".":"No price today at the stores we check.";
}
/* §12 — an estimated price must never read like a checked retailer price. */
/* A single quiet legend, so the ESTIMATED/NOT VERIFIED tags read as a deliberate system
   rather than scattered warnings. */
function priceLegend(){
  var v=0,e=0,u=0;
  Object.keys(CAT).forEach(function(k){CAT[k].forEach(function(it){
    if(it.priceBasis==="VERIFIED")v++;else if(it.priceBasis==="ESTIMATE")e++;else u++;});});
  return "<p class='price-legend'><b>How to read prices:</b> "+
    "<span class='lg lg-v'>₹</span> checked on the store page ("+v+" parts) \u00B7 "+
    "<span class='lg lg-e'>est. ₹</span> not seen on a store page, check before buying ("+e+") \u00B7 "+
    "<span class='lg lg-u'>No price</span> left out of builds ("+u+")."+
    " Where two stores sell a part, we use the lower price.</p>";
}
function priceBasisTag(item,k){
  if(!item)return "";
  if(k==="cool"&&sel&&typeof coolerIsIncludedWithCpu==="function"&&coolerIsIncludedWithCpu(item,CAT.cpu[sel.cpu]))
    return "<span class='basis-tag'>INCLUDED WITH CPU \u2014 \u20B90</span>";
  if(k==="gpu"&&sel&&typeof gpuIsIncludedWithCpu==="function"&&gpuIsIncludedWithCpu(item,CAT.cpu[sel.cpu]))
    return "<span class='basis-tag'>INCLUDED WITH CPU — ₹0</span>";
  if(item.priceBasis==="ESTIMATE")return "<span class='basis-tag'>Price not confirmed, check before buying</span>";
  if(item.priceBasis==="UNVERIFIED")return "<span class='basis-tag'>No price today</span>";
  var oos=(item.offers||[]).filter(function(o){return offerTrust(o)==="OUT_OF_STOCK";});
  if(oos.length&&!lowestOffer(item))return "<span class='basis-tag'>LAST SEEN "+money(oos[0].p)+" · OUT OF STOCK</span>";
  return "";
}
var PSU_QUALITY_RANK={entry:1,mainstream:2,strong:3,enthusiast:4};
function psuQualityRank(psu){
  if(!psu||!psu.quality)return null;
  return PSU_QUALITY_RANK[String(psu.quality).toLowerCase()]||null;
}
/* Alternatives are judged on VERIFIED buy prices only. componentPrice() also returns
   representative estimates, so the builder was flagging the verified parts it had just
   chosen as "Poor value" against estimates it is not allowed to use -- e.g. a ₹37,210 RX 7600
   against an "RTX 5060 board class" estimate, or a real ₹60,399 32GB kit against a generic
   64GB estimate. §12: an estimate must never read like a checked retailer price. */
function verifiedAltPrice(x){ return x&&x.priceBasis==="VERIFIED"?componentPrice(x):null; }
function componentValueWarning(category,item){
  var price=componentPrice(item);if(price===null)return "";
  if(category==="cpu"||category==="gpu"||category==="ram"||category==="ssd"){
    var metric=category==="cpu"||category==="gpu"?item.pi:category==="ram"?item.gb:(item.tb*30+(item.gen||0));
    var better=CAT[category].find(function(x){
      var xp=verifiedAltPrice(x),xm=category==="cpu"||category==="gpu"?x.pi:category==="ram"?x.gb:(x.tb*30+(x.gen||0));
      /* §30/§31 -- a value comparison only means anything between genuinely interchangeable
         parts. RAM of a different DDR generation is not a drop-in alternative -- it is a
         different, incompatible platform requirement, so it must never be suggested as
         "better value" against a board that cannot even take it (the concrete case this
         fixes: a cheaper/faster DDR4 kit no longer gets flagged as better value than a
         DDR5 kit, or vice versa, since neither can substitute for the other in the same
         build). */
      if(category==="ram"&&x.ddr!==item.ddr)return false;
      return x.id!==item.id&&xp!==null&&xp<=price*1.05&&xm>=metric*1.12;
    });
    return better?better.n+" gives you more for about the same money.":"";
  }
  return "";
}
/* rev 2 — VALUE SIGNALS, RANKED WITHIN A PRICE BAND.
   These two badges used to be absolute threshold tests: "is there ANY laptop within 4% of
   this price scoring 1.1 higher?". That was tuned against a 147-record catalogue. At 588
   records the same test fires on 81% of cards, and a warning that appears on four cards in
   five tells a buyer nothing at all -- it just teaches them to ignore the label.
   So the comparison is now RELATIVE and BOUNDED: a laptop is ranked by recorded capability
   per rupee against the other laptops IN ITS OWN PRICE BAND, and only the tails of that
   distribution are called out. That keeps the signal at a fixed, meaningful share of the
   catalogue however large the catalogue grows, and stops nonsense cross-band comparisons
   (a 45K notebook was being told it was poor value next to a 3L workstation).
   Both still cite a REAL, currently-listed, priced comparator -- the ranking decides
   whether to speak, never what to claim. */
var VALUE_RANK_CACHE=null;
function sameLaptopSoftwarePlatform(a,b){
  function key(L){var os=String(L.os||"").toLowerCase(),cpu=String(L.cpu||"").toLowerCase();var system=/win/.test(os)?"windows":/mac/.test(os)?"macos":/chrome/.test(os)?"chromeos":null;var arch=/apple|snapdragon|qualcomm|mediatek|exynos|unisoc|rockchip|\bsq[123]\b/.test(cpu)?"arm":/intel|amd|\bcore\b|\bryzen\b|celeron|pentium|athlon/.test(cpu)?"x86":null;return system&&arch?system+":"+arch:null;}
  var left=key(a);return left!==null&&left===key(b);
}
function hasLaptopRanking(L){return !!L&&L.rankingStatus==="BENCHMARKED"&&["general_cpu","gaming","display"].every(function(k){return L.scores&&Number.isFinite(L.scores[k]);});}
function valueMix(L){return (scoreValue(L,"general_cpu")+scoreValue(L,"gaming")+scoreValue(L,"display"))/3;}
function valueRankMap(){
  if(VALUE_RANK_CACHE&&VALUE_RANK_CACHE.n===(LAPTOPS||[]).length)return VALUE_RANK_CACHE.map;
  var byBand={};
  (LAPTOPS||[]).forEach(function(L){
    var p=laptopBuyPrice(L); if(p===null||!(p>0)||!hasLaptopRanking(L))return;
    var band=(typeof laptopPriceBand==="function")?(laptopPriceBand(p)||{}).label||"?":"?";
    (byBand[band]=byBand[band]||[]).push({id:L.id,r:valueMix(L)/p});
  });
  var map={};
  Object.keys(byBand).forEach(function(b){
    var arr=byBand[b].sort(function(a,c){return c.r-a.r;});
    /* A band with only a handful of laptops has no meaningful distribution to sit in, so
       every member is parked at the midpoint and neither badge can fire. */
    arr.forEach(function(x,i){ map[x.id]= arr.length<8 ? 0.5 : i/(arr.length-1); });
  });
  VALUE_RANK_CACHE={n:(LAPTOPS||[]).length,map:map};
  return map;
}
function laptopValueWarning(L){
  if(!hasLaptopRanking(L))return "";
  var p=laptopBuyPrice(L); if(p===null)return "";
  var pct=valueRankMap()[L.id];
  if(!(pct>=0.85))return "";                      /* bottom 15% of its own price band */
  var score=valueMix(L);
  var better=LAPTOPS.find(function(x){
    var xp=laptopBuyPrice(x);
    return hasLaptopRanking(x)&&sameLaptopSoftwarePlatform(x,L)&&x.id!==L.id&&xp!==null&&xp<=p&&xp>=p*0.75&&valueMix(x)>=score+2.0;
  });
  return better?"Poor value at this price \u2014 "+better.modelName+" costs less and has a materially stronger recorded capability mix.":"";
}
/* §66/§70 — the mirror-image positive signal. bestAtLabels()'s "BEST VALUE IN THIS LIST" is
   exclusive to a single card per shortlist, which leaves every other genuinely good-value
   laptop in the thin ₹45K-80K band with no relative signal at all beyond the negative warning
   above. This awards a positive badge to ANY laptop that matches or beats a materially pricier
   laptop's recorded capability mix -- not just the single list-wide winner -- so a shopper
   scanning a crowded mid-range shortlist can see at a glance which cards are punching above
   their price, not only which one is the single best. Never invents a comparison: like
   laptopValueWarning, it only ever cites another real, currently-listed exact-SKU record. */
function laptopValueBadge(L){
  if(!hasLaptopRanking(L))return "";
  var p=laptopBuyPrice(L); if(p===null)return "";
  var pct=valueRankMap()[L.id];
  if(!(pct<=0.15))return "";                      /* top 15% of its own price band */
  var score=valueMix(L);
  var pricier=LAPTOPS.find(function(x){
    var xp=laptopBuyPrice(x);
    return hasLaptopRanking(x)&&sameLaptopSoftwarePlatform(x,L)&&x.id!==L.id&&xp!==null&&xp>=p*1.2&&xp<=p*2&&valueMix(x)<=score;
  });
  return pricier?"Great value \u2014 matches or beats "+pricier.modelName+" ("+laptopMoney(pricier)+") for notably less money.":"";
}

/* The menu panel below 1080px. On wide screens the same links are always visible, so this has no effect there. */
function setMenu(open,refocus){
  var nl=byId("navLinks"),mb=byId("menuBtn"),sc=byId("menuScrim");if(!nl||!mb)return;
  nl.classList.toggle("open",open);mb.setAttribute("aria-expanded",String(open));if(sc)sc.classList.toggle("on",open);
  if(open){var sb=byId("searchbox");if(sb)sb.classList.remove("open");var on=nl.querySelector("[aria-selected='true']");if(on)on.focus({preventScroll:true});}
  else if(refocus)mb.focus();
}
function bindMenu(){
  var nl=byId("navLinks"),mb=byId("menuBtn"),isOpen=function(){return nl.classList.contains("open");};
  mb.addEventListener("click",function(){setMenu(!isOpen());});
  byId("menuScrim").addEventListener("click",function(){setMenu(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&isOpen()){e.preventDefault();setMenu(false,true);}});
  nl.addEventListener("focusout",function(e){if(isOpen()&&e.relatedTarget&&e.relatedTarget!==mb&&!nl.contains(e.relatedTarget))setMenu(false);});
}
function switchTab(name,focus,skipHash){
  document.querySelectorAll("main>section.tab").forEach(function(x){var on=x.id==="tab-"+name;x.classList.toggle("active",on);x.hidden=!on;});
  document.querySelectorAll(".tabbtn").forEach(function(b){var on=b.dataset.tab===name;b.setAttribute("aria-selected",on.toString());b.tabIndex=on?0:-1;});
  if(window.bkTabMotion)window.bkTabMotion(currentTab,name);
  setMenu(false);
  /* §29 — reflect the section in the hash without destroying a shared build query string. */
  /* Opened straight from disk, some browsers reject pushState on a file:// URL. Routing is
     a convenience, never a requirement, so fall back to a plain hash and carry on. */
  if(!skipHash&&location.hash.replace("#","")!==name){
    try{history.pushState({tab:name},"","#"+name);}
    catch(e){try{location.hash=name;}catch(e2){}}
  }
  if(focus){var p=byId("tab-"+name);if(p){p.setAttribute("tabindex","-1");p.focus({preventScroll:true});}}
  window.scrollTo(0,0);
  currentTab=name;
  /* §38 — only recompute the section that is actually visible. */
  if(READY.parts&&!READY.laptops&&name!=="home"&&name!=="build"&&name!=="guide")needLaptops().catch(function(){});
  if(name==="laptop"&&dirty.laptop){renderLaptops();dirty.laptop=false;}
  if(name==="compare"&&dirty.compare){fillCompare();dirty.compare=false;}
  if(name==="benchmarks")renderBenchmarks();
  updateGuideProgress();
}
/* §32 reading progress — deliberately a plain scroll fraction of the whole document while
   the Guide tab is open, not a per-chapter tracker (no gamification). §79-81 cross-links:
   goToGuide() switches tabs then scrolls to the real chapter anchor (a bare href="#g-x"
   can't work across tabs since the target section is hidden/unlaid-out until active). */
function updateGuideProgress(){
  var bar=byId("guideProgress");if(!bar)return;
  if(currentTab!=="guide"){bar.classList.remove("show");return;}
  bar.classList.add("show");
  var max=document.documentElement.scrollHeight-window.innerHeight;
  var pct=max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0;
  var fill=byId("guideProgressFill");if(fill)fill.style.width=pct+"%";
}
function goToGuide(anchorId){
  switchTab("guide",false);
  requestAnimationFrame(function(){var el=byId(anchorId);if(el)el.scrollIntoView({behavior:loadingPrefersReducedMotion()?"auto":"smooth",block:"start"});});
}
function goToLaptopFinderWithPriority(pri){
  lpri=normalizeLaptopPriorities([pri]);
  dirty.laptop=false;renderLaptops();
  switchTab("laptop",true);
}
var currentTab="home",dirty={laptop:false,compare:false};
/* A share link always carries b= (see shareHash()). Every other hash is a tab name or a
   guide anchor the app writes itself while you navigate. */
function isShareHash(){
  try{return new URLSearchParams((location.hash||"").slice(1)).has("b");}catch(e){return false;}
}
function routeFromHash(){
  var h=(location.hash||"").replace("#","").split("?")[0];
  var valid=["home","build","laptop","quiz","compare","benchmarks","guide"];
  if(valid.indexOf(h)>=0){switchTab(h,false,true);return;}
  /* Shared comparisons need the data, so they open on the second call, once it has loaded. */
  var q=new URLSearchParams((location.hash||"").slice(1)),name=q.has("cmp")?"compare":q.has("lab")||q.has("play")?"benchmarks":"";
  if(name){if(CAT&&LAPTOPS.length){if(name==="compare"){openCompare(q);fillCompare();}else if(q.has("play"))openGames(q);else openLab(q);}if(currentTab!==name)switchTab(name,false,true);return;}
  /* A shared build used to open on Home, so the person it was sent to never saw it. */
  if(isShareHash()){if(currentTab!=="build")switchTab("build",false,true);return;}
  /* Guide chapters (#g-gpu ...) set the hash when clicked, but a reload or a shared chapter
     link opened Home at the top: only tab names were routed. Open the tab that holds the
     anchor, then scroll to it the way goToGuide() does. */
  var target=h&&/^[A-Za-z][\w-]*$/.test(h)?byId(h):null;
  var panel=target&&target.closest?target.closest("main>section.tab"):null;
  if(!panel)return;
  var name=panel.id.replace(/^tab-/,"");
  if(valid.indexOf(name)<0)return;
  if(currentTab!==name)switchTab(name,false,true);
  requestAnimationFrame(function(){target.scrollIntoView({behavior:"auto",block:"start"});});
}
window.addEventListener("popstate",function(){routeFromHash();});

function buildState(){return {version:6,budget:budget,uc:uc,res:res,homeBudget:homeBudget,homeUc:homeUc,homeRes:homeRes,goal:goal,aside:aside,includeWindows:includeWindows,wifiReq:wifiReq,manual:manualToIds(manual),locked:lockedMap,owned:ownedMap,lbudget:lbudget,luc:luc,lpri:lpri};}
/* THE LOST-PICKS BUG. `manual` holds catalogue INDEXES while the page runs, and it was
   saved and shared that way -- but restore() only accepts component IDS (safePartMap), so
   every hand-picked part was silently dropped on reload and from every share link; a lock
   then held whatever the optimiser picked instead. Picks are now written as ids (stable
   across catalogue updates, unlike positions) and mapped back to indexes once the catalogue
   has loaded. Bare indexes from older saves and links are still read. */
function manualToIds(m){
  var out={};
  Object.keys(m||{}).forEach(function(k){
    var v=m[k];
    if(Number.isInteger(v)&&CAT&&CAT[k]&&CAT[k][v]&&CAT[k][v].id)out[k]=CAT[k][v].id;
    else if(typeof v==="string"||Number.isInteger(v))out[k]=v;
  });
  return out;
}
function safeManualMap(o){
  var out={};
  if(!o||typeof o!=="object"||Array.isArray(o))return out;
  PART_SLOTS.forEach(function(k){
    if(!Object.prototype.hasOwnProperty.call(o,k))return;
    var v=o[k];
    if(Number.isInteger(v)&&v>=0&&v<10000){out[k]=v;return;}   /* legacy index */
    var id=safePartId(v);
    if(id!==null)out[k]=id;
  });
  return out;
}
/* Called once the catalogue exists: ids -> indexes; anything that no longer exists goes. */
function resolveRestoredManual(){
  Object.keys(manual).forEach(function(k){
    var v=manual[k],list=CAT&&CAT[k];
    if(!list){delete manual[k];return;}
    if(typeof v==="string"){
      var i=list.findIndex(function(it){return it.id===v;});
      if(i>=0)manual[k]=i;else delete manual[k];
    }else if(!(Number.isInteger(v)&&list[v]))delete manual[k];
  });
  /* Lock and Own always record the part they hold in `manual` (see the [data-lock] and
     [data-own] handlers). A flag whose part is gone would hold whatever the optimiser
     picks next, so it goes too. */
  PART_SLOTS.forEach(function(k){
    if(manual[k]===undefined){delete lockedMap[k];delete ownedMap[k];}
  });
}
function persist(){try{localStorage.setItem("buildkit_state",JSON.stringify(buildState()));}catch(ignore){}}
/* rev 6 — TRUST BOUNDARY.
   Three things reach this app from outside it: the URL hash (anyone can craft a share
   link), localStorage (any script that ever ran on this origin), and the search box. None
   of them is trusted. Validating at the boundary, allow-list first, means a downstream
   sink cannot be surprised by a value the rest of the code never anticipated — and it
   fails CLOSED: an unrecognised value falls back to the default rather than through. */
var DESKTOP_USES=["esports","aaa","creator"];
var DESKTOP_RES=[1080,1440,2160];
var LAPTOP_USES=["all","gaming","study","creator","2in1"];
var LAPTOP_SORTS=["recent","best_overall","best_fit","lowest_price","highest_perf","best_battery","best_display","best_value","bench_gpu"];
var PART_SLOTS=["cpu","mobo","gpu","ram","ssd","cool","kase","psu"];
function safeEnum(v,allowed,fallback){ return allowed.indexOf(v)>=0 ? v : fallback; }
function safeNum(v,allowed,fallback){ var n=Number(v); return allowed.indexOf(n)>=0 ? n : fallback; }
/* Component ids are machine-generated and match this shape. Anything else is not an id. */
function safePartId(v){
  return (typeof v==="string" && v.length<=64 && /^[a-z0-9_]+$/.test(v)) ? v : null;
}
/* Rebuilds a slot->id map keeping only recognised slots and well-formed ids. */
function safePartMap(o){
  var out={};
  if(!o || typeof o!=="object" || Array.isArray(o)) return out;
  PART_SLOTS.forEach(function(k){
    if(!Object.prototype.hasOwnProperty.call(o,k)) return;
    var v=o[k];
    if(typeof v==="boolean"){ out[k]=v; return; }        /* locked/owned flags */
    var id=safePartId(v);
    if(id!==null) out[k]=id;
  });
  return out;
}
/* The search box is never rendered back into the DOM, but it is still user input: cap the
   length so a pathological string cannot be pushed through 608 predicate passes, and drop
   control characters and angle brackets so it stays inert if it is ever displayed later. */
function sanitizeSearch(v){
  return String(v==null?"":v)
    .replace(/[\u0000-\u001F\u007F<>]/g,"")
    .slice(0,80)
    .trim();
}
function restore(){
  try{
    var s=JSON.parse(localStorage.getItem("buildkit_state")||"null");
    if(s&&(s.version===4||s.version===5||s.version===6)){
      /* §1/§28 -- clamp through the SAME central helper the slider/search use. A saved state
         from an older session (or a hand-edited share link) can carry a budget outside the
         CURRENT valid range; without this, restore() could set a `budget`/`homeBudget` the
         ₹30K-₹10L slider itself cannot represent. */
      budget=clampDesktopBudget(s.budget||budget);uc=safeEnum(s.uc,DESKTOP_USES,uc);res=safeNum(s.res,DESKTOP_RES,res);homeBudget=clampDesktopBudget(s.homeBudget||homeBudget);homeUc=s.homeUc||homeUc;homeRes=s.homeRes||homeRes;
      goal=safeEnum(s.goal,GOAL_ORDER,"balanced");aside=safeAside(s.aside);includeWindows=!!s.includeWindows;wifiReq=!!s.wifiReq;manual=safeManualMap(s.manual);lockedMap=safePartMap(s.locked);ownedMap=safePartMap(s.owned);
      lbudget=Math.max(LAPTOP_BUDGET_MIN,Math.min(LAPTOP_BUDGET_MAX,Math.round((s.lbudget||lbudget)/LAPTOP_BUDGET_STEP)*LAPTOP_BUDGET_STEP));
      /* rev 6 BUGFIX — luc became a single string in rev 5, but restore() still ran it through
         normalizeMultiChoice(), which returns an ARRAY. A returning visitor with saved state
         therefore got luc=["gaming"], which made activeUses() produce [["gaming"]] and every
         use-case weight silently miss. Saved state is also untrusted input, so it goes
         through the same allow-list as the URL. */
      luc=safeEnum(typeof s.luc==="string"?s.luc:(Array.isArray(s.luc)?s.luc[0]:null),LAPTOP_USES,"all");
      lsize=safeEnum(s.lsize,["all","small","med","large","aio"],"all");
      lpri=normalizeLaptopPriorities(s.lpri);
      /* A size preference saved before this build meant an invisible hard filter. Move it
         to the chip row so a returning visitor can see it and turn it off. An explicitly
         saved lsize always wins -- this only fills in when none was recorded. */
      if(lsize==="all"){
        if(lpri.indexOf("size14")>=0)lsize="small";
        else if(lpri.indexOf("size16")>=0)lsize="med";
      }
    }
  }catch(ignore){}
  /* THE RELOAD BUG. This used to run for ANY hash -- and the page writes #build, #laptop
     etc. itself on every tab click. URLSearchParams("build") has no c/w/f/p/o/l keys, so
     a reload on the Build tab reset Wi-Fi, complete setup, Windows and every locked,
     owned and hand-picked part to empty, then persisted that over the saved build. Only a
     real share link (which always carries b=) may override saved state. */
  if(!isShareHash())return;var p=new URLSearchParams(location.hash.slice(1));budget=clampDesktopBudget(p.get("b")||budget);res=safeNum(p.get("r"),DESKTOP_RES,res);uc=safeEnum(p.get("u"),DESKTOP_USES,uc);goal=safeEnum(p.get("g"),GOAL_ORDER,"balanced");aside=safeAside({monitor:p.get("am"),desk:p.get("ad"),ups:p.get("au")});includeWindows=p.get("w")==="1";wifiReq=p.get("f")==="1";try{
    /* A share link is attacker-controllable. Parse, then keep only recognised slots and
       well-formed component ids; validateRestoredDesktopBuild() drops anything that is
       shaped right but does not exist in the catalogue. */
    manual=safeManualMap(JSON.parse(p.get("p")||"{}"));
    ownedMap=safePartMap(JSON.parse(p.get("o")||"{}"));
    lockedMap=safePartMap(JSON.parse(p.get("l")||"{}"));
  }catch(ignore){ manual={};ownedMap={};lockedMap={};BK_ESTIMATE_POOL=false; }
}
/* Put a link to what is on screen in the address bar and on the clipboard. */
function copyPageLink(button,hash){
  try{history.replaceState(history.state,"","#"+hash);}catch(e){location.hash=hash;}
  var url=location.href,was=button.textContent,done=function(t){button.textContent=t;setTimeout(function(){button.textContent=was;},1600);};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(function(){done("Link copied");},function(){window.prompt("Copy this link",url);});else window.prompt("Copy this link",url);
}
function shareHash(){return "b="+budget+"&r="+res+"&u="+uc+"&g="+goal+"&am="+aside.monitor+"&ad="+aside.desk+"&au="+aside.ups+"&w="+(includeWindows?1:0)+"&f="+(wifiReq?1:0)+"&p="+encodeURIComponent(JSON.stringify(manualToIds(manual)))+"&o="+encodeURIComponent(JSON.stringify(ownedMap))+"&l="+encodeURIComponent(JSON.stringify(lockedMap));}

/* What the leftover money could have bought, and why it did not. */
function leftoverNote(s,budget,total){
  var left=budget-total,n=s&&s.__tested;
  return (left>0?fmt(left)+" left. ":"")+(n?"BuildKit compared "+n.toLocaleString("en-IN")+" complete PCs at this budget. ":"")+(left>=2000?"Nothing else adds enough to be worth the rest.":"");
}
/* The three answers for this budget, side by side. */
function renderGoals(){
  var held=Object.keys(manual).length>0,builds=goalBuilds(budget,uc,res,manual,ownedMap,CAT,setupCost(),wifiReq);
  byId("goals").innerHTML=builds.map(function(b){
    var s=b.s,g=CAT.gpu[s.gpu],total=Number.isFinite(b.total)?fmt(b.total):"Price unknown";
    return "<button type='button' class='goal' data-goal='"+b.goal.key+"' aria-pressed='"+(b.goal.key===goal)+"'><span class='goal-name'>"+esc(b.goal.name)+"</span><span class='goal-price'>"+total+"</span><span class='goal-line'>"+esc(b.goal.key==="upgradeable"&&!SOCKET_FUTURE[CAT.cpu[s.cpu].socket]?"Spare power for a bigger card later. No newer processors are coming for this socket.":b.goal.line)+"</span>"+
      "<span class='goal-parts'>"+[CAT.cpu[s.cpu].n.replace(/^(AMD|Intel) /,""),g.includedWithCpu?"Built-in graphics":gpuKind(g),CAT.ram[s.ram].gb+"GB "+CAT.ram[s.ram].ddr+(ramSticksCount(CAT.ram[s.ram])===1?", one stick":""),driveSize(CAT.ssd[s.ssd])+" drive"].map(esc).join("<br>")+"</span></button>";
  }).join("");
  byId("goalsNote").textContent=held?"All three keep the parts you chose.":builds.length===3&&builds[0].total===builds[1].total&&builds[1].total===builds[2].total&&builds[0].s.gpu===builds[2].s.gpu&&builds[0].s.cpu===builds[2].s.cpu?"At this budget all three goals lead to the same PC.":"";
}
function compatMarkup(checks,n){
  var rows=function(k){return checks.filter(function(c){return c[0]===k;}).map(function(c){return "<div class='crow'><div class='badge "+k+"'>"+COMPAT_WORD[k]+"</div><div class='cx'>"+c[1]+"</div></div>";}).join("");};
  return "<p class='compat-sum'>"+(n.fail?"<b>"+n.fail+(n.fail===1?" part does":" parts do")+" not work together.</b> ":"<b>Nothing here clashes.</b> ")+(n.verify?n.verify+" thing"+(n.verify===1?"":"s")+" to check before you buy.":"")+"</p>"+rows("fail")+rows("verify")+
    (n.pass?"<details class='compat-ok'><summary>"+n.pass+" confirmed compatible</summary>"+rows("pass")+"</details>":"")+priceLegend();
}
var WHY_ORDER=[["gpu","Graphics card"],["cpu","Processor"],["mobo","Motherboard"],["ram","Memory"],["ssd","Storage"],["psu","Power supply"],["cool","Cooler"],["kase","Case"]];
function whyMarkup(s){
  var w=s&&s.__why;if(!w)return "";
  if(w.note)return "<h4>Why this build</h4><p>"+esc(w.note)+"</p>";
  return "<h4>Why this build</h4>"+(w.goalNote?"<p>"+esc(w.goalNote)+"</p>":"")+"<dl class='why-list'>"+WHY_ORDER.map(function(k){return w.parts[k[0]]?"<div><dt>"+k[1]+"</dt><dd>"+esc(w.parts[k[0]])+"</dd></div>":"";}).join("")+"</dl>"+
    (w.rejected.length?"<details class='why-not' open><summary>What it beat</summary><dl class='why-list'>"+w.rejected.map(function(x){return "<div><dt>"+esc(x.part)+"</dt><dd>"+esc(x.why)+"</dd></div>";}).join("")+"</dl></details>":"");
}
/* Total for display when a chosen part only has an estimated price. The automatic picks never use one. */
function desktopEstimatedTotal(){
  if(!sel)return null;
  var sum=setupCost(),ok=true;
  SLOT_KEYS.forEach(function(k){
    var p=priceOfSlot(k,sel[k],ownedMap,CAT,sel),item=CAT[k]&&CAT[k][sel[k]];
    if(p===null&&partIsEst(item))p=componentPrice(item);
    if(p===null)ok=false;else sum+=p;
  });
  return ok?sum:null;
}
/* Money the visitor keeps aside for things that are not parts. */
var ASIDE_KEYS=["monitor","desk","ups"];
function safeAside(o){var out={};ASIDE_KEYS.forEach(function(k){var n=Math.round(Number(o&&o[k]));out[k]=n>0?Math.min(300000,n):0;});return out;}
function setupCost(){return ASIDE_KEYS.reduce(function(t,k){return t+(aside[k]||0);},0)+(includeWindows&&PRICES&&PRICES.setup&&PRICES.setup.windows?PRICES.setup.windows.price:0);}
function desktopTotal(){return buildTotalWithOwned(sel,ownedMap,CAT,setupCost());}
function desktopChecks(){return compatChecks(sel,CAT,wifiReq);}
function renderDesktop(){
  /* surfaced below as a plain banner — no layout change */
  var solved=optimizeDesktop(budget,uc,res,manual,ownedMap,lockedMap,CAT,setupCost(),wifiReq,{goal:goal});
  if(!solved){
    /* No compatible configuration exists for the current locked/manual choices (§31): say so
       plainly and keep the previous build on screen rather than blanking the page. */
    var note=byId("budgetNote");
    if(note){note.className="budget-note bad";
      note.textContent="NO COMPATIBLE BUILD WITH THE CURRENT LOCKED OR MANUAL PARTS. Unlock a part, or choose a different combination — BuildKit will not quietly swap a part you chose.";}
    if(!sel)return;
  } else sel=solved;
  var total=desktopTotal(),estTotal=Number.isFinite(total)?null:desktopEstimatedTotal(),checks=desktopChecks(),count=compatCount(checks),fails=count.fail,used=Number.isFinite(total)?Math.round(total/budget*100):null,estUsed=estTotal!==null?Math.round(estTotal/budget*100):null;
  byId("budgetOut").textContent=fmt(budget);
  byId("summary").innerHTML="<div class='sum-cell'><div class='k'>Total</div><div class='v'>"+(estTotal!==null?estMoney(estTotal,true):estMoney(total,false))+"</div></div><div class='sum-cell'><div class='k'>Budget used</div><div class='v'>"+(used!==null?used+"%":estUsed!==null?"est. "+estUsed+"%":"UNKNOWN")+"</div></div><div class='sum-cell'><div class='k'>Compatibility</div><div class='v "+(fails?"bad":count.verify?"":"good")+"'>"+(fails?fails+" incompatible":count.pass+" fine"+(count.verify?", "+count.verify+" to check":""))+"</div></div><div class='sum-cell'><div class='k'>Target</div><div class='v'>"+(res===2160?"4K":res+"p")+" · "+(uc==="creator"?"Gaming + editing":uc==="esports"?"Esports":"AAA gaming")+"</div></div>";
  var note=byId("budgetNote");if(estTotal!==null){note.className="budget-note";note.textContent="This total is an estimate because at least one part has no confirmed price. "+(estTotal>budget?"It is about "+fmt(estTotal-budget)+" over budget. ":"")+"Check that part before you buy.";}else if(!Number.isFinite(total)){note.className="budget-note bad";note.textContent="One or more selected parts has no verified price. Mark an already-owned part or choose a priced alternative.";}else if(total>budget&&sel&&sel.__noFit===true){note.className="budget-note bad";note.textContent="No complete PC fits "+fmt(budget)+" at current prices. The least expensive one that works together costs "+fmt(total)+".";}
  else if(total>budget){note.className="budget-note bad";note.textContent="This selection is "+fmt(total-budget)+" over budget.";}
  else{note.className="budget-note ok";note.textContent=leftoverNote(sel,budget,total);}
  renderSlots();
  byId("compat").innerHTML=compatMarkup(checks,count);
  renderGoals();
  byId("outlook").innerHTML=buildOutlook(sel,CAT).map(function(o){return "<div class='ol-row'><dt>"+esc(o[0])+"</dt><dd><b>"+esc(o[1])+"</b> "+esc(o[2])+"</dd></div>";}).join("");
  byId("whyBuild").innerHTML=whyMarkup(sel);
  var up=getUpgradePath(sel,CAT,uc,res,ownedMap,wifiReq);
  byId("upgradePath").innerHTML="<h4>Upgrade path</h4>"+(up.length?up.map(function(x){
    /* Everything is coerced and escaped: no undefined, null, NaN or [object Object] can reach the page. */
    var money_=function(v){return Number.isFinite(v)&&v>0?fmt(v):null;};
    var cur=money_(x.currentPrice),tgt=money_(x.targetPrice),add=money_(x.additionalCost);
    var reqs=Array.isArray(x.requirements)?x.requirements.filter(function(r){return typeof r==="string"&&r.trim();}):[];
    return "<div class='upgrade-step'>"+
      "<b>"+esc(x.stage)+" \u00B7 "+esc(x.category)+"</b>"+
      "<div class='up-title'>"+esc(x.title)+"</div>"+
      (x.targetPart&&x.targetPart!=="No target identified"
        ? "<div class='up-parts'>"+esc(x.currentPart)+(cur?" ("+cur+")":"")+" \u2192 "+esc(x.targetPart)+(tgt?" ("+tgt+")":"")+"</div>"
        : "<div class='up-parts'>"+esc(x.currentPart)+"</div>")+
      (x.description?"<p>"+esc(x.description)+"</p>":"")+
      (reqs.length?"<ul class='up-reqs'>"+reqs.map(function(r){return "<li>"+esc(r)+"</li>";}).join("")+"</ul>":"")+
      (add?"<div class='up-cost'>Additional cost at current prices: <b>"+add+"</b>"+
           (x.confidence==="ESTIMATE"?" <span class='basis-tag'>EST.</span>":x.confidence==="UNVERIFIED"?" <span class='basis-tag'>No price today</span>":"")+"</div>":"")+
      "</div>";
  }).join(""):"<div class='upgrade-step'><p>This build is already near the practical ceiling of the parts currently recorded. Reconsider upgrades against the prices and hardware available at the time.</p></div>");
  byId("emirow").innerHTML="<span>Prices checked "+esc(snapshotDateLabel(COMPONENT_PRICE_LAST_VERIFIED))+snapshotAgeSuffix(COMPONENT_PRICE_LAST_VERIFIED)+". Confirm the price and stock before you buy.</span>";
  syncDesktopControls();persist();updateCompare();
}

function componentLinkActions(item){
  if(!item)return "";
  var links=[],seenRetailers={};
  trustedOffers(item).slice().sort(function(a,b){return a.p-b.p;}).forEach(function(offer){
    var retailer=offer.retailer||"retailer",key=retailer.toLowerCase();
    if(!offer.sourceUrl||offer.exactSkuMatch!==true||seenRetailers[key])return;
    var href=buildAffiliateUrl(offer.sourceUrl);
    if(!href)return;                       /* rejected scheme -- no link at all */
    seenRetailers[key]=true;
    links.push("<a class='buy' href='"+esc(href)+"' target='_blank' rel='"+BUY_REL+"'>"+esc(retailer)+" "+fmt(offer.p)+"</a>");
  });
  if(item.specSource&&/^https?:\/\//i.test(item.specSource))links.push("<a href='"+esc(item.specSource)+"' target='_blank' rel='noopener noreferrer'>"+(/mdcomputers|primeabgb|pcstudio|elitehubs|vedant|amazon|flipkart/i.test(item.specSource)?"Specifications from the store":"Maker's specifications")+"</a>");
  return links.length?"<div class='part-links'>"+links.join("")+"</div>":"";
}
function pcSearchNormalize(value){
  return String(value===null||value===undefined?"":value).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}
var PC_SEARCH_SKIP=/^(offers?|price|p|representativeEstimate|estimateBasis|priceBasis|specSource|specSourceNote|sourceUrl|canonicalUrl|consensus|history|status|generationStatus|exact|checkedAt|sourceQuality)$/i;
var PC_SEARCH_UNITS={cores:"core",threads:"thread",socket:"socket",generation:"generation",chipset:"chipset",vram:"gb vram",gb:"gb",capacityGB:"gb",tb:"tb",w:"w",watts:"w",tdpBase:"w tdp",tdpPeak:"w tdp",lengthMm:"mm",len:"mm",size:"mm",slots:"slot",dimmSlots:"dimm",speed:"mhz"};
function componentSearchText(k,item){
  if(!item)return "";
  var terms=[k,item.n||"",item.id||""];
  Object.keys(item).forEach(function(key){
    if(PC_SEARCH_SKIP.test(key))return;
    var value=item[key],unit=PC_SEARCH_UNITS[key]||"";
    if(typeof value==="string"||typeof value==="number"){
      terms.push(value);
      if(unit)terms.push(String(value)+unit,unit);
    }else if(Array.isArray(value)){
      value.forEach(function(entry){if(typeof entry==="string"||typeof entry==="number")terms.push(entry);});
    }
  });
  return pcSearchNormalize(terms.join(" "));
}
function buildPartComboMatches(k,query){
  var q=pcSearchNormalize(query),rows=[];
  (CAT[k]||[]).forEach(function(item,index){if(!q||componentSearchText(k,item).indexOf(q)>=0)rows.push({item:item,index:index});});
  return {rows:rows,matchCount:rows.length,total:(CAT[k]||[]).length,query:q};
}
function partComboCountText(state){
  if(!state.query)return state.total+" option"+(state.total===1?"":"s")+" available";
  return state.matchCount+" match"+(state.matchCount===1?"":"es");
}
function partComboMenuMarkup(k,state){
  if(!state.rows.length)return "<div class='part-no-match'>No matching option. Try a model, socket, capacity or feature.</div>";
  return state.rows.map(function(row){
    var item=row.item,optionPrice=ownedMap[k]&&row.index===sel[k]?0:componentPrice(item),selected=row.index===sel[k];
    return "<button type='button' class='part-menu-option"+(selected?" active":"")+"' role='option' id='part-option-"+k+"-"+row.index+"' data-part-option='"+k+"' data-part-index='"+row.index+"' aria-selected='"+selected+"'><span class='part-option-name'>"+esc(item.n)+"</span><span class='part-option-price'>"+estMoney(optionPrice,partIsEst(item))+"</span><span class='part-option-meta'>"+esc(item.generationStatus||item.status||"STATUS NOT RECORDED")+"</span></button>";
  }).join("");
}
function closePartCombo(k,restore){
  var menu=byId("part-list-"+k),input=document.querySelector("[data-part-combo='"+k+"']"),toggle=document.querySelector("[data-part-toggle='"+k+"']");
  if(menu)menu.hidden=true;if(input){input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");input.dataset.activeIndex="-1";}
  if(toggle)toggle.setAttribute("aria-expanded","false");
  if(restore&&input&&CAT[k]&&CAT[k][sel[k]]){input.value=CAT[k][sel[k]].n;partSearch[k]="";var count=byId("part-count-"+k);if(count)count.textContent=(CAT[k]||[]).length+" options available";}
}
function closeOtherPartCombos(except){
  document.querySelectorAll("[data-part-menu]").forEach(function(menu){if(menu.dataset.partMenu!==except)closePartCombo(menu.dataset.partMenu,false);});
}
/* ============================================================================
   §1-24 / §85-86 — MANUAL SELECTION DEPENDENCY REPAIR.

   selectPartComboOption() used to do:
       manual[k] = index; lockedMap[k] = true;
   which conflated two different ideas: "I chose this part right now" and "never
   change this part automatically, ever." Every ordinary selection became a
   permanent hard constraint, and because the chooseX() functions above trusted
   a fixed slot unconditionally (fixed before §85-86), two independently
   "locked" choices could end up mutually incompatible with nothing left to
   notice or repair it -- an Intel CPU staying paired with the AMD board it
   inherited from an earlier selection in the same session.

   A manual selection is now an ANCHOR, not a lock. BuildKit keeps it, then
   walks the explicit dependency graph outward from it (§13) and repairs
   whichever dependents are no longer compatible, reusing the SAME
   compatibility primitives (boardSupportsCpu, coolerSupportsCpu, psuFits, ...)
   the automatic optimizer already trusts. A dependent that is still
   compatible is left completely untouched (§14) -- it is simply pinned at its
   current value so optimizeDesktop() does not gratuitously reshuffle it. A
   dependent that is explicitly LOCKED or OWNED is never silently swapped
   (§15/§16): the anchor change is rejected instead, with a plain explanation
   of which locked/owned part conflicts and (for a lock, not an owned part) a
   one-click way to release it and retry. A dependent that is neither locked,
   owned, nor still compatible is simply left OUT of the fixed map, so
   optimizeDesktop()'s own requirements-then-value search (chooseBoard,
   chooseRam, chooseCooler, chooseCase, choosePsu) picks a fresh compatible
   replacement exactly as it would for a from-scratch automatic build --
   there is deliberately no second, separate "repair" algorithm to keep in
   sync with the real one.

   Every entry point that can change a desktop slot -- the part combobox
   (selectPartComboOption), the site search box (§27), and restored
   localStorage/URL builds (§28, see validateRestoredDesktopBuild()) -- goes
   through this same resolveManualSelectionChange() pipeline (§26).
   ============================================================================ */
var pendingRepairConflict=null;   /* {slot,newIndex,conflicts} -- awaiting an unlock-and-retry */
var lastDesktopRepair=null;       /* {anchor:{slot,fromName,toName}, changes:[...]} -- §18 banner */
var restoredBuildWarning=null;    /* §28 -- set once by validateRestoredDesktopBuild() at load */
var SLOT_LABEL={cpu:"Processor",mobo:"Motherboard",gpu:"Graphics card",ram:"Memory",ssd:"Storage",cool:"Cooler",kase:"Case",psu:"Power supply"};

function isHardHeld(k){ return !!(lockedMap[k]||ownedMap[k]); }
function partLabel(k,idx){ var it=CAT[k]&&CAT[k][idx]; return it?it.n:"(unavailable)"; }
function conflict(slot,reason){ return { slot:slot, label:partLabel(slot,sel[slot]), reason:reason, canUnlock:!!lockedMap[slot] }; }

function boardOkFor(board,cpu){ return !!(board&&cpu&&boardSupportsCpu(board,cpu)&&vrmRank(board)>=neededVrmRank(cpu)&&(!wifiReq||board.wifi)); }
function ramOkFor(ram,board){ return !!(ram&&board&&ram.ddr===board.ddr); }
function coolOkFor(cool,cpu,kase){ return !!(cool&&cpu&&coolerSupportsCpu(cool,cpu)&&coolerIsSelectable(cool,cpu)&&(!kase||coolerPhysicalState(cool,kase)!==false)); }
function psuOkFor(psu,ctx,gpu,kase){ return !!(psu&&psu.w>=neededPSU(ctx,CAT)&&psuConnectorState(psu,gpu)!==false&&(!kase||psuFits(psu,kase)!==false)); }

/* Build the candidate `manual` map for anchoring slot `anchorSlot` at `newIdx`, per the
   dependency graph (§13). Returns {conflicts, manual}. If conflicts is non-empty the change
   must be rejected outright (§15/§16/§20) -- manual is not meaningful in that case. */
function buildManualForAnchor(anchorSlot,newIdx){
  var ctx={cpu:sel.cpu,mobo:sel.mobo,gpu:sel.gpu,ram:sel.ram,cool:sel.cool,kase:sel.kase,psu:sel.psu,ssd:sel.ssd};
  ctx[anchorSlot]=newIdx;
  var out={};out[anchorSlot]=newIdx;
  var conflicts=[];
  /* keep(slot) pins slot at its current (compatible) value; free(slot) leaves it out of
     `out` so optimizeDesktop() resolves it fresh; hardConflict(slot) is used when the slot
     is locked/owned and incompatible -- the whole change is rejected. */
  function settle(slot,ok,mkConflict){
    if(ok){out[slot]=ctx[slot];return true;}
    if(isHardHeld(slot)){conflicts.push(mkConflict());return false;}
    return false; /* left out of `out` -- freed for optimizeDesktop to resolve */
  }

  if(anchorSlot==="cpu"){
    var newCpu=CAT.cpu[newIdx];
    settle("gpu",gpuIsAllowedWithCpu(CAT.gpu[ctx.gpu],newCpu),function(){return conflict("gpu","is not compatible with "+newCpu.n);});
    var moboKept=settle("mobo",boardOkFor(CAT.mobo[ctx.mobo],newCpu),function(){return conflict("mobo","is not compatible with "+newCpu.n+"'s platform");});
    if(!conflicts.length){
      if(moboKept){
        settle("ram",ramOkFor(CAT.ram[ctx.ram],CAT.mobo[ctx.mobo]),function(){return conflict("ram",CAT.ram[ctx.ram].ddr+" memory does not match the current motherboard");});
      }else if(isHardHeld("ram")){
        var ramIt=CAT.ram[ctx.ram];
        var probe=chooseBoard(newCpu,ramIt.ddr,CAT,{},ownedMap,wifiReq,Infinity,undefined);
        if(!probe)conflicts.push(conflict("ram","cannot be reused with any verified motherboard that supports "+newCpu.n));
        else out.ram=ctx.ram;
      }
    }
    if(!conflicts.length){
      settle("cool",coolOkFor(CAT.cool[ctx.cool],newCpu,moboKept?CAT.kase[ctx.kase]:null),function(){return conflict("cool","does not support "+newCpu.n+"'s socket/cooling requirement");});
    }
    if(!conflicts.length&&moboKept){
      settle("kase",boardFormFits(CAT.kase[ctx.kase],CAT.mobo[ctx.mobo])&&(!CAT.gpu[ctx.gpu]||(gpuPhysicalState(CAT.gpu[ctx.gpu],CAT.kase[ctx.kase])!==false&&gpuThicknessState(CAT.gpu[ctx.gpu],CAT.kase[ctx.kase])!==false))&&coolerPhysicalState(CAT.cool[out.cool!==undefined?out.cool:ctx.cool],CAT.kase[ctx.kase])!==false,function(){return conflict("kase","no longer fits after this change");});
    }else if(!conflicts.length&&isHardHeld("kase")){
      conflicts.push(conflict("kase","is locked, but the motherboard must change for "+newCpu.n+" -- unlock the case to continue"));
    }
    if(!conflicts.length){
      settle("psu",psuOkFor(CAT.psu[ctx.psu],ctx,CAT.gpu[ctx.gpu],moboKept?CAT.kase[ctx.kase]:null),function(){return conflict("psu","is under-rated for "+newCpu.n+"'s system");});
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="gpu"){
    var newGpu=CAT.gpu[newIdx];
    settle("cpu",gpuIsAllowedWithCpu(newGpu,CAT.cpu[ctx.cpu]),function(){return conflict("cpu","cannot pair with "+newGpu.n);});
    if(!conflicts.length){
      out.mobo=ctx.mobo;out.ram=ctx.ram;out.cool=ctx.cool; /* §21 -- unaffected by a GPU change */
      settle("kase",!!(CAT.kase[ctx.kase]&&gpuPhysicalState(newGpu,CAT.kase[ctx.kase])!==false&&gpuThicknessState(newGpu,CAT.kase[ctx.kase])!==false),function(){return conflict("kase","does not have clearance for "+newGpu.n);});
      settle("psu",psuOkFor(CAT.psu[ctx.psu],ctx,newGpu,CAT.kase[ctx.kase]),function(){return conflict("psu","is under-rated or missing the connector "+newGpu.n+" needs");});
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="mobo"){
    var newBoard=CAT.mobo[newIdx];
    if(wifiReq&&!newBoard.wifi)conflicts.push({slot:"mobo",label:newBoard.n,reason:"does not include the Wi-Fi + Bluetooth this build requires",canUnlock:false});
    var cpuKept=!conflicts.length&&settle("cpu",boardOkFor(newBoard,CAT.cpu[ctx.cpu]),function(){return conflict("cpu","is not supported by "+newBoard.n);});
    if(!conflicts.length)settle("ram",ramOkFor(CAT.ram[ctx.ram],newBoard),function(){return conflict("ram",CAT.ram[ctx.ram].ddr+" memory does not match "+newBoard.n+" ("+newBoard.ddr+")");});
    if(!conflicts.length)settle("kase",boardFormFits(CAT.kase[ctx.kase],newBoard),function(){return conflict("kase","does not support "+newBoard.n+"'s form factor");});
    if(!conflicts.length){
      if(cpuKept)settle("cool",coolOkFor(CAT.cool[ctx.cool],CAT.cpu[ctx.cpu],null),function(){return conflict("cool","does not support the processor on this board");});
      else if(isHardHeld("cool"))conflicts.push(conflict("cool","is locked, but "+newBoard.n+" needs a different processor -- unlock the cooler, or unlock/replace the processor first"));
    }
    if(!conflicts.length){
      out.gpu=ctx.gpu;
      if(cpuKept)settle("psu",psuOkFor(CAT.psu[ctx.psu],ctx,CAT.gpu[ctx.gpu],CAT.kase[ctx.kase]),function(){return conflict("psu","is under-rated for this platform");});
      else if(isHardHeld("psu"))conflicts.push(conflict("psu","is locked, but "+newBoard.n+" needs a different processor -- unlock the power supply, or unlock/replace the processor first"));
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="ram"){
    var newRam=CAT.ram[newIdx];
    var moboKept2=settle("mobo",ramOkFor(newRam,CAT.mobo[ctx.mobo]),function(){return conflict("mobo",CAT.mobo[ctx.mobo].ddr+" board cannot use "+newRam.ddr+" memory");});
    if(!conflicts.length){
      if(moboKept2){
        out.cpu=ctx.cpu;out.gpu=ctx.gpu;out.cool=ctx.cool;out.kase=ctx.kase;out.psu=ctx.psu;
      }else{
        var probe2=chooseBoard(CAT.cpu[ctx.cpu],newRam.ddr,CAT,{},ownedMap,wifiReq,Infinity,undefined);
        if(!probe2)conflicts.push({slot:"mobo",label:"(no compatible motherboard)",reason:"no verified "+newRam.ddr+" motherboard supports the current processor",canUnlock:false});
        else{out.cpu=ctx.cpu;out.gpu=ctx.gpu;}
      }
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="cool"){
    var newCool=CAT.cool[newIdx];
    if(!coolOkFor(newCool,CAT.cpu[ctx.cpu],null)){
      conflicts.push({slot:"cool",label:newCool.n,reason:"does not support "+CAT.cpu[ctx.cpu].n+"'s socket/cooling requirement",canUnlock:false});
    }else{
      out.cpu=ctx.cpu;out.mobo=ctx.mobo;out.gpu=ctx.gpu;out.ram=ctx.ram;out.psu=ctx.psu;
      settle("kase",coolerPhysicalState(newCool,CAT.kase[ctx.kase])!==false,function(){return conflict("kase","does not have clearance for "+newCool.n);});
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="kase"){
    var newKase=CAT.kase[newIdx];
    if(!boardFormFits(newKase,CAT.mobo[ctx.mobo]))conflicts.push({slot:"mobo",label:CAT.mobo[ctx.mobo].n,reason:newKase.n+" does not support this motherboard's form factor",canUnlock:false});
    if(!conflicts.length&&CAT.gpu[ctx.gpu]&&(gpuPhysicalState(CAT.gpu[ctx.gpu],newKase)===false||gpuThicknessState(CAT.gpu[ctx.gpu],newKase)===false))conflicts.push({slot:"gpu",label:CAT.gpu[ctx.gpu].n,reason:"does not fit inside "+newKase.n,canUnlock:false});
    if(!conflicts.length){
      out.cpu=ctx.cpu;out.mobo=ctx.mobo;out.gpu=ctx.gpu;out.ram=ctx.ram;
      settle("cool",coolerPhysicalState(CAT.cool[ctx.cool],newKase)!==false,function(){return conflict("cool","does not fit inside "+newKase.n);});
      settle("psu",psuFits(CAT.psu[ctx.psu],newKase)!==false,function(){return conflict("psu","is physically too large for "+newKase.n);});
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="psu"){
    var newPsu=CAT.psu[newIdx];
    if(!psuOkFor(newPsu,ctx,CAT.gpu[ctx.gpu],CAT.kase[ctx.kase])){
      conflicts.push({slot:"psu",label:newPsu.n,reason:"does not meet the "+neededPSU(ctx,CAT)+"W / connector / physical-fit requirement of the current build",canUnlock:false});
    }else{
      out.cpu=ctx.cpu;out.mobo=ctx.mobo;out.gpu=ctx.gpu;out.ram=ctx.ram;out.cool=ctx.cool;out.kase=ctx.kase;
    }
    out.ssd=ctx.ssd;
  }else if(anchorSlot==="ssd"){
    out.cpu=ctx.cpu;out.mobo=ctx.mobo;out.gpu=ctx.gpu;out.ram=ctx.ram;out.cool=ctx.cool;out.kase=ctx.kase;out.psu=ctx.psu;
  }
  return {conflicts:conflicts,manual:out};
}

/* §19 — atomic: the candidate manual map is verified by actually solving with it BEFORE
   `manual` is mutated or anything is rendered, so the page can never show (or save) an
   intermediate/impossible configuration. §26 — this is the single entry point every manual
   desktop-slot change goes through: the combobox, site search, and restored builds. */
function resolveManualSelectionChange(k,newIndex){
  if(!CAT[k]||!CAT[k][newIndex])return;
  if(newIndex===sel[k]&&manual[k]===newIndex){pendingRepairConflict=null;renderDesktopRepairNote();return;}
  restoredBuildWarning=null;
  var built=buildManualForAnchor(k,newIndex);
  if(built.conflicts.length){
    pendingRepairConflict={slot:k,newIndex:newIndex,conflicts:built.conflicts};
    renderDesktopRepairNote();
    return;
  }
  BK_ESTIMATE_POOL=false;
  var probe=optimizeDesktop(budget,uc,res,built.manual,ownedMap,lockedMap,CAT,setupCost(),wifiReq,{goal:goal});
  var usedEstimates=false;
  if(!probe){
    /* Pass 2 -- the platform exists, but not every part on it has a price we re-read
       today. Build it and say so, rather than refusing a compatible combination. */
    BK_ESTIMATE_POOL=true;
    probe=optimizeDesktop(budget,uc,res,built.manual,ownedMap,lockedMap,CAT,setupCost(),wifiReq,{goal:goal});
    usedEstimates=!!probe;
    if(!probe){
      BK_ESTIMATE_POOL=false;
      pendingRepairConflict={slot:k,newIndex:newIndex,conflicts:[{slot:k,label:partLabel(k,newIndex),reason:"BuildKit could not assemble a complete platform around this choice -- no compatible motherboard, memory or cooler exists in the catalogue for it.",canUnlock:false}]};
      renderDesktopRepairNote();
      return;
    }
  }
  /* The flag has to survive into renderDesktop(), which solves again off `manual`. */
  BK_ESTIMATE_POOL=usedEstimates;
  var oldSel={};SLOT_KEYS.forEach(function(s){oldSel[s]=sel[s];});
  manual=built.manual;
  pendingRepairConflict=null;
  renderDesktop();
  var changes=SLOT_KEYS.filter(function(s){return s!==k&&sel[s]!==oldSel[s];}).map(function(s){
    return {slot:s,fromName:partLabel(s,oldSel[s]),toName:partLabel(s,sel[s])};
  });
  lastDesktopRepair={anchor:{slot:k,fromName:partLabel(k,oldSel[k]),toName:partLabel(k,newIndex)},changes:changes,estimated:usedEstimates};
  renderDesktopRepairNote();
}

/* §18 — visual feedback, no modal: a plain banner in the existing BuildKit technical style. */
function renderDesktopRepairNote(){
  var el=byId("repairNote");if(!el)return;
  if(restoredBuildWarning){
    el.className="repair-note warn";el.hidden=false;
    el.innerHTML="<b>RESTORED BUILD</b><div class='repair-note-detail'>"+esc(restoredBuildWarning)+"</div>";
    return;
  }
  if(pendingRepairConflict){
    var c=pendingRepairConflict,lockable=c.conflicts.filter(function(x){return x.canUnlock;});
    el.className="repair-note warn";el.hidden=false;
    el.innerHTML="<b>COULD NOT APPLY THIS CHANGE</b><ul class='mini-list'>"+
      c.conflicts.map(function(x){return "<li><b>"+esc(SLOT_LABEL[x.slot]||x.slot)+":</b> "+esc(x.label)+" "+esc(x.reason)+"</li>";}).join("")+
      "</ul>"+
      (lockable.length?"<div class='repair-note-actions'><button type='button' class='copybtn' data-repair-unlock='"+lockable.map(function(x){return x.slot;}).join(",")+"' data-repair-retry-slot='"+esc(c.slot)+"' data-repair-retry-index='"+c.newIndex+"'>Unlock "+lockable.map(function(x){return esc(x.label);}).join(" &amp; ")+" and change platform</button></div>":"");
    return;
  }
  if(lastDesktopRepair&&lastDesktopRepair.changes&&lastDesktopRepair.changes.length){
    /* §16 -- a manual change that cascades to OTHER parts gets the compact "PLATFORM UPDATED"
       summary (every affected slot, including the part you actually touched, listed as one
       before -> after list plus the reason) rather than a modal; a change that stayed on the
       same platform (no dependents moved) keeps the simpler single-slot line below instead. */
    var a=lastDesktopRepair.anchor;
    var rows=[{slot:a.slot,fromName:a.fromName,toName:a.toName}].concat(lastDesktopRepair.changes);
    el.className="repair-note info";el.hidden=false;
    el.innerHTML="<b>PLATFORM UPDATED</b>"+
      "<div class='repair-note-detail'><ul class='mini-list'>"+
      rows.map(function(x){return "<li><b>"+esc(SLOT_LABEL[x.slot]||x.slot)+":</b> "+esc(x.fromName)+" &rarr; "+esc(x.toName)+"</li>";}).join("")+
      "</ul>Reason: changing the "+esc((SLOT_LABEL[a.slot]||a.slot).toLowerCase())+" to \""+esc(a.toName)+"\" required updating the part(s) above to keep the platform compatible."+
      /* If the only way to complete this platform was to use estimate-priced parts, the
         build total is an estimate and the note has to say so where the number is. */
      (lastDesktopRepair.estimated
        ? "<div class='finepr'>No verified price was on record for every part this platform needs, so some rows use an estimate and the build total is approximate. Rows marked ESTIMATE are the ones affected.</div>"
        : "")+
      "</div>";
    return;
  }
  if(lastDesktopRepair&&lastDesktopRepair.estimated){
    var an=lastDesktopRepair.anchor;
    el.className="repair-note info";el.hidden=false;
    el.innerHTML="<b>ESTIMATED BUILD TOTAL</b><div class='repair-note-detail'>"+
      esc(an.toName)+" is on a platform with no verified price on record for every part it needs, "+
      "so some rows use an estimate and the build total is approximate.</div>";
    return;
  }
  el.hidden=true;el.innerHTML="";
}

/* §28 — restored (localStorage/URL) builds may encode a combination that no longer resolves
   (catalogue/price data changed since it was saved, or it was saved by an older version of
   this page). Repair it before the very first render rather than showing whatever the raw
   restored state produces. */
function validateRestoredDesktopBuild(){
  var direct=optimizeDesktop(budget,uc,res,manual,ownedMap,lockedMap,CAT,setupCost(),wifiReq,{goal:goal});
  if(direct)return;
  var heldOnly={};
  SLOT_KEYS.forEach(function(k){if(isHardHeld(k)&&manual[k]!==undefined)heldOnly[k]=manual[k];});
  var withHeldOnly=optimizeDesktop(budget,uc,res,heldOnly,ownedMap,lockedMap,CAT,setupCost(),wifiReq,{goal:goal});
  if(withHeldOnly){
    manual=heldOnly;
    restoredBuildWarning="BuildKit adjusted your restored build: one or more automatically-selected parts were no longer compatible or in stock, so they were replaced. Your locked and owned parts were kept.";
    return;
  }
  var lockedNames=SLOT_KEYS.filter(isHardHeld).map(function(k){return partLabel(k,manual[k]);});
  manual={};lockedMap={};ownedMap={};BK_ESTIMATE_POOL=false;
  restoredBuildWarning="BuildKit could not restore your saved build"+
    (lockedNames.length?" -- even your locked/owned parts ("+lockedNames.join(", ")+") no longer form a compatible platform":"")+
    ". Starting from a fresh automatic build instead.";
}

function selectPartComboOption(k,index){
  if(!CAT[k]||!CAT[k][index])return;
  partSearch[k]="";closePartCombo(k,false);
  resolveManualSelectionChange(k,index);
}
function openPartCombo(k,query,input){
  var menu=byId("part-list-"+k),toggle=document.querySelector("[data-part-toggle='"+k+"']"),count=byId("part-count-"+k);if(!menu||!input)return null;
  closeOtherPartCombos(k);
  var state=buildPartComboMatches(k,query);menu.innerHTML=partComboMenuMarkup(k,state);menu.hidden=false;input.setAttribute("aria-expanded","true");input.dataset.activeIndex="-1";if(toggle)toggle.setAttribute("aria-expanded","true");if(count)count.textContent=partComboCountText(state);
  menu.querySelectorAll("[data-part-option]").forEach(function(button){button.addEventListener("mousedown",function(e){e.preventDefault();});button.addEventListener("click",function(){selectPartComboOption(k,+button.dataset.partIndex);});});
  return state;
}
function bindPartCombo(input){
  var k=input.dataset.partCombo,wrap=input.closest(".part-combo"),toggle=document.querySelector("[data-part-toggle='"+k+"']");
  input.addEventListener("focus",function(){var current=CAT[k]&&CAT[k][sel[k]];if(current&&input.value===current.n)input.select();openPartCombo(k,"",input);});
  input.addEventListener("input",function(){partSearch[k]=input.value;openPartCombo(k,input.value,input);});
  input.addEventListener("keydown",function(e){
    var menu=byId("part-list-"+k),buttons=menu?Array.prototype.slice.call(menu.querySelectorAll("[data-part-option]")):[],active=+(input.dataset.activeIndex||-1);
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault();if(menu&&menu.hidden)openPartCombo(k,input.value,input);buttons=menu?Array.prototype.slice.call(menu.querySelectorAll("[data-part-option]")):[];if(!buttons.length)return;
      active=e.key==="ArrowDown"?Math.min(buttons.length-1,active+1):Math.max(0,active<0?buttons.length-1:active-1);input.dataset.activeIndex=String(active);
      buttons.forEach(function(button,i){button.classList.toggle("active",i===active);button.setAttribute("aria-selected",(i===active).toString());});input.setAttribute("aria-activedescendant",buttons[active].id);buttons[active].scrollIntoView({block:"nearest"});
    }else if(e.key==="Enter"){
      if(active>=0&&buttons[active]){e.preventDefault();buttons[active].click();return;}
      var exact=(CAT[k]||[]).findIndex(function(item){return pcSearchNormalize(item.n)===pcSearchNormalize(input.value)||pcSearchNormalize(item.id)===pcSearchNormalize(input.value);});if(exact>=0){e.preventDefault();selectPartComboOption(k,exact);}
    }else if(e.key==="Escape"){e.preventDefault();closePartCombo(k,true);input.select();}
  });
  if(toggle)toggle.addEventListener("click",function(){var menu=byId("part-list-"+k);if(menu&&!menu.hidden){closePartCombo(k,false);return;}input.focus();input.select();openPartCombo(k,"",input);});
  if(wrap)wrap.addEventListener("focusout",function(){window.setTimeout(function(){if(!wrap.contains(document.activeElement))closePartCombo(k,true);},0);});
}
function renderSlots(){
  byId("slots").innerHTML=SLOTS.map(function(sl){
    var k=sl[0],item=(CAT[k]||[])[sel[k]]||null,p=priceOfSlot(k,sel[k],ownedMap,CAT,sel),warning=componentValueWarning(k,item),value=partSearch[k]||(item?item.n:"");
    return "<div class='slot'><div class='cat'>"+sl[1]+"</div><div class='slot-main'><div class='part-combo'><input type='search' class='part-combo-input' data-part-combo='"+k+"' value='"+esc(value)+"' placeholder='Search or choose "+esc(sl[1])+"' role='combobox' aria-autocomplete='list' aria-expanded='false' aria-controls='part-list-"+k+"' aria-label='Search or choose "+esc(sl[1])+"' autocomplete='off' spellcheck='false'><button type='button' class='part-combo-toggle' data-part-toggle='"+k+"' aria-label='Show all "+esc(sl[1])+" options' aria-expanded='false' aria-controls='part-list-"+k+"'>▾</button><div class='part-menu' id='part-list-"+k+"' data-part-menu='"+k+"' role='listbox' aria-label='"+esc(sl[1])+" options' hidden></div></div><div class='part-count' id='part-count-"+k+"' aria-live='polite'>"+(CAT[k]||[]).length+" options available</div><div class='slot-controls'><button type='button' data-lock='"+k+"' class='"+(lockedMap[k]?"active":"")+"'>"+(lockedMap[k]?"Locked":"Lock")+"</button><button type='button' data-own='"+k+"' class='"+(ownedMap[k]?"active":"")+"'>"+(ownedMap[k]?"Owned · ₹0":"I own this")+"</button></div>"+componentLinkActions(item)+"<div class='pricecheck'>"+esc(priceNote(k,item))+(warning?"<br><span class='value-warning'>"+warning+"</span>":"")+"</div></div><div class='pr-col'>"+(p===null&&partIsEst(item)?estMoney(componentPrice(item),true):money(p))+"</div></div>";
  }).join("");
  document.querySelectorAll("[data-part-combo]").forEach(bindPartCombo);
  document.querySelectorAll("[data-lock]").forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.lock;lockedMap[k]=!lockedMap[k];if(lockedMap[k])manual[k]=sel[k];else if(!ownedMap[k])delete manual[k];pendingRepairConflict=null;lastDesktopRepair=null;restoredBuildWarning=null;renderDesktop();renderDesktopRepairNote();});});
  document.querySelectorAll("[data-own]").forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.own;ownedMap[k]=!ownedMap[k];if(ownedMap[k])manual[k]=sel[k];else if(!lockedMap[k])delete manual[k];pendingRepairConflict=null;lastDesktopRepair=null;restoredBuildWarning=null;renderDesktop();renderDesktopRepairNote();});});
  if(window.bkSlots)window.bkSlots();
}
function syncDesktopControls(){
  byId("budget").value=budget;byId("wifiReq").checked=wifiReq;byId("windowsReq").checked=includeWindows;document.querySelectorAll("[data-aside]").forEach(function(i){if(document.activeElement!==i)i.value=aside[i.dataset.aside]||"";});
  document.querySelectorAll("[data-uc]").forEach(function(b){b.setAttribute("aria-pressed",(b.dataset.uc===uc).toString());});document.querySelectorAll("[data-res]").forEach(function(b){b.setAttribute("aria-pressed",(+b.dataset.res===res).toString());});
}

/* §3 — provenance is available on demand for every record, without cluttering the card. */
function sourceBox(item,name){
  var offers=(item.offers||[]),conf=(typeof confOf==="function")?confOf(item):null,o=lowestOffer(item);
  var rows="";
  var specUrl=normalizeExternalUrl(item.specSource);
  rows+="<dt>Specification source</dt><dd>"+(specUrl?"<a href='"+esc(specUrl)+"' target='_blank' rel='noopener noreferrer'>Open recorded source</a>":"No source recorded")+"</dd>";
  if(item.modelName)rows+="<dt>Claim audit</dt><dd><a href='audit.html?id="+encodeURIComponent(item.id)+"'>Inspect every stored claim for this laptop</a></dd>";
  if(item.modelName)rows+="<dt>Evidence limits</dt><dd>"+(item.fieldEvidence?"Some fields have a dated manufacturer check. Other fields still need review.":"Recorded specifications have not had a complete independent field-by-field audit.")+" Editorial scores are not benchmark results.</dd>";
  if(item.fieldEvidence)rows+="<dt>Field checks</dt><dd>"+Object.keys(item.fieldEvidence).map(function(k){return esc(k)+" · "+esc(item.fieldEvidence[k].checkedAt);}).join("<br>")+"</dd>";
  var cons=item.consensus||consensusPrice(item);
  if(cons){
    rows+="<dt>How this price is set</dt><dd>"+
      (cons.retailers>=2
        ? (cons.method==="TRIMMED_MEAN"?"Trimmed average":"Average")+" of "+cons.retailers+" retailers ("+cons.used+" used after trimming"+(cons.excluded?", "+cons.excluded+" outlier(s) excluded":"")+") \u2014 range "+money(cons.low)+"\u2013"+money(cons.high)
        : "Single retailer \u2014 not a market average")+"</dd>";
  }
  if(offers.length){
    rows+="<dt>Price sources</dt><dd>"+offers.map(function(x){
      var q=x.sourceQuality==="PRODUCT_PAGE"?"product page":x.sourceQuality==="CATEGORY_PAGE"?"category page — indicative only":"no URL recorded";
      var xhref=buildAffiliateUrl(x.sourceUrl);
      var link=xhref?"<a href='"+esc(xhref)+"' target='_blank' rel='"+outboundRel(xhref)+"'>"+esc(x.retailer)+"</a>":esc(x.retailer);
      return link+" · "+estMoney(x.p,offerIsEst(x))+" · "+q+(x.priceCheckStatus?" · Latest price check "+esc(x.priceCheckStatus.replaceAll("_"," "))+" ("+esc(x.priceAttemptedAt)+"): "+esc(x.priceCheckNote):"")+(x.suspect?" · <b>flagged: "+esc(x.suspectReason||"inconsistent with tier pricing")+"</b>":"");
    }).join("<br>")+"</dd>";
    if(o)rows+="<dt>Last checked</dt><dd>"+esc(getFreshness(o.checkedAt).label)+"</dd>";
  }else rows+="<dt>Price sources</dt><dd>None recorded — price shown as not verified</dd>";
  if(conf)rows+="<dt>Confidence</dt><dd>"+esc(conf.label)+" — "+esc(conf.note)+"</dd>";
  return "<details class='srcbox'><summary>View data sources</summary><dl>"+rows+"</dl></details>";
}
function laptopUpgradeability(L){
  var score=0,parts=[];
  if(L&&L.ssdUpgradeable===true){score+=1;parts.push("replaceable SSD");}
  if(L&&Number.isFinite(L.storageSlots)&&L.storageSlots>=2){score+=1;parts.push("at least two storage slots; free slot not confirmed");}
  if(L&&L.ramSoldered===false){score+=2;parts.push("upgradeable RAM");}
  if(L&&L.wifiUpgradeable===true){score+=1;parts.push("replaceable Wi-Fi card");}
  return {score:score,parts:parts,summary:parts.length?parts.join(" · "):L&&L.ramSoldered===true&&L.ssdUpgradeable===false?"Memory and storage cannot be upgraded later.":"Not stated. Check the service manual for this model."};
}
function verifiedFact(label,value){
  if(value===null||value===undefined||value===""||value===false)return "";
  return "<li><b>"+esc(label)+":</b> "+esc(value)+"</li>";
}
function laptopVerifiedFacts(L,compact){
  var facts=[];
  facts.push(["CPU",L.cpu]);
  var gpu=L.gpu||"";
  if(gpu&&Number.isFinite(L.vram))gpu+=" · "+L.vram+"GB VRAM";
  if(gpu&&Number.isFinite(L.tgp))gpu+=" · "+L.tgp+"W TGP";
  facts.push(["GPU",gpu]);
  var display=[Number.isFinite(L.dispSize)?L.dispSize+"″":null,L.res,Number.isFinite(L.refreshHz)?L.refreshHz+"Hz":null,L.panelType,Number.isFinite(L.brightness)?L.brightness+" nits":null,L.colorCoverage].filter(Boolean).join(" · ");
  facts.push(["Display",display]);
  facts.push(["Memory / storage",[L.ram,L.ramType,L.ssd].filter(Boolean).join(" · ")]);
  var carry=[Number.isFinite(L.batteryWh)?L.batteryWh+"Wh":null,Number.isFinite(L.weight)?L.weight+"kg":null].filter(Boolean).join(" · ");
  facts.push(["Battery / weight",carry]);
  if(!compact){facts.push(["Ports",L.ports]);facts.push(["Wireless",L.wifi]);facts.push(["Webcam",L.webcam]);facts.push(["Warranty",L.warranty]);}
  return facts.map(function(x){return verifiedFact(x[0],x[1]);}).join("");
}
/* §5 — advanced-filter definitions used both to evaluate the filter (laptopPassesFilters,
   above) and to render/clear an active-filter chip row. Only the "More filters" drawer
   controls are tracked here: the primary-use/priority chips already show their own
   pressed state inline and always have a selection, so "active vs default" is ambiguous
   for them in a way it isn't for these all-default-to-"any"/unchecked controls. */
var LAPTOP_FILTER_DEFS=[
  {id:"fltBrand",type:"select",def:"any",label:function(v){return v;}},
  /* Was v==="win"?"Windows":"macOS", written before the ChromeOS option existed -- so the
     ChromeOS filter showed an active chip reading "macOS". */
  {id:"fltOS",type:"select",def:"any",label:function(v){return {win:"Windows",mac:"macOS",chrome:"ChromeOS"}[v]||v;}},
  {id:"fltSize",type:"select",def:"any",label:function(v){
    /* Was a ternary chain whose final branch caught everything, so a value it did not
       know about was mislabelled rather than shown as-is. A lookup cannot fall through. */
    return {small:"13–14″ display",med:"15–16″ display",large:"17″+ display",aio:"24–25″ AIO"}[v]||v;
  }},
  {id:"fltWeight",type:"select",def:"any",label:function(v){return "Under "+v+"kg";}},
  {id:"fltRam",type:"select",def:"any",label:function(v){return v+"GB+ RAM";}},
  {id:"fltGpuTier",type:"select",def:"any",label:function(v){return {dedicated:"Dedicated GPU",mainstream:"Mainstream gaming GPU",strong:"Strong gaming GPU",highend:"High-end gaming GPU"}[v]||v;}},
  {id:"fltGpu",type:"check",label:"Dedicated GPU (RTX/RX/Arc)"},
  {id:"fltOled",type:"check",label:"OLED"},
  {id:"flt120",type:"check",label:"120Hz+"},
  {id:"fltTouch",type:"check",label:"Touch"},
  {id:"flt2in1",type:"check",label:"2-in-1"},
  {id:"fltUpRam",type:"check",label:"Upgradeable RAM"},
  {id:"fltUpSsd",type:"check",label:"Upgradeable SSD"},
  {id:"fltTB",type:"check",label:"USB4 / Thunderbolt"}
];
function activeLaptopFilters(){
  return LAPTOP_FILTER_DEFS.map(function(f){
    var el=byId(f.id);if(!el)return null;
    if(f.type==="select"){if(el.value===f.def)return null;return {id:f.id,text:f.label(el.value)};}
    if(!el.checked)return null;return {id:f.id,text:f.label};
  }).filter(Boolean);
}
function clearOneLaptopFilter(id){
  var f=LAPTOP_FILTER_DEFS.filter(function(x){return x.id===id;})[0];if(!f)return;
  var el=byId(f.id);if(!el)return;
  if(f.type==="select")el.value=f.def;else el.checked=false;
}
function renderLaptopFilterChips(){
  var host=byId("laptopFilterChips");if(!host)return;
  var active=activeLaptopFilters();
  if(!active.length){host.innerHTML="";host.hidden=true;return;}
  host.hidden=false;
  host.innerHTML=active.map(function(a){return "<button type='button' class='active-fchip' data-clear-filter='"+esc(a.id)+"'>"+esc(a.text)+" <span aria-hidden='true'>✕</span></button>";}).join("")+
    "<button type='button' class='clear-all-fchip' id='clearAllLaptopFilters'>Clear all</button>";
  host.querySelectorAll("[data-clear-filter]").forEach(function(b){b.addEventListener("click",function(){clearOneLaptopFilter(b.dataset.clearFilter);renderLaptops();});});
  var ca=byId("clearAllLaptopFilters");if(ca)ca.addEventListener("click",function(){resetAllLaptopFilters();renderLaptops();});
}
/* §9 — compare-selection tray. Up to two laptops can be queued from the Finder; "Compare"
   drops them straight into the existing cmpB/cmpC selects (cmpA keeps whatever it already
   held, defaulting to "Current desktop build") and jumps to the Compare tab — reusing the
   real compare table rather than building a second one. */
var laptopCompareSel=[];
function toggleLaptopCompare(id,btn){
  var idx=laptopCompareSel.indexOf(id);
  if(idx>=0){laptopCompareSel.splice(idx,1);}
  else{
    if(laptopCompareSel.length>=4){
      var removedId=laptopCompareSel.shift();
      var removedBtn=document.querySelector("[data-compare='"+removedId+"']");
      if(removedBtn){removedBtn.setAttribute("aria-pressed","false");removedBtn.classList.remove("active");removedBtn.textContent="+ Compare";}
    }
    laptopCompareSel.push(id);
  }
  if(btn){var on=laptopCompareSel.indexOf(id)>=0;btn.setAttribute("aria-pressed",on.toString());btn.classList.toggle("active",on);btn.textContent=on?"✓ Compare":"+ Compare";}
  renderCompareTray();
}
function renderCompareTray(){
  var tray=byId("compareTray");if(!tray)return;
  if(!laptopCompareSel.length){tray.classList.remove("show");tray.innerHTML="";return;}
  var names=laptopCompareSel.map(function(id){var L=LAPTOPS.find(function(x){return x.id===id;});return L?L.brand+" "+L.modelName:id;});
  tray.classList.add("show");
  tray.innerHTML="<span class='ct-count'>"+laptopCompareSel.length+" selected</span><span class='ct-names'>"+names.map(esc).join(" vs ")+"</span><button type='button' class='btn' id='compareTrayGo'>"+(laptopCompareSel.length>1?"Compare":"Pick another")+"</button><button type='button' class='ct-clear' id='compareTrayClear' aria-label='Clear compare selection'>✕</button>";
  byId("compareTrayGo").addEventListener("click",function(){
cmpSlots=laptopCompareSel.concat(["","","",""]).slice(0,4);fillCompare();switchTab("compare",true);
  });
  byId("compareTrayClear").addEventListener("click",function(){
    laptopCompareSel.slice().forEach(function(id){var b=document.querySelector("[data-compare='"+id+"']");if(b){b.setAttribute("aria-pressed","false");b.classList.remove("active");b.textContent="+ Compare";}});
    laptopCompareSel=[];renderCompareTray();
  });
}
function renderLaptopCard(L,badge){
  var status=laptopPriceStatus(L),p=laptopBuyPrice(L),over=(p===null)?null:p-lbudget,warning=laptopValueWarning(L),valueBadge=warning?"":laptopValueBadge(L),up=laptopUpgradeability(L);
  var labels=(LBEST[L.id]||[]).map(function(x){return "<span class='bestat'>"+esc(x)+"</span>";}).join("");
  var cb=L.catalogueStatus||"CURRENT_2026",ct=cb==="CURRENT_2026"?"2026 CURRENT":cb==="CURRENT_2025"?"2025 CURRENT":cb==="VALUE_OLDER_MODEL"?"VALUE · OLDER MODEL":cb==="OUT_OF_STOCK"?"OUT OF STOCK":cb.replaceAll("_"," "),cc=cb.indexOf("CURRENT")===0?"current":cb==="VALUE_OLDER_MODEL"?"value":"oos",catalogueBadge="<span class='catalogue-badge "+cc+"'>"+esc(ct)+"</span>";
  var storeCount=(L.offers||[]).filter(function(o){return offerTrust(o)==="TRUSTED";}).length;
  /* rev 5 — the card carries a badge, not a paragraph. The full sentence ("read from the
     listing, not confirmed on the product page…") still appears in the details modal and in
     the data-sources box; repeating it on every card cost three lines and said the same
     thing thirty times per screen. The badge keeps the DISTINCTION, which is the part that
     matters — a store-verified price and a listing price are not the same claim. */
  var evBadge=
    status.kind==="VERIFIED" ? "<span class='ev-badge ev-ok' title='"+esc(status.detail)+"'>\u2713 Price checked "+esc(snapshotDateLabel(laptopPriceDate(L)))+"</span>" :
    status.kind==="LISTING"  ? "<span class='ev-badge ev-listing' title='"+esc(status.detail)+"'>Not confirmed on the store page</span>" :
    status.kind==="OPERATOR" ? "<span class='ev-badge ev-operator' title='"+esc(status.detail)+"'>Not confirmed on the store page</span>" :
    (status.kind==="STALE"||status.kind==="CONFLICT") ? "<span class='ev-badge ev-stale' title='"+esc(status.detail)+"'>\u21BB "+esc(status.headline==="PRICE CONFLICT"?"Stores disagree":"Price may be stale")+"</span>" :
    "";
  var est=laptopPriceIsEst(L);
  if(est&&status.kind==="VERIFIED")evBadge="<span class='ev-badge ev-listing'>Not confirmed on the store page</span>";
  var priceBlock=status.kind==="VERIFIED"
    ?"<span class='amt'>"+estMoney(status.price,est)+"</span>"+evBadge
    /* rev 2 — a listing price is shown as a price, because one was genuinely observed and
       dated, but under its own heading so nobody reads it as a product-page verification. */
    :(status.kind==="LISTING"||status.kind==="OPERATOR")
    ?"<span class='amt'>"+estMoney(status.price,est)+"</span>"+evBadge
    /* rev 2 — STALE and CONFLICT both carry a real observed price and a headline that says
       what is wrong with it. The card used to drop them into the "PRICE NOT VERIFIED" branch,
       throwing away a price we genuinely hold and telling the buyer less than we know. That
       never showed while every offer was fresh; it appeared the moment the snapshot aged. */
    :(status.kind==="STALE"||status.kind==="CONFLICT")&&Number.isFinite(status.price)
    ?"<span class='amt'>"+estMoney(status.price,est)+"</span>"+evBadge
    :status.kind==="REFERENCE"&&Number.isFinite(status.price)
    ?"<span class='amt'>"+estMoney(status.price,est)+"</span><span class='ev-badge ev-stale'>"+(L.offers.some(function(o){return o.p===status.price&&o.inStock===false;})?"Sold out":"Stock not confirmed")+"</span><span class='conf-note'>"+esc(status.detail)+"</span>"
    :(status.kind==="RECHECK"||status.kind==="INDICATIVE")&&Number.isFinite(status.price)
    ?"<span class='amt'>"+estMoney(status.price,true)+"</span><span class='conf-note'>"+esc(status.detail)+"</span>"
    :"<span class='amt none'>No confirmed price</span><span class='conf-note'>"+esc(status.detail)+"</span>";
  /* §6/§10 — "why it fits" is up to 2 published strengths; "trade-off" is exactly one
     published downside. Both come straight from the exact-model record, never invented. */
  var fits=(L.strengths||[]).slice(0,2),tradeoff=(L.downsides||[])[0],recordIssues=laptopRecordIssues(L);
  /* One line each, clipped, with the full sentence on hover and in the modal. Two
     multi-line boxes made every card a different height and the grid rows ragged. */
  var fitBlock=
    (fits.length?"<p class='fit-line' title='"+esc(fits.join(" \u00B7 "))+"'><b>Fits</b> "+esc(fits[0])+"</p>":"")+
    (tradeoff?"<p class='fit-line trade' title='"+esc(tradeoff)+"'><b>Trade-off</b> "+esc(tradeoff)+"</p>":"");
  var best=(typeof buyLinksFor==="function"?buyLinksFor(L):[]).filter(function(x){return x.buyable&&x.url;})[0];
  var inCompare=(typeof laptopCompareSel!=="undefined"&&laptopCompareSel.indexOf(L.id)>=0);
  /* The buy button names the retailer it actually goes to. 103 records are sourced from
     Apple / MD Computers / PrimeABGB rather than Flipkart, and sending someone to an Apple
     Store page under a "View on Flipkart" label is the kind of small lie that costs trust. */
  /* Retailer names in the feed carry boilerplate suffixes — "ASUS India Store",
     "Apple Store Online" — which wrapped the CTA onto two lines in a three-up grid.
     Trimming the suffix leaves the part that identifies the shop. */
  var buyRetailer=((best&&best.offer&&best.offer.retailer)||"Flipkart")
    .replace(/\s+Online$/i,"").replace(/(\s+(Store|India))+$/i,"").trim()||"Flipkart";
  var actions="<div class='lcard-actions'>"+
    "<button type='button' class='lca-details' data-laptop='"+esc(L.id)+"'>View details</button>"+
    "<button type='button' class='lca-compare"+(inCompare?" active":"")+"' data-compare='"+esc(L.id)+"' aria-pressed='"+(inCompare?"true":"false")+"'>"+(inCompare?"✓ Compare":"+ Compare")+"</button>"+
    /* rev 2 — the CTA never renders as nothing. With a live product link it goes
       straight there; without one it falls back to a retailer search for this exact
       model, labelled so nobody thinks they are clicking a confirmed price. */
    (best
      ? "<a class='buy-btn' href='"+esc(buildAffiliateUrl(best.url))+"' target='_blank' rel='"+BUY_REL+"'>View at "+esc(buyRetailer)+" ↗</a>"
      : (normalizeExternalUrl(L.specSource)
          ? "<a class='buy-btn fallback' href='"+esc(buildAffiliateUrl(normalizeExternalUrl(L.specSource)))+"' target='_blank' rel='"+BUY_REL+"'>View source ↗</a>"
          : retailerSearchUrl(L)
          ? "<a class='buy-btn fallback' href='"+esc(retailerSearchUrl(L))+"' target='_blank' rel='"+BUY_REL+"'>Search retailer ↗</a>"
          : ""))+
    "</div>";
  /* Inline upgradeability meter. The old four-line box repeated the same sentence on
     roughly every card because almost no listing publishes RAM/SSD serviceability, so it
     carried no information while taking the most vertical space on the card. Five glyphs
     say the same thing; the sentence still lives in the details modal for the few records
     that do have upgrade points. */
  var upgradeMeter=up.parts.length?"<p class='upgrade-meter'>You can upgrade: <span class='meter-num'>"+esc(up.parts.join(", "))+"</span></p>":"";

  return "<article class='lcard"+(badge==="TOP PICK"?" best":badge==="STRETCH"?" stretch":"")+"'>"+
    "<div class='rank'><span>"+esc(L.brand)+" · "+esc(L.family||"")+"</span>"+(badge?"<span>"+esc(badge)+(badge==="STRETCH"&&over>0?" · "+fmt(over)+" over budget":"")+"</span>":"")+"</div>"+
    (labels?"<div class='bestat-row'>"+labels+"</div>":"")+
    "<h4 class='lcard-title'>"+esc(L.modelName)+"</h4>"+
    /* Price is the first thing under the title now: it is the single figure every visitor
       is scanning for, and it used to sit below four blocks of prose at the card foot. */
    "<div class='lcard-price'>"+priceBlock+"</div>"+
    "<div class='lcard-meta'>"+(laptopModelNo(L)?"<span class='pn'>Model: "+esc(laptopModelNo(L))+"</span>":"")+catalogueBadge+"</div>"+
    (recordIssues.length?"<p class='record-note'>"+esc(recordIssues.join(" · "))+". Excluded from purchase recommendations.</p>":"")+
    "<ul class='mini-list specs'>"+laptopVerifiedFacts(L,true)+"</ul>"+
    (evBadge.indexOf(esc(snapshotDateLabel(laptopPriceDate(L))))<0&&laptopCheckedDate(L)?"<p class='card-date'>Checked "+esc(snapshotDateLabel(laptopCheckedDate(L)))+"</p>":"")+
    upgradeMeter+
    fitBlock+
    laptopBenchLine(L)+
    (warning?"<p class='value-warning'>"+esc(warning)+"</p>":"")+
    (valueBadge?"<p class='value-badge'>"+esc(valueBadge)+"</p>":"")+
    sourceBox(L)+actions+"</article>";
}

/* §16 — labels are computed against the CURRENT filtered shortlist only, never claimed
   as market-wide superlatives, and only awarded when the underlying value is known. */
function bestAtLabels(list){
  var labels={};
  function award(label,metric){
    var known=list.map(function(L){return {id:L.id,value:metric(L)};}).filter(function(x){return Number.isFinite(x.value);}).sort(function(a,b){return a.value-b.value;});
    if(known.length<2||known[0].value===known[1].value)return;
    (labels[known[0].id]=labels[known[0].id]||[]).push(label);
  }
  award("LOWEST OBSERVED PRICE IN THIS LIST",function(L){return laptopBuyPrice(L);});
  award("LIGHTEST RECORDED IN THIS LIST",function(L){return L.weight;});
  return labels;
}
var LBEST={};
/* rev 2 — BROWSE BY BRAND.
   Built once from the catalogue itself, so a brand appears here if and only if there is
   at least one laptop of that brand on record; the number on each chip is that same
   count. Brands are ordered by how many configurations we hold, then alphabetically,
   which puts the deep catalogues first without hard-coding a running order. */
var BRAND_BAR_BUILT=false;
function brandCounts(){
  var m={};
  (LAPTOPS||[]).forEach(function(L){
    if(!L||!L.brand)return;
    if(['STALE','DISCONTINUED','UNVERIFIED_RECORD'].indexOf(L.catalogueStatus)>=0)return;
    var b=String(L.brand).trim();
    var key=b.toUpperCase();
    if(!m[key])m[key]={name:b,n:0};
    m[key].n++;
  });
  return Object.keys(m).map(function(k){return m[k];}).sort(function(a,b){
    return b.n-a.n || a.name.localeCompare(b.name);
  });
}
/* rev 7 — a brand with a couple of records was taking as much rail width as HP's 158.
   Split by catalogue weight rather than a hardcoded name list, so the rail stays right
   when the data changes: anything at or above the threshold is a button, the long tail
   collapses into one dropdown beside the rail. Today that yields exactly HP, ASUS,
   Acer, Apple, Lenovo, Dell, MSI on the rail and Samsung/Primebook/Motorola/Microsoft/
   Neopticon in the menu. */
var BRAND_RAIL_MIN=10;
function renderBrandBar(){
  var bar=byId('brandBar'), sel=byId('fltBrand'), other=byId('fltOtherBrands');
  if(!bar||!sel)return;
  var all=brandCounts(), total=0;
  all.forEach(function(x){total+=x.n;});
  var list=all.filter(function(x){return x.n>=BRAND_RAIL_MIN;});
  var tail=all.filter(function(x){return x.n<BRAND_RAIL_MIN;});
  if(other){
    other.innerHTML='<option value="any">Other brands\u2026</option>'+tail.map(function(x){
      return '<option value="'+esc(x.name)+'">'+esc(x.name)+' ('+x.n+')</option>';
    }).join('');
    other.hidden = tail.length===0;
  }
  /* #fltBrand is the single source of truth for the brand filter, so it must hold
     EVERY brand -- rail and tail alike. Populating it from the rail list alone made
     `sel.value = "Samsung"` a silent no-op (assigning an absent option leaves value ""),
     which cleared the filter instead of applying it. */
  if(!BRAND_BAR_BUILT){
    sel.innerHTML='<option value="any">All brands</option>'+all.map(function(x){
      return '<option value="'+esc(x.name)+'">'+esc(x.name)+' ('+x.n+')</option>';
    }).join('');
    BRAND_BAR_BUILT=true;
  }
  bar.innerHTML='<button type="button" class="bchip" data-lbrand="any" aria-pressed="true">'+
      'All brands <span class="n">'+total+'</span></button>'+
    list.map(function(x){
      return '<button type="button" class="bchip" data-lbrand="'+esc(x.name)+'" aria-pressed="false">'+
        esc(x.name)+' <span class="n">'+x.n+'</span></button>';
    }).join('');
  bar.querySelectorAll('[data-lbrand]').forEach(function(btn){
    btn.addEventListener('click',function(){
      sel.value=btn.dataset.lbrand;
      if(other)other.value='any';
      syncBrandBar();
      renderLaptops();
      var res=byId('lresults'); if(res&&typeof res.scrollIntoView==='function')
        res.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
  });
  /* The dropdown is a peer of the rail, not a second source of truth: it writes the
     same #fltBrand value the buttons do, then lets syncBrandBar() settle both. */
  if(other&&!other.__bkBound){
    other.__bkBound=true;
    other.addEventListener('change',function(){
      sel.value=other.value;
      syncBrandBar();
      renderLaptops();
    });
  }
  syncBrandBar();
}
/* Screen-size pills reflect #fltSize; pressing the active one again clears back to "any". */
function syncSizeChips(){
  /* The "24–25″ (AIO)" chip matched no record in the catalogue, so it could only ever
     return an empty list. A size chip is shown only while at least one listable laptop
     falls in its bucket, and a restored choice of an empty bucket falls back to All. */
  if(LAPTOPS&&LAPTOPS.length){
    document.querySelectorAll(".chip.lsize").forEach(function(b){
      var k=b.dataset.lsize;if(k==="all")return;
      var any=LAPTOPS.some(function(L){
        return ["STALE","DISCONTINUED","UNVERIFIED_RECORD"].indexOf(L.catalogueStatus)<0&&matchScreen(L.dispSize,k);
      });
      b.hidden=!any;
      if(!any&&lsize===k)lsize="all";
    });
  }
  document.querySelectorAll(".chip.lsize").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.lsize===lsize ? "true" : "false");
  });
}
/* A budget pill reads as active while the slider sits on its value. */
function syncBudgetPills(){
  var out=byId("lbudgetOut");
  if(out)out.textContent=lbudgetAll?"All prices":(lbudgetRange?lbudgetRange.label:fmt(lbudget));
  document.querySelectorAll(".chip.lbud").forEach(function(b){
    var k=b.dataset.lbud;
    var on=lbudgetAll ? k==="all" : (!!lbudgetRange && lbudgetRange.key===k);
    b.setAttribute("aria-pressed", on?"true":"false");
  });
}
function syncUseChips(){
  document.querySelectorAll("[data-luc]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.luc===luc ? "true":"false");
  });
}
/* Keeps the chip row and the <select> showing the same thing, whichever one was used. */
function syncBrandBar(){
  var bar=byId('brandBar'), sel=byId('fltBrand'), other=byId('fltOtherBrands');
  if(!bar||!sel)return;
  var cur=sel.value||'any';
  var onRail=false;
  bar.querySelectorAll('[data-lbrand]').forEach(function(btn){
    var on=btn.dataset.lbrand===cur;
    if(on&&btn.dataset.lbrand!=='any')onRail=true;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  /* If a tail brand is selected the rail shows nothing pressed, so the dropdown has to
     carry the state instead -- otherwise the page looks unfiltered while it is filtered. */
  if(other){
    var inTail=!onRail&&cur!=='any'&&
      Array.prototype.some.call(other.options,function(o){return o.value===cur;});
    other.value = inTail ? cur : 'any';
    other.classList.toggle('is-active', inTail);
  }
}
/* Clean zero-state. Replaces the three-button recovery panel: two of those buttons
   ("raise budget one band", "show nearby band") existed only because the price band was a
   hard ceiling with no way out — "All Budgets" now covers that case directly, so one
   honest reset is enough. Reset clears EVERY filter, not just screen and budget: a button
   labelled "Reset all filters" that leaves brand or RAM applied is worse than no button,
   because the list stays empty and the user has no idea why. */
/* rev 5 — ONE reset, called from both the "Clear all" chip and the zero-state button.
   They used to reset different subsets, so which button you pressed changed what survived. */
function resetAllLaptopFilters(){
  luc="all"; lsize="all";
  var evidence=byId("laptopEvidence");if(evidence)evidence.value="priced";
  lbudgetAll=true; lbudgetRange=null;
  searchQuery="";
  var si=byId("catalogSearchInput"); if(si)si.value="";
  var brand=byId("fltBrand"); if(brand)brand.value="any";
  LAPTOP_FILTER_DEFS.forEach(function(f){
    var el=byId(f.id); if(!el)return;
    if(f.type==="select")el.value=f.def; else el.checked=false;
  });
  var gpu=byId("fltGpu"); if(gpu)gpu.checked=false;   /* named in the spec; also covered above */
  if(typeof syncBrandBar==="function")syncBrandBar();
  syncSizeChips(); syncBudgetPills(); syncUseChips();
}
/* rev 9 -- an empty result set used to say "try adjusting your display size or clearing
   budget filters", which names two filters whether or not either is responsible and
   leaves the visitor guessing at the rest. Worse, when the cause is a control that is
   scrolled out of view or restored from a previous visit, the page looks broken rather
   than filtered. So: measure it. Drop each active filter in turn, re-count, and report
   what each one is actually costing -- then let the visitor remove the expensive one
   with a click instead of hunting for it. */
function activeLaptopFilterDiagnosis(){
  var el=function(id){return document.getElementById(id);};
  var saved={luc:luc,lsize:lsize,lbudgetAll:lbudgetAll,lbudgetRange:lbudgetRange,
             lbudget:lbudget,searchQuery:searchQuery};
  var ctrls=["fltBrand","fltOS","fltRam","fltWeight","fltGpuTier","fltSize","fltOtherBrands"];
  var checks=["fltGpu","fltOled","flt120","fltTouch","flt2in1","fltUpRam","fltUpSsd","fltTB"];
  var savedVals={},savedChecks={};
  ctrls.forEach(function(id){var e=el(id);if(e)savedVals[id]=e.value;});
  checks.forEach(function(id){var e=el(id);if(e)savedChecks[id]=e.checked;});

  function count(){
    try{ return laptopFinderGrouped(lbudget,LAPTOPS,luc,lpri,effectiveLaptopSort()).inBudget.length; }
    catch(e){ return 0; }
  }
  function restore(){
    luc=saved.luc;lsize=saved.lsize;lbudgetAll=saved.lbudgetAll;lbudgetRange=saved.lbudgetRange;
    lbudget=saved.lbudget;searchQuery=saved.searchQuery;
    ctrls.forEach(function(id){var e=el(id);if(e)e.value=savedVals[id];});
    checks.forEach(function(id){var e=el(id);if(e)e.checked=savedChecks[id];});
  }

  var active=[];
  function probe(label,clear,restoreOne){
    clear(); var got=count(); restoreOne();
    active.push({label:label,without:got});
  }
  var evidenceEl=el("laptopEvidence"),evidenceMode=evidenceEl&&evidenceEl.value;
  if(evidenceEl&&evidenceMode!=="priced")probe("Price evidence",function(){evidenceEl.value="priced";},function(){evidenceEl.value=evidenceMode;});
  if(searchQuery)              probe("Search: \u201C"+searchQuery+"\u201D",function(){searchQuery="";},function(){searchQuery=saved.searchQuery;});
  if(!lbudgetAll)              probe(lbudgetRange?lbudgetRange.label:fmt(lbudget)+" budget",function(){lbudgetAll=true;lbudgetRange=null;},function(){lbudgetAll=saved.lbudgetAll;lbudgetRange=saved.lbudgetRange;});
  if(luc&&luc!=="all")         probe(LAPTOP_USE_LABEL[luc]||luc,function(){luc="all";},function(){luc=saved.luc;});
  if(lsize&&lsize!=="all")     probe(LAPTOP_SIZE_LABEL[lsize]||"screen size",function(){lsize="all";},function(){lsize=saved.lsize;});
  if(luc==="2in1")             probe("2-in-1 hardware",function(){luc="all";},function(){luc=saved.luc;});
  ctrls.forEach(function(id){
    var e=el(id); if(!e||!savedVals[id]||savedVals[id]==="any")return;
    probe(FILTER_LABEL[id]||id,function(){e.value="any";},function(){e.value=savedVals[id];});
  });
  checks.forEach(function(id){
    var e=el(id); if(!e||!savedChecks[id])return;
    probe(FILTER_LABEL[id]||id,function(){e.checked=false;},function(){e.checked=savedChecks[id];});
  });
  restore();
  active.sort(function(a,b){return b.without-a.without;});
  return active;
}
var LAPTOP_USE_LABEL={gaming:"Gaming",study:"Study / office",creator:"Creation","2in1":"2-in-1"};
var LAPTOP_SIZE_LABEL={small:"13\u201314\u2033 screen",med:"15\u201316\u2033 screen",large:"17\u201318\u2033 screen",aio:"24\u201325\u2033 (AIO)"};
var FILTER_LABEL={fltBrand:"Brand",fltOtherBrands:"Brand",fltOS:"Operating system",fltRam:"Minimum RAM",
  fltWeight:"Maximum weight",fltGpuTier:"GPU class",fltSize:"Screen size",fltGpu:"Dedicated GPU",
  fltOled:"OLED",flt120:"120Hz+",fltTouch:"Touchscreen",flt2in1:"2-in-1",fltUpRam:"Upgradeable RAM",
  fltUpSsd:"Upgradeable SSD",fltTB:"Thunderbolt / USB4"};

function renderNoMatches(container){
  if(!container)return;
  var diag=activeLaptopFilterDiagnosis();
  var body;
  if(!diag.length){
    body="<p>No recorded offers match this selection. Try All Budgets or choose Browse all specifications. Unpriced models cannot be matched to a budget.</p>";
  }else{
    /* Anything that would leave the list still empty is not the culprit, so it is listed
       without a number rather than offered as a fix that would not work. */
    var helpful=diag.filter(function(x){return x.without>0;});
    body="<p>"+(helpful.length
        ? "These filters are active. Removing one of the first would bring results back:"
        : "These filters are active. No single one explains it \u2014 the combination is what "+
          "empties the list, so clear all of them:")+"</p>"+
      "<ul class='mini-list lnone-why'>"+diag.map(function(x){
        return "<li><b>"+esc(x.label)+"</b>"+(x.without>0
          ? " \u2014 removing this shows <b>"+x.without+"</b> laptop"+(x.without===1?"":"s")
          : " \u2014 still empty without it")+"</li>";
      }).join("")+"</ul>";
  }
  container.innerHTML=
    "<div class='lnone'>"+
      "<h3>No configurations match these filters</h3>"+
      body+
      "<button type='button' class='reset-btn' id='resetAllFiltersBtn'>Reset all filters</button>"+
    "</div>";
  var btn=byId("resetAllFiltersBtn");
  if(btn)btn.addEventListener("click",function(){
    resetAllLaptopFilters();
    renderLaptops();
    var res=byId("lresults");
    if(res&&typeof res.scrollIntoView==="function")res.scrollIntoView({behavior:"smooth",block:"nearest"});
  });
}
var laptopVisibleLimit=30;
function renderLaptops(showMore){
  if(showMore!==true)laptopVisibleLimit=30;
  if(!BRAND_BAR_BUILT)renderBrandBar();
  var band=laptopPriceBand(lbudget);
  byId("lbudget").value=String(lbudget);byId("lbudgetOut").textContent=fmt(lbudget);
  byId("lbudget").setAttribute("aria-valuetext",fmt(lbudget));
  syncLaptopSortControl();
  syncSizeChips();   /* before filtering: it drops a restored size bucket that has no laptops */
  var g=laptopFinderGrouped(lbudget,LAPTOPS,luc,lpri,effectiveLaptopSort());band=g.band;
  LBEST=laptopEvidenceMode()==="catalogue"?{}:bestAtLabels(g.inBudget);
  var top=g.inBudget.slice(0,3),other=g.inBudget.slice(3,laptopVisibleLimit),html="";
  var catStatusEl=byId("laptopCatalogueStatus");
  if(catStatusEl){
    var fr=getFreshness(LAPTOP_PRICE_LAST_VERIFIED);
    /* rev 2 — the catalogue now holds two grades of evidence, so this line reports both
       instead of calling all of it "verified". Counting happens here, off the live data,
       so the split can never drift from what the records actually say. */
    var nVerified=0,nListing=0,nOperator=0;
    (LAPTOPS||[]).forEach(function(L){
      var offs=(L&&L.offers)||[];
      /* Count by GRADE OF EVIDENCE, not by freshness: an exact-SKU offer that was read on
         the store's own product page stays store-verified even once it ages out of being
         the automatic buy price. Freshness is reported separately by the date at the end
         of this same line, so nothing is hidden by counting it this way. */
      var eligible=buyLinksFor(L).filter(function(x){return x.buyable;});
      if(eligible.some(function(x){return offerTrust(x.offer)==="TRUSTED";}))nVerified++;
      else if(eligible.some(function(x){return x.offer.listingSourced===true;}))nListing++;
      else if(offs.some(function(o){return o.operatorSupplied===true;}))nOperator++;
    });
    catStatusEl.innerHTML="<b>"+LAPTOPS.length.toLocaleString("en-IN")+" laptops</b> \u00B7 "+LAPTOPS.filter(function(L){return laptopBuyPrice(L)!==null;}).length+" on sale now";
  }
  syncSizeChips(); syncBudgetPills(); syncUseChips();
  renderLaptopFilterChips();
  /* Announced to assistive tech on every filter/sort/brand change. Deliberately short and
     atomic: what is being shown, how many, and under which brand — nothing else. */
  var statusEl=byId("lresultsStatus");
  if(statusEl){
    var bsel=byId("fltBrand"), bpart=(bsel&&bsel.value!=="any")?" "+bsel.value:"";
    statusEl.textContent=g.inBudget.length+bpart+" matching configuration"+(g.inBudget.length===1?"":"s")+
      (lbudgetAll?" · All budgets":" · "+band.label)+
      (laptopEvidenceMode()==="catalogue"?" · Laptops without a price appear only with All Budgets.":" · Check stock at the store before you buy.");
  }
  /* The band + count line moved into the merged status banner above. */
  function section(title,list,badge){if(!list.length)return "";return "<div class='lsection-title'>"+title+"</div><div class='lgrid'>"+list.map(function(L){return renderLaptopCard(L,badge||"");}).join("")+"</div>";}
  var ranked=laptopEvidenceMode()!=="catalogue"&&["best_fit","best_overall","best_value"].indexOf(effectiveLaptopSort())>=0;
  html+=section(ranked?"YOUR SHORTLIST":"MATCHING CONFIGURATIONS",top,ranked?"SHORTLIST":"")+section("MORE MATCHES",other,"");
  if(!g.inBudget.length){
    renderNoMatches(byId("lresults"));
  }else{
    byId("lresults").innerHTML=html+
      "<div class='results-footer'><p>Showing "+Math.min(laptopVisibleLimit,g.inBudget.length)+" of "+g.inBudget.length+" matching configurations</p>"+
      (g.inBudget.length>laptopVisibleLimit?"<button type='button' class='btn' id='moreLaptops'>Show 30 more laptops</button>":"")+"</div>";
    var more=byId("moreLaptops");if(more)more.addEventListener("click",function(){laptopVisibleLimit+=30;renderLaptops(true);});
  }
  if(window.bkDeal)window.bkDeal();
  document.querySelectorAll("[data-laptop]").forEach(function(b){b.addEventListener("click",function(){openLaptop(b.dataset.laptop);});});
  document.querySelectorAll("[data-compare]").forEach(function(b){b.addEventListener("click",function(){toggleLaptopCompare(b.dataset.compare,b);});});
  /* The three recovery buttons are gone; renderNoMatches() owns the reset now. */
  /* One compact line instead of two stacked boxes. Both said something worth saying, but
     between them they pushed the first card most of a screen down; band, count, snapshot
     date and the cheaper-alternative hint all fit on one row. */
  var cheaperBit="";
  if(top.length){
    var cheaper=g.inBudget.filter(function(x){return laptopBuyPrice(x)!==null&&laptopBuyPrice(top[0])!==null&&laptopBuyPrice(x)<laptopBuyPrice(top[0]);}).sort(function(a,b){return laptopBuyPrice(b)-laptopBuyPrice(a);})[0];
    if(cheaper&&laptopBuyPrice(top[0])-laptopBuyPrice(cheaper)>=5000)
      cheaperBit=" <span class='sb-sep'>·</span> <b>Cheaper:</b> "+esc(cheaper.modelName)+" saves "+estMoney(laptopBuyPrice(top[0])-laptopBuyPrice(cheaper),laptopPriceIsEst(top[0])||laptopPriceIsEst(cheaper));
  }
  var banner="<p class='statusbar'><b>"+esc(lbudgetAll?"All budgets":band.label)+"</b> <span class='sb-sep'>·</span> "+
    g.inBudget.length+" option"+(g.inBudget.length===1?"":"s")+
    /* Laptop prices carry their own date (10 Sep) -- this used to print the component
       snapshot date (3 Sep), which is a different section of the data. */
    " <span class='sb-sep'>·</span> Each card shows when its price was checked"+
    cheaperBit+"</p>";
  byId("stepupContainer").innerHTML=banner;
  document.querySelectorAll("[data-luc]").forEach(function(b){b.setAttribute("aria-pressed",(luc.indexOf(b.dataset.luc)>=0).toString());});
  var activeScreenSize=lpri.indexOf("size14")>=0?"size14":lpri.indexOf("size16")>=0?"size16":null;
  document.querySelectorAll("[data-lp]").forEach(function(b){
    var selected=lpri.indexOf(b.dataset.lp)>=0,opposite=(activeScreenSize==="size14"&&b.dataset.lp==="size16")||(activeScreenSize==="size16"&&b.dataset.lp==="size14");
    b.setAttribute("aria-pressed",selected.toString());b.disabled=opposite;b.setAttribute("aria-disabled",opposite.toString());
    b.title=opposite?"Clear the "+(activeScreenSize==="size14"?"14-inch":"16-inch")+" choice first":"";
  });
  persist();
}
var lastModalTrigger=null,lastModalLaptopId=null;
function openLaptop(id){
  lastModalTrigger=document.activeElement;lastModalLaptopId=id;
  var L=LAPTOPS.find(function(x){return x.id===id;});if(!L)return;var mstatus=laptopPriceStatus(L),conf=confOf(L),p=laptopBuyPrice(L),priced=LAPTOPS.filter(function(x){return laptopBuyPrice(x)!==null&&x.id!==L.id;});
  /* Sorted by priceOf() while filtered by laptopBuyPrice() -- two different prices -- and
     with no minimum saving, so the "cheaper alternative" was routinely a weaker machine
     that saved a few hundred rupees. Same price throughout now, and the same ₹5,000
     threshold the finder's own "Cheaper:" hint uses. */
  var cheaper=priced.filter(function(x){return p!==null&&laptopCloseTo(x,L)&&/mac/i.test(x.os||"")===/mac/i.test(L.os||"")&&laptopBuyPrice(x)<=p-5000;}).sort(function(a,b){return laptopBuyPrice(b)-laptopBuyPrice(a);})[0],better=priced.filter(function(x){return hasLaptopRanking(L)&&hasLaptopRanking(x)&&p!==null&&laptopBuyPrice(x)>p&&laptopBuyPrice(x)<=p+25000&&laptopScoreNormalized(x,luc,lpri)>laptopScoreNormalized(L,luc,lpri)+0.03;}).sort(function(a,b){return laptopScoreNormalized(b,luc,lpri)-laptopScoreNormalized(a,luc,lpri);})[0];
  var uses=(L.categoryTags||[]).join(", ")||"buyers whose needs match the recorded strengths",skip=((L.downsides||[])[0]||"buyers who need a feature not published for this exact configuration").replace(/[.!?]+$/,"");
  /* Offers render as real links only when the URL passes validation. Anything else is shown
   as a dated observation with the reason it is not a buy link — never a dead BUY button. */
  var links=buyLinksFor(L);
  var FLAG_TEXT={MODEL_NOT_CONFIRMED:"exact model or processor description needs review",GENERIC_PAGE:"not an exact product page",BROKEN_URL:"link unusable",
    PRICE_RECHECK_REQUIRED:"latest source check did not confirm this configuration and price",
    SKU_MISMATCH:"listing SKU does not match this configuration",SKU_UNCONFIRMED:"SKU not confirmed on the page",
    OUT_OF_STOCK:"out of stock",STOCK_UNCONFIRMED:"stock not confirmed",PRICE_NOT_TRUSTED:"price evidence does not meet the purchase-offer checks",STALE:"dated observation is stale or missing",NO_EXACT_LINK:"no store link recorded",
    UNRESOLVED_URL:"link could not be confirmed as a real listing",PRICE_MISSING:"no price on record",LINK_NOT_VERIFIED:"link check not current",CONFIG_MISMATCH:"configuration mismatch",
    LISTING_PRICE:"price and specification read from the Flipkart listing, not confirmed on the product page",
    OPERATOR_PRICE:"price and specification entered into the catalogue by the site owner, not read from a retailer page"};
  var offers=links.map(function(x){
    var o=x.offer;
    var head="<b>"+esc(o.retailer||"Unknown retailer")+":</b> "+estMoney(o.p,offerIsEst(o))+" \u00B7 "+
      (o.inStock===true?"in stock":o.inStock===false?"out of stock":"stock not confirmed")+" \u00B7 checked "+esc(snapshotDateLabel(o.checkedAt));
    if(x.buyable&&x.url){
      return "<li>"+head+" \u00B7 <a href='"+esc(buildAffiliateUrl(x.url))+"' target='_blank' rel='"+BUY_REL+"'>View at store \u2192</a></li>";
    }
    var why=(x.flags||[]).map(function(f){return FLAG_TEXT[f]||f;}).filter(Boolean);
    return "<li>"+head+"<br><span class='fineprint'>Not shown as a buy link: "+esc(why.join("; ")||"unverified")+"</span></li>";
  }).join("")||"<li>No price today</li>";
  var best=links.filter(function(x){return x.buyable&&x.url;})[0];
  var buyAction=best
    ? "<p><a class='btn' href='"+esc(buildAffiliateUrl(best.url))+"' target='_blank' rel='"+BUY_REL+"'>View best current store \u2192</a></p>"
    : "<p class='fineprint'><b>NO VERIFIED BUY LINK.</b> The recorded price, stock or link evidence does not meet the purchase-offer checks. Review the observations above and confirm the exact SKU with the retailer.</p>";
  var up=laptopUpgradeability(L);
  byId("modalContent").innerHTML="<div class='eyebrow'>"+esc(L.brand)+" · exact configuration</div><h2 id='modalTitle'>"+esc(L.modelName)+"</h2>"+(laptopModelNo(L)?"<div class='pn'>Model number: "+esc(laptopModelNo(L))+"</div>":"")+"<div class='modal-grid'><div><h4>Published specifications</h4><ul class='mini-list'>"+laptopVerifiedFacts(L,false)+"</ul><div class='upgrade-score'><b>UPGRADES</b><span>"+esc(up.summary)+"</span></div><p class='verified-facts-note'>Only facts published for this exact configuration are shown. Fields absent from the manufacturer page are omitted.</p>"+benchModal(L)+"<h4>Prices</h4><ul class='mini-list'>"+offers+"</ul>"+buyAction+"</div><div><h4>Strengths</h4><div class='side-note'>"+(L.strengths||[]).map(function(x){return "• "+esc(x);}).join("<br>")+"</div><h4>Downsides</h4><div class='mistake'>"+(L.downsides||[]).map(function(x){return "• "+esc(x);}).join("<br>")+"</div><h4>Who should buy it</h4><p>"+esc(uses)+".</p><h4>Who should skip it</h4><p>Skip it if this trade-off matters: "+esc(skip)+".</p><div class='priceblk'><span class='amt'>"+estMoney(mstatus.price,laptopPriceIsEst(L))+"</span>"+
      "<span class='conf-line'>"+esc(mstatus.headline)+"</span>"+
      "<span class='conf-note'>"+esc(mstatus.detail)+"</span>"+
      "<details class='srcbox'><summary>What does this mean?</summary><dl>"+
        "<dt>Price verified at 1 store</dt><dd>Confirmed on one exact-SKU product page.</dd>"+
        "<dt>Price verified at 2+ stores</dt><dd>Confirmed across multiple exact-SKU pages that agree.</dd>"+
        "<dt>est. ₹</dt><dd>We could not confirm this price on the store's own page for this laptop. Check it before you buy.</dd>"+
        "<dt>Price not verified</dt><dd>BuildKit has no trustworthy live purchase price for this configuration.</dd>"+
      "</dl></details></div><div class='stepup-box'><b>Cheaper alternative:</b> "+(cheaper?esc(laptopFullName(cheaper))+" saves "+estMoney(p-laptopBuyPrice(cheaper),laptopPriceIsEst(L)||laptopPriceIsEst(cheaper))+".":"Nothing cheaper in our list comes close to it in speed and memory.")+"</div><div class='stepup-box'><b>Better option for more:</b> "+(better?esc(laptopFullName(better))+" costs "+estMoney(laptopBuyPrice(better)-p,laptopPriceIsEst(L)||laptopPriceIsEst(better))+" more.":"No assessed upgrade is established within ₹25,000.")+"</div></div></div>";
  byId("laptopModal").classList.add("open");
  byId("laptopModal").setAttribute("aria-hidden","false");
  ["main","footer","header.site"].forEach(function(sel){var x=document.querySelector(sel);if(x&&!x.contains(byId("laptopModal")))x.setAttribute("inert","");});
  document.body.style.overflow="hidden";
  var cb=byId("modalCloseBtn");if(cb)cb.focus();
}

var QUIZ=[
  /* §24 — every question carries a stable id. Reasons are looked up by id, never by array
     position, which is what made explanations drift out of sync with answers. Each answer
     contributes to named dimensions (§25) rather than two opaque point totals. */
  {id:"place", q:"Where will you use it most?", a:[
    {label:"Almost entirely at one desk", d:{desk:3, mobility:0}},
    {label:"Mostly one desk, sometimes elsewhere", d:{desk:1, mobility:1}},
    {label:"In several different places", d:{desk:0, mobility:3}}]},
  {id:"carry", q:"How often will you carry it outside your main workspace?", a:[
    {label:"Rarely or never", d:{mobility:0}},
    {label:"A few times a month", d:{mobility:1}},
    {label:"Several times a week", d:{mobility:3}},
    {label:"Every day", d:{mobility:5, hardLaptop:1}}]},
  {id:"battery", q:"How important is working away from a power socket?", a:[
    {label:"Not important — mains power is always available", d:{battery:0}},
    {label:"Occasionally useful", d:{battery:1}},
    {label:"Essential for hours at a time", d:{battery:4, hardLaptop:1}}]},
  {id:"workload", q:"What is the heaviest thing you will do on it?", a:[
    {label:"Browsing, documents, streaming", d:{sustained:0}},
    {label:"Programming or office work with many apps", d:{sustained:1}},
    {label:"Gaming", d:{sustained:2, gaming:2}},
    {label:"Video editing, 3D or other long heavy jobs", d:{sustained:4, perfPerRupee:1}}]},
  {id:"perf", q:"How important is maximum performance for the money?", a:[
    {label:"Not a priority", d:{perfPerRupee:0}},
    {label:"Somewhat important", d:{perfPerRupee:1}},
    {label:"Very important", d:{perfPerRupee:3}},
    {label:"The single most important thing", d:{perfPerRupee:5, hardDesktop:1}}]},
  {id:"upgrades", q:"How important are future CPU, GPU, memory or storage upgrades?", a:[
    {label:"I would rather replace the whole machine", d:{upgrade:0}},
    {label:"Some upgrades would be nice", d:{upgrade:1}},
    {label:"I want to upgrade parts over several years", d:{upgrade:4, longevity:2, hardDesktop:1}}]},
  {id:"peripherals", q:"Do you already own a monitor, keyboard and mouse?", a:[
    {label:"Yes, all of them", d:{peripherals:3}},
    {label:"Some of them", d:{peripherals:1}},
    {label:"None — the machine must include everything", d:{peripherals:0, mobility:1}}]},
  {id:"space", q:"How much permanent desk space do you have?", a:[
    {label:"A proper desk I can leave set up", d:{desk:3}},
    {label:"A shared or temporary surface", d:{desk:1, mobility:1}},
    {label:"No permanent space", d:{desk:0, mobility:3, hardLaptop:1}}]},
  {id:"repair", q:"How important is easy repair or replacing individual parts?", a:[
    {label:"Not important", d:{repair:0}},
    {label:"Somewhat important", d:{repair:1}},
    {label:"Very important", d:{repair:3, longevity:1}}]},
  {id:"priority", q:"Overall, what matters most?", a:[
    {label:"Maximum capability for the money", d:{perfPerRupee:3, setup:0}},
    {label:"A balance of capability and flexibility", d:{perfPerRupee:1, setup:1}},
    {label:"Portability and convenience", d:{mobility:3, setup:2}}]}
];
/* §24 — reasons keyed by question id AND the chosen answer index, so an explanation can
   never be attached to a different question than the one it came from. */
var QUIZ_REASONS={
  place:{desktop:"You work almost entirely at one desk, so portability would buy you little.",
         laptop:"You use it in several places, so a fixed setup would hold you back."},
  carry:{desktop:"You rarely carry it anywhere, which removes the main reason to pay the laptop premium.",
         laptop:"You carry it regularly, and that is the one thing a desktop cannot do."},
  battery:{desktop:"You always have mains power, so battery life is not a constraint.",
           laptop:"You need to work away from a socket for hours, which requires a battery."},
  workload:{desktop:"Your heaviest work runs longer and cooler in a desktop chassis.",
            laptop:"Your workload fits comfortably inside a laptop's thermal limits."},
  perf:{desktop:"Performance per rupee matters to you, and a tower buys materially more of it.",
        laptop:"Raw performance per rupee is not your priority, so the laptop trade-off is acceptable."},
  upgrades:{desktop:"You want to upgrade parts over time, which suits modular desktop hardware.",
            laptop:"You would rather replace the machine than upgrade it, so soldered parts cost you little."},
  peripherals:{desktop:"You already own a monitor, keyboard and mouse, so a tower needs no extras.",
               laptop:"You own no peripherals, and a laptop includes the screen and keyboard."},
  space:{desktop:"You have desk space you can leave permanently set up.",
         laptop:"You have no permanent desk space for a tower and monitor."},
  repair:{desktop:"Easy repair matters to you, and desktop parts are individually replaceable.",
          laptop:"Repairability is not a priority for you."},
  priority:{desktop:"You put capability ahead of convenience.",
            laptop:"You put portability and convenience ahead of maximum capability."}
};
function renderQuiz(){
  byId("quizQs").innerHTML=QUIZ.map(function(q,i){
    return "<fieldset class='qq'><legend><span class='gk'>QUESTION "+(i+1)+"</span> "+esc(q.q)+"</legend><div class='chips'>"+
      q.a.map(function(a,j){return "<label class='quiz-chip'><input type='radio' name='quiz"+i+"' value='"+j+"'> "+esc(a.label)+"</label>";}).join("")+
    "</div></fieldset>";}).join("");
  document.querySelectorAll("#quizQs input").forEach(function(x){x.addEventListener("change",scoreQuiz);});
  scoreQuiz();
}
function quizAnswered(){return QUIZ.filter(function(q,i){return document.querySelector("input[name='quiz"+i+"']:checked");}).length;}
function scoreQuiz(){
  var total=QUIZ.length;
  var picks=QUIZ.map(function(q,i){
    var el=document.querySelector("input[name='quiz"+i+"']:checked");
    return el?{q:q,ans:q.a[+el.value]}:null;
  });
  var answered=picks.filter(Boolean).length;
  if(answered<total){
    byId("quizVerdict").innerHTML="<div class='verdict quiz-pending'><div class='vv'>ANSWER ALL "+total+" QUESTIONS TO SEE YOUR RESULT</div>"+
      "<p class='fineprint'>QUESTION PROGRESS &nbsp;"+answered+" / "+total+"</p></div>";
    return;
  }
  /* §25 — accumulate named dimensions rather than two opaque totals. */
  var D={desk:0,mobility:0,battery:0,perfPerRupee:0,upgrade:0,repair:0,peripherals:0,
         sustained:0,gaming:0,longevity:0,setup:0,hardDesktop:0,hardLaptop:0};
  picks.forEach(function(p){ Object.keys(p.ans.d||{}).forEach(function(k){ D[k]=(D[k]||0)+p.ans.d[k]; }); });

  var laptopPull=D.mobility*1.4 + D.battery*1.5 + D.setup*0.8;
  var desktopPull=D.desk*1.2 + D.perfPerRupee*1.3 + D.upgrade*1.3 + D.repair*0.9 +
                  D.peripherals*0.8 + D.sustained*0.7 + D.longevity*0.6;
  /* §26 — a genuine practical requirement outweighs several small preferences. */
  var forcedLaptop=D.hardLaptop>=1 && D.mobility>=4;
  var forcedDesktop=D.hardDesktop>=2 && D.mobility<=2;
  var net=desktopPull-laptopPull;
  if(forcedLaptop&&net>0) net=-Math.max(4,Math.abs(net));
  if(forcedDesktop&&net<0) net=Math.max(4,Math.abs(net));

  var level = net>=8?"STRONG DESKTOP FIT" : net>=3?"DESKTOP LEAN" :
              net<=-8?"STRONG LAPTOP FIT" : net<=-3?"LAPTOP LEAN" : "GENUINE TOSS-UP";
  var side = net>0?"desktop":"laptop";
  var close = level==="GENUINE TOSS-UP";

  /* §29 — reasons come from the answers actually chosen, matched by question id. */
  var reasons=picks.map(function(p){
    var d=p.ans.d||{};
    var leansDesktop=(d.desk||0)+(d.perfPerRupee||0)+(d.upgrade||0)+(d.repair||0)+(d.peripherals||0)+(d.hardDesktop||0);
    var leansLaptop=(d.mobility||0)+(d.battery||0)+(d.setup||0)+(d.hardLaptop||0);
    if(leansDesktop===leansLaptop) return null;
    var dir=leansDesktop>leansLaptop?"desktop":"laptop";
    if(!close&&dir!==side) return null;
    var text=(QUIZ_REASONS[p.q.id]||{})[dir];
    return text?{text:text,weight:Math.abs(leansDesktop-leansLaptop)}:null;
  }).filter(Boolean).sort(function(a,b){return b.weight-a.weight;}).slice(0,5);
  if(!reasons.length) reasons=[{text:"Your answers are evenly balanced between the two."}];

  var gain = side==="desktop"
    ? ["more performance for the same money","upgradeable CPU, GPU, memory and storage","easier repair and quieter cooling"]
    : ["use it anywhere","battery operation","screen and keyboard included"];
  var give = side==="desktop"
    ? ["portability","battery operation","a built-in display"]
    : ["performance per rupee","major component upgrades","repair flexibility"];
  /* §29 — what would change the answer. */
  var flip = side==="desktop"
    ? "If you started carrying the machine several times a week, or needed hours away from a socket, a laptop would become the practical choice."
    : "If you settled at one desk and wanted the most performance per rupee with future upgrades, a desktop would win clearly.";

  var action = close
    ? "<button class='btn' type='button' data-quiz-go='compare'>Compare a desktop and laptop at my budget &rarr;</button>"
    : side==="desktop"
      ? "<button class='btn' type='button' data-quiz-go='build'>Build my PC &rarr;</button>"
      : "<button class='btn' type='button' data-quiz-go='laptop'>Find my laptop &rarr;</button>";

  byId("quizVerdict").innerHTML="<div class='verdict'><div class='vv'>"+esc(level)+"</div>"+
    "<p><b>Why</b></p><ul>"+reasons.map(function(r){return "<li>"+esc(r.text)+"</li>";}).join("")+"</ul>"+
    "<p><b>What you gain</b></p><ul>"+gain.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>"+
    "<p><b>What you give up</b></p><ul>"+give.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>"+
    "<p><b>What would change the answer</b></p><p class='fineprint'>"+esc(flip)+"</p>"+
    "<div class='quiz-actions'>"+action+"</div>"+
    "<p class='fineprint'>Weighted preference indicator, not a scientific measurement.</p></div>";

  /* §30 — carry the answers forward so nothing is asked twice. */
  var go=byId("quizVerdict").querySelector("[data-quiz-go]");
  if(go)go.addEventListener("click",function(){
    var t=go.dataset.quizGo;
    var pick=function(id){var p=picks.filter(function(x){return x.q.id===id;})[0];return p?p.ans.label:"";};
    var heavyGaming=/Gaming/i.test(pick("workload"));
    var creator=/editing|3D/i.test(pick("workload"));
    if(t==="build"){ if(creator)uc="creator"; else if(heavyGaming)uc="aaa"; renderDesktop(); }
    if(t==="laptop"){
      if(creator)luc="creator"; else if(heavyGaming)luc="gaming"; else luc="study";
      if(/Essential/i.test(pick("battery"))||/Every day/i.test(pick("carry")))lpri=["battery"];
      else if(/most important|Very important/i.test(pick("perf")))lpri=["perf"];
      renderLaptops();
    }
    switchTab(t,true);
  });
}

function renderGuidePicks(){var priced=[];[CAT.cpu,CAT.gpu,CAT.ram,CAT.ssd].forEach(function(group){var x=group.find(function(v){return v.status==="CURRENT"&&componentPrice(v)!==null;});if(x)priced.push("<b>"+x.n+"</b> · "+estMoney(componentPrice(x),partIsEst(x)));});byId("dynamicPicksContainer").innerHTML="<b>Dated market examples · "+esc(snapshotDateLabel(COMPONENT_PRICE_LAST_VERIFIED))+":</b> "+priced.join(" · ")+". These references come from the shared price database, not the timeless guide text.";}

function initSearch(){var input=byId("siteSearch"),box=byId("sresults"),active=-1,current=[];function draw(){var q=input.value;current=searchSite(q,LAPTOPS,CAT,{switchTab:switchTab,openLaptop:openLaptop,setDesktopBudget:function(v){budget=clampDesktopBudget(v);renderDesktop();},setDesktopRes:function(v){res=v;renderDesktop();},selectDesktopPart:function(k,i){resolveManualSelectionChange(k,i);},setWifiReq:function(v){wifiReq=v;renderDesktop();},setLaptopBudget:function(v){
  /* "laptops under ₹50k" set lbudget but left lbudgetAll=true, so the finder still showed
     every price. Apply exactly what was typed: everything under that figure. */
  var cap=Math.max(LAPTOP_BUDGET_MIN,Math.min(LAPTOP_BUDGET_MAX,Number(v)||100000));
  lbudgetAll=false;lbudget=cap;lbudgetRange={key:"search",min:0,max:cap,maxInclusive:true,label:"Under "+fmt(cap)};renderLaptops();},openGuide:function(id){switchTab("guide");setTimeout(function(){var x=byId(id);if(x)x.scrollIntoView({behavior:"smooth"});},100);}});box.innerHTML=current.map(function(r,i){return "<button type='button' role='option' id='sopt-"+i+"' data-search='"+i+"' aria-selected='false'><span class='kind'>"+esc(r.kind)+"</span>"+esc(r.title)+"</button>";}).join("");box.classList.toggle("open",current.length>0);input.setAttribute("aria-expanded",(current.length>0).toString());input.removeAttribute("aria-activedescendant");active=-1;box.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){current[+b.dataset.search].action();input.value="";box.classList.remove("open");});});}input.addEventListener("input",draw);input.addEventListener("keydown",function(e){var bs=box.querySelectorAll("button");if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();active=Math.max(0,Math.min(bs.length-1,active+(e.key==="ArrowDown"?1:-1)));
    bs.forEach(function(b,i){b.setAttribute("aria-selected",(i===active).toString());});
    /* Focus stays in the input; the active option is announced via aria-activedescendant. */
    if(bs[active]){input.setAttribute("aria-activedescendant","sopt-"+active);bs[active].scrollIntoView({block:"nearest"});}
  }else if(e.key==="Enter"&&active>=0&&bs[active]){e.preventDefault();bs[active].click();}
  else if(e.key==="Escape"){box.classList.remove("open");input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");}});document.addEventListener("click",function(e){if(!e.target.closest(".searchbox"))box.classList.remove("open");});}

function bindTabKeys(){
  var tabs=Array.prototype.slice.call(document.querySelectorAll(".tabbtn"));
  tabs.forEach(function(b,i){
    b.addEventListener("keydown",function(e){
      var n=null;
      if(e.key==="ArrowRight"||e.key==="ArrowDown")n=(i+1)%tabs.length;
      else if(e.key==="ArrowLeft"||e.key==="ArrowUp")n=(i-1+tabs.length)%tabs.length;
      else if(e.key==="Home")n=0;
      else if(e.key==="End")n=tabs.length-1;
      if(n===null)return;
      e.preventDefault();tabs[n].focus();
      if(!byId("navLinks").classList.contains("open"))switchTab(tabs[n].dataset.tab,false);  /* in the open menu, arrows only move; Enter opens */
    });
  });
}
function bindHomeTabs(selector,onSelect){
  var buttons=Array.from(document.querySelectorAll(selector));
  function select(button){buttons.forEach(function(b){var on=b===button;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1;});onSelect(button);}
  buttons.forEach(function(button,index){
    button.addEventListener("click",function(){select(button);});
    button.addEventListener("keydown",function(event){
      var next=event.key==="ArrowRight"?(index+1)%buttons.length:event.key==="ArrowLeft"?(index+buttons.length-1)%buttons.length:event.key==="Home"?0:event.key==="End"?buttons.length-1:null;
      if(next!==null){event.preventDefault();select(buttons[next]);buttons[next].focus();}
    });
  });
}
function bind(){
  bindHomeTabs("[data-lesson]",function(button){
    var name=button.dataset.lesson;
    document.querySelectorAll(".lesson-panel").forEach(function(panel){panel.hidden=panel.id!=="lesson-"+name;});
  });
  bindHomeTabs("[data-workspace]",function(button){
    var laptop=button.dataset.workspace==="laptop";
    byId("homeDesktopWorkspace").hidden=laptop;byId("homeLaptopWorkspace").hidden=!laptop;
  });
  byId("laptopEvidence").addEventListener("change",function(){
    var mode=laptopEvidenceMode();
    byId("evidenceHelp").textContent=mode==="catalogue"?"Laptops without a price appear when the budget is set to All Budgets.":mode==="verified"?"Leaves out prices that come from Flipkart's laptop list.":"Prices can change after the date shown.";
    renderLaptops();
  });
  document.querySelectorAll("[data-tab]").forEach(function(b){b.addEventListener("click",function(){switchTab(b.dataset.tab,true);});});bindMenu();
document.querySelectorAll("[data-guide-link]").forEach(function(b){b.addEventListener("click",function(){goToGuide(b.dataset.guideLink);});});
document.querySelectorAll("[data-finder-link]").forEach(function(b){b.addEventListener("click",function(){goToLaptopFinderWithPriority(b.dataset.finderLink);});});
window.addEventListener("scroll",updateGuideProgress,{passive:true});
  function clearRepairState(){pendingRepairConflict=null;lastDesktopRepair=null;restoredBuildWarning=null;renderDesktopRepairNote();}
  byId("budget").addEventListener("input",function(e){budget=+e.target.value;renderDesktop();});document.querySelectorAll("[data-uc]").forEach(function(b){b.addEventListener("click",function(){uc=b.dataset.uc;
    /* §H audit — must clear ownedMap here too, not just manual/lockedMap. Wiping manual/lockedMap
       while leaving an owned slot's ownedMap[k]=true orphans it: optimizeDesktop() then freely
       re-picks that slot (since it's no longer pinned in `fixed`), but the UI still labels
       whatever ends up there "Owned · ₹0" purely because ownedMap[k] is still true, and a later
       manual change can wrongly treat that fresh, non-owned part as a hard-held owned constraint. */
    manual={};lockedMap={};ownedMap={};BK_ESTIMATE_POOL=false;clearRepairState();renderDesktop();});});document.querySelectorAll("[data-res]").forEach(function(b){b.addEventListener("click",function(){res=+b.dataset.res;manual={};lockedMap={};ownedMap={};BK_ESTIMATE_POOL=false;clearRepairState();renderDesktop();});});document.querySelectorAll("[data-aside]").forEach(function(b){b.addEventListener("change",function(){aside[b.dataset.aside]=b.value;aside=safeAside(aside);renderDesktop();});});byId("goals").addEventListener("click",function(e){var b=e.target.closest("[data-goal]");if(!b)return;goal=b.dataset.goal;renderDesktop();var again=document.querySelector("[data-goal='"+goal+"']");if(again)again.focus({preventScroll:true});});byId("wifiReq").addEventListener("change",function(e){wifiReq=e.target.checked;renderDesktop();});byId("windowsReq").addEventListener("change",function(e){includeWindows=e.target.checked;renderDesktop();});
  var repairNoteEl=byId("repairNote");if(repairNoteEl)repairNoteEl.addEventListener("click",function(e){var btn=e.target.closest("[data-repair-unlock]");if(!btn)return;btn.dataset.repairUnlock.split(",").forEach(function(s){if(lockedMap[s]){lockedMap[s]=false;if(!ownedMap[s])delete manual[s];}});resolveManualSelectionChange(btn.dataset.repairRetrySlot,+btn.dataset.repairRetryIndex);});
  byId("saveBuildBtn").addEventListener("click",function(){persist();byId("saveBuildBtn").textContent="Saved";setTimeout(function(){byId("saveBuildBtn").textContent="Save";},1200);});byId("resetBuildBtn").addEventListener("click",function(){budget=100000;uc="aaa";res=1080;goal="balanced";aside=safeAside();includeWindows=false;wifiReq=false;manual={};lockedMap={};ownedMap={};BK_ESTIMATE_POOL=false;clearRepairState();
    /* Storage can be blocked (privacy settings); a throw here used to abandon the reset
       half-way with the old build still on screen. persist() already guards the same way. */
    try{localStorage.removeItem("buildkit_state");}catch(ignore){}
    try{history.replaceState(null,"",location.pathname);}catch(ignore){}
    renderDesktop();});byId("shareBuildBtn").addEventListener("click",function(){location.hash=shareHash();var url=location.href;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url);else window.prompt("Copy this build URL",url);byId("shareBuildBtn").textContent="Copied";setTimeout(function(){byId("shareBuildBtn").textContent="Share";},1200);});
  /* §5 — the number under the thumb updates on every input event; the expensive optimiser
   runs at most once per animation frame so dragging stays smooth. */
byId("homeBudget").addEventListener("input",function(e){
  homeBudget=+e.target.value;
  byId("homeBudgetOut").textContent=fmt(homeBudget);
  if(homeRaf)return;
  homeRaf=requestAnimationFrame(function(){homeRaf=0;renderHomeLive();});
});document.querySelectorAll("[data-home-uc]").forEach(function(b){b.addEventListener("click",function(){homeUc=b.dataset.homeUc;renderHomeLive();});});document.querySelectorAll("[data-home-res]").forEach(function(b){b.addEventListener("click",function(){homeRes=+b.dataset.homeRes;renderHomeLive();});});byId("openFullBuild").addEventListener("click",function(){budget=homeBudget;uc=homeUc;res=homeRes;manual={};lockedMap={};ownedMap={};pendingRepairConflict=null;lastDesktopRepair=null;restoredBuildWarning=null;renderDesktop();renderDesktopRepairNote();switchTab("build",true);});
  /* rev 2 — SLIDER RENDER SCHEDULING.
     The handler was already rAF-coalesced, which caps this at one render per frame. That
     was ample at 147 laptops; at 588 a single renderLaptops() measures ~20ms median and
     ~77ms worst case on a desktop, so on a mid-range Android — which is most of this
     site's traffic — every frame of a drag overruns its budget and the thumb stutters.
     The slider sets a range that ends at its value (laptopBudgetWindow), so the list
     follows the exact value, but nobody needs it re-ranked on every frame of a drag. So:
       - the readout and aria-valuetext update on every input, as before (cheap, instant);
       - crossing a price-band boundary re-renders immediately, so big moves feel live;
       - dragging WITHIN a band schedules one trailing render ~160ms after the user settles,
         which brings the list exactly into step with the final value.
     A fast drag inside one band now costs zero list renders instead of one per frame. */
  var lbudgetSettle=0, lbudgetBand=null;
  byId("lbudget").addEventListener("input",function(e){
    lbudgetAll=false; lbudgetRange=null;    /* dragging is an explicit ceiling */
    lbudget=+e.target.value;
    byId("lbudgetOut").textContent=fmt(lbudget);
    e.target.setAttribute("aria-valuetext",fmt(lbudget));
    var band=(typeof laptopPriceBand==="function")?(laptopPriceBand(lbudget)||{}).label:null;
    if(lbudgetSettle){clearTimeout(lbudgetSettle);lbudgetSettle=0;}
    if(band!==lbudgetBand){
      lbudgetBand=band;
      if(laptopRaf)return;
      laptopRaf=requestAnimationFrame(function(){laptopRaf=0;renderLaptops();});
      return;
    }
    lbudgetSettle=setTimeout(function(){lbudgetSettle=0;renderLaptops();},160);
  });document.querySelectorAll("[data-luc]").forEach(function(b){
    b.addEventListener("click",function(){
      var v=b.dataset.luc;
      luc=(luc===v||v==="all")?"all":v;      /* pressing the active use returns to All Uses */
      syncUseChips(); renderLaptops();
    });
  });
  /* Debounced at 120ms: short enough to feel instant, long enough that a fast typist does
     not trigger a 588-record filter pass on every keystroke. */
  document.querySelectorAll("[data-bm]").forEach(function(b){b.addEventListener("click",function(){setBenchKind(b.dataset.bm);});});
  byId("bmMetric").addEventListener("click",function(e){var b=e.target.closest("[data-bmm]");if(!b)return;BM_METRICS[BM_KIND]=b.dataset.bmm;setBenchKind(BM_KIND);var n=document.querySelector("[data-bmm='"+b.dataset.bmm+"']");if(n)n.focus({preventScroll:true});});
  byId("bmSlots").innerHTML=["First chip","Second chip","Third chip","Fourth chip"].map(function(t,i){return comboMarkup(BM_IDS[i],t,"Choose or type a chip");}).join("");
  byId("cmpSlots").innerHTML=["First","Second","Third","Fourth"].map(function(t,i){return comboMarkup(CMP_IDS[i],t,"Choose or type a laptop");}).join("");
  ["bmPrice","bmBrand","bmGen","bmMem","bmWatt","bmSort"].forEach(function(id){byId(id).addEventListener("change",function(){BM_SHOWN=25;renderBenchmarks();});});
  byId("bmSearch").addEventListener("input",function(){BM_SHOWN=25;renderBenchmarks();});
  byId("bmMore").addEventListener("click",function(){var n=BM_SHOWN;BM_SHOWN+=25;renderBenchmarks();var next=byId("bmList").children[n];if(next)next.firstElementChild.focus({preventScroll:true});});
  byId("gmPc").innerHTML=comboMarkup("gmCpu","Processor","Choose or type a processor")+comboMarkup("gmGpu","Graphics card","Choose or type a card")+"<label for='gmRam' class='gm-ram'>Memory<select id='gmRam'>"+[8,16,32,64].map(function(n){return [2,1].map(function(k){return "<option value='"+n+"x"+k+"'>"+n+"GB, "+(k===1?"one stick":"two sticks")+"</option>";}).join("");}).join("")+"</select></label>";
  byId("gmLapBox").innerHTML=comboMarkup("gmLap","Laptop","Choose or type a laptop");
  BM_IDS.concat(CMP_IDS,["gmCpu","gmGpu","gmLap"]).forEach(bindBenchMenu);
  document.querySelectorAll("[data-lab]").forEach(function(b){b.addEventListener("click",function(){setLabView(b.dataset.lab);});});
  document.querySelectorAll("[data-gmk]").forEach(function(b){b.addEventListener("click",function(){GM.kind=b.dataset.gmk;renderGames();});});
  byId("gmGame").addEventListener("change",function(){GM.game=this.value;["res","q","rt","up","fg"].forEach(function(k){GM[k]="any";});renderGames();});
  byId("gmRam").addEventListener("change",function(){var m=this.value.split("x");GM.ram=Number(m[0]);GM.sticks=Number(m[1]);renderGames();});
  ["res","q","rt","up","fg"].forEach(function(k){byId("gm_"+k).addEventListener("change",function(){GM[k]=this.value;renderGames();});});
  byId("gmReset").addEventListener("click",function(){["res","q","rt","up","fg"].forEach(function(k){GM[k]="any";});renderGames();byId("gm_res").focus({preventScroll:true});});
  byId("gmMine").addEventListener("click",function(){gameFromBuild();renderGames();});
  byId("gmShare").addEventListener("click",function(){copyPageLink(this,gameHash());});
  byId("olGames").addEventListener("click",function(){gameFromBuild();GM.ready=true;LAB_VIEW="games";switchTab("benchmarks",true);setLabView("games");});
  byId("gmOut").addEventListener("click",function(e){
    var go=e.target.closest("[data-labgo]"),lap=e.target.closest("[data-gmlap]"),game=e.target.closest("[data-gmgame]");
    if(go){BM_READY=true;BM_METRICS[go.dataset.labgo]="game";LAB_VIEW="chips";setBenchKind(go.dataset.labgo);setLabView("chips");byId("bmListTitle").scrollIntoView({block:"start"});}
    else if(lap)openLaptop(lap.dataset.gmlap);else if(game){GM.game=game.dataset.gmgame;renderGames();}
  });
  byId("bmAdd").addEventListener("click",function(){var id=BM_IDS.filter(function(x){return byId(x).closest(".bm-slot").hidden;})[0];if(!id)return;byId(id).value="";byId(id).closest(".bm-slot").hidden=false;renderVersus();byId(id).focus();});
  byId("cmpAdd").addEventListener("click",function(){var id=CMP_IDS.filter(function(x){return byId(x).closest(".bm-slot").hidden;})[0];if(!id)return;byId(id).closest(".bm-slot").hidden=false;updateCompare();byId(id).focus();});
  document.addEventListener("click",function(e){
    var x=e.target.closest("[data-bmx]");if(!x)return;var id=x.dataset.bmx,i=CMP_IDS.indexOf(id);
    if(i>=0){cmpSlots.splice(i,1);cmpSlots.push("");fillCompare();focusCompare();return;}
    var left=BM_IDS.filter(function(b){return b!==id&&!byId(b).closest(".bm-slot").hidden;}).map(function(b){return byId(b).value;});
    BM_IDS.forEach(function(b,n){byId(b).value=left[n]||"";byId(b).closest(".bm-slot").hidden=n>=Math.max(2,left.length);});renderVersus();
  });
  byId("cmpDiff").addEventListener("change",function(){cmpDiff=this.checked;updateCompare();});
  byId("cmpShare").addEventListener("click",function(){copyPageLink(this,compareHash());});
  byId("cmpSave").addEventListener("click",function(){
    var a=document.createElement("a"),u=URL.createObjectURL(new Blob([compareCsv()],{type:"text/csv;charset=utf-8"}));a.href=u;a.download="buildkit-comparison.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},2000);
  });
  byId("bmVsOut").addEventListener("click",function(e){var b=e.target.closest("#bmShare");if(b)copyPageLink(b,labHash());});
  var plotTimer=0,plotWidth=innerWidth;window.addEventListener("resize",function(){if(innerWidth===plotWidth)return;plotWidth=innerWidth;clearTimeout(plotTimer);plotTimer=setTimeout(function(){if(currentTab==="benchmarks")renderScatter(BM_KIND,benchRows(BM_KIND,BM_METRIC));},160);});
  byId("bmPlotSvg").addEventListener("click",function(e){var g=e.target.closest("[data-dot]");if(g)plotSay(g.dataset.dot);});
  byId("bmPlotSvg").addEventListener("pointerover",function(e){var g=e.target.closest("[data-dot]");if(g)plotSay(g.dataset.dot);});
  byId("bmPlotSvg").addEventListener("focusin",function(e){var g=e.target.closest("[data-dot]");if(g)plotSay(g.dataset.dot);});
  document.addEventListener("pointerdown",function(e){if(BM_MENU&&!byId(BM_MENU.id).parentNode.contains(e.target)){var id=BM_MENU.id;closeBenchMenu();menuFor(id).done(id);}});
  /* Details are written when a chip is opened, so a long list stays light. */
  byId("bmList").addEventListener("toggle",function(e){
    var row=e.target;if(!row.open||row.children.length>1)return;
    var r=benchRows(BM_KIND,BM_METRIC).byName[row.dataset.bmname];if(r)row.insertAdjacentHTML("beforeend",benchDetails(r,byId("bmPrice").value));
  },true);
  byId("bmList").addEventListener("click",function(e){
    var b=e.target.closest("[data-bmlap]");if(b){openLaptop(b.dataset.bmlap);return;}
    var part=e.target.closest("[data-bmpart]");if(part){var slot=BM_KIND==="desk"?"cpu":"gpu",at=CAT[slot].findIndex(function(x){return x.id===part.dataset.bmpart;});if(at>=0){resolveManualSelectionChange(slot,at);switchTab("build",true);}return;}
    var v=e.target.closest("[data-bmvs]");if(!v)return;
    BM_IDS.forEach(function(id,i){byId(id).value=i?"":v.dataset.bmvs;byId(id).closest(".bm-slot").hidden=i>1;});renderVersus();
    byId("bmVsTitle").scrollIntoView({behavior:loadingPrefersReducedMotion()?"auto":"smooth",block:"center"});byId("bmB").focus({preventScroll:true});
  });
  byId("cmpOut").addEventListener("click",function(e){
    var b=e.target.closest("[data-tab-go]"),l=e.target.closest("[data-cmplap]"),x=e.target.closest("[data-cmpidea]");
    if(b)switchTab(b.dataset.tabGo,true);else if(l)openLaptop(l.dataset.cmplap);
    else if(x){cmpSlots=x.dataset.cmpidea.split("~").concat(["","","",""]).slice(0,4);fillCompare();focusCompare();}
  });
  var searchTimer=0, searchEl=byId("catalogSearchInput");
  if(searchEl)searchEl.addEventListener("input",function(e){
    var v=e.target.value;
    if(searchTimer)clearTimeout(searchTimer);
    searchTimer=setTimeout(function(){searchTimer=0;searchQuery=sanitizeSearch(v);renderLaptops();},120);
  });document.querySelectorAll("[data-lp]").forEach(function(b){b.addEventListener("click",function(){lpri=toggleLaptopPriority(lpri,b.dataset.lp);renderLaptops();});});byId("lsort").addEventListener("change",function(e){lsortTouched=true;lsort=safeEnum(e.target.value,LAPTOP_SORTS,"best_overall");renderLaptops();});["fltBrand","fltOS","fltSize","fltWeight","fltRam","fltGpuTier","fltGpu","fltOled","flt120","fltTouch","flt2in1","fltUpRam","fltUpSsd","fltTB"].forEach(function(id){var el=byId(id);if(el)el.addEventListener("change",function(){if(id==="fltBrand")syncBrandBar();if(id==="fltSize")syncSizeChips();renderLaptops();});});
  /* Screen-size pills. Pressing the active bucket again returns to "All". */
  document.querySelectorAll(".chip.lsize").forEach(function(b){
    b.addEventListener("click",function(){
      var selected=b.dataset.lsize;
      lsize=(lsize===selected||selected==="all")?"all":selected;
      syncSizeChips(); renderLaptops();
    });
  });
  /* Budget pills. "All Budgets" removes the price ceiling rather than parking the slider
     at its maximum — those are different things, and only the first one shows a ₹28,000
     laptop and a ₹5,00,000 laptop in the same list. */
  document.querySelectorAll(".chip.lbud").forEach(function(b){
    b.addEventListener("click",function(){
      var val=b.dataset.lbud;
      if(val==="all"){
        lbudgetAll=true; lbudgetRange=null;
      }else{
        lbudgetAll=false;
        lbudgetRange=BUDGET_PRESETS[val]||null;
        /* Park the slider somewhere inside the chosen range so the two controls agree. */
        if(lbudgetRange){
          var mid=Math.min(LAPTOP_BUDGET_MAX,
            Math.max(LAPTOP_BUDGET_MIN, isFinite(lbudgetRange.max)
              ? Math.round((Math.max(lbudgetRange.min,LAPTOP_BUDGET_MIN)+lbudgetRange.max)/2/5000)*5000
              : lbudgetRange.min));
          lbudget=mid;
          byId("lbudget").value=String(mid);
          byId("lbudget").setAttribute("aria-valuetext",fmt(mid));
        }
      }
      syncBudgetPills(); renderLaptops();
    });
  });
  /* §33 — Esc and outside-click close, focus is trapped while open and returned to the
   button that opened the modal, and the background cannot be reached with Tab. */
function closeLaptopModal(){
  var m=byId("laptopModal");if(!m.classList.contains("open"))return;
  m.classList.remove("open");m.setAttribute("aria-hidden","true");
  var main=document.querySelector("main"),foot=document.querySelector("footer"),hdr=document.querySelector("header.site");
  [main,foot,hdr].forEach(function(x){if(x)x.removeAttribute("inert");});
  document.body.style.overflow="";
  /* The card list can re-render while the modal is open, replacing the button that opened
     it. Re-find the current button for that laptop by id so focus still returns somewhere
     sensible instead of falling back to <body>. */
  var back=(lastModalTrigger&&document.contains(lastModalTrigger))?lastModalTrigger
          :(lastModalLaptopId?document.querySelector("[data-laptop='"+lastModalLaptopId+"']"):null);
  if(back&&back.focus)back.focus();
  lastModalTrigger=null;lastModalLaptopId=null;
}
byId("modalCloseBtn").addEventListener("click",closeLaptopModal);
byId("modalContent").addEventListener("click",function(e){
  var b=e.target.closest("[data-lapgame]");if(!b)return;var L=LAPTOPS.find(function(x){return x.id===b.dataset.lapgame;}),t=laptopGameTests(L)[0];
  closeLaptopModal();GM.ready=true;GM.kind="laptop";GM.lap=L.id;GM.game=t.t.game;LAB_VIEW="games";if(currentTab!=="benchmarks")switchTab("benchmarks",true);setLabView("games");window.scrollTo(0,0);
});
/* expose for programmatic close (§9.5) and automated tests */
window.closeLaptopModal=closeLaptopModal;
byId("laptopModal").addEventListener("click",function(e){if(e.target===byId("laptopModal"))closeLaptopModal();});
document.addEventListener("keydown",function(e){
  var m=byId("laptopModal");if(!m||!m.classList.contains("open"))return;
  if(e.key==="Escape"){e.preventDefault();closeLaptopModal();return;}
  if(e.key!=="Tab")return;
  var f=m.querySelectorAll("a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex='-1'])");
  if(!f.length)return;
  var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
}

var IDX={componentsById:{},laptopsById:{},byCategory:{},priceById:{}};
/* §9/§12 — the single place a component price is decided. A component with neither a
   trusted offer nor an explicit representative estimate stays null and is therefore not
   selectable by the optimizer; it is never treated as ₹0. */
function derivePrices(){
  var counts={verified:0,estimate:0,unverified:0};
  Object.keys(CAT).forEach(function(k){CAT[k].forEach(function(it){
    var pp=planningPrice(it);
    it.price=pp.price;it.priceBasis=pp.basis;it.consensus=pp.consensus||null;
    counts[pp.basis==="VERIFIED"?"verified":pp.basis==="ESTIMATE"?"estimate":"unverified"]++;
  });});
  return counts;
}
function renderCataloguePulse(){
  var el=byId("cataloguePulse");if(!el)return;
  var priced=LAPTOPS.filter(function(L){return laptopBuyPrice(L)!==null;}).length;
  var brands=new Set(LAPTOPS.map(function(L){return L.brand;})).size;
  el.innerHTML="<span><b>"+LAPTOPS.length+"</b> catalogue records</span><span><b>"+brands+"</b> brands on record</span><span><b>"+priced+"</b> with observed store prices</span><span class='pulse-note'>Independent shortlist · Dated prices · Check before buying</span>";
}
function buildIndexes(){
  renderCataloguePulse();
  IDX={componentsById:{},laptopsById:{},byCategory:{},priceById:{}};
  Object.keys(CAT).forEach(function(k){IDX.byCategory[k]=CAT[k];CAT[k].forEach(function(it,i){IDX.componentsById[it.id]={item:it,cat:k,i:i};});});
  LAPTOPS.forEach(function(L,i){IDX.laptopsById[L.id]={item:L,i:i};});
  return IDX;
}
/* The date a section of the price snapshot (components or laptops) stands as of -- what
   trustFreshnessState() measures each offer against when there is no live feed. It is the
   date the snapshot declares for that section, but never later than the newest observation
   actually in it: a declared date with no offer to back it is not evidence. */
function snapshotSectionRef(section,declared){
  function ms(d){if(!d)return NaN;return new Date(/T/.test(d)?d:d+"T00:00:00Z").getTime();}
  var newest=null;
  Object.keys(section||{}).forEach(function(id){((section[id]&&section[id].offers)||[]).forEach(function(o){
    if(o&&o.checkedAt&&Number.isFinite(ms(o.checkedAt))&&(newest===null||ms(o.checkedAt)>ms(newest)))newest=o.checkedAt;
  });});
  if(declared&&Number.isFinite(ms(declared))&&newest!==null)return ms(declared)<=ms(newest)?declared:newest;
  return (declared&&Number.isFinite(ms(declared)))?declared:newest;
}
function hydratePrices(){
  /* §3/§9 — attach raw offers only. Prices are derived later, after auditOfferQuality()
     has classified source URLs and flagged suspect observations. */
  var compRef=snapshotSectionRef(PRICES.components,PRICES.componentPriceLastVerified||PRICES.verified);
  var lapRef=snapshotSectionRef(PRICES.laptops,PRICES.laptopPriceLastVerified||PRICES.verified);
  Object.keys(CAT).forEach(function(k){CAT[k].forEach(function(item){var rec=PRICES.components[item.id]||{},offers=rec.offers||[];item.offers=offers.map(function(o){return {
      refAt:compRef,
      /* §1 — components need the same verification integrity as laptops. Dropping these
         fields made every component offer look UNCHECKED to offerTrust(). */
      retailer:o.retailer, sku:o.sku||null, p:o.price, mrp:o.mrp||null,
      priceCheckStatus:o.priceCheckStatus||null,priceAttemptedAt:o.priceAttemptedAt||null,priceCheckNote:o.priceCheckNote||null,
      inStock:o.inStock, stock:o.stock||null, stockNote:o.stockNote||null,
      checkedAt:o.checkedAt||null, sourceUrl:o.sourceUrl||null, canonicalUrl:o.canonicalUrl||null,
      region:o.region||"India", offerType:o.offerType||null,
      exactSkuMatch:o.exactSkuMatch===true,
      linkStatus:o.linkStatus||"UNCHECKED", linkCheckedAt:o.linkCheckedAt||null,
      httpStatus:o.httpStatus||null,
      configurationVerified:o.configurationVerified===true?true:(o.configurationVerified===false?false:null),
      checkedFields:o.checkedFields||null, downgradeReason:o.downgradeReason||null,
      linkNote:o.linkNote||null
    };});item.price=null;});});
  LAPTOPS.forEach(function(L){var rec=PRICES.laptops[L.id]||{},offers=rec.offers||[];L.offers=offers.map(function(o){return {
    refAt:rec.verifiedAt||lapRef,
    /* rev 2 — carry listingSourced through; dropping it here would silently demote every
       Flipkart listing price back to INDICATIVE, which is the same class of bug as BUG 1. */
    listingSourced:o.listingSourced===true,
    operatorSupplied:o.operatorSupplied===true,
    /* BUG 1 — these verification fields used to be dropped here, so validateLaptopOfferLink()
       could never see linkStatus/linkCheckedAt and every genuinely verified offer degraded to
       LINK_NOT_VERIFIED. That is why the finder reported 0 verified prices. Preserve, never invent. */
    /* storeModel: Flipkart names a MacBook by Apple's part number, read on that page. It identifies this record. */
    retailer:o.retailer, sku:o.sku||(o.storeModel&&o.exactSkuMatch===true&&o.sourceQuality==="PRODUCT_PAGE"?L.pn:null), p:o.price, mrp:o.mrp||null,
      priceCheckStatus:o.priceCheckStatus||null,priceAttemptedAt:o.priceAttemptedAt||null,priceCheckNote:o.priceCheckNote||null,
    inStock:o.inStock, stock:o.stock||null, checkedAt:o.checkedAt||null,
    sourceUrl:o.sourceUrl||null, canonicalUrl:o.canonicalUrl||null,
    region:o.region||"India", offerType:o.offerType||null,
    exactSkuMatch:o.exactSkuMatch===true,
    linkStatus:o.linkStatus||"UNCHECKED", linkCheckedAt:o.linkCheckedAt||null, httpStatus:o.httpStatus||null,
    configurationVerified:o.configurationVerified===true?true:(o.configurationVerified===false?false:null),
    checkedFields:o.checkedFields||null, downgradeReason:o.downgradeReason||null
  };});});
}
function renderHomeLive(){
  byId("homeBudget").value=homeBudget;byId("homeBudgetOut").textContent=fmt(homeBudget);document.querySelectorAll("[data-home-uc]").forEach(function(b){b.setAttribute("aria-pressed",(b.dataset.homeUc===homeUc).toString());});document.querySelectorAll("[data-home-res]").forEach(function(b){b.setAttribute("aria-pressed",(+b.dataset.homeRes===homeRes).toString());});
  var s=optimizeDesktop(homeBudget,homeUc,homeRes,{},{},{},CAT,0,false);
  if(!s){
    /* §36 — no compatible verified build at this budget: say so instead of dereferencing null. */
    byId("homeBuildPreview").innerHTML="<div class='home-preview-title'>No complete verified build at "+fmt(homeBudget)+"</div>"+
      "<div class='home-preview-why'>The recorded offers do not support a complete configuration for this selection. Try another workload or inspect the available parts in the full builder. A larger budget may not resolve a missing compatible part.</div>";
    return;
  }
  var total=buildCost(s,{},CAT,0),cpu=CAT.cpu[s.cpu]||{n:"\u2014"},gpu=CAT.gpu[s.gpu]||{n:"\u2014"},ram=CAT.ram[s.ram]||{n:"\u2014"},ssd=CAT.ssd[s.ssd]||{n:"\u2014"};
  var remaining=homeBudget-total;
  var gpuShare=gpu.price&&total?gpu.price/total:0,cpuShare=cpu.price&&total?cpu.price/total:0;
  /* §4 — a plain-language status, never an invented score out of 100. */
  var integrated=gpu.includedWithCpu===true;
  var status=integrated?"Ready for a graphics card":Math.round(gpuShare*100)+"% of the money is in graphics";
  var o=gameOutlook(cpu,gpu,ram,homeUc==="creator"?homeRes:homeRes),why=integrated?"The graphics are built into the processor. Good for everyday work and light games. Add a graphics card later for new AAA games.":homeUc==="esports"?s.__why.parts.cpu||"":"New games at "+(homeRes===2160?"4K":homeRes+"p")+": "+o[1];
  var checks=compatChecks(s,CAT,false);
  var n=compatCount(checks),compat=n.fail?"Parts clash":n.verify?n.verify+(n.verify===1?" detail":" details")+" to check":"All parts confirmed";
  byId("homeBuildPreview").innerHTML="<div class='home-preview-title'>Your "+fmt(homeBudget)+" build \u00B7 "+(homeRes===2160?"4K":homeRes+"p")+" \u00B7 "+(homeUc==="creator"?"Gaming + editing":homeUc==="esports"?"Esports":"AAA gaming")+"</div>"+
    "<div class='home-preview-cell'><div class='k'>CPU</div><div class='v'>"+esc(cpu.n)+"</div></div>"+
    "<div class='home-preview-cell'><div class='k'>GPU</div><div class='v'>"+esc(gpu.n)+"</div></div>"+
    "<div class='home-preview-cell'><div class='k'>Memory</div><div class='v'>"+esc(ram.n)+"</div></div>"+
    "<div class='home-preview-cell'><div class='k'>Storage</div><div class='v'>"+esc(ssd.n)+"</div></div>"+
    "<div class='home-preview-cell'><div class='k'>Total</div><div class='v'>"+money(total)+"</div></div>"+
    "<div class='home-preview-cell'><div class='k'>"+(remaining<0?"Over budget":"Remaining")+"</div><div class='v'>"+money(Math.abs(remaining))+"</div></div>"+
    "<div class='home-preview-why'>"+esc(why)+
      "<span class='home-tags'><span class='home-tag'>"+status+"</span><span class='home-tag'>"+compat+"</span></span></div>";
  if(window.bkHomeBuild)window.bkHomeBuild();
  persist();
}
function renderHomeFeatured(){
  var shelf=byId("homeLaptopShelf");if(!shelf)return;
  var sourced=LAPTOPS.filter(function(L){return L.specCheckedAt&&L.exact===true&&L.generationStatus!=="LEGACY"&&L.ramGB>=16&&!laptopRecordIssues(L).length;}).slice().sort(function(a,b){return laptopCheckedDate(b).localeCompare(laptopCheckedDate(a))||(laptopPriceStatus(a).price||Infinity)-(laptopPriceStatus(b).price||Infinity);});
  var seen={},choices=sourced.filter(function(L){if(seen[L.brand])return false;seen[L.brand]=true;return true;}).slice(0,3);
  shelf.innerHTML=choices.map(function(L){var status=laptopPriceStatus(L),buy=laptopBuyPrice(L);return "<article class='home-laptop-card'><div class='shelf-brand'>"+esc(L.brand)+"<span>"+esc(L.family||"Laptop")+"</span></div><h4>"+esc(L.modelName)+"</h4><div class='shelf-price'>"+estMoney(status.price,laptopPriceIsEst(L))+"</div><p class='shelf-evidence'>"+(buy===null?"Reference only · stock not confirmed":"Observed store price · confirm checkout")+"</p><p class='shelf-tradeoff'><b>Check:</b> "+esc((L.downsides||[])[0]||"Confirm the exact configuration before purchase.")+"</p><dl><div><dt>Model</dt><dd>"+esc(L.pn)+"</dd></div><div><dt>Memory / SSD</dt><dd>"+esc(L.ram)+" · "+esc(L.ssd)+"</dd></div><div><dt>Source recorded</dt><dd>"+esc(snapshotDateLabel(L.specCheckedAt))+"</dd></div></dl><button type='button' class='text-link' data-home-laptop='"+esc(L.id)+"'>Understand this configuration →</button></article>";}).join("")||"<p>Open the laptop finder to explore the recorded configurations.</p>";
  shelf.querySelectorAll("[data-home-laptop]").forEach(function(button){button.addEventListener("click",function(){openLaptop(button.dataset.homeLaptop);});});
}
/* §86/§104 — desktop quick-budget bar. Ends with ₹5L+ / ₹10L+ (the flagship tier); no
   ₹6L/₹7L/₹8L/₹9L buttons. ₹10L+ sets the budget to DESKTOP_BUDGET_MAX (₹10,00,000) --
   the "+" is a tier label, not a promise of unlimited spend: the optimizer still never
   exceeds this hard ceiling. The slider itself still smoothly covers every value up to
   DESKTOP_BUDGET_MAX regardless of which quick buttons exist. */
function dbudgetLabel(v){
  if (v === 500000) return "₹5L+";
  if (v === DESKTOP_BUDGET_MAX) return "₹10L+";
  return shortBudget(v);
}
function renderQuickLinks(){
  var db=[30000,40000,50000,60000,70000,80000,100000,125000,150000,200000,250000,300000,400000,500000,DESKTOP_BUDGET_MAX];
  byId("qbudgets").innerHTML=db.map(function(v){return "<button class='qb' type='button' data-dbudget='"+v+"'>"+dbudgetLabel(v)+"</button>";}).join("");
  document.querySelectorAll("[data-dbudget]").forEach(function(b){b.addEventListener("click",function(){homeBudget=+b.dataset.dbudget;renderHomeLive();byId("homeBudget").focus();});});
  var lb=[["25-50","₹25K–₹50K"],["50-100","₹50K–₹1L"],["100-150","₹1L–₹1.5L"],["150-200","₹1.5L–₹2L"],["200-300","₹2L–₹3L"],["300-500","₹3L–₹5L"],["500-plus","₹5L+"]];
  byId("qlaptops").innerHTML=lb.map(function(x){return "<button class='qb' type='button' data-lquick='"+x[0]+"'>"+x[1]+"</button>";}).join("");
  document.querySelectorAll("[data-lquick]").forEach(function(b){b.addEventListener("click",function(){
    var band=laptopPriceBandByKey(b.dataset.lquick);lbudget=band.sliderValue;
    /* These buttons set the slider but left lbudgetAll=true (the landing default), so
       every one of them opened the finder on "All prices". Apply the labelled range. */
    lbudgetAll=false;lbudgetRange=band;
    var slider=byId("lbudget");if(slider){slider.value=String(lbudget);slider.setAttribute("aria-valuetext",fmt(lbudget));}
    var out=byId("lbudgetOut");if(out)out.textContent=fmt(lbudget);
    switchTab("laptop");renderLaptops();
  });});
}

/* §2/§45 — maintenance tooling. Hidden from normal users: opened with ?debug=1
   or Ctrl/Cmd+Shift+D. Uses BuildKit's own type system. */
function dataQualityReport(){
  var rows=[],totals={records:0,sourced:0,priced:0,stale:0,noPrice:0,noDims:0};
  function freshState(it){var o=lowestOffer(it);if(!o)return "none";var f=getFreshness(o.checkedAt);return f.state==="CURRENT"?"current":"stale";}
  Object.keys(CAT).forEach(function(k){
    var list=CAT[k],sourced=0,priced=0,stale=0,noDims=0;
    list.forEach(function(it){
      if(it.specSource)sourced++;
      var f=freshState(it);
      if(f==="current")priced++;else if(f==="stale")stale++;
      var needsDims=(k==="gpu"||k==="kase"||k==="cool");
      if(needsDims&&!(it.lengthMm||it.maxGpuLengthMm||it.heightMm||it.radiatorSupport))noDims++;
    });
    rows.push({label:k.toUpperCase(),records:list.length,sourced:sourced,priced:priced,stale:stale,noPrice:list.length-priced-stale,noDims:noDims});
    totals.records+=list.length;totals.sourced+=sourced;totals.priced+=priced;totals.stale+=stale;totals.noDims+=noDims;
  });
  var lSourced=LAPTOPS.filter(function(L){return L.specSource;}).length;
  /* Laptops used to be counted through lowestOffer() with STALE hard-coded to 0, so this
     panel said "461 current, 0 stale" while the finder was listing 523 laptops on prices
     over a month old. Count the price the finder actually uses (laptopBuyPrice's cheapest
     buyable offer) and age it by today's clock, exactly like the component rows above. */
  var lPriced=0,lStale=0;
  LAPTOPS.forEach(function(L){
    var links=buyLinksFor(L).filter(function(x){return x.buyable&&Number.isFinite(x.offer&&x.offer.p);});
    if(!links.length)return;
    var o=links.reduce(function(a,b){return b.offer.p<a.offer.p?b:a;}).offer;
    if(getFreshness(o.checkedAt).state==="CURRENT")lPriced++;else lStale++;
  });
  rows.push({label:"LAPTOPS",records:LAPTOPS.length,sourced:lSourced,priced:lPriced,stale:lStale,noPrice:LAPTOPS.length-lPriced-lStale,noDims:LAPTOPS.filter(function(L){return L.tgp===null||L.tgp===undefined;}).length});
  totals.records+=LAPTOPS.length;totals.sourced+=lSourced;totals.priced+=lPriced;totals.stale+=lStale;
  var v=validateBuildKitData(CAT,LAPTOPS,PRICES);
  return {rows:rows,totals:totals,errors:v.errors,warnings:v.warnings,backlog:v.sourcingBacklog||[]};
}
function renderDataPanel(){
  var r=dataQualityReport(),el=byId("dataPanel");if(!el)return;
  el.innerHTML="<div class='dq-head'><b>DATA QUALITY</b> <span class='fineprint'>snapshot "+esc(PRICES.verified)+"</span>"+
    "<button type='button' class='dq-close' id='dqClose' aria-label='Close data panel'>\u00D7</button></div>"+
    "<table class='dq-table'><thead><tr><th>Category</th><th>Records</th><th>1st-party spec</th><th>Current price</th><th>Stale</th><th>No price</th><th>Missing dims/TGP</th></tr></thead><tbody>"+
    r.rows.map(function(x){return "<tr><td>"+esc(x.label)+"</td><td>"+x.records+"</td><td>"+x.sourced+"</td><td>"+x.priced+"</td><td>"+x.stale+"</td><td>"+x.noPrice+"</td><td>"+x.noDims+"</td></tr>";}).join("")+
    "</tbody><tfoot><tr><td>TOTAL</td><td>"+r.totals.records+"</td><td>"+r.totals.sourced+" ("+Math.round(100*r.totals.sourced/r.totals.records)+"%)</td><td>"+r.totals.priced+"</td><td>"+r.totals.stale+"</td><td>"+(r.totals.records-r.totals.priced-r.totals.stale)+"</td><td>"+r.totals.noDims+"</td></tr></tfoot></table>"+
    "<p class='fineprint'>Validator: <b>"+r.errors.length+"</b> error"+(r.errors.length===1?"":"s")+", <b>"+r.warnings.length+"</b> warning"+(r.warnings.length===1?"":"s")+". Warnings are unresolved provenance gaps, deliberately left visible rather than filled with guesses.</p>"+
    "";
  el.hidden=false;
  var c=byId("dqClose");if(c)c.addEventListener("click",function(){el.hidden=true;});
  var ex=byId("dqExport");
  if(ex)ex.addEventListener("click",function(){
    /* A ready-to-fill worklist in the same shape as data/spec-sources.csv. */
    var rows=["productId,sourceUrl,note"];
    r.warnings.forEach(function(w){
      var id=String(w).split(":")[0].trim();
      var reason=String(w).slice(id.length+1).replace(/,/g," ").trim();
      if(/^(cpu|mb|gpu|ram|ssd|cool|case|psu|lap)_/.test(id))rows.push(id+",,"+reason);
    });
    var blob=new Blob([rows.join("\n")],{type:"text/csv"});
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download="buildkit-data-gaps.csv";
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  });
}
/* Auto-refresh. The page re-reads prices.json on an interval, so whenever the collector
   writes a new snapshot the site picks it up without anyone reloading. It only polls while
   the tab is visible, and a failed poll is silent — the last good prices stay on screen. */
var REFRESH_MS=15*60*1000,lastRefresh=null,refreshTimer=null;
/* \u00A797 (release) -- a live feed exists only when someone deployed one and said so. */
function priceFeedUrl(){
  var u=window.__BK_PRICE_FEED_URL__;
  return (typeof u==="string"&&u)?u:null;
}
function hasLiveFeed(){return !!priceFeedUrl();}
/* Compares snapshot dates so a refresh can never move the catalogue BACKWARDS onto an older
   file (a stale CDN copy, a rolled-back deploy). Returns true when `next` is at least as new. */
function snapshotIsNotOlder(nextDoc,currentDoc){
  var a=nextDoc&&nextDoc.verified,b=currentDoc&&currentDoc.verified;
  if(!b)return true;
  if(!a)return false;
  var ta=Date.parse(/T/.test(a)?a:a+"T00:00:00Z"),tb=Date.parse(/T/.test(b)?b:b+"T00:00:00Z");
  if(!Number.isFinite(ta))return false;
  if(!Number.isFinite(tb))return true;
  return ta>=tb;
}
/**
 * Resolves to one of: "REFRESHED" (a genuine, validated, not-older network snapshot was
 * applied), "NO_FEED" (nothing was requested because this build has no live feed), or
 * "FAILED" (a real attempt failed, or returned malformed/older data -- last known-good data
 * is kept untouched). Only "REFRESHED" is ever allowed to move lastRefresh.
 */
function refreshPrices(manual){
  if(!hasLiveFeed())return Promise.resolve("NO_FEED");
  var url=priceFeedUrl();
  return fetch(url+(url.indexOf("?")<0?"?":"&")+"t="+Date.now(),{cache:"no-store"}).then(function(r){
    /* The embedded shim marks its own responses. Embedded bytes are NOT a network snapshot,
       whatever their status code says -- this is the check whose absence caused the false
       "checked just now". */
    if(r&&r.__bkEmbedded)return null;
    if(!r.ok)throw new Error("HTTP "+r.status);
    return r.json();
  }).then(function(fresh){
    if(fresh===null)return "NO_FEED";
    if(!fresh||typeof fresh!=="object"||!fresh.components)throw new Error("malformed snapshot");
    var v=validatePriceSnapshot?validatePriceSnapshot(fresh):{ok:true};
    if(v&&v.ok===false)throw new Error(v.reason||"failed validation");
    if(!snapshotIsNotOlder(fresh,PRICES))throw new Error("snapshot is older than the one already loaded");
    var prev=PRICES;
    try{
      PRICES=fresh;
      hydratePrices();
      auditOfferQuality(CAT,LAPTOPS);registerLaptopUrls(LAPTOPS);
      derivePrices();
      buildIndexes();
    }catch(applyErr){
      /* Keep the last known-good catalogue rather than leaving a half-applied one. */
      PRICES=prev;hydratePrices();derivePrices();buildIndexes();
      throw applyErr;
    }
    lastRefresh=new Date();
    /* Every displayed date comes from the snapshot, so they all have to move together. */
    syncVerificationDates();
    renderDesktop();renderHomeLive();dirty.laptop=true;dirty.compare=true;
    if(currentTab==="laptop"){renderLaptops();dirty.laptop=false;}
    renderFreshBand();
    return "REFRESHED";
  }).catch(function(e){
    if(manual)bkLog.warn("BuildKit price refresh failed:",e.message);
    return "FAILED";
  });
}
function startAutoRefresh(){
  if(refreshTimer)clearInterval(refreshTimer);
  /* No feed => no polling. A static single-file deployment must not sit there requesting a
     file that does not exist. */
  if(!hasLiveFeed())return;
  refreshTimer=setInterval(function(){
    if(document.visibilityState==="visible")refreshPrices(false);
  },REFRESH_MS);
  document.addEventListener("visibilitychange",function(){
    if(document.visibilityState==="visible"&&lastRefresh&&(Date.now()-lastRefresh.getTime())>REFRESH_MS)refreshPrices(false);
  });
}
function initDataPanel(){
  if(/[?&]debug=1/.test(location.search))renderDataPanel();
  document.addEventListener("keydown",function(e){
    if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key==="D"||e.key==="d")){e.preventDefault();var el=byId("dataPanel");if(el&&!el.hidden)el.hidden=true;else renderDataPanel();}
  });
}
/* §57-67 — theme control. Cycles LIGHT -> DARK -> SYSTEM -> LIGHT ... Explicit choices
   persist in localStorage; SYSTEM removes the attribute entirely so the stylesheet's own
   @media(prefers-color-scheme:dark) block (see :root) takes over, including a live
   OS-theme-change listener while SYSTEM is active -- no page reload needed. Runs
   independently of data loading (called at DOMContentLoaded, before init()) so the
   control works even on the rare load-failure error screen. */
function currentThemeChoice(){
  try{var v=localStorage.getItem("bk-theme");if(v==="light"||v==="dark")return v;}catch(e){}
  return "system";
}
function systemPrefersDark(){return !!(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);}
function applyTheme(choice){
  if(choice==="light"||choice==="dark")document.documentElement.setAttribute("data-theme",choice);
  else document.documentElement.removeAttribute("data-theme");
  var btn=byId("themeToggle"),mode=effectiveTheme(choice);
  if(btn){btn.setAttribute("data-mode",mode);btn.setAttribute("aria-label","Switch to "+(mode==="dark"?"light":"dark")+" mode");}
}
function effectiveTheme(choice){return choice==="system"?(systemPrefersDark()?"dark":"light"):choice;}
function initTheme(){
  applyTheme(currentThemeChoice());
  if(window.matchMedia){
    var mq=window.matchMedia("(prefers-color-scheme: dark)"),onChange=function(){if(currentThemeChoice()==="system")applyTheme("system");};
    if(mq.addEventListener)mq.addEventListener("change",onChange);else if(mq.addListener)mq.addListener(onChange);
  }
  var btn=byId("themeToggle");
  if(btn)btn.addEventListener("click",function(){
    var next=effectiveTheme(currentThemeChoice())==="dark"?"light":"dark";
    if(next===effectiveTheme("system"))next="system";  /* same as the device: go back to following it */
    try{if(next==="system")localStorage.removeItem("bk-theme");else localStorage.setItem("bk-theme",next);}catch(e){/* private mode etc -- theme still applies for this load */}
    if(window.bkThemeMotion)window.bkThemeMotion(btn,function(){applyTheme(next);});else applyTheme(next);
  });
}
/* §47 — mobile search toggle. Desktop keeps the search box permanently inline (no JS
   needed there since .searchbox.open only matters under the 700px breakpoint); on phone
   this button reveals/hides it instead of permanently occupying header width. */
function initSearchToggle(){
  var sb=byId("searchBtn"),sbox=byId("searchbox");
  if(!sb||!sbox)return;
  sb.addEventListener("click",function(){
    var open=sbox.classList.toggle("open");
    sb.setAttribute("aria-expanded",open.toString());
    if(open){setMenu(false);var inp=byId("siteSearch");if(inp)inp.focus();}
  });
}
/* §68-78 — BuildKit-specific loading screen. Tied to the real init() phases below (never
   a faked timer); on any failure it is torn down immediately and handed off to the
   existing .load-error state rather than left hanging. */
function loadingPrefersReducedMotion(){
  return !!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function setLoadingPhase(text){
  var el=byId("loadingPhase");
  if(el)el.textContent=text;
}
function hideLoadingScreen(immediate){
  var el=byId("loadingScreen");
  if(!el||el.hidden)return;
  // Release the interface as soon as its data and controls are ready.
  var minMs=0;
  var elapsed=Date.now()-LOADING_SHOWN_AT;
  var wait=Math.max(0,minMs-elapsed);
  setTimeout(function(){
    el.classList.add("hide");
    if(window.bkPowerOn)window.bkPowerOn();
    setTimeout(function(){el.hidden=true;},immediate?0:320);
  },wait);
}
function init(){
  restore();
  var loadEl=byId("loadingScreen");
  if(loadEl&&loadingPrefersReducedMotion())loadEl.classList.add("reduced-motion");
  /* A synchronous throw here (very old browser with no fetch) would leave a blank page,
     because nothing downstream is watching. Fail loudly and legibly instead. */
  if(typeof fetch!=="function"){
    hideLoadingScreen(true);
    var host=byId("loadError")||document.body;
    var msg="<div class='load-error'><b>This browser does not support fetch().</b>"+
      "<p>BuildKit needs a current browser (Chrome, Edge, Firefox or Safari from the last few years).</p></div>";
    if(host===document.body)document.body.insertAdjacentHTML("beforeend",msg);else{host.innerHTML=msg;host.hidden=false;}
    return;
  }
  setLoadingPhase("Loading parts and prices");
  bkFile("parts").then(function(file){
    try{
      bkApplyParts(file);
      resolveRestoredManual();validateRestoredDesktopBuild();bind();bindTabKeys();renderQuickLinks();renderHomeLive();
      renderDesktop();renderDesktopRepairNote();renderLaptops();renderQuiz();fillCompare();renderGuidePicks();initSearch();initDataPanel();syncBudgetRangeLabels();startAutoRefresh();
      routeFromHash();renderFreshBand();hideLoadingScreen(false);
      /* The rest can wait for a quiet moment, unless this visit started somewhere that needs it. */
      var hurry=currentTab!=="home"&&currentTab!=="build"&&currentTab!=="guide",saver=navigator.connection&&navigator.connection.saveData;
      if(hurry)needLaptops();else if(window.requestIdleCallback)requestIdleCallback(needLaptops,{timeout:saver?6000:1500});else setTimeout(needLaptops,saver?4000:400);
    }catch(renderErr){
      /* Data loaded fine, so this is a drawing fault. Say so, instead of blaming the connection. */
      bkLog.error("BuildKit render error",renderErr);
      bkLoadError("BuildKit loaded its data but hit an error while drawing the page.",renderErr&&renderErr.message);
    }
  }).catch(function(err){bkLog.error(err);bkLoadError("BuildKit could not load "+((err&&err.__bkFile)||"its data")+".","Check your connection, then try again.");});
}
function bkLoadError(title,detail){
  hideLoadingScreen(true);
  var host=byId("loadError")||document.body,html="<div class='load-error' role='alert'><b>"+esc(title)+"</b><p>"+esc(detail||"")+"</p><button type='button' class='btn' id='retryLoad'>Try again</button></div>";
  if(host===document.body)document.body.insertAdjacentHTML("beforeend",html);else{host.innerHTML=html;host.hidden=false;}
  var r=byId("retryLoad");if(r)r.addEventListener("click",function(){location.reload();});
}
/* What has arrived so far. Lists that need laptops say they are loading until then. */
var READY={parts:false,laptops:false},BK_COUNTS={laptops:0,brands:0},laptopWait=null;
function bkPrepare(){
  syncVerificationDates();
  if(BK_DEBUG){var v=validateBuildKitData(CAT,LAPTOPS,PRICES);if(v.errors.length)bkLog.error("BuildKit data errors",v.errors);if(v.warnings.length)bkLog.warn("BuildKit data warnings",v.warnings);}
  hydratePrices();auditOfferQuality(CAT,LAPTOPS);registerLaptopUrls(LAPTOPS);derivePrices();buildIndexes();BM_CACHE=null;
}
function bkApplyParts(file){CAT=file.components;LAPTOPS=[];PRICES=file.prices;BENCHMARKS=file.benchmarks;BK_COUNTS=file.counts||BK_COUNTS;READY.parts=true;bkPrepare();}
function bkApplyLaptops(file,scores){bkInflate(file);LAPTOPS=file.records;PRICES.laptops=file.prices;BENCHMARKS=scores;READY.laptops=true;bkPrepare();}
function needLaptops(){
  if(READY.laptops)return Promise.resolve();
  if(laptopWait)return laptopWait;
  return laptopWait=Promise.all([bkFile("laptops"),bkFile("scores")]).then(function(x){
    bkApplyLaptops(x[0],x[1]);
    dirty.laptop=dirty.compare=true;renderHomeFeatured();renderFreshBand();
    if(currentTab==="laptop"){renderLaptops();dirty.laptop=false;}
    fillCompare();dirty.compare=false;if(currentTab==="benchmarks")renderBenchmarks();
    /* A shared comparison or test link could not open until now. */
    if(/(?:^|[#&])(?:cmp|lab|play|laptop)=/.test(location.hash))routeFromHash();
    document.dispatchEvent(new CustomEvent("bk:laptops"));
  }).catch(function(err){laptopWait=null;bkLog.error(err);if(currentTab!=="home"&&currentTab!=="build"&&currentTab!=="guide")bkLoadError("BuildKit could not load "+((err&&err.__bkFile)||"the laptop list")+".","Check your connection, then try again.");throw err;});
}
/* Notes and evidence for the detail view. They join the records already on the page. */
var detailsWait=null;
function needDetails(){
  if(detailsWait)return detailsWait;
  return detailsWait=bkFile("details").then(bkApplyDetails).catch(function(err){detailsWait=null;throw err;});
}
function bkApplyDetails(file){
  LAPTOPS.forEach(function(L){
    var more=file[L.id];if(!more)return;
    Object.keys(more).forEach(function(k){if(k!=="notes")L[k]=more[k];});
    var raw=((PRICES.laptops||{})[L.id]||{}).offers||[];
    (more.notes||[]).forEach(function(n,i){var o=raw[i]&&(L.offers||[]).filter(function(x){return x.sourceUrl===raw[i].sourceUrl&&x.p===raw[i].price;})[0];if(o)Object.keys(n).forEach(function(k){o[k]=n[k];});});
  });
}
/* ---------- Motion ----------
   Nothing here changes what the page says or does. Each function returns early when the visitor prefers reduced motion. */
(function(){
  var EASE="cubic-bezier(.2,.8,.2,1)",SNAP="cubic-bezier(.3,1.5,.5,1)",seen={},swaps=0;
  function still(){return loadingPrefersReducedMotion()||typeof Element==="undefined"||!Element.prototype.animate;}
  function play(el,frames,ms,delay,easing){return el.animate(frames,{duration:ms,delay:delay||0,easing:easing||EASE,fill:"backwards"});}
  function once(el,ratio,run){
    if(!el)return;if(!window.IntersectionObserver){run();return;}
    var io=new IntersectionObserver(function(list){if(list.some(function(e){return e.isIntersecting;})){io.disconnect();run();}},{threshold:ratio});io.observe(el);
  }
  /* Counts a number up to the text already on the page, then puts that exact text back. */
  function countUp(el,ms,delay){
    var text=el.textContent,to=Number(text.replace(/,/g,"")),start=null;if(!(to>9))return;
    function step(now){
      if(start===null)start=now+(delay||0);
      var t=Math.min(1,Math.max(0,(now-start)/ms));if(!el.isConnected)return;
      el.textContent=t===1?text:Math.round(to*(1-Math.pow(1-t,3))).toLocaleString(text.indexOf(",")>0?"en-IN":"en-US",{useGrouping:text.indexOf(",")>0});
      if(t<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  /* The underline in the wide header. */
  function placeLine(jump){
    var nl=byId("navLinks"),line=nl&&nl.querySelector(".nav-line"),on=nl&&nl.querySelector(".tabbtn[aria-selected='true']");if(!line||!on||!on.offsetWidth)return;
    if(jump)line.style.transition="none";
    nl.style.setProperty("--nx",on.offsetLeft+"px");nl.style.setProperty("--nw",on.offsetWidth);
    if(jump){void line.offsetWidth;line.style.transition="";}
  }
  window.bkTabMotion=function(from,to){
    placeLine(!from||from===to);
    if(to==="benchmarks")seen.bars="";
    if(!from||from===to||still())return;
    var order=[].map.call(document.querySelectorAll(".tabbtn"),function(b){return b.dataset.tab;}),dir=order.indexOf(to)>order.indexOf(from)?1:-1,wrap=document.querySelector("#tab-"+to+">.wrap");
    if(wrap)play(wrap,[{opacity:0,transform:"translateX("+dir*28+"px)"},{opacity:1,transform:"none"}],280);
  };
  /* The home page powers on once, when the loading screen lifts. */
  window.bkPowerOn=function(){
    placeLine(true);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){placeLine(true);});
    window.addEventListener("resize",function(){placeLine(true);});
    if(still())return;
    var root=document.documentElement,chip=document.querySelector(".config-band-chip"),path=document.querySelector(".buying-path"),pulse=byId("cataloguePulse");
    if(currentTab==="home"){root.classList.add("bk-go");setTimeout(function(){root.classList.remove("bk-go");},2600);}
    if(chip&&window.IntersectionObserver)setTimeout(function(){new IntersectionObserver(function(l){chip.classList.toggle("run",l[l.length-1].isIntersecting);},{threshold:.2}).observe(chip);},2400);
    once(pulse,.6,function(){[].forEach.call(pulse.querySelectorAll("b"),function(b,i){countUp(b,900,i*120);});});
    once(path,.8,function(){[].forEach.call(path.children,function(step,i){play(step,[{opacity:.15,transform:"translateX(-14px)"},{opacity:1,transform:"none"}],420,i*260);});});
  };
  /* Parts that changed click into place; parts that stayed do not move. */
  function clickIn(key,now,els){
    var was=seen[key];seen[key]=now;if(!was||still())return;
    now.forEach(function(v,i){
      if(v===was[i]||!els[i])return;
      play(els[i],[{transform:"translateY(-9px)",opacity:.2},{transform:"none",opacity:1}],300,0,SNAP);
    });
  }
  window.bkHomeBuild=function(){
    var v=[].slice.call(document.querySelectorAll("#homeBuildPreview .home-preview-cell .v")).slice(0,4);
    if(v.length)clickIn("home",v.map(function(x){return x.textContent;}),v);
  };
  window.bkSlots=function(){
    var v=[].slice.call(document.querySelectorAll("#slots [data-part-combo]"));
    clickIn("slots",v.map(function(x){return x.value;}),v.map(function(x){return x.closest(".part-combo");}));
  };
  /* Score bars race out from zero when a list opens or a new pair is compared, not on every keystroke. */
  function raceRow(row,d,quiet){  /* quiet: the numbers sit in a region that is read aloud, so they do not count */
    var bar=row.querySelector(".bm-bar"),range=row.querySelector(".bm-range"),score=row.querySelector(".bm-score"),num=score&&score.lastChild;
    if(bar)play(bar,[{transform:"scaleX(0)",transformOrigin:"0 50%"},{transform:"none",transformOrigin:"0 50%"}],720,d);
    if(range)play(range,[{opacity:0},{opacity:1}],260,d+480);
    if(!quiet&&num&&num.nodeType===3){var span=document.createElement("span");span.textContent=num.textContent;score.replaceChild(span,num);countUp(span,720,d);}
  }
  /* Each row starts as it comes into view, so rows further down the page are not finished before they are seen. */
  function race(rows,quiet){
    if(!window.IntersectionObserver)return;
    var io=new IntersectionObserver(function(list){
      var n=0;list.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);raceRow(e.target,45*n++,quiet);}});
    });
    rows.forEach(function(row){io.observe(row);});
  }
  window.bkBars=function(){
    var key=BM_KIND+"|"+byId("bmSort").value;if(key===seen.bars)return;seen.bars=key;
    if(!still())race([].slice.call(document.querySelectorAll("#bmList .bm-row")));
  };
  window.bkVersus=function(){
    var rows=[].slice.call(document.querySelectorAll(".bm-vs .bm-vs-row")),key=rows.map(function(x){return x.textContent;}).join("|");
    if(key===seen.vs)return;seen.vs=key;if(!still())race(rows,true);
  };
  /* A changed filter deals in the laptops that were not in the first six before. */
  window.bkDeal=function(){
    var cards=[].slice.call(document.querySelectorAll("#lresults .lcard")).slice(0,6),ids=cards.map(function(c){var b=c.querySelector("[data-laptop]");return b?b.dataset.laptop:"";}),was=seen.cards,n=0;
    seen.cards=ids;if(!was||still())return;
    cards.forEach(function(c,i){if(was.indexOf(ids[i])<0)play(c,[{opacity:0,transform:"translate(-22px,12px) rotate(-1.6deg)"},{opacity:1,transform:"none"}],340,45*n++);});
  };
  window.bkThemeMotion=function(btn,apply){
    if(still()||!document.startViewTransition){apply();return;}
    var b=btn.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,far=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)),root=document.documentElement,mine=++swaps;
    root.classList.add("bk-swap");
    var t=document.startViewTransition(apply),done=function(){if(mine===swaps)root.classList.remove("bk-swap");};
    t.ready.then(function(){root.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+far+"px at "+x+"px "+y+"px)"]},{duration:520,easing:"cubic-bezier(.4,0,.2,1)",pseudoElement:"::view-transition-new(root)"});}).catch(function(){});
    t.finished.then(done,done);
  };
})();
document.addEventListener("DOMContentLoaded",function(){initTheme();initSearchToggle();routeFromHash();init();});


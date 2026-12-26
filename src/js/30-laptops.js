/* §79-80 — accepts either a plain "YYYY-MM-DD" catalog date (older, hand-verified entries)
   or a full ISO timestamp with a time component (what the automated price refresh actually
   writes as checkedAt: new Date().toISOString()). The old version always appended
   "T00:00:00Z" to whatever it was given, which silently produced an Invalid Date -- and
   therefore a permanent, wrong "UNUSABLE" freshness state -- for every offer the automated
   pipeline ever wrote. Under 24h old is reported in hours ("Updated 2 hours ago"), matching
   the GPU 3-6h / most-parts 6h refresh cadence, since a day-granularity label can't tell an
   hourly-refreshed GPU price apart from one about to go stale. */
function getFreshness(dateStr,refMs){
  if(!dateStr)return {state:"UNVERIFIED",label:"No dated observation"};
  var then=new Date(/T/.test(dateStr)?dateStr:dateStr+"T00:00:00Z");
  var thenMs=then.getTime();
  if(!Number.isFinite(thenMs))return {state:"UNVERIFIED",label:"No dated observation"};
  var nowMs=Number.isFinite(refMs)?refMs:Date.now();
  var hours=Math.max(0,(nowMs-thenMs)/3600000);
  if(!/T/.test(dateStr)&&hours<24)return {state:"CURRENT",label:"Observed "+dateStr+" · time not recorded"};
  if(hours<1)return {state:"CURRENT",label:"Updated just now"};
  if(hours<24){var h=Math.floor(hours);return {state:"CURRENT",label:"Updated "+h+" hour"+(h===1?"":"s")+" ago"};}
  var days=Math.floor(hours/24);
  if(days<=7)return {state:"CURRENT",label:"Updated "+days+" day"+(days===1?"":"s")+" ago"};
  var state=days<=14?"AGING":days<=30?"STALE":"UNUSABLE";
  /* Snapshot mode (see bkSnapshotMode): an old price is still the price shown, so the label
     states its age plainly instead of calling a figure on screen "unusable". */
  if(bkSnapshotMode())return {state:state,label:"Updated "+days+" days ago — confirm the price before buying"};
  if(state==="AGING")return {state:state,label:"Updated "+days+" days ago — recheck soon"};
  if(state==="STALE")return {state:state,label:"Updated "+days+" days ago — stale warning"};
  return {state:"UNUSABLE",label:"More than 30 days old — unusable for buying advice"};
}
/* THE PRICE-EXPIRY BUG. offerTrust() required every buy price to be under 8 days old by
   TODAY's clock. That is right for a page fed by the scheduled price pipeline, but the
   deployed site has no feed: it is one embedded snapshot. So the whole catalogue expired a
   week after each data update -- from then on the builder returned "no verified build" at
   every budget and the laptop finder showed 0 laptops, with nothing on the page explaining
   why. Without a live feed, an offer is now judged against the date its own section of the
   snapshot was verified (the same test the page passed on the day it was built), while
   every label and banner still states the real age. With a feed, nothing changes. */
function bkSnapshotMode(){
  try{var u=window.__BK_PRICE_FEED_URL__;return !(typeof u==="string"&&u);}catch(e){return true;}
}
function trustFreshnessState(o){
  if(!o)return "UNVERIFIED";
  var ref;
  if(bkSnapshotMode()&&o.refAt){
    var r=new Date(/T/.test(o.refAt)?o.refAt:o.refAt+"T00:00:00Z").getTime();
    if(Number.isFinite(r))ref=r;
  }
  return getFreshness(o.checkedAt,ref).state;
}
/* TRUST MODEL: only current exact-SKU in-stock product-page observations can set a buy price. */
function offerTrust(o){
  /* §2/§3 — sourceQuality answers "is this URL shaped like a product page?"; linkStatus
     answers "was the page actually opened and checked?". BOTH are required before an offer
     can set a buy price. A structurally-correct URL is not evidence that anyone looked. */
  if(!o||!Number.isFinite(o.p))return "INVALID";
  if(o.priceCheckStatus&&!/^VERIFIED_PRICE_/.test(o.priceCheckStatus))return "RECHECK_REQUIRED";
  if(o.suspect===true||o.withdrawn===true)return "SUSPECT";
  if(o.inStock!==true)return "OUT_OF_STOCK";
  /* rev 2 — LISTING tier. A retailer listing page states the configuration and the price
     and links to the product page, but nobody has opened that product page to confirm the
     SKU. That is strictly weaker evidence than TRUSTED and strictly stronger than a guess,
     so it gets its own name rather than being laundered into either. It may set a buy
     price -- the price WAS observed, with a date and a working link -- but every surface
     that shows it must say where it came from. */
  if(o.listingSourced===true)return "LISTING";
  /* rev 5 — OPERATOR: the price and configuration were typed into the catalogue by the site
     owner. That is weaker than LISTING (nobody read a retailer page for it) and it must not
     borrow LISTING's badge. It still sets a price, because a stated price with a date is
     more use than a blank, and the card says where it came from. */
  if(o.operatorSupplied===true)return "OPERATOR";
  if(o.exactSkuMatch!==true)return "INDICATIVE";
  if(!o.sourceUrl)return "INDICATIVE";
  if(o.sourceQuality!=="PRODUCT_PAGE")return "INDICATIVE";
  if(o.configurationVerified===false)return "CONFIG_MISMATCH";
  if(o.linkStatus!=="VERIFIED")return "LINK_NOT_VERIFIED";
  /* §79-80 — freshness is one more required condition, not just a UI decoration. An offer
     that would otherwise be TRUSTED but was last actually checked too long ago (AGING/STALE/
     UNUSABLE/UNVERIFIED per getFreshness()) must not silently go on setting the automatic BUY
     PRICE -- "recheck soon" only means something if a stale price actually stops being usable.
     Under normal operation (the scheduled refresh running on its real per-category cadence,
     §52) this never fires: everything stays CURRENT. It only starts excluding offers if the
     pipeline has genuinely stopped updating a category for more than about a week, which is
     exactly when BuildKit should stop trusting those prices automatically rather than keep
     quoting a price nobody has actually seen in over a week. STALE_PRICE is still visible to
     an audit view (lowestOffer's includeIndicative pool) as a labelled estimate -- it is only
     barred from being the TRUSTED, automatic BUY PRICE. Judged by trustFreshnessState(),
     which is snapshot-relative when there is no live feed (see bkSnapshotMode). */
  if(trustFreshnessState(o)!=="CURRENT")return "STALE_PRICE";
  return "TRUSTED";
}
function trustedOffers(item){return ((item&&item.offers)||[]).filter(function(o){return offerTrust(o)==="TRUSTED";});}
function lowestOffer(item,opts){
  opts=opts||{};
  if(!item||!Array.isArray(item.offers))return null;
  var pool=item.offers.filter(function(o){
    var t=offerTrust(o);
    if(t==="INVALID")return false;
    /* A suspect observation is never usable, not even as an estimate — that is the whole
       point of flagging it. Only an explicit audit view may ask for it. */
    if(t==="SUSPECT")return opts.includeSuspect===true;
    if(t==="LINK_NOT_VERIFIED"||t==="CONFIG_MISMATCH")return opts.includeIndicative===true;
    if(opts.includeIndicative)return opts.includeOOS?true:t!=="OUT_OF_STOCK";
    return t==="TRUSTED"||t==="LISTING"||t==="OPERATOR";
  });
  if(!pool.length)return null;
  return pool.reduce(function(a,b){return b.p<a.p?b:a;});
}

/* =====================================================================
   CONSENSUS PRICING — average across retailers instead of a single quote.
   Method (deterministic, auditable):
     1. keep only TRUSTED observations (in stock, exact SKU, product page)
     2. one price per retailer (their lowest) so a retailer with three
        listings cannot outvote the rest
     3. drop outliers more than 25% from the median of that set
     4. average what survives
   With 4+ retailers the highest and lowest are also trimmed before
   averaging, which is what keeps one aggressive listing from dragging
   the number down. Fewer than 2 retailers is reported as such, never
   dressed up as a market average.
   ===================================================================== */
function consensusPrice(item,opts){
  opts=opts||{};
  var pool=((item&&item.offers)||[]).filter(function(o){
    return opts.includeIndicative?(offerTrust(o)!=="INVALID"&&offerTrust(o)!=="SUSPECT"&&offerTrust(o)!=="OUT_OF_STOCK")
                                 :offerTrust(o)==="TRUSTED";
  });
  if(!pool.length)return null;
  var byRetailer={};
  pool.forEach(function(o){
    var k=(o.retailer||"unknown").toLowerCase();
    if(!byRetailer[k]||o.p<byRetailer[k].p)byRetailer[k]=o;
  });
  var quotes=Object.keys(byRetailer).map(function(k){return byRetailer[k];});
  var prices=quotes.map(function(o){return o.p;}).sort(function(a,b){return a-b;});
  var median=prices.length%2?prices[(prices.length-1)/2]:(prices[prices.length/2-1]+prices[prices.length/2])/2;
  var kept=prices.filter(function(p){return Math.abs(p-median)/median<=0.25;});
  if(!kept.length)kept=prices.slice();
  var trimmed=kept.slice();
  if(trimmed.length>=4){trimmed=trimmed.slice(1,-1);}          // drop one high, one low
  var avg=Math.round(trimmed.reduce(function(t,p){return t+p;},0)/trimmed.length);
  var newest=quotes.map(function(o){return o.checkedAt;}).sort().pop();
  return {
    price:avg,
    method:quotes.length>=4?"TRIMMED_MEAN":quotes.length>=2?"MEAN":"SINGLE",
    retailers:quotes.length,
    used:trimmed.length,
    excluded:prices.length-kept.length,
    low:prices[0],
    high:prices[prices.length-1],
    spread:prices.length>1?(prices[prices.length-1]-prices[0])/median:0,
    checkedAt:newest,
    quotes:quotes.map(function(o){return {retailer:o.retailer,p:o.p,checkedAt:o.checkedAt,url:o.sourceUrl};})
  };
}

/* §12 — a component with no trusted price is NOT free. Representative planning entries
   carry an explicit estimate that the UI must label; exact SKUs without a trusted offer
   stay unpriced and simply cannot be auto-selected. */
function planningPrice(item){
  if(!item)return {price:null,basis:"UNVERIFIED"};
  if(item.includedWithCpu===true)return {price:0,basis:"INCLUDED"};
  /* BUY PRICE drives every budget decision: the lowest trusted, current, in-stock,
     exact-SKU observation — what the user can actually pay today. MARKET TYPICAL (the
     multi-retailer consensus) rides along as context and never sets the budget figure. */
  var buy=lowestOffer(item), c=consensusPrice(item);
  if(buy)return {price:buy.p, basis:"VERIFIED", buyOffer:buy, marketTypical:c&&c.retailers>=2?c.price:null, consensus:c};
  if(Number.isFinite(item&&item.representativeEstimate))return {price:item.representativeEstimate,basis:"ESTIMATE"};
  /* An observation that failed the trust test is not a verified price, but it is still the
     best planning figure we hold. It is used ONLY as a clearly-labelled estimate so budgets
     stay meaningful — never as a verified retailer price, and never as ₹0 (§12). */
  var ind=lowestOffer(item,{includeIndicative:true});
  if(ind)return {price:ind.p,basis:"ESTIMATE"};
  return {price:null,basis:"UNVERIFIED"};
}

/* Source quality: a category or listing page is not evidence of a specific SKU's price.
   Anything without a product-level URL is downgraded, and a URL reused across several
   different products is treated as a listing page even if it looks specific. */
function classifySourceUrl(url){
  if(!url)return "NO_URL";
  var u=String(url).toLowerCase();
  /* Recognise known exact-product paths before testing generic /shop/ or catalogue words. */
  if(/apple\.com\/in\/shop\/buy-mac\//.test(u)||
     /hp\.com\/in-en\/shop\/products\/laptops\/[a-z0-9-]+(?:[?#]|$)/.test(u)||
     /in\.store\.asus\.com\/.+\.html(?:[?#]|$)/.test(u)||
     /primeabgb\.com\/online-price-reviews-india\//.test(u)||
     /aceinfocom\.com\/product\/[a-z0-9-]+/.test(u)||
     /store\.acer\.com\/en-in\/(?!laptops(?:\/|$)|predator-laptops(?:\/|$))[a-z0-9.-]+/.test(u)||
     /flipkart\.com\/.+\/p\/itm[a-z0-9]+/.test(u))return "PRODUCT_PAGE";
  if(/\/(catalog|category|categories|c\/|collections|search)\b/.test(u)||/[?&](attribute|category_id|q|s)=/.test(u))return "CATEGORY_PAGE";
  if(/\/(product|dp|p\/|item)\b/.test(u)||/\/[a-z0-9-]{18,}/.test(u))return "PRODUCT_PAGE";
  return "UNCLEAR";
}
function auditOfferQuality(CAT,LAPTOPS){
  var urlUse={},flagged=0;
  function walk(list,metric){
    list.forEach(function(it){(it.offers||[]).forEach(function(o){
      if(o.sourceUrl){urlUse[o.sourceUrl]=(urlUse[o.sourceUrl]||0)+1;}
    });});
  }
  Object.keys(CAT||{}).forEach(function(k){walk(CAT[k]);});walk(LAPTOPS||[]);
  function tag(list){
    list.forEach(function(it){(it.offers||[]).forEach(function(o){
      var cls=classifySourceUrl(o.sourceUrl);
      if(o.sourceUrl&&urlUse[o.sourceUrl]>1&&cls!=="PRODUCT_PAGE")cls="CATEGORY_PAGE";
      o.sourceQuality=cls;
      o.sourceShared=o.sourceUrl?urlUse[o.sourceUrl]:0;
      if(cls==="CATEGORY_PAGE"||cls==="NO_URL"){o.exactSkuMatch=false;o.sourceNote="Not traced to a product page — treated as indicative only";}
    });});
  }
  Object.keys(CAT||{}).forEach(function(k){tag(CAT[k]);});tag(LAPTOPS||[]);

  /* Tier-order outlier check: within a category, a measurably weaker part should not cost
     more than a stronger one. When it does, the cheaper-tier listing is the suspect one. */
  Object.keys(CAT||{}).forEach(function(k){
    /* §10/§69 — RAM, SSD and PSU are excluded from tier-order outlier checks: a premium CL30
       32GB kit legitimately costs more than a slower 48GB kit, a 1TB Gen5 drive more than a
       budget 2TB, and — the case that surfaced this — a 650W 80+ Gold unit legitimately costs
       more than a 750W 80+ Bronze one (efficiency certification is a real price driver
       independent of wattage), just as a 1000W Gold from a premium brand can legitimately cost
       more than a 1200W Gold from a budget brand. Raw wattage alone is not a valid "stronger
       part" ordering for PSUs the way pi is for GPU/CPU, so a wattage-only inversion is
       advisory at best, never automatic evidence the cheaper-wattage listing is stale/fake.
       Price validity for these categories is judged by comparing the SAME SKU across
       retailers (see sameSkuAudit below), not by cross-tier price comparison. */
    var metric=k==="gpu"||k==="cpu"?"pi":null;
    if(!metric)return;
    /* The audit must be able to see every observation, trusted or not — an untrusted
       observation is exactly the kind that turns out to be wrong. */
    var look=function(x){return lowestOffer(x,{includeIndicative:true,includeSuspect:true,includeOOS:true});};
    var rows=CAT[k].filter(function(x){return look(x)&&Number.isFinite(x[metric]);})
                   .map(function(x){return {x:x,m:x[metric],p:look(x).p};});
    /* Compare only within the same brand. Across brands a price/performance gap is a real
       market condition, not evidence of bad data: in 2026 NVIDIA cards legitimately cost
       more than faster AMD cards because GDDR7 supply hit NVIDIA hardest. Flagging that as
       "suspect" would hide a true price. Cross-brand gaps belong in value advice instead. */
    function brandOf(x){
      var n=(x.n||"").toLowerCase();
      if(/geforce|rtx|gtx|nvidia/.test(n))return "nvidia";
      if(/radeon|\brx\b/.test(n))return "amd-gpu";
      if(/\barc\b|intel/.test(n))return "intel";
      if(/ryzen|\bamd\b/.test(n))return "amd-cpu";
      return "other";
    }
    rows.forEach(function(a){
      var beatenBy=rows.filter(function(b){
        if(brandOf(b.x)!==brandOf(a.x))return false;
        return b.m>=a.m*1.06&&b.p<=a.p*0.96;});
      if(beatenBy.length>=1){
        (a.x.offers||[]).forEach(function(o){
          if(!Number.isFinite(o.p)||o.p>a.p)return;
          /* A price read on the store's own product page is a fact, however odd it looks. This check is for the others. */
          if(o.priceCheckStatus==="VERIFIED_PRICE_IN_STOCK"&&o.sourceQuality==="PRODUCT_PAGE")return;
          o.suspect=true;flagged++;
          var best=beatenBy.sort(function(p,q){return p.p-q.p;})[0];
          o.suspectReason="Priced above "+best.x.n+", which is the stronger part — likely a stale or mismatched listing";
        });
      }
    });
  });
  /* Same-SKU cross-retailer check: if two trustworthy observations of the identical SKU
     disagree wildly, the cheaper outlier is flagged rather than silently believed. */
  function sameSkuAudit(list){
    list.forEach(function(it){
      var os=(it.offers||[]).filter(function(o){return Number.isFinite(o.p)&&o.exactSkuMatch===true&&o.sku;});
      var bySku={};
      os.forEach(function(o){(bySku[o.sku]=bySku[o.sku]||[]).push(o);});
      Object.keys(bySku).forEach(function(sku){
        var g=bySku[sku];if(g.length<2)return;
        var ps=g.map(function(o){return o.p;}).sort(function(a,b){return a-b;});
        var median=ps[Math.floor(ps.length/2)];
        g.forEach(function(o){
          if(o.p<median*0.55){o.suspect=true;flagged++;o.suspectReason="Far below other observations of the same SKU ("+sku+")";}
        });
      });
    });
  }
  Object.keys(CAT||{}).forEach(function(k){sameSkuAudit(CAT[k]);});sameSkuAudit(LAPTOPS||[]);
  return flagged;
}
function priceOf(item){if(!item)return null;var o=lowestOffer(item);return o?o.p:null;}
function confOf(item){if(!item)return {t:"UNVERIFIED",cls:"warn",note:"No product selected"};
  if(item.includedWithCpu===true)return {t:"INCLUDED",cls:"",note:"Included with the selected processor · ₹0"};
  var buyable=(item.offers||[]).filter(function(o){return offerTrust(o)==="TRUSTED";});if(!buyable.length){
    var ind=lowestOffer(item,{includeIndicative:true,includeOOS:true});
    if(ind&&item.priceBasis==="ESTIMATE")return {t:"ESTIMATE",cls:"warn",note:"Representative estimate — verify before purchase"};
    if(ind)return {t:"INDICATIVE",cls:"warn",note:"Observation not traced to an exact-SKU product page"};
    return {t:"UNVERIFIED",cls:"warn",note:"No current buyable exact-SKU offer"};
  }var o=lowestOffer(item)||lowestOffer(item,{includeIndicative:true});
  if(!o)return {t:"UNVERIFIED",cls:"warn",note:"No current buyable exact-SKU offer"};
  var fresh=getFreshness(o.checkedAt),sources=Array.from(new Set(buyable.map(function(x){return x.retailer+"|"+(x.sku||"");}))),ps=buyable.map(function(x){return x.p;}).sort(function(a,b){return a-b;}),agreement=ps.length<2?null:(ps[ps.length-1]-ps[0])/Math.max(1,ps[Math.floor(ps.length/2)]),label=fresh.state!=="CURRENT"?"STALE":sources.length>1&&agreement!==null&&agreement<=.12?"HIGH":"MEDIUM";return {t:label,cls:label==="STALE"?"warn":"",note:sources.length+" exact source"+(sources.length===1?"":"s")+" · "+fresh.label};}
function fmt(n){return "₹"+Math.round(Number(n)).toLocaleString("en-IN");}

/* §37 — UNKNOWN DATA MUST BE PENALISED, NOT REWARDED.
   A hand-written score is only trusted when the underlying specification actually exists.
   Where the fact is missing the score is capped, so a laptop with no recorded battery can
   never win "best battery" and an undisclosed TGP can never behave like maximum TGP.
   The cap is deliberately below the mid-point: unknown is worse than mediocre-but-known,
   because a buyer cannot verify it. */
var UNKNOWN_EVIDENCE={
  battery:  function(L){ return Number.isFinite(L.batteryWh); },
  portability:function(L){ return Number.isFinite(L.weight); },
  display:  function(L){ return Number.isFinite(L.brightness)||!!L.colorCoverage||!!L.panelType; },
  gaming:   function(L){ /* a dedicated GPU with undisclosed TGP is only partly known */
              if(!Number.isFinite(L.gpuTier)||L.gpuTier===0)return true;
              return Number.isFinite(L.tgp); },
  creator:  function(L){ return Number.isFinite(L.ramGB)&&(!!L.colorCoverage||Number.isFinite(L.brightness)); }
};
var UNKNOWN_CAP=4.5;
function scoreValue(L,key){
  var raw=(L&&L.scores&&Number.isFinite(L.scores[key]))?L.scores[key]:0;
  var evidence=UNKNOWN_EVIDENCE[key];
  if(evidence&&!evidence(L))return Math.min(raw,UNKNOWN_CAP);
  return raw;
}
/* Exposed so the UI can explain a capped score rather than silently down-ranking. */
function scoreEvidenceGaps(L){
  var gaps=[];
  if(!UNKNOWN_EVIDENCE.battery(L))gaps.push("battery capacity");
  if(!UNKNOWN_EVIDENCE.portability(L))gaps.push("weight");
  if(!UNKNOWN_EVIDENCE.display(L))gaps.push("panel details");
  if(!UNKNOWN_EVIDENCE.gaming(L))gaps.push("GPU power (TGP)");
  return gaps;
}
function normalizeMultiChoice(value,allowed,fallback){
  var src=Array.isArray(value)?value:[value],out=[];
  src.forEach(function(v){if(allowed.indexOf(v)>=0&&out.indexOf(v)<0)out.push(v);});
  return out.length?out:[fallback];
}
function toggleMultiChoice(current,value,allowed,fallback){
  var out=normalizeMultiChoice(current,allowed,fallback),i=out.indexOf(value);
  if(i>=0){if(out.length>1)out.splice(i,1);}else if(allowed.indexOf(value)>=0)out.push(value);
  return out;
}
function normalizeLaptopPriorities(value){
  var out=normalizeMultiChoice(value,["perf","battery","display","size14","size16"],"perf");
  var i14=out.indexOf("size14"),i16=out.indexOf("size16");
  if(i14>=0&&i16>=0)out.splice(i14<i16?i14:i16,1);
  return out.length?out:["perf"];
}
function toggleLaptopPriority(current,value){
  var out=normalizeLaptopPriorities(current),i=out.indexOf(value);
  if(value==="size14"||value==="size16"){
    if(i>=0){out.splice(i,1);if(!out.length)out=["perf"];}
    else{out=out.filter(function(v){return v!=="size14"&&v!=="size16";});out.push(value);}
    return normalizeLaptopPriorities(out);
  }
  return normalizeLaptopPriorities(toggleMultiChoice(out,value,["perf","battery","display","size14","size16"],"perf"));
}
function laptopScoreNormalized(L,use,priority){
  var uses=Array.isArray(use)&&use.length?use:activeUses();
  var priorities=normalizeLaptopPriorities(priority);
  var game=scoreValue(L,"gaming")/10,cpu=scoreValue(L,"general_cpu")/10,battery=scoreValue(L,"battery")/10,
      display=scoreValue(L,"display")/10,port=scoreValue(L,"portability")/10,creator=scoreValue(L,"creator")/10,
      value=scoreValue(L,"value_for_money")/10,total=0,count=0;
  uses.forEach(function(oneUse){
    var base=oneUse==="gaming"?game*.6+cpu*.4:oneUse==="study"?cpu*.40+battery*.35+port*.25:
      oneUse==="2in1"?display*.30+battery*.25+port*.25+cpu*.20:creator*.5+display*.3+cpu*.2;
    priorities.forEach(function(onePriority){
      var sizeFit=onePriority==="size14"?(Number.isFinite(L.dispSize)&&L.dispSize>=13.5&&L.dispSize<14.7?1:0):
        onePriority==="size16"?(Number.isFinite(L.dispSize)&&L.dispSize>=15&&L.dispSize<=16.5?1:0):0;
      var bonus=onePriority==="perf"?cpu*.5+game*.5:onePriority==="battery"?battery*.7+port*.3:
        onePriority==="size14"||onePriority==="size16"?sizeFit:display*.8+creator*.2;
      total+=base*.45+bonus*.3+value*.25;count++;
    });
  });
  return count?total/count:0;
}
function ramGBOf(L){ return Number.isFinite(L&&L.ramGB)?L.ramGB:null; }
/* Screen-size buckets. Ranges are inclusive at both ends and deliberately non-overlapping.
   Anything outside every bucket — the 10.5" and 11.6" records in this catalogue — is only
   reachable through "All", which is correct: a 11.6" netbook does not belong under 13–14". */
function matchScreen(dispSize, targetSize){
  if(!targetSize||targetSize==="all")return true;
  var size=parseFloat(dispSize);
  if(isNaN(size))return false;
  switch(targetSize){
    case "small": return size>=13.0&&size<=14.6;
    case "med":   return size>=15.0&&size<=16.5;
    case "large": return size>=17.0&&size<=18.5;
    case "aio":   return size>=23.5&&size<=25.5;   /* 24–25" AIO panels */
    default:      return true;
  }
}
/* One definition of "has a discrete GPU", used by the filter and anything else that asks. */
function isDedicatedGpu(L){
  if(!L)return false;
  if(Number.isFinite(L.gpuTier)&&L.gpuTier>=1)return true;
  if(Number.isFinite(L.vram)&&L.vram>0)return true;
  return /RTX|GTX|GeForce|Radeon RX|Arc A|discrete/i.test(L.gpu||"");
}
function laptopPassesFilters(L){
  if(!L||["STALE","DISCONTINUED","UNVERIFIED_RECORD"].indexOf(L.catalogueStatus)>=0)return false;
  /* rev 2 — brand filter. Compared case-insensitively because the catalogue carries
     both "DELL" and "Dell" style spellings depending on where a record came from. */
  var brandSel=document.getElementById("fltBrand");
  if(brandSel&&brandSel.value!=="any"&&String(L.brand||"").toLowerCase()!==brandSel.value.toLowerCase())return false;
  /* rev 7 — REAL BUG, found by Sam. The <option> values are short keys ("win"),
     but L.os holds the marketing string ("Windows 11 Home"), and this compared them
     with !==. Every OS choice returned zero laptops -- macOS was broken too, not just
     Windows. Substring match on a lowercased string, so "Windows 11 Home",
     "Windows 10 Home" and "Windows 11 Pro" all answer "win", and "macOS Tahoe",
     "macOS Sequoia" and plain "macOS" all answer "mac". */
  var osSel=document.getElementById("fltOS");
  if(osSel&&osSel.value!=="any"){
    var osStr=String(L.os||"").toLowerCase();
    var want=osSel.value;
    if(want==="win"&&osStr.indexOf("win")<0)return false;
    if(want==="mac"&&osStr.indexOf("mac")<0)return false;
    if(want==="chrome"&&osStr.indexOf("chrome")<0)return false;
  }
  /* Screen size buckets. AIO covers 23.5–25.5″, which is the 24″/25″ all-in-one class
     once panel sizes are rounded for marketing. The upper guard on "large" is what stops
     a 24″ AIO also answering "17″+": that bucket is an open-ended >=16.5 test, so without
     it every AIO would appear under both. Drop the second clause if you want 17″+ to keep
     meaning "17 inches and up" literally. */
  if(!matchScreen(L.dispSize,lsize))return false;
  /* Free-text search across the fields a buyer actually types: model, CPU, GPU, SKU, brand.
     Tokenised so "victus 4050" matches a card that contains both words in any order. */
  if(searchQuery){
    var hay=((L.modelName||"")+" "+(L.cpu||"")+" "+(L.gpu||"")+" "+(L.pn||"")+" "+
             (L.brand||"")+" "+(L.family||"")+" "+(L.listingTitle||"")).toLowerCase();
    var terms=searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
    for(var ti=0;ti<terms.length;ti++){ if(hay.indexOf(terms[ti])<0)return false; }
  }
  var ram=document.getElementById("fltRam");if(ram&&ram.value!=="any"&&ramGBOf(L)<+ram.value)return false;
  /* rev 6 — "Dedicated GPU" used to be a bare regex over the GPU NAME, so anything the
     name did not spell in the expected way fell out of the filter. Three independent
     signals now, any one of which is enough: the normalised tier, a stated VRAM figure
     (integrated parts record none), or the name. */
  if(document.getElementById("fltGpu")&&document.getElementById("fltGpu").checked&&
     !isDedicatedGpu(L))return false;
  var gpuSel=document.getElementById("fltGpuTier");
  if(gpuSel&&gpuSel.value!=="any"){
    /* §23 — filter on the normalized numeric tier recorded per SKU, not a regex over the
       GPU name. 0 integrated · 1 entry dedicated · 2 mainstream · 3 upper-mid · 4 high · 5 enthusiast */
    var need={dedicated:1, mainstream:2, strong:3, highend:4}[gpuSel.value];
    if(need===undefined)need=1;
    var t=Number.isFinite(L.gpuTier)?L.gpuTier:0;
    if(t<need)return false;
  }
  if(document.getElementById("fltOled")&&document.getElementById("fltOled").checked&&!L.oled)return false;
  if(document.getElementById("flt120")&&document.getElementById("flt120").checked&&(!L.refreshHz||L.refreshHz<120))return false;
  if(document.getElementById("fltTouch")&&document.getElementById("fltTouch").checked&&L.touch!==true)return false;
  if(document.getElementById("flt2in1")&&document.getElementById("flt2in1").checked&&L.twoInOne!==true)return false;
  if(document.getElementById("fltUpRam")&&document.getElementById("fltUpRam").checked&&L.ramSoldered!==false&&!(L.ramSlots>0))return false;
  if(document.getElementById("fltUpSsd")&&document.getElementById("fltUpSsd").checked&&!L.ssdUpgradeable)return false;
  if(document.getElementById("fltTB")&&document.getElementById("fltTB").checked&&!L.thunderbolt&&!L.usb4)return false;
  if(!laptopMatchesUse(L,luc))return false;
  return laptopSpecPass(L);
}
/* rev 8 -- "best fit" ranks on capability, so an unbounded list opens with the most
   expensive machine on the page. "Value" is the mirror failure: value_for_money is
   roughly performance-per-rupee, so it opens with a Rs 17,000 Chromebook. Neither is a
   useful first impression of a laptop catalogue. This blends the two in equal measure,
   which is what actually surfaces the LOQ / TUF / Victus class of machine -- capable
   enough to matter, priced where people buy. It is a normal option in the sort menu,
   not a hidden substitution: the dropdown always names the order you are looking at. */
function laptopOverallScore(L,use,priority){
  return 0.5*laptopScoreNormalized(L,use,priority)+0.5*(scoreValue(L,"value_for_money")/10);
}
/* Speed for the money, so equal dates do not fall back to the alphabet. */
function laptopAllRound(L){return (scoreValue(L,"value_for_money")||0)+(scoreValue(L,"general_cpu")||0);}
function sortLaptops(list,sort,use,priority){list.sort(function(a,b){if(VALUE_USES[sort])return laptopUseValue(b,sort)-laptopUseValue(a,sort)||priceOf(a)-priceOf(b);if(sort==="bench_gpu"){var ga=laptopBench(a).gpu,gb=laptopBench(b).gpu;return (gb?gb.score:0)-(ga?ga.score:0)||priceOf(a)-priceOf(b);}if(sort==="recent")return laptopCheckedDate(b).localeCompare(laptopCheckedDate(a))||(b.year||0)-(a.year||0)||laptopAllRound(b)-laptopAllRound(a)||String(a.modelName).localeCompare(String(b.modelName));if(sort==="best_overall")return laptopOverallScore(b,use,priority)-laptopOverallScore(a,use,priority);if(sort==="lowest_price"){var pa=laptopBuyPrice(a),pb=laptopBuyPrice(b);return (pa===null?Infinity:pa)-(pb===null?Infinity:pb);}if(sort==="highest_perf")return scoreValue(b,"gaming")+scoreValue(b,"general_cpu")-scoreValue(a,"gaming")-scoreValue(a,"general_cpu");if(sort==="best_battery")return scoreValue(b,"battery")-scoreValue(a,"battery");if(sort==="best_display")return scoreValue(b,"display")-scoreValue(a,"display");if(sort==="best_value")return scoreValue(b,"value_for_money")-scoreValue(a,"value_for_money");return laptopScoreNormalized(b,use,priority)-laptopScoreNormalized(a,use,priority);});}
/* §4/§47 — THE canonical laptop price. Only a verified, in-stock, exact-SKU, working
   product-page observation may decide budget fit. Indicative and estimated figures are
   informational and must never move a laptop into the in-budget group. */
var PRICE_MEMO=null;
/* One list asks for the same price many times. Inside fn the answer is kept, and forgotten straight after. */
function withPrices(fn){if(PRICE_MEMO)return fn();PRICE_MEMO=new Map();try{return fn();}finally{PRICE_MEMO=null;}}
function laptopBuyPrice(L){
  if(!PRICE_MEMO)return readBuyPrice(L);
  if(!PRICE_MEMO.has(L))PRICE_MEMO.set(L,readBuyPrice(L));return PRICE_MEMO.get(L);
}
function readBuyPrice(L){
  if(laptopRecordIssues(L).length)return null;
  var links=(typeof buyLinksFor==="function")?buyLinksFor(L):[];
  var usable=links.filter(function(x){return x.buyable&&Number.isFinite(x.offer&&x.offer.p);});
  if(!usable.length)return null;
  return usable.reduce(function(a,b){return (b.offer.p<a.offer.p)?b:a;}).offer.p;
}
/* Informational only: the best figure we hold when nothing is verified. */
function laptopIndicativePrice(L){
  /* Informational only. Returns {price, outOfStock} so callers can position an unverified
     laptop relative to the budget without ever treating the figure as a buy price. */
  if(laptopBuyPrice(L)!==null)return null;
  var pool=((L&&L.offers)||[]).filter(function(o){return Number.isFinite(o.p);});
  if(!pool.length)return null;
  var cheapest=pool.reduce(function(a,b){return b.p<a.p?b:a;});
  return {price:cheapest.p, outOfStock:!pool.some(function(o){return o.inStock===true;})};
}
/* §29 — stretch is capped in absolute rupees so a large budget cannot create an absurd
   allowance (10% of ₹5L would be ₹50,000). */
var LAPTOP_STRETCH_CAP=20000;
function laptopStretchAllowance(budget){ return Math.min(budget*0.10, LAPTOP_STRETCH_CAP); }

var LAPTOP_PRICE_BANDS=[
  {key:"25-50",min:25000,max:50000,sliderValue:40000,label:"₹25,000–₹50,000"},
  {key:"50-100",min:50000,max:100000,sliderValue:75000,label:"₹50,000–₹1,00,000"},
  {key:"100-150",min:100000,max:150000,sliderValue:125000,label:"₹1,00,000–₹1,50,000"},
  {key:"150-200",min:150000,max:200000,sliderValue:175000,label:"₹1,50,000–₹2,00,000"},
  {key:"200-300",min:200000,max:300000,sliderValue:250000,label:"₹2,00,000–₹3,00,000"},
  {key:"300-500",min:300000,max:500000,sliderValue:400000,label:"₹3,00,000–₹5,00,000"},
  {key:"500-plus",min:500000,max:Infinity,sliderValue:600000,label:"₹5,00,000+"}
];
function laptopPriceBand(value){
  var v=Math.max(LAPTOP_BUDGET_MIN,Math.min(LAPTOP_BUDGET_MAX,Number(value)||100000));
  return LAPTOP_PRICE_BANDS.filter(function(b){return v>=b.min&&v<b.max;})[0]||LAPTOP_PRICE_BANDS[LAPTOP_PRICE_BANDS.length-1];
}
function laptopPriceBandByKey(key){return LAPTOP_PRICE_BANDS.filter(function(b){return b.key===key;})[0]||LAPTOP_PRICE_BANDS[2];}
/* A dragged budget is a ceiling. Explicit quick ranges retain their labelled lower bound. */
function laptopBudgetWindow(value){
  var v=Math.max(LAPTOP_BUDGET_MIN,Math.min(LAPTOP_BUDGET_MAX,Number(value)||100000));
  return {key:"window",min:0,max:v,maxInclusive:true,label:"Up to "+fmt(v)};
}
function laptopEvidenceMode(){var el=byId("laptopEvidence");return el?el.value:"priced";}
/* A real maker's model number. Records the store gives no number for use a plain description as their id, which is not shown as one. */
function laptopFullName(L){var n=String(L.modelName||"");return n.toLowerCase().indexOf(String(L.brand||"").toLowerCase())===0||/^MacBook/.test(n)?n:L.brand+" "+n;}
function laptopModelNo(L){var store=((L&&L.offers)||[]).filter(function(o){return o.storeModel;})[0];if(store)return store.storeModel;var pn=String((L&&L.pn)||"");return /^MB[NAP]X?\d\d-|\s|^-/.test(pn)?"":pn;}
/* The day the shown (lowest) price was read. */
function laptopPriceDate(L){var x=buyLinksFor(L).filter(function(l){return l.buyable;})[0];return x?x.offer.checkedAt:laptopCheckedDate(L);}
function laptopCheckedDate(L){return ((L&&L.offers)||[]).map(function(o){return o.checkedAt||"";}).concat([L&&L.specCheckedAt||""]).sort().pop()||"";}
function laptopFinderGrouped(budget,LAPTOPS,use,priority,sort){
  /* Strict price bands with multi-select choice logic. */
  var inBudget=[],band=lbudgetAll
    ? {label:"All prices",min:0,max:Infinity}
    : (lbudgetRange || laptopBudgetWindow(budget));
  var uses=Array.isArray(use)?use:activeUses();
  var priorities=normalizeLaptopPriorities(priority);
  var need2in1=(luc==="2in1");
  LAPTOPS.forEach(function(L){
    if(!laptopPassesFilters(L))return;
    if(need2in1&&L.twoInOne!==true)return;
    /* Screen size is filtered once, by the visible chip row, inside laptopPassesFilters().
       The lpri "size14"/"size16" entries used to hard-filter here as well; they now only
       weight the ranking, which is what a "priority" should do. */
    var p=laptopBuyPrice(L),mode=laptopEvidenceMode();
    if(mode==="verified"&&!buyLinksFor(L).some(function(x){return x.buyable&&offerTrust(x.offer)==="TRUSTED";}))return;
    if(p===null){if(mode==="catalogue"&&lbudgetAll)inBudget.push(L);return;}
    if(p>=band.min&&(band.maxInclusive?p<=band.max:p<band.max))inBudget.push(L);
  });
  if(VALUE_USES[sort]&&sort!=="value_games")inBudget=inBudget.filter(function(L){return laptopUseValue(L,sort)!==null;});
  sortLaptops(inBudget,sort,uses,priorities);
  return {inBudget:inBudget,stretch:[],unverifiedWithin:[],unverifiedOther:[],unverified:[],band:band};
}

function getStepUpAnalysis(top,budget,LAPTOPS,unusedA,unusedB,sort,use,priority){var tp=laptopBuyPrice(top);if(tp===null)return null;var candidates=LAPTOPS.filter(function(L){var p=laptopBuyPrice(L);return p!==null&&L.id!==top.id&&p>tp&&p<=tp+18000&&laptopPassesFilters(L);});if(!candidates.length)return null;sortLaptops(candidates,sort,use,priority);var next=candidates[0],diff=laptopBuyPrice(next)-tp,gains=[];if(scoreValue(next,"gaming")>scoreValue(top,"gaming")+.8)gains.push("stronger gaming class");if(scoreValue(next,"display")>scoreValue(top,"display")+.8)gains.push("better display");if(scoreValue(next,"battery")>scoreValue(top,"battery")+.8)gains.push("better battery fit");if(scoreValue(next,"general_cpu")>scoreValue(top,"general_cpu")+.8)gains.push("higher CPU class");if(parseInt(next.ram)>parseInt(top.ram))gains.push("more memory");if(!gains.length)gains.push("a different balance of build and features");var worth=diff<=10000&&gains.length>=2?"YES":diff<=15000?"MAYBE":"NO";return {stepL:next,diffP:diff,gains:gains,worth:worth,worthReason:"Qualitative comparison only."};}

/* §6/§31/§44 — plain-language price status for the interface. The internal confidence
   labels (HIGH/MEDIUM/CONFLICT/STALE) stay in the data layer for audits; buyers see a
   statement of what actually exists. */
function laptopPriceStatus(L){
  var links=(typeof buyLinksFor==="function")?buyLinksFor(L):[];
  var verified=links.filter(function(x){return x.buyable&&Number.isFinite(x.offer&&x.offer.p);});
  var stores=[];
  verified.forEach(function(x){ if(stores.indexOf(x.offer.retailer)<0)stores.push(x.offer.retailer); });
  /* rev 2 — a listing-sourced price must never wear the "PRICE VERIFIED AT" badge. It is a
     real, dated, linked observation, so it is shown as the price and the buyer can click
     straight through to it — but the headline says where it came from and what was not
     checked, which is the whole difference between the two tiers. */
  var operator=((L&&L.offers)||[]).filter(function(o){return o.operatorSupplied===true&&Number.isFinite(o.p)&&!o.suspect;}).sort(function(a,b){return a.p-b.p;});
  if(!verified.length&&operator.length){
    return {kind:"OPERATOR",price:operator[0].p,headline:"OWNER ESTIMATE",detail:"Entered by the site owner; retailer price and availability have not been confirmed",note:""};
  }
  if(verified.length && verified.every(function(x){return x.offer&&x.offer.operatorSupplied===true;})){
    return {kind:"OPERATOR",
      price:verified.map(function(x){return x.offer.p;}).sort(function(a,b){return a-b;})[0],
      headline:"CATALOGUE ENTRY",
      detail:"Entered by the site owner; not yet checked against a live retailer listing",
      note:""};
  }
  if(verified.length && verified.every(function(x){return x.offer&&x.offer.listingSourced===true;})){
    var lp=verified.map(function(x){return x.offer.p;}).sort(function(a,b){return a-b;})[0];
    var lf=(typeof getFreshness==="function")?getFreshness(verified[0].offer.checkedAt):{label:""};
    return {kind:"LISTING", price:lp,
      headline:"ESTIMATED PRICE",
      detail:"Seen in Flipkart's laptop list but not confirmed on the laptop's own page. Check the final price at the store",
      note:lf.label};
  }
  if(verified.length){
    var prices=verified.map(function(x){return x.offer.p;}).sort(function(a,b){return a-b;});
    var median=prices[Math.floor(prices.length/2)];
    var spread=prices.length>1?(prices[prices.length-1]-prices[0])/Math.max(1,median):0;
    var fresh=(typeof getFreshness==="function")?getFreshness(verified[0].offer.checkedAt):{state:"CURRENT",label:""};
    /* The badge follows the same snapshot-relative test as the buy price, so an offer that
       was current when the snapshot was taken keeps "PRICE VERIFIED AT" (with its real age
       in the note) and only one that was already old then reads "may be stale". Judged by
       today's clock, every store-verified laptop in a dated snapshot turned "stale" while
       weaker listing prices beside it did not. */
    var fstate=(typeof trustFreshnessState==="function")?trustFreshnessState(verified[0].offer):fresh.state;
    if(spread>0.25) return {kind:"CONFLICT", price:prices[0],
      headline:"PRICE CONFLICT", detail:stores.length+" stores currently disagree", note:fresh.label};
    if(fstate==="STALE"||fstate==="AGING"||fstate==="UNUSABLE") return {kind:"STALE", price:prices[0],
      headline:"PRICE MAY BE STALE", detail:"Last verified "+fresh.label.replace(/^Updated /,""), note:""};
    return {kind:"VERIFIED", price:prices[0],
      headline:"PRICE VERIFIED AT", detail:stores.length+(stores.length===1?" STORE":" STORES"), note:fresh.label};
  }
  var rechecked=((L&&L.offers)||[]).find(function(o){return o.priceCheckStatus&&!/^VERIFIED_PRICE_/.test(o.priceCheckStatus);});
  if(rechecked){
    /* The page now shows a different configuration: that price never belonged to this laptop, so none is shown. */
    var seen=((L&&L.offers)||[]).filter(function(o){return Number.isFinite(o.p)&&!o.suspect&&o.priceCheckStatus&&!/^VERIFIED_PRICE_|MISMATCH/.test(o.priceCheckStatus);}).sort(function(a,b){return String(b.checkedAt).localeCompare(String(a.checkedAt))||a.p-b.p;})[0];
    return {kind:"RECHECK",price:seen?seen.p:null,headline:seen?"ESTIMATED PRICE":"NO CONFIRMED PRICE",
      detail:seen?"Last seen "+snapshotDateLabel(seen.checkedAt)+". We could not confirm it on the store page now":"The store page no longer shows this configuration",note:""};
  }
  var reference=((L&&L.offers)||[]).filter(function(o){return o.exactSkuMatch===true&&o.linkStatus==="VERIFIED"&&Number.isFinite(o.p)&&o.inStock!==true&&!o.suspect;}).sort(function(a,b){return a.p-b.p;})[0];
  if(reference)return {kind:"REFERENCE",price:reference.p,headline:"REFERENCE PRICE",detail:reference.inStock===false?"Not in stock now, so it is left out of budget results":"We could not confirm stock, so it is left out of budget results",note:""};
  var ind=laptopIndicativePrice(L);
  if(ind&&Number.isFinite(ind.price)) return {kind:"INDICATIVE", price:ind.price,
    headline:"ESTIMATED PRICE", detail:"The store page does not say clearly which exact model this is", note:""};
  return {kind:"NONE", price:null, headline:"No price today",
    detail:"No trustworthy live purchase price on record", note:""};
}

/* =====================================================================
   EXTERNAL LINK SAFETY + BUY-LINK VALIDATION
   A "buy link" is a promise that the exact configuration can be purchased
   at that page. Anything we cannot stand behind is demoted to a reference
   or dropped, never rendered as BUY.
   ===================================================================== */
function normalizeExternalUrl(url){
  if(typeof url!=="string")return null;
  var u=url.trim();
  if(!u)return null;
  if(/^(javascript|data|vbscript|file):/i.test(u))return null;   /* never linkable */
  if(!/^https?:\/\//i.test(u)){
    if(/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(u)) u="https://"+u; /* bare host: assume https */
    else return null;
  }
  u=u.replace(/^http:\/\//i,"https://");
  /* strip tracking and affiliate noise */
  u=u.replace(/([?&])(utm_[^=&]+|tag|ref|ref_|linkCode|affid|aff_id|gclid|fbclid|cmpid)=[^&]*/gi,"$1")
     .replace(/[?&]+$/,"").replace(/\?&/,"?");
  if(/^https:\/\/(www\.)?(google|bing|duckduckgo)\.[a-z.]+\/(url|search)/i.test(u))return null;
  return u;
}

/* Retailer URL shapes we can recognise as a specific product page. */
/* =====================================================================
   OUTBOUND / AFFILIATE LINKS
   One place that decides what an outbound commercial link looks like, so the
   tag, the rel and the fallback can never drift apart between the card CTA,
   the offers list and the modal.

   AFFILIATE_TAGS is empty on purpose. BuildKit is not in an affiliate
   programme yet, and inventing a tracking parameter that no programme will
   honour would just corrupt every outbound URL. Drop your real tag in here
   and every commercial link picks it up on the next load, with no other edit.
   ===================================================================== */
var AFFILIATE_TAGS={
  /* "flipkart.com": {param:"affid", value:"YOURTAG"},
     "amazon.in":    {param:"tag",   value:"yourtag-21"}, */
};
function affiliateHostKey(url){
  var h=hostOf(url); if(!h)return null;
  var keys=Object.keys(AFFILIATE_TAGS);
  for(var i=0;i<keys.length;i++){
    if(h===keys[i]||h.slice(-(keys[i].length+1))==="."+keys[i])return keys[i];
  }
  return null;
}
/* Appends the tag with the right separator and without ever producing a
   doubled slash in the path. Idempotent: calling it twice cannot append the
   parameter twice, which matters because cards re-render on every filter. */
function buildAffiliateUrl(url){
  /* Every caller feeds this straight into an href, so this is the one place that
     has to decide what may become a link. Anything that is not plain http(s) --
     javascript:, data:, vbscript:, a protocol-relative //host, a relative path --
     returns empty, and the callers below drop the link rather than render it. The
     catalogue is trusted today, but tools/price_sync.py writes sourceUrl from a
     remote API response, so this is the boundary that keeps that data inert. */
  if(typeof url!=="string"||!/^https?:\/\/[^\s]/i.test(url.trim()))return "";
  var key=affiliateHostKey(url);
  /* Normalise "…com//path" -> "…com/path" without touching the "https://". */
  var clean=url.replace(/([^:])\/{2,}/g,"$1/");
  if(!key)return clean;
  var tag=AFFILIATE_TAGS[key], sep;
  if(new RegExp("[?&]"+tag.param+"=").test(clean))return clean;   /* already tagged */
  var hash="", hi=clean.indexOf("#");
  if(hi>=0){hash=clean.slice(hi);clean=clean.slice(0,hi);}
  sep=clean.indexOf("?")>=0?"&":"?";
  return clean+sep+encodeURIComponent(tag.param)+"="+encodeURIComponent(tag.value)+hash;
}
/* Google asks that links carrying affiliate or other commercial consideration
   be marked rel="sponsored". Manufacturer spec pages are editorial references,
   not commercial links, so they keep the plain rel and are never tagged. */
var RETAILER_HOSTS=/(^|\.)(flipkart\.com|amazon\.in|croma\.com|reliancedigital\.in|vijaysales\.com|mdcomputers\.in|primeabgb\.com|vedantcomputers\.com|cmplstore\.com|aceinfocom\.com)$/i;
/* A buy link always carries commercial intent regardless of which store it points at, so
   it is marked sponsored by role. Host sniffing got this wrong for the brand stores —
   ASUS/Acer/Lenovo/Apple sell directly, and those links were coming out unmarked. */
var BUY_REL="noopener noreferrer sponsored";
function outboundRel(url){
  var h=hostOf(url);
  return (h&&RETAILER_HOSTS.test(h))?"noopener noreferrer sponsored":"noopener noreferrer";
}
/* Fallback CTA target. When no exact product link is currently buyable — the
   page 404'd, the SKU went out of stock, the offer aged out — sending someone
   to a dead product page is worse than sending them to the retailer's own
   search for the exact model. robots.txt governs crawlers, not a person
   clicking a link, so a search URL is a legitimate destination for a human. */
function retailerSearchUrl(L){
  if(!L)return null;
  var q=[L.brand,(L.pn&&!/^FK-/i.test(L.pn))?L.pn:"",L.family||""]
        .filter(Boolean).join(" ").replace(/\s+/g," ").trim();
  if(!q)return null;
  return buildAffiliateUrl("https://www.flipkart.com/search?q="+encodeURIComponent(q));
}
var BUY_LINK_RULES=[
  {host:/(^|\.)amazon\.in$/, product:/\/(dp|gp\/product)\/[A-Z0-9]{10}(\/|$|\?)/},
  {host:/(^|\.)flipkart\.com$/, product:/\/p\/itm[a-z0-9]+/i},
  {host:/(^|\.)croma\.com$/, product:/\/p\/\d+/},
  {host:/(^|\.)reliancedigital\.in$/, product:/\/product\//},
  {host:/(^|\.)vijaysales\.com$/, product:/\/p\/\d+|\/product\//},
  {host:/(^|\.)apple\.com$/, product:/\/in\/shop\/buy-mac\//},
  {host:/(^|\.)in\.store\.asus\.com$/, product:/\/[a-z0-9-]+\.html(?:$|[?#])/i},
  {host:/(^|\.)primeabgb\.com$/, product:/\/online-price-reviews-india\//},
  {host:/(^|\.)cmplstore\.com$/, product:/\/[A-Za-z0-9-]+\.html(?:$|[?#])/},
  {host:/(^|\.)aceinfocom\.com$/, product:/\/product\/[a-z0-9-]+\/?(?:$|[?#])/i},
  {host:/(^|\.)hp\.com$/, product:/\/in-en\/shop\/products\/laptops\/[a-z0-9-]+(?:$|[?#])/i},
  {host:/(^|\.)store\.acer\.com$/, product:/\/en-in\/(?!laptops(?:\/|$)|predator-laptops(?:\/|$))[a-z0-9.-]+(?:$|[?#])/i},
  {host:/(^|\.)lenovo\.com$/, product:/\/in\/en\/p\/laptops\/.+\/[a-z0-9]+(?:$|[?#])/i},
  {host:/(^|\.)dell\.com$/, product:/\/(?:spd|product)\//i}
];
function hostOf(u){ var m=/^https:\/\/([^\/?#]+)/i.exec(u||""); return m?m[1].toLowerCase().replace(/^www\./,""):null; }

/* Placeholder detection: catalogues seeded by hand often contain invented identifiers.
   Consecutive Amazon ASINs across different products are a strong signal, as are
   Flipkart URLs missing the /p/itm... product id entirely. */
function looksSynthetic(url, allUrls){
  var h=hostOf(url); if(!h)return false;
  if(/amazon\.in$/.test(h)){
    var m=/\/dp\/([A-Z0-9]{10})/.exec(url); if(!m)return true;
    var asin=m[1], stem=asin.slice(0,9);
    var siblings=(allUrls||[]).filter(function(o){
      var mm=/\/dp\/([A-Z0-9]{10})/.exec(o||""); return mm&&mm[1]!==asin&&mm[1].slice(0,9)===stem;
    });
    if(siblings.length)return true;      /* sequential ASINs across different laptops */
  }
  if(/flipkart\.com$/.test(h) && !/\/p\/itm/i.test(url))return true;
  return false;
}

function laptopRecordIssues(L){
  if(!L)return ["Configuration is missing"];
  var issues=[],pn=String(L.pn||"").trim(),cpu=String(L.cpu||"").trim();
  if(!/^[a-z0-9][a-z0-9 .#/_+-]*$/i.test(pn)||!/[0-9]/.test(pn))issues.push("Exact model number needs confirmation");
  if(!/intel|amd|apple|snapdragon|qualcomm|mediatek|\bcore\b|\bryzen\b|celeron|pentium|athlon|exynos|unisoc|rockchip|\bsq[123]\b/i.test(cpu))issues.push("Processor description needs review");
  return issues;
}
function validateLaptopOfferLink(offer, laptop, allUrls){
  var flags=[], url=normalizeExternalUrl(offer&&offer.sourceUrl);
  if(!offer)return {flags:["BROKEN_URL"],url:null,buyable:false};
  if(offer.priceCheckStatus&&!/^VERIFIED_PRICE_/.test(offer.priceCheckStatus))return {flags:["PRICE_RECHECK_REQUIRED"],url:url,buyable:false};
  if(laptop&&laptopRecordIssues(laptop).length)return {flags:["MODEL_NOT_CONFIRMED"],url:url,buyable:false};
  if(!url) flags.push(offer.sourceUrl?"BROKEN_URL":"NO_EXACT_LINK");
  else{
    var h=hostOf(url), rule=BUY_LINK_RULES.filter(function(r){return r.host.test(h);})[0];
    if(!rule) flags.push("GENERIC_PAGE");
    else if(!rule.product.test(url)) flags.push("GENERIC_PAGE");
    if(looksSynthetic(url, allUrls)) flags.push("UNRESOLVED_URL");
  }
  if(offer.exactSkuMatch!==true) flags.push("SKU_MISMATCH");
  else if(laptop&&laptop.pn&&offer.sku&&String(offer.sku).toUpperCase()!==String(laptop.pn).toUpperCase()) flags.push("SKU_MISMATCH");
  else if(!offer.sku) flags.push("SKU_UNCONFIRMED");
  if(offer.inStock!==true) flags.push(offer.inStock===false?"OUT_OF_STOCK":"STOCK_UNCONFIRMED");
  /* §6/§7 — a boolean in old JSON is not evidence. A buy link needs a recorded check. */
  if(offer.linkStatus!=="VERIFIED"||!offer.linkCheckedAt) flags.push("LINK_NOT_VERIFIED");
  if(offer.configurationVerified===false) flags.push("CONFIG_MISMATCH");
  if(!offer.checkedAt||["STALE","UNUSABLE","UNVERIFIED"].indexOf(trustFreshnessState(offer))>=0) flags.push("STALE");
  var offerPrice=Number.isFinite(offer.p)?offer.p:offer.price;
  if(offer.inStock===true && !Number.isFinite(offerPrice)) flags.push("PRICE_MISSING");
  /* Any of these means we cannot promise the page sells THIS exact configuration, so no
   BUY button is shown. SKU_UNCONFIRMED blocks too: an unread SKU is not a matched SKU. */
  var blocking=["BROKEN_URL","GENERIC_PAGE","SKU_MISMATCH","SKU_UNCONFIRMED","CONFIG_MISMATCH",
                "OUT_OF_STOCK","STOCK_UNCONFIRMED","NO_EXACT_LINK","UNRESOLVED_URL","PRICE_MISSING","LINK_NOT_VERIFIED","STALE"];
  /* rev 2 — listing-sourced offers are judged against what a listing page can actually
     prove: a real product URL, a stated price, a stated configuration, and a date. The
     SKU and link-check conditions are dropped because they were never claimed here, and
     LISTING_PRICE is added so the card says so out loud. The URL, price, stock and
     freshness conditions all still apply -- this is a narrower gate, not an open one. */
  /* An operator entry has no product-page URL by design — inventing one would put a dead
     link on the card. It points at a retailer SEARCH for the exact SKU instead, so
     GENERIC_PAGE is expected here rather than a fault. */
  if(offer.operatorSupplied===true){
    flags=flags.filter(function(f){
      return ["SKU_MISMATCH","SKU_UNCONFIRMED","LINK_NOT_VERIFIED","CONFIG_MISMATCH","GENERIC_PAGE"].indexOf(f)<0;
    });
    flags.push("OPERATOR_PRICE");
    blocking=["BROKEN_URL","OUT_OF_STOCK","STOCK_UNCONFIRMED","NO_EXACT_LINK","PRICE_MISSING","STALE"];
  }
  else if(offer.listingSourced===true){
    flags=flags.filter(function(f){
      return ["SKU_MISMATCH","SKU_UNCONFIRMED","LINK_NOT_VERIFIED","CONFIG_MISMATCH"].indexOf(f)<0;
    });
    flags.push("LISTING_PRICE");
    blocking=["BROKEN_URL","GENERIC_PAGE","OUT_OF_STOCK","STOCK_UNCONFIRMED","NO_EXACT_LINK",
              "UNRESOLVED_URL","PRICE_MISSING","STALE"];
  }
  // A product-page offer must pass the same trust gate as its displayed price.
  if(offer.listingSourced!==true&&offer.operatorSupplied!==true&&offerTrust(offer)!=="TRUSTED")return {flags:flags.concat(["PRICE_NOT_TRUSTED"]),url:url,buyable:false};
  // An owner-entered figure is a reference, never a confirmed purchase offer.
  if(offer.operatorSupplied===true)return {flags:flags,url:url,buyable:false};
  var buyable=url!==null && !flags.some(function(f){return blocking.indexOf(f)>=0;});
  return {flags:flags,url:url,buyable:buyable};
}

/* Verified buy links for a laptop, cheapest first. Non-buyable observations survive as
   reference/history but never appear as a BUY action. */
var GLOBAL_URL_REGISTRY=[];
function registerLaptopUrls(list){
  GLOBAL_URL_REGISTRY=[];
  (list||[]).forEach(function(L){((L.offers)||[]).forEach(function(o){ if(o.sourceUrl)GLOBAL_URL_REGISTRY.push(o.sourceUrl); });});
  return GLOBAL_URL_REGISTRY.length;
}
/* §4/§47 — THE canonical laptop price. Budget grouping, sorting, stretch classification,
   best value, alternatives and step-ups must all use this and nothing else. It returns a
   price only when a verified, in-stock, exact-SKU buy link backs it. */
/* duplicate laptopBuyPrice() removed — one authoritative implementation only. */

/* Informational only: the best figure we hold when no verified buy price exists. Never
   allowed to decide whether a laptop fits a budget. */
/* duplicate laptopIndicativePrice() removed — one authoritative implementation only. */

/* §6/§31/§44 — plain-language verification status for the card. No raw MEDIUM/HIGH. */
/* duplicate laptopPriceStatus() removed — one authoritative implementation only. */

function buyLinksFor(laptop){
  /* Compare against every URL in the catalogue, not just this laptop's: placeholder
     identifiers reveal themselves as near-identical values across different products. */
  var all=GLOBAL_URL_REGISTRY.length?GLOBAL_URL_REGISTRY:((laptop&&laptop.offers)||[]).map(function(o){return o.sourceUrl;});
  return ((laptop&&laptop.offers)||[]).map(function(o){
    var v=validateLaptopOfferLink(o,laptop,all);
    return {offer:o,url:v.url,flags:v.flags,buyable:v.buyable};
  }).sort(function(a,b){
    if(a.buyable!==b.buyable)return a.buyable?-1:1;
    return (a.offer.p||Infinity)-(b.offer.p||Infinity);
  });
}


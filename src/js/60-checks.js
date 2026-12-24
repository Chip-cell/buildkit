function makerOf(name){
  var n=String(name||"").toLowerCase();
  var makers=[["asrock","ASRock"],["msi","MSI"],["gigabyte","Gigabyte"],["aorus","Gigabyte"],["asus","ASUS"],["corsair","Corsair"],
    ["deepcool","DeepCool"],["thermalright","Thermalright"],["lian li","Lian Li"],["cooler master","Cooler Master"],["montech","Montech"],
    ["ant esports","Ant Esports"],["crucial","Crucial"],["western digital","Western Digital"],["wd ","Western Digital"],["samsung","Samsung"],
    ["kingston","Kingston"],["apple","Apple"],["lenovo","Lenovo"],["acer","Acer"],["hp ","HP"],["ryzen","AMD"],["radeon","AMD"],
    ["intel","Intel"],["core ","Intel"],["geforce","NVIDIA"],["nvidia","NVIDIA"]];
  for(var i=0;i<makers.length;i++){ if(new RegExp(makers[i][0]).test(n)) return makers[i][1]; }
  return null;
}
function validateBuildKitData(CAT,LAPTOPS,PRICES){
  var errors=[],warnings=[],sourcingBacklog=[],seen=new Set(),validSockets=["AM4","AM5","LGA1700","LGA1851"],validDdr=["DDR4","DDR5"],validStatus=["CURRENT","VALUE","LEGACY"];
  /* A missing manufacturer page on a real SKU is a known gap, not a data fault. It is
     tracked here so it stays visible and actionable without burying genuine warnings. */
  function backlog(id, maker, kind, pn){
    sourcingBacklog.push({ id:id, maker:maker||"unknown manufacturer", kind:kind, pn:pn||null,
      need:(maker?maker+"'s":"the manufacturer's")+" product page for this exact "+(kind==="laptop"?"configuration":"model") });
  }
  function error(message){errors.push(message);}function warn(message){warnings.push(message);}
  function positiveOrNull(value,label,id){if(value!==null&&value!==undefined&&(!Number.isFinite(value)||value<0))error(id+": invalid "+label);}
  Object.keys(CAT||{}).forEach(function(category){
    if(!Array.isArray(CAT[category])){error(category+": category is not an array");return;}
    CAT[category].forEach(function(item){
      if(!item.id||!item.n)error(category+": missing id or name");
      if(seen.has(item.id))error("duplicate component ID: "+item.id);seen.add(item.id);
      if(validStatus.indexOf(item.generationStatus||item.status)<0)error(item.id+": invalid generationStatus");
      if(!Array.isArray(item.recommendedUses)||!item.recommendedUses.length)warn(item.id+": recommendedUses is empty");
      if(category==="cpu"&&validSockets.indexOf(item.socket)<0)error(item.id+": invalid CPU socket");
      if(category==="mobo"){if(validSockets.indexOf(item.socket)<0)error(item.id+": invalid motherboard socket");if(validDdr.indexOf(item.ddr)<0)error(item.id+": invalid motherboard RAM generation");positiveOrNull(item.maxRamGB,"maximum RAM",item.id);positiveOrNull(item.m2,"M.2 count",item.id);}
      if(category==="gpu"){
        /* Integrated graphics have no dedicated VRAM, so 0 is a correct value rather than an
           impossible one. Only a negative, non-numeric or absurd figure is a real fault. */
        var integrated=/integrated|included with|iris|vega|radeon graphics \(/i.test(item.n||"");
        if(!Number.isFinite(item.vram)||item.vram<0||item.vram>64||(!integrated&&item.vram===0))
          error(item.id+": impossible GPU VRAM");positiveOrNull(item.tdp,"GPU power",item.id);positiveOrNull(item.lengthMm,"GPU length",item.id);positiveOrNull(item.thicknessSlots,"GPU thickness",item.id);if(!item.exactPhysicalData&&(item.lengthMm!==null||item.thicknessSlots!==null))warn(item.id+": physical values exist without exactPhysicalData");}
      if(category==="ram"){if(validDdr.indexOf(item.ddr)<0)error(item.id+": unknown RAM generation");if(!Number.isFinite(item.gb)||item.gb<=0)error(item.id+": invalid RAM capacity");positiveOrNull(item.heightMm,"RAM height",item.id);}
      if(category==="ssd"&&(!Number.isFinite(item.tb)||item.tb<=0))error(item.id+": invalid SSD capacity");
      if(category==="psu"){if(!Number.isFinite(item.w)||item.w<300||item.w>3500)error(item.id+": invalid PSU wattage");positiveOrNull(item.lengthMm,"PSU length",item.id);}
      if(category==="kase"){positiveOrNull(item.gpuClearanceMm,"case GPU clearance",item.id);positiveOrNull(item.maxCoolerHeightMm,"case cooler height",item.id);positiveOrNull(item.maxPsuLengthMm,"case PSU length",item.id);}
      if(category==="cool"){positiveOrNull(item.heightMm,"cooler height",item.id);positiveOrNull(item.radiatorSize,"radiator size",item.id);if(item.suitabilityTier===undefined)error(item.id+": missing qualitative cooling suitability");}
      if(item.exact===false){
        /* Class entries are not purchasable SKUs, so a first-party spec page cannot exist.
           They must instead declare the basis of their representative figures. */
        if(!item.estimateBasis&&!item.priceBasis)
          warn(item.id+": representative class entry without a recorded basis");
      } else if(!item.specSource){
        backlog(item.id, makerOf(item.n), "component");
      }
    });
  });
  (LAPTOPS||[]).forEach(function(laptop){if(seen.has(laptop.id))error("duplicate product ID: "+laptop.id);seen.add(laptop.id);if(laptop.exact&&(!laptop.modelName||!laptop.pn))error(laptop.id+": exact laptop lacks model or SKU");if(!laptop.cpu||!laptop.gpu)error(laptop.id+": missing CPU or GPU");positiveOrNull(laptop.weight,"laptop weight",laptop.id);positiveOrNull(laptop.batteryWh,"battery capacity",laptop.id);if(!laptop.specSource)backlog(laptop.id, laptop.brand||makerOf(laptop.modelName||""), "laptop", laptop.pn);});
  function validatePriceBucket(bucket,label){Object.keys(bucket||{}).forEach(function(id){(bucket[id].offers||[]).forEach(function(o,i){if(!Number.isFinite(o.price)||o.price<0)error(label+" "+id+" offer "+i+": negative or invalid price");if(!o.checkedAt||!/^\d{4}-\d{2}-\d{2}$/.test(o.checkedAt))error(label+" "+id+" offer "+i+": price observation without valid date");if(!o.retailer)error(label+" "+id+" offer "+i+": retailer missing");if(o.exactSkuMatch&&!o.sku&&label!=="laptop")
        warn(label+" "+id+" offer "+i+": exact-SKU claim without a SKU field");});});}
  validatePriceBucket(PRICES&&PRICES.components,"component");validatePriceBucket(PRICES&&PRICES.laptops,"laptop");
  /* §38 — link and SKU integrity checks. These catch the failure modes that let a
     non-buyable page masquerade as a verified purchase route. */
  (function auditLaptopOffers(){
    var pnSeen={}, urlSeen={};
    (LAPTOPS||[]).forEach(function(L){
      if(L.pn){ if(pnSeen[L.pn]) errors.push(L.id+": duplicate laptop PN "+L.pn+" (also "+pnSeen[L.pn]+")"); else pnSeen[L.pn]=L.id; }
      var offs=((PRICES&&PRICES.laptops&&PRICES.laptops[L.id])||{}).offers||[];
      offs.forEach(function(o){
        if(o.exactSkuMatch===true&&!o.sku&&!o.storeModel) errors.push(L.id+": offer from "+o.retailer+" claims exactSkuMatch with no SKU");
        if(o.sku&&L.pn&&String(o.sku).toUpperCase()!==String(L.pn).toUpperCase())
          errors.push(L.id+": offer SKU "+o.sku+" does not match laptop PN "+L.pn);
        if(Number.isFinite(o.price)&&!o.sourceUrl) warnings.push(L.id+": price recorded with no source URL");
        if(o.inStock===true&&o.exactSkuMatch!==true&&o.listingSourced!==true) warnings.push(L.id+": in-stock offer without a confirmed exact SKU");
        if(o.inStock===true&&!o.linkCheckedAt&&o.listingSourced!==true) warnings.push(L.id+": in-stock offer never had its link checked");
        if(o.linkStatus==="VERIFIED"&&(!o.httpStatus||o.httpStatus>=400))
          errors.push(L.id+": offer marked VERIFIED but HTTP status is "+(o.httpStatus||"unknown"));
        if(o.sourceUrl){
          if(urlSeen[o.sourceUrl]&&urlSeen[o.sourceUrl]!==L.id)
            errors.push(L.id+": store URL reused from "+urlSeen[o.sourceUrl]);
          else urlSeen[o.sourceUrl]=L.id;
        }
      });
      /* Impossible physical values and missing GPU data. */
      if(Number.isFinite(L.weight)&&(L.weight<0.5||L.weight>5)) errors.push(L.id+": implausible weight "+L.weight+"kg");
      if(Number.isFinite(L.batteryWh)&&(L.batteryWh<20||L.batteryWh>120)) errors.push(L.id+": implausible battery "+L.batteryWh+"Wh");
      if(Number.isFinite(L.brightness)&&(L.brightness<150||L.brightness>2000)) warnings.push(L.id+": unusual brightness "+L.brightness+" nits");
      var dedicated=L.gpu&&/RTX|GTX|Radeon RX/i.test(L.gpu);
      if(dedicated&&!Number.isFinite(L.vram)) warnings.push(L.id+": dedicated GPU without recorded VRAM");
      if(dedicated&&L.tgp===undefined) warnings.push(L.id+": dedicated GPU with no TGP field (use null when undisclosed)");
    });
  })();
  return {errors:errors,warnings:warnings,sourcingBacklog:sourcingBacklog,counts:{cpu:CAT.cpu.length,motherboard:CAT.mobo.length,gpu:CAT.gpu.length,ram:CAT.ram.length,ssd:CAT.ssd.length,cooler:CAT.cool.length,case:CAT.kase.length,psu:CAT.psu.length,laptop:LAPTOPS.length}};
}


/* Guard for snapshots arriving from the collector at runtime: a malformed or empty file
   must never wipe out working prices. */
function validatePriceSnapshot(snap){
  if(!snap||typeof snap!=="object")return {ok:false,reason:"not an object"};
  if(!snap.components||typeof snap.components!=="object")return {ok:false,reason:"missing components map"};
  var ids=Object.keys(snap.components);
  if(ids.length<10)return {ok:false,reason:"suspiciously small snapshot ("+ids.length+" records)"};
  var bad=0;
  ids.forEach(function(id){
    var offs=(snap.components[id]||{}).offers||[];
    offs.forEach(function(o){
      if(o.price===null||o.price===undefined)return;
      if(typeof o.price!=="number"||!isFinite(o.price)){bad++;return;}
      /* §97 (release) -- ₹0 is invalid as a RETAILER price (§12: never show ₹0 as a real
         price), but it is the correct, literal price of a genuinely bundled item: the stock
         cooler that ships inside a boxed CPU costs nothing because it is not sold separately.
         Rejecting that made validatePriceSnapshot() return ok:false for the real catalogue,
         which would have made EVERY live refresh fail validation once a feed existed. Narrow
         the exemption to offers that are explicitly bundled -- everything else keeps the
         strict "must be > 0" rule. */
      if(o.price===0){
        var bundled=o.retailer==="Bundled"||o.includedWithBoxedCpu===true||o.includedWithCpu===true;
        if(!bundled)bad++;
        return;
      }
      if(o.price<0)bad++;
    });
  });
  if(bad)return {ok:false,reason:bad+" offer(s) have invalid prices"};
  return {ok:true};
}


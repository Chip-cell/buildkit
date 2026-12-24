/* ---------- Homepage ----------
   The first screen is a working builder: move the budget and the PC, the parts and the split of the money change with it. */
var RIG_PARTS=[["gpu","Graphics card"],["cpu","Processor"],["mobo","Motherboard"],["ram","Memory"],["ssd","Storage"],["psu","Power supply"],["cool","Cooler"],["kase","Case"]];
function partSizeNote(k,it,s){
  if(k==="gpu")return it.includedWithCpu?"Inside the processor":Number.isFinite(it.lengthMm)?it.lengthMm+"mm long. The case fits up to "+s.kase.gpuClearanceMm+"mm.":"Length not published for this listing. The case fits up to "+s.kase.gpuClearanceMm+"mm.";
  if(k==="cool")return Number.isFinite(it.coolH)?it.coolH+"mm tall. The case fits up to "+s.kase.maxCoolerHeightMm+"mm.":it.aioRad?"Liquid cooler with a "+it.aioRad+"mm radiator.":"Height not published.";
  if(k==="mobo")return it.ff+", "+it.socket+", "+it.ddr+".";
  if(k==="ram")return it.gb+"GB "+it.ddr+(ramSticksCount(it)?", "+ramSticksCount(it)+(ramSticksCount(it)===1?" stick":" sticks"):"")+".";
  if(k==="psu")return it.w+"W.";if(k==="cpu")return it.cores+" cores, "+it.threads+" threads.";if(k==="ssd")return driveSize(it)+", PCIe "+it.gen+".0.";
  return it.ff+" case, "+it.fans+" fans included.";
}
/* A side view with the board, card, drive and power supply at one scale (1 unit = 1mm). A dashed outline means the maker gives no size. */
function rigDrawing(s){
  var ff=/ITX/.test(s.mobo.ff)?[170,170]:/mATX|Micro/i.test(s.mobo.ff)?[244,244]:[244,305],clr=s.kase.gpuClearanceMm||330,W=clr+58,H=Math.max(ff[1],244)+178,x0=(460-W)/2,y0=(500-H)/2,bx=x0+20,by=y0+34,p=[],own=s.gpu.includedWithCpu,known=Number.isFinite(s.gpu.lengthMm),len=own?0:known?s.gpu.lengthMm:Math.min(clr-20,s.gpu.tdp>=280?320:s.gpu.tdp>=180?270:230),slots=(s.gpu.thicknessSlots||s.gpu.slots||2.2)*20,n=ramSticksCount(s.ram)||2,cx=bx+92,cy=by+78;
  var part=function(k,body){p.push("<g class='rig-"+k+"' data-rig='"+k+"'>"+body+"</g>");},box=function(x,y,w,h,r,c){return "<rect x='"+x.toFixed(1)+"' y='"+y.toFixed(1)+"' width='"+w.toFixed(1)+"' height='"+h.toFixed(1)+"' rx='"+(r||0)+"'"+(c?" class='"+c+"'":"")+"/>";},fan=function(x,y,r){var b="";for(var i=0;i<7;i++){var a=i*Math.PI*2/7;b+="M"+x.toFixed(1)+" "+y.toFixed(1)+"q"+(Math.cos(a+0.5)*r*0.55).toFixed(1)+" "+(Math.sin(a+0.5)*r*0.55).toFixed(1)+" "+(Math.cos(a)*r*0.86).toFixed(1)+" "+(Math.sin(a)*r*0.86).toFixed(1);}return "<circle cx='"+x.toFixed(1)+"' cy='"+y.toFixed(1)+"' r='"+r+"' class='rig-fan'/><path d='"+b+"' class='rig-blade'/><circle cx='"+x.toFixed(1)+"' cy='"+y.toFixed(1)+"' r='"+(r*0.24).toFixed(1)+"' class='rig-hub'/>";};
  var fans="",count=Math.min(3,s.kase.fans||0);for(var f=0;f<count;f++)fans+=box(x0+W-34,y0+24+f*126,25,120,4,"rig-fanbox");
  part("kase",box(x0,y0,W,H,16,"rig-shell")+box(x0+9,y0+9,W-18,H-18,9,"rig-inner")+fans+"<path class='rig-shroud' d='M"+(x0+9).toFixed(1)+" "+(y0+H-104)+"H"+(x0+W-9).toFixed(1)+"'/>");
  part("mobo",box(bx,by,ff[0],ff[1],5,"rig-board")+box(bx+3,by+14,26,96,4,"rig-io")+box(bx+40,by+12,104,18,4,"rig-vrm")+box(bx+46,by+ff[1]-34,54,22,3,"rig-vrm"));
  part("cpu",box(cx-20,cy-20,40,40,3,"rig-die"));
  part("cool",s.cool.aioRad?box(x0+34,y0+13,Math.min(W-80,s.cool.aioRad+34),24,4,"rig-rad")+"<path class='rig-tube' d='M"+(cx+20)+" "+(cy-8)+"C"+(cx+90)+" "+(cy-30)+" "+(cx+70)+" "+(y0+58)+" "+(cx+66)+" "+(y0+38)+"M"+(cx+20)+" "+(cy+8)+"C"+(cx+112)+" "+(cy-14)+" "+(cx+94)+" "+(y0+60)+" "+(cx+90)+" "+(y0+38)+"'/><circle cx='"+cx+"' cy='"+cy+"' r='31' class='rig-pump'/><circle cx='"+cx+"' cy='"+cy+"' r='21' class='rig-ring'/>":fan(cx,cy,s.cool.cls>0||s.cool.coolH>100?52:42));
  var ram="";for(var r=0;r<n;r++)ram+=box(bx+166+r*13,by+18,8,Math.min(133,ff[1]-60),2,"rig-stick");part("ram",ram);
  part("ssd",box(bx+58,by+158,80,22,2,"rig-m2"));
  if(!own){var gy=Math.min(by+ff[1]-slots-6,by+188);part("gpu",box(x0+13,gy,len,slots,6,known?"rig-card":"rig-card rig-guess")+box(x0+13,gy,5,slots+10,1,"rig-bracket")+(len>200?fan(x0+13+len*0.27,gy+slots/2,Math.min(slots/2-4,24))+fan(x0+13+len*0.62,gy+slots/2,Math.min(slots/2-4,24)):fan(x0+13+len*0.45,gy+slots/2,Math.min(slots/2-4,24)))+"<path class='rig-rule' d='M"+(x0+13)+" "+(gy+slots+22).toFixed(1)+"H"+(x0+13+clr-6).toFixed(1)+"m0-5v10M"+(x0+13)+" "+(gy+slots+17).toFixed(1)+"v10'/><text class='rig-note' x='"+(x0+13+clr-10)+"' y='"+(gy+slots+38).toFixed(1)+"' text-anchor='end'>"+(known?len+"mm card, ":"card length not published, ")+clr+"mm of room</text>");}
  part("psu",box(x0+16,y0+H-96,s.psu.lengthMm||150,80,4,"rig-unit"+(s.psu.lengthMm?"":" rig-guess"))+"<text class='rig-watt' x='"+(x0+16+(s.psu.lengthMm||150)/2)+"' y='"+(y0+H-50)+"' text-anchor='middle'>"+s.psu.w+"W</text>");
  return "<svg class='rig' viewBox='0 0 460 500' role='img' aria-label='Side view of this PC, drawn to scale: "+esc(s.kase.n)+" with "+esc(own?"no separate graphics card":s.gpu.n)+"'>"+p.join("")+"</svg>";
}
function homeParts(s){var o={};SLOTS.forEach(function(x){o[x[0]]=CAT[x[0]][s[x[0]]];});return o;}
function renderHomeLive(){
  byId("homeBudget").value=homeBudget;byId("homeBudgetOut").textContent=fmt(homeBudget);byId("homeBudget").setAttribute("aria-valuetext",fmt(homeBudget));
  document.querySelectorAll("[data-home-uc]").forEach(function(b){b.setAttribute("aria-pressed",(b.dataset.homeUc===homeUc).toString());});document.querySelectorAll("[data-home-res]").forEach(function(b){b.setAttribute("aria-pressed",(+b.dataset.homeRes===homeRes).toString());});
  var s=optimizeDesktop(homeBudget,homeUc,homeRes,{},{},{},CAT,0,false),out=byId("homeBuildPreview"),art=byId("rigArt"),split=byId("rigSplit");
  if(!s){
    art.innerHTML="<p class='rig-empty'>No complete PC at this budget</p>";split.innerHTML="";
    out.innerHTML="<p class='home-preview-title'>No complete build at "+fmt(homeBudget)+"</p><p class='home-preview-why'>The parts with a confirmed price today don't add up to a full PC for this choice. Try a higher budget or another use.</p>";return;
  }
  var it=homeParts(s),total=buildCost(s,{},CAT,0),rest=homeBudget-total,cost={};RIG_PARTS.forEach(function(p){cost[p[0]]=priceOfSlot(p[0],s[p[0]],{},CAT,s)||0;});
  var o=gameOutlook(it.cpu,it.gpu,it.ram,homeRes),n=compatCount(compatChecks(s,CAT,false)),resName=homeRes===2160?"4K":homeRes+"p";
  art.innerHTML=rigDrawing(it);
  split.innerHTML=RIG_PARTS.filter(function(p){return cost[p[0]]>0;}).map(function(p){var share=cost[p[0]]/total*100;return "<button type='button' class='split-"+p[0]+"' data-rig='"+p[0]+"' style='flex-grow:"+share.toFixed(2)+"' ><span"+(share>=13?"":" class='sr-only'")+">"+p[1].replace("Graphics card","Graphics").replace("Power supply","Power")+"</span><b"+(share>=8?"":" class='sr-only'")+">"+Math.round(share)+"%</b></button>";}).join("");
  out.innerHTML="<div class='rig-total'><div><span class='home-preview-title'>Whole PC</span><b class='rig-price'>"+money(total)+"</b></div><p"+(rest<0?" class='rig-over'":"")+">"+(rest<0?"No complete PC fits "+fmt(homeBudget)+" at today's prices. This is the least expensive one that works, "+fmt(-rest)+" more":rest>=500?fmt(rest)+" left over":"Uses the whole budget")+". "+(n.fail?"Parts clash.":n.verify?n.verify+(n.verify===1?" detail":" details")+" to check before you buy.":"Every part is confirmed to fit.")+"</p></div>"+
    "<ul class='rig-list'>"+RIG_PARTS.map(function(p){var k=p[0],c=it[k];return "<li><button type='button' class='home-preview-cell' data-rig='"+k+"'><i class='split-"+k+"' aria-hidden='true'></i><span class='k'>"+p[1]+"</span><span class='v'>"+esc(c.n)+"</span><span class='p'>"+(cost[k]?fmt(cost[k]):"Included")+"</span><small>"+esc(partSizeNote(k,c,it))+"</small></button></li>";}).join("")+"</ul>"+
    "<p class='home-preview-why'>"+evTag("calc")+" "+esc(it.gpu.includedWithCpu?"The graphics are built into the processor. Good for everyday work and light games. Add a graphics card later for new AAA games.":homeUc==="esports"?s.__why.parts.cpu||"":"New games at "+resName+": "+o[1])+"</p>";
  if(window.bkHomeBuild)window.bkHomeBuild();mount3D(it);
  persist();
}
function rigFocus(k){byId("tab-home").querySelectorAll("[data-rig]").forEach(function(e){e.classList.toggle("on",e.dataset.rig===k);});byId("rigArt").classList.toggle("has-on",Boolean(k));if(BK3D)try{BK3D.select(k?{kase:"case",mobo:"motherboard",cool:"cooler"}[k]||k:null);}catch(ignore){}}
/* ---------- The slot for the 3D PC ----------
   The Blender work arrives as its own 3d/ folder with a manifest. Until then the drawing above is the picture, and it stays
   if anything fails. Nothing 3D is fetched before the visitor asks for it. See docs/3d-slot.md. */
var BK3D=null,bk3dWait=null;
function rigFor3D(it){return {gpu:it.gpu.includedWithCpu?"none":(it.gpu.lengthMm||(it.gpu.tdp>=280?320:250))>=300?"large":(it.gpu.lengthMm||(it.gpu.tdp<160?220:260))<235?"small":"medium",cooler:it.cool.aioRad?"liquid":it.cool.cls>0||it.cool.coolH>100?"tower":"stock",case:/ITX/.test(it.kase.ff)?"itx":/mATX/i.test(it.kase.ff)?"matx":"atx",ram:ramSticksCount(it.ram)||2};}
function mount3D(it){
  var cfg=window.__BK_3D__,btn=byId("rig3dBtn");if(!cfg||!btn)return;
  var small=navigator.deviceMemory&&navigator.deviceMemory<=2,saver=navigator.connection&&navigator.connection.saveData;btn.hidden=Boolean(small||saver||loadingPrefersReducedMotion()||!window.WebGLRenderingContext);
  if(BK3D){BK3D.setBuild(rigFor3D(it));return;}
  if(btn.dataset.on)return;btn.dataset.on="1";
  btn.addEventListener("click",function(){
    if(bk3dWait)return;btn.textContent="Loading 3D";
    bk3dWait=new Promise(function(ok,no){var s=document.createElement("script");s.src=cfg.script;s.onload=ok;s.onerror=no;document.head.appendChild(s);}).then(function(){
      var host=byId("rig3d");host.hidden=false;BK3D=window.BuildKit3D.mount(host,{theme:"dark",poster:cfg.poster||null,onSelect:function(p){rigFocus({case:"kase",motherboard:"mobo",cooler:"cool"}[p]||p);}});
      BK3D.setBuild(rigFor3D(homeParts(optimizeDesktop(homeBudget,homeUc,homeRes,{},{},{},CAT,0,false))));byId("rigArt").hidden=true;btn.hidden=true;
    }).catch(function(){bk3dWait=null;byId("rig3d").hidden=true;byId("rigArt").hidden=false;btn.textContent="3D didn't load. Try again";});
  });
}
/* ---------- The rest of the homepage ----------
   Sections below the first screen are drawn when the visitor gets near them. */
var nearWaits={};
function whenNear(el,fn){
  if(!window.IntersectionObserver){fn();return;}
  if(nearWaits[el.id])nearWaits[el.id].disconnect();
  var io=nearWaits[el.id]=new IntersectionObserver(function(l){if(l.some(function(x){return x.isIntersecting;})){io.disconnect();nearWaits[el.id]=null;fn();}},{rootMargin:"500px"});io.observe(el);
}
function renderHomeCounts(){
  var el=byId("cataloguePulse");if(!el)return;var parts=Object.keys(CAT).reduce(function(n,k){return n+CAT[k].length;},0);
  el.innerHTML=[[BK_COUNTS.laptops||LAPTOPS.length,"laptops"],[parts,"PC parts"],[Object.keys(benchData().card||{}).length+BK_COUNTS.chips,"chips tested"],[BK_COUNTS.stores||0,"stores read"]].filter(function(x){return x[0];}).map(function(x){return "<span><b>"+x[0].toLocaleString("en-IN")+"</b> "+x[1]+"</span>";}).join("");
}
function miniBars(){
  var rows=benchRows("dgpu","game"),pick=["Radeon RX 9070 XT 16GB","RTX 5070 12GB","Radeon RX 9060 XT 16GB","RTX 5060 8GB"].map(function(n){return rows.byName[n];}).filter(Boolean).sort(function(a,b){return b.score-a.score;}),max=pick[0].score;
  byId("homeBars").innerHTML=pick.map(function(r){return "<div class='bm-vs-row'><span class='bm-name'>"+esc(r.name.replace(/ \d+GB$/,"").replace("Radeon ",""))+"</span>"+benchBar(r,max)+"<span class='bm-score'>"+benchScore(r.score)+"</span></div>";}).join("")+"<p class='lane-note'>"+evTag("calc")+" Gaming index. RTX 5060 is 100.</p>";
}
/* Starting points picked by one plain rule each, from laptops with a confirmed price. */
function homeLaptopPicks(){return withPrices(function(){
  var on=LAPTOPS.filter(function(L){return laptopBuyPrice(L)!==null&&L.exact===true&&!laptopValueWarning(L)&&L.generationStatus!=="LEGACY";}),out=[],add=function(t,l){l=l.filter(function(L){return !out.some(function(x){return x.L.id===L.id||x.L.brand===L.brand&&out.length>1;});});if(l[0])out.push({t:t,L:l[0]});},cheap=function(a,b){return laptopBuyPrice(a)-laptopBuyPrice(b);};
  add("Most tested game speed for the money",on.filter(function(L){return laptopUseValue(L,"value_games")!==null&&(L.ramGB||0)>=16;}).sort(function(a,b){return laptopUseValue(b,"value_games")-laptopUseValue(a,"value_games");}));
  add("Cheapest that meets our study list",on.filter(function(L){return laptopUseValue(L,"value_study")!==null;}).sort(cheap));
  add("Lightest under \u20B91,00,000",on.filter(function(L){return Number.isFinite(L.weight)&&laptopBuyPrice(L)<100000&&(L.ramGB||0)>=16;}).sort(function(a,b){return a.weight-b.weight||cheap(a,b);}));
  return out;
});}
function renderHomeFeatured(){
  var shelf=byId("homeLaptopShelf");if(!shelf)return;
  if(!READY.laptops){shelf.innerHTML="<div class='load-card' aria-hidden='true'></div>".repeat(3);return;}
  shelf.innerHTML=homeLaptopPicks().map(function(x){var L=x.L,s=priceState(L),n=nameParts(L);
    return "<article class='pick'><h3>"+x.t+"</h3><button type='button' class='pick-open' data-open-laptop='"+esc(L.id)+"'><span class='lc-pic'>"+laptopPicture(L)+"</span><span class='pick-name'>"+esc(n[0])+"</span><span class='pick-config'>"+esc(n[1])+"</span></button><p class='lcard-price'><span class='amt'>"+estMoney(s.price,s.est)+"</span>"+stateChip(s)+"</p></article>";}).join("");
}
/* ---------- Prices ---------- */
var PRICE_VIEW={kind:"all",sort:"down",shown:12};
function priceMoves(sort,limit){
  if(!HISTORY)return [];var out=[],found=[],part=function(id){var x=IDX.componentsById[id];return x&&{type:"part",name:x.item.n,slot:x.cat,live:x.item.priceBasis==="VERIFIED",now:x.item.price};},lap=function(id){var x=IDX.laptopsById[id];if(!x)return null;var s=priceState(x.item);return {type:"laptop",name:laptopFullName(x.item),live:s.k==="live",now:s.price,L:x.item};};
  /* Look at the history first: most prices never moved, and only those that did need a price check. */
  [["parts",HISTORY.parts],["laptops",HISTORY.laptops]].forEach(function(g){Object.keys(g[1]).forEach(function(id){if(g[1][id].length<2)return;var t=priceTrail(g[0],id),m=trailMove(t);if(m&&m.diff)found.push({id:id,kind:g[0],t:t,m:m});});});
  if(sort)found=found.filter(sort.keep).sort(sort.by);
  for(var i=0;i<found.length&&!(out.length>=limit);i++){var x=found[i],n=x.kind==="parts"?part(x.id):lap(x.id);if(n&&n.live&&x.m.now===n.now){x.n=n;out.push(x);}}
  return out;
}
function moveRow(x,small){
  var m=x.m,open=x.n.type==="laptop"?"data-open-laptop='"+esc(x.id)+"'":"data-open-part='"+esc(x.id)+"' data-slot='"+x.n.slot+"'";
  return "<li class='move'><button type='button' class='move-name' "+open+">"+esc(small?x.n.name.split(" \u2014 ")[0]:x.n.name)+"</button><span class='move-spark'>"+sparkSvg(x.t.points,84,26,trailLabel(x.t))+"</span><span class='move-now'>"+fmt(m.now)+"</span><span class='move-diff trail-"+(m.diff<0?"down":"up")+"'>"+(m.diff<0?"\u2193 ":"\u2191 ")+fmt(Math.abs(m.diff))+"<small>"+Math.abs(m.pct)+"% since "+shortDay(m.since)+"</small></span>"+(small?"":"<span class='move-store'>"+esc(m.store)+(Math.abs(m.pct)>30?"<small>Large change. Check the configuration on the page.</small>":"")+"</span>"+watchButton(x.n.type,x.id,x.n.name))+"</li>";
}
function renderMoves(){
  var home=byId("homeMoves");
  if(home&&currentTab==="home")home.innerHTML=HISTORY&&READY.laptops?priceMoves({keep:function(x){return x.m.pct>=-30&&x.m.diff<0;},by:function(a,b){return a.m.pct-b.m.pct;}},4).map(function(x){return moveRow(x,true);}).join("")||"<li class='move'>No price has dropped since the last reading.</li>":"<li class='load-line' aria-hidden='true'></li>".repeat(4);
  var box=byId("moveList");if(!box||currentTab!=="prices")return;
  if(!HISTORY||!READY.laptops){box.innerHTML="<li class='load-line' aria-hidden='true'></li>".repeat(6);return;}
  var list=priceMoves().filter(function(x){return PRICE_VIEW.kind==="all"||x.kind===PRICE_VIEW.kind;}).filter(function(x){return PRICE_VIEW.sort==="up"?x.m.diff>0:x.m.diff<0;}).sort(function(a,b){return PRICE_VIEW.sort==="up"?b.m.pct-a.m.pct:a.m.pct-b.m.pct;});
  document.querySelectorAll("[data-mv]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.mv===PRICE_VIEW.kind));});document.querySelectorAll("[data-mvs]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.mvs===PRICE_VIEW.sort));});
  byId("moveCount").textContent=list.length+(list.length===1?" price has ":" prices have ")+(PRICE_VIEW.sort==="up"?"gone up":"dropped")+" at the same store since an earlier reading.";
  box.innerHTML=list.slice(0,PRICE_VIEW.shown).map(function(x){return moveRow(x);}).join("");byId("moveMore").hidden=list.length<=PRICE_VIEW.shown;
}
function savedNow(i){
  if(i.type==="build"){var s=savedBuild(i);return s?{price:s.total,note:s.note}:{price:null,note:"Some parts are no longer in the catalogue."};}
  if(i.type==="laptop"){var L=LAPTOPS.find(function(x){return x.id===i.id;});if(!L)return {price:null,note:READY.laptops?"No longer in the catalogue.":"Loading"};var p=priceState(L);return {price:p.price,est:p.est,state:p};}
  var c=null;PART_SLOTS.forEach(function(k){c=c||(CAT[k]||[]).filter(function(x){return x.id===i.id;})[0];});return c?{price:c.price,est:c.priceBasis==="ESTIMATE",note:c.price===null?"No price today":""}:{price:null,note:"No longer in the catalogue."};
}
/* A saved build keeps part ids only, so it always shows today's prices and today's checks. */
function savedBuild(i){
  var s={},ok=true;if(!i.parts)return null;SLOTS.forEach(function(x){var at=(CAT[x[0]]||[]).findIndex(function(c){return c.id===i.parts[x[0]];});if(at<0)ok=false;s[x[0]]=at;});if(!ok)return null;
  var n=compatCount(compatChecks(s,CAT,false)),miss=SLOTS.filter(function(x){return priceOfSlot(x[0],s[x[0]],{},CAT,s)===null;}).length;return {s:s,total:miss?null:buildCost(s,{},CAT,0),note:n.fail?"Parts clash":miss?miss+(miss===1?" part has":" parts have")+" no price today":""};
}
function renderSaved(){
  var box=byId("savedList");if(!box)return;var items=BKStore.list();
  box.innerHTML=items.length?items.map(function(i){var n=savedNow(i),d=n.price!==null&&i.price?n.price-i.price:0;
    return "<li class='saved'><div><button type='button' class='move-name' "+(i.type==="build"?"data-open-build='"+esc(i.id)+"'":i.type==="laptop"?"data-open-laptop='"+esc(i.id)+"'":"data-open-part='"+esc(i.id)+"' data-slot='"+esc(i.slot||"")+"'")+">"+esc(i.name)+"</button><small>"+({build:"PC build",laptop:"Laptop",part:"PC part"}[i.type])+", saved "+esc(snapshotDateLabel(i.at))+(n.note?". "+esc(n.note):"")+"</small></div><div class='saved-then'><small>Then</small>"+(i.price?fmt(i.price):"No price")+"</div><div class='saved-now'><small>Now</small>"+(n.price===null?"No price":estMoney(n.price,n.est))+(d?"<span class='trail-"+(d<0?"down":"up")+"'>"+(d<0?"\u2193 ":"\u2191 ")+fmt(Math.abs(d))+"</span>":"")+"</div><button type='button' class='bm-x' data-unsave='"+i.type+":"+esc(i.id)+"' aria-label='Remove "+esc(i.name)+"'>Remove</button></li>";}).join(""):
    "<li class='saved-empty'>Nothing saved yet. Press <b>Watch</b> on a laptop or a price below, or <b>Save</b> in the PC builder.</li>";
}
/* A visit can start here, before the parts have arrived. The page draws itself again once the laptops are in. */
function renderPrices(){if(!READY.parts)return;needLaptops().then(needHistory).then(function(){renderMoves();renderSaved();}).catch(function(){byId("moveList").innerHTML="<li class='saved-empty'>The price history didn't load. Check your connection and open this page again.</li>";});renderMoves();renderSaved();}
function saveBuild(){
  ensureDesktop();var parts={};SLOTS.forEach(function(x){var c=CAT[x[0]][sel[x[0]]];parts[x[0]]=c?c.id:null;});
  var g=CAT.gpu[sel.gpu],total=buildCost(sel,{},CAT,0),id=SLOTS.map(function(x){return parts[x[0]];}).join("|"),h=0;for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))|0;
  BKStore.add({type:"build",id:"b"+(h>>>0).toString(36),name:CAT.cpu[sel.cpu].n+(g.includedWithCpu?"":" with "+gpuKind(g)),price:total||0,at:today(),parts:parts,data:{budget:budget,uc:uc,res:res}});
}
function openSavedBuild(id){
  var i=BKStore.list("build").filter(function(x){return x.id===id;})[0],b=i&&savedBuild(i);if(!b)return;
  budget=clampDesktopBudget(i.data&&i.data.budget||budget);uc=safeEnum(i.data&&i.data.uc,DESKTOP_USES,uc);res=safeNum(i.data&&i.data.res,DESKTOP_RES,res);manual={};lockedMap={};ownedMap={};SLOTS.forEach(function(x){manual[x[0]]=b.s[x[0]];lockedMap[x[0]]=true;});
  renderDesktop();switchTab("build",true);
}
function bindHome(){
  byId("tab-home").addEventListener("pointerover",function(e){var g=e.target.closest("[data-rig]");if(g)rigFocus(g.dataset.rig);else if(!e.target.closest(".rig-stage,.rig-parts"))rigFocus(null);});
  byId("tab-home").addEventListener("focusin",function(e){var g=e.target.closest("[data-rig]");rigFocus(g?g.dataset.rig:null);});
  document.addEventListener("click",function(e){
    var w=e.target.closest("[data-watch]");if(w){var i=w.dataset.watch.indexOf(":"),t=w.dataset.watch.slice(0,i),id=w.dataset.watch.slice(i+1),on=toggleWatch(t,id);document.querySelectorAll("[data-watch]").forEach(function(b){if(b.dataset.watch===w.dataset.watch){b.setAttribute("aria-pressed",String(on));b.lastChild.textContent=on?"Watching":"Watch";}});bkSay(on?"Added to your watch list, on the Prices page.":"Removed from your watch list.");return;}
    var u=e.target.closest("[data-unsave]");if(u){var c=u.dataset.unsave.indexOf(":");BKStore.remove(u.dataset.unsave.slice(0,c),u.dataset.unsave.slice(c+1));renderSaved();byId("savedTitle").focus({preventScroll:true});return;}
    var l=e.target.closest("[data-open-laptop]");if(l){needLaptops().then(function(){openLaptop(l.dataset.openLaptop);}).catch(function(){});return;}
    var b=e.target.closest("[data-open-build]");if(b){openSavedBuild(b.dataset.openBuild);return;}
    var p=e.target.closest("[data-open-part]");if(p){var k=p.dataset.slot,at=(CAT[k]||[]).findIndex(function(x){return x.id===p.dataset.openPart;});if(at>=0){resolveManualSelectionChange(k,at);switchTab("build",true);}return;}
    var one=e.target.closest("[data-compare-one]");if(one){toggleLaptopCompare(one.dataset.compareOne,one);var card=document.querySelector("#lresults [data-compare='"+one.dataset.compareOne+"']");if(card){var is=one.getAttribute("aria-pressed");card.setAttribute("aria-pressed",is);card.classList.toggle("active",is==="true");card.textContent=one.textContent;}return;}
    var mv=e.target.closest("[data-mv]");if(mv){PRICE_VIEW.kind=mv.dataset.mv;PRICE_VIEW.shown=12;renderMoves();return;}
    var ms=e.target.closest("[data-mvs]");if(ms){PRICE_VIEW.sort=ms.dataset.mvs;PRICE_VIEW.shown=12;renderMoves();}
  });
  byId("moveMore").addEventListener("click",function(){var n=PRICE_VIEW.shown;PRICE_VIEW.shown+=20;renderMoves();var next=byId("moveList").children[n];if(next)next.querySelector("button").focus({preventScroll:true});});
  byId("homePlotSvg").addEventListener("pointerover",homePlotSay);byId("homePlotSvg").addEventListener("focusin",homePlotSay);byId("homePlotSvg").addEventListener("click",homePlotSay);
  document.addEventListener("bk:history",function(){renderMoves();fillTrails();if(!byId("tab-laptop").classList.contains("active"))return;fillTrails(byId("lresults"));});
  document.addEventListener("bk:laptops",function(){whenNear(byId("homeLaptopShelf"),renderHomeFeatured);whenNear(byId("homeMoves"),function(){needHistory().then(renderMoves).catch(function(){});});if(currentTab==="prices")renderPrices();});
  document.addEventListener("bk:saved",function(){if(currentTab==="prices")renderSaved();});
}
function homePlotSay(e){var g=e.target.closest("[data-dot]");if(g)plotSay(g.dataset.dot,"dgpu","game","homePlotSay");}
var sayTimer=0;
function bkSay(text){var t=byId("toast");t.textContent=text;t.classList.add("show");clearTimeout(sayTimer);sayTimer=setTimeout(function(){t.classList.remove("show");},2600);}
function renderHome(){
  renderHomeCounts();miniBars();renderHomeFeatured();renderMoves();
  byId("homeEvidence").innerHTML=evLegend();byId("homeStates").innerHTML=PRICE_STATES;
  whenNear(byId("homePlot"),function(){renderScatter("dgpu",benchRows("dgpu","game"),"homePlot","homePlotSvg","homePlotSay");});
}

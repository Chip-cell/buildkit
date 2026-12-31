/* ---------- Laptop finder: published specifications ----------
   Each filter answers yes, no, or "the maker doesn't say" (null). A laptop with no answer is never counted as a match:
   it is left out, and the page says how many were, with a way to bring them back. */
function numOrNull(v){return Number.isFinite(v)?v:null;}
function atLeast(k){return function(L,v){var n=numOrNull(L[k]);return n===null?null:n>=Number(v);};}
function ownGraphics(L){var b=laptopBench(L).gpu;return Boolean(b&&b.kind==="gpu"||isDedicatedGpu(L));}
function gpuChipKey(L){var b=laptopBench(L).gpu;if(b&&b.kind==="gpu")return b.key;var m=String(L.gpu||"").match(/(RTX|GTX) ?\d{4}( Ti)?|Radeon RX \d{4}\w*|Arc A\d{3}M?/);return m&&ownGraphics(L)?m[0]:null;}
function screenText(L){return (L.panelType||"")+" "+(L.colorCoverage||"")+" "+(L.res||"");}
var CPU_FAMILIES=[["i3","Intel Core 3 or i3",/Intel Core (i3|3|Ultra 3)\b/],["i5","Intel Core 5, i5 or Ultra 5",/Intel Core (i5|5|Ultra 5)\b/],["i7","Intel Core 7, i7 or Ultra 7",/Intel Core (i7|7|Ultra X?7)\b/],["i9","Intel Core 9, i9 or Ultra 9",/Intel Core (i9|9|Ultra X?9)\b/],["n","Intel N, Celeron or Pentium",/Intel (N\d|Celeron|Pentium|Processor N)/],["r3","AMD Ryzen 3",/Ryzen (AI )?3\b/],["r5","AMD Ryzen 5",/Ryzen (AI )?5\b/],["r7","AMD Ryzen 7",/Ryzen (AI )?7\b/],["r9","AMD Ryzen 9 or AI 9",/Ryzen (AI )?(9|Max)/],["m","Apple M or A series",/^Apple/],["sd","Qualcomm Snapdragon",/Snapdragon/]];
var SPEC_FILTERS=[
  {id:"fltChip",name:"Graphics chip",any:"Any graphics",opts:function(){var n={};LAPTOPS.forEach(function(L){var k=gpuChipKey(L);if(k)n[k]=(n[k]||0)+1;});return [["own","Any separate chip"],["built","Built into the processor"]].concat(Object.keys(n).sort(function(a,b){return b.localeCompare(a,"en",{numeric:true});}).map(function(k){return [k,k+" ("+n[k]+")"];}));},
    test:function(L,v){return v==="own"?ownGraphics(L):v==="built"?!ownGraphics(L):gpuChipKey(L)===v;}},
  {id:"fltVram",name:"Graphics memory",any:"Any amount",opts:[["4","4GB or more"],["6","6GB or more"],["8","8GB or more"],["12","12GB or more"],["16","16GB or more"]],test:function(L,v){return !ownGraphics(L)?false:atLeast("vram")(L,v);},say:function(v){return v+"GB+ graphics memory";}},
  {id:"fltTgp",name:"Graphics power",any:"Any power",opts:[["60","60W or more"],["80","80W or more"],["100","100W or more"],["115","115W or more"],["140","140W or more"]],test:function(L,v){return !ownGraphics(L)?false:atLeast("tgp")(L,v);},say:function(v){return v+"W+ graphics power";}},
  {id:"fltCpu",name:"Processor",any:"Any processor",opts:CPU_FAMILIES.map(function(f){return [f[0],f[1]];}),test:function(L,v){return CPU_FAMILIES.filter(function(f){return f[0]===v;})[0][2].test(String(L.cpu||""));}},
  {id:"fltPanel",name:"Screen type",any:"Any type",opts:[["oled","OLED"],["mini","Mini-LED"],["ips","IPS"]],test:function(L,v){
    if(v==="oled")return L.oled===true||/OLED/i.test(L.panelType||"")?true:L.panelType?false:null;
    if(!L.panelType)return L.oled===true?false:null;return v==="mini"?/mini.?led|XDR/i.test(L.panelType):/IPS|WVA/i.test(L.panelType);}},
  {id:"fltBright",name:"Screen brightness",any:"Any brightness",opts:[["300","300 nits or more"],["400","400 nits or more"],["500","500 nits or more"]],test:atLeast("brightness"),say:function(v){return v+" nits or more";}},
  {id:"fltGamut",name:"Colour range",any:"Any range",opts:[["srgb","Full sRGB or better"],["p3","Full DCI-P3"]],test:function(L,v){var t=screenText(L);if(!/%/.test(L.colorCoverage||"")&&!/100% (sRGB|DCI-P3)/i.test(t))return null;return v==="p3"?/100% DCI-P3/i.test(t):/100% (sRGB|DCI-P3)/i.test(t);}},
  {id:"fltBattery",name:"Battery size",any:"Any size",opts:[["50","50Wh or more"],["60","60Wh or more"],["70","70Wh or more"],["80","80Wh or more"]],test:atLeast("batteryWh"),say:function(v){return v+"Wh+ battery";}},
  {id:"fltWeight",name:"Weight",any:"Any weight",opts:[["1.3","Up to 1.3kg"],["1.5","Up to 1.5kg"],["1.8","Up to 1.8kg"],["2.2","Up to 2.2kg"]],test:function(L,v){var n=numOrNull(L.weight);return n===null?null:n<=Number(v);}},
  {id:"fltUpg",name:"Can be upgraded",any:"Doesn't matter",opts:[["ram","Memory can be added"],["two","Two memory slots"],["ssd","Storage can be replaced"],["both","Memory and storage"]],test:function(L,v){
    var ram=L.ramSlots>0?true:L.ramSoldered===true?false:L.ramSoldered===false?true:null,ssd=L.ssdUpgradeable===true||L.ssdUpgradeable===false?L.ssdUpgradeable:null;
    if(v==="ram")return ram;if(v==="two")return L.ramSlots?L.ramSlots>=2:ram===false?false:null;if(v==="ssd")return ssd;
    return ram===false||ssd===false?false:ram===null||ssd===null?null:true;}}
];
var SPEC_LOOSE=false;
function specValue(f){var el=byId(f.id);return el&&el.value&&el.value!=="any"?el.value:null;}
function laptopSpecPass(L){
  for(var i=0;i<SPEC_FILTERS.length;i++){var f=SPEC_FILTERS[i],v=specValue(f);if(!v)continue;var ok=f.test(L,v);if(ok===false||ok===null&&!SPEC_LOOSE)return false;}
  return true;
}
function specLabel(f,v){if(f.say)return f.say(v);var o=(typeof f.opts==="function"?f.opts():f.opts).filter(function(x){return x[0]===v;})[0];return o?o[1].replace(/ \(\d+\)$/,""):v;}
function specFilterMarkup(){
  return SPEC_FILTERS.map(function(f){return "<div class='filter-group'><label for='"+f.id+"'>"+f.name+"</label><select id='"+f.id+"' class='filter-select'><option value='any'>"+f.any+"</option>"+(typeof f.opts==="function"?"":specOptions(f.opts))+"</select></div>";}).join("");
}
function specOptions(l){return l.map(function(o){return "<option value='"+esc(o[0])+"'>"+esc(o[1])+"</option>";}).join("");}
/* Lists read from the catalogue are filled once it has arrived. */
function fillSpecFilters(){SPEC_FILTERS.forEach(function(f){if(typeof f.opts!=="function")return;var el=byId(f.id);if(!el||el.options.length>1)return;el.insertAdjacentHTML("beforeend",specOptions(f.opts()));});}
/* ---------- Value for one kind of use ----------
   Each ranking uses a number that belongs to that use. A laptop without that number is left out, never guessed. */
var VALUE_USES={
  value_games:{name:"Value for games",ev:"measured",unit:"frames for each \u20B91,000",say:"Cyberpunk 2077 frame rate of the graphics chip, for each \u20B91,000 of today's price. Chip average only. Unranked laptops lack a comparable chip test or confirmed price.",
    get:function(L){var b=laptopBench(L).gpu,r=b&&b.kind==="gpu"?benchRows("gpu","play").byKey[b.key]:null;return r?r.score:null;}},
  value_render:{name:"Value for 3D work",ev:"measured",unit:"points for each \u20B91,000",say:"Blender score of the graphics chip, for each \u20B91,000 of today's price. This is for rendering, not for games.",
    get:function(L){var b=laptopBench(L).gpu;return b&&b.kind==="gpu"&&!b.ver&&!fewRuns(b)?b.score:null;}},
  value_video:{name:"Value for CPU rendering",ev:"measured",unit:"points for each \u20B91,000",say:"Blender rendering median of the processor, for each \u20B91,000 of today's price. A graphics chip can also speed up export in some apps.",
    get:function(L){var b=laptopBench(L).cpu;return b&&!b.ver&&!fewRuns(b)?b.score:null;}},
  value_study:{name:"Value for study and office",ev:"calc",unit:"",say:"The cheapest laptops that meet a fixed list: 16GB of memory, 512GB of storage, and a published weight of 1.8kg or less.",
    get:function(L){return (L.ramGB||0)>=16&&(capacityGB(L.ssd)||0)>=475&&Number.isFinite(L.weight)&&L.weight<=1.8?1:null;}}
};
function laptopUseValue(L,sort){
  var u=VALUE_USES[sort],p=laptopBuyPrice(L);if(!u||p===null||laptopPriceIsEst(L)||!(p>0))return null;
  var x=u.get(L);return x===null?null:sort==="value_study"?1e6/p:x/p*1000;
}
function useValueLine(L,sort){
  var u=VALUE_USES[sort],v=laptopUseValue(L,sort);if(!u||v===null)return "";
  if((sort==="value_video"&&!Hardware.resolve(L,"cpu"))||((sort==="value_games"||sort==="value_render")&&!Hardware.resolve(L,"gpu")))return "<p class='lc-value'>Chip match needs review</p>";
  return "<p class='lc-value'>"+evTag(u.ev)+" "+(sort==="value_study"?"Meets the study list":"<b>"+(v<10?v.toFixed(2):v.toFixed(1))+"</b> "+esc(u.unit)+(sort==="value_games"?" in Cyberpunk 2077 (chip average "+u.get(L)+" fps)":""))+"</p>";
}
/* ---------- Price states ----------
   Three different facts, kept apart: a price BuildKit read, whether that store had stock, and whether either is recent. */
function priceState(L){
  var s=laptopPriceStatus(L),est=laptopPriceIsEst(L),seen=(L.offers||[]).filter(function(o){return o.p===s.price;}).sort(function(a,b){return String(b.checkedAt).localeCompare(String(a.checkedAt));})[0]||{},day=snapshotDateLabel(laptopBuyPrice(L)!==null?laptopPriceDate(L):seen.checkedAt||laptopCheckedDate(L)),short=day.replace(/(\d+ \w{3})\w* \d{4}/,"$1");
  if(s.kind==="VERIFIED"&&!est)return {k:"live",price:s.price,est:false,label:"In stock",note:"Read on the store page, "+short,day:day,title:"BuildKit read this price and saw stock on the store's own page on "+day+"."};
  if(s.kind==="CONFLICT")return {k:"seen",price:s.price,est:est,label:"Stores disagree",note:"Read "+short,day:day,title:s.detail};
  if(s.kind==="STALE")return {k:"seen",price:s.price,est:est,label:"Older price",note:"Read "+short+", may have changed",day:day,title:s.detail};
  if(s.kind==="REFERENCE"){var out=(L.offers||[]).some(function(o){return o.p===s.price&&o.inStock===false;});return {k:out?"out":"unknown",price:s.price,est:est,label:out?"Sold out":"Stock not known",note:"Last price, "+short,day:day,title:s.detail};}
  if(Number.isFinite(s.price))return {k:"unknown",price:s.price,est:true,label:"Not confirmed",note:"Last seen "+short,day:day,title:s.detail};
  return {k:"none",price:null,est:false,label:"No price",note:"Nothing we can confirm",day:day,title:s.detail};
}
function stateChip(s){
  var p={live:"M2 7.5 5.5 11 12 3",seen:"M7 3v4.2l2.6 1.6M7 1.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11",out:"M3 3l8 8M11 3l-8 8",unknown:"M4.6 5a2.4 2.4 0 1 1 3.5 2.1c-.8.4-1.1.8-1.1 1.6M7 11.2v.1",none:"M3 7h8"}[s.k];
  return "<span class='ps ps-"+s.k+"' title='"+esc(s.title)+"'><svg viewBox='0 0 14 14' aria-hidden='true'><path d='"+p+"' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/></svg>"+esc(s.label)+"</span>";
}
var PRICE_STATES="<dl class='ps-legend'><div><dt><span class='ps ps-live'>In stock</span></dt><dd>BuildKit read this price on the store's own page for this exact model, and the page showed stock that day.</dd></div><div><dt><span class='ps ps-unknown'>Stock not known</span></dt><dd>We have a price, but could not confirm that you can buy it now.</dd></div><div><dt><span class='ps ps-unknown'>Not confirmed</span> with <b>est.</b></dt><dd>A price we saw before, or in a store's list, but not on the laptop's own page in the latest check.</dd></div><div><dt><span class='ps ps-out'>Sold out</span></dt><dd>The store page said it was out of stock. The price is the last one shown.</dd></div><div><dt><span class='ps ps-none'>No price</span></dt><dd>Nothing we can confirm, so we show nothing.</dd></div></dl>";
/* ---------- Price history ----------
   Only prices BuildKit read on a store's page, one for each day it looked. Days between readings are not filled in. */
var HISTORY=null,historyWait=null;
function needHistory(){
  if(HISTORY)return Promise.resolve(HISTORY);if(historyWait)return historyWait;
  return historyWait=bkFile("history").then(function(h){HISTORY=h;document.dispatchEvent(new CustomEvent("bk:history"));return h;}).catch(function(e){historyWait=null;throw e;});
}
/* Readings of one item at the store with the latest reading. Prices from different stores are never joined into one line. */
function priceTrail(kind,id){
  var rows=HISTORY&&(HISTORY[kind]||{})[id];if(!rows||!rows.length)return null;
  var last=rows[rows.length-1],store=last[1],day=last[0],same=rows.filter(function(r){return r[0]===day;}).sort(function(a,b){return a[2]-b[2];})[0];store=same[1];
  var mine=rows.filter(function(r){return r[1]===store;});return {store:HISTORY.stores[store],points:mine.map(function(r){return {day:r[0],price:r[2]};})};
}
function trailMove(t){
  if(!t||t.points.length<2)return null;var p=t.points,now=p[p.length-1],i=p.length-2;while(i>0&&p[i].price===now.price)i--;var was=p[i];
  return {now:now.price,was:was.price,since:was.day,last:now.day,diff:now.price-was.price,pct:Math.round((now.price/was.price-1)*100),low:Math.min.apply(null,p.map(function(x){return x.price;})),n:p.length,store:t.store};
}
function shortDay(d){return snapshotDateLabel(d).replace(/(\d+ \w{3})\w* \d{4}/,"$1");}
/* A step line: the price holds until the next day BuildKit looked. */
function sparkSvg(points,w,h,label){
  var t=points.map(function(p){return Date.parse(p.day+"T00:00:00Z");}),a=t[0],b=t[t.length-1]||a+1,v=points.map(function(p){return p.price;}),lo=Math.min.apply(null,v),hi=Math.max.apply(null,v),pad=4,x=function(i){return pad+(b===a?1:(t[i]-a)/(b-a))*(w-pad*2);},y=function(n){return hi===lo?h/2:h-pad-(n-lo)/(hi-lo)*(h-pad*2);};
  var d="M"+x(0).toFixed(1)+" "+y(v[0]).toFixed(1);for(var i=1;i<v.length;i++)d+="H"+x(i).toFixed(1)+"V"+y(v[i]).toFixed(1);
  return "<svg class='spark' viewBox='0 0 "+w+" "+h+"' width='"+w+"' height='"+h+"' role='img' aria-label='"+esc(label)+"'><path d='"+d+"' fill='none'/>"+points.map(function(p,i){return "<circle cx='"+x(i).toFixed(1)+"' cy='"+y(v[i]).toFixed(1)+"' r='"+(i===points.length-1?3:1.8)+"'/>";}).join("")+"</svg>";
}
function trailLabel(t){return "Price at "+t.store+": "+t.points.map(function(p){return fmt(p.price)+" on "+shortDay(p.day);}).join(", ");}
/* The small line on a card. Nothing is drawn for a price that has only been read once. */
function cardTrail(kind,id){
  var t=priceTrail(kind,id);if(!t||t.points.length<2)return "";var m=trailMove(t);
  return sparkSvg(t.points,84,26,trailLabel(t))+"<span class='trail-say trail-"+(m.diff<0?"down":m.diff>0?"up":"flat")+"'>"+(m.diff?(m.diff<0?"\u2193 ":"\u2191 ")+fmt(Math.abs(m.diff))+" since "+shortDay(m.since):"Same since "+shortDay(t.points[0].day))+"</span>";
}
function fillTrails(root){
  if(!HISTORY)return;(root||document).querySelectorAll("[data-trail]").forEach(function(el){if(el.firstChild)return;var k=el.dataset.trail.split(":");el.innerHTML=cardTrail(k[0],k[1]);});
}
/* The full chart in a laptop's details: every reading, with its day. */
function trailChart(kind,id){
  var t=priceTrail(kind,id);if(!t)return "<p class='fineprint'>BuildKit has no confirmed reading of this price yet.</p>";
  if(t.points.length<2)return "<p class='fineprint'>One reading so far: "+fmt(t.points[0].price)+" at "+esc(t.store)+" on "+esc(snapshotDateLabel(t.points[0].day))+".</p>";
  var m=trailMove(t);
  return "<div class='trail-big'>"+sparkSvg(t.points,320,90,trailLabel(t))+"</div><p class='trail-text'>"+(m.diff?"<b>"+fmt(Math.abs(m.diff))+(m.diff<0?" less":" more")+"</b> than on "+esc(snapshotDateLabel(m.since)):"<b>No change</b> between "+esc(snapshotDateLabel(t.points[0].day))+" and "+esc(snapshotDateLabel(m.last)))+", at "+esc(t.store)+".</p>"+
    (Math.abs(m.pct)>30?"<p class='fineprint'>A change this large can mean the store changed the configuration on the page. Check the memory and storage before you buy.</p>":"")+
    "<details class='bm-method'><summary>Every reading</summary><table class='bm-vs-t trail-t'><thead><tr><th scope='col'>Day</th><th scope='col'>Price</th></tr></thead><tbody>"+t.points.slice().reverse().map(function(p){return "<tr><th scope='row'>"+esc(snapshotDateLabel(p.day))+"</th><td>"+fmt(p.price)+"</td></tr>";}).join("")+"</tbody></table><p class='fineprint'>BuildKit looked on these days only. The price may have moved in between.</p></details>";
}
/* ---------- Saved items ----------
   One small versioned list in this browser. Accounts can replace load() and save() later without touching the page. See docs/architecture.md. */
var BKStore=(function(){
  var KEY="bk-saved",V=1,items=null;
  function load(){if(items)return items;try{var x=JSON.parse(localStorage.getItem(KEY)||"null");items=x&&x.v===V&&Array.isArray(x.items)?x.items.filter(function(i){return i&&/^(build|laptop|part)$/.test(i.type)&&typeof i.id==="string"&&i.id.length<=80&&Number.isFinite(i.price)&&/^\d{4}-\d\d-\d\d$/.test(i.at);}).slice(0,200):[];}catch(e){items=[];}return items;}
  function save(){try{localStorage.setItem(KEY,JSON.stringify({v:V,items:items}));}catch(ignore){}document.dispatchEvent(new CustomEvent("bk:saved"));}
  return {list:function(type){return load().filter(function(i){return !type||i.type===type;});},has:function(type,id){return load().some(function(i){return i.type===type&&i.id===id;});},
    add:function(item){load();items=items.filter(function(i){return !(i.type===item.type&&i.id===item.id);});items.unshift(item);save();},
    remove:function(type,id){load();items=items.filter(function(i){return !(i.type===type&&i.id===id);});save();}};
})();
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function watchButton(type,id,name){var on=BKStore.has(type,id);return "<button type='button' class='watch' data-watch='"+type+":"+esc(id)+"' aria-pressed='"+on+"' aria-label='Watch the price of "+esc(name)+"'><svg viewBox='0 0 20 20' aria-hidden='true'><path d='M5 3h10v14l-5-3.6L5 17z' stroke='currentColor' stroke-width='1.7' stroke-linejoin='round'/></svg><span>"+(on?"Watching":"Watch")+"</span></button>";}
function toggleWatch(type,id){
  if(BKStore.has(type,id)){BKStore.remove(type,id);return false;}
  var price=0,name="",kind=null;
  if(type==="laptop"){var L=LAPTOPS.find(function(x){return x.id===id;});if(!L)return false;price=priceState(L).price||0;name=laptopFullName(L);}
  else{PART_SLOTS.forEach(function(k){var c=(CAT[k]||[]).filter(function(x){return x.id===id;})[0];if(c){price=c.price||0;name=c.n;kind=k;}});if(!name)return false;}
  BKStore.add({type:type,id:id,name:name,slot:kind,price:price,at:today()});return true;
}
/* ---------- Laptop drawing ----------
   Every laptop is drawn at one scale from its screen size, so a 13-inch and an 18-inch look as different as they are.
   A licensed photo replaces the drawing when data/photos.json has one. */
function screenShape(L){
  var m=String(L.res||"").match(/(\d{3,4})\s*[\u00D7x]\s*(\d{3,4})/);if(m)return {r:Number(m[1])/Number(m[2]),known:true};
  return {r:/^(15\.6|17\.3|13\.3|11\.6)$/.test(String(L.dispSize))?16/9:16/10,known:false};
}
function laptopDrawing(L,scale){
  if(!Number.isFinite(L.dispSize))return "<div class='lc-draw lc-blank' role='img' aria-label='Screen size not published'><span>Screen size not published</span></div>";
  var s=screenShape(L),r=s.r,dg=L.dispSize*25.4,w=dg*r/Math.sqrt(r*r+1),h=w/r,b=7,W=470,H=300,x=(W-w)/2,y=H-26-h-b,aio=L.dispSize>=23;
  if(aio){var k=0.72;w*=k;h*=k;x=(W-w)/2;y=H-52-h;}
  var line=[L.res&&/\d/.test(L.res)?String(L.res).replace(/\s*[\u00D7x]\s*/," \u00D7 "):"",Number.isFinite(L.refreshHz)?L.refreshHz+"Hz":"",L.oled?"OLED":/IPS/.test(L.panelType||"")?"IPS":""].filter(Boolean).join("  ");
  var id="g"+String(L.id).replace(/\W/g,"");
  return "<svg class='lc-draw' viewBox='0 0 "+W+" "+H+"' role='img' aria-label='Size sketch of a "+L.dispSize+"-inch "+(aio?"all-in-one":"laptop")+", not a photo'><defs><linearGradient id='"+id+"' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='var(--dr-a)'/><stop offset='1' stop-color='var(--dr-b)'/></linearGradient></defs>"+
    "<rect x='"+(x-b).toFixed(1)+"' y='"+(y-b).toFixed(1)+"' width='"+(w+b*2).toFixed(1)+"' height='"+(h+b*2+3).toFixed(1)+"' rx='9' class='dr-lid'/><rect x='"+x.toFixed(1)+"' y='"+y.toFixed(1)+"' width='"+w.toFixed(1)+"' height='"+h.toFixed(1)+"' rx='3' fill='url(#"+id+")'/>"+
    (aio?"<path class='dr-base' d='M"+(W/2-34)+" "+(y+h+b+3)+"h68l8 32h-84z'/>":"<path class='dr-base' d='M"+(x-b-17).toFixed(1)+" "+(y+h+b+3).toFixed(1)+"h"+(w+b*2+34).toFixed(1)+"v5q0 7-9 7h-"+(w+b*2+16).toFixed(1)+"q-9 0-9-7z'/><rect class='dr-notch' x='"+(W/2-30)+"' y='"+(y+h+b+3).toFixed(1)+"' width='60' height='4' rx='2'/>")+
    "<text x='"+(W/2)+"' y='"+(y+h/2+(line?4:16)).toFixed(1)+"' text-anchor='middle' class='dr-size'>"+L.dispSize+"\u2033</text>"+(line?"<text x='"+(W/2)+"' y='"+(y+h/2+34).toFixed(1)+"' text-anchor='middle' class='dr-line'>"+esc(line)+"</text>":"")+"</svg>";
}
function laptopPicture(L){
  var p=L.photo;return p?"<figure class='lc-photo'><img src='"+esc(p.src)+"' alt='"+esc(laptopFullName(L))+"' width='"+p.w+"' height='"+p.h+"' loading='lazy' decoding='async'><figcaption>Photo: "+esc(p.credit)+"</figcaption></figure>":laptopDrawing(L);
}
/* ---------- Laptop card ---------- */
function specCell(name,value,note){return "<div><dt>"+name+"</dt><dd>"+(value?esc(value):"<span class='na'>Not published</span>")+(note?"<small>"+esc(note)+"</small>":"")+"</dd></div>";}
function cardSpecs(L){
  var g=String(L.gpu||"").replace(/^NVIDIA GeForce |^NVIDIA |^AMD (?=Radeon)/,"").replace(/ Laptop GPU$| integrated GPU$| integrated graphics$/," ").trim(),own=ownGraphics(L),mem=L.ramSlots?(L.ramSlots===1?"1 slot":L.ramSlots+" slots")+(L.ramSoldered?" plus soldered":""):L.ramSoldered===true?"Soldered":L.ramSoldered===false?"Can be changed":"";
  return "<dl class='lc-specs'>"+specCell("Processor",String(L.cpu||"").replace(/^(Intel|AMD|Qualcomm|Apple) (?!Processor)/,""),Hardware.summary(L,"cpu"))+
    specCell("Graphics",own?g:g?g+" (built in)":"Built in",own?[Hardware.summary(L,"gpu"),L.vram?L.vram+"GB":"",Number.isFinite(L.tgp)?"up to "+L.tgp+"W":"watts not published"].filter(Boolean).join(", "):Hardware.summary(L,"gpu"))+
    specCell("Memory",L.ramGB?L.ramGB+"GB":L.ram,mem)+specCell("Storage",(String(L.ssd||"").match(/\d+(?:\.\d+)?\s?(?:GB|TB)/)||[L.ssd])[0],L.ssdUpgradeable===true?"Can be replaced":"")+
    specCell("Screen",[Number.isFinite(L.brightness)?L.brightness+" nits":"",/100% (sRGB|DCI-P3)/i.test(screenText(L))?screenText(L).match(/100% (sRGB|DCI-P3)/i)[0]:""].filter(Boolean).join(", "))+
    specCell("Carry",[Number.isFinite(L.weight)?L.weight+"kg":"",Number.isFinite(L.batteryWh)?L.batteryWh+"Wh":""].filter(Boolean).join(", "))+"</dl>";
}
function storeName(o){return String(o&&o.retailer||"the store").replace(/\s+Online$/i,"").replace(/(\s+(Store|India))+$/i,"").trim();}
function renderLaptopCard(L,badge){
  var s=priceState(L),name=nameParts(L),best=buyLinksFor(L).filter(function(x){return x.buyable&&x.url;})[0],warn=laptopValueWarning(L),bad=laptopRecordIssues(L),fit=(L.strengths||[])[0],trade=(L.downsides||[])[0],test=exactTests(L)[0],sort=effectiveLaptopSort(),inCmp=laptopCompareSel.indexOf(L.id)>=0,over=laptopBuyPrice(L)===null?0:laptopBuyPrice(L)-lbudget;
  var tags=(LBEST[L.id]||[]).slice(0,2).map(function(x){return "<span class='bestat'>"+esc(x)+"</span>";}).join("");
  return "<article class='lcard"+(badge?" lcard-top":"")+"'><div class='lc-pic'>"+laptopPicture(L)+(badge?"<span class='lc-badge'>"+esc(badge.charAt(0)+badge.slice(1).toLowerCase())+(badge==="STRETCH"&&over>0?", "+fmt(over)+" over budget":"")+"</span>":"")+watchButton("laptop",L.id,laptopFullName(L))+"</div>"+
    "<div class='lc-body'><h3 class='lcard-title'>"+esc(name[0])+"</h3><p class='lc-config'>"+esc(name[1])+"</p>"+(tags?"<div class='bestat-row'>"+tags+"</div>":"")+
    "<div class='lcard-price'><span class='amt"+(s.price===null?" none":"")+"'>"+(s.price===null?"No price today":estMoney(s.price,s.est))+"</span>"+stateChip(s)+"<span class='ps-note'>"+esc(s.note)+"</span></div><div class='lc-trail' data-trail='laptops:"+esc(L.id)+"'>"+(HISTORY?cardTrail("laptops",L.id):"")+"</div>"+
    useValueLine(L,sort)+(test?"<p class='lc-value'>"+evTag("measured")+" <b>"+test.avg+" fps</b> in "+esc(gameById(test.game).name)+", reviewed model family</p>":"")+cardSpecs(L)+
    (bad.length?"<p class='record-note'>"+esc(bad.join(". "))+". Left out of recommendations.</p>":"")+
    "<div class='lc-why'>"+(fit?"<p class='fit-line'><b>Good for</b> "+esc(fit)+"</p>":"")+(trade?"<p class='fit-line trade'><b>Trade-off</b> "+esc(trade)+"</p>":"")+(warn?"<p class='value-warning'>"+esc(warn)+"</p>":"")+"</div></div>"+
    "<div class='lcard-actions'><button type='button' class='lca-details' data-laptop='"+esc(L.id)+"'>View details</button><button type='button' class='lca-compare"+(inCmp?" active":"")+"' data-compare='"+esc(L.id)+"' aria-pressed='"+inCmp+"'>"+(inCmp?"✓ Compare":"+ Compare")+"</button>"+
    (best?"<a class='buy-btn' href='"+esc(buildAffiliateUrl(best.url))+"' target='_blank' rel='"+BUY_REL+"'>View at "+esc(storeName(best.offer))+" ↗</a>":normalizeExternalUrl(L.specSource)?"<a class='buy-btn fallback' href='"+esc(buildAffiliateUrl(normalizeExternalUrl(L.specSource)))+"' target='_blank' rel='"+BUY_REL+"'>View source ↗</a>":retailerSearchUrl(L)?"<a class='buy-btn fallback' href='"+esc(retailerSearchUrl(L))+"' target='_blank' rel='"+BUY_REL+"'>Search retailer ↗</a>":"")+"</div></article>";
}

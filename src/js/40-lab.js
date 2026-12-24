/* ---------- Performance Lab ----------
   Two measures, never mixed:
   render  Blender Open Data. Every score is one exact Blender version. Every tested chip keeps its score, with its number of runs.
           Only chips with five or more runs on the main version get a rank.
   game    BuildKit's gaming index (RTX 5060 = 100) for desktop parts, set from published game tests. Not a frame rate. */
var BM_KIND="cpu",BM_METRIC="render",BM_METRICS={desk:"render",dgpu:"game"},BM_CACHE=null,BM_SHOWN=25,BM_READY=false,BM_MENU=null,BM_IDS=["bmA","bmB","bmC","bmD"];
var BM_PICK={cpu:["Core i5-13420H","Ryzen 7 7445HS"],desk:["Ryzen 5 5600","Ryzen 5 9600X"],gpu:["RTX 4050 Laptop","RTX 5060 Laptop"],dgpu:["RTX 5060","Radeon RX 9060 XT"],igpu:["Radeon 780M","Intel Arc 140V"],"desk|game":["Ryzen 5 5600","Ryzen 5 7500F","Ryzen 7 9800X3D"],"dgpu|game":["Radeon RX 7600 8GB","RTX 5060 8GB","Radeon RX 9060 XT 8GB"]};
var BM_WORD={cpu:"laptop processors",desk:"desktop processors",gpu:"laptop graphics chips",dgpu:"desktop graphics cards",igpu:"built-in graphics"};
var isGraphics=function(k){return k==="gpu"||k==="dgpu"||k==="igpu";},hasPrices=function(k){return k==="desk"||k==="dgpu";};
function benchData(){return (BENCHMARKS&&BENCHMARKS.open)||{cpu:{},gpu:{},card:{},laptops:{},parts:{},cards:{},versions:[]};}
function benchScore(n){return Number(n)>=1000?Math.round(n).toLocaleString("en-IN"):String(Math.round(n));}
/* Fewer than five runs: the score is shown, with the count beside it, and gets no rank. */
function fewRuns(r){return r.metric!=="game"&&r.tests<5;}
function runCount(r){return r.tests===1?"1 run":r.tests.toLocaleString("en-IN")+" runs";}
function benchRange(r){return r.tests===1?"one run only":benchScore(r.lo)+"\u2013"+benchScore(r.hi);}
function benchSpan(r){return fewRuns(r)?r.tests===1?"from 1 run":"from "+r.tests+" runs, "+benchRange(r):"typical "+benchRange(r);}
function benchRow(kind,name){var t=benchRows(kind,"render");return name&&(t.byKey[name]||t.byName[name])||null;}
function laptopBench(L){
  var m=benchData().laptops[L&&L.id]||[];
  return {gpu:m[0]?benchRow("gpu",m[0])||benchRow("igpu",m[0]):null,cpu:m[1]?benchRow("cpu",m[1]):null};
}
function laptopBenchLine(L){
  var b=laptopBench(L),bits=[];
  if(b.gpu)bits.push("graphics "+benchScore(b.gpu.score));
  if(b.cpu)bits.push("multi-core "+benchScore(b.cpu.score));
  return bits.length?"<p class='card-date'><b>Chip average</b> across many computers: "+bits.join(", ")+". Not a test of this laptop.</p>":"";
}
function benchBrand(name){return /^RTX|^GTX|^GeForce/.test(name)?"NVIDIA":/^Ryzen|^Radeon|^Athlon/.test(name)?"AMD":/^Apple/.test(name)?"Apple":/^Snapdragon/.test(name)?"Qualcomm":"Intel";}
/* The generation a chip belongs to, read from its name. */
function benchGen(name){
  var m;
  if(m=name.match(/^(RTX|GTX) (\d\d?)\d\d\b/))return m[1]+" "+m[2]+(m[2].length===1?"00":"")+" series";
  if(m=name.match(/^Radeon RX (\d)\d{3}/))return "RX "+m[1]+"000 series";
  if(m=name.match(/^Radeon (\d)\d\dM/))return "Radeon "+m[1]+"00M";
  if(m=name.match(/^Intel Arc ([AB]?)(\d)/))return m[1]?"Arc "+m[1]+" series":"Arc "+m[2]+"00";
  if(m=name.match(/^Apple ([AM]\d+)/))return "Apple "+m[1];
  if(/^Ryzen AI/.test(name))return "Ryzen AI";
  if(m=name.match(/^Ryzen \d (?:PRO )?(\d)(\d{3})/))return "Ryzen "+m[1]+"000";
  if(/^Ryzen/.test(name))return "Ryzen 10 to 270";
  if(m=name.match(/^Core Ultra X?\d (\d)/))return "Core Ultra "+m[1]+"00";
  if(m=name.match(/^Core i\d-(1[0-4])\d{2,3}/))return "Core "+m[1]+"th gen";
  if(m=name.match(/^Core i\d-(\d)\d{3}/))return "Core "+m[1]+({2:"nd",3:"rd"}[m[1]]||"th")+" gen";
  if(/^Intel N\d/.test(name))return "Intel N series";if(/^GeForce MX/.test(name))return "GeForce MX";if(/^Radeon 80\d0S/.test(name))return "Radeon 8000S";
  if(/^Core \d/.test(name))return "Core 100 to 300";
  if(/^Snapdragon X2/.test(name))return "Snapdragon X2";if(/^Snapdragon/.test(name))return "Snapdragon X";
  return "Other";
}
/* The chip design behind a series, where the name settles it. Laptop processors mix designs inside one series, so they are left out. */
function benchDesign(name,kind){
  var m;
  if(m=name.match(/^RTX (\d\d)(\d\d)/))return name.indexOf("RTX 2050")===0?"Ampere":{20:"Turing",30:"Ampere",40:"Ada Lovelace",50:"Blackwell"}[m[1]]||"";
  if(m=name.match(/^Radeon RX (\d)\d{3}/))return {5:"RDNA 1",6:"RDNA 2",7:"RDNA 3",9:"RDNA 4"}[m[1]]||"";
  if(m=name.match(/^Intel Arc ([AB])\d{3}/))return m[1]==="B"?"Battlemage":"Alchemist";
  if(kind!=="desk")return "";
  if(m=name.match(/^Ryzen \d ([579])\d{3}/))return {5:"Zen 3",7:"Zen 4",9:"Zen 5"}[m[1]];
  if(/^Core Ultra \d 2\d\d/.test(name))return "Arrow Lake";
  return "";
}
/* How far a score can be trusted: how many computers, how closely they agree, and whether the chip has the main test version. */
function benchTrust(r){
  if(r.metric==="game")return r.tested?["High","Published game tests cover this part."]:["Low","BuildKit's estimate from parts with the same design. No published test of this one."];
  var spread=(r.hi-r.lo)/r.score,main=r.ver===0,n=runCount(r);
  if(r.tests>=50&&spread<=0.25&&main)return ["High",n+" that agree closely."];
  if(r.tests>=50||r.tests>=15&&spread<=0.45)return ["Medium",!main?n+", but on "+benchVersion(r)+" only.":spread>0.25?n+". Results vary from one computer to another.":"Only "+n+"."];
  return ["Low",r.tests<15?"Only "+n+".":"Only "+n+", and they vary widely."];
}
function benchRows(kind,metric){
  metric=metric==="game"&&hasPrices(kind)?"game":"render";
  if(!BM_CACHE)BM_CACHE={};var slot=kind+"|"+metric;if(BM_CACHE[slot])return BM_CACHE[slot];
  var d=benchData(),out=metric==="game"?gameRows(kind):renderRows(kind,d);
  out.sort(function(a,b){return (a.ver?1:0)-(b.ver?1:0)||b.score-a.score||a.name.localeCompare(b.name);});
  var counts=function(r){return !r.ver&&!fewRuns(r);},ranked=out.filter(counts).length,n=0;out.byName={};out.byKey={};
  out.forEach(function(r){r.rank=counts(r)?++n:null;r.of=ranked;r.gen=benchGen(r.name);r.valueFrom=hasPrices(kind)?r.from:r.items.reduce(function(m,x){return x.est||m!==null&&m<=x.price?m:x.price;},null);r.value=r.valueFrom?r.score/r.valueFrom*1000:null;r.design=benchDesign(r.name,kind);r.perWatt=r.watts?r.score/r.watts:null;out.byName[r.name]=r;out.byKey[r.key]=r;});
  return (BM_CACHE[slot]=out);
}
function renderRows(kind,d){
  var src=kind==="dgpu"?d.card:isGraphics(kind)?d.gpu:d.cpu,place=kind==="igpu"?"I":hasPrices(kind)?"D":"L",by={};
  Object.keys(src||{}).forEach(function(k){var v=src[k];if(v[5]!==place)return;
    by[k]={key:k,name:kind==="gpu"&&/^(RTX|GTX) \d{4}( Ti| \dGB)?$/.test(k)?k+" Laptop":k,kind:kind,metric:"render",brand:benchBrand(k),score:v[0],tests:v[1],lo:v[2],hi:v[3],ver:v[4],low:v[6]||0,items:[],from:null,listed:false,text:""};});
  if(hasPrices(kind)){
    (CAT[kind==="desk"?"cpu":"gpu"]||[]).forEach(function(c){
      var r=by[(kind==="desk"?d.parts:d.cards)[c.id]];if(!r)return;
      r.listed=true;r.cores=c.cores;r.threads=c.threads;r.watts=kind==="desk"?c.tdpPeak||c.tdpBase:c.tdp;if(c.pi){r.game=c.pi;r.tested=c.piBasis==="TESTED";}
      if(c.vram&&(r.vram=r.vram||[]).indexOf(c.vram)<0)r.vram.push(c.vram);
      if(c.priceBasis==="VERIFIED"){r.items.push({part:c.id,name:c.n,price:c.price});if(r.from===null||c.price<r.from)r.from=c.price;}
    });
  }else{
    (LAPTOPS||[]).forEach(function(L){
      var r=by[(d.laptops[L.id]||[])[isGraphics(kind)?0:1]];if(!r)return;
      var p=laptopBuyPrice(L);r.listed=true;r.text+=" "+L.brand+" "+L.modelName;
      if(kind==="gpu"&&L.vram&&(r.vram=r.vram||[]).indexOf(L.vram)<0)r.vram.push(L.vram);
      if(kind==="gpu"&&Number.isFinite(L.tgp)){r.tgp=r.tgp||[L.tgp,L.tgp];r.tgp=[Math.min(r.tgp[0],L.tgp),Math.max(r.tgp[1],L.tgp)];}
      if(p!==null)r.items.push({id:L.id,name:laptopFullName(L),price:p,est:laptopPriceIsEst(L)});
    });
  }
  return Object.keys(by).map(function(k){var r=by[k];r.items.sort(function(a,b){return a.price-b.price;});if(r.items.length){r.from=r.items[0].price;r.est=!!r.items[0].est;}return r;});
}
/* Desktop parts by gaming index. Cards with the same chip and memory share one row. */
function gameRows(kind){
  var by={},d=benchData();
  (CAT[kind==="desk"?"cpu":"gpu"]||[]).forEach(function(c){
    if(!c.pi||c.includedWithCpu)return;var name=kind==="desk"?c.n.replace(/^(AMD|Intel) /,"").replace(" with Radeon Graphics",""):gpuKind(c);
    var r=by[name]=by[name]||{key:name,name:name,kind:kind,metric:"game",brand:benchBrand(name),score:c.pi,game:c.pi,tested:c.piBasis==="TESTED",lo:c.pi,hi:c.pi,tests:0,ver:0,low:0,items:[],from:null,listed:true,text:"",cores:c.cores,threads:c.threads,watts:kind==="desk"?c.tdpPeak||c.tdpBase:c.tdp,vram:c.vram?[c.vram]:null,render:(kind==="desk"?d.parts:d.cards)[c.id]||null};
    if(c.piBasis==="TESTED")r.tested=true;
    if(c.priceBasis==="VERIFIED"){r.items.push({part:c.id,name:c.n,price:c.price});if(r.from===null||c.price<r.from)r.from=c.price;}
  });
  return Object.keys(by).map(function(k){by[k].items.sort(function(a,b){return a.price-b.price;});return by[k];});
}
function benchWords(q){return String(q||"").toLowerCase().split(/[\s-]+/).filter(Boolean);}
function benchFilter(rows,query,limit,brand,gen,mem,watt){
  var terms=benchWords(query);
  return rows.filter(function(r){
    if(brand&&brand!=="any"&&r.brand!==brand)return false;
    if(gen&&gen!=="any"&&r.gen!==gen)return false;
    if(Number(mem)&&!(r.vram||[]).some(function(v){return v>=Number(mem);}))return false;
    if(Number(watt)&&!(r.watts<=Number(watt)))return false;
    var name=r.name.toLowerCase().replace(/-/g," "),hay=(name+" "+r.brand+" "+r.text).toLowerCase().replace(/-/g," ");
    if(!terms.every(function(t){return hay.indexOf(t)>=0;}))return false;
    return !limit||limit==="all"||(r.from!==null&&(limit==="stock"||r.from<=Number(limit)));
  });
}
function benchSort(rows,sort){
  var big=1e12;
  return rows.slice().sort(function(a,b){
    if(sort==="price")return (a.from===null?big:a.from)-(b.from===null?big:b.from)||b.score-a.score;
    if(sort==="value")return (b.value||0)-(a.value||0)||b.score-a.score;
    if(sort==="watt")return (b.perWatt||0)-(a.perWatt||0)||b.score-a.score;
    return (a.ver?1:0)-(b.ver?1:0)||b.score-a.score;
  });
}
function benchBar(r,max,only){
  if(only)return "<span class='bm-track' aria-hidden='true'><span class='bm-bar' style='width:"+(only/max*100).toFixed(1)+"%'></span></span>";
  var pc=function(n){return (n/max*100).toFixed(1)+"%";};
  return "<span class='bm-track' aria-hidden='true'><span class='bm-bar"+(r.ver||r.metric==="game"&&!r.tested?" bm-soft":"")+"' style='width:"+pc(r.score)+"'></span>"+(r.metric==="game"?"":"<span class='bm-range' style='left:"+pc(r.lo)+";width:"+pc(Math.max(0,r.hi-r.lo))+"'></span>")+"</span>";
}
function benchStock(r){return r.from===null?(r.listed?"No price today":""):hasPrices(r.kind)?"from "+fmt(r.from):r.items.length+" laptop"+(r.items.length===1?"":"s")+" from "+estMoney(r.from,r.est);}
function benchVersion(r){return "Blender "+(benchData().versions[r.ver]||"4.5.0");}
function perThousand(r){return r.value>=100?Math.round(r.value):r.value.toFixed(r.value<10?2:1);}
/* Geekbench scores live on Geekbench: its terms do not allow copying them. Link to the chip's own page when it shows a score, otherwise to a search. */
function geekbenchPage(name,L){
  var g=benchData().geekbench||{cpu:{},laptops:{}},own=L&&g.laptops[L.id],chip=g.cpu[name];
  if(own)return {url:"https://browser.geekbench.com/"+own,direct:true,mac:null};
  if(chip)return {url:"https://browser.geekbench.com/"+chip[0],direct:true,mac:chip[1]||null};
  return {url:"https://browser.geekbench.com/search?q="+encodeURIComponent(String(name).replace(/^Core (?=i\d-)/,"")),direct:false,mac:null};
}
function geekbenchLink(name,text,L){var p=geekbenchPage(name,L),t=text||(p.direct?"See on Geekbench"+(p.mac?" ("+p.mac+")":""):"Search Geekbench");return "<a aria-label='"+esc(t+(name?" for "+name:"")+", opens in a new tab")+"' href='"+esc(p.url)+"' target='_blank' rel='noopener noreferrer'>"+esc(t)+" \u2197</a>";}
/* What a score means for someone buying a computer. */
function benchMeaning(r){
  if(r.metric==="game")return r.kind==="dgpu"?(r.score>=175?"Averages about 60 frames a second or more at 4K with top settings in published tests of new games.":r.score>=100?"Averages about 60 frames a second or more at 1440p with top settings in published tests of new games.":r.score>=68?"Averages about 60 frames a second or more at 1080p with top settings in published tests of new games.":"Below 60 frames a second at 1080p with top settings in new games. Turn settings down or use upscaling.")+(r.tested?"":" This card has no published test here, so treat it as a guide.")
    :"With a very fast graphics card at 1080p, this processor reaches about "+Math.round(r.score/2.51/5)*5+"% of the fastest gaming processor's speed. With a mid-range card you will see less difference.";
  var ref=isGraphics(r.kind)?{gpu:"RTX 4050",dgpu:"RTX 5060",igpu:"Radeon 780M"}[r.kind]:r.kind==="desk"?"Ryzen 5 5600":"Core i5-13420H",b=benchRow(r.kind,ref);
  if(!b||b===r||b.ver!==r.ver)return isGraphics(r.kind)?"A guide to speed in 3D rendering.":"A guide to speed in video export and 3D work.";
  return "A 3D render that takes 10 minutes on "+(/^[AEIOU]|^RTX|^RX/.test(b.name)?"an ":"a ")+b.name+" takes about "+benchMinutes(10*b.score/r.score)+" here.";
}
function benchDetails(r,limit){
  var all=benchRows(r.kind,r.metric),near=all.filter(function(x){return x!==r&&!x.ver===!r.ver;}).sort(function(a,b){return Math.abs(a.score-r.score)-Math.abs(b.score-r.score);}).slice(0,3),t=benchTrust(r),facts=[];
  if(r.metric==="game")facts.push(["Gaming index",benchScore(r.score)+(r.tested?"":" (estimate)")]);
  else if(!isGraphics(r.kind))facts.push(["Multi-core score",benchScore(r.score)],["Single-core score",null]);
  if(r.metric!=="game")facts.push([fewRuns(r)?"Lowest to highest":"Typical range",benchRange(r)]);
  facts.push(["Rank",r.rank?r.rank+" of "+r.of+" "+BM_WORD[r.kind]:r.ver?"Not ranked: tested on "+benchVersion(r):"Not ranked: only "+runCount(r)]);
  if(r.metric!=="game")facts.push(["Runs",runCount(r)+", "+benchVersion(r)]);
  facts.push(["Confidence",t[0]+". "+t[1]]);
  if(r.cores)facts.push(["Cores",r.cores+" cores, "+r.threads+" threads"]);
  if(r.vram)facts.push(["Graphics memory",r.vram.slice().sort(function(a,b){return a-b;}).join("GB or ")+"GB"]);
  if(r.watts)facts.push([r.kind==="desk"?"Rated peak power":"Rated board power",r.watts+"W"],["Points per watt",r.perWatt.toFixed(r.perWatt<10?2:1)]);
  if(r.tgp)facts.push(["Power in our laptops",r.tgp[0]===r.tgp[1]?r.tgp[0]+"W":r.tgp[0]+"W to "+r.tgp[1]+"W"]);
  if(r.design)facts.push(["Design",r.design]);
  if(r.value)facts.push(["Points per \u20B91,000"+(hasPrices(r.kind)?"":" of the cheapest laptop"),perThousand(r)]);
  facts.push(["Similar speed",near.map(function(x){return x.name;}).join(", ")]);
  var items=r.items.filter(function(x){return !limit||limit==="stock"||limit==="all"||x.price<=Number(limit);});
  return "<div class='bm-more-info'><p class='bm-mean'>"+esc(benchMeaning(r))+"</p><dl class='bm-facts'>"+facts.map(function(f){return "<div><dt>"+esc(f[0])+"</dt><dd>"+(f[1]===null?geekbenchLink(r.key):esc(f[1]))+"</dd></div>";}).join("")+"</dl>"+
    (r.low?"<p class='bm-note'>"+r.low+" run"+(r.low===1?" was":"s were")+" left out for scoring under 40% of the middle result. That usually means a computer on battery or stuck in a low-power state.</p>":"")+
    "<div class='bm-acts'><button type='button' class='bm-link' data-bmvs='"+esc(r.name)+"'>Compare with another chip</button></div>"+
    (items.length?"<h4>"+(hasPrices(r.kind)?"In stock today":"Cheapest laptops in stock")+"</h4><ul class='bm-laps'>"+items.slice(0,6).map(function(x){return "<li>"+(x.id?"<button type='button' data-bmlap='"+esc(x.id)+"'>"+esc(x.name)+"</button>":"<button type='button' data-bmpart='"+esc(x.part)+"'>"+esc(x.name)+"</button>")+"<b>"+estMoney(x.price,x.est)+"</b></li>";}).join("")+(items.length>6?"<li>And "+(items.length-6)+" more at higher prices.</li>":"")+"</ul>":"")+"</div>";
}
/* The chips a comparison box can hold: everything measured on the same scale. */
function benchPool(kind){
  if(BM_METRIC==="game"&&hasPrices(kind))return benchRows(kind,"game");
  var fam=isGraphics(kind)?["dgpu","gpu","igpu"]:["cpu","desk"];
  return fam.sort(function(a,b){return (b===kind)-(a===kind);}).reduce(function(l,k){return l.concat(benchRows(k,"render"));},[]);
}
var BM_GROUP={cpu:" laptop processors",desk:" desktop processors",gpu:" laptop graphics",dgpu:" desktop graphics cards",igpu:" built-in graphics"};
function benchMenuGroups(kind,query){
  var words=benchWords(query),groups={},order=[];
  benchPool(kind).forEach(function(r){
    var name=r.name.toLowerCase().replace(/-/g," ");if(!words.every(function(w){return name.indexOf(w)>=0;}))return;
    var g=r.brand+BM_GROUP[r.kind];
    if(!groups[g]){groups[g]=[];order.push({label:g,own:r.kind===kind,at:(isGraphics(kind)?["NVIDIA","AMD","Intel","Apple"]:["Intel","AMD","Apple","Qualcomm"]).indexOf(r.brand)});}groups[g].push(r);
  });
  return order.sort(function(a,b){return b.own-a.own||a.at-b.at;}).map(function(g){return {label:g.label,rows:groups[g.label]};});
}
function pickKey(){return BM_KIND+(BM_METRIC==="game"?"|game":"");}
/* ---------- Searchable pickers ----------
   One menu for the chip boxes (bmA to bmD) and the comparison boxes (cmpA to cmpD). */
var MENUS={
  bm:{groups:function(q){return benchMenuGroups(BM_KIND,q).map(function(g){return {label:g.label,rows:g.rows.map(function(r){return {v:r.name,t:r.name,s:[r.ver?"Tested on "+benchVersion(r)+", not ranked":"",fewRuns(r)?"Only "+runCount(r):""].filter(Boolean).join(". "),x:benchScore(r.score)};})};});},
    none:function(){return "Try a shorter name, such as "+(isGraphics(BM_KIND)?"4060 or 9070":"13420H or 9600X")+".";},
    now:function(id){return byId(id).value.trim();},was:function(id){var t=byId(id).value.trim();return !t||benchFind(t,BM_KIND)?t:BM_PICK[pickKey()][BM_IDS.indexOf(id)]||"";},
    typed:function(id){if(benchFind(byId(id).value,BM_KIND))renderVersus();},pick:function(id,v){byId(id).value=v;},done:function(){renderVersus();}},
  cmp:{groups:function(q){return compareGroups(q);},none:function(){return "Try a brand, a model or a chip, such as Victus or RTX 5060.";},
    now:function(id){return cmpSlots[CMP_IDS.indexOf(id)];},was:function(id){return compareName(cmpSlots[CMP_IDS.indexOf(id)]);},
    typed:function(){},pick:function(id,v){cmpSlots[CMP_IDS.indexOf(id)]=v;},done:function(id){byId(id).value=compareName(cmpSlots[CMP_IDS.indexOf(id)]);byId(id).closest(".bm-slot").querySelector(".bm-x").hidden=!cmpSlots[CMP_IDS.indexOf(id)];updateCompare();}}
};
function menuFor(id){return MENUS[id.slice(0,3)==="cmp"?"cmp":id.slice(0,2)==="gm"?"gm":"bm"];}
function comboMarkup(id,label,hint){
  return "<div class='bm-slot'><label for='"+id+"'>"+esc(label)+"</label><div class='bm-combo'><input id='"+id+"' role='combobox' aria-autocomplete='list' aria-expanded='false' aria-controls='"+id+"Menu' autocomplete='off' autocapitalize='off' spellcheck='false' placeholder='"+esc(hint)+"'><button type='button' class='bm-open' tabindex='-1' data-bmopen='"+id+"' aria-label='Show the list for "+esc(label.toLowerCase())+"' aria-expanded='false' aria-controls='"+id+"Menu'><svg viewBox='0 0 14 14' aria-hidden='true'><path d='M2 4.5l5 5 5-5' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></svg></button><div class='bm-menu' tabindex='-1' id='"+id+"Menu' role='listbox' aria-label='"+esc(label)+"' hidden></div></div><button type='button' class='bm-x' data-bmx='"+id+"' aria-label='Remove "+esc(label.toLowerCase())+"' hidden>Remove</button></div>";
}
function openBenchMenu(id,query){
  var input=byId(id),menu=byId(id+"Menu"),src=menuFor(id),n=0,now=src.now(id);
  if(BM_MENU&&BM_MENU.id!==id)closeBenchMenu();
  if(!BM_MENU)BM_MENU={id:id,was:src.was(id),at:-1};
  BM_MENU.at=-1;
  menu.innerHTML=src.groups(query).map(function(g){
    return "<div role='group' aria-label='"+esc(g.label)+"'><div class='bm-group' aria-hidden='true'>"+esc(g.label)+"</div>"+g.rows.map(function(r){
      return "<div class='bm-opt' role='option' id='"+id+"Opt"+(n++)+"' data-bmpick='"+esc(r.v)+"' aria-selected='"+(r.v===now)+"'><span>"+esc(r.t)+(r.s?"<small>"+esc(r.s)+"</small>":"")+"</span><span>"+esc(r.x)+"</span></div>";}).join("")+"</div>";
  }).join("")||"<p class='bm-none'>Nothing matches \u201C"+esc(String(query).trim())+"\u201D. "+src.none()+"</p>";
  menu.hidden=false;
  [input,document.querySelector("[data-bmopen='"+id+"']")].forEach(function(x){x.setAttribute("aria-expanded","true");});
  input.removeAttribute("aria-activedescendant");menu.scrollTop=0;
  var opts=menu.querySelectorAll(".bm-opt"),sel=menu.querySelector("[aria-selected=true]");
  if(query)moveBenchMenu(0);else if(sel){moveBenchMenu(Array.prototype.indexOf.call(opts,sel));menu.scrollTop+=sel.getBoundingClientRect().top-menu.getBoundingClientRect().top-menu.clientHeight/2;}
}
/* Keep the highlighted chip in view by scrolling the menu only, never the page. */
function moveBenchMenu(to){
  if(!BM_MENU)return;var id=BM_MENU.id,menu=byId(id+"Menu"),opts=menu.querySelectorAll(".bm-opt");if(!opts.length)return;
  to=Math.max(0,Math.min(opts.length-1,to));if(opts[BM_MENU.at])opts[BM_MENU.at].classList.remove("on");
  var o=opts[to],m=menu.getBoundingClientRect(),r=o.getBoundingClientRect(),head=38;o.classList.add("on");BM_MENU.at=to;
  if(r.top<m.top+head)menu.scrollTop-=m.top+head-r.top;else if(r.bottom>m.bottom-4)menu.scrollTop+=r.bottom-m.bottom+4;
  byId(id).setAttribute("aria-activedescendant",o.id);
}
function closeBenchMenu(restore){
  if(!BM_MENU)return;var id=BM_MENU.id,input=byId(id);if(restore)input.value=BM_MENU.was;BM_MENU=null;
  byId(id+"Menu").hidden=true;byId(id+"Menu").innerHTML="";input.removeAttribute("aria-activedescendant");
  [input,document.querySelector("[data-bmopen='"+id+"']")].forEach(function(x){x.setAttribute("aria-expanded","false");});
}
function pickBench(value){var id=BM_MENU.id,src=menuFor(id);src.pick(id,value);closeBenchMenu();src.done(id);}
function bindBenchMenu(id){
  var input=byId(id),button=document.querySelector("[data-bmopen='"+id+"']"),menu=byId(id+"Menu"),box=input.parentNode;
  var isOpen=function(){return Boolean(BM_MENU&&BM_MENU.id===id);};
  input.addEventListener("focus",function(){input.select();if(!isOpen())openBenchMenu(id,"");});
  input.addEventListener("click",function(){if(!isOpen())openBenchMenu(id,"");});
  input.addEventListener("input",function(){openBenchMenu(id,input.value);menuFor(id).typed(id);});
  /* The arrow opens the list without focusing the box, so no keyboard covers it on a phone. */
  button.addEventListener("mousedown",function(e){e.preventDefault();});
  button.addEventListener("click",function(){if(isOpen())closeBenchMenu();else openBenchMenu(id,"");});
  menu.addEventListener("mousedown",function(e){e.preventDefault();});
  menu.addEventListener("click",function(e){var o=e.target.closest("[data-bmpick]");if(o)pickBench(o.dataset.bmpick);});
  box.addEventListener("keydown",function(e){
    var k=e.key,on=isOpen();
    if(k==="ArrowDown"||k==="ArrowUp"){e.preventDefault();if(!on)openBenchMenu(id,"");else moveBenchMenu(BM_MENU.at+(k==="ArrowDown"?1:-1));}
    else if((k==="PageDown"||k==="PageUp")&&on){e.preventDefault();moveBenchMenu(BM_MENU.at+(k==="PageDown"?8:-8));}
    else if(k==="Enter"&&on){var o=menu.querySelectorAll(".bm-opt")[BM_MENU.at];if(o){e.preventDefault();pickBench(o.dataset.bmpick);}}
    else if(k==="Escape"&&on){e.preventDefault();e.stopPropagation();closeBenchMenu(true);menuFor(id).done(id);}
  });
  box.addEventListener("focusout",function(e){if(isOpen()&&!box.contains(e.relatedTarget)){closeBenchMenu();menuFor(id).done(id);}});
}
function benchFind(text,kind){
  var pool=benchPool(kind),t=benchWords(text).join(" ");if(!t)return null;
  var name=function(r){return r.name.toLowerCase().replace(/-/g," ");};
  var hit=pool.filter(function(r){return name(r)===t;});if(hit.length)return hit[0];
  hit=pool.filter(function(r){return name(r).slice(-t.length-1)===" "+t;});if(hit.length===1)return hit[0];
  hit=pool.filter(function(r){return benchWords(t).every(function(w){return name(r).indexOf(w)>=0;});});return hit.length===1?hit[0]:null;
}
function benchMinutes(m){var s=Math.round(m*60/5)*5,a=Math.floor(s/60),b=s%60;return a>=60?(a/60).toFixed(1)+" hours":a?a+" min"+(b?" "+b+" sec":""):b+" sec";}
function andList(l){return l.length<2?l.join(""):l.slice(0,-1).join(", ")+" and "+l[l.length-1];}
function benchVersus(list){
  list=list.filter(function(r,i){return list.indexOf(r)===i;});
  if(list.length<2)return "<p class='bm-vs-say'>Pick two different chips.</p>";
  var game=list[0].metric==="game",main=list.filter(function(r){return r.ver===list[0].ver;}),odd=list.filter(function(r){return r.ver!==list[0].ver;}),by=main.slice().sort(function(a,b){return b.score-a.score;}),fast=by[0],slow=by[by.length-1],max=by.reduce(function(m,r){return Math.max(m,r.hi,r.score);},0),gpu=isGraphics(fast.kind),mixed=gpu&&!game&&by.some(function(r){return r.brand!==fast.brand;});
  var ahead=function(a,b){return Math.round((a.score/b.score-1)*100);},say;
  if(by.length<2)say="These chips were tested on different Blender versions, so their scores can't be compared.";
  else if(by.length===2){
    var gap=ahead(fast,slow);
    say=gap<5?"<b>About the same speed.</b> "+(game?"You would not notice the difference.":"The cooling in each computer will matter more than the chip."):"<b>"+esc(fast.name)+" is "+gap+"% faster"+(game?" in games":"")+".</b> "+(game?"":"A render that takes 10 minutes on "+esc(slow.name)+" takes about "+benchMinutes(10*slow.score/fast.score)+" on "+esc(fast.name)+"."+(slow.hi>=fast.lo?" Their typical ranges overlap, so a well-cooled "+esc(slow.name)+" can match a poorly cooled "+esc(fast.name)+".":""));
  }else say="<b>"+esc(fast.name)+" is the fastest"+(game?" in games":"")+".</b> It is "+andList(by.slice(1).map(function(r){return ahead(fast,r)+"% ahead of "+esc(r.name);}))+".";
  if(odd.length&&by.length>1)say+=" "+andList(odd.map(function(r){return esc(r.name);}))+(odd.length===1?" was":" were")+" only tested on "+(odd.length===1?benchVersion(odd[0]):"other Blender versions")+", so "+(odd.length===1?"it is":"they are")+" not compared here.";
  var thin=by.length>1?by.filter(fewRuns):[];if(thin.length)say+=" "+andList(thin.map(function(r){return esc(r.name)+" has only "+runCount(r);}))+", so treat "+(thin.length===1?"its score":"those scores")+" as a rough guide.";
  if(mixed)say+=" This test favours NVIDIA, so across brands use it for 3D rendering only."+(by.every(function(r){return r.kind==="dgpu";})?" For games, switch to the game ranking above.":"");
  if(game&&fast.kind==="desk")say+=" The gap shrinks with a mid-range graphics card or at 1440p and 4K.";
  var bar=function(r){return "<div class='bm-vs-row'><span class='bm-name'>"+esc(r.name)+"</span>"+benchBar(r,max)+"<span class='bm-score'>"+benchScore(r.score)+(r===slow?"":"<small>+"+ahead(r,slow)+"%</small>")+"</span></div>";};
  var row=function(name,get){var v=list.map(get);return v.some(function(x){return x!==null&&x!==undefined&&x!=="";})?[[name].concat(v.map(function(x){return x===null||x===undefined||x===""?"Not known":x;}))]:[];};
  var rows=[].concat(game?[]:row("Typical range",benchRange),game?[]:row("Runs",function(r){return runCount(r)+", "+benchVersion(r);}),row("Confidence",function(r){return benchTrust(r)[0];}),row("Rank",function(r){return r.rank?r.rank+" of "+r.of+" "+BM_WORD[r.kind]:"Not ranked";}),
    row("Cores",function(r){return r.cores?r.cores+" cores, "+r.threads+" threads":null;}),row("Graphics memory",function(r){return r.vram?r.vram.slice().sort(function(a,b){return a-b;}).join("GB or ")+"GB":null;}),row("Design",function(r){return r.design||null;}),row("Rated power",function(r){return r.watts?r.watts+"W":r.tgp?r.tgp[0]+"W to "+r.tgp[1]+"W in our laptops":null;}),
    row("Price today",function(r){return benchStock(r)||null;}),row("Points per \u20B91,000",function(r){return r.value&&hasPrices(r.kind)?String(perThousand(r)):null;}),row("Points per watt",function(r){return r.perWatt?r.perWatt.toFixed(r.perWatt<10?2:1):null;}));
  return "<p class='bm-vs-say'>"+say+"</p>"+(by.length>1?"<p class='bm-vs-k'>"+(game?"Gaming index <span>RTX 5060 is 100. Not a frame rate.</span>":gpu?"3D rendering score <span>higher is faster</span>":"Multi-core score <span>all cores together, for video and 3D work</span>")+"</p>"+by.map(bar).join(""):"")+
    (gpu||game?"":"<p class='bm-vs-k'>Single-core score <span>one core, for browsing, documents and most games</span></p>"+list.map(function(r){return "<div class='bm-vs-sc'><span class='bm-name'>"+esc(r.name)+"</span>"+geekbenchLink(r.key)+"</div>";}).join(""))+
    "<details class='bm-vs-d'"+(window.matchMedia&&window.matchMedia("(max-width:700px)").matches?"":" open")+"><summary>All details</summary><div class='bm-vs-scroll'><table class='bm-vs-t'><thead><tr><td></td>"+list.map(function(r){return "<th scope='col'>"+esc(r.name)+"</th>";}).join("")+"</tr></thead><tbody>"+rows.map(function(r){return "<tr><th scope='row'>"+esc(r[0])+"</th>"+r.slice(1).map(function(c){return "<td>"+esc(c)+"</td>";}).join("")+"</tr>";}).join("")+"</tbody></table></div></details>"+
    "<div class='bm-acts'><button type='button' class='bm-link' id='bmShare'>Copy a link to this comparison</button></div>";
}
function labHash(){return "lab="+BM_KIND+(BM_METRIC==="game"?"&m=game":"")+"&c="+BM_PICK[pickKey()].map(encodeURIComponent).join("~");}
function openLab(params){
  var kind=params.get("lab");if(!BM_WORD[kind])return;
  BM_READY=true;BM_KIND=kind;if(hasPrices(kind))BM_METRICS[kind]=params.get("m")==="game"?"game":"render";BM_METRIC=hasPrices(kind)?BM_METRICS[kind]:"render";
  var names=String(params.get("c")||"").split("~").map(function(n){var r=benchFind(sanitizeSearch(n),kind);return r&&r.name;}).filter(Boolean).slice(0,4);
  if(names.length>1)BM_PICK[pickKey()]=names;
  if(LAB_VIEW!=="chips")setLabView("chips");setBenchKind(kind);
}
function renderVersus(){
  var out=byId("bmVsOut");if(!out||!CAT)return;
  var boxes=BM_IDS.map(byId).filter(function(b){return b&&!b.closest(".bm-slot").hidden;}),found=boxes.map(function(b){return benchFind(b.value,BM_KIND);}),good=found.filter(Boolean);
  if(good.length>1){BM_PICK[pickKey()]=good.map(function(r){return r.name;});out.innerHTML=benchVersus(good);if(window.bkVersus)window.bkVersus();}
  else{
    var miss=boxes.filter(function(b,i){return b.value.trim()&&!found[i];}).map(function(b){return "\u201C"+b.value.trim()+"\u201D";});
    out.innerHTML="<p class='bm-vs-say'>"+(miss.length?"No single chip matches "+esc(miss.join(" and "))+". Pick one from the list.":"Choose two chips to compare them.")+"</p>";
  }
  byId("bmAdd").hidden=boxes.length>=4;boxes.forEach(function(b){b.closest(".bm-slot").querySelector(".bm-x").hidden=boxes.length<3;});
}
/* Show as many boxes as there are chips to compare, never fewer than two. */
function fillVersus(){
  var pick=BM_PICK[pickKey()];
  BM_IDS.forEach(function(id,i){var box=byId(id).closest(".bm-slot");byId(id).value=pick[i]||"";box.hidden=i>1&&!pick[i];});
}
function setBenchKind(kind){
  BM_KIND=kind;BM_METRIC=hasPrices(kind)?BM_METRICS[kind]:"render";BM_SHOWN=25;byId("bmSearch").value="";byId("bmPrice").innerHTML="";
  byId("bmMetric").hidden=!hasPrices(kind);document.querySelectorAll("[data-bmm]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.bmm===BM_METRIC));});
  closeBenchMenu();fillVersus();renderVersus();renderBenchmarks();
}
function renderBenchmarks(){
  var list=byId("bmList");if(!list||!CAT)return;
  if(LAB_VIEW==="games"){renderGames();return;}
  if(!BM_READY){BM_READY=true;setBenchKind(BM_KIND);return;}
  var kind=BM_KIND,priced=hasPrices(kind),game=BM_METRIC==="game",rows=benchRows(kind,BM_METRIC),sel=byId("bmPrice"),brand=byId("bmBrand"),gen=byId("bmGen"),sort=byId("bmSort"),mem=byId("bmMem"),watt=byId("bmWatt");
  if(!sel.innerHTML){
    var steps=kind==="desk"?[10000,20000,30000,50000]:kind==="dgpu"?[30000,50000,75000,100000,150000]:[50000,75000,100000,150000,200000],brands={},gens={};
    rows.forEach(function(r){brands[r.brand]=1;gens[r.gen]=(gens[r.gen]||0)+1;});
    sel.innerHTML="<option value='all'>All chips</option><option value='stock'>In stock now</option>"+steps.map(function(n){return "<option value='"+n+"'>In stock up to "+fmt(n)+"</option>";}).join("");
    brand.innerHTML="<option value='any'>All brands</option>"+Object.keys(brands).sort().map(function(b){return "<option>"+b+"</option>";}).join("");
    gen.innerHTML="<option value='any'>All generations</option>"+Object.keys(gens).sort(function(a,b){return a.localeCompare(b,"en",{numeric:true});}).map(function(b){var d=rows.filter(function(r){return r.gen===b;}).map(function(r){return r.design;}).filter(function(x,i,a){return x&&a.indexOf(x)===i;});return "<option value='"+esc(b)+"'>"+esc(b)+(d.length===1?" ("+d[0]+")":"")+"</option>";}).join("");
    var sizes=[6,8,12,16].filter(function(n){var k=rows.filter(function(r){return (r.vram||[]).some(function(v){return v>=n;});}).length;return k&&k<rows.length;});byId("bmMemBox").hidden=!(kind==="gpu"||kind==="dgpu")||!sizes.length;
    mem.innerHTML="<option value='any'>Any amount</option>"+sizes.map(function(n){return "<option value='"+n+"'>"+n+"GB or more</option>";}).join("");
    byId("bmWattBox").hidden=!priced;byId("bmMemBox").parentNode.dataset.n=5+(byId("bmMemBox").hidden?0:1)+(priced?1:0);watt.innerHTML="<option value='any'>Any power</option>"+(kind==="desk"?[100,150,200]:[150,200,250,300]).map(function(n){return "<option value='"+n+"'>Up to "+n+"W</option>";}).join("");
    sort.innerHTML="<option value='score'>Fastest</option><option value='price'>Lowest price</option>"+"<option value='value'>Speed per rupee</option>"+(priced?"<option value='watt'>Speed per watt</option>":"");
  }
  document.querySelectorAll("[data-bm]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.bm===kind));});
  byId("bmListTitle").textContent=game?(kind==="desk"?"Desktop processors for games":"Desktop graphics cards for games"):"All "+BM_WORD[kind];
  byId("bmSearch").placeholder=priced?"Chip name":"Chip or laptop name";
  var limit=sel.value,show=benchSort(benchFilter(rows,byId("bmSearch").value,limit,brand.value,gen.value,byId("bmMemBox").hidden?"any":mem.value,byId("bmWattBox").hidden?"any":watt.value),sort.value);
  if(sort.value==="value")show=show.filter(function(r){return r.value;});if(sort.value==="watt")show=show.filter(function(r){return r.perWatt;});
  var total=show.length,by=sort.value==="value"?"value":sort.value==="watt"?"perWatt":null,max=show.reduce(function(m,r){return by?Math.max(m,r[by]):Math.max(m,r.hi,r.score);},0),two=function(n){return n>=100?String(Math.round(n)):n.toFixed(n<10?2:1);};show=show.slice(0,BM_SHOWN);
  var unit=by==="value"?"points for each \u20B91,000":"points for each watt";
  byId("bmCount").textContent=total?(total>show.length?"Showing "+show.length+" of "+total+" chips. ":total+(total===1?" chip. ":" chips. "))+(by?"Bars show "+unit+(by==="perWatt"?" of rated power.":priced?" at today's lowest price.":" of the cheapest laptop with the chip, at a confirmed price. That price pays for the whole laptop."):game?"RTX 5060 is 100. Paler bars are BuildKit estimates.":"Thick bar: middle score. Thin line: where half of all results fall."):"No chip matches. Try a shorter name, another brand or a higher price.";
  list.innerHTML=show.map(function(r){
    var stock=by==="value"&&!priced?"laptops from "+fmt(r.valueFrom):benchStock(r),sub=(by?"Score "+benchScore(r.score)+(by==="perWatt"?", "+r.watts+"W":""):game?(r.tested?"Backed by published tests":"Estimate"):benchSpan(r).charAt(0).toUpperCase()+benchSpan(r).slice(1))+(stock?" \u00B7 "+stock:"")+(r.ver?" \u00B7 "+benchVersion(r)+", not ranked":"");
    return "<details class='bm-row' data-bmname='"+esc(r.name)+"'><summary><span class='bm-name'>"+esc(r.name)+"<span class='bm-sub'>"+esc(sub)+"</span></span>"+benchBar(r,max,by&&r[by])+"<span class='bm-score'><span class='sr-only'>"+(by?unit+" ":"Score ")+"</span>"+(by?two(r[by]):benchScore(r.score))+"</span></summary></details>";
  }).join("");
  byId("bmMore").hidden=total<=show.length;
  if(window.bkBars)window.bkBars();
  renderScatter(kind,rows);byId("bmNotes").innerHTML=benchNotes(kind,game,rows);
}
/* Price against speed for parts with a confirmed price. Drawn at the width it is shown, so the text keeps its size on a phone. */
function renderScatter(kind,rows){
  var box=byId("bmPlot"),host=byId("bmPlotSvg"),pts=rows.filter(function(r){return r.from!==null&&!r.ver;}).sort(function(a,b){return a.from-b.from||b.score-a.score;});
  box.hidden=!hasPrices(kind)||pts.length<4;if(box.hidden)return;
  var W=Math.max(300,Math.min(860,host.clientWidth||720)),small=W<520,H=small?300:400,L=46,R=14,T=16,B=46,nice=function(v){var p=Math.pow(10,Math.floor(Math.log10(v))),n=v/p;return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p;};
  var hiX=pts[pts.length-1].from,hiY=pts.reduce(function(m,r){return Math.max(m,r.score);},0),sx=nice(hiX/(small?3:5)),sy=nice(hiY/4),X=hiX*1.06,Y=Math.ceil(hiY*1.04/sy)*sy;
  var x=function(v){return L+v/X*(W-L-R);},y=function(v){return H-B-v/Y*(H-T-B);},best=0,svg="",names="",boxes=[];
  for(var a=0;a<=Y+1;a+=sy)svg+="<line x1='"+L+"' x2='"+(W-R)+"' y1='"+y(a)+"' y2='"+y(a)+"' class='pl-grid'/><text x='"+(L-8)+"' y='"+(y(a)+4)+"' text-anchor='end'>"+benchScore(a)+"</text>";
  for(var b=0;b<=X;b+=sx)svg+="<text x='"+x(b)+"' y='"+(H-B+20)+"' text-anchor='middle'>"+(b?shortBudget(b):"\u20B90")+"</text>";
  pts.forEach(function(r){r.front=r.score>best;if(r.front)best=r.score;r.px=x(r.from);r.py=y(r.score);boxes.push([r.px-7,r.py-7,14,14]);});
  svg+="<path class='pl-line' d='"+pts.filter(function(r){return r.front;}).map(function(r,i){return (i?"L":"M")+r.px.toFixed(1)+" "+r.py.toFixed(1);}).join("")+"'/>";
  pts.forEach(function(r){svg+="<g class='pl-dot"+(r.front?" on":"")+"' tabindex='0' role='button' data-dot='"+esc(r.name)+"' aria-label='"+esc(r.name+", "+fmt(r.from)+", score "+benchScore(r.score))+"'><circle class='pl-hit' cx='"+r.px.toFixed(1)+"' cy='"+r.py.toFixed(1)+"' r='16'/><circle class='pl-mark' cx='"+r.px.toFixed(1)+"' cy='"+r.py.toFixed(1)+"' r='6'/></g>";});
  /* The line itself is an obstacle too. */
  pts.filter(function(r){return r.front;}).forEach(function(r,i,f){var n=f[i+1];if(!n)return;for(var k=1,m=Math.max(2,Math.round(Math.hypot(n.px-r.px,n.py-r.py)/8));k<m;k++)boxes.push([r.px+(n.px-r.px)*k/m-2,r.py+(n.py-r.py)*k/m-2,4,4]);});
  /* Name a part only where the name fits without touching a dot or another name. The dots carry the rest. */
  pts.filter(function(r){return r.front;}).reverse().forEach(function(r){
    var t=r.name.replace(/^Radeon |^Ryzen \d |^Core Ultra \d /,""),w=t.length*6.9;
    [[r.px+9,r.py+17,"start"],[r.px-9,r.py-9,"end"],[r.px,r.py-12,"middle"],[r.px+4,r.py+22,"end"],[r.px+11,r.py-9,"start"]].some(function(p){
      var bx=p[2]==="end"?p[0]-w:p[2]==="middle"?p[0]-w/2:p[0],by=p[1]-11;if(bx<L||bx+w>W||boxes.some(function(q){return bx<q[0]+q[2]&&q[0]<bx+w&&by<q[1]+q[3]&&q[1]<by+14;}))return false;
      boxes.push([bx,by,w,14]);names+="<text class='pl-name' x='"+p[0].toFixed(1)+"' y='"+p[1].toFixed(1)+"' text-anchor='"+p[2]+"'>"+esc(t)+"</text>";return true;});
  });
  host.innerHTML="<svg viewBox='0 0 "+W+" "+H+"' width='"+W+"' height='"+H+"' role='group' aria-label='Price against speed'>"+svg+names+"<text x='"+(L+(W-L-R)/2)+"' y='"+(H-6)+"' text-anchor='middle'>Lowest price today</text></svg>";
  byId("bmPlotSay").textContent="Select a dot to see the part.";
}
function plotSay(name){var r=benchRows(BM_KIND,BM_METRIC).byName[name];if(!r)return;byId("bmPlotSay").innerHTML="<b>"+esc(r.name)+"</b>, "+fmt(r.from)+", score "+benchScore(r.score)+", "+perThousand(r)+" points per \u20B91,000."+(r.front?" Nothing cheaper here is faster.":"");}
function benchNotes(kind,game,rows){
  var d=benchData(),odd=rows.filter(function(r){return r.ver;}).length,c=d.cleaning||{};
  if(game)return "<h3>Where these numbers come from</h3><p>This is BuildKit's gaming index, where an RTX 5060 is 100. It is not a frame rate. BuildKit sets it from the order and gaps in published tests, rounds it, and marks parts nobody has tested as estimates.</p>"+
    "<ul class='mini-list'><li>Graphics cards: <a href='https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html' target='_blank' rel='noopener noreferrer'>Tom's Hardware GPU tests \u2197</a>, June 2026. 11 games at top settings without upscaling, on a Ryzen 7 9800X3D.</li><li>Processors: <a href='https://www.tomshardware.com/reviews/cpu-hierarchy,4312.html' target='_blank' rel='noopener noreferrer'>Tom's Hardware CPU tests \u2197</a>, October 2026. 17 games at 1080p on an RTX 5090.</li></ul><p>Open those pages for frame rates in each game.</p>";
  return "<h3>What this score tells you</h3>"+(isGraphics(kind)
    ?"<p>It measures 3D rendering in Blender. The test favours NVIDIA chips, so use it to compare one RTX chip with another, or cards you will render on. "+(kind==="dgpu"?"For games, switch to the game ranking. ":"")+"</p>"
    :"<p>This test uses every core at once, like video export or 3D work. Browsing, documents and most games depend more on the speed of a single core. For that, open a chip and follow the single-core link to Geekbench.</p>")+
    (kind==="gpu"||kind==="cpu"||kind==="igpu"?"<p>These are chip averages, not tests of one laptop. The same chip can be faster or slower in different laptops, because each maker sets its own power limit and cooling. More watts usually means more speed, but not in step.</p>":"")+
    (kind==="dgpu"?"<p>The RTX 3050 is missing because its 6GB and 8GB versions report the same name. Cards older than the RTX 30 series are missing because laptop chips used the same names.</p>":"")+
    "<details class='bm-method'><summary>How the scores are made</summary><ul class='mini-list'><li>Source: <a href='https://opendata.blender.org/' target='_blank' rel='noopener noreferrer'>Blender Open Data \u2197</a>, free to reuse (CC0), read on "+esc(snapshotDateLabel(d.readOn))+". Volunteers run the test on their own computers.</li><li>The score is samples per minute, added over three scenes.</li><li>Each score uses one exact Blender version, never a mix. Almost all use "+benchVersion({ver:0})+"."+(odd?" "+odd+" chips here had too few runs on it. They show another version and are not ranked.":"")+"</li><li>The number shown is the middle result. The typical range holds the middle half of all results.</li><li>Runs under 40% of a chip's middle result are left out as low-power or faulty"+(c.lowRunsLeftOut?" ("+c.lowRunsLeftOut.toLocaleString("en-IN")+" of "+c.runsRead.toLocaleString("en-IN")+" runs)":"")+". Copies of the same run count once.</li><li>A chip with fewer than five runs keeps its score, but it says how many runs there are and gets no rank. Treat it as a rough guide.</li></ul></details>";
}
/* Why this laptop can differ from the chip's average. */
function laptopPowerNote(L,r){
  if(!r||r.kind!=="gpu")return "";
  if(!Number.isFinite(L.tgp))return "The maker's graphics power limit for this laptop is not in our records. Ask for it: the same chip can run at very different power.";
  if(!r.tgp||r.tgp[0]===r.tgp[1])return "This laptop gives the chip up to "+L.tgp+"W.";
  return "This laptop gives the chip up to "+L.tgp+"W. Others in our list give it "+r.tgp[0]+"W to "+r.tgp[1]+"W"+(L.tgp===r.tgp[1]?", so this is at the top end":L.tgp===r.tgp[0]?", so expect it below the average":"")+". Speed does not rise in step with watts, and cooling matters too.";
}
/* What is known, and what is not, about the things that make one laptop faster than another with the same chips.
   Nothing here turns watts into speed: the gain differs from game to game and from laptop to laptop. */
function laptopSpeedFacts(L){
  var chip=laptopBench(L).gpu,gpu=Boolean(L.vram||chip&&chip.kind==="gpu"),apple=/^Apple/.test(String(L.cpu||"")),known=[],miss=[];
  if(gpu){
    if(Number.isFinite(L.tgp))known.push(["Graphics power",laptopPowerNote(L,chip)||"Up to "+L.tgp+"W."]);else miss.push("the graphics power limit in watts");
    if(L.vram&&L.vram<8)known.push(["Graphics memory",L.vram+"GB. Cyberpunk 2077's maker asks for 8GB at high settings."]);
    miss.push("a MUX switch (it lets the graphics chip drive the screen directly)");
  }
  if(L.ramGB&&!apple)miss.push("one memory stick or two");
  miss.push("the processor's power limit","how much it slows down in long sessions");
  var t=laptopGameTests(L)[0],top=t&&t.rows.filter(function(r){return r.lo;})[0];
  return {known:known,miss:miss,spread:top?{game:gameById(t.game),row:top,url:t.url}:null};
}
/* A cheaper laptop is only an alternative when it can do the same work: the same kind of graphics, a similar chip score and as much memory. */
function laptopCloseTo(x,L){
  var a=laptopBench(x),b=laptopBench(L),near=function(m,n){return !n||Boolean(m)&&!m.ver===!n.ver&&m.score>=n.score*0.85;},own=function(t){return Boolean(t.gpu&&t.gpu.kind==="gpu");};
  return own(a)===own(b)&&(!own(b)||near(a.gpu,b.gpu))&&near(a.cpu,b.cpu)&&(x.ramGB||0)>=(L.ramGB||0);
}
function laptopSpeedBlock(L){
  var f=laptopSpeedFacts(L),x=f.spread;
  return "<h4>What can change its speed</h4><ul class='mini-list'>"+f.known.map(function(k){return "<li><b>"+k[0]+":</b> "+esc(k[1])+"</li>";}).join("")+
    (x?"<li><b>Same chip, different laptops:</b> <a href='"+esc(x.url)+"' target='_blank' rel='noopener noreferrer'>Notebookcheck \u2197</a> tested "+x.row.laptops+" laptops with this chip in "+esc(x.game.name)+". They ran from "+x.row.lo+" to "+x.row.hi+" frames a second at 1080p, "+esc(x.row.preset)+" settings. <button type='button' class='bm-link' data-lapgame='"+esc(L.id)+"'>See the tests</button></li>":"")+
    "<li><b>Not in our records:</b> "+esc(andList(f.miss))+". Ask the seller, because each one changes real speed.</li></ul>";
}
function benchModal(L){
  var b=laptopBench(L),out=[b.gpu,b.cpu].filter(Boolean).map(function(r){
    return "<li><b>"+(isGraphics(r.kind)?"Graphics chip average":"Multi-core chip average")+":</b> "+benchScore(r.score)+" for "+esc(r.name)+", "+benchSpan(r)+"."+(r.rank?" Number "+r.rank+" of "+r.of+" "+BM_WORD[r.kind]+".":"")+" "+benchTrust(r)[0]+" confidence.</li>";
  });
  var own=((benchData().geekbench||{}).laptops||{})[L.id],chip=chipSearchName({c:b.cpu,cpu:L.cpu}),gb=chip?"<li><b>Single-core score:</b> "+geekbenchLink(chip,!own&&!geekbenchPage(chip).direct?null:"See this "+(own&&/^macs/.test(own)?"MacBook":"processor")+" on Geekbench",L)+"</li>":"";
  return (out.length||gb?"<h4>Speed tests</h4><p class='verified-facts-note'><b>Nobody has tested this exact laptop for BuildKit.</b> These are averages for its chips across many computers.</p><ul class='mini-list'>"+out.join("")+gb+"</ul>":"")+laptopSpeedBlock(L);
}
/* ---------- Game check ----------
   The frame rate targets game makers publish, and whether the chosen parts are level with the parts each maker lists.
   BuildKit never works out a frame rate here: a number on this page is a maker's target or a named test. */
var LAB_VIEW="chips",GM={kind:"pc",game:"cyberpunk",cpu:"",gpu:"",ram:16,sticks:2,lap:"",res:"any",q:"any",rt:"any",up:"any",fg:"any",ready:false};
var GM_RES={720:"720p",1080:"1080p",1440:"1440p",2160:"4K"},GM_Q={low:"Low",medium:"Medium",high:"High",ultra:"Ultra"},GM_WORD=["Below the list","About level","Covered"];
function gamesData(){return (BENCHMARKS&&BENCHMARKS.games)||{games:[],levels:{cpu:{},gpu:{}},laptopTests:{tests:[]}};}
function gameById(id){return gamesData().games.filter(function(g){return g.id===id;})[0];}
function gamePartName(kind,c){return !c||c.includedWithCpu?"":kind==="cpu"?c.n.replace(/^(AMD|Intel) /,"").replace(" with Radeon Graphics",""):gpuKind(c);}
function gamePart(kind,name){return name&&benchRows(kind==="cpu"?"desk":"dgpu","game").byName[name]||null;}
function plainPart(n){return String(n).replace(/^Radeon (?=RX)|^Intel (?=Arc)/,"").replace(/ \d+GB$/,"");}
function cardBrand(n){return /^(RTX|GTX|GT) /.test(n)?"NVIDIA":/^(Radeon|RX) /.test(n)?"AMD":"Intel";}
function cardAge(n){var m;return (m=n.match(/^RTX (\d\d)\d\d/))?Number(m[1]):/^GT/.test(n)?10:(m=n.match(/RX (\d)\d{3}/))?Number(m[1]):(m=n.match(/Arc ([AB])/))?(m[1]==="B"?2:1):0;}
/* 2 clearly at or above the maker's part, 1 too close to call, 0 below. The margin covers how sure BuildKit is of both levels. */
function gameLevel(score,tested,ref){if(!ref||!ref[0])return 2;var room=Math.max(ref[1],tested?0.03:0.08),x=score/ref[0];return x>=1+room?2:x>=1-room?1:0;}
function gameTier(t,me){
  var lv=gamesData().levels,out={t:t,rows:[],loose:false},add=function(k,mine,theirs,level,why){out.rows.push({k:k,mine:mine,theirs:theirs,level:level,why:why||""});};
  /* A maker lists one Intel and one AMD processor for the same target, so matching the slower of the two is enough. */
  var cref=t.cpu.slice().sort(function(a,b){return lv.cpu[a][0]-lv.cpu[b][0];})[0],one=me.sticks===1,own=t.cpu.indexOf(me.cpu.name)>=0&&!one;
  add("Processor",me.cpu.name+(one?", one memory stick":""),t.cpu.join(" or "),own?2:gameLevel(me.cpu.score*(one?0.89:1),me.cpu.tested,lv.cpu[cref]),one?"One stick of memory holds the processor back by about 10%.":"");
  var name=plainPart(me.gpu.name),brand=cardBrand(name),mates=t.gpu.filter(function(g){return cardBrand(g)===brand;}),pool=mates.length?mates:t.gpu,gref=pool.slice().sort(function(a,b){return lv.gpu[a][0]-lv.gpu[b][0];})[0],level=gameLevel(me.gpu.score,me.gpu.tested,lv.gpu[gref]),why="";
  if(!mates.length)out.loose=true;
  if(mates.indexOf(name)>=0)level=2;
  else if((t.rt||t.fg)&&!mates.length){level=null;why="The maker lists no "+brand+" card for this, and "+(t.fg?"frame generation":"ray tracing")+" differs too much between brands to compare.";}
  else if(t.fg&&brand==="NVIDIA"&&cardAge(name)<40){level=0;why="DLSS Frame Generation needs an RTX 40 card or newer.";}
  else if(t.rt&&level<2&&cardAge(name)>cardAge(gref)){level=null;why="This card is newer than the one the maker lists, and newer cards gain more from ray tracing than BuildKit's level shows.";}
  else if(t.rt&&level===2&&cardAge(name)<cardAge(gref)){level=1;why="This card is older than the one the maker lists, and older cards lose more speed to ray tracing.";}
  add("Graphics card",me.gpu.name,t.gpu.join(" or "),level,why);
  var have=me.gpu.vram?Math.max.apply(null,me.gpu.vram):null;
  add("Graphics memory",have?have+"GB":"Not known",t.vram?t.vram+"GB":"Not published",!t.vram?undefined:have===null?null:have>=t.vram?2:0);
  add("Memory",me.ram+"GB",t.ram?t.ram+"GB":"Not published",t.ram?(me.ram>=t.ram?2:0):undefined);
  var l=out.rows.map(function(r){return r.level;}).filter(function(x){return x!==undefined;});
  out.under=out.rows.filter(function(r){return r.level===0;}).map(function(r){return r.k.toLowerCase();});
  out.verdict=l.indexOf(0)>=0?0:l.indexOf(null)>=0?null:l.indexOf(1)>=0?1:2;
  out.sure=out.verdict!==null&&out.verdict!==1&&me.cpu.tested&&me.gpu.tested&&!out.loose&&t.up!==null;
  return out;
}
function gameSetting(t){return (t.res?GM_RES[t.res]+", ":"")+(t.preset==="Not stated"?"settings not stated":t.preset);}
function gameOnOff(v){return v===true?"On":v===false?"Off":"The maker doesn't say";}
function gameMe(){return {cpu:gamePart("cpu",GM.cpu),gpu:gamePart("gpu",GM.gpu),ram:GM.ram,sticks:GM.sticks};}
function gameFilter(t){
  var on=function(want,v){return want==="any"||(want==="on"?v===true:v===false);};
  return (GM.res==="any"||t.res===Number(GM.res))&&(GM.q==="any"||t.q===GM.q)&&on(GM.rt,t.rt)&&on(GM.up,t.up)&&on(GM.fg,t.fg);
}
function gameAsked(){
  var bits=[GM.res!=="any"?GM_RES[GM.res]:"",GM.q!=="any"?GM_Q[GM.q]+" settings":"",GM.rt!=="any"?"ray tracing "+GM.rt:"",GM.up!=="any"?"upscaling "+GM.up:"",GM.fg!=="any"?"frame generation "+GM.fg:""].filter(Boolean);
  return andList(bits);
}
function gamePill(v){
  var k=v===null?"q":["no","mid","ok"][v],p={ok:"M2.5 7.5l3 3 6-7",mid:"M2.5 7h9",no:"M3 3l8 8M11 3l-8 8",q:"M4.6 5a2.4 2.4 0 1 1 3.5 2.1c-.8.4-1.1.8-1.1 1.6M7 11.2v.1"}[k];
  return "<span class='gm-v gm-"+k+"'><svg viewBox='0 0 14 14' aria-hidden='true'><path d='"+p+"' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></svg>"+(v===null?"Can't tell":GM_WORD[v])+"</span>";
}
function gameRow(x,g,open){
  var t=x.t,small=t.fps+" frames a second"+(t.rt?", ray tracing on":"")+(x.under.length?". Short on "+andList(x.under):"");
  return "<details class='gm-row'"+(open?" open":"")+"><summary><span class='gm-set'>"+esc(gameSetting(t).replace(/^./,function(c){return c.toUpperCase();}))+"</span>"+gamePill(x.verdict)+"<small>"+small+"</small></summary><div class='gm-more'>"+
    "<div class='gm-parts' role='table' aria-label='Your parts and the maker&#39;s'><div role='row' class='gm-head'><span role='columnheader'>Part</span><span role='columnheader'>Yours</span><span role='columnheader'>"+esc(g.maker)+" lists</span><span role='columnheader'>Result</span></div>"+x.rows.map(function(r){
      return "<div role='row'><span role='rowheader'>"+r.k+"</span><span role='cell' data-k='Yours'>"+esc(r.mine)+"</span><span role='cell' data-k='Maker lists'>"+esc(r.theirs)+"</span><span role='cell'>"+(r.level===undefined?"<span class='gm-na'>Not compared</span>":gamePill(r.level))+"</span>"+(r.why?"<small role='cell'>"+esc(r.why)+"</small>":"")+"</div>";}).join("")+"</div>"+
    "<dl class='bm-facts'>"+[["Average frame rate",t.fps+", "+(t.fg?"with frame generation":"the maker's target")],["1% low","Not published"],["Range","Not published"],["Upscaling",gameOnOff(t.up)],["Frame generation",gameOnOff(t.fg)],["Confidence",x.verdict===null?"Not enough data":x.sure?"Medium. Clear gap, tested parts":"Low. "+(x.verdict===1?"Too close to call":t.up===null?"The maker doesn't say if upscaling was on":x.loose?"No card of your brand is listed":"One of the levels is an estimate")]].map(function(f){return "<div><dt>"+f[0]+"</dt><dd>"+esc(f[1])+"</dd></div>";}).join("")+"</dl></div></details>";
}
/* The hardest target the parts clear, in words. Upscaled and generated frames only count when nothing else does. */
function gameHeadline(list,g,me){
  var who=esc(me.cpu.name)+" with "+esc(me.gpu.name),rank=function(x){return (x.t.fps>=60?1e7:0)+(x.t.res||0)*1000+["low","medium","high","ultra"].indexOf(x.t.q)*200+x.t.fps;},best=function(v,plain){return list.filter(function(x){return x.verdict===v&&(!plain||x.t.up!==true&&x.t.fg!==true&&!x.t.rt);}).sort(function(a,b){return rank(b)-rank(a);})[0];};
  var x=best(2,true)||best(2)||best(1,true)||best(1),say=function(t){return t.fps+" frames a second"+(t.res?" at "+GM_RES[t.res]:"")+(t.preset==="Not stated"?"":", "+esc(t.preset)+" settings")+(t.fg===true?", with upscaling and frame generation on":t.up===true?", with upscaling on":"");};
  if(x)return "<b>"+who+(x.verdict===2?" covers":" is about level with")+" what "+esc(g.maker)+" lists for "+say(x.t)+".</b> That is the maker's target, not a test of your PC.";
  if(list.some(function(y){return y.verdict===null;}))return "<b>Not enough data to say.</b> "+who+" can't be compared fairly with the parts "+esc(g.maker)+" lists here.";
  var cpuOnly=list.some(function(y){return y.under.join()==="processor";});
  return "<b>"+who+" is below what "+esc(g.maker)+" lists for "+(list.length===1?"this target":"every target here")+".</b> "+(cpuOnly?"In at least one, only the processor is below. Makers may list more than a game needs, so look for a test before you rule it out.":"The game may still run at lower settings or a lower frame rate.");
}
function gameSource(g){return "<p class='bm-count'>"+(g.source?"Source: <a href='"+esc(g.source.url)+"' target='_blank' rel='noopener noreferrer'>"+esc(g.source.name)+" \u2197</a>, read on "+esc(snapshotDateLabel(gamesData().readOn))+". ":"")+esc(g.note||"")+"</p>";}
function gameNone(g){
  var fast=g.id==="cs2"||g.id==="fortnite";
  return "<p class='bm-vs-say'><b>Not enough data for "+esc(g.name)+".</b> BuildKit found no frame rate target from its maker, and no test results it may show. So there is no number here.</p><p class='bm-count'>"+(fast?"The processor sets the pace in fast esports games, so the processor ranking is the closest guide.":"The graphics card sets the pace in this game, so the card ranking is the closest guide.")+"</p><div class='bm-acts'><button type='button' class='bm-link' data-labgo='"+(fast?"desk":"dgpu")+"'>"+(fast?"See processors ranked for games":"See graphics cards ranked for games")+"</button></div>";
}
function gameResultPc(g){
  var me=gameMe();if(!g.tiers.length)return gameNone(g);
  if(!me.cpu||!me.gpu)return "<p class='bm-vs-say'>"+(me.cpu&&!GM.gpu?"<b>Pick a graphics card.</b> Game makers list separate cards, so BuildKit can't compare built-in graphics with their targets.":"Pick a processor and a graphics card to see the result.")+"</p>";
  var all=g.tiers.map(function(t){return gameTier(t,me);}),hit=all.filter(function(x){return gameFilter(x.t);}),asked=gameAsked(),list=hit.length?hit:all,out="";
  if(!hit.length)out="<p class='bm-vs-say'><b>Not enough data for "+esc(asked)+".</b> "+esc(g.maker)+" has published no target for that, and BuildKit doesn't guess one. These are the targets it does give.</p>";
  else out="<p class='bm-vs-say'>"+gameHeadline(hit,g,me)+"</p>";
  /* Native, upscaled and generated frames are different things, so they never share a list. */
  return out+[["Without upscaling",function(t){return t.up===false&&t.fg!==true;}],["Upscaling not stated by the maker",function(t){return t.up===null&&t.fg!==true;}],["With upscaling (DLSS, FSR or XeSS)",function(t){return t.up===true&&t.fg!==true;}],["With upscaling and frame generation",function(t){return t.fg===true;}]].map(function(s){
    var rows=list.filter(function(x){return s[1](x.t);});return rows.length?"<h4 class='gm-h'>"+s[0]+"</h4><div class='gm-list'>"+rows.map(function(x){return gameRow(x,g,list.length===1);}).join("")+"</div>":"";}).join("")+gameSource(g);
}
function laptopGameTests(L,id){var b=L&&laptopBench(L).gpu;return b&&b.kind==="gpu"?gamesData().laptopTests.tests.filter(function(t){return t.chip===b.key&&(!id||t.game===id);}):[];}
function gameResultLaptop(g){
  var L=GM.lap&&LAPTOPS.find(function(x){return x.id===GM.lap;});if(!L)return "<p class='bm-vs-say'>Pick a laptop to see what tests of its graphics chip show.</p>";
  var d=gamesData().laptopTests,t=laptopGameTests(L,g.id)[0],chip=laptopBench(L).gpu,name=chip?chip.name:gpuKind({n:L.gpu}),power=chip?laptopPowerNote(L,chip):"";
  var more="<div class='bm-acts'><button type='button' class='bm-link' data-gmlap='"+esc(L.id)+"'>Open this laptop</button></div>";
  if(!t){
    var other=laptopGameTests(L)[0];
    return "<p class='bm-vs-say'><b>Not enough data for "+esc(g.name)+" on this laptop.</b> Game makers list desktop cards. A laptop chip with the same number is usually slower, and its speed changes with the power each laptop allows, so BuildKit doesn't compare the two.</p>"+(other?"<div class='bm-acts'><button type='button' class='bm-link' data-gmgame='"+esc(other.game)+"'>See "+esc(gameById(other.game).name)+" tests of the "+esc(name)+" chip</button></div>":"")+(power?"<p class='bm-count'>"+esc(power)+"</p>":"")+more;
  }
  var top=t.rows.filter(function(r){return r.lo;})[0],gap=Math.round((top.hi/top.lo-1)*100);
  return "<p class='bm-vs-say'><b>"+esc(d.source)+" measured "+top.laptops+" laptops with this chip: "+top.avg+" frames a second on average at 1080p, "+esc(top.preset)+" settings.</b> The slowest reached "+top.lo+" and the fastest "+top.hi+", a "+gap+"% gap with the same chip. Your laptop could land anywhere in that range.</p>"+
    "<div class='bm-vs-scroll'><table class='bm-vs-t gm-t'><thead><tr><th scope='col'>1080p settings</th><th scope='col'>Average</th><th scope='col'>Range</th><th scope='col'>Laptops</th></tr></thead><tbody>"+t.rows.map(function(r){return "<tr><th scope='row'>"+esc(r.preset)+"</th><td>"+r.avg+" fps</td><td>"+(r.lo?r.lo+"\u2013"+r.hi+" fps":"Not noted")+"</td><td>"+r.laptops+"</td></tr>";}).join("")+"</tbody></table></div>"+
    "<dl class='bm-facts'>"+[["1% low","Not noted"],["Upscaling","Off. They list upscaled results separately"],["Frame generation","Not stated"],["Confidence","Medium for the chip, low for one laptop"]].map(function(f){return "<div><dt>"+f[0]+"</dt><dd>"+f[1]+"</dd></div>";}).join("")+"</dl>"+
    (power?"<p class='bm-count'>"+esc(power)+"</p>":"")+"<p class='bm-count'>Source: <a href='"+esc(t.url)+"' target='_blank' rel='noopener noreferrer'>Notebookcheck's "+esc(name)+" page \u2197</a>, read on "+esc(snapshotDateLabel(d.readOn))+". Nobody has tested this exact laptop for BuildKit.</p>"+more;
}
function gameLaptops(query){
  var words=benchWords(query),rows=[];
  LAPTOPS.forEach(function(L){var b=laptopBench(L).gpu;if(!b||b.kind!=="gpu")return;var n=nameParts(L),hay=(L.brand+" "+L.modelName+" "+L.cpu+" "+L.gpu+" "+(L.pn||"")).toLowerCase().replace(/-/g," ");if(!words.every(function(w){return hay.indexOf(w)>=0;}))return;var p=laptopBuyPrice(L);rows.push({v:L.id,t:n[0],s:b.name+", "+n[1],x:p===null?"":estMoney(p,laptopPriceIsEst(L)),p:p===null?1e12:p});});
  rows.sort(function(a,b){return a.p-b.p||a.t.localeCompare(b.t);});
  return rows.length?[{label:"Laptops with a graphics chip, cheapest first"+(rows.length>60?" (first 60 of "+rows.length+", type to find more)":""),rows:rows.slice(0,60)}]:[];
}
function gameMenu(id,q){
  if(id==="gmLap")return gameLaptops(q);
  var words=benchWords(q),by={},order=[];
  benchRows(id==="gmCpu"?"desk":"dgpu","game").forEach(function(r){if(!words.every(function(w){return r.name.toLowerCase().replace(/-/g," ").indexOf(w)>=0;}))return;if(!by[r.brand]){by[r.brand]=[];order.push(r.brand);}by[r.brand].push({v:r.name,t:r.name,s:"",x:benchStock(r)});});
  return order.sort().reverse().map(function(b){return {label:b,rows:by[b]};});
}
function gameBoxText(id){return id==="gmLap"?compareName(GM.lap):id==="gmCpu"?GM.cpu:GM.gpu;}
MENUS.gm={groups:function(q){return gameMenu(BM_MENU.id,q);},none:function(){return BM_MENU&&BM_MENU.id==="gmLap"?"Try a brand or a chip, such as LOQ or RTX 5060.":"Try a shorter name, such as 9600X or 5060.";},
  now:function(id){return id==="gmLap"?GM.lap:gameBoxText(id);},was:gameBoxText,typed:function(){},pick:function(id,v){GM[{gmCpu:"cpu",gmGpu:"gpu",gmLap:"lap"}[id]]=v;},done:function(id){byId(id).value=gameBoxText(id);renderGames();}};
function gameFromBuild(){
  if(!sel||!CAT)return;var r=CAT.ram[sel.ram];GM.kind="pc";GM.cpu=gamePartName("cpu",CAT.cpu[sel.cpu]);GM.gpu=gamePartName("gpu",CAT.gpu[sel.gpu]);
  if(r){GM.ram=[8,16,32,64].reduce(function(m,n){return r.gb>=n?n:m;},8);GM.sticks=ramSticksCount(r)===1?1:2;}
}
function gameHash(){
  var h="play="+GM.game+"&k="+GM.kind+(GM.kind==="pc"?"&cpu="+encodeURIComponent(GM.cpu)+"&gpu="+encodeURIComponent(GM.gpu)+"&ram="+GM.ram+"x"+GM.sticks:"&l="+encodeURIComponent(GM.lap));
  if(GM.kind==="pc")["res","q","rt","up","fg"].forEach(function(k){if(GM[k]!=="any")h+="&"+k+"="+GM[k];});return h;
}
function openGames(params){
  var id=params.get("play"),pick=function(k,ok){var v=params.get(k);return ok.indexOf(v)>=0?v:"any";};if(!gameById(id))return;
  GM.ready=true;GM.game=id;GM.kind=params.get("k")==="laptop"?"laptop":"pc";
  if(GM.kind==="pc"){
    gameFromBuild();var c=params.get("cpu"),g=params.get("gpu"),m=String(params.get("ram")||"").match(/^(8|16|32|64)x([12])$/);
    if(gamePart("cpu",c))GM.cpu=c;if(gamePart("gpu",g))GM.gpu=g;if(m){GM.ram=Number(m[1]);GM.sticks=Number(m[2]);}
    GM.res=pick("res",["1080","1440","2160"]);GM.q=pick("q",Object.keys(GM_Q));["rt","up","fg"].forEach(function(k){GM[k]=pick(k,["on","off"]);});
  }else GM.lap=LAPTOPS.some(function(L){return L.id===params.get("l")&&(laptopBench(L).gpu||{}).kind==="gpu";})?params.get("l"):"";
  setLabView("games");
}
function setLabView(v){
  LAB_VIEW=v==="games"?"games":"chips";
  document.querySelectorAll("[data-lab]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.lab===LAB_VIEW));});
  byId("labChips").hidden=LAB_VIEW!=="chips";byId("labGames").hidden=LAB_VIEW!=="games";closeBenchMenu();
  if(LAB_VIEW==="games")renderGames();else renderBenchmarks();
}
function renderGames(){
  var out=byId("gmOut");if(!out||!CAT||!LAPTOPS.length)return;
  if(!GM.ready){GM.ready=true;gameFromBuild();}
  var g=gameById(GM.game)||gamesData().games[0],pc=GM.kind==="pc",games=gamesData().games,sel1=byId("gmGame");
  if(!sel1.options.length)sel1.innerHTML="<optgroup label='Targets published by the maker'>"+games.filter(function(x){return x.tiers.length;}).map(function(x){return "<option value='"+x.id+"'>"+esc(x.name)+"</option>";}).join("")+"</optgroup><optgroup label='Not enough data yet'>"+games.filter(function(x){return !x.tiers.length;}).map(function(x){return "<option value='"+x.id+"'>"+esc(x.name)+"</option>";}).join("")+"</optgroup>";
  sel1.value=g.id;["cpu","gpu","lap"].forEach(function(k){var id="gm"+k.charAt(0).toUpperCase()+k.slice(1);if(!BM_MENU||BM_MENU.id!==id)byId(id).value=gameBoxText(id);});
  byId("gmRam").value=GM.ram+"x"+GM.sticks;["res","q","rt","up","fg"].forEach(function(k){byId("gm_"+k).value=GM[k];});
  document.querySelectorAll("[data-gmk]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.gmk===GM.kind));});
  byId("gmPc").hidden=!pc;byId("gmLapBox").hidden=pc;byId("gmFine").hidden=!pc||!g.tiers.length;
  byId("gmReset").hidden=!pc||!g.tiers.length||!gameAsked();byId("gmMine").hidden=!pc;
  out.innerHTML=pc?gameResultPc(g):gameResultLaptop(g);
}

/* ---------- Comparison ----------
   Up to four systems. A desktop build appears only when the reader picks it. */
var CMP_IDS=["cmpA","cmpB","cmpC","cmpD"],cmpDiff=false;
function capacityGB(t){var m=String(t||"").match(/(\d+(?:\.\d+)?)\s*(TB|GB)/i);return m?Number(m[1])*(/tb/i.test(m[2])?1024:1):null;}
function compareChipRow(id,k,place){var d=benchData(),n=(k==="cpu"?d.parts:d.cards)[id];return n?benchRow(place,n):null;}
function compareSystem(value,LAPTOPS,CAT,deskSel){
  if(value==="desktop"){
    if(!deskSel)return null;
    var c=CAT.cpu[deskSel.cpu],g=CAT.gpu[deskSel.gpu],r=CAT.ram[deskSel.ram],s=CAT.ssd[deskSel.ssd],m=CAT.mobo[deskSel.mobo],cost=buildCost(deskSel,ownedMap,CAT,0),known=Number.isFinite(cost),est=!known&&deskSel===sel&&desktopEstimatedTotal()!==null?desktopEstimatedTotal()-setupCost():null;
    return {value:value,desktop:true,title:"Your PC build",short:"your PC build",price:known?cost:est,priceEst:!known,priceNote:"PC only, without a monitor, keyboard or Windows",cpu:c.n,gpu:g.includedWithCpu?"Built into the processor":g.n,g:g.includedWithCpu?null:compareChipRow(g.id,"gpu","dgpu"),c:compareChipRow(c.id,"cpu","desk"),
      watts:g.includedWithCpu?null:g.tdp,vram:g.vram||null,ramGB:r.gb,ram:r.n,ssdGB:s.tb?s.tb*1024:null,ssd:s.n,ports:[m.lanGbps?m.lanGbps+"Gb network port":"",m.rearUsbc?"USB-C on the back":""].filter(Boolean).join(", ")||null,wifi:m.wifi?"Wi-Fi built into the motherboard":"No Wi-Fi on this motherboard",upgrade:"Every part can be replaced"};
  }
  var L=LAPTOPS.find(function(x){return x.id===value;});if(!L)return null;
  var b=laptopBench(L),name=laptopFullName(L),cut=nameParts(L);
  return {value:value,L:L,title:cut[0],short:cut[0],full:name,config:cut[1],price:laptopBuyPrice(L),priceEst:laptopPriceIsEst(L),cpu:L.cpu,gpu:L.gpu,g:b.gpu,c:b.cpu,watts:Number.isFinite(L.tgp)?L.tgp:null,vram:Number.isFinite(L.vram)?L.vram:null,ramGB:L.ramGB||null,ram:[L.ram,L.ramType].filter(Boolean).join(" "),ssdGB:capacityGB(L.ssd),ssd:L.ssd,
    size:Number.isFinite(L.dispSize)?L.dispSize:null,res:L.res,hz:L.refreshHz||null,nits:Number.isFinite(L.brightness)?L.brightness:null,panel:L.panelType,battery:Number.isFinite(L.batteryWh)?L.batteryWh:null,weight:Number.isFinite(L.weight)?L.weight:null,ports:L.ports,wifi:L.wifi,upgrade:laptopUpgradeability(L).summary};
}
/* [group, label, value(system) -> [text, number], better: "lo" | "hi" | "", word] A row marks its best value only when every system has a known one. */
function compareRows(list){
  var num=function(k,unit){return function(s){return [s[k]===null||s[k]===undefined?null:s[k]+unit,s[k]];};},text=function(k){return function(s){return [s[k]||null,null];};},laptopOnly=function(f,na){return function(s){return s.desktop?[na,null,true]:f(s);};};
  var sameGpu=list.every(function(s){return s.g&&s.g===list[0].g;}),cards=list.map(function(s){return s.g;}),brands=cards.every(Boolean)&&cards.every(function(g){return g.brand===cards[0].brand&&!g.ver&&!fewRuns(g);}),chips=list.map(function(s){return s.c;}),fairCpu=chips.every(function(c){return c&&!c.ver&&!fewRuns(c);});
  var score=function(k){return function(s){var r=s[k];return r?[benchScore(r.score),r.score,false,r]:[null,null];};};
  return [
    ["Price","Price today",function(s){return [s.price===null?"No price today":estMoney(s.price,s.priceEst),s.price];},"lo","Lowest"],
    ["Speed","Graphics score*",score("g"),sameGpu||!brands?"":"hi","Fastest"],
    ["Speed","Multi-core score*",score("c"),fairCpu?"hi":"","Fastest"],
    ["Speed","Single-core score",function(s){return ["",null,false,null,geekbenchLink(chipSearchName(s),null,s.L)];},"",""],
    ["Speed","Graphics power",function(s){return [s.watts?"Up to "+s.watts+"W":s.g&&s.g.kind==="igpu"||!s.g&&!s.L?"Shared with the processor":null,s.watts,!s.L];},sameGpu?"hi":"","Highest"],
    ["Speed","What the scores are",function(s){return [s.desktop?"Averages for these exact parts":s.g||s.c?"Chip averages, not this laptop":null,null];},"",""],
    ["Parts","Processor",text("cpu"),""],["Parts","Graphics",text("gpu"),""],
    ["Parts","Graphics memory",function(s){return s.vram?[s.vram+"GB",s.vram]:s.g&&s.g.kind==="igpu"||s.desktop?["Shared with system memory",null]:[null,null];},"hi","Most"],
    ["Parts","Memory",function(s){return [s.ram||null,s.ramGB];},"hi","Most"],["Parts","Storage",function(s){return [s.ssd||null,s.ssdGB];},"hi","Most"],
    ["Screen","Size",laptopOnly(num("size","\u2033"),"Buy a monitor separately"),""],["Screen","Resolution",laptopOnly(text("res"),"Depends on the monitor"),""],["Screen","Refresh rate",laptopOnly(num("hz","Hz"),"Depends on the monitor"),"hi","Highest"],["Screen","Brightness",laptopOnly(num("nits"," nits"),"Depends on the monitor"),"hi","Brightest"],["Screen","Panel",laptopOnly(text("panel"),"Depends on the monitor"),""],
    ["Carrying it","Weight",laptopOnly(num("weight","kg"),"Stays on a desk"),"lo","Lightest"],["Carrying it","Battery",laptopOnly(num("battery","Wh"),"Needs a wall socket"),"hi","Largest"],
    ["Connections and upgrades","Ports",text("ports"),""],["Connections and upgrades","Wi-Fi",text("wifi"),""],["Connections and upgrades","Upgrades",text("upgrade"),""]
  ];
}
function comparePercent(a,b){return Math.round((a/b-1)*100);}
/* What the extra money buys, in words. Only like for like: the same maker's graphics chips on the same test version. */
function compareSummary(list){
  var out=[],priced=list.filter(function(s){return s.price!==null;}).sort(function(a,b){return a.price-b.price;}),base=priced[0];
  var speed=function(s,b,k){var x=s[k],y=b[k];if(!x||!y||x.ver||y.ver||k==="g"&&x.brand!==y.brand)return null;return x===y?0:comparePercent(x.score,y.score);};
  var say=function(p){return Math.abs(p)<5?"about the same":Math.abs(p)+"% "+(p>0?"faster":"slower");};
  priced.slice(1).forEach(function(s){
    var g=speed(s,base,"g"),c=speed(s,base,"c"),bits=[];if(g!==null)bits.push(s.g===base.g?"the same graphics chip":"graphics "+say(g)+" in 3D rendering");if(c!==null)bits.push(s.c===base.c?"the same processor":"a processor "+say(c)+" with all cores working");
    var gap=s.price-base.price;
    out.push("<b>"+esc(s.short.charAt(0).toUpperCase()+s.short.slice(1))+"</b> costs "+(gap?gap/base.price<0.015?"about the same as ":estMoney(gap,s.priceEst||base.priceEst)+" more ("+comparePercent(s.price,base.price)+"%) than ":"the same as ")+esc(base.short)+(bits.length?". You get "+andList(bits)+".":"."));
  });
  if(out.length){var thin=[];list.forEach(function(s){[s.g,s.c].forEach(function(r){if(r&&!r.ver&&fewRuns(r)&&thin.indexOf(r)<0)thin.push(r);});});if(thin.length)out.push(andList(thin.map(function(r){return "The "+esc(r.name)+" score comes from only "+runCount(r);})).replace(/ and The /g," and the ").replace(/, The /g,", the ")+". Treat "+(thin.length===1?"it":"them")+" as a rough guide.");}
  var laptops=list.filter(function(s){return s.L&&s.g&&s.g.kind==="gpu";}),twin=laptops.filter(function(s){return laptops.some(function(o){return o!==s&&o.g===s.g;});});
  if(twin.length>1&&twin.every(function(s){return s.g===twin[0].g;})){
    var known=twin.filter(function(s){return s.watts;}),unknown=twin.filter(function(s){return !s.watts;});
    out.push("The graphics score belongs to the "+esc(twin[0].g.name)+" chip, so it is the same number for "+(twin.length===2?"both laptops":"these laptops")+". "+(known.length?andList(known.map(function(s){return esc(s.short)+" gives it up to "+s.watts+"W";}))+". ":"")+(known.length>1&&known.some(function(s){return s.watts!==known[0].watts;})?"More power usually means more speed. We have no test of these exact laptops, so we can't say how much.":unknown.length?"Ask the seller for the graphics power of "+andList(unknown.map(function(s){return esc(s.short);}))+": the limit changes the speed.":"Cooling can still make one faster."));
  }
  return out.length?"<ul class='cmp-say'>"+out.map(function(x){return "<li>"+x+"</li>";}).join("")+"</ul>":"";
}
function compareSystems(values,LAPTOPS,CAT,deskSel){return (values||[]).filter(function(v,i,a){return v&&a.indexOf(v)===i;}).slice(0,4).map(function(v){return compareSystem(v,LAPTOPS,CAT,deskSel);}).filter(Boolean).map(function(s,i,all){/* Two versions of one model need their parts in the name. */if(s.L&&all.some(function(o){return o!==s&&o.title===s.title;}))s.short=s.title+" ("+s.config+")";return s;});}
function compareCells(row,list){
  var cells=list.map(row[2]),n=cells.map(function(c){return c[1];}),open=cells.filter(function(c){return !c[2];}),known=open.every(function(c){return Number.isFinite(c[1]);})&&open.length>1,best=known&&row[3]?Math[row[3]==="lo"?"min":"max"].apply(null,open.map(function(c){return c[1];})):null;
  if(best!==null&&open.every(function(c){return c[1]===best;}))best=null;
  var texts=cells.map(function(c){return c[4]||c[0]||"Not known";});
  return {cells:cells,best:cells.map(function(c){return best!==null&&!c[2]&&c[1]===best;}),same:texts.every(function(t){return t.toLowerCase()===texts[0].toLowerCase();}),numbers:n};
}
function buildCompareTable(values,LAPTOPS,CAT,deskSel,deskBudget,deskRes,deskUse,onlyDiff){
  var list=compareSystems(values,LAPTOPS,CAT,deskSel);
  if(list.length<2)return "";
  var top={},html="",group="",hidden=0;
  ["g","c"].forEach(function(k){top[k]=list.reduce(function(m,s){return s[k]&&!s[k].ver?Math.max(m,s[k].score):m;},0);});
  compareRows(list).forEach(function(row){
    var r=compareCells(row,list);if(onlyDiff&&r.same&&row[1]!=="Price today"){hidden++;return;}
    if(row[0]!==group){group=row[0];html+="<tr role='row' class='cmp-g'><th role='columnheader' colspan='"+(list.length+1)+"' scope='colgroup'>"+esc(group)+"</th></tr>";}
    html+="<tr role='row'><th role='rowheader' scope='row'>"+esc(row[1])+"</th>"+r.cells.map(function(c,i){
      var b=c[3],k=row[1].charAt(0)==="G"?"g":"c";
      return "<td role='cell'"+(r.best[i]?" class='best'":"")+">"+(c[4]||(c[0]?esc(c[0]):"<span class='cmp-no'>Not known</span>"))+(r.best[i]?" <span class='cmp-tag'>"+esc(row[4])+"</span>":"")+
        (b?"<span class='cmp-bar' aria-hidden='true'><i style='width:"+(b.ver?0:Math.max(2,b.score/top[k]*100)).toFixed(1)+"%'></i></span><small>"+esc(b.name)+", "+(b.ver?benchVersion(b)+", can't be compared"+(fewRuns(b)?", "+runCount(b):""):benchSpan(b))+"</small>":"")+(row[1]==="Price today"&&list[i].priceNote?"<small>"+esc(list[i].priceNote)+"</small>":"")+"</td>";}).join("")+"</tr>";
  });
  html+="<tr role='row'><th role='rowheader' scope='row'>Open</th>"+list.map(function(s){return "<td role='cell'>"+(s.L?"<button type='button' class='bm-link' data-cmplap='"+esc(s.value)+"'>Full details</button><br><a href='audit.html?id="+encodeURIComponent(s.value)+"'>Sources</a>":"<button type='button' class='bm-link' data-tab-go='build'>Edit this build</button>")+"</td>";}).join("")+"</tr>";
  var cards=list.map(function(s){return s.g;}).filter(Boolean),mixed=cards.some(function(g){return g.brand!==cards[0].brand;});
  return compareSummary(list)+"<div class='cmp-scroll"+(list.length===2?" two":"")+"' tabindex='0' role='region' aria-label='Comparison table'><table class='cmp' role='table' style='--n:"+list.length+"'><caption class='sr-only'>Side by side comparison of "+list.length+" systems</caption><thead role='rowgroup'><tr role='row'><th role='columnheader' scope='col'><span class='sr-only'>What is compared</span></th>"+list.map(function(s){return "<th role='columnheader' scope='col'>"+esc(s.title)+(s.config?"<small>"+esc(s.config)+"</small>":"")+"</th>";}).join("")+"</tr></thead><tbody role='rowgroup'>"+html+"</tbody></table></div>"+
    (hidden?"<p class='bm-count'>"+hidden+" matching row"+(hidden===1?" is":"s are")+" hidden.</p>":"")+
    "<p class='card-date'>* The middle result for that chip in Blender's 3D rendering test, across many computers. Nobody has tested these exact machines. It is not a game frame rate."+(mixed?" The test favours NVIDIA, so don't use it to compare NVIDIA with another brand for games.":"")+" <button type='button' class='bm-link' data-tab-go='benchmarks'>See all scores</button></p>";
}
function compareName(value){if(value==="desktop")return "Your PC build";var L=value&&LAPTOPS.find(function(x){return x.id===value;});return L?nameParts(L)[0]:"";}
/* A record name can carry its parts after a dash. Split it, so the name stays short and the parts sit under it. */
function nameParts(L){var n=laptopFullName(L).split(" \u2014 ");return [n[0],n[1]||compareConfig(L)];}
function compareConfig(L){return [String(L.cpu||"").replace(/^(Intel|AMD|Qualcomm|Apple) /,""),L.ramGB?L.ramGB+"GB":"",(String(L.ssd||"").match(/\d+(?:\.\d+)?\s*(?:TB|GB)/)||[""])[0].replace(" ","")].filter(Boolean).join(", ");}
/* The laptop list for the pickers: in stock first, cheapest first. Long lists are cut and say so. */
function compareGroups(query){
  var words=benchWords(query),stock=[],rest=[],out=[],cap=60;
  LAPTOPS.forEach(function(L){
    var hay=(L.brand+" "+L.modelName+" "+L.cpu+" "+L.gpu+" "+(L.ramGB||"")+"gb "+(L.ssd||"")+" "+(L.pn||"")).toLowerCase().replace(/-/g," ");
    if(!words.every(function(w){return hay.indexOf(w)>=0;}))return;
    var p=laptopBuyPrice(L);var n=nameParts(L);(p===null?rest:stock).push({v:L.id,t:n[0],s:n[1],x:p===null?"":estMoney(p,laptopPriceIsEst(L)),p:p});
  });
  stock.sort(function(a,b){return a.p-b.p||a.t.localeCompare(b.t);});rest.sort(function(a,b){return a.t.localeCompare(b.t);});
  if(words.every(function(w){return "your pc build desktop computer".indexOf(w)>=0;}))out.push({label:"Your PC",rows:[{v:"desktop",t:"Your PC build",s:sel?CAT.cpu[sel.cpu].n+", "+(CAT.gpu[sel.gpu].includedWithCpu?"built-in graphics":gpuKind(CAT.gpu[sel.gpu])):"",x:""}]});
  if(stock.length)out.push({label:"Laptops in stock, cheapest first"+(stock.length>cap?" (first "+cap+" of "+stock.length+", type to find more)":""),rows:stock.slice(0,cap)});
  if(rest.length&&(words.length||!stock.length))out.push({label:"No price today"+(rest.length>cap?" (first "+cap+" of "+rest.length+")":""),rows:rest.slice(0,cap)});
  return out;
}
/* Starting points made from today's stock, for a reader who has not picked anything yet. */
function compareIdeas(){
  var priced=LAPTOPS.filter(function(L){return laptopBuyPrice(L)!==null&&!laptopPriceIsEst(L);}).sort(function(a,b){return laptopBuyPrice(a)-laptopBuyPrice(b);}),chip=function(n){return priced.filter(function(L){var g=laptopBench(L).gpu;return g&&g.key===n;});},mac=function(n){return priced.filter(function(L){return L.modelName.indexOf(n)===0;})[0];},ideas=[];
  var add=function(t,a,b){if(a&&b&&a!==b)ideas.push([t,[a.id||a,b.id||b]]);};
  add("RTX 4050 or RTX 5050 laptop",chip("RTX 4050")[0],chip("RTX 5050")[0]);
  var power=chip("RTX 5060").filter(function(L){return Number.isFinite(L.tgp);}).sort(function(a,b){return a.tgp-b.tgp;});if(power.length>1&&power[0].tgp<power[power.length-1].tgp)add("RTX 5060 at "+power[0].tgp+"W or "+power[power.length-1].tgp+"W",power[0],power[power.length-1]);
  add("MacBook Neo or MacBook Air",mac("MacBook Neo"),mac("MacBook Air"));
  var total=sel?buildCost(sel,ownedMap,CAT,0):NaN;if(Number.isFinite(total)&&!CAT.gpu[sel.gpu].includedWithCpu){var near=priced.filter(function(L){var g=laptopBench(L).gpu;return g&&g.kind==="gpu";}).sort(function(a,b){return Math.abs(laptopBuyPrice(a)-total)-Math.abs(laptopBuyPrice(b)-total);})[0];add("Your PC build or a laptop at that price","desktop",near);}
  return ideas;
}
/* The button just pressed is gone. Move focus to the result, not to a box, which would open a phone keyboard. */
function focusCompare(){var t=document.querySelector("#cmpOut .cmp-scroll")||document.querySelector("#cmpOut .chip");if(t)t.focus({preventScroll:true});}
function compareHash(){var ids=cmpSlots.filter(Boolean);return "cmp="+ids.join("~")+(ids.indexOf("desktop")>=0?"&"+shareHash():"");}
function openCompare(params){
  var ids=String(params.get("cmp")||"").split("~").filter(function(v,i,a){return a.indexOf(v)===i&&(v==="desktop"||LAPTOPS.some(function(L){return L.id===v;}));}).slice(0,4);
  if(ids.length)cmpSlots=[0,1,2,3].map(function(i){return ids[i]||"";});
}
/* The chip's own name, or the store's name for it when we have no score, so Geekbench can still be searched. */
function chipSearchName(s){return s.c?s.c.key:String(s.cpu||"").replace(/^(\d+th Gen )?(Intel|AMD|Qualcomm) /i,"").trim();}
function compareCsv(){
  var list=compareSystems(cmpSlots,LAPTOPS,CAT,sel),cell=function(t){t=String(t===null||t===undefined?"":t);if(/^[=+@\-]/.test(t))t="'"+t;return "\""+t.replace(/"/g,"\"\"")+"\"";},lines=[[""].concat(list.map(function(s){return s.full||s.title;}))];
  compareRows(list).forEach(function(row){var r=compareCells(row,list);lines.push([row[1].replace("*","")].concat(r.cells.map(function(c,i){return row[1]==="Single-core score"?geekbenchPage(chipSearchName(list[i]),list[i].L).url:c[0]||"Not known";})));});
  lines.push(["Prices read on",snapshotDateLabel(COMPONENT_PRICE_LAST_VERIFIED)],["Scores","Middle result for the chip in Blender's 3D rendering test. Not a test of the exact machine and not a game frame rate."]);
  return "\uFEFF"+lines.map(function(l){return l.map(cell).join(",");}).join("\r\n");
}
function updateCompare(){
  var out=byId("cmpOut");if(!out||!CAT||!LAPTOPS.length)return;
  var picked=cmpSlots.filter(Boolean).length,open=CMP_IDS.filter(function(id){return byId(id)&&!byId(id).closest(".bm-slot").hidden;}).length;
  out.innerHTML=buildCompareTable(cmpSlots,LAPTOPS,CAT,sel,budget,res,uc,cmpDiff)||"<p class='bm-vs-say'>"+(picked?"Pick one more to compare.":"Pick two laptops, or a laptop and your PC build. Or start with one of these.")+"</p>"+(picked?"":"<div class='chips cmp-ideas'>"+compareIdeas().map(function(x){return "<button type='button' class='chip' data-cmpidea='"+esc(x[1].join("~"))+"'>"+esc(x[0])+"</button>";}).join("")+"</div>");
  byId("cmpTools").hidden=picked<2;byId("cmpAdd").hidden=open>=4||picked<2;
}
function fillCompare(){
  var n=cmpSlots.filter(Boolean);cmpSlots=[0,1,2,3].map(function(i){return n[i]||"";});
  CMP_IDS.forEach(function(id,i){var box=byId(id);if(!box)return;box.value=compareName(cmpSlots[i]);var slot=box.closest(".bm-slot");slot.hidden=i>1&&!cmpSlots[i];slot.querySelector(".bm-x").hidden=!cmpSlots[i];});
  updateCompare();
}


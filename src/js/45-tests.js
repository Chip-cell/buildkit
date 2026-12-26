/* ---------- Kinds of evidence, baselines and tests ----------
   Every number on the site is one of these, and it says which. They never share a list:
   measured  someone ran a test
   calc      BuildKit worked it out from tests or specifications
   est       BuildKit's estimate, with no test of that part
   maker     what a game's maker says you need */
var EV={
  measured:["Measured","Someone ran this test. The source and the settings are beside it.","M2 8.5 5 12l7-10"],
  calc:["Calculated","BuildKit worked this out from published tests or the maker's specifications. The method is on this page.","M4 3h6M7 3v8M4 11h6"],
  est:["Estimate","No test of this part exists here. BuildKit placed it next to parts with the same design.","M2 8c2-4 4-4 5-1.5S10 9 12 5"],
  maker:["Maker's list","What the game's maker says you need for a frame rate. It is not a test.","M3 3.5h8M3 7h8M3 10.5h5"]
};
function evTag(k){var e=EV[k];return "<span class='evt evt-"+k+"'><svg viewBox='0 0 14 14' aria-hidden='true'><path d='"+e[2]+"' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/></svg>"+e[0]+"</span>";}
function evLegend(keys){return "<dl class='ev-legend'>"+(keys||Object.keys(EV)).map(function(k){return "<div><dt>"+evTag(k)+"</dt><dd>"+EV[k][1]+"</dd></div>";}).join("")+"</dl>";}
/* The part every other one is compared with, for each list: a common mid-range part of the same kind. */
var BM_BASE={"cpu|render":"Core i5-13420H","desk|render":"Ryzen 5 9600X","desk|game":"Ryzen 5 9600X","desk|watt":"Ryzen 5 9600X","gpu|render":"RTX 4050","dgpu|render":"RTX 5060","dgpu|game":"RTX 5060 8GB","dgpu|rt":"RTX 5060 8GB","dgpu|watt":"RTX 5060 8GB","igpu|render":"Radeon 780M"};
var BM_CHOICES={cpu:["render","single"],desk:["game","render","single","watt"],gpu:["render","play"],dgpu:["game","rt","render","watt"],igpu:["render"]};
var BM_INFO={
  render:{ev:"measured",list:"",won:"faster",best:"fastest"},
  single:{ev:"measured",list:": single-core scores",won:"faster",best:"fastest"},
  game:{ev:"calc",title:"Gaming index",list:" for games",won:"faster in games",best:"fastest in games",same:"You would not notice the difference."},
  rt:{ev:"calc",title:"Ray tracing index",list:" for ray tracing",won:"faster with ray tracing",best:"fastest with ray tracing",same:"You would not notice the difference."},
  watt:{ev:"calc",title:"Efficiency index",list:" by efficiency",won:"more efficient",best:"most efficient",same:"Pick on speed and price instead."},
  play:{ev:"measured",title:"Cyberpunk 2077, frames a second",list:" in Cyberpunk 2077",won:"faster in Cyberpunk 2077",best:"fastest in Cyberpunk 2077",same:"Laptops with the same chip differ by more than this."}
};
function withA(n){return (/^[AEIOU]|^RTX|^RX/.test(n)?"an ":"a ")+n;}
function poolMetric(){return BM_METRIC==="single"?"render":BM_METRIC;}
function benchBase(kind,metric){var n=BM_BASE[kind+"|"+metric],t=n&&benchRows(kind,metric);return t?t.byKey[n]||t.byName[n]||null:null;}
function against(a,b){var p=Math.round((a/b-1)*100);return p===0?"level with it":Math.abs(p)+"% "+(p>0?"above":"below")+" it";}
function metricLabel(kind,m){return {render:isGraphics(kind)?"3D rendering":"Multi-core",single:"Single-core",game:"Games",rt:"Ray tracing",watt:"Efficiency",play:"Cyberpunk 2077 tests"}[m];}
function baseLine(kind,metric){var b=benchBase(kind,metric);return metric==="play"?"Average frame rate at 1080p, Ultra settings, no upscaling. Thin line: slowest to fastest laptop.":b?b.name.replace(/ \d+GB$/,"")+" is 100, the upright mark."+(metric==="watt"?" Higher does more for each watt.":" Not a frame rate."):"";}
function metricEvidence(r){return r.metric==="game"?r.tested?"calc":"est":BM_INFO[r.metric].ev;}
function metricRows(kind,metric){
  var d=benchData(),copy=function(r,o){var x={};Object.keys(r).forEach(function(k){x[k]=r[k];});Object.keys(o).forEach(function(k){x[k]=o[k];});x.metric=metric;x.lo=o.lo||x.score;x.hi=o.hi||x.score;x.ver=0;x.low=0;return x;};
  if(metric==="rt")return gameRows("dgpu").filter(function(r){return r.rt;}).map(function(r){return copy(r,{score:r.rt,tested:true});});
  if(metric==="watt"){
    var rows=(kind==="desk"?renderRows("desk",d).filter(function(r){return !r.ver&&r.tests>=5;}):gameRows("dgpu")).filter(function(r){return r.watts;}),b=rows.filter(function(r){return r.name===BM_BASE[kind+"|watt"];})[0];
    return b?rows.map(function(r){return copy(r,{score:(kind==="desk"?r.score:r.game)/r.watts/((kind==="desk"?b.score:b.game)/b.watts)*100,speed:r.score});}):[];
  }
  /* Laptop chips in one game, at one setting, from one reviewer. */
  var by={};renderRows("gpu",d).forEach(function(r){by[r.key]=r;});
  return chipFrames().map(function(x){return by[x.r.chip]?copy(by[x.r.chip],{score:x.r.avg,lo:x.r.lo,hi:x.r.hi,laptops:x.r.n,tests:x.r.n,url:x.t.url,when:x.t.tested,averaged:Boolean(x.r.calc)}):null;}).filter(Boolean);
}
function chipFrames(){return gameTests("laptop",null,"cyberpunk").reduce(function(l,x){return l.concat(x.rows.filter(function(r){return r.res===1080&&r.preset==="Ultra";}).map(function(r){return {t:x.t,r:r};}));},[]);}
function metricTrust(r){
  if(r.metric==="game")return r.tested?["High","Published game tests cover this part."]:["Low","BuildKit's estimate from parts with the same design. No published test of this one."];
  if(r.metric==="rt")return ["Medium","Eight games with ray tracing, all at 1080p. New drivers can move cards a little."];
  if(r.metric==="watt")return ["Medium","It uses the maker's rated power. Real power use depends on the game or the job."];
  return r.laptops>=10?["Medium",r.laptops+" laptops tested. One laptop can still be well above or below."]:["Low","Only "+r.laptops+" laptops tested."];
}
function metricSub(r){
  if(r.metric==="game")return r.tested?"Calculated from published tests":"Estimate, no published test";
  if(r.metric==="rt")return "Calculated from published tests";
  if(r.metric==="watt")return r.watts+"W rated "+(r.kind==="desk"?"peak":"board")+" power";
  return r.laptops+" laptops tested"+(r.hi>r.lo?", "+r.lo+" to "+r.hi:"");
}
function metricFacts(r){
  if(r.metric==="game")return [["Gaming index",benchScore(r.score)+(r.tested?"":" (estimate)")]];
  if(r.metric==="rt")return [["Ray tracing index",benchScore(r.score)],["Gaming index",benchScore(r.game)]];
  if(r.metric==="watt")return [["Efficiency index",benchScore(r.score)],[r.kind==="desk"?"Multi-core score":"Gaming index",benchScore(r.speed)]];
  return [["Average",r.score+" frames a second"],["Slowest to fastest laptop",r.hi>r.lo?r.lo+" to "+r.hi:"Not noted"],["Laptops tested",String(r.laptops)+(r.averaged?", averaged by BuildKit":"")],["1% low","Not noted"],["Tested",r.when]];
}
function metricMeaning(r){
  if(r.metric==="rt")return r.score>=175?"One of the few cards that keeps ray tracing smooth at higher resolutions.":r.score>=100?"Handles ray tracing at 1080p in most games. Upscaling helps in the heavy ones.":r.score>=70?"Ray tracing works in lighter games. Expect to need upscaling in heavy ones.":"Too slow for ray tracing in most new games. Leave it off.";
  if(r.metric==="watt")return r.kind==="desk"?"How much video or 3D work it does for each watt of its peak power rating. A higher number means less heat and a smaller cooler for the same work.":"How much gaming speed it gives for each watt of its board power rating. A higher number means less heat and a smaller power supply for the same speed.";
  return "Average of "+r.laptops+" laptops with this chip. Yours can be faster or slower, because each maker sets its own power limit and cooling.";
}
function outLink(url,text){return "<a href='"+esc(url)+"' target='_blank' rel='noopener noreferrer'>"+esc(text)+" \u2197</a>";}
var TOMS={gpu:"https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html",cpu:"https://www.tomshardware.com/reviews/cpu-hierarchy,4312.html"};
function metricIntro(kind,m){
  var t={
    render:"<b>"+(isGraphics(kind)?"3D rendering in Blender.":"Every core working at once, in Blender.")+"</b> "+(isGraphics(kind)?"It favours NVIDIA chips and is not a guide to games.":"A good guide to video export and 3D work."),
    single:"<b>One core working alone.</b> It decides how quick a computer feels in browsing, documents and many games. BuildKit has no single-core test it is allowed to publish, so each chip links to its Geekbench page.",
    game:kind==="desk"?"<b>Processor speed in games.</b> Tested with the fastest graphics card at 1080p, so the gaps are as large as they get.":"<b>Speed in games without ray tracing.</b>",
    rt:"<b>Speed in games with ray tracing on.</b> Only cards with a published test are listed.",
    watt:kind==="desk"?"<b>Multi-core work for each watt of rated peak power.</b>":"<b>Gaming speed for each watt of rated board power.</b>",
    play:"<b>Frame rates of laptop chips in one game.</b> Five chips have enough tests that BuildKit may show."
  }[m];
  return (m==="single"?"":evTag(BM_INFO[m].ev)+" ")+t;
}
function metricNotes(kind,m){
  var gpu=outLink(TOMS.gpu,"Tom's Hardware GPU tests"),cpu=outLink(TOMS.cpu,"Tom's Hardware CPU tests"),base=benchBase(kind,m),b=base?withA(base.name.replace(/ \d+GB$/,"")):"";
  if(m==="game")return "<h3>Where these numbers come from</h3><p>BuildKit's gaming index sets "+b+" at 100, because it is a common mid-range choice. It is not a frame rate. BuildKit sets it from the order and gaps in published tests, rounds it, and marks parts nobody has tested as estimates.</p><ul class='mini-list'>"+(kind==="desk"?"<li>"+cpu+", October 2026. 17 games at 1080p on an RTX 5090.</li><li>With a mid-range card, or at 1440p and 4K, processors come out much closer together.</li>":"<li>"+gpu+", June 2026. 11 games at top settings without upscaling, on a Ryzen 7 9800X3D.</li>")+"</ul><p>Open that page for frame rates in each game.</p>";
  if(m==="rt")return "<h3>Where these numbers come from</h3><p>The ray tracing index sets "+b+" at 100. BuildKit sets it from the order and gaps in "+gpu+", June 2026: eight games with ray tracing at 1080p, without upscaling, on a Ryzen 7 9800X3D. It is rounded and is not a frame rate.</p><p>Don't compare it with the Games list. A card can be level with another in normal games and well behind it with ray tracing.</p>";
  if(m==="watt")return "<h3>How this is worked out</h3><p>"+(kind==="desk"?"The Blender multi-core score divided by the maker's rated peak power.":"The gaming index divided by the maker's rated board power. An estimated gaming index gives an estimated result.")+" "+b.replace(/^./,function(c){return c.toUpperCase();})+" is 100.</p><p>Nobody measured power at the wall for this list. Real use can be well under the rating, above all in games.</p>";
  if(m==="single")return "<h3>Why there are no numbers here</h3><p>Geekbench's terms don't allow copying its scores, and BuildKit found no single-core test it may republish. When it has one, the scores will appear in this list.</p>";
  if(m==="play")return "<h3>Where these numbers come from</h3><p>Notebookcheck ran the same game at the same settings on laptops with each chip. "+gameTests("laptop",null,"cyberpunk").map(function(x){return outLink(x.t.url,x.t.page)+" ("+esc(x.t.tested)+")";}).join(", ")+". Where the page lists single laptops, BuildKit averaged them.</p><p>The tests come from different months, with different drivers. Treat a gap under 10% as a tie. Other chips are missing because BuildKit has no test of them it may show.</p>";
  return "";
}
/* ---------- Tests by independent reviewers ----------
   Quoted with a link. Each test keeps its own table, because versions, settings and test computers differ. */
function gameTests(place,chip,id){
  return gamesData().tests.filter(function(t){return !id||t.game===id;}).map(function(t){return {t:t,rows:t.rows.filter(function(r){return (!place||r.place===place)&&(!chip||r.chip===chip);})};}).filter(function(x){return x.rows.length;});
}
function laptopGameTests(L,id){var b=L&&laptopBench(L).gpu;return b&&b.kind==="gpu"?gameTests("laptop",b.key,id):[];}
/* A test of this very model line. The model number must match, and the graphics chip too. */
function exactTests(L,id){
  var b=L&&laptopBench(L).gpu,hay=L?(L.modelName+" "+(L.family||"")+" "+(L.pn||"")+" "+((L.offers||[])[0]||{}).storeModel).toUpperCase():"";
  return b&&b.kind==="gpu"?gamesData().models.filter(function(m){return m.chip===b.key&&(!id||m.game===id)&&hay.indexOf(m.match.toUpperCase())>=0&&(!m.line||hay.indexOf(m.line.toUpperCase())>=0);}):[];
}
function testConditions(t,rows){
  var cpus=rows.map(function(r){return r.cpu||t.cpu;}).filter(function(x,i,a){return x&&a.indexOf(x)===i;}),watts=rows.map(function(r){return r.watts;}).filter(function(x,i,a){return x&&a.indexOf(x)===i;});
  return [["Tested",t.tested],["Processor",cpus.join(", ")||"Not noted"],watts.length===1?["Graphics power",watts[0]]:null,["Upscaling",t.upscaling==="off"?"Off":t.upscaling==="on"?"On":"Not stated"],["Frame generation",t.fg==="off"?"Off":t.fg==="on"?"On":"Not stated"],["Game version",t.version||"Not noted"],t.scene?["Scene",t.scene]:null].filter(Boolean);
}
function testCard(x,g,named){
  var t=x.t,many=x.rows.some(function(r){return r.chip!==x.rows[0].chip;})||named,low=x.rows.some(function(r){return r.low1;}),range=x.rows.some(function(r){return r.lo;}),count=x.rows.some(function(r){return r.n>1;}),watts=x.rows.some(function(r){return r.watts;})&&many;
  var head=[many?"Chip":"",many&&watts?"Power":"","Setting","Average",low?"1% low":"",range?"Range":"",count?x.rows[0].place==="laptop"?"Laptops":"Tests":""].filter(Boolean);
  return "<section class='gt'><h3>"+evTag("measured")+" "+esc(t.source)+": "+outLink(t.url,t.page)+"</h3><div class='bm-vs-scroll'><table class='bm-vs-t gm-t'><thead><tr>"+head.map(function(h){return "<th scope='col'>"+h+"</th>";}).join("")+"</tr></thead><tbody>"+x.rows.map(function(r){
    return "<tr>"+[many?r.chip+(r.place==="laptop"?" Laptop":""):null,many&&watts?r.watts||"Not noted":null,GM_RES[r.res]+", "+r.preset,r.avg+" fps",low?r.low1?r.low1+" fps":"Not noted":null,range?r.lo?r.lo+"\u2013"+r.hi+" fps":"Not noted":null,count?String(r.n):null].filter(function(c){return c!==null;}).map(function(c,i){return i?"<td>"+esc(c)+"</td>":"<th scope='row'>"+esc(c)+"</th>";}).join("")+"</tr>";}).join("")+"</tbody></table></div><dl class='bm-facts'>"+
    testConditions(t,x.rows).map(function(f){return "<div><dt>"+f[0]+"</dt><dd>"+esc(f[1])+"</dd></div>";}).join("")+"</dl>"+(t.old?"<p class='bm-count'>"+esc(t.old)+" Treat it as a rough guide.</p>":"")+(low?"":"<p class='bm-count'>The page gives no 1% lows.</p>")+"</section>";
}
/* Below the maker's targets: what reviewers measured with this part, then with others in the same game. */
function gameTestsBlock(place,g,part){
  var all=gameTests(null,null,g.id);if(!all.length)return "";
  var own=part?gameTests(place,part.metric?part.name:part.key,g.id):[],mine=own.map(function(x){return x.t.id;}),others=gameTests(place,null,g.id).map(function(x){return {t:x.t,rows:x.rows.filter(function(r){return !part||r.chip!==part.name;})};}).filter(function(x){return x.rows.length;}),away=gameTests(place==="desktop"?"laptop":"desktop",null,g.id);
  var fold=function(title,l){return l.length?"<details class='gm-other'><summary>"+title+"</summary>"+l.map(function(x){return testCard(x,g,true);}).join("")+"</details>":"";};
  return "<div class='gt-block'><h2 class='gm-h'>Tests by reviewers</h2>"+(own.length?own.map(function(x){return testCard(x,g);}).join(""):"<p class='bm-count'>"+(part?"No reviewer test of "+withA(esc(part.name))+" in this game that BuildKit may show.":"Pick a part to see its tests.")+"</p>")+
    fold("Other "+(place==="desktop"?"desktop cards":"laptop chips")+" tested in "+esc(g.name),others)+fold((place==="desktop"?"Laptop chips":"Desktop cards")+" tested in "+esc(g.name)+" (not the same as "+(place==="desktop"?"desktop cards":"laptop chips")+")",away)+"</div>";
}
function gameNone(g){
  var fast=g.id==="cs2"||g.id==="fortnite",any=gameTests(null,null,g.id).length;
  return "<p class='bm-vs-say'><b>"+(any?esc(g.name)+" has reviewer tests, but no target from its maker.":"Not enough data for "+esc(g.name)+".")+"</b> "+(any?"The numbers below were measured on other computers. BuildKit doesn't turn them into a prediction for yours.":"BuildKit found no frame rate target from its maker, and no test results it may show. So there is no number here.")+"</p><p class='bm-count'>"+(fast?"The processor sets the pace in fast esports games, so the processor ranking is the closest guide.":"The graphics card sets the pace in this game, so the card ranking is the closest guide.")+"</p><div class='bm-acts'><button type='button' class='bm-link' data-labgo='"+(fast?"desk":"dgpu")+"'>"+(fast?"See processors ranked for games":"See graphics cards ranked for games")+"</button></div>";
}
function exactLine(m){
  return "<b>"+esc(m.source)+" tested this model: "+m.avg+" frames a second on average in "+esc(gameById(m.game).name)+" at "+GM_RES[m.res]+", "+esc(m.preset)+" settings, without upscaling.</b> "+(m.lo?"The frame rate ran from "+m.lo+" to "+m.hi+" during the test. ":"")+(m.cpu?"The test laptop had a "+esc(m.cpu)+(m.watts?" and "+m.watts+" of graphics power":"")+". ":"The page doesn't say which processor it had, so yours may differ. ")+outLink(m.url,"Read it on "+m.source);
}
function gameResultLaptop(g){
  var L=GM.lap&&LAPTOPS.find(function(x){return x.id===GM.lap;});if(!L)return "<p class='bm-vs-say'>Pick a laptop to see what tests of its graphics chip show.</p>"+gameTestsBlock("laptop",g,null);
  var tests=laptopGameTests(L,g.id),own=exactTests(L,g.id),chip=laptopBench(L).gpu,name=chip?chip.name:gpuKind({n:L.gpu}),power=chip?laptopPowerNote(L,chip):"";
  var more="<div class='bm-acts'><button type='button' class='bm-link' data-gmlap='"+esc(L.id)+"'>Open this laptop</button></div>",none="Nobody has tested this exact laptop for BuildKit.";
  if(!tests.length){
    var other=laptopGameTests(L)[0];
    return "<p class='bm-vs-say'><b>Not enough data for "+esc(g.name)+" on this laptop.</b> Game makers list desktop cards. A laptop chip with the same number is usually slower, and its speed changes with the power each laptop allows, so BuildKit doesn't compare the two.</p>"+(other?"<div class='bm-acts'><button type='button' class='bm-link' data-gmgame='"+esc(other.t.game)+"'>See "+esc(gameById(other.t.game).name)+" tests of the "+esc(name)+" chip</button></div>":"")+(power?"<p class='bm-count'>"+esc(power)+"</p>":"")+more;
  }
  var row=tests.reduce(function(l,x){return l.concat(x.rows);},[]).filter(function(r){return r.res===1080;}).sort(function(a,b){return (b.lo?1:0)-(a.lo?1:0)||b.n-a.n||a.avg-b.avg;})[0];
  return (own.length?"<p class='bm-vs-say gt-own'>"+evTag("measured")+" "+exactLine(own[0])+"</p>":"")+
    "<p class='bm-vs-say'><b>"+esc(tests[0].t.source)+" measured "+(row.n===1?"one laptop":row.n+" laptops")+" with this chip: "+row.avg+" frames a second"+(row.n===1?"":" on average")+" at 1080p, "+esc(row.preset)+" settings.</b> "+(row.lo?"The slowest reached "+row.lo+" and the fastest "+row.hi+", a "+Math.round((row.hi/row.lo-1)*100)+"% gap with the same chip. Your laptop could land anywhere in that range.":"Laptops with the same chip can differ a lot, so treat it as a rough guide.")+(own.length?"":" "+none)+"</p>"+
    (power?"<p class='bm-count'>"+esc(power)+"</p>":"")+tests.map(function(x){return testCard(x,g);}).join("")+more;
}
/* ---------- What is known about one laptop ----------
   What is known, and what is not, about the things that make one laptop faster than another with the same chips.
   Nothing here turns watts into speed: the gain differs from game to game and from laptop to laptop. */
function laptopSpeedFacts(L){
  var chip=laptopBench(L).gpu,gpu=Boolean(L.vram||chip&&chip.kind==="gpu"),apple=/^Apple/.test(String(L.cpu||"")),known=[],miss=[];
  if(gpu){
    if(Number.isFinite(L.tgp))known.push(["Graphics power",laptopPowerNote(L,chip)||"Up to "+L.tgp+"W."]);else miss.push("the graphics power limit in watts");
    if(L.vram&&L.vram<8)known.push(["Graphics memory",L.vram+"GB. Cyberpunk 2077's maker asks for 8GB at high settings."]);
    if(L.graphicsSwitch)known.push(["Graphics switch",L.graphicsSwitch+". The graphics chip can drive the screen directly, which usually adds some speed in games."]);
    else miss.push("a MUX switch (it lets the graphics chip drive the screen directly)");
  }
  if(L.ramGB&&!apple){
    if(L.ramSlots===1&&!L.ramSoldered)known.push(["Memory slots","One slot, so the memory always runs in single channel. That slows some games."]);
    else if(L.ramSlots===1)known.push(["Memory slots","One slot beside the soldered memory. A stick in it lets the memory run in dual channel, which is faster in games."]);
    else if(L.ramSlots){known.push(["Memory slots",(L.ramSlots===1?"One slot":L.ramSlots+" slots")+(L.ramSoldered?" plus soldered memory":"")+". Two matching sticks are faster than one in games."]);miss.push("one memory stick or two");}
    else if(L.ramSoldered)known.push(["Memory","Soldered, so it can't be changed later."]);
    else miss.push("one memory stick or two");
  }
  miss.push("the processor's power limit","how much it slows down in long sessions");
  var x=laptopGameTests(L)[0],top=x&&x.rows.filter(function(r){return r.lo;})[0];
  return {known:known,miss:miss,exact:exactTests(L)[0]||null,spread:top?{game:gameById(x.t.game),row:top,url:x.t.url}:null};
}
function laptopSpeedBlock(L){
  var f=laptopSpeedFacts(L),x=f.spread;
  return (f.exact?"<p class='gt-own'>"+evTag("measured")+" "+exactLine(f.exact)+"</p>":"")+"<h4>What can change its speed</h4><ul class='mini-list'>"+f.known.map(function(k){return "<li><b>"+k[0]+":</b> "+esc(k[1])+"</li>";}).join("")+
    (x?"<li><b>Same chip, different laptops:</b> "+outLink(x.url,"Notebookcheck")+" tested "+x.row.n+" laptops with this chip in "+esc(x.game.name)+". They ran from "+x.row.lo+" to "+x.row.hi+" frames a second at 1080p, "+esc(x.row.preset)+" settings. <button type='button' class='bm-link' data-lapgame='"+esc(L.id)+"'>See the tests</button></li>":"")+
    "<li><b>Not in our records:</b> "+esc(andList(f.miss))+". Ask the seller, because each one changes real speed.</li></ul>";
}

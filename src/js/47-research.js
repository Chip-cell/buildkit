/* Performance Lab 4.1. Keep benchmark joins independent of the active filters. */
var Lab41=(()=>{
const cats={desk:'Desktop CPUs',cpu:'Laptop CPUs',dgpu:'Desktop GPUs',gpu:'Laptop GPUs',igpu:'Integrated graphics'},
tabs={compare:'Compare',rank:'Rankings',db:'Hardware Database',games:'Game Check',upgrade:'Upgrade Checker'},
titles=['Overview','Key differences','Benchmark results','Gaming performance','Productivity','Power and efficiency','Specifications','Pricing and value','Upgrade recommendation','Final verdict'],
labels={render:'3D rendering',game:'Gaming index',rt:'Ray tracing index',play:'Cyberpunk 2077 · 1080p Ultra',az1080:'Aztec Ruins · 1080p Normal',az1440:'Aztec Ruins · 1440p High',az2160:'Aztec Ruins · 4K High',video:'Video composition',tone:'Local tone mapping · 4K',face:'Face detection',ocean:'Ocean simulation'},
units={render:'samples/min',game:'index',rt:'index',play:'FPS',az1080:'FPS',az1440:'FPS',az2160:'FPS',video:'frames/s',tone:'MPixels/s',face:'MPixels/s',ocean:'iterations/s'},
defaults={desk:['Ryzen 5 5600','Ryzen 5 9600X','Ryzen 7 7800X3D','Ryzen 7 9800X3D'],dgpu:['RTX 5060 8GB','RTX 5070 12GB','RTX 5060 Ti 16GB','RTX 5070 Ti 16GB'],gpu:['RTX 4060 Laptop','RTX 4070 Laptop','RTX 5060 Laptop','RTX 5070 Laptop'],cpu:['Ryzen 7 7840HS','Ryzen 7 8845HS','Core i7-13700H','Core i7-12700H'],igpu:['Radeon 780M','Radeon 680M']},
jobs=['Competitive gaming','AAA gaming','Video editing','Blender and 3D rendering','Programming','Streaming','AI and machine learning','Office and studies','General use'],
cache=new Map(),E=esc,keys=Object.keys,join=(a,f)=>a.map(f).join(''),money=x=>x?fmt(x):'—',num=x=>x==null?'—':+x.toFixed(3),pct=(x,y)=>x&&y?((x>y?'+':'')+Number(((x/y-1)*100).toFixed(1))+'%'):'—',
btn=(a,t,id='',cl='',disabled=false)=>`<button type="button" data-act="${a}" data-val="${E(id)}" class="${cl}" ${disabled?'disabled':''}>${t}</button>`,
opts=(list,v)=>join(list,x=>`<option value="${E(x[0])}" ${x[0]==v?'selected':''} ${x[2]?'disabled':''}>${E(x[1])}</option>`),
select=(key,ar,v)=>`<select aria-label="${E(key)}" data-field="${key}">${opts(ar,v)}</select>`,
note=t=>`<p class="rn">${t}</p>`,detail=(name,html)=>`<details><summary>${name}</summary>${html}</details>`,
read=(s,d)=>{try{return JSON.parse(localStorage.getItem('lab41.'+s))??d}catch{return d}},write=(s,d)=>{try{localStorage.setItem('lab41.'+s,JSON.stringify(d))}catch{}};
let k,root,D,rows,view,slots=[],tray=[],mode='rating',metric='render',sort='rating',asc=false,limit=40,filters={},job=3,game={},plan,selected=[];
const desktop=()=>hasPrices(k),slot=()=>k==='desk'?'cpu':'gpu',graphics=()=>isGraphics(k),ref=m=>D.reference.scales[k+'.'+m],
find=n=>rows.find(r=>r.name===n),current=()=>desktop()&&find(gamePartName(slot(),CAT[slot()][sel[slot()]])),
raw=(r,m)=>r?.data[m],eligible=(r,m)=>!!raw(r,m)&&ref(m)?.n>=5&&(m!=='render'||(benchVersion(r.b)==='Blender '+D.reference.blender&&r.b.tests>=5)),
score=(r,m=metric)=>eligible(r,m)?Math.min(100,100*raw(r,m)/ref(m).ceiling):null,
value=r=>{const q=score(r)*D.reference.unitBudget[k]/100/r.price;return r.price&&q?100*q/(1+q):null},
round=x=>x==null?'—':Number(x.toFixed(1)),price=r=>r.price?(desktop()?'':'Laptop ')+fmt(r.price):'Price unavailable';
function dataset(kind){
 if(cache.has(kind))return cache.get(kind);
 const desk=hasPrices(kind),part=kind==='desk'?'cpu':'gpu',base=benchRows(kind,'render'),g=desk?benchRows(kind,'game'):[],used=new Set(),play=kind==='gpu'?benchRows(kind,'play').byKey:{};
 function record(b,a){
  const r=a||b,key=b?.key||a.render||a.name,id=kind+'|'+key,s=D.specs[id]||{},p=play[key],data={};
  if(b){used.add(b);data.render=b.score}
  if(a?.tested)data.game=a.game;if(a?.rt)data.rt=a.rt;if(p)data.play=p.score;
  for(const [m,v] of Object.entries(D.observations[id]||{}))data[m]=v[0];
  const items=desk?CAT[part].filter(c=>a?gamePartName(part,c)===a.name:(part==='cpu'?benchData().parts:benchData().cards)[c.id]===key):
    LAPTOPS.filter(l=>(benchData().laptops[l.id]||[])[isGraphics(kind)?0:1]===key);
  const offers=items.map(c=>({c,name:desk?c.n:laptopFullName(c),p:desk?c.priceBasis==='VERIFIED'?c.price:null:laptopPriceIsEst(c)?null:laptopBuyPrice(c)})).sort((a,b)=>(a.p||Infinity)-(b.p||Infinity));
  const c=desk?offers[0]?.c:null,date=D.release[id];
  return {name:r.name,brand:r.brand,gen:r.gen,arch:r.design,cores:r.cores,threads:r.threads,watts:c?.tdpBase||c?.tdp||r.tgp?.[1],socket:c?.socket,vram:r.vram?.join(' / '),year:date?.slice(0,4),date,key,id,s,b,a,p,data,offers,c,price:offers[0]?.p||null};
 }
 const list=g.map(a=>record(base.byKey[a.render]||base.byKey[a.name],a)).concat(base.filter(b=>!used.has(b)).map(b=>record(b)));
 if(kind==='gpu')for(let t of gamesData().tests)for(let z of t.rows){
  let key=z.chip;if(z.place==='laptop'&&!list.some(r=>r.key===key))list.push({key,name:key+' Laptop',brand:benchBrand(key),gen:benchGen(key),arch:benchDesign(key,kind),s:{},data:{},offers:[]})
 }
 cache.set(kind,list);return list;
}
function category(kind){
 if(k===kind)return;k=kind;rows=dataset(k);write('category',k);metric='render';sort='rating';asc=false;filters={};tray=[];limit=40;game={};
 slots=[...new Set([...defaults[k].map(find).filter(Boolean),...rows.filter(r=>eligible(r,'render'))])].slice(0,2);
}
function path(v,arr=[]){let q=new URLSearchParams({research:k,view:v,metric,mode});arr.filter(Boolean).forEach(r=>q.append('id',r.name));return q.toString()}
function go(v,arr=slots){
 if(v==='results'||v==='profile'){
  selected=[...new Set(arr.filter(Boolean))].slice(0,4);if(!selected.length)return;
  slots=selected.length===1?[selected[0],null]:selected.slice();
  if(selected.length>1){let names=selected.map(r=>r.name);write(k,[names,...read(k,[]).filter(a=>String(a)!==String(names))].slice(0,4))}
  game={};
 }
 try{history.pushState(null,'','#'+path(v,slots))}catch{}
 show(v);window.scrollTo(0,0)
}
function open(){
 root=byId('research');if(!READY.laptops||!BENCHMARKS?.lab41){root.textContent='Loading hardware and test results…';return}
 D=BENCHMARKS.lab41;bind();let q=new URLSearchParams(location.hash.slice(1)),kind=q.get('research')||read('category','desk');
 category(Object.hasOwn(cats,kind)?kind:'desk');
 if(metrics().includes(q.get('metric')))metric=q.get('metric');
 if(['actual','relative','rating'].includes(q.get('mode')))mode=q.get('mode');
 const arr=[...new Set(q.getAll('id').map(find).filter(Boolean))].slice(0,4);
 let v=q.has('play')?'games':q.has('lab')?'legacy':q.get('view');
 if(arr.length)slots=arr.length>1?arr:[arr[0],null];
 if(arr.length&&['results','profile'].includes(v)){selected=arr;if(arr.length>1)write(k,[arr.map(r=>r.name),...read(k,[]).filter(a=>String(a)!==String(arr.map(r=>r.name)))].slice(0,4))}
 else if(!Object.hasOwn(tabs,v)&&v!=='legacy')v='compare';
 show(v)
}
function show(v){
 if(!root||!D){open();if(!D)return}
 root.classList.remove('diffonly');view=v;const results=['results','profile'].includes(v);
 LAB_VIEW=v==='games'?'games':'chips';byId('labGames').hidden=v!=='games';byId('labChips').hidden=v!=='legacy';
 root.innerHTML=`<nav class="rnav">${join(keys(tabs),a=>btn('tab',tabs[a],a,a===(results?'compare':v==='legacy'?'rank':v)?'on':''))}</nav>`+
 (v==='games'?'':results?resultsPage():`<div class="rhero"><h2>${v==='compare'?'Compare hardware. <span>Understand the difference.</span>':tabs[v]||'Test explorer'}</h2></div>
 <div class="rline">${join(keys(cats),a=>btn('kind',cats[a],a,k===a?'on':''))}</div>`+
 (v==='rank'||v==='db'?directory():v==='legacy'?'':home(v==='upgrade')));
 if(v==='games')renderGames();if(v==='legacy')renderBenchmarks();
 if(results){measure();needHistory().then(()=>root.querySelectorAll('[data-trail]').forEach(el=>{el.innerHTML=trailChart(desktop()?'parts':'laptops',el.dataset.trail)})).catch(()=>{})}
}
function measure(){root.style.setProperty('--head',Math.ceil(document.querySelector('header.site').getBoundingClientRect().height)+'px')}
function icon(i){
 const pins=join(Array.from({length:12}),(_,j)=>`<path d="M${16+j*4} 6v52 M12 ${10+j*4}h52"/>`);
 return `<svg class="ricon" viewBox="0 0 78 64" aria-hidden="true"><defs><linearGradient id="metal${i}" x2=".7" y2="1"><stop stop-color="#728990"/><stop offset=".43" stop-color="#edf3f3"/><stop offset="1" stop-color="#849399"/></linearGradient></defs>${graphics()?`<rect x="2" y="14" width="74" height="37" rx="4" fill="url(#metal${i})"/><path stroke="#b6995a" stroke-width="4" d="M12 53h38"/>${join([22,56],x=>`<circle cx="${x}" cy="32" r="16" fill="#182629"/>${join([...Array(9)],(_,j)=>`<path transform="translate(${x} 32) rotate(${j*40})" fill="#65787e" d="M0 0 Q-9 -6 -3 -14 L3 -13 Z"/>`)}<circle cx="${x}" cy="32" r="4" fill="#69ada7"/>`)}`:`<g stroke="#bfa067" stroke-width="2">${pins}</g><rect x="13" y="7" width="50" height="50" rx="4" fill="#19575a"/><rect x="18" y="12" width="40" height="40" rx="5" fill="url(#metal${i})"/><path d="M22 17h6l-6 6" fill="#526568"/>`}</svg>`
}
function teaser(r,i){return `<div class="rmodel">${icon(i)}<div><small>${E(r.brand)} · ${E(r.gen||r.arch||cats[k])}</small><strong>${E(r.name)}</strong>${E(price(r))}</div></div>`}
function link(arr){return `<a href="#${E(path(arr.length===1?'profile':'results',arr))}">${arr.map(r=>E(r.name)).join(' <small>vs</small> ')} ↗</a>`}
function nearby(r){
 const other=rows.filter(x=>x!==r),priced=other.filter(x=>x.price&&r.price).sort((a,b)=>Math.abs(a.price-r.price)-Math.abs(b.price-r.price)),
 similar=other.filter(x=>eligible(x,metric)&&eligible(r,metric)).sort((a,b)=>Math.abs(score(a)-score(r))-Math.abs(score(b)-score(r)));
 return [['Similar · '+labels[metric],similar.slice(0,2)],['Within 15% of '+money(r.price),priced.filter(x=>Math.abs(x.price/r.price-1)<=.15).slice(0,2)],['Lower price',priced.filter(x=>x.price<r.price).slice(0,2)],['Higher '+labels[metric].toLowerCase()+' value',value(r)?priced.filter(x=>value(x)>value(r)).slice(0,2):[]],['Upgrade candidates · '+labels[metric],similar.filter(x=>score(x)>score(r)*1.1&&(!r.price||x.price)).slice(0,2)]].filter(a=>a[1].length).map(([t,l])=>group(t,l.map(x=>[r,x]))).join('')
}
function group(t,list){return `<div class="rgroup"><h4>${E(t)}</h4>${join(list,link)||note('Your next comparison will appear here.')}</div>`}
function home(up){
 let r=slots.find(Boolean),cur=current(),picks=[...new Set([...defaults[k].map(find).filter(Boolean),...rows.filter(x=>eligible(x,'render'))])];
 return (up?note(cur?'Your current build uses '+E(cur.name)+'. Select a replacement to review costs and fit.':'Select your current hardware first. Laptop prices cover the whole system.'):'')+
 `<div class="rgrid picks">${join(slots,(x,i)=>`<div class="rbox n${i}"><div class="rflex"><b>${up?(i?'Upgrade '+i:'Current'):'Component '+(i+1)}</b>${btn('clear',i>1?'Remove':'Clear',i,'text')}</div><div class="rsearch"><input aria-label="Component ${i+1}" autocomplete="off" placeholder="Search ${cats[k].toLowerCase()}…" data-pick="${i}" value="${E(x?.name||'')}"><div class="rsuggest"></div></div>${x?teaser(x,i):note('Choose a model from the list.')}</div>`)}<span class="rvs">VS</span></div>
 <div class="rflex actions"><div>${btn('swap','⇄ Swap')} ${slots.length<4?btn('add','＋ Add component'):''}</div>${btn('compare','Compare →','','primary',slots.filter(Boolean).length<2)}</div>
 ${cur?btn('current','Compare with my current build · '+E(cur.name),'','text'):btn('build',desktop()?'Open my PC builder →':'Explore laptops →','','text')}
 <div class="rgrid">${group('Featured comparisons',[[picks[0],picks[1]],[picks[2],picks[3]]])}${group('Recently compared',read(k,[]).map(a=>a.map(find).filter(Boolean)).filter(a=>a.length>1))}${r?nearby(r):''}</div>`
}
const metrics=()=>keys(labels).filter(m=>ref(m)?.n>=5),choose=()=>select('Rating',metrics().map(m=>[m,labels[m]]),metric),
 source=m=>m==='render'?'Blender Open Data':m==='play'?'Notebookcheck':['game','rt'].includes(m)?'Calculated · BuildKit':m.startsWith('az')?'GFXBench 5.0 · synthetic':'CompuBench '+(['tone','ocean'].includes(m)?'2.0':'1.5'),
 multi=(fn)=>`<div class="rgrid">${join(selected,(r,i)=>`<div class="rbox n${i}">${fn(r,i)}</div>`)}</div>`;
function methodology(){
 let s=D.sources;
 return detail('Scoring method & sources · '+D.reference.version,note('Each rating gives one test 100% weight. Divide its result by the frozen category maximum, multiply by 100 and cap at 100. At least five reference entries are required. Filters never change the maximum. No overall score. Blender requires five runs of '+D.reference.blender+'. Relative bars use the first model as 100%.')+
 note('Reference maxima and entry counts · '+metrics().map(m=>labels[m]+' '+ref(m).ceiling+' ('+ref(m).n+')').join(' · '))+
 note('For value, q = rating ÷ 100 × '+money(D.reference.unitBudget[k])+' ÷ verified price. Value = 100 × q ÷ (1 + q). Laptop prices cover complete systems. Lower prices raise value only.')+
 note(outLink(benchData().url,'Blender Open Data')+' · CC0. '+outLink(s.archive.replace('raw.githubusercontent.com','github.com').replace('/14d','/tree/14d'),s.author)+' · Windows medians matched by BuildKit. '+outLink(s.releases,'InnoReviews')+' · matched release dates. Both under '+outLink(s.license,'CC BY 4.0')+' · imported '+s.collected+'.'))
}
function evidence(r,m){
 const b=r.b,p=r.p;
 if(!raw(r,m))return 'Unavailable';
 if(m==='render')return outLink(benchData().url,benchVersion(b))+' · '+benchData().readOn+' · '+b.tests+' runs · '+(b.tests<5?'range ':'typical range ')+benchRange(b)+' · '+benchTrust(b)[0]+' confidence. Median across submitted systems, Monster + Junkshop + Classroom. Typical range covers the middle 50% (full range below five runs). '+b.low+' low runs excluded. '+(b.key!==r.name?'Chip-level match to '+E(b.key)+'. ':'');
 if(m==='play')return outLink(p.url,'Notebookcheck')+' · '+p.when+' · collected '+gamesData().testsReadOn+' · '+p.tests+' laptops · '+(p.lo!==p.hi?p.lo+'–'+p.hi:'range unknown')+' · average at native 1080p Ultra. Limited confidence across laptop configurations. Game build unreported.';
 if(['game','rt'].includes(m))return outLink(TOMS[slot()],"Tom’s Hardware")+' · rounded catalogue index from published gaps. '+(m==='rt'?'Eight games, 1080p native, Ryzen 7 9800X3D, June 2026 · read 2026-12-25.':k==='desk'?'17 games, 1080p, RTX 5090, October 2026 · read 2026-12-24.':'11 games, native, Ryzen 7 9800X3D, June 2026 · read 2026-12-24.')+' Exact builds, run counts and ranges unavailable. Indicative only.';
 return source(m)+' · Windows '+(m.startsWith('az')?'DX12 offscreen':'OpenCL')+' · '+D.sources.collected+' · device '+E(D.observations[r.id][m][1])+' · median from '+outLink(D.sources.archive.replace('raw.githubusercontent.com','github.com').replace('/14d','/tree/14d'),'Kishonti')+'. Exact sample count and spread unavailable. Limited confidence.'
}
function separate(a,b){return eligible(a,'render')&&eligible(b,'render')&&a.b.lo>b.b.hi&&a.b.score>b.b.score*1.05&&[a,b].every(r=>benchTrust(r.b)[0]!=='Low'&&r.b.hi>r.b.lo)}
function leader(){
 let [a,...rest]=selected.slice().sort((a,b)=>b.b?.score-a.b?.score);return rest.length&&rest.every(b=>separate(a,b))?a:null
}
function bars(xs,unit,kind,win){
 const max=kind==='rating'?100:Math.max(1,...xs.map(x=>x||0));
 return join(selected,(r,i)=>{const x=xs[i];return `<div class="rbar n${i}"><div class="rflex"><b>${E(r.name)}${win===r?' · Lead':''}</b><span>${x?(kind==='rating'||kind==='relative'?round(x):num(x))+' '+unit:'—'} <small>${!i?'Base':pct(x,xs[0])}</small></span></div><div class="rtrack"><div style="width:${100*(x||0)/max}%"></div></div></div>`})
}
function chart(m){
 let xs=selected.map(r=>raw(r,m)),mix=m==='render'&&new Set(selected.filter(r=>r.b).map(r=>r.b.ver)).size>1,win=m==='render'&&leader();
 if(!xs.some(Boolean))return '';
 let data=mode==='rating'?selected.map(r=>score(r,m)):mode==='actual'?xs:xs.map(x=>x&&xs[0]?100*x/xs[0]:null);
 let unavailable=mix?'Different Blender versions. Compare raw readings separately below.':!data.some(Boolean)?'No eligible score or matching baseline.':'';
 return `<div class="rchart"><small>${source(m)}</small><h4>${labels[m]}</h4>${unavailable?note(unavailable):bars(data,mode==='rating'?'/100':mode==='actual'?units[m]:'%',mode,win)}
 ${selected.length>1&&!unavailable?note(win?E(win.name)+' leads on rendering. Typical ranges are separate.':'No clear winner. Ranges overlap or uncertainty is insufficiently documented.'):''}
 ${detail('Raw results & confidence',join(selected,r=>note('<b>'+E(r.name)+' · '+(raw(r,m)?num(raw(r,m))+' '+units[m]:'—')+'</b><br>'+evidence(r,m))))}</div>`
}
function differences(r){
 let a=[];
 for(let x of selected.filter(x=>x!==r)){
 const vs=' than '+E(x.name);
 if(separate(r,x))a.push(pct(r.b.score,x.b.score)+' rendering throughput'+vs);
 if(r.price&&x.price&&r.price<x.price)a.push(fmt(x.price-r.price)+' less'+vs+' ('+pct(r.price,x.price)+')');
 for(let [n,u] of [['cores','physical cores'],['threads','threads'],['l3','MB more L3 cache'],['vram','GB more VRAM']]){
 let d=Number(r[n]??r.s[n])-Number(x[n]??x.s[n]);if(d>0)a.push(d+(['cores','threads'].includes(n)?' more ':' ')+u+vs)}
 }
 return '<h4>'+E(r.name)+'</h4>'+(a.length?'<ul>'+join(a,t=>'<li>'+t+'</li>')+'</ul>':note('No confirmed advantage on the available evidence.'))
}
function gamePanel(){
 const matched=gamesData().tests.flatMap(t=>t.rows.map(z=>({t,z,i:selected.findIndex(r=>k==='dgpu'&&z.place==='desktop'?r.name===z.chip:k==='gpu'&&z.place==='laptop'&&r.key===z.chip)}))).filter(x=>x.i>=0);
 let list=matched;const controls=[];
 for(let [id,options] of [['game',gamesData().games.map(g=>[g.id,g.name]).concat(['Black Myth Wukong','Hogwarts Legacy','Marvel Rivals','Minecraft'].map(x=>[x,x]))],['res',[[1080,'1080p'],[1440,'1440p'],[2160,'4K']]],['preset',['Low','Medium','High','Very High','Ultra'].map(x=>[x,x])]]){
  let possible=[...new Set(list.map(x=>String(id==='game'?x.t.game:x.z[id])))];
  if(!possible.includes(game[id]))game[id]=possible[0];
  for(let v of possible)if(!options.some(x=>x[0]==v))options.push([v,v]);
  controls.push(select('fps-'+id,[...(!possible.length?[['','No '+id+' data']]:[]),...options.map(([x,l])=>[x,l,!possible.includes(String(x))])],game[id]||''));
  list=list.filter(x=>String(id==='game'?x.t.game:x.z[id])===game[id])
 }
 let html=`<div class="rline">${controls.join('')}</div><div class="rline">${join(['Ray tracing','DLSS','FSR','XeSS','Frame generation'],t=>btn('none',t,'','',true))}</div>`+note('Only recorded settings are selectable. No paired feature-on tests. Deltas use the first component and the same review group.');
 for(let t of new Set(list.map(x=>x.t))){
 let zs=selected.map((r,i)=>list.find(x=>x.i===i&&x.t===t)?.z);
 html+='<h4>Measured · average FPS</h4>'+bars(zs.map(z=>z?.avg),'FPS')+join(zs,(z,i)=>z?note(E(selected[i].name)+' · '+z.n+' sample(s) · 1% low '+(z.low1||'—')+' · range '+(z.lo?z.lo+'–'+z.hi:'—')+(z.cpu?' · '+E(z.cpu):'')+(z.watts?' · '+E(z.watts):'')+(desktop()&&selected[i].price?' · '+money(selected[i].price/z.avg)+' per FPS':'')):'')+
 note(outLink(t.url,t.source)+' · '+E(t.tested)+' · '+E(t.cpu)+' · '+E(t.version||'version unknown')+' · scaling '+E(t.upscaling||'unknown')+' · frame generation '+E(t.fg??'unknown')+' · collected '+gamesData().testsReadOn+'. Limited confidence across systems.')
 }
 const exact=gamesData().models.filter(z=>k==='gpu'&&selected.some(r=>r.key===z.chip)&&z.game===game.game&&z.preset===game.preset&&z.res==game.res);
 if(exact.length)html+=detail('Individual review laptops',join(exact,z=>note(outLink(z.url,z.name)+' · '+E(z.cpu)+' · '+E(z.watts)+' · '+z.avg+' FPS average · '+z.lo+'–'+z.hi+' '+E(z.range))));
 return html+(!matched.length?note('No measured game FPS for this selection.'):'')+btn('tab','Game Check · system requirements & targets →','games','text')
}
function specs(){
 let common=[['Release','date'],['Generation','gen'],['Architecture','arch'],['Process','node'],['Base GHz','base'],['Boost GHz','boost']],
 groups=graphics()?{'Chip & memory':[...common,['CUDA cores','cuda'],['VRAM GB','vram'],['Type','type'],['Bus bits','bus'],['Bandwidth','bandwidth'],['Cache','cache'],['RT hardware','rtGen'],['AI hardware','ai']],
 'Board & media':[['PCIe','pcie'],['Power limit W','watts'],['PSU W',r=>r.c?.rec],['Codec','codec'],['Outputs','outputs'],['Board',r=>r.c?.n],['Length mm',r=>r.c?.exactPhysicalData?r.c.lengthMm:null],['Slots',r=>r.c?.exactPhysicalData?r.c.thicknessSlots:null]]}:
 {'Processor':[...common,['Physical cores','cores'],['P-cores','pc'],['E-cores','ec'],['Threads','threads'],['L1 KB','l1'],['L2 MB','l2'],['L3 MB','l3']],
 'Platform & power':[['Socket','socket'],['Memory',r=>r.socket==='AM5'?'DDR5':null],['Max GB','maxRam'],['Channels','channels'],['PCIe','pcie'],['Graphics','igpu'],['NPU','npu'],['Rated W','watts'],['Max °C','temp'],['Overclocking','oc']]};
 return '<label><input type="checkbox" id="rdiff"> Show differences only</label>'+join(keys(groups),g=>`<details open><summary>${g}</summary><div class="rscroll"><table><thead><tr><th>Field</th>${join(selected,r=>'<th>'+E(r.name)+'</th>')}</tr></thead><tbody>${join(groups[g],([label,f])=>{let x=selected.map(r=>typeof f==='function'?f(r):r[f]??r.s[f]);return `<tr class="${new Set(x.filter(v=>v!=null).map(String)).size>1?'diff':'same'}"><th>${label}</th>${join(x,v=>'<td>'+E(v??'—')+'</td>')}</tr>`})}</tbody></table></div></details>`)+note('— Unverified or unavailable. Architecture is identified by family where known. '+selected.map(r=>r.s.url?outLink(r.s.url,r.name):'').join(' '))
}
function platform(r){
 if(!desktop()||!r.c)return '';
 let part=slot(),direct={...sel,[part]:CAT[part].indexOf(r.c)},checks=compatChecks(direct,CAT,wifiReq);
 let board=part==='cpu'?CAT.mobo.filter(m=>m.socket===r.socket&&m.priceBasis==='VERIFIED'&&(!m.supportedCpuGenerations||m.supportedCpuGenerations.includes(r.c.generation))).slice(0,4):[];
 return detail('Fit with your PC',note(checks.some(x=>x[0]==='fail')?'Direct swap conflicts with this build.':'No known direct conflict.')+join(checks.filter(x=>x[0]!=='pass'),x=>note(x[1]))+(board.length?note('Matching socket · '+board.map(x=>E(x.n)).join(' / ')+'. Verify firmware and memory before buying.'):''))
}
function pricing(r,i){
 let x=r.offers[0],offer=r.offers.filter(y=>y.p).flatMap(y=>trustedOffers(y.c)).sort((a,b)=>a.p-b.p)[0],a=selected[0],delta=r.price&&a.price?r.price-a.price:null,
 per=y=>y.price&&eligible(y,metric)?raw(y,metric)*1000/y.price:null;
 return '<h4>'+E(r.name)+'</h4><strong>'+price(r)+'</strong>'+note(E(x?.name||'No linked model'))+
 (offer?note('Lowest verified · '+fmt(offer.p)+' · '+(offer.sourceUrl?outLink(offer.sourceUrl,offer.retailer||'Store'):E(offer.retailer))+' '+E(offer.checkedAt||'')):'')+
 (i&&delta!=null?note((delta>0?'+':'')+fmt(delta)+' · '+pct(r.price,a.price)+' vs first'):'')+
 (per(r)?note(num(per(r))+' '+units[metric]+' per ₹1,000 '+(i&&per(a)?'('+pct(per(r),per(a))+')':'')+' · Value '+round(value(r))+'/100'):'')+
 (x?detail('Price history',`<div data-trail="${E(x.c.id)}">Checking readings…</div>`):'')+
 (desktop()?platform(r)+btn('check','Use in my build',i,'',!r.c||!r.price):detail('Laptop models · '+r.offers.length,join(r.offers,x=>btn('laptop',E(x.name)+' · '+money(x.p),x.c.id,'text'))))
}
function check(r){
 const part=slot(),i=CAT[part].indexOf(r.c),fixed=Object.fromEntries(SLOT_KEYS.map(s=>[s,sel[s]])),out=byId('rplan');plan=null;
 fixed[part]=i;
 let held=s=>lockedMap[s]||ownedMap[s],candidate=fixed,checks=s=>compatChecks(s,CAT,wifiReq).filter(x=>x[0]!=='pass'),blocked=s=>checks(s).some(x=>x[0]==='fail'),before=desktopTotal();
 let msg='<h4>Check against your current build</h4>';
 if(held(part)&&sel[part]!==i)msg+=note('This part is locked or marked as owned. Release it in the builder first.');
 else{
 if(blocked(fixed)){
  msg+=note('A direct swap conflicts with your build.')+join(checks(fixed).filter(x=>x[0]==='fail'),x=>note(x[1]));
  let flex={...fixed};for(let s of ['mobo','ram','cool'])if(!held(s))delete flex[s];
  candidate=optimizeDesktop(budget,uc,res,flex,ownedMap,lockedMap,CAT,setupCost(),wifiReq,{goal})
 }
 if(candidate&&!blocked(candidate)){
  let changes=SLOT_KEYS.filter(s=>candidate[s]!==sel[s]),total=buildTotalWithOwned(candidate,ownedMap,CAT,setupCost())+fanPrice(candidate),valid=changes.every(s=>CAT[s][candidate[s]].priceBasis==='VERIFIED');
  msg+=join(changes,s=>note(E(CAT[s][sel[s]].n)+' → <b>'+E(CAT[s][candidate[s]].n)+'</b> · '+money(CAT[s][candidate[s]].price)))+
  note('Board, memory & cooler · '+['mobo','ram','cool'].map(s=>E(CAT[s][candidate[s]].n)).join(' / '))+
  note('Replacement parts · '+(valid?fmt(changes.reduce((n,s)=>n+CAT[s][candidate[s]].price,0)):'Price incomplete')+' · Whole setup '+(Number.isFinite(total)?fmt(total)+(Number.isFinite(before)?' ('+fmt(total-before)+' change)':'')+(total>budget?' · Over budget':''):'unpriced'))+
  join(checks(candidate),x=>note(x[1]));
  if(changes.length&&valid){plan=Object.fromEntries(SLOT_KEYS.map(s=>[s,candidate[s]]));msg+=btn('apply','Confirm listed changes','','primary')}
  else if(!changes.length)msg+=note('Already selected.')
 }else msg+=note('No compatible automatic platform change found. Your parts are unchanged.')
 }
 out.innerHTML=msg+btn('build','Open builder without changes');out.scrollIntoView({block:'center'})
}
function advice(){
 const needs=['Comparable competitive game tests with frame-time lows','Matched AAA game settings and driver versions','Matched editing and export tests','Rendering','Matched compilation times','Concurrent game and stream tests','Same-model inference tests','Matched office benchmarks','A broader mix of applications'];
 let w=job===3?leader():null,a=selected.find(x=>x!==w),fit=w&&desktop()&&w.c&&!lockedMap[slot()]&&!ownedMap[slot()]?compatChecks({...sel,[slot()]:CAT[slot()].indexOf(w.c)},CAT,wifiReq):null;
 if(!w||!fit||fit.some(c=>c[0]==='fail')||!selected.every(x=>x.price)||selected.length!==2)return note('No buying recommendation for '+E(jobs[job].toLowerCase())+'. '+(job===3?'A decision needs two comparable rendering results with clearly separated ranges, verified prices and a compatible desktop build.':needs[job]+' are missing or too limited to support a choice.')+' Confidence is insufficient.');
 let delta=w.price-a.price;
 return '<h4>'+E(w.name)+' for rendering</h4>'+note(pct(w.b.score,a.b.score)+' measured Blender throughput vs '+E(a.name)+' for '+fmt(Math.abs(delta))+(delta>=0?' more':' less')+'. '+(w.b.score/w.price<a.b.score/a.price?'You get less throughput per rupee.':'Rendering value is at least as good.')+' Confidence · '+([a,w].every(x=>benchTrust(x.b)[0]==='High')?'High':'Medium')+'. '+fit.filter(x=>x[0]==='verify').length+' compatibility details to check. Other workloads may differ.')+btn('check','Use in my build',selected.indexOf(w))
}
function resultsPage(){
 const sec=(i,html)=>`<section class="rsection" id="rl${i}"><h3>${titles[i]}</h3>${html}</section>`,a=selected[0],
 charts=ms=>join(ms,chart),win=leader();
 return `<div class="rflex">${btn('tab','← Edit comparison','compare','text')}<small>${cats[k]}</small>${btn('share','Copy link')}</div>
 <div class="rsticky"><div class="rnames">${join(selected,(r,i)=>`<b class="n${i}">${E(r.name)}</b>`)}</div><div class="rline">${join(titles,(t,i)=>btn('jump',t,i,'text'))}</div></div>`+
 sec(0,'<div class="rflex"><b>BuildKit score · '+labels[metric]+'</b>'+choose()+'</div>'+multi((r,i)=>teaser(r,i)+`<div class="rscore">${round(score(r))}<small> / 100</small></div>`+note(keys(r.data).length+' metrics · '+(score(r)?metric==='render'?benchTrust(r.b)[0]+' confidence':'Indicative':'Rating unavailable')))+methodology())+
 sec(1,(selected.length>1?multi(differences):note(E(a.brand)+' · '+E(a.arch||a.gen)+' · '+E(a.date||'Release unknown')))+note('Core counts and cache describe hardware. Application speed depends on architecture and workload.'))+
 sec(2,`<div class="rline">${join(Object.entries({rating:'BuildKit rating',actual:'Actual benchmark scores',relative:'Relative performance'}),([m,t])=>btn('mode',t,m,mode===m?'on':''))}</div>`+
 note('Differences are relative to the first component. Indices are calculated. Aztec Ruins is a synthetic graphics test.')+charts(['render','az1080','az1440','az2160','game','rt','play'])+
 note('Unavailable · '+(graphics()?'3DMark Time Spy, Steel Nomad, Port Royal and broad per-resolution game ratings.':'Single-core and multi-core Geekbench 6, Cinebench 2024 / R23, CPU Mark and integrated graphics subscore.')))+
 sec(3,'<div id="rgame">'+gamePanel()+'</div>')+
 sec(4,charts(['video','tone','face','ocean'])+note('No validated encoding, compression, compilation or overall productivity rating.'))+
 sec(5,multi(r=>'<b>'+E(r.name)+'</b>'+note(r.watts?r.watts+' W · '+(desktop()?'catalogue rating':'highest listed laptop TGP'):'Rated power unavailable'))+note('Measured efficiency unavailable. Rated power cannot establish energy consumption.'))+
 sec(6,specs())+
 sec(7,note('India · latest verified snapshots · '+labels[metric]+'. '+(desktop()?'Prices can vary by board model.':'Whole laptops only. Cooling and power limits change results.'))+multi(pricing)+'<div id="rplan"></div>')+
 sec(8,'<h4>Which one should I buy?</h4>'+select('Workload',jobs.map((x,i)=>[i,x]),job)+'<div id="radvice">'+advice()+'</div>'+btn('build','PC builder →','desktop','text')+btn('build','Laptop finder →','mobile','text'))+
 sec(9,note(win?E(win.name)+' has the strongest supported Blender result in this set. Check your workload and total cost before deciding.':selected.length>1?'No clear rendering lead. Compare prices and the tests that match your workload.':'Explore related hardware or check compatibility above.')+'<div class="rgrid">'+nearby(a)+'</div>')
}
function directory(){
 let fields={brand:'Manufacturer',gen:'Generation',arch:'Architecture',year:'Year',cores:'Cores',watts:'Power (W)',socket:'Socket',vram:'VRAM (GB)'};
 return `<div class="rflex"><input type="search" id="rquery" placeholder="Search hardware…" aria-label="Search hardware" list="rlist" value="${E(filters.q||'')}"><datalist id="rlist">${join(rows,r=>`<option value="${E(r.name)}"></option>`)}</datalist>${choose()}${btn('reset','Reset filters')}</div>`+
 detail('Filters · brand, platform, price & availability','<div class="rfilters">'+join(keys(fields),f=>{
 const all=[...new Set(rows.map(r=>r[f]).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'en',{numeric:true}));
 return '<label>'+fields[f]+select(f,[['','Any'],...all.map(x=>[x,x])],filters[f])+'</label>'
 })+join(['min','max'],f=>`<label>${f} ₹<input type="number" min="0" data-field="${f}" value="${E(filters[f])}"></label>`)+select('India',[['','Any availability'],['yes','Verified India price']],filters.India)+'</div>')+
 note('Scores and value use '+labels[metric]+'. Rendering shows Blender '+D.reference.blender+' samples/min with 5+ runs. '+(desktop()?'Gaming and RT are calculated indices.':'Prices are for whole laptops.')+' — unavailable.')+
 '<div id="rtable">'+table()+'</div><div class="rtray">'+trayUI()+'</div>'+methodology()+btn('legacy','Detailed test explorer →','','text')
}
function trayUI(){return '<div class="rline">'+(join(tray,r=>btn('tray',E(r.name)+' ×',r.name))||'Select up to four models')+'</div>'+btn('traygo','Compare ('+tray.length+')','','primary',tray.length<2)}
function table(){
 let cols={rating:'BuildKit /100',single:'Single',multi:'Multi',game:'Gaming',render:'Rendering',watt:'Efficiency',price:'India ₹',value:'Value /100',...Object.fromEntries(metrics().filter(m=>!['render','game'].includes(m)).map(m=>[m,labels[m]]))};
 let val=(r,f)=>f==='rating'?score(r):f==='value'?value(r):f==='price'?r.price:f==='render'&&!eligible(r,f)?null:raw(r,f);
 let a=rows.filter(r=>keys(filters).every(f=>{let x=filters[f];return !x||(f==='q'?matches(r,x):f==='India'?r.price:f==='min'?r.price>=+x:f==='max'?r.price&&r.price<=+x:r[f]==x)}));
 a.sort((x,y)=>{let u=val(x,sort),v=val(y,sort);return (u==null)-(v==null)||(asc?1:-1)*(u-v)||x.name.localeCompare(y.name)});
 if(view==='db')return note(a.length+' profiles · '+labels[metric])+'<div class="rgrid rdb">'+join(a.slice(0,limit),(r,i)=>'<div class="rbox">'+teaser(r,i)+note((r.date||r.arch||cats[k])+' · '+round(score(r))+'/100')+'<div class="rflex"><a href="#'+E(path('profile',[r]))+'">Open profile →</a>'+btn('tray',tray.includes(r)?'✓ Added':'+ Compare',r.name,tray.includes(r)?'on':'',!tray.includes(r)&&tray.length>=4)+'</div></div>')+'</div>'+(a.length>limit?btn('more','Show more'):'');
 return note(a.length+' models · '+(view==='db'?'Open a model for its profile':'Ranked by '+cols[sort]))+`<div class="rscroll"><table><thead><tr><th>#</th><th>Component</th><th>Compare</th>${join(keys(cols),f=>'<th>'+btn('sort',cols[f]+(sort===f?asc?' ↑':' ↓':''),f,'text',!rows.some(r=>val(r,f)))+'</th>')}</tr></thead><tbody>${join(a.slice(0,limit),(r,i)=>`<tr><td>${val(r,sort)?i+1:'—'}</td><td>${link([r])}<small>${E(r.brand)} · ${E(r.gen)}</small></td><td>${btn('tray',tray.includes(r)?'✓':'＋',r.name,tray.includes(r)?'on':'',!tray.includes(r)&&tray.length>=4)}</td>${join(keys(cols),f=>'<td>'+ (f==='price'?money(r.price):['rating','value'].includes(f)?round(val(r,f)):num(val(r,f)))+'</td>')}</tr>`)}</tbody></table></div>`+(a.length>limit?btn('more','Show more'):'')
}
function sync(){try{history.replaceState(null,'','#'+path(view,slots))}catch{}}
function matches(r,q){let clean=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');return clean(r.brand+r.name).includes(clean(q))}
function update(){byId('rtable').innerHTML=table();root.querySelector('.rtray').innerHTML=trayUI()}
function bind(){
 if(root.dataset.ready)return;root.dataset.ready='1';
 function suggest(t,q){
 if(!t.matches('[data-pick]'))return;
 let a=rows.filter(x=>matches(x,q)&&(!slots.includes(x)||x===slots[t.dataset.pick])).slice(0,12);
 t.nextElementSibling.innerHTML=join(a,r=>btn('pick',E(r.name)+'<small>'+price(r)+'</small>',r.name))||note('No matching components')
 }
 root.onfocusin=e=>{let t=e.target;if(t.matches('[data-pick]')){t.select();suggest(t,'')}};
 root.onfocusout=e=>{let p=e.target.closest('.rsearch');if(p&&!p.contains(e.relatedTarget))setTimeout(()=>{if(!p.contains(document.activeElement)){p.lastElementChild.innerHTML='';let i=p.firstElementChild.dataset.pick;p.firstElementChild.value=slots[i]?.name||'';if(p.isConnected)root.querySelector('[data-act=compare]').disabled=slots.filter(Boolean).length<2}},150)};
 root.onkeydown=e=>{let t=e.target,p=t.closest('.rsearch');if(!p)return;
 if(e.key==='Escape'){p.lastElementChild.innerHTML='';p.firstElementChild.blur()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(e.key==='ArrowDown'?t.nextElementSibling?.closest('button')||p.querySelector('button'):t.previousElementSibling||p.firstElementChild)?.focus()}
 if(e.key==='Enter'&&t.matches('input'))p.querySelector('button')?.click()};
 root.oninput=e=>{let t=e.target;if(t.id==='rquery'){filters.q=t.value;limit=40;update()}else {suggest(t,t.value);if(t.matches('[data-pick]'))root.querySelector('[data-act=compare]').disabled=true}};
 root.onchange=e=>{
 let t=e.target,f=t.dataset.field,x=t.value;
 if(t.id==='rdiff'){root.classList.toggle('diffonly',t.checked);return}
 if(!f)return;
 if(f.startsWith('fps-')){game[f.slice(4)]=x;byId('rgame').innerHTML=gamePanel();return}
 if(f==='Workload'){job=+x;byId('radvice').innerHTML=advice();return}
 if(f==='Rating'){metric=x;sync();sort='rating';asc=false;show(view);return}
 filters[f]=x;limit=40;update()
 };
 root.onclick=e=>{
 let t=e.target.closest('[data-act]');if(!t)return;let x=t.dataset.val,r=find(x);
 switch(t.dataset.act){
 case 'tab':if(x==='upgrade'&&current())slots=[current(),slots.find(y=>y&&y!==current())||null];return go(x);
 case 'kind':category(x);return go(view==='legacy'?'rank':view);
 case 'compare':return go('results');
 case 'pick':slots[+t.closest('.rsearch').firstElementChild.dataset.pick]=r;break;
 case 'clear':if(+x>1)slots.splice(+x,1);else slots[x]=null;break;
 case 'swap':[slots[0],slots[1]]=[slots[1],slots[0]];break;
 case 'add':slots.push(null);break;
 case 'current':slots=[current(),slots.find(y=>y&&y!==current())||null];break;
 case 'jump':return byId('rl'+x).scrollIntoView();
 case 'share':return copyPageLink(t,path(view,selected));
 case 'mode':mode=x;sync();show(view);byId('rl2').scrollIntoView();return;
 case 'tray':tray=tray.includes(r)?tray.filter(y=>y!==r):tray.concat(r);return update();
 case 'traygo':return go('results',tray);
 case 'sort':asc=sort===x?!asc:x==='price';sort=x;return update();
 case 'more':limit+=40;return update();
 case 'reset':filters={};sort='rating';asc=false;limit=40;break;
 case 'check':return check(selected[x]);
 case 'apply':if(!plan)return;manual={...plan};plan=null;renderDesktop();return switchTab('build',true);
 case 'build':return switchTab(x==='desktop'||(!x&&desktop())?'build':'laptop',true);
 case 'laptop':return openLaptop(x);
 case 'legacy':go('legacy');setBenchKind(k);return;
 }
 show(view)
 };
 window.addEventListener('resize',measure)
}
function audit(){return Object.fromEntries(keys(cats).map(kind=>{let list=dataset(kind);return [kind,{models:list.length,unique:new Set(list.map(r=>r.key)).size,prices:list.filter(r=>r.price).length,dates:list.filter(r=>r.date).length,ranked:list.filter(r=>r.b?.tests>=5&&!r.b.ver).length,...Object.fromEntries(keys(labels).map(m=>[m,list.filter(r=>raw(r,m)).length]))}]}))}
function fromBuilder(kind,names,m){
 category(kind);let pair=names.map(n=>find(n)||rows.find(r=>r.key===n));
 if(pair.every(Boolean)){metric=m;mode='rating';go('results',pair)}else show('legacy')
}
return {open,show,audit,fromBuilder};
})();

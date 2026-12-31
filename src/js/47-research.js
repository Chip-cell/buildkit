/* Performance Lab 5.0. Keep benchmark joins independent of the active filters. */
var Lab41=(()=>{
const cats={desk:'Desktop CPUs',cpu:'Laptop CPUs',dgpu:'Desktop GPUs',gpu:'Laptop GPUs',igpu:'Integrated graphics'},
tabs={compare:'Compare',rank:'Rankings',db:'Hardware Database',games:'Game Check',upgrade:'Upgrade Checker'},
titles=['Overview','Key differences','Benchmark results','Gaming performance','Productivity','Power and efficiency','Specifications','Pricing and value','Upgrade recommendation','Final verdict'],
labels={render:'Blender 4.5.0',game:'Gaming index',rt:'Ray tracing index',play:'Cyberpunk 2077 · 1080p Ultra',az1080:'Aztec Ruins · 1080p Normal',az1440:'Aztec Ruins · 1440p High',az2160:'Aztec Ruins · 4K High',video:'Video composition',tone:'Local tone mapping · 4K',face:'Face detection',ocean:'Ocean simulation'},
units={render:'samples/min',game:'index',rt:'index',play:'FPS',az1080:'FPS',az1440:'FPS',az2160:'FPS',video:'frames/s',tone:'MPixels/s',face:'MPixels/s',ocean:'iterations/s'},
defaults={desk:['Ryzen 5 5600','Ryzen 5 9600X','Ryzen 7 7800X3D','Ryzen 7 9800X3D'],dgpu:['RTX 5060 8GB','RTX 5070 12GB','RTX 5060 Ti 16GB','RTX 5070 Ti 16GB'],gpu:['RTX 4060 Laptop','RTX 4070 Laptop','RTX 5060 Laptop','RTX 5070 Laptop'],cpu:['Ryzen 7 7840HS','Ryzen 7 8845HS','Core i7-13700H','Core i7-12700H'],igpu:['Radeon 780M','Radeon 680M']},
jobs=['Competitive gaming','AAA gaming','Video editing','Blender and 3D rendering','Programming','Streaming','AI and machine learning','Office and studies','General use'],
cache=new Map(),E=esc,keys=Object.keys,join=(a,f)=>a.map(f).join(''),money=x=>x?fmt(x):'—',num=x=>x==null?'—':+x.toFixed(3),pct=(x,y)=>x&&y?((x>y?'+':'')+Number(((x/y-1)*100).toFixed(1))+'%'):'—',
btn=(a,t,id='',cl='',disabled=false)=>`<button type="button" data-act="${a}" data-val="${E(id)}" class="${cl}" ${disabled?'disabled':''}>${t}</button>`,
opts=(list,v)=>join(list,x=>`<option value="${E(x[0])}" ${x[0]==v?'selected':''} ${x[2]?'disabled':''}>${E(String(x[1]).replace(/<[^>]*>/g,''))}</option>`),
select=(key,ar,v)=>`<select aria-label="${E(key)}" data-field="${key}">${opts(ar,v)}</select>`,
note=t=>`<p class="rn">${t}</p>`,detail=(name,html)=>`<details><summary>${name}</summary>${html}</details>`,
read=(s,d)=>{try{return JSON.parse(localStorage.getItem('lab41.'+s))??d}catch{return d}},write=(s,d)=>{try{localStorage.setItem('lab41.'+s,JSON.stringify(d))}catch{}};
let k,root,D,rows,view,slots=[],tray=[],mode='actual',metric='render',sort='rating',asc=false,limit=40,filters={},job=3,game={},plan,selected=[];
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
    LAPTOPS.filter(l=>Hardware.resolve(l,isGraphics(kind)?'gpu':'cpu')?.id===BENCHMARKS.hardware.ids[kind+'|'+r.name]);
  const offers=items.map(c=>({c,name:desk?c.n:laptopFullName(c),p:desk?c.priceBasis==='VERIFIED'?c.price:null:laptopPriceIsEst(c)?null:laptopBuyPrice(c)})).sort((a,b)=>(a.p||Infinity)-(b.p||Infinity));
  const c=desk?offers[0]?.c:null,date=D.release[id];
  return {name:r.name,brand:r.brand,gen:r.gen,arch:r.design,cores:r.cores,threads:r.threads,watts:c?.tdpBase||c?.tdp||r.tgp?.[1],socket:c?.socket,vram:r.vram?.join(' / '),year:date?.slice(0,4),date,key,id,s,b,a,p,data,offers,c,price:offers[0]?.p||null};
 }
 const list=g.map(a=>record(base.byKey[a.render]||base.byKey[a.name],a)).concat(base.filter(b=>!used.has(b)).map(b=>record(b)));
 if(kind==='gpu')for(let t of gamesData().tests)for(let z of t.rows){
  let key=z.chip;if(z.place==='laptop'&&!list.some(r=>r.key===key))list.push({key,name:key+' Laptop',brand:benchBrand(key),gen:benchGen(key),arch:benchDesign(key,kind),s:{},data:{},offers:[]})
 }
 if(kind==='cpu')list.push({name:'Core i3-4010U',key:'Core i3-4010U',brand:'Intel',data:{},s:{},offers:[]});
 if(kind==='dgpu')list.push({name:'RTX 2080 Ti 11GB',key:'RTX 2080 Ti',brand:'NVIDIA',data:{},s:{},offers:[]});
 if(kind==='dgpu')for(const r of list){
  if(r.b&&list.some(x=>x!==r&&x.b===r.b)){
   r.familyRender=r.b;delete r.data.render;
  }
 }
 testsFor(kind,list);
 for(const r of list){
  const shared=Hardware.profile(kind,r.name);r.hardwareId=shared.id;r.lab=shared.lab;
  r.report=D.research52[shared.id];r.pub=D.research51[shared.id];
  if(r.pub)for(const [m,v] of Object.entries(r.pub.chip)){r.data[m]=v.points;labels[m]=pubNames[m];units[m]='points'}
  if(!r.b&&!desk&&isGraphics(kind))r.offers=LAPTOPS.filter(l=>Hardware.resolve(l,'gpu')?.id===r.hardwareId).map(c=>({c,name:laptopFullName(c),p:laptopPriceIsEst(c)?null:laptopBuyPrice(c)})).sort((a,b)=>(a.p||Infinity)-(b.p||Infinity));
  if(!r.b&&!desk&&isGraphics(kind))r.price=r.offers[0]?.p||null;
  const f={...r.lab.values,...r.lab.original};
  for(const [prop,label] of Object.entries({cores:'Physical cores',threads:'Threads',watts:kind==='dgpu'?'Board power W':kind==='gpu'?'TGP W':'Rated W',socket:'Socket / package',arch:'Architecture',vram:'VRAM GB',date:'Release date'}))if(f[label]!=null)r[prop]=f[label];
  r.sourceTests=[...new Set([...(r.report?.rows||[]).map(x=>x[1]),...r.lab.systems.flatMap(x=>keys(x[4])),...keys(r.pub?.chip||{}).map(m=>labels[m]),...Object.values(r.pub?.reviews||{}).flatMap(keys),...(r.pub?.board||[]).map(a=>a[0])])];r.year=r.date?.slice(0,4);if(f['L3 MB'])r.s={...r.s,l3:f['L3 MB']};
 }
 cache.set(kind,list);return list;
}
const modes={actual:'Actual scores',relative:'Relative performance',rating:'BuildKit ratings'};
const work=['Gaming','Competitive gaming','AAA gaming','Video editing','Programming','3D rendering','Streaming','AI and machine learning','Office and studies','General productivity','Best value'];
let use=read('focus50','Gaming'),perPrice=false,config={};
const core=['game','rt','render'],lens=()=>select('Workload',work.map(w=>[w,w]),use);
const version=r=>r.b?benchData().versions[r.b.ver]:null;
const pubNames={gb6s:'Geekbench 6 · Single-core',gb6m:'Geekbench 6 · Multi-core',cb24m:'Cinebench 2024 · Multi-core'};
const published=m=>Object.hasOwn(pubNames,m);
function sharedSeries(set,m){
 if(!published(m))return true;
 return set.length>0&&set[0].pub?.chip[m]?.sources.some(([,lab])=>set.every(r=>r.pub?.chip[m]?.sources.some(x=>x[1]===lab)));
}
function credit(items){
 const credits=new Map();
 for(const v of items)for(const [page,origin,date] of v.sources)credits.set(page,[origin,date,v.lab]);
 return detail('Attribution and test scope',note('Published points compiled by Benchmark Extreme, selected and reformatted under '+outLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'. Dates refer to the comparison publication. Run counts and exact software builds are unconfirmed.')+join([...credits],([url,[lab,date,author]])=>note(outLink(url,'Benchmark Extreme · '+date)+' · '+outLink(lab,author))))
}
function communityResults(){
 return join(selected,r=>{
  if(!r.report)return '';
  const {system,repo,rows,license}=r.report;
  return '<section class="rsection lab52"><small>COMMUNITY TEST · '+E(r.name)+'</small><h3>'+E(system)+'</h3>'+
   note('These are owner-reported scores for this configuration. BuildKit excludes them from chip rankings and laptop estimates.')+
   '<div class="rscroll"><table><thead><tr><th>Configuration</th><th>Test</th><th>Points</th></tr></thead><tbody>'+
   join(rows,([mode,test,n])=>'<tr><td>'+E(mode)+'</td><th>'+E(test)+'</th><td>'+n.toLocaleString('en-IN')+'</td></tr>')+
   '</tbody></table></div>'+note(outLink('https://github.com/'+repo+'#readme',E(repo.split('/')[0])+' · test report'))+
   detail('MIT license and attribution','<p style="white-space:pre-wrap;overflow-wrap:anywhere">'+E(license)+'</p>')+'</section>'
 })
}
function boardResults(){
 return join(selected,r=>{
  const x=r.pub;if(!x)return '';
  if(x.board.length)return '<section class="rsection lab51"><small>DESKTOP BOARD TEST · '+E(r.name)+'</small><h3>3DMark · ASUS ROG Astral RTX 5080 OC</h3>'+note('Higher scores are better. Each column uses a different tuning profile on the same card. These results apply only to this board.')+
   '<div class="rscroll"><table><thead><tr><th>Test · points</th><th>Stock</th><th>Factory OC</th><th>Manual OC</th></tr></thead><tbody>'+join(x.board,([title,...points])=>'<tr><th>'+E(title.replace('3DMark ',''))+'</th>'+join(points,n=>'<td>'+n.toLocaleString('en-IN')+'</td>')+'</tr>')+'</tbody></table></div>'+
   detail('Test system and attribution',note('Ryzen 7 7800X3D · 64 GB DDR5-6000 · PCIe 4.0 ×16 · 8–11 June 2026. Test build and repeat counts unreported. Only Time Spy explicitly identifies the Graphics subscore. Time Spy Extreme is preserved as published.')+note(outLink('https://techfuelhq.com/data/gpu/rog-astral-rtx-5080-oc-2026-06-09/','TechFuelHQ - ASUS ROG Astral RTX 5080 OC First-Party Bench Dataset')+' · v1.4.1 · '+outLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+' · selected and formatted by BuildKit.'))+'</section>';
  if(!keys(x.reviews).length)return '';
  return '<section class="rsection lab51"><small>REVIEW SYSTEMS · '+E(r.name)+'</small><h3>Measured on Apple systems</h3>'+note('These scores identify a review configuration. They do not establish the performance of every matching laptop or chip.')+
    join(Object.entries(x.reviews),([name,tests])=>'<h4>'+E(name)+'</h4><div class="rscroll"><table>'+join(Object.entries(tests),([t,z])=>'<tr><th>'+E(t)+'</th><td>'+z.points.toLocaleString('en-IN')+' points</td></tr>')+'</table></div>')+credit(Object.values(x.reviews).flatMap(Object.values))+'</section>'
 })
}
function examples(){
 const links=[['desk','Geekbench 6 and Cinebench 2024','Ryzen 7 7800X3D','Ryzen 7 9800X3D'],['desk','Six-core processors','Ryzen 5 7600X','Ryzen 5 9600X'],['dgpu','3DMark · stock and overclocked','RTX 5080 16GB'],['igpu','Steel Nomad and Geekbench Metal','Apple M5 (8-core graphics)','Apple M5 (10-core graphics)'],['cpu','Cinebench R23 · mini PCs','Intel N100','Intel N150']];
 return '<section class="rsection"><h3>Explore published scores</h3><div class="rgrid">'+join(links.filter(x=>x[0]===k||k==='gpu'&&x[0]==='dgpu'),([kind,title,...names])=>'<div class="rgroup"><h4>'+title+'</h4><a href="#research='+kind+'&view='+(names.length>1?'results':'profile')+(kind==='desk'?'&metric=gb6s':'')+names.map(n=>'&id='+encodeURIComponent(n)).join('')+'">'+names.join(' vs ')+' →</a></div>')+'</div></section>'
}

function testsFor(kind,list){
 for(const r of list){
   if(!r.familyRender&&r.b&&r.b.ver){const m='bl'+r.b.ver;labels[m]='Blender '+version(r);units[m]='samples/min';r.data[m]=r.b.score;delete r.data.render}
   r.tests={};
   if(kind!=='dgpu'&&kind!=='gpu')continue;
   for(const t of gamesData().tests)for(const z of t.rows){
    if(z.place!==(kind==='dgpu'?'desktop':'laptop')||z.chip!==(kind==='dgpu'?r.name:r.key)||!(z.avg>0))continue;
    const m='fps.'+t.id+'.'+z.res+'.'+z.preset;
    labels[m]=gameById(t.game).name+' · '+(z.res===2160?'4K':z.res+'p')+' '+z.preset+' · '+t.tested;
    units[m]='FPS';r.tests[m]={z,t};r.data[m]=z.avg;
   }
 }
}
const blender=m=>m==='render'||m.startsWith('bl'),fps=m=>m.startsWith('fps.');
function metrics(set=rows){
 return [...new Set(set.flatMap(r=>keys(r.data)))].filter(m=>core.includes(m)||blender(m)||fps(m)||published(m)).sort((a,b)=>priority(a)-priority(b));
}
function priority(m){
 if(published(m)){
  if(use==='Office and studies'||use==='Programming'||use==='General productivity')return m==='gb6s'?-3:m==='gb6m'?-2:-1;
  if(use==='3D rendering'&&m==='cb24m')return 0.5;
  return m==='gb6s'?1.2:m==='gb6m'?1.3:1.4
 }
 if(use==='3D rendering')return blender(m)?(m==='render'?0:1):4;
 if(use==='Competitive gaming'&&m.includes('cs2'))return -1;
 return m==='game'?0:fps(m)?1:m==='rt'?2:m==='render'?3:4
}
function qualified(r,m){
 if(!raw(r,m))return false;
 if(published(m))return true;
 if(blender(m))return r.b.tests>=5;
 if(fps(m)){let {z,t}=r.tests[m];return z.n>=5&&t.upscaling==='off'&&t.fg==='off'}
 return m==='game'||m==='rt'
}
const per=(r,m)=>(m!=='cb24m'||sharedSeries(selected,m))&&qualified(r,m)&&r.price?raw(r,m)*1000/r.price:null;
function auto(set){
 let all=metrics(set),common=all.filter(m=>set.every(r=>raw(r,m)));
 if(use==='Gaming'&&all.includes('game')&&!common.includes('game'))return 'game';
 return (common.length?common:all)[0]||'';
}
function focus(){
 const options=metrics().filter(m=>rows.some(r=>qualified(r,m)));
 metric=options[0]||'';perPrice=use==='Best value'&&rows.some(r=>per(r,metric))
}
function metricMenu(set,rank=false){
 const ms=metrics(set).filter(m=>!rank||m!=='cb24m'&&set.some(r=>qualified(r,m)));
 if(!ms.includes(metric))metric=rank?ms[0]||'':auto(set);
 if(!metric)return '';if(rank&&!set.some(r=>per(r,metric)))perPrice=false;
 return (ms.length>1?select('Rating',ms.map(m=>[m,labels[m]]),metric):'<b>'+E(labels[metric])+'</b>')+
 (rank&&set.some(r=>per(r,metric))?btn('value',perPrice?'Show performance':'Best value', '',perPrice?'on':''):'')
}
function chart(m){
 const xs=selected.map(r=>raw(r,m)),have=xs.filter(x=>x>0),base=xs[0],ok=sharedSeries(selected,m)&&have.length===xs.length&&selected.every(r=>qualified(r,m));
 const canRate=core.includes(m)&&selected.every(r=>eligible(r,m)),relative=mode==='relative'&&ok,rated=mode==='rating'&&canRate;
 const vals=selected.map((r,i)=>!xs[i]?null:rated?score(r,m):relative?100*xs[i]/base:xs[i]);
 const high=rated?100:Math.max(...vals.filter(Boolean)),unit=rated?'/100':relative?'%':units[m];
 const form=x=>x.toLocaleString('en-IN',{maximumFractionDigits:2});
 const bars=join(selected,(r,i)=>!xs[i]?'':`<div class="meter n${i}"><div><b>${E(r.name)}</b><span>${form(vals[i])} ${unit}${i&&ok?' · '+pct(xs[i],base):''}</span></div><div class="track"><i style="width:${vals[i]*100/high}%"></i></div></div>`);
 let more=join(selected,(r,i)=>{
  if(!xs[i])return '';
  if(published(m))return note(E(r.name)+' · '+form(xs[i])+' points · '+E(r.pub.chip[m].lab));
  const z=r.tests[m]?.z,b=r.b;
  return note(E(r.name)+' · '+form(xs[i])+' '+units[m]+(blender(m)?' · '+runCount(b)+' · '+benchSpan(b)+(b.tests<5?' · limited evidence':' · '+benchTrust(b)[0]+' rendering confidence'):z?' · '+z.n+' samples'+(z.low1?' · 1% low '+z.low1+' FPS':'')+(z.lo?' · '+z.lo+'–'+z.hi+' FPS':'')+' · '+E(z.cpu||'')+' '+E(z.watts||''):' · calculated from published game tests'))
 });
 const t=selected.find(r=>r.tests[m])?.tests[m].t;
 if(t)more+=note(E([t.source,t.tested,t.version,t.cpu,t.ram].filter(Boolean).join(' · '))+' · Scaling '+E(t.upscaling??'unknown')+' · Frame generation '+E(t.fg??'unknown')+' · Ray tracing '+E(t.rt??'unknown'))+outLink(t.url,'Source attribution');
 if(published(m))more+=credit(selected.map(r=>r.pub?.chip[m]).filter(Boolean));
 const partial=have.length!==xs.length;
 if(!partial&&published(m)&&!sharedSeries(selected,m))return '<div class="rchart"><h4>'+labels[m]+'</h4>'+note('Separate test series. Scores are listed individually.')+more+'</div>';
 if(partial)return '<div class="rchart"><h4>'+E(labels[m])+'</h4>'+note(blender(m)&&selected.every(r=>r.b)?'Different versions. Compare only within a version.':'Individual results only. No matched pair.')+more+'</div>';
 let state=published(m)?'Published reference points. Run counts and variation are unknown.':!ok?fps(m)?'Reference only. Sample size or settings limit comparison.':'Fewer than five runs. Excluded from rankings.':'';
 return '<div class="rchart"><div class="rflex"><h4>'+E(labels[m])+'</h4><small>Higher is better'+(rated?' · rating':relative?' · first = 100%':' · '+units[m])+'</small></div>'+bars+(state?note(state):'')+detail('Test details',more)+'</div>'
}
function verdict(){
 const [a,b]=selected,x=raw(a,metric),y=raw(b,metric);
 if(!metric||!b)return '';
 if(!x||!y||selected.some(r=>!raw(r,metric)))return 'No direct '+E(labels[metric])+' comparison.'+(a.price&&b.price?' '+E(b.name)+' costs '+fmt(Math.abs(b.price-a.price))+(b.price>=a.price?' more.':' less.'):'')+(metric==='game'&&selected.some(r=>r.a&&!r.a.tested)?' Estimates are excluded.':'');
 if(!selected.every(r=>qualified(r,metric)))return 'Limited evidence for '+E(labels[metric])+'. A reliable lead cannot be established.';
 if(published(metric))return sharedSeries(selected,metric)?E(labels[metric])+' · '+E(b.name)+' scored '+pct(y,x)+' relative to '+E(a.name)+'. The source gives no margin of error.':'Separate test series. A direct percentage comparison is unavailable.';
 const sorted=selected.slice().sort((a,b)=>raw(b,metric)-raw(a,metric)),[hi,lo]=sorted;
 if(blender(metric)&&hi.b.lo<=lo.b.hi)return 'The top two typical rendering ranges overlap. Their median difference is '+pct(raw(hi,metric),raw(lo,metric))+'.';
 if(raw(hi,metric)===raw(lo,metric))return 'The top two results are equal on this test.';
 const cost=hi.price&&lo.price?hi.price-lo.price:null;
 return E(hi.name)+' scores '+pct(raw(hi,metric),raw(lo,metric)).replace('+','')+' higher than '+E(lo.name)+' in '+E(labels[metric])+'.'+(cost==null?'':cost===0?' Both cost the same.':' '+(desktop()?'The component':'The lowest-priced matching laptop')+' costs '+money(Math.abs(cost))+(cost>0?' more.':' less.'))
}
function guide(){
 const texts={'Programming':'Compilation needs a timed build on the same codebase. Check core layout and supported memory below.','Office and studies':'Single-thread speed matters for lightly threaded apps. Check the system references when available.','Video editing':'Check codec support and memory. A timed export is needed to compare editing speed.','Streaming':'Check hardware encoders. Streaming quality depends on the codec and bitrate.','AI and machine learning':'Check memory capacity and acceleration support. Compare power only for the same model and precision.','General productivity':'Look for single-thread and multi-thread system references. Different applications scale differently.','Competitive gaming':'Check the frame rate and 1% lows at your settings.','AAA gaming':'Check resolution, image scaling and ray tracing before comparing frame rates.','Best value':'Compare the same workload per ₹1,000. Laptop prices cover entire configurations.','3D rendering':'Blender measures 3D rendering in samples per minute.','Gaming':'Gaming indices summarise published tests. Only results marked FPS measure frame rates.'};
 return note(texts[use])
}
function category(kind){
 if(k===kind)return;k=kind;rows=dataset(k);write('category',k);focus();sort='rating';asc=false;filters={};tray=[];limit=40;game={};
 slots=[...new Set([...defaults[k].map(find).filter(Boolean),...rows.filter(r=>eligible(r,'render'))])].slice(0,2);
}
function path(v,arr=[]){let q=new URLSearchParams({research:k,view:v,metric,mode,use});if(v==='results'||v==='profile')keys(game).filter(f=>f.startsWith('sku')).forEach(f=>q.set(f,game[f]));arr.filter(Boolean).forEach(r=>q.append('id',r.name));return q.toString()}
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
 if(work.includes(q.get('use'))){use=q.get('use');focus()}
 if(metrics().includes(q.get('metric')))metric=q.get('metric');
 mode=['actual','relative','rating'].includes(q.get('mode'))?q.get('mode'):'actual';
 const arr=[...new Set(q.getAll('id').map(find).filter(Boolean))].slice(0,4);
 let v=q.has('play')?'games':q.has('lab')?'legacy':q.get('view');
 game=Object.fromEntries([...q].filter(([f])=>/^sku[0-3]$/.test(f)));if(arr.length&&!q.has('metric'))metric=auto(arr);if(arr.length)slots=arr.length>1?arr:[arr[0],null];
 if(arr.length&&['results','profile'].includes(v)){selected=arr;if(arr.length>1)write(k,[arr.map(r=>r.name),...read(k,[]).filter(a=>String(a)!==String(arr.map(r=>r.name)))].slice(0,4))}
 else if(!Object.hasOwn(tabs,v)&&v!=='legacy')v='compare';
 show(v==='legacy'?'rank':v)
}
function show(v){
 if(v==='legacy')v='rank';if(!root||!D){open();if(!D)return}
 root.classList.remove('diffonly');view=v;const results=['results','profile'].includes(v);
 LAB_VIEW=v==='games'?'games':'chips';byId('labGames').hidden=v!=='games';byId('labChips').hidden=v!=='legacy';
 root.innerHTML=`<nav class="rnav">${join(keys(tabs),a=>btn('tab',tabs[a],a,a===(results?'compare':v==='legacy'?'rank':v)?'on':''))}</nav>`+
 (!results&&v!=='games'?'<div class="rflex"><b>Choose a workload</b>'+lens()+'</div>':'')+(v==='games'?'':results?resultsPage():`<div class="rhero"><h2>${v==='compare'?'Compare hardware. <span>Understand the difference.</span>':tabs[v]||'Test explorer'}</h2></div>
 <div class="rline">${join(keys(cats),a=>btn('kind',cats[a],a,k===a?'on':''))}</div>`+
 (v==='rank'||v==='db'?directory():v==='legacy'?'':v==='upgrade'?upgrade():home(false)+examples()));
 if(v==='games'){
   root.innerHTML+=detail('Individual game runs · Cyberpunk 2077 and Black Myth Wukong',note('Open a tested board for game versions, graphics settings, average FPS and 1% lows. These 185 runs are separate from manufacturer targets.')+['RTX 2080 Ti 11GB','RTX 5080 16GB'].map(n=>'<p><a href="#research=dgpu&view=profile&id='+encodeURIComponent(n)+'">'+n+' →</a></p>').join(''));
   renderGames()
 }if(v==='legacy')renderBenchmarks();
 measure();if(results){needHistory().then(()=>root.querySelectorAll('[data-trail]').forEach(el=>{el.innerHTML=trailChart(desktop()?'parts':'laptops',el.dataset.trail)})).catch(()=>{})}
}
function measure(){root.style.setProperty('--head',Math.ceil(document.querySelector('header.site').getBoundingClientRect().height)+'px')}
function icon(i){
 const pins=join(Array.from({length:12}),(_,j)=>`<path d="M${16+j*4} 6v52 M12 ${10+j*4}h52"/>`);
 return `<svg class="ricon" viewBox="0 0 78 64" aria-hidden="true"><defs><linearGradient id="metal${i}" x2=".7" y2="1"><stop stop-color="#728990"/><stop offset=".43" stop-color="#edf3f3"/><stop offset="1" stop-color="#849399"/></linearGradient></defs>${graphics()?`<rect x="2" y="14" width="74" height="37" rx="4" fill="url(#metal${i})"/><path stroke="#b6995a" stroke-width="4" d="M12 53h38"/>${join([22,56],x=>`<circle cx="${x}" cy="32" r="16" fill="#182629"/>${join([...Array(9)],(_,j)=>`<path transform="translate(${x} 32) rotate(${j*40})" fill="#65787e" d="M0 0 Q-9 -6 -3 -14 L3 -13 Z"/>`)}<circle cx="${x}" cy="32" r="4" fill="#69ada7"/>`)}`:`<g stroke="#bfa067" stroke-width="2">${pins}</g><rect x="13" y="7" width="50" height="50" rx="4" fill="#19575a"/><rect x="18" y="12" width="40" height="40" rx="5" fill="url(#metal${i})"/><path d="M22 17h6l-6 6" fill="#526568"/>`}</svg>`
}
function teaser(r,i){return `<div class="rmodel">${icon(i)}<div><small>${E(r.brand)} · ${E(r.gen||r.arch||cats[k])}</small><strong>${E(r.name)}</strong>${E(price(r))}</div></div>`}
function link(arr){return `<a href="#${E(path(arr.length===1?'profile':'results',arr))}">${arr.map(r=>E(r.name)).join(' <small>vs</small> ')} ↗</a>`}
function nearby(r){
 if(!metric)return '';const other=rows.filter(x=>x!==r),priced=other.filter(x=>x.price&&r.price).sort((a,b)=>Math.abs(a.price-r.price)-Math.abs(b.price-r.price)),
 similar=other.filter(x=>eligible(x,metric)&&eligible(r,metric)).sort((a,b)=>Math.abs(score(a)-score(r))-Math.abs(score(b)-score(r)));
 return [['Similar · '+labels[metric],similar.slice(0,2)],['Within 15% of '+money(r.price),priced.filter(x=>Math.abs(x.price/r.price-1)<=.15).slice(0,2)],['Lower price',priced.filter(x=>x.price<r.price).slice(0,2)],['Higher '+labels[metric]?.toLowerCase()+' value',value(r)?priced.filter(x=>value(x)>value(r)).slice(0,2):[]],['Upgrade candidates · '+labels[metric],similar.filter(x=>score(x)>score(r)*1.1&&(!r.price||x.price)).slice(0,2)]].filter(a=>a[1].length).map(([t,l])=>group(t,l.map(x=>[r,x]))).join('')
}
function group(t,list){return `<div class="rgroup"><h4>${E(t)}</h4>${join(list,link)||note('Your next comparison will appear here.')}</div>`}
function home(up){
 let r=slots.find(Boolean),cur=current(),picks=[...new Set([...defaults[k].map(find).filter(Boolean),...rows.filter(x=>eligible(x,'render'))])];
 return (up?note(cur?'Your current build uses '+E(cur.name)+'. Select a replacement to review costs and fit.':'Select your current hardware first. Laptop prices cover the whole system.'):'')+
 `<div class="rgrid picks">${join(slots,(x,i)=>`<div class="rbox n${i}"><div class="rflex"><b>${up?(i?'Upgrade '+i:'Current'):'Component '+(i+1)}</b>${btn('clear',i>1?'Remove':'Clear',i,'text')}</div><div class="rsearch"><input aria-label="Component ${i+1}" autocomplete="off" placeholder="Search ${cats[k].toLowerCase()}…" data-pick="${i}" value="${E(x?.name||'')}"><div class="rsuggest"></div></div>${x?teaser(x,i):note('Choose a model from the list.')}</div>`)}<span class="rvs">VS</span></div>
 <div class="rflex actions"><div>${btn('swap','⇄ Swap')} ${slots.length<4?btn('add','＋ Add component'):''}</div>${btn('compare','Compare →','','primary',slots.filter(Boolean).length<2)}</div>
 ${cur?btn('current','Compare with my current build · '+E(cur.name),'','text'):btn('build',desktop()?'Open my PC builder →':'Explore laptops →','','text')}
 <div class="rgrid">${group('Featured comparisons',[[picks[0],picks[1]],[picks[2],picks[3]]])}${group('Recently compared',read(k,[]).map(a=>a.map(find).filter(Boolean)).filter(a=>a.length>1))}${r&&metric?nearby(r):''}</div>`
}
const  multi=(fn)=>`<div class="rgrid">${join(selected,(r,i)=>`<div class="rbox n${i}">${fn(r,i)}</div>`)}</div>`;
function sourceDetails(r){
 const x=r.lab,g=new Map();
 for(let [name,id] of Object.entries(x.source)){if(!g.has(id))g.set(id,[]);g.get(id).push(name)}
 return '<h4>'+E(r.name)+'</h4>'+ (g.size?join([...g],([id,l])=>note(outLink(D.enrichment.urls[id],new URL(D.enrichment.urls[id]).hostname.replace('www.',''))+' · '+E(l.join(', ')))):note('No new official specification match.'))+(r.s.url?outLink(r.s.url,'Prior record'):'')
}
function specs(){
 const fields=[...new Set([...D.enrichment.columns[k],...selected.flatMap(r=>keys({...r.lab.values,...r.lab.original}))])].filter(f=>selected.some(r=>(r.lab.original[f]??r.lab.values[f])!=null)),labels=graphics()?['Chip & memory','Board & media']:['Processor','Platform & power'];
 const groups=labels.map((name,i)=>[name,fields.filter(f=>Number(/PCIe|[Pp]ower|Recommended|Board|Length|Height|Width|thickness|outputs|support|Socket|RAM|channels|NPU|temperature|Rated W|Linked|TGP|Integrated graphics|GPU power/.test(f))===i)]);
 return (selected.length>1?'<label><input type="checkbox" id="rdiff"> Show differences only</label>':'')+join(groups.filter(a=>a[1].length),([g,ar])=>'<details open><summary>'+g+'</summary><div class="rscroll"><table><thead><tr><th>Field</th>'+join(selected,r=>'<th>'+E(r.name)+'</th>')+'</tr></thead><tbody>'+join(ar,f=>{
 const values=selected.map(r=>r.lab.original[f]??r.lab.values[f]);
 return '<tr class="'+(new Set(values.filter(v=>v!=null).map(String)).size>1?'diff':'same')+'"><th>'+E(f)+'</th>'+join(values,(v,i)=>{
 let x=selected[i].lab,src=x.source[f];
 if(v==null)return '<td><small>'+(x.na.includes(f)?'N/A':x.unverified.includes(f)?'Unverified':'—')+'</small></td>';
 let label=f==='Shader count / configuration'&&typeof v==='number'?v+' CUDA cores':String(v);
 return '<td>'+(src==null?E(label):outLink(D.enrichment.urls[src],label))+'</td>'
 })+'</tr>'})+'</tbody></table></div></details>')+note('Linked values open manufacturer documentation. — unavailable · N/A not applicable. Core totals include low-power cores where reported. AMD dates use the manufacturer’s launch day. Named board dimensions apply only to that board. Power ratings are specifications.')+detail('Field sources · '+D.enrichment.checked,multi(sourceDetails)+note('Candidate leads from Wikipedia contributors under '+outLink('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')+'. Only independently checked fields added.'))
}
function systemEvidence(){
 if(!selected.some(r=>r.lab.systems.length))return '';
 const ms=['Geekbench 6 single','Geekbench 6 multi','Cinebench R23 single','Cinebench R23 multi','PassMark multi','System load W'].filter(f=>selected.some(r=>r.lab.systems.some(x=>x[4][f]!=null)));
 return '<div class="rchart"><small>Reference systems · limited confidence</small><h4>Single and multi-core system references</h4>'+note('These are catalogue entries for mini PCs using the selected processors. Single-core points describe lighter work. Multi-core results cover parallel work. PassMark version is unknown. Exact run settings, operating modes, sample counts and independent measurements are unconfirmed. Load power covers the whole computer. These values do not affect ratings or winners.')+join(selected,r=>{
 let xs=r.lab.systems;
 if(!xs.length)return '';
 return '<h4>'+E(r.name)+'</h4><div class="rscroll"><table><thead><tr><th>System</th>'+join(ms.filter(m=>xs.some(x=>x[4][m]!=null)),m=>'<th>'+m+'</th>')+'</tr></thead><tbody>'+join(xs,([id,n,ram,mem,v])=>'<tr><th>'+E(n)+'<br><small>#'+id+' · '+E([ram?ram+' GB':'',mem].filter(Boolean).join(' ')||'RAM unknown')+'</small></th>'+join(ms.filter(m=>xs.some(x=>x[4][m]!=null)),m=>'<td>'+E(v[m]??'—')+'</td>')+'</tr>')+'</tbody></table></div>'
 })+note(outLink('https://github.com/w918968-sudo/minipc-dataset','MiniPC Database · Mini PC Dataset 2026')+' · minipcpick.com · 13 Nov 2026 update · exact CPU matches filtered by BuildKit · '+outLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0'))+'</div>'
}
function loadTest(){
 if(k!=='dgpu'||!selected.some(r=>r.name==='RTX 4090'))return note('Measured efficiency unavailable. Rated power cannot establish energy consumption.');
 return '<div class="rchart"><small>Measured GPU rail · one desktop</small><h4>RTX 4090 24GB · AI inference</h4>'+note('Qwen2.5-Instruct 7B at 4 requests/s · 512 input and 128 output tokens · vLLM 0.26.0 on WSL2, Ubuntu 26.04. GPU power sampled at about 2 Hz. Host consumption excluded.')+
 '<div class="rscroll"><table><tr><th>Precision</th><th>Mean W</th><th>J / output token</th><th>Output tokens / J¹</th></tr>'+join([['BF16',343.7,.702],['FP8 online',289,.590],['AWQ int4',319.7,.650]],([name,w,j])=>'<tr><th>'+name+'</th><td>'+w+'</td><td>'+j.toFixed(3)+'</td><td>'+(1/j).toFixed(3)+'</td></tr>')+'</table></div>'+note('¹ Calculated reciprocal of measured energy per token. Workload-specific observations only. FP8 was tested in a later session. '+outLink('https://github.com/Lexieli666/wattbench/tree/965fa5cdd556641e90a8e254bc8be91b22057a7c','WattBench · Yutong Zhao'))+detail('MIT licence',note(E(D.enrichment.wattLicense)))+'</div>'
}
function platform(r){
 if(!desktop()||!r.c)return '';
 let part=slot(),direct={...sel,[part]:CAT[part].indexOf(r.c)},checks=compatChecks(direct,CAT,wifiReq);
 let board=part==='cpu'?CAT.mobo.filter(m=>m.socket===r.socket&&m.priceBasis==='VERIFIED'&&(!m.supportedCpuGenerations||m.supportedCpuGenerations.includes(r.c.generation))).slice(0,4):[];
 return detail('Fit with your PC',note(checks.some(x=>x[0]==='fail')?'Direct swap conflicts with this build.':'No known direct conflict.')+join(checks.filter(x=>x[0]!=='pass'),x=>note(x[1]))+(board.length?note('Matching socket · '+board.map(x=>E(x.n)).join(' / ')+'. Verify firmware and memory before buying.'):''))
}
function runs(){
 let out='';
 for(const [name,all] of [['RTX 5080 16GB',D.enrichment.games.map(x=>[x.id,'Cyberpunk 2077',x.game_version,x.date,x.driver,x.resolution,x.graphics_preset,x.upscaling,x.cpu,x.testbench_name,x.memory_gb,x.avg_fps,x.p1_low,x.graphics_api,x.os_detail])],['RTX 2080 Ti 11GB',D.v5.runs]]){
  if(!selected.some(r=>r.name===name))continue;
  const menu=[1,5,6,7].map((i,j)=>{
   const choices=[...new Set(all.map(r=>r[i]||'Unspecified'))],field=name+i;
   return choices.length>1?select('fps-'+field,[['',['All games','All resolutions','All presets','All scaling'][j]],...choices.map(x=>[x,x])],game[field]):''
  });
  const filtered=all.filter(r=>[1,5,6,7].every(i=>!game[name+i]||game[name+i]===(r[i]||'Unspecified')));
  out+=detail(name+' · '+all.length+' measured runs',note((name.includes('2080')?'ZOTAC Blower':'Founders Edition')+' · Frame generation off · One row per run. Scaling can vary by preset.')+'<div class="rflex">'+menu.join('')+'</div>'+(!filtered.length?note('No run with this combination. Clear a filter.'):'<div class="rscroll"><table><tr><th>Game</th><th>Preset</th><th>Scaling</th><th>Avg FPS</th><th>1% low</th><th>Test system</th></tr>'+join(filtered,x=>'<tr><td>'+E(String(x[1]).replace(/<[^>]*>/g,''))+' '+E(x[2])+'</td><td>'+E(x[5]+' '+x[6])+'</td><td>'+E(x[7]||'Unspecified')+'</td><td>'+x[11]+'</td><td>'+x[12]+'</td><td>'+E([x[8],x[9],x[10]+' GB',x[3],x[4],x[13],x[14]].filter(Boolean).join(' · '))+'</td></tr>')+'</table></div>'))
 }
 return out;
}
function methodology(){
 return detail('Methodology and sources · '+D.reference.version,note('Each rating uses one test and a fixed maximum. Rating = 100 × result ÷ maximum, capped at 100. Value uses points per ₹1,000. Differences use the original results relative to the first component. No overall score is calculated.')+
 note(core.filter(m=>ref(m)).map(m=>labels[m]+' · '+ref(m).ceiling+' maximum · '+ref(m).n+' models').join(' / '))+
 note('Blender Open Data · CC0. At least five runs of one version qualify. Confidence describes only that render test. Typical ranges can overlap. A gaming index is calculated, never an FPS prediction. Price history and availability reflect the stored India snapshot.')+
 note('Open GPU Benchmarks · '+outLink('https://opengpubenchmarks.com/api/v1/official.json','official release 1.20.0.0')+' · filtered desktop game runs. '+outLink('https://github.com/w918968-sudo/minipc-dataset','MiniPC Database 2026')+' · matched reference systems only. '+outLink(D.sources.releases,'InnoReviews')+' · launch dates. Adapted under '+outLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'.')+
 (view==='results'||view==='profile'?multi(sourceDetails):''))
}
function laptopCompare(){
 const lists=selected.map(r=>r.offers);
 if(desktop()||!lists.some(x=>x.length))return '';
 const picks=lists.length===1&&lists[0].length>1?[lists[0],lists[0]]:lists;
 const chosen=picks.map((list,i)=>list.find(x=>x.c.id===game['sku'+i])||list[i===1&&lists.length===1?1:0]);
 const fields={cpu:'Processor',gpu:'Graphics',tgp:'GPU limit (W)',vram:'Dedicated VRAM (GB)',graphicsSwitch:'Graphics switch',ramGB:'RAM (GB)',ramType:'Memory',ramSlots:'RAM slots',ramSoldered:'Soldered RAM',ssd:'Storage',storageSlots:'Storage slots',ssdUpgradeable:'SSD replaceable',res:'Display',refreshHz:'Refresh (Hz)',brightness:'Brightness (nits)',colorCoverage:'Colour coverage',batteryWh:'Battery (Wh)',weight:'Weight (kg)'};
 const get=(x,f)=>x?.c[f]??D.v5.reviewed[x?.c.id]?.fields?.[f];
 return detail('Compare exact laptop configurations',note('Select a configuration for each chip. Power limits, cooling and memory can change sustained speed. No exact SKU benchmark is linked. All chart results above are chip references.')+
 '<div class="rgrid">'+join(picks,(list,i)=>list.length?'<label>'+E(selected[i]?.name||selected[0].name)+select('sku'+i,list.map(x=>[x.c.id,x.name+' · '+(D.v5.reviewed[x.c.id]?.sku||x.c.pn)]),chosen[i]?.c.id)+'</label>':'')+'</div><div class="rscroll"><table><tr><th>Configuration</th>'+join(chosen,x=>'<th>'+E(D.v5.reviewed[x?.c.id]?.sku||x?.c.pn||'No match')+'</th>')+'</tr><tr><th>Whole laptop</th>'+join(chosen,x=>'<td>'+money(x?.p)+'</td>')+'</tr>'+join(keys(fields).filter(f=>chosen.some(x=>get(x,f)!=null)),f=>'<tr><th>'+fields[f]+'</th>'+join(chosen,x=>'<td>'+E(String(({true:'Yes',false:'No'})[get(x,f)]??get(x,f)??'Unknown'))+'</td>')+'</tr>')+'</table></div>'+join(chosen,x=>join(D.v5.reviewed[x?.c.id]?.evidence||[],u=>outLink(u,'Configuration source')+' ')))
}
function pricing(r,i){
 const x=r.offers[0],a=selected[0],p=per(r,metric),q=per(a,metric);
 if(!x)return '<h4>'+E(r.name)+'</h4>'+note('No linked India offer.');
 return '<h4>'+E(r.name)+'</h4><b>'+price(r)+'</b>'+note(E(x.name))+
 (i&&r.price&&a.price?note((r.price>=a.price?'+':'−')+fmt(Math.abs(r.price-a.price))+' · '+pct(r.price,a.price)+' vs first'):'')+
 (p?note(num(p)+' '+units[metric]+' per ₹1,000'+(i&&q?' · '+pct(p,q)+' vs first':'')+(fps(metric)?' · '+fmt(r.price/raw(r,metric))+' per FPS':'')):'')+
 (fps(metric)&&x.p&&raw(r,metric)&&!p?note('Reference cost · '+fmt(x.p/raw(r,metric))+' per average FPS · limited evidence'):'')+
 (x.p?detail('Price history',`<div data-trail="${E(x.c.id)}"></div>`):'')+
 (desktop()?join(trustedOffers(x.c).filter(o=>o.sourceUrl).slice(0,3),o=>note(outLink(o.sourceUrl,o.retailer)+' · '+money(o.p)+' · '+E(o.checkedAt||'')))+platform(r):detail('Matching laptops · '+r.offers.length,join(r.offers,y=>btn('laptop',E(y.name)+' · '+money(y.p),y.c.id,'text'))))
}
function resultsPage(){
 const pair=selected.length>1,ms=metrics(selected),menu=metricMenu(selected),special=['Video editing','Programming','Office and studies','Streaming','General productivity','AI and machine learning'].includes(use);
 const ok=metric&&sharedSeries(selected,metric)&&selected.every(x=>qualified(x,metric)),other=ms.filter(m=>m!==metric&&!fps(m)),games=ms.filter(m=>m!==metric&&fps(m));
 const family=[...new Set(selected.map(r=>r.familyRender).filter(Boolean))];
 const systems=systemEvidence(),power=k==='dgpu'&&selected.some(r=>r.name==='RTX 4090')?loadTest():'';
 const section=(title,body,i)=>body?'<section class="rsection" id="rl'+i+'"><h3>'+title+'</h3>'+body+'</section>':'';
 const measured=metric?'<div class="rflex labModes">'+menu+(ok?select('Display',keys(modes).filter(m=>m!=='rating'||selected.every(r=>eligible(r,metric))).map(m=>[m,modes[m]]),mode):'')+'</div>'+chart(metric):'';
 const comparing=pair&&metric?verdict():'',values=selected.filter(x=>per(x,metric)).sort((a,b)=>per(b,metric)-per(a,metric));
 let best=pair&&ok&&values.length===selected.length&&per(values[0],metric)>per(values[1],metric)?note('<b>'+E(values[0].name)+'</b> delivers '+pct(per(values[0],metric),per(values[1],metric)).replace('+','')+' more '+(published(metric)?'points':E(labels[metric]).toLowerCase())+' per rupee than '+E(values[1].name)+'.'):'';
 const highlight=selected.some(x=>x.price),renderOnly=ms.length&&ms.every(blender);
 return '<div class="rflex labTools">'+btn('tab',pair?'← Edit comparison':'← Compare','compare','text')+lens()+btn('share','Copy link')+'</div>'+
 '<div class="rsticky"><div class="rnames">'+join(selected,(r,i)=>'<b class="n'+i+'">'+E(r.name)+'<br><small>'+E(price(r))+'</small></b>')+'</div></div>'+
 '<div class="vsummary"><small>'+E(use)+' · '+E(cats[k])+'</small>'+(special?guide():'')+
 (pair&&special?note('No matched '+E(use.toLowerCase())+' application test. The available tests cover separate workloads.'):'')+
 (pair&&renderOnly&&use!=='3D rendering'?note('Only rendering results are available for these chips.'):'')+
 (comparing?'<h4>'+comparing+'</h4>':'')+best+'</div>'+
 communityResults()+boardResults()+(special?systems+power:'')+
 (family.length?detail('Blender family references',join(family,b=>note(E(b.name)+' · '+benchVersion(b)+' · '+b.score+' samples/min · '+runCount(b)+' · '+benchSpan(b)+'. VRAM variant unknown. Excluded from rankings and value.'))):'')+section(pair?'Performance overview':'Benchmark results',measured,2)+
 (other.length?join(other.filter(m=>selected.every(r=>raw(r,m))),chart)+(!other.some(m=>!selected.every(r=>raw(r,m)))?'':detail('Individual results',join(other.filter(m=>!selected.every(r=>raw(r,m))),chart))):'')+
 ((games.length||runs())?section('Gaming performance',(games.length?detail('Measured FPS · '+games.length+' settings',join(games,chart)):'')+'<div id="rgame">'+runs()+'</div>',3):'')+
 (!special?systems+power:'')+'<div id="configs">'+laptopCompare()+'</div>'+
 section('Specifications',specs(),6)+(highlight||selected.some(x=>x.offers.length)?section(desktop()?'Indian pricing and value':'Whole laptop prices',multi(pricing),7):'')+
 (desktop()?btn('upgrade','Check upgrade cost →'):'')+
 '<div class="rgrid">'+nearby(selected[0])+'</div>'+
 detail('Data availability',join(selected,r=>note(E(r.name)+' · '+r.hardwareId+' · '+metrics([r]).length+' test settings · '+r.lab.systems.length+' reference systems'+(!r.price?' · price unavailable':'')))+note('Geekbench, Cinebench and 3DMark results appear only for documented models. System and board measurements stay separate from processor scores.'))+methodology()
}
function table(){
 const db=view==='db',val=r=>perPrice?per(r,metric):raw(r,metric);
 let a=rows.filter(r=>keys(filters).every(f=>{let x=filters[f];return !x||(f==='q'?matches(r,x):f==='India'?r.price:f==='min'?r.price>=+x:f==='max'?r.price&&r.price<=+x:f==='sourceTests'?r.sourceTests.includes(x):f==='tgp'?r.offers.some(z=>z.c.tgp==x):r[f]==x)}));
 const add=r=>btn('tray',tray.includes(r)?'✓ Added':'+ Compare',r.name,tray.includes(r)?'on':'',!tray.includes(r)&&tray.length>=4);
 const more=()=>a.length>limit?btn('more','Show more'):'';
 if(db)return note(a.length+' profiles')+'<div class="rgrid rdb">'+join(a.slice(0,limit),(r,i)=>'<div class="rbox">'+teaser(r,i)+note(E([r.date,r.arch,r.hardwareId].filter(Boolean).join(' · ')))+'<div class="rflex">'+link([r])+add(r)+'</div></div>')+'</div>'+more();
 a=a.filter(r=>qualified(r,metric)&&val(r)).sort((x,y)=>val(y)-val(x)||x.name.localeCompare(y.name));
 if(!a.length)return note('No qualifying models with these filters.');
 let cols=[metric,...[...core,'gb6s','gb6m'].filter(m=>m!==metric&&a.some(r=>qualified(r,m)))],priced=a.some(r=>r.price);
 return note(a.length+' qualifying models · '+E(labels[metric])+(perPrice?' per ₹1,000':'')+(blender(metric)?' · Median of five or more runs':published(metric)?' · Published points ordered by score. No minimum sample count is established.':' · Calculated index'))+
 '<div class="rscroll"><table><thead><tr><th>#</th><th>Model</th><th>Compare</th>'+join(cols,m=>'<th>'+E(labels[m])+'<br>'+units[m]+'</th>')+(priced?'<th>'+(desktop()?'India':'Whole laptop')+'</th><th>Per ₹1,000</th>':'')+'</tr></thead><tbody>'+
 join(a.slice(0,limit),(r,i)=>'<tr><td>'+(i+1)+'</td><td>'+link([r])+'</td><td>'+add(r)+'</td>'+join(cols,m=>'<td>'+(qualified(r,m)?num(raw(r,m)):'—')+'</td>')+(priced?'<td>'+money(r.price)+'</td><td>'+num(per(r,metric))+'</td>':'')+'</tr>')+'</tbody></table></div>'+more()+(cols.some(published)?credit(a.flatMap(r=>cols.filter(published).map(m=>r.pub?.chip[m]).filter(Boolean))):'')
}
function upgrade(){
 if(desktop())ensureDesktop();
 if(!desktop())return note('Compare the whole laptops below. CPU and GPU replacement depends on the exact model.')+home(true);
 const part=slot(),names={cpu:'Processor',gpu:'Graphics',mobo:'Motherboard',ram:'Memory',psu:'Power supply',cool:'Cooler',kase:'Case'};
 if(!config.base)config={base:{...sel},max:50000,next:{}};
 const target=config.next[part]??CAT[part].indexOf(slots[1]?.c);
 return '<h3>Your current PC</h3><div class="rfilters">'+join(keys(names),s=>'<label>'+names[s]+select('base-'+s,CAT[s].map((c,i)=>[i,c.n]),config.base[s])+'</label>')+
 '<label>Budget ₹<input type=number min=0 data-field="cap" value="'+config.max+'"></label></div><h3>Proposed upgrade</h3><div class="rflex">'+select('next',[['-1','Select replacement'],...CAT[part].flatMap((c,i)=>c.includedWithCpu?[]:[[i,c.n+' · '+(c.priceBasis==='VERIFIED'?fmt(c.price):'Unpriced')]])],target)+btn('evaluate','Check fit and cost',target,'primary')+'</div>'+note('Uses your existing storage. The saved PC stays unchanged.')+'<div id="rplan"></div>'
}
function evaluate(i){
 let s=slot(),base=config.base,part=CAT[s][i],out=byId('rplan');
 if(!part||i===base[s]){out.innerHTML=note('Choose a different replacement.');return}
 const direct={...base,[s]:i},issues=x=>compatChecks(x,CAT,wifiReq).filter(a=>a[0]!=='pass'),bad=x=>issues(x).some(a=>a[0]==='fail');
 let candidate=direct,html='<h4>'+E(part.n)+'</h4>'+join(issues(direct),a=>note(E(String(a[1]).replace(/<[^>]*>/g,''))));
 if(bad(direct)){
  const fixed={...direct};for(const f of ['mobo','ram','cool','psu'])delete fixed[f];
  candidate=optimizeDesktop(1,uc,res,fixed,{}, {},CAT,0,wifiReq,{goal});
  // Retain each existing item that can safely be used with this platform.
  if(candidate&&!bad(candidate))for(const v of ['psu','cool','ram','mobo']){
   const reused={...candidate,[v]:base[v]};if(!bad(reused))candidate=reused;
  }
 }
 if(candidate&&candidate[s]===i&&!bad(candidate)){
  const changes=SLOT_KEYS.filter(v=>candidate[v]!==base[v]),items=changes.map(v=>CAT[v][candidate[v]]).filter(c=>!c.includedWithBoxedCpu&&!c.includedWithCpu),cost=items.reduce((sum,c)=>sum+c.price,0);
  html+=join(items,c=>note(E(c.n)+' · '+(c.priceBasis==='VERIFIED'?fmt(c.price):'Unpriced')))+
  (items.every(c=>c.priceBasis==='VERIFIED')?'<h4>Replacement total · '+fmt(cost)+' · '+(cost>config.max?'Over budget by '+fmt(cost-config.max):'Within budget')+'</h4>':note('Total unavailable until all replacement prices are verified.'))+
  note(changes.length===1?'No known direct conflict.':'One compatible combination. Confirm fit and firmware before purchase.')+join(issues(candidate),a=>note(E(String(a[1]).replace(/<[^>]*>/g,''))));
 }else html+=note('No verified fit found. Check motherboard, memory, case clearance, power supply and cooler.');
 const a=find(gamePartName(s,CAT[s][base[s]])),b=find(gamePartName(s,part));
 if(a&&b){
  const m=metrics([a,b]).find(x=>qualified(a,x)&&qualified(b,x));html+=link([a,b])+guide();
  if(m&&sharedSeries([a,b],m)&&qualified(a,m)&&qualified(b,m))html+=note(E(labels[m])+' · '+pct(raw(b,m),raw(a,m))+' vs current hardware. This difference applies to that test only.');
  if(m&&per(b,m))html+=join(rows.filter(r=>r!==a&&r.price< b.price&&per(r,m)>per(b,m)).slice(0,3),x=>note('Better value before platform costs · '+link([a,x])))
 }
 out.innerHTML=html
}
function directory(){
 let fields={sourceTests:'Available benchmark',tgp:"Laptop TGP (W)",brand:'Manufacturer',gen:'Generation',arch:'Architecture',year:'Year',cores:'Cores',watts:'Power (W)',socket:'Socket',vram:'VRAM (GB)'};
 return `<div class="rflex"><input type="search" id="rquery" placeholder="Search hardware…" aria-label="Search hardware" list="rlist" value="${E(filters.q||'')}"><datalist id="rlist">${join(rows,r=>`<option value="${E(r.name)}"></option>`)}</datalist>${(view==='rank'?metricMenu(rows,true):'')}${btn('reset','Reset filters')}</div>`+
 detail('Filters · brand, platform, price & availability','<div class="rfilters">'+join(keys(fields),f=>{
 if(view==='rank'&&f==='sourceTests'){delete filters.sourceTests;return ''}const all=[...new Set(rows.flatMap(r=>f==='sourceTests'?r.sourceTests:f==='tgp'?r.offers.map(x=>x.c.tgp):[r[f]]).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'en',{numeric:true}));
 if(!all.length)return '';return '<label>'+fields[f]+select(f,[['','Any'],...all.map(x=>[x,x])],filters[f])+'</label>'
 })+join(['min','max'],f=>`<label>${f} ₹<input type="number" min="0" data-field="${f}" value="${E(filters[f])}"></label>`)+select('India',[['','Any availability'],['yes','Verified India price']],filters.India)+'</div>')+
 (view==='rank'?note('Only comparable results qualify. Choose a test to rank by its actual units. '+(desktop()?'':'Prices cover whole laptops.')):'')+
 '<div id="rtable">'+table()+'</div><div class="rtray">'+trayUI()+'</div>'+methodology()
}
function trayUI(){return '<div class="rline">'+(join(tray,r=>btn('tray',E(r.name)+' ×',r.name))||'Select up to four models')+'</div>'+btn('traygo','Compare ('+tray.length+')','','primary',tray.length<2)}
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
 if(f.startsWith('fps-')){game[f.slice(4)]=x;byId('rgame').innerHTML=runs();byId('rgame').querySelectorAll('details').forEach(x=>x.open=true);return}
 if(f.startsWith('sku')){game[f]=x;sync();byId('configs').innerHTML=laptopCompare();byId('configs').firstChild.open=true;return}
 if(f.startsWith('base-')){config.base[f.slice(5)]=+x;byId('rplan').innerHTML='';return}
 if(f==='cap'){config.max=Math.max(0,+x);byId('rplan').innerHTML='';return}
 if(f==='next'){config.next[slot()]=+x;show(view);return}
 if(f==='Display'){mode=x;sync();show(view);return}
 if(f==='Workload'){use=x;write('focus50',use);focus();if(['results','profile'].includes(view))metric=auto(selected);mode='actual';game={};sync();show(view);return}
 if(f==='Rating'){metric=x;mode='actual';perPrice=false;sync();sort='rating';asc=false;show(view);return}
 filters[f]=x;limit=40;update()
 };
 root.onclick=e=>{
 let t=e.target.closest('[data-act]');if(!t)return;let x=t.dataset.val,r=find(x);
 switch(t.dataset.act){
 case 'value':perPrice=!perPrice;return show(view);
 case 'evaluate':return evaluate(+x);
 case 'upgrade':slots=selected.slice();if(selected.length===1)slots=[current(),selected[0]];config={};return go('upgrade');
 case 'tab':if(x==='upgrade'&&current())slots=[current(),slots.find(y=>y&&y!==current())||null];return go(x);
 case 'kind':category(x);return go(view==='legacy'?'rank':view);
 case 'compare':metric=auto(slots.filter(Boolean));mode='actual';return go('results');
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
 
 case 'build':return switchTab(x==='desktop'||(!x&&desktop())?'build':'laptop',true);
 case 'laptop':return openLaptop(x);
 
 }
 show(view)
 };
 window.addEventListener('resize',measure)
}
function audit(){return Object.fromEntries(keys(cats).map(kind=>{let list=dataset(kind);return [kind,{models:list.length,unique:new Set(list.map(r=>r.key)).size,prices:list.filter(r=>r.price).length,dates:list.filter(r=>r.date).length,ranked:list.filter(r=>!r.familyRender&&r.b?.tests>=5&&!r.b.ver).length,...Object.fromEntries(keys(labels).map(m=>[m,list.filter(r=>raw(r,m)).length]))}]}))}
function fromBuilder(kind,names,m){
 category(kind);let pair=names.map(n=>find(n)||rows.find(r=>r.key===n));
 if(pair.every(Boolean)){metric=core.includes(m)?m:auto(pair);mode='actual';go('results',pair)}else show('db')
}
return {open,show,audit,dataset,fromBuilder,labels,units};
})();

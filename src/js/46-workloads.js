// Catalogue identity is independent of whether a score can be published.
const P4_JOBS={
 single:['Single-core','Geekbench 6'],multi:['Multi-core','Geekbench 6'],
 encode:['Video encoding','HandBrake','https://handbrake.fr/'],zip:['Compression','7-Zip','https://www.7-zip.org/'],unzip:['Decompression','7-Zip','https://www.7-zip.org/'],
 compile:['Compilation','LLVM','https://llvm.org/'],energy:['Measured efficiency','SPECpower','https://www.spec.org/power_ssj2008/'],
 native1080:['1080p native','GPU test methodology',TOMS.gpu],native1440:['1440p native','GPU test methodology',TOMS.gpu],native2160:['4K native','GPU test methodology',TOMS.gpu],
 path:['Path tracing','GPU tests',TOMS.gpu],ai:['AI inference','MLPerf','https://mlcommons.org/benchmarks/inference-datacenter/'],
 cpugames:['Gaming','CPU tests',TOMS.cpu],ray:['Ray tracing','GPU tests',TOMS.gpu]
};
BM_CHOICES.cpu=['single','multi','cpugames','render','encode','zip','unzip','compile','energy'];
BM_CHOICES.desk=['game','single','multi','render','encode','zip','unzip','compile','watt','energy'];
for(const kind of ['gpu','dgpu','igpu'])BM_CHOICES[kind].push('native1080','native1440','native2160',...(kind==='dgpu'?[]:['ray']),'path','encode','ai','energy');
function identityRows(kind,metric,d){
 const map=new Map();
 function add(name,key,price){
   if(!name)return;
   const r=map.get(name)||{name,key,metric,kind,brand:benchBrand(name),gen:benchGen(name),text:'',items:[],from:null,score:null,value:null,perWatt:null,rank:null,tests:0};
   if(price>0&&Number.isFinite(price))r.from=Math.min(r.from??Infinity,price);
   map.set(name,r);
 }
 for(const r of renderRows(kind,d))add(r.name,r.key,r.est?null:r.from);
 if(hasPrices(kind))for(const r of gameRows(kind))if(![...map.values()].some(x=>x.key===r.render))add(r.name,r.name,r.from);
 const rows=[...map.values()].sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
 rows.byName=Object.fromEntries(rows.map(r=>[r.name,r]));rows.byKey=Object.fromEntries(rows.map(r=>[r.key,r]));return rows;
}
function unavailableCard(r){
 const [label,site,url]=P4_JOBS[r.metric];
 return '<div class="p4-miss"><span><b>'+esc(r.name)+'</b><small>'+label+' · Score unavailable</small></span>'+(url?outLink(url,site):geekbenchLink(r.key,'Geekbench 6'))+'</div>';
}
function unrankedView(kind,rows){
 const [label]=P4_JOBS[BM_METRIC], sort=byId('bmSort'),box=byId('bmPlot');
 sort.disabled=true;sort.innerHTML='<option>Unranked</option>';
 box.hidden=true;byId('bmPlotSvg').innerHTML=byId('bmPlotSay').innerHTML='';
 byId('bmWhat').innerHTML='<b>'+label+'</b> · No comparable results cleared for publication. Scores, confidence, rankings and value calculations are unavailable.';
 byId('bmListTitle').textContent=label+' · '+BM_WORD[kind];
 const f=benchFilter(rows,byId('bmSearch').value,byId('bmPrice').value,byId('bmBrand').value,byId('bmGen').value,'any','any');
 byId('bmCount').textContent=f.length+' matches · Alphabetical order';
 byId('bmList').innerHTML=f.length===1?unavailableCard(f[0]):'';
 byId('bmMore').hidden=true;
 byId('bmNotes').textContent='External links provide context only. Ranking requires matching test versions, settings, hardware and permission to publish the observations.';
}
function p4Scale(r,maximum,value,baseline){
 const v=value||r.score,hi=value?v:r.hi,lo=value?v:r.lo;
 const end=Math.max(maximum,hi,v,baseline||0),pct=x=>Math.min(100,100*x/end);
 const m=r.metric,unit=value?(byId('bmSort')?.value==='watt'?' / rated W':' / ₹1k'):m==='render'?' samples/min':m==='play'?' fps':' index';
 const fmt=x=>Number(x.toFixed(x<10?2:1)).toLocaleString('en-IN');
 const txt=(m==='render'&&!value?'Median ':'')+fmt(v)+unit+(hi>lo?' · '+(m==='play'||fewRuns(r)?'Range ':'Middle 50% ')+fmt(lo)+'–'+fmt(hi):'')+(baseline?' · Reference '+fmt(baseline):'');
 return `<span class="p4-chart ${metricEvidence(r)}" role="img" tabindex="0" aria-label="${txt}" title="${txt}">
 <span class="p4-tip" aria-hidden="true">${txt}</span><span class="p4-rail"><i style="width:${pct(v)}%"></i>${hi>lo?'<em style="left:'+pct(lo)+'%;width:'+(pct(hi)-pct(lo))+'%"></em>':''}<b style="left:${pct(v)}%"></b></span>
 <span class="p4-axis"><span>0</span><span>${fmt(end/2)}</span><span>${fmt(end)}${unit}</span></span></span>`;
}
function p4Meta(r){
 let count=r.metric==='render'?runCount(r):r.metric==='play'?r.tests+' laptops':r.metric==='watt'&&r.kind==='desk'?runCount(r):'Sample count unavailable';
 return '<small class="p4-meta">'+evTag(metricEvidence(r))+' '+count+' · '+benchTrust(r)[0]+' confidence</small>';
}
function matchingTests(groups){
 const flag=v=>v==='on'||v===true?true:v==='off'||v===false?false:null;
 return groups.map(({t,rows})=>({t,rows:rows.filter(r=>gameFilter({res:r.res,q:r.preset.toLowerCase(),rt:flag(r.rt??t.rt),up:flag(t.upscaling),fg:flag(t.fg)}))})).filter(g=>g.rows.length);
}
function filteredTests(g,pc){
 const l=!pc&&LAPTOPS.find(x=>x.id===GM.lap);
 const tests=matchingTests(pc?(GM.gpu?gameTests('desktop',GM.gpu,g.id):[]):l?laptopGameTests(l,g.id):[]);
 return '<h2 class="gm-h">Measured FPS · '+esc(gameAsked())+'</h2>'+(tests.length?'<p>Chip-level evidence only. Confidence for your exact configuration is limited. Check the test CPU, memory and power settings.</p>'+tests.map(x=>testCard(x,g,true)).join(''):'<p>No matching test. Unreported settings cannot satisfy an explicit filter.</p>')+'<p class="bm-count">Validated FPS estimate unavailable. Manufacturer targets are requirements only.</p>';
}

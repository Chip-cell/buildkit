// Both views resolve the same profile object. The laptop catalogue stays immutable.
var Hardware=(()=>{
 const db=()=>BENCHMARKS.hardware,lab=()=>BENCHMARKS.lab41;
 function profile(kind,name){
   const index=db(),id=index?.ids[kind+'|'+name];
   if(!id)return null;
   const key= index.registry[id],model=name.replace(/ Laptop$/,'');
   return {id,kind,name,key,model,lab:lab().enrichment.profiles[key]};
 }
 function resolve(l,part){
   const index=db(),id=index?.matches[l?.id]?.[part];
   if(!id)return null;
   const [kind,name]=index.registry[id].split('|');
   return profile(kind,name);
 }
 function bench(l){
   if(!db())return laptopBench(l);
   const cpu=resolve(l,'cpu'),gpu=resolve(l,'gpu');
   return {cpu:cpu&&benchRow(cpu.kind,cpu.model),gpu:gpu&&benchRow(gpu.kind,gpu.model)};
 }
 const allowed={
 cpu:['Physical cores','Threads','Performance cores','Efficiency cores','Low-power efficiency cores','Super cores','Architecture','Generation','Intel code name','Process','Base GHz','Boost GHz','P-core base clock','L1 KB','L2 MB','L3 MB','NPU capabilities','PCIe generation / interface','Release date'],
 gpu:['Architecture','Generation','Shader count / configuration','VRAM type','Memory bus bits','Memory bandwidth','Process','Cache','Ray tracing hardware','AI hardware','Encoder support','Decoder support','PCIe generation / interface','Release date']
 };
 const override={'Physical cores':'cpuCores','Threads':'cpuThreads','Architecture':'cpuArchitecture','Base GHz':'cpuBaseGHz','Boost GHz':'cpuBoostGHz'};
 function value(l,part,f){
   if(!allowed[part].includes(f))return null;
   const local=l?.verifiedHardware?.[part]?.[f]??l?.[part==='cpu'?override[f]:({'Architecture':'gpuArchitecture','VRAM type':'vramType'})[f]];
   if(local!=null)return local;
   const record=resolve(l,part)?.lab;
   if(!record||record.na.includes(f)||record.unverified.includes(f))return null;
   return record.original[f]??record.values[f]??null;
 }
 function summary(l,part){
   const get=f=>value(l,part,f);
   if(part==='gpu')return get('VRAM type')||get('Architecture')||'';
   return [get('Physical cores')&&!/core CPU/i.test(l.cpu)?get('Physical cores')+' cores':'',get('Threads')?get('Threads')+' threads':''].filter(Boolean).join(' · ');
 }
 function entries(l,part){
   const r=resolve(l,part),out={};
   if(!r)return out;
   for(const f of allowed[part]){
     const v=value(l,part,f);if(v==null)continue;
     const src=r.lab.source[f],url=src!=null&&v===(r.lab.original[f]??r.lab.values[f])?lab().enrichment.urls[src]:null;
     out[f]=[v,url];
   }
   for(const [metric,[v]] of Object.entries(lab().observations[r.kind+'|'+r.model]||{})){
     out[Lab41.labels[metric]||metric]=[v+' '+(Lab41.units[metric]||''),lab().sources.archive.replace('raw.githubusercontent.com','github.com').replace(/(results\/)/,'$1tree/')];
   }
   if(part==='gpu')for(const {t,rows} of gameTests('laptop',r.model)){
     for(const x of rows)if(x.avg>0)out[gameById(t.game).name+' · '+x.res+'p '+x.preset+' · '+t.source+' '+t.tested]=[x.avg+' fps',t.url];
   }
   return out;
 }
 function rows(list){
   return ['cpu','gpu'].flatMap(part=>{
     const maps=new Map(list.map(s=>[s,s.L?entries(s.L,part):{}]));
     return [...new Set([...maps.values()].flatMap(Object.keys))].map(f=>['Parts',part.toUpperCase()+' chip · '+f,s=>[maps.get(s)?.[f]?.[0]?.toString()??null,null],'','']);
   });
 }
 function details(l){
   return ['cpu','gpu'].map(part=>{
     const r=resolve(l,part);if(!r)return '';
     const fields=Object.entries(entries(l,part)),url='#research='+r.kind+'&view=profile&id='+encodeURIComponent(r.name);
     const link=(text,u)=>/^https?:/.test(u)?'<a target="_blank" rel="noopener" href="'+esc(u)+'">'+esc(String(text))+'</a>':esc(String(text));
     return '<details class="bm-method"><summary>'+part.toUpperCase()+' chip · '+esc(r.name)+'</summary><p class="verified-facts-note">Chip specifications and reference results. Scores and frame rates describe other systems using this chip. '+(r.lab.systems.length?'Mini PC results are listed separately in Performance Lab. ':'')+'<a href="'+esc(url)+'" target="_blank" rel="noopener">Performance Lab · '+r.id+'</a></p><ul class="mini-list">'+fields.map(([f,[v,u]])=>'<li><b>'+esc(f)+'</b> '+link(v,u)+'</li>').join('')+'</ul>'+(fields.some(([,x])=>String(x[1]).includes("Kishonti-Opensource"))?'<small>'+esc(lab().sources.author)+' · <a href="'+esc(lab().sources.license)+'">CC BY 4.0</a></small>':'')+'</details>';
   }).join('');
 }
 return {resolve,profile,bench,summary,details,entries,rows,allowed,value};
})();

const fs=require('fs'),get=n=>JSON.parse(fs.readFileSync(__dirname+'/../lab50/'+n+'.json'));
module.exports=(data,lab,hardware)=>{
 const profiles=lab.enrichment.profiles,by=id=>profiles[hardware.registry[id]];
 for(const [id,fields] of Object.entries(get('spec')))for(const [label,[v,src]] of Object.entries(fields)){
  const r=by(id);
  if(!v||!lab.enrichment.urls[src]?.startsWith('https://www.intel.com/')||r.original[label]!=null||r.values[label]!=null)throw Error('Specification conflict '+id+label);
  r.values[label]=v;r.source[label]=src;
 }
 for(const [system,[id,points]] of Object.entries(get('system'))){
   const found=by(id).systems.find(x=>String(x[0])===system);
   if(!found||!(points>0))throw Error(system);
   found[4]['PassMark multi']=points;
 }
 const reviewed={};
 for(const [id,f] of Object.entries(get('links'))){
  const l=data.laptops.find(x=>x.id===id);
  if(!l||l.specSource!==f.source||l.listingTitle!==f.title)continue;
  for(const part of ['cpu','gpu'])if(f[part]){
   if(!by(f[part])||hardware.matches[id][part]||!(part==='cpu'?/^cpu\|/:/^(i?gpu)\|/).test(hardware.registry[f[part]]))throw Error('Identity conflict '+id);
   hardware.matches[id][part]=f[part];
  }
  reviewed[id]={sku:f.sku,fields:f.fields,evidence:f.evidence};
 }
 const name='dgpu|RTX 2080 Ti 11GB',id='BK01155';
 if(hardware.registry[id]||hardware.ids[name])throw Error('Duplicate board');
 hardware.registry[id]=name;hardware.ids[name]=id;
 profiles[name]={original:{'VRAM GB':11,Board:'ZOTAC GAMING GeForce RTX 2080 Ti Blower'},values:{},source:{},na:[],unverified:[],systems:[]};
 for(const [key,fields] of Object.entries(get('gpu')))for(const [f,[value,src]] of Object.entries(fields)){
  const r=by(key);
  if(!lab.enrichment.urls[src]?.startsWith('https://www.nvidia.com/')||!value||r.values[f]!=null||r.original[f]!=null)throw Error('GPU field conflict '+f);
  r.values[f]=value;r.source[f]=src
 }
 lab.v5={reviewed,runs:get('runs').map(x=>[x.id,x.game,x.game_version,x.date,x.driver,x.resolution,x.graphics_preset,x.upscaling,x.cpu,x.testbench_name,x.memory_gb,x.metrics.avg_fps,x.metrics.p1_low,x.graphics_api,x.os_detail])};
 lab.research51=JSON.parse(fs.readFileSync(__dirname+'/../lab51/scores.json'));
 for(const [id,x] of Object.entries(lab.research51)){
  if(hardware.registry[id]!==x.model)throw Error('Hardware mismatch '+id);
  for(const row of x.mini){
   if(by(id).systems.some(t=>t[0]===row[0]))throw Error('Duplicate system');
   by(id).systems.push(row)
  }
 }
 require('../lab52/add.cjs')(lab,hardware);
 return hardware;
}

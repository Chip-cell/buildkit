// Maintain stable catalogue identities separately from measurements and marketing labels.
const fs=require('fs'),dir=__dirname+'/../data/hardware/',{clean,cpuKey,gpuKey}=require('./chip-names.cjs');
const read=n=>fs.existsSync(dir+n+'.json')?JSON.parse(fs.readFileSync(dir+n+'.json')):{};
function compile(data,lab,init=false){
 const profiles=lab.enrichment.profiles,registry=read('registry'),links=read('links'),ids={},matches={},seen=new Set();
 for(const [id,name] of Object.entries(registry)){
   if(ids[name]||!profiles[name]||!/^BK\d{5}$/.test(id))throw Error('Invalid or retired identity '+id+' '+name);
   ids[name]=id;
 }
 let seq=Math.max(0,...Object.keys(registry).map(s=>+s.slice(2)));
 for(const name of Object.keys(profiles))if(!ids[name]){
   if(!init)throw Error('Register new hardware via node scripts/hardware.cjs '+name);
   const id='BK'+String(++seq).padStart(5,'0');registry[id]=name;ids[name]=id;
 }
 const open=data.benchmarks.open;
 for(const l of data.laptops){
   if(!l.id||seen.has(l.id))throw Error('Laptop ID collision');seen.add(l.id);
   const [g,c]=open.laptops[l.id]||[],cpu=cpuKey(l.cpu),apple=/^Apple /.test(cpu),cores=clean(l.gpu).match(/(\d+)-core/);
   let gpu=apple&&cores?cpu+' ('+cores[1]+'-core graphics)':gpuKey(l.gpu,l.vram);
   const source=l.specSource||data.prices.laptops[l.id]?.offers?.find(x=>x.sourceUrl)?.sourceUrl;
   const identity=[l.brand,l.pn,l.cpu,l.gpu,l.vram??null],ok=l.exact&&l.pn&&/^[a-z0-9][a-z0-9 .#/_+-]*$/i.test(l.pn)&&/[0-9]/.test(l.pn)&&/^https?:/.test(source);
   let cpuId=ok&&c&&cpu===c&&open.cpu[c]?.[5]==='L'&&!/^Snapdragon X$|\dG$/i.test(clean(l.cpu))&&ids['cpu|'+c]||null;
   let gpuId=null;
   if(ok&&g&&gpu===g&&(!apple||cpuId)&&['L','I'].includes(open.gpu[g]?.[5])&&(!/^RTX 3050 \dGB/.test(g)||[4,6].includes(l.vram))){
     const kind=open.gpu[g][5]==='I'?'igpu':'gpu';
     gpuId=ids[kind+'|'+g+(/^(RTX|GTX) \d{4}( Ti| \dGB)?$/.test(g)?' Laptop':'')]||null;
   }
   // Game-only chips lack a Blender crosswalk. Require explicit mobile designation and a measured row.
   const old=/^NVIDIA GeForce ((?:GTX|RTX) \d{4}(?: Ti)?) Laptop GPU$/.exec(l.gpu)?.[1];
   if(ok&&!g&&old&&data.benchmarks.games.tests.some(t=>t.rows.some(z=>z.place==='laptop'&&z.chip===old)))gpuId=ids['gpu|'+old+' Laptop']||null;
   const mem=profiles[registry[gpuId]]?.original['VRAM GB'];
   if(mem&&l.vram&&/^\d+$/.test(mem)&&+mem!==l.vram)gpuId=null;
   const prev=links[l.id];
   if(init&&!prev)links[l.id]={identity,cpu:cpuId,gpu:gpuId,source};
   const saved=links[l.id],same=saved&&source===saved.source&&JSON.stringify(saved.identity)===JSON.stringify(identity);
   matches[l.id]={cpu:same&&saved.cpu===cpuId?cpuId:null,gpu:same&&saved.gpu===gpuId?gpuId:null};
 }
 if(init)for(const [n,x] of Object.entries({registry,links}))fs.writeFileSync(dir+n+'.json',JSON.stringify(x,null,2)+'\n');
 return {ids,registry,matches};
}
module.exports={compile};
if(require.main===module)compile({laptops:require('../data/catalogue/laptops.json'),benchmarks:require('../data/catalogue/benchmarks.json'),prices:require('../data/catalogue/prices.json')},{enrichment:require('../data/lab41/enrichment.json')},true);

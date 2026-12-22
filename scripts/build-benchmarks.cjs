// Match catalogue chips to Blender Open Data results and embed the scores in index.html.
// update-catalogue.cjs runs this at the end. To run it alone:  node scripts/build-benchmarks.cjs
// A chip without an exact match gets no score. Nothing is estimated.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');
const newest=fs.readdirSync(path.join(root,'data')).filter(f=>/^blender-open-data-.*\.json$/.test(f)).sort().at(-1);
const src=JSON.parse(fs.readFileSync(path.join(root,'data',newest),'utf8'));
const clean=s=>String(s||'').replace(/\(R\)|\(TM\)|®|™/gi,' ').replace(/\s+/g,' ').trim();
// One key per processor model, e.g. "i5-13420H", "Ultra 5 225H", "Ryzen 7 7445HS", "M5 Pro".
function cpuKey(name){const s=clean(name);let m;
  if(/apple/i.test(s))return (m=s.match(/\bM([1-9])(?:\s+(Pro|Max|Ultra))?\b/))?'Apple M'+m[1]+(m[2]?' '+m[2]:''):null;
  if(m=s.match(/Core Ultra (X?[579]) .*?\b(\d{3}[A-Z]{0,2})\b(?:.*?\b(Plus)\b)?/i))return 'Core Ultra '+m[1].toUpperCase()+' '+m[2].toUpperCase()+(m[3]?' Plus':'');
  if(m=s.match(/Core i([3579]).*?\b(\d{4,5}[A-Z]{0,3}\d?)\b(?! ?(?:th|nd|rd))/i))return 'Core i'+m[1]+'-'+m[2].toUpperCase();
  if(m=s.match(/Core ([3579]) .*?\b(\d{3}[A-Z]{1,2})\b/i))return 'Core '+m[1]+' '+m[2].toUpperCase();
  if(m=s.match(/Ryzen AI ([579]) (?:HX )?(?:PRO )?(\d{3})\b/i))return 'Ryzen AI '+m[1]+' '+(/\bHX\b/i.test(s)?'HX ':'')+m[2];
  if(m=s.match(/Ryzen AI Max\+? (?:PRO )?(\d{3})\b/i))return 'Ryzen AI Max+ '+m[1];
  if(m=s.match(/Ryzen ([3579]) (?:PRO )?(\d{2,4}[A-Z]{0,3}\d?[A-Z]?)\b/i))return 'Ryzen '+m[1]+' '+m[2].toUpperCase();
  return null;}
const isGpu=n=>/^(NVIDIA|Apple M.*GPU -|AMD\s+Radeon|Intel Arc|Intel(?:\(R\))? (?:UHD|Iris))/i.test(n);
const cpu={},gpuRows=new Map();
for(const [name,score,results] of src.rows){if(isGpu(name)){gpuRows.set(clean(name),[score,results]);continue;}
  if(/\bPRO\b/.test(name))continue;const k=cpuKey(name);if(k&&(!cpu[k]||results>cpu[k][1]))cpu[k]=[score,results];}
function gpuKey(L){const s=clean(L.gpu);let m;
  if(m=s.match(/RTX (\d{4})( Ti)?( ?A)?\b/i)){if(m[3])return null;if(m[1]==='3050'&&!m[2]&&L.vram!==4&&L.vram!==6)return null;const base='RTX '+m[1]+(m[2]?' Ti':'');
    const names=m[1]==='3050'&&!m[2]?(L.vram===6?['NVIDIA GeForce RTX 3050 6GB Laptop GPU']:['NVIDIA GeForce RTX 3050 Laptop GPU']):m[1]==='2050'?['NVIDIA GeForce RTX 2050']:['NVIDIA GeForce '+base+' Laptop GPU'];
    const row=names.map(n=>gpuRows.get(n)).find(Boolean);return row?[base+(m[1]==='3050'&&!m[2]?' '+L.vram+'GB':''),row]:null;}
  if(/apple/i.test(L.brand)&&(m=s.match(/(\d+)-core/))){const k=cpuKey(L.cpu.includes('Apple')?L.cpu:'Apple '+L.cpu);const row=k&&gpuRows.get(k+' (GPU - '+m[1]+' cores)');return row?[k+' ('+m[1]+'-core graphics)',row]:null;}
  if(m=s.match(/Radeon (\d{3,4}[MS])\b/i)){const row=gpuRows.get('AMD Radeon '+m[1].toUpperCase()+' Graphics');return row?['Radeon '+m[1].toUpperCase(),row]:null;}
  return null;}
let html=fs.readFileSync(file,'utf8');const match=html.match(/(<script id="bk-embedded-data">\s*)window\.__BK_EMBEDDED__=(.*?);\s*\n/);if(!match)throw new Error('Embedded catalogue missing');
const data=JSON.parse(match[2]),out={source:src.source,url:src.url,version:src.blenderVersion,readOn:src.readOn,cpu:{},gpu:{},laptops:{},parts:{}};
for(const L of data.laptops){const c=cpuKey(L.cpu),g=gpuKey(L),ck=c&&cpu[c]?c:null;if(ck)out.cpu[ck]=cpu[ck];if(g)out.gpu[g[0]]=g[1];if(ck||g)out.laptops[L.id]=[g?g[0]:null,ck];}
for(const p of data.components.cpu){const k=cpuKey(p.n);if(k&&cpu[k]){out.parts[p.id]=k;out.cpu[k]=cpu[k];}}
data.benchmarks.open=out;html=html.replace(match[0],()=>match[1]+'window.__BK_EMBEDDED__='+JSON.stringify(data)+';\n');fs.writeFileSync(file,html);
const v=Object.values(out.laptops);console.log(Object.keys(out.gpu).length+' graphics chips and '+Object.keys(out.cpu).length+' processors scored; '+v.filter(x=>x[0]).length+' laptops have a graphics score, '+v.filter(x=>x[1]).length+' a processor score, '+Object.keys(out.parts).length+' desktop processors matched.');

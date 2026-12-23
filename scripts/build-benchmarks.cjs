// Match catalogue chips to the newest data/benchmarks-*.json and embed the scores in index.html.
// update-catalogue.cjs runs this at the end. To run it alone:  node scripts/build-benchmarks.cjs
// A chip without an exact match gets no score. Nothing is estimated.
const fs=require('node:fs'),path=require('node:path'),{clean,cpuKey,gpuKey}=require('./chip-names.cjs');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');
const newest=fs.readdirSync(path.join(root,'data')).filter(f=>/^benchmarks-.*\.json$/.test(f)).sort().at(-1);
const src=JSON.parse(fs.readFileSync(path.join(root,'data',newest),'utf8'));
const out={source:src.source,url:src.url,readOn:src.readOn,versions:src.versions,cpu:{},gpu:{},laptops:{},parts:{}};
// Each chip: [middle score, tests, lower quarter, upper quarter, version group, "L" laptop or "D" desktop]
for(const [rows,place] of [[src.laptopProcessors,'L'],[src.desktopProcessors,'D']])for(const [k,...v] of rows)out.cpu[k]=[...v,place];
for(const [k,...v] of src.laptopGraphics)out.gpu[k]=[...v,'L'];
const cpuNames=Object.keys(out.cpu);
function laptopCpu(L){const s=clean(L.cpu),k=cpuKey(s);if(k&&out.cpu[k])return k;
  // Flipkart cuts the last digit from 11th Gen names, e.g. "1135G". Accept it only when a single chip fits.
  const m=s.match(/Core i([357]) 11th Gen (\d{4}G)$/i);if(m){const fit=cpuNames.filter(n=>n.startsWith('Core i'+m[1]+'-'+m[2]));if(fit.length===1)return fit[0];}
  return null;}
function laptopGpu(L){const s=clean(L.gpu);let k=null;
  if(/apple/i.test(L.brand)){const c=s.match(/(\d+)-core/),chip=cpuKey(L.cpu.includes('Apple')?L.cpu:'Apple '+L.cpu);if(c&&chip)k=chip+' ('+c[1]+'-core graphics)';}
  else k=gpuKey(s,L.vram);
  return k&&out.gpu[k]?k:null;}
let html=fs.readFileSync(file,'utf8');const match=html.match(/(<script id="bk-embedded-data">\s*)window\.__BK_EMBEDDED__=(.*?);\s*\n/);if(!match)throw new Error('Embedded catalogue missing');
const data=JSON.parse(match[2]);
for(const L of data.laptops){const g=laptopGpu(L),c=laptopCpu(L);if(g||c)out.laptops[L.id]=[g,c];}
for(const p of data.components.cpu){const k=cpuKey(p.n);if(k&&out.cpu[k])out.parts[p.id]=k;}
data.benchmarks.open=out;html=html.replace(match[0],()=>match[1]+'window.__BK_EMBEDDED__='+JSON.stringify(data)+';\n');fs.writeFileSync(file,html);
const v=Object.values(out.laptops);console.log(src.laptopProcessors.length+' laptop processors, '+src.desktopProcessors.length+' desktop processors and '+src.laptopGraphics.length+' laptop graphics chips scored; '+v.filter(x=>x[0]).length+' laptops have a graphics score, '+v.filter(x=>x[1]).length+' a processor score, '+Object.keys(out.parts).length+' of '+data.components.cpu.length+' desktop processors matched.');

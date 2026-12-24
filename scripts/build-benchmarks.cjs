// Match catalogue chips to the newest data/benchmarks-*.json and embed the scores in index.html.
// update-catalogue.cjs runs this at the end. To run it alone:  node scripts/build-benchmarks.cjs
// A chip without an exact match gets no score. Nothing is estimated.
const fs=require('node:fs'),path=require('node:path'),{clean,cpuKey,gpuKey,cardKey}=require('./chip-names.cjs');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');
const newest=fs.readdirSync(path.join(root,'data')).filter(f=>/^benchmarks-.*\.json$/.test(f)).sort().at(-1);
const src=JSON.parse(fs.readFileSync(path.join(root,'data',newest),'utf8'));
const out={source:src.source,url:src.url,readOn:src.readOn,versions:src.versions,cleaning:src.cleaning,cpu:{},gpu:{},card:{},laptops:{},parts:{},cards:{}};
// Each chip: [middle score, runs, lower quarter, upper quarter, version, kind, low runs left out]. Kind: "L" laptop, "D" desktop, "I" built into a processor
for(const [rows,place] of [[src.laptopProcessors,'L'],[src.desktopProcessors,'D']])for(const [k,...v] of rows)out.cpu[k]=[...v.slice(0,5),place,v[5]];
for(const [rows,place] of [[src.laptopGraphics,'L'],[src.integratedGraphics,'I']])for(const [k,...v] of rows)out.gpu[k]=[...v.slice(0,5),place,v[5]];
for(const [k,...v] of src.desktopGraphics)out.card[k]=[...v.slice(0,5),'D',v[5]];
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
for(const p of data.components.gpu){const k=cardKey(String(p.gpuChip||p.n).replace(/ board class$/,'').replace(/^.*?(?=(?:GeForce )?RTX \d|Radeon RX|(?:Intel )?Arc [AB]\d)/,'').replace(/^((?:GeForce )?RTX \d{4}(?: Ti SUPER| SUPER| Ti)?|Radeon RX \d{4}(?: XTX| XT| GRE)?|(?:Intel )?Arc [AB]\d{3}).*$/i,'$1'));if(k&&out.card[k])out.cards[p.id]=k;}
// Links to each chip's own page on Geekbench. Only addresses are stored: its scores may not be copied without permission.
const linkFile=fs.readdirSync(path.join(root,'data')).filter(f=>/^geekbench-links-.*\.json$/.test(f)).sort().at(-1),gb=JSON.parse(fs.readFileSync(path.join(root,'data',linkFile),'utf8'));
const macPage=L=>{const m=(L.pn||'').match(/^MB([NAP]X?)(\d\d)-([A-Z0-9]+)-(\d+)C(\d+)C-/);if(!m)return null;const tail=m[4]+'c-cpu-'+m[5]+'c-gpu';
  const slug=m[1]==='N'?'macbook-neo':m[1]==='A'?'macbook-air-'+m[2]+'-inch-2026-'+tail:m[3]==='M6'?'macbook-pro-14-inch-m6-'+tail:'macbook-pro-'+m[2]+'-inch-'+(m[1]==='PX'?'proled-xdr-':'')+'2026-'+tail;return gb.macs.includes(slug)?'macs/'+slug:null;};
out.geekbench={cpu:{},laptops:{}};
for(const k of cpuNames){if(gb.processors[k])out.geekbench.cpu[k]=['processors/'+gb.processors[k]];else if(gb.appleChips[k])out.geekbench.cpu[k]=['macs/'+gb.appleChips[k][0],gb.appleChips[k][1]];}
for(const L of data.laptops){const k=cpuKey(clean(L.cpu)),page=macPage(L)||(!out.laptops[L.id]?.[1]&&k&&gb.processors[k]?'processors/'+gb.processors[k]:null);if(page)out.geekbench.laptops[L.id]=page;}
data.benchmarks.open=out;html=html.replace(match[0],()=>match[1]+'window.__BK_EMBEDDED__='+JSON.stringify(data)+';\n');fs.writeFileSync(file,html);
const v=Object.values(out.laptops);console.log(src.laptopProcessors.length+' laptop processors, '+src.desktopProcessors.length+' desktop processors and '+src.laptopGraphics.length+' laptop graphics chips scored; '+v.filter(x=>x[0]).length+' laptops have a graphics score, '+v.filter(x=>x[1]).length+' a processor score, '+Object.keys(out.parts).length+' of '+data.components.cpu.length+' desktop processors matched.');
console.log(Object.keys(out.geekbench.cpu).length+' of '+cpuNames.length+' processors link to their own Geekbench page; '+Object.keys(out.geekbench.laptops).length+' laptops link to theirs.');

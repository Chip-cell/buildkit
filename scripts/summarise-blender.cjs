// Turn individual Blender Open Data runs into one line per chip.
//   node scripts/summarise-blender.cjs <runs.json> <YYYY-MM-DD>
// runs.json is the "rows" of these public queries joined together (no login, CC0 data):
//   https://opendata.blender.org/benchmarks/query/?compute_type=CPU&blender_version=4.5.0&response_type=datatables
//   and the same for the other versions below, and for compute_type=OPTIX, METAL, HIP and ONEAPI on 4.5.0.
const fs=require('node:fs'),path=require('node:path'),{cpuKey,cpuPlace,gpuKey}=require('./chip-names.cjs');
const [,,file,day]=process.argv,runs=JSON.parse(fs.readFileSync(file,'utf8')),MIN=5;
const GROUPS=[['4.5',v=>v==='4.5.0'],['5.1 to 5.3',v=>/^5\.[123]/.test(v)],['4.2 to 4.4',v=>/^4\.[234]/.test(v)],['4.2 to 5.3',()=>true]];
const at=(x,q)=>{const i=(x.length-1)*q,a=Math.floor(i);return x[a]+(x[Math.min(a+1,x.length-1)]-x[a])*(i-a);},r1=n=>Math.round(n*10)/10;
const bag={cpu:new Map(),gpu:new Map()};
for(const [name,type,,version,score] of runs){if(!(score>0))continue;const kind=type==='CPU'?'cpu':'gpu',key=kind==='cpu'?cpuKey(name):gpuKey(name);
  if(!key||(kind==='cpu'&&!cpuPlace(key)))continue;if(!bag[kind].has(key))bag[kind].set(key,[]);bag[kind].get(key).push([version,score]);}
function row(key,list){
  // Version 4.5 first, because it has the most runs. Otherwise the one other group with the most runs. Scores are never rescaled.
  const sets=GROUPS.map(([label,ok],i)=>[i,list.filter(x=>ok(x[0])).map(x=>x[1]).sort((a,b)=>a-b)]);
  const pick=sets[0][1].length>=MIN?sets[0]:sets.slice(1,3).filter(x=>x[1].length>=MIN).sort((a,b)=>b[1].length-a[1].length)[0]||(sets[3][1].length>=MIN?sets[3]:null);
  return pick?[key,r1(at(pick[1],.5)),pick[1].length,r1(at(pick[1],.25)),r1(at(pick[1],.75)),pick[0]]:null;}
const table=(m,ok)=>[...m].filter(([k])=>ok(k)).map(([k,v])=>row(k,v)).filter(Boolean).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
const out={source:'Blender Open Data',url:'https://opendata.blender.org/',licence:'CC0, https://opendata.blender.org/download/',readOn:day,versions:GROUPS.map(g=>g[0]),columns:['chip','middle score','tests','lower quarter','upper quarter','version group'],
  laptopProcessors:table(bag.cpu,k=>cpuPlace(k)==='laptop'),desktopProcessors:table(bag.cpu,k=>cpuPlace(k)==='desktop'),laptopGraphics:table(bag.gpu,()=>true)};
const dest=path.join(__dirname,'..','data','benchmarks-'+day+'.json');
fs.writeFileSync(dest,JSON.stringify(out).replace(/\],\[/g,'],\n['));
for(const k of ['laptopProcessors','desktopProcessors','laptopGraphics'])console.log(k,out[k].length,'chips,',out[k].filter(r=>r[5]===0).length,'on 4.5,',out[k].filter(r=>r[2]<10).length,'with fewer than 10 tests');

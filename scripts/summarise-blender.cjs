// Turn individual Blender Open Data runs into one line per chip.
//   node scripts/summarise-blender.cjs <runs.json> <YYYY-MM-DD>
// runs.json is the "rows" of these public queries joined together (no login, CC0 data):
//   https://opendata.blender.org/benchmarks/query/?compute_type=CPU&blender_version=4.5.0&response_type=datatables
//   and the same for the other versions below, for compute_type=OPTIX on 4.5.0 and 5.1.0 to 5.3.0, and for METAL, HIP and ONEAPI on every version.
const fs=require('node:fs'),path=require('node:path'),{cpuKey,cpuPlace,gpuKey}=require('./chip-names.cjs');
const [,,file,day]=process.argv,runs=JSON.parse(fs.readFileSync(file,'utf8')),MIN=5;
const GROUPS=[['4.5',v=>v==='4.5.0'],['5.1 to 5.3',v=>/^5\.[123]/.test(v)],['4.2 to 4.4',v=>/^4\.[234]/.test(v)],['4.2 to 5.3',()=>true]];
const at=(x,q)=>{const i=(x.length-1)*q,a=Math.floor(i);return x[a]+(x[Math.min(a+1,x.length-1)]-x[a])*(i-a);},r1=n=>Math.round(n*10)/10;
const bag={cpu:new Map(),gpu:new Map()};
for(const [name,type,,version,score] of runs){if(!(score>0))continue;const kind=type==='CPU'?'cpu':'gpu',key=kind==='cpu'?cpuKey(name):gpuKey(name);
  if(!key||(kind==='cpu'&&!cpuPlace(key)))continue;if(!bag[kind].has(key))bag[kind].set(key,[]);bag[kind].get(key).push([version,score]);}
// One version group per kind of chip wherever it has enough results, so a list compares like with like:
// 4.5 for processors (most results) and 5.1 to 5.3 for graphics (covers every current RTX and Apple chip).
// Otherwise the other group with the most runs. Scores are never rescaled.
const ORDER={cpu:[0,1,2],gpu:[1,0,2]};
function row(key,list,kind){
  const sets=GROUPS.map(([label,ok],i)=>[i,list.filter(x=>ok(x[0])).map(x=>x[1]).sort((a,b)=>a-b)]),enough=x=>x[1].length>=MIN;
  // Two versions that disagree by more than double mean some computers ran the test on another chip. Leave those out.
  const middles=sets.slice(0,3).filter(x=>x[1].length>=3).map(x=>at(x[1],.5));if(middles.length>1&&Math.max(...middles)>2*Math.min(...middles)){dropped.push(key);return null;}
  const [main,...rest]=ORDER[kind].map(i=>sets[i]),pick=enough(main)?main:rest.filter(enough).sort((a,b)=>b[1].length-a[1].length)[0]||(enough(sets[3])?sets[3]:null);
  return pick?[key,r1(at(pick[1],.5)),pick[1].length,r1(at(pick[1],.25)),r1(at(pick[1],.75)),pick[0]]:null;}
const dropped=[];
const table=(kind,ok)=>[...bag[kind]].filter(([k])=>ok(k)).map(([k,v])=>row(k,v,kind)).filter(Boolean).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
const out={source:'Blender Open Data',url:'https://opendata.blender.org/',licence:'CC0, https://opendata.blender.org/download/',readOn:day,versions:GROUPS.map(g=>g[0]),columns:['chip','middle score','tests','lower quarter','upper quarter','version group'],
  laptopProcessors:table('cpu',k=>cpuPlace(k)==='laptop'),desktopProcessors:table('cpu',k=>cpuPlace(k)==='desktop'),laptopGraphics:table('gpu',()=>true)};
const dest=path.join(__dirname,'..','data','benchmarks-'+day+'.json');
fs.writeFileSync(dest,JSON.stringify(out).replace(/\],\[/g,'],\n['));
for(const k of ['laptopProcessors','desktopProcessors','laptopGraphics'])console.log(k,out[k].length,'chips,',out[k].filter(r=>r[5]===(k==='laptopGraphics'?1:0)).length,'on the main version,',out[k].filter(r=>r[2]<10).length,'with fewer than 10 tests');
if(dropped.length)console.log('Left out, versions disagree:',dropped.join(', '));

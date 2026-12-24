// Turn individual Blender Open Data runs into one line per chip.
//   node scripts/summarise-blender.cjs <runs.json> <YYYY-MM-DD>
// runs.json is the "rows" of these public queries joined together (no login, CC0 data):
//   https://opendata.blender.org/benchmarks/query/?compute_type=CPU&blender_version=4.5.0&response_type=datatables
//   for compute_type CPU, OPTIX, HIP, ONEAPI and METAL, and blender_version 4.2.0 to 5.3.0.
//
// Rules, in order:
//   1. An identical score for the same chip and version is the same run sent twice. One copy stays.
//   2. A score never mixes Blender versions. Moving from 5.2 to 5.3 alone raises NVIDIA cards by about 10%.
//      4.5.0 has the most runs and is used wherever it has MIN of them. Otherwise the single version with the most runs.
//      Only chips on 4.5.0 are ranked against each other.
//   3. A run below 40% of the middle result is a computer on battery, in a low-power state or on the wrong chip. It is left out and
//      counted. If that would remove more than 45% of the runs, the chip gets no score.
//   4. Graphics cards are read on their maker's own path only: OptiX for NVIDIA, HIP for AMD, oneAPI for Intel, Metal for Apple.
const fs=require('node:fs'),path=require('node:path'),{clean,cpuKey,cpuPlace,gpuKey,cardKey,integrated}=require('./chip-names.cjs');
const [,,file,day]=process.argv,runs=JSON.parse(fs.readFileSync(file,'utf8')),MIN=5,LOW=.4,MAXLOW=.45;
const VERSIONS=['4.5.0','5.2.0','5.3.0','5.1.0','4.4.0','4.3.0','4.2.0'];
const at=(x,q)=>{const i=(x.length-1)*q,a=Math.floor(i);return x[a]+(x[Math.min(a+1,x.length-1)]-x[a])*(i-a);},r1=n=>Math.round(n*10)/10;
const own=(key,type)=>/^RTX|^GTX|^GeForce/.test(key)?type==='OPTIX':/^Radeon/.test(key)?type==='HIP':/^Intel/.test(key)?type==='ONEAPI':type==='METAL';
const bag={cpu:new Map(),gpu:new Map(),card:new Map()},seen=new Set(),tally={runs:0,duplicates:0,low:0};
const put=(b,key,version,score)=>{if(!bag[b].has(key))bag[b].set(key,{});(bag[b].get(key)[version]??=[]).push(score);};
for(const [name,type,,version,score] of runs){if(!(score>0)||!VERSIONS.includes(version))continue;tally.runs++;
  const id=[clean(name),type,version,score].join('|');if(seen.has(id)){tally.duplicates++;continue;}seen.add(id);
  if(type==='CPU'){const k=cpuKey(name);if(k&&cpuPlace(k))put('cpu',k,version,score);continue;}
  const card=cardKey(name),lap=card?null:gpuKey(name);if(card&&own(card,type))put('card',card,version,score);else if(lap&&own(lap,type))put('gpu',lap,version,score);}
const dropped=[];
function row(key,by){
  const n=v=>(by[v]||[]).length,main=n(VERSIONS[0])>=MIN?VERSIONS[0]:VERSIONS.slice(1).filter(v=>n(v)>=MIN).sort((a,b)=>n(b)-n(a))[0];if(!main)return null;
  const all=by[main].slice().sort((a,b)=>a-b),mid=at(all,.5),keep=all.filter(x=>x>=LOW*mid),low=all.length-keep.length;
  if(low/all.length>MAXLOW||keep.length<MIN){dropped.push(key);return null;}tally.low+=low;
  return [key,r1(at(keep,.5)),keep.length,r1(at(keep,.25)),r1(at(keep,.75)),VERSIONS.indexOf(main),low];}
const table=(b,ok)=>[...bag[b]].filter(([k])=>ok(k)).map(([k,v])=>row(k,v)).filter(Boolean).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
const out={source:'Blender Open Data',url:'https://opendata.blender.org/',licence:'CC0, https://opendata.blender.org/download/',readOn:day,
  test:'Blender Benchmark: samples per minute, added over the monster, junkshop and classroom scenes. Run by volunteers on their own computers.',
  versions:VERSIONS,columns:['chip','middle score','runs used','lower quarter','upper quarter','Blender version','low runs left out'],
  laptopProcessors:table('cpu',k=>cpuPlace(k)==='laptop'),desktopProcessors:table('cpu',k=>cpuPlace(k)==='desktop'),
  laptopGraphics:table('gpu',k=>!integrated(k)),integratedGraphics:table('gpu',integrated),desktopGraphics:table('card',()=>true)};
out.cleaning={runsRead:tally.runs,sentTwice:tally.duplicates,lowRunsLeftOut:tally.low,chipsWithoutScore:dropped};
const dest=path.join(__dirname,'..','data','benchmarks-'+day+'.json');
fs.writeFileSync(dest,JSON.stringify(out).replace(/\],\[/g,'],\n['));
for(const k of ['laptopProcessors','desktopProcessors','laptopGraphics','integratedGraphics','desktopGraphics'])console.log(k,out[k].length,'chips,',out[k].filter(r=>r[5]===0).length,'on',VERSIONS[0]);
console.log(out.cleaning);

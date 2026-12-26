// Offline integrity checks. Reference maxima intentionally stay fixed between refreshes.
const assert=require('node:assert/strict'),path=require('node:path');
const read=n=>require('../data/lab41/'+n+'.json');
const b=require('../data/catalogue/benchmarks.json'),o=read('observations'),s=read('sources'),d=read('release'),r=read('reference'),specs=read('specs');
let count=0,models=0,fps=0;
function valid(key){
 const [kind,name]=key.split('|'),group={dgpu:'card',cpu:'cpu',desk:'cpu',igpu:'gpu',gpu:'gpu'}[kind];
 assert.equal(b.open[group][name]?.[5],{dgpu:'D',desk:'D',cpu:'L',gpu:'L',igpu:'I'}[kind],key)
}
for(const [key,result] of Object.entries(o)){
 valid(key);
 for(const [metric,[x,id]] of Object.entries(result)){
  assert(s.units[metric]&&Number.isFinite(x)&&x>0&&id,key);
  assert(r.scales[key.split('|')[0]+'.'+metric]);count++;
 }
}
for(const [key,date] of Object.entries(d)){valid(key);assert(Number.isFinite(Date.parse(date))&&date<=s.collected)}
for(const [key,a] of Object.entries(specs)){valid(key);assert(a.url.startsWith('https:')&&a.base<=a.boost)}
for(const pool of ['cpu','card','gpu'])for(const [name,[x,n,lo,hi,v]] of Object.entries(b.open[pool])){
 assert(lo<=x&&hi>=x&&n>=1&&b.open.versions[v],name);models++
}
for(const t of b.games.tests)for(const z of t.rows){assert(t.url&&z.n&&z.avg>0&&z.res&&z.preset&&(!z.low1||z.low1<=z.avg));fps++}
assert.equal(b.open.versions[0],r.blender);
for(const scale of Object.values(r.scales))assert(scale.n>0&&scale.ceiling>0);
console.log({version:r.version,blender:models,kishonti:count,matched:Object.keys(o).length,releaseDates:Object.keys(d).length,reviewRows:fps});

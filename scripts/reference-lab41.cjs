// Deliberate rebase only. Never run as part of a price refresh.
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
const file='data/lab41/reference.json',version=process.argv[2];
if(!version||fs.existsSync(file)&&JSON.parse(fs.readFileSync(file)).version===version)throw Error('Supply a new reference version');
const b=require('../data/catalogue/benchmarks.json'),h=require('../data/catalogue/components.json'),p=require('../data/catalogue/prices.json'),measures=require('../data/lab41/observations.json');
const pool={},add=(key,x)=>{if(x>0&&isFinite(x))(pool[key]??=[]).push(x)};
for(const group of ['cpu','gpu','card'])for(const [name,[x,n,,,v,t]] of Object.entries(b.open[group])){
 const kind=group==='card'?'dgpu':group==='cpu'?t==='D'?'desk':'cpu':t==='I'?'igpu':'gpu';
 if(v===0&&n>=5)add(kind+'.render',x)
}
for(const [k,o] of Object.entries(measures))for(const [m,[x]] of Object.entries(o))add(k.split('|')[0]+'.'+m,x);
for(const [part,kind] of [['cpu','desk'],['gpu','dgpu']])for(const c of h[part]){
 if(c.piBasis==='TESTED')add(kind+'.game',c.pi);
 if(c.rt)add(kind+'.rt',c.rt)
}
for(const t of b.games.tests)for(const r of t.rows)if(r.place==='laptop'&&r.res===1080&&r.preset==='Ultra'&&t.game==='cyberpunk')add('gpu.play',r.avg);
const scales={};for(const [key,x] of Object.entries(pool))scales[key]={ceiling:Math.max(...x),n:x.length};
fs.writeFileSync(file,JSON.stringify({version,blender:b.open.versions[0],scales,unitBudget:{desk:20000,dgpu:40000,cpu:75000,gpu:100000,igpu:75000}},null,2)+'\n');

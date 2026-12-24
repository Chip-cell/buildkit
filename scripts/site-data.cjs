// The catalogue in data/catalogue is the source of truth. One record per line, so a change is easy to read in a diff.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),dir=path.join(root,'data','catalogue');
const read=f=>JSON.parse(fs.readFileSync(path.join(dir,f+'.json'),'utf8'));
const lines=o=>Array.isArray(o)?'[\n'+o.map(x=>JSON.stringify(x)).join(',\n')+'\n]':'{\n'+Object.entries(o).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}';
exports.load=()=>{const p=read('prices');return {components:read('components'),laptops:read('laptops'),prices:{...p.meta,components:p.components,laptops:p.laptops},benchmarks:read('benchmarks'),...read('audit')};};
exports.save=data=>{
  const {components,laptops,prices,benchmarks,...audit}=data,{components:pc,laptops:pl,...meta}=prices,w=(f,s)=>fs.writeFileSync(path.join(dir,f+'.json'),s+'\n');
  w('components','{\n'+Object.entries(components).map(([k,v])=>JSON.stringify(k)+':'+lines(v)).join(',\n')+'\n}');
  w('laptops',lines(laptops));w('benchmarks',lines(benchmarks));w('audit',JSON.stringify(audit,null,1));
  w('prices','{\n"meta":'+JSON.stringify(meta)+',\n"components":'+lines(pc)+',\n"laptops":'+lines(pl)+'\n}');
};

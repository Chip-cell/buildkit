// Puts the game makers' own frame rate targets into the page.
// data/game-targets-*.json holds what each maker published. Nothing here is measured or predicted by BuildKit.
// Every part a maker lists gets a level on BuildKit's gaming index, so a reader's parts can be compared with it:
//   - parts in the catalogue use the catalogue's index (3% margin when tested, 8% when estimated)
//   - older parts use the estimates in the file (8% margin for cards, 10% for processors)
//   - "old" means slower than everything in the catalogue
const fs=require('node:fs'),path=require('node:path');
module.exports=function buildGameTargets(data,root){
  const dir=path.join(root,'data'),file=fs.readdirSync(dir).filter(f=>/^game-targets-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().at(-1);
  if(!file)throw Error('No game targets file');
  const src=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
  const short=n=>n.replace(/^(AMD|Intel|NVIDIA) /,'').replace(/^GeForce |^Radeon /,'').replace(/ \d+GB$/,'');
  const own={cpu:{},gpu:{}};
  for(const kind of ['cpu','gpu'])for(const c of data.components[kind]){
    if(!c.pi||c.includedWithCpu)continue;
    const chip=kind==='cpu'?short(c.n):short(String(c.gpuChip||c.n).replace(/^.*?(?=(?:GeForce )?RTX|Radeon|(?:Intel )?Arc)/,'').replace(/^((?:GeForce )?(?:RTX|GTX) \d{4}(?: Ti SUPER| SUPER| Ti)?|Radeon RX \d{4}(?: XTX| XT| GRE)?|(?:Intel )?Arc [AB]\d{3}).*$/i,'$1'));
    const now=own[kind][chip];if(!now||c.pi<now[0])own[kind][chip]=[c.pi,c.piBasis==='TESTED'?.03:.08]; // the smaller memory version sets the bar
  }
  const levels={cpu:{},gpu:{}};
  const level=(kind,name)=>{
    if(levels[kind][name])return;
    const mine=own[kind][name],old=src.levels[kind][name];
    if(mine)levels[kind][name]=mine;
    else if(old==='old')levels[kind][name]=[0,0];
    else if(old>0)levels[kind][name]=[old,kind==='cpu'?.1:.08];
    else throw Error('No level for '+kind+' '+name);
  };
  const ids=new Set();
  for(const g of src.games){
    if(ids.has(g.id))throw Error('Duplicate game '+g.id);ids.add(g.id);
    if(g.tiers.length&&!/^https:\/\//.test(g.source?.url||''))throw Error('Targets without a source: '+g.id);
    for(const t of g.tiers){
      if(!(t.fps>0)||![null,720,1080,1440,2160].includes(t.res)||![null,'low','medium','high','ultra'].includes(t.q))throw Error('Bad target in '+g.id);
      t.cpu.forEach(n=>level('cpu',n));t.gpu.forEach(n=>level('gpu',n));
    }
  }
  for(const t of src.laptopTests.tests)if(!ids.has(t.game)||t.rows.some(r=>!(r.avg>0&&r.laptops>0)||r.lo&&!(r.lo<=r.avg&&r.avg<=r.hi)))throw Error('Bad laptop test '+t.chip);
  data.benchmarks.games={readOn:src.readOn,levels,games:src.games,laptopTests:src.laptopTests};
  return src.games.filter(g=>g.tiers.length).length+' games with targets ('+src.games.reduce((n,g)=>n+g.tiers.length,0)+'), '+src.games.filter(g=>!g.tiers.length).length+' without';
};

"""python3 scripts/import-lab41.py [cache directory]. Downloads only licensed CSV exports."""
import csv,collections,sys,re,json,subprocess,os,urllib.request,datetime,math
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
cache=Path(sys.argv[1] if len(sys.argv)>1 else '.lab-cache');cache.mkdir(exist_ok=True)
dst=Path('data/lab41')
date=datetime.date.today().isoformat()
K='https://raw.githubusercontent.com/Kishonti-Opensource/GFXBench_and_CompuBench_results/14d729da77fa2d552842103470c0218205587c78/'
def rows(name,url):
 p=cache/(name+'.csv')
 if not p.exists():urllib.request.urlretrieve(url,p)
 return csv.DictReader(open(p,encoding='utf-8-sig'))
def write(name,obj): (dst/(name+'.json')).write_text(json.dumps(obj,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n')
o=json.load(open('data/catalogue/benchmarks.json'))['open']
def norm(s):
 s=re.sub(r'\((?:tm|r)\)|®|™','',s,flags=re.I)
 s=re.sub(r'^(?:NVIDIA GeForce |AMD |Intel (?=Core)|NVIDIA )','',s,flags=re.I)
 return re.sub(r'[^a-z0-9+]','',s.lower().replace('laptop gpu','').replace(' graphics',''))
parts={}
for kind,key,t in [('desk','cpu','D'),('cpu','cpu','L'),('dgpu','card','D'),('gpu','gpu','L'),('igpu','gpu','I')]:
 parts[kind]={norm(n):n for n,v in o[key].items() if v[5]==t}
dates={}
for kind,slug in [('desk','desktop-cpu'),('cpu','cpu'),('dgpu','gpu')]:
 for r in rows(slug,'https://innoreviews.com/rankings/'+slug+'/data.csv'):
  k=parts[kind].get(norm(r['name']))
  if k and r['release_date'] and r['release_date']<=date: dates[kind+'|'+k]=r['release_date']
write('release',dates)
observations=collections.defaultdict(list);cpus=set()
tests={'GFXBench-5.0':('dx12',{'Aztec Ruins Normal Tier Offscreen':'az1080','Aztec Ruins High Tier Offscreen':'az1440','4K Aztec Ruins High Tier Offscreen':'az2160'}),'CompuBench-2.0-Desktop':('cl',{'Local Tone Mapping 4K':'tone','Ocean Surface Simulation':'ocean'}),'CompuBench-1.5-Desktop':('cl',{'Video Composition':'video','Face Detection':'face'})}
for name,(api,keys) in tests.items():
 for r in rows(name,K+name+'-results.csv'):
  if r['os']!='Windows' or r['api']!=api or r['test name'] not in keys:continue
  m=keys[r['test name']];n=r['hardware name'];typ=r['hardware type']
  if m.startswith('az') and not r['screen size'].endswith('x '+m[2:]):continue
  if typ not in ('CPU','dGPU','iGPU'):continue
  if typ=='CPU':cpus.add(n)
  val=float(r['median result (fps)' if api=='dx12' else 'median result (raw)'])
  if math.isfinite(val) and val>0:observations[typ,n].append((m,val,r['device id'],r['test unit'].strip()))
node="const {cpuKey}=require('./scripts/chip-names.cjs');let a=JSON.parse(require('fs').readFileSync(0));console.log(JSON.stringify(Object.fromEntries(a.map(n=>[n,cpuKey(n)]))))"
cpu=json.loads(subprocess.check_output(['node','-e',node],input=json.dumps(list(cpus)).encode()))
out=collections.defaultdict(dict);seen=set();units={}
for (typ,n),rr in observations.items():
 if typ=='CPU':
  k=cpu[n];kind='desk' if k in o['cpu'] and o['cpu'][k][5]=='D' else 'cpu'
  if not k or k not in o['cpu']:continue
 else:
  kind='igpu' if typ=='iGPU' else 'gpu' if re.search(r'laptop|mobile|\d[MS]\b',n,re.I) else 'dgpu'
  k=parts[kind].get(norm(n))
  if not k:continue
 for m,val,id,u in rr:
  idx=kind+'|'+k
  if (idx,m) in seen:out[idx].pop(m,None);continue
  seen.add((idx,m));units[m]='FPS' if m.startswith('az') else u;out[idx][m]=[val,id]
write('observations',{k:v for k,v in out.items() if v})
write('sources',{'collected':date,'archive':K,'license':'https://creativecommons.org/licenses/by/4.0/','author':'Kishonti Ltd © 2005–2025','releases':'https://innoreviews.com/data','tests':tests,'units':units})
print('release dates',len(dates),'rows',len(out),units)
for kind in parts:print(kind,collections.Counter(m for k,v in out.items() if k.startswith(kind+'|') for m in v))

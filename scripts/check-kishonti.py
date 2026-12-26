"""Compare packaged values to the original downloaded CSV files."""
import sys,csv,json
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'data/lab41'
src=json.loads((root/'sources.json').read_text())
obs=json.loads((root/'observations.json').read_text())
seen=set()
for table,(api,names) in src['tests'].items():
 with open(Path(sys.argv[1])/(table+'.csv'),encoding='utf-8-sig') as f:
  for r in csv.DictReader(f):
   m=names.get(r['test name'])
   if not m or r['api']!=api or r['os']!='Windows':continue
   seen.add((m,r['device id'],float(r['median result (fps)' if api=='dx12' else 'median result (raw)'])))
checks=[(m,id,x) for row in obs.values() for m,(x,id) in row.items()]
assert checks and all(x in seen for x in checks)
print(len(checks),'matched CSV source values')

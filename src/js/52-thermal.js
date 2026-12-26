function partsBill(item,n,hub){
 const packs=item.id==='rf'?Math.floor(n/3):0;
 return {packs,cost:packs*RF_PACK.price+(n-packs*3)*item.price+(hub&&n?FAN_HUB.price:0)};
}
function pressureClass(flows){
 if(!flows.length||flows.some(f=>!(f.effectiveCFM>0)))return 'Insufficient information';
 const net=flows.reduce((x,f)=>x+f.direction*f.effectiveCFM,0);
 return net>0?'Positive pressure':net<0?'Negative pressure':'Approximately balanced pressure';
}
function fanLayout(parts,raw){
 if(!window.BuildKit3D&&byId('bk3dSource'))pc3dLoad().catch(()=>{});
 const included=parts.kase.includedFans??parts.kase.fans??0;
 if(!window.BuildKit3D)return {b:raw,qty:0,cost:0,included};
 const K=BuildKit3D,{base,limit,zone}=parts.fanContext,pref=fanPrefs[zone],spec=caseSpec(parts.kase);
 const radiator=radiatorOf(parts.cool)||0,hasRad=s=>spec.mounts[s]?.radiators.includes(radiator);
 const key=[parts.kase.id,parts.mobo.id,parts.gpu.id,parts.cool.id,raw.ssd25].join('|');
 const custom=pref.layout===key;
 const b=K.resolve({...raw,radOrder:radiator?['top','front','side','rear'].filter(hasRad):null,frontRad:!!radiator&&!hasRad('top')&&!!hasRad('front'),fanPlan:'custom',front:'0',rear:'0',speed:{silent:35,balanced:55,performance:75}[pref.profile],reverse:{}}).build;
 const mismatch=['case','gpu','cooler'].some(k=>raw[k]!==b[k]);
 const rads=K.radiators(b),occupied=rads.map(r=>r.side);
 const failRad=radiator&&(!rads.length||rads.some(r=>r.size!==radiator||!hasRad(r.side)));
 const high=K.isHigh(b),warnings=[];
 if(mismatch||failRad)warnings.push('The representative model cannot verify this combination. Check radiator location, card length and cooler clearance. Extra purchases paused.');
 if(hasRad('front')&&!hasRad('top')&&radiator&&parts.kase.id==='case_fractal_north'&&radiator===360&&(parts.gpu.lengthMm||parts.gpu.len)>300)warnings.push('Conflict · 360 mm front radiator leaves 300 mm of GPU length. Choose another cooler or card.');
 if(!spec.url)warnings.push('No exact case specification. Extra mounts are locked.');
 if(radiator)warnings.push('Check radiator and fan stack depth, RAM, VRM, GPU, shroud, tube reach and pump position against the cooler manual. Verify pump power separately.');
 if(!Number.isFinite(base))warnings.push('A part has no confirmed price. Fan purchases paused.');
 const room=Number.isFinite(base)?Math.max(0,limit-base):0;
 const cap=Math.max(0,Math.min(room,pref.cap??Infinity,custom?Infinity:Math.floor(limit*.02)));
 const allowed={},stock={},spares={},installed={};
 const num=x=>parseInt(x)||0,diam=x=>+String(x).split('x')[1]||0;
 for(const s of TH_SIDES){
   b[s]='0';stock[s]='0';
   const m=spec.mounts[s];if(!m)continue;
   if(occupied.includes(s)){if(m.stock!=='0')spares[diam(m.stock)]=(spares[diam(m.stock)]||0)+num(m.stock);continue}
   if(s==='shroud'&&parts.kase.id==='case_lancool216'&&radiator)continue;
   const opts=K.fanOptions(b,s).filter(v=>num(v)&&num(v)<=m.sizes[diam(v)]&&K.resolve({...b,[s]:v}).build[s]===v);
   if(opts.length)allowed[s]=opts;
   if(opts.includes(m.stock))stock[s]=b[s]=m.stock;
   else if(num(m.stock))warnings.push(K.NAMES.air[s]+' · '+m.stock.replace('x',' × ')+' mm included. Exact geometry unavailable, omitted from model.');
 }
 for(const s of ['rear','top','side','bottom','front'])for(const z of Object.keys(spares)){
   while(spares[z]&&(!num(b[s])||diam(b[s])===+z)&&allowed[s]?.includes((num(b[s])+1)+'x'+z)){
     stock[s]=b[s]=(num(b[s])+1)+'x'+z;spares[z]--;
   }
 }
 const stockCount=TH_SIDES.reduce((a,s)=>a+num(b[s]),0);
 const roomFor=(s,z)=>allowed[s]?.includes((num(b[s])+1)+'x'+z)&&(!num(b[s])||diam(b[s])===z);
 const intake=['front','side','bottom','shroud'],exhaust=['rear','top'];
 const count=group=>group.reduce((n,s)=>n+num(b[s])+rads.filter(r=>r.side===s).length,0);
 const request=[];
 const want=(group,n)=>{for(const s of group){while(n>0&&roomFor(s,120)){request.push(s);b[s]=(num(b[s])+1)+'x120';n--}}};
 const goal=high&&pref.profile!=='silent'?2:1;
 if(!custom&&!mismatch&&!failRad&&spec.url&&stockCount+Object.values(spares).reduce((x,y)=>x+y,0)>=included){
   if(!count(exhaust))want(exhaust,1);
   if(count(intake)<goal)want(intake,goal-count(intake));
   if(high&&pref.profile==='performance'&&!num(b.shroud)&&count(intake)<3&&num(b.front)>=2)want(['shroud'],1);
 }
 Object.assign(b,stock);
 const desired=custom?0:request.length;
 const candidates=fanCatalog.filter(a=>a.price&&a.size===120&&a.depth===25&&a.control==='PWM'&&a.flow&&a.amps&&a.source&&a.bearing!=='unknown');
 const item=fanCatalog.find(a=>a.id===pref.model)||candidates.sort((a,b)=>a.price-b.price)[0];
 const sides=Object.keys(allowed),qtyAt={},dirs={};let qty=0,unfilled=0;
 for(const s of sides){
   const m=spec.mounts[s],old=num(stock[s]),z=item.size;
   const n=custom?(pref.mounts[s]??old):old+request.filter(k=>k===s).length;
   const replace=custom&&pref.replace.includes(s);
   const keep=replace?0:Math.min(n,old);
   const extra=n-keep;
   dirs[s]=m.direction*(custom&&pref.reverse.includes(s)?-1:1);b.reverse[s]=dirs[s]!==m.direction;
   if(!n){b[s]='0';continue}
   if(!extra){b[s]=n+'x'+diam(stock[s]);continue}
   let add=0;
   if(!mismatch&&!failRad&&item.price&&(!keep||diam(stock[s])===z)&&(!m.depth||item.depth&&item.depth<=m.depth)){
     for(let j=1;j<=extra;j++){
       const v=(keep+j)+'x'+z;
       if(!allowed[s].includes(v)||partsBill(item,qty+j,pref.hub).cost>cap)break;
       const solved=K.resolve({...b,[s]:v}).build;
       if(solved[s]!==v||TH_SIDES.some(k=>k!==s&&solved[k]!==b[k]))break;
       add=j;
     }
   }
   if(replace&&add!==extra)add=0;
   if(add){b[s]=(keep+add)+'x'+z;qtyAt[s]=add;qty+=add}
   unfilled+=extra-add;
 }
 const {cost,packs}=partsBill(item,qty,pref.hub);
 const total=sides.reduce((n,s)=>n+num(b[s]),0);
 const actual=K.place(b).flows;
 if(radiator&&hasRad('front')&&!hasRad('top'))warnings.push('Front radiator selected. Check remaining GPU length with the radiator and fans installed.');
 if(custom&&pref.reverse.length)warnings.push('Reversed airflow may draw dust through unfiltered vents. Confirm the arrow on each fan housing.');
 const incoming=actual.filter(x=>x.dir>0).length;
 if(!incoming||incoming===actual.length)warnings.push('No complete powered intake-to-exhaust path is shown. Check passive vents and orientation.');
 if(unfilled)warnings.push('Some requested fans could not fit the available budget, mount or clearance. The bill includes installed units only.');
 if(qty&&(!item.depth||item.depth>25))warnings.push('Verify fan thickness and connector clearance. The model uses a representative frame.');
 if(qty&&item.id==='slim')warnings.push('Slim fans are for restricted depth. The model shows a representative 25 mm frame.');
 const reason=custom?'Manual layout · edits apply to this hardware.':!spec.url||failRad||mismatch?'Check physical fit before adding fans.':!desired?'No further purchase recommended from the documented mounts and existing airflow path.':qty?'Fills a missing intake or exhaust path, or supplements intake for a large GPU.':'A path could be improved. No eligible extra fan fits the current limits.';
 return {b,stock,key,high,custom,qty,cost,item,total,included,room,cap,sides,allowed,zone,pref,base,limit,spec,rads,dirs,qtyAt,packs,warnings,reason,incoming,outgoing:actual.length-incoming,pressure:pressureClass(actual)};
}

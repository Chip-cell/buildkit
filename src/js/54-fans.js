const fanCatalog=[
 ['carbon','Ant Esports Carbonflow',350,'PC Studio','https://www.pcstudio.in/product/ant-esports-carbonflow-black-cabinet-fan-single-pack/'],
 ['rf','DeepCool RF120 FS',500,'PC Studio','https://www.pcstudio.in/product/deepcool-rf120-fs-120mm-cabinet-fan-single-pack/'],
 ['antec','Antec P12',789,'Computech','https://computechstore.in/product/antec-p12-pwm-120mm-single-pack/'],
 ['slim','Arctic P12 Slim PWM PST',984,'Computech','https://computechstore.in/product/arctic-p12-slim-pwm-pst-fan-single-pack/']
,['p14','Arctic P14 Pro',1050,'PC Studio','https://www.pcstudio.in/product/arctic-p14-pro-140mm-pwm-cabinet-fan-acfan00313a/']
].map(([id,name,price,store,url])=>{const [size,depth,control,amps,flow,bearing,source]=fanSpecs[id];return {id,name,price,store,url,size,depth,control,amps,flow,bearing,source}});
function safeFans(x){
 if(typeof x==='string')try{x=JSON.parse(x)}catch{x=null}
 return {profile:['silent','balanced','performance'].includes(x?.profile)?x.profile:'balanced',hub:x?.hub===true&&(!x.model||['auto','rf','slim','p14'].includes(x.model)),reverse:TH_SIDES.filter(k=>Array.isArray(x?.reverse)&&x.reverse.includes(k)),replace:TH_SIDES.filter(k=>Array.isArray(x?.replace)&&x.replace.includes(k)),cap:Number.isInteger(x?.cap)&&x.cap>=0?Math.min(x.cap,50000):null,
 model:fanCatalog.some(a=>a.id===x?.model)?x.model:'auto',
 layout:typeof x?.layout==='string'&&x.layout.length<500?x.layout:'',
 mounts:Object.fromEntries(['front','shroud','gpufan','side','bottom','top','rear'].filter(s=>Number.isInteger(x?.mounts?.[s])&&x.mounts[s]>=0&&x.mounts[s]<=4).map(s=>[s,x.mounts[s]]))};
}
let fanPrefs={home:safeFans(),build:safeFans()};
function fanPrice(selection=sel){return selection?pc3dBuild(homeParts(selection)).fans.cost:0}
function fanLine(f){return f.qty?f.qty+' × '+f.item.name+(f.pref.hub?' + powered hub':'')+' · '+fmt(f.cost):'No added fan cost'}
function fanPanel(id,parts){
 const el=byId(id);if(!el||!parts||!window.BuildKit3D)return;
 const K=BuildKit3D,f=pc3dBuild(parts).fans;
 const {b,stock,key,custom,qty,cost,item,total,included,room,cap,sides,allowed,zone,pref,spec,dirs,qtyAt}=f;
 const opt=(k,label,v)=>'<option value="'+k+'" '+(k===v?'selected':'')+'>'+esc(label)+'</option>';
 const select=(k,options)=>'<select data-fan="'+k+'">'+options+'</select>';
 const link=(url,label)=>url?outLink(url,label):'';
 const active=el.contains(document.activeElement)?document.activeElement.dataset.fan:null;
 const open=el.querySelector('.fan-mounts')?.open;
 const fields=sides.map(s=>{
   const n=parseInt(b[s]),old=parseInt(stock[s]),z=+stock[s].split('x')[1],rep=custom&&pref.replace.includes(s);
   const max=allowed[s].filter(v=>v.endsWith('x'+item.size)).reduce((a,v)=>Math.max(a,parseInt(v)),0);
   const limit=rep?max:old&&z!==item.size?old:Math.max(max,old);
   return `<fieldset><legend>${K.NAMES.air[s]}</legend>
    <label>Fans ${select(s,Array.from({length:limit+1},(_,i)=>opt(i,i?i+' × '+(!rep&&old?z:item.size)+' mm':'Off',n)).join(''))}</label>
    ${n?'<label>Air direction '+select('dir-'+s,opt(1,'Intake',dirs[s])+opt(-1,'Exhaust',dirs[s]))+'</label>':''}
    ${old&&max?'<label>Replace stock <input type="checkbox" data-fan="swap-'+s+'" '+(rep?'checked':'')+'></label>':''}
    <p>${n-(qtyAt[s]||0)} included · ${qtyAt[s]||0} purchased</p>
   </fieldset>`;
 }).join('');
 const p=pref.profile;
 const notes={silent:'Use a gentle temperature curve. Check the minimum stable speed.',balanced:'Start with the board’s normal curve. Check sustained temperatures under load.',performance:'Ramp up under sustained load. Check for noise and thermal throttling.'};
 el.hidden=false;
 el.innerHTML=`<summary>Cooling ★ <span>${p[0].toUpperCase()+p.slice(1)} · ${fmt(cost)}</span></summary>
 <div class="fan-body"><label>Profile ${select('profile',['silent','balanced','performance'].map(k=>opt(k,k[0].toUpperCase()+k.slice(1),p)).join(''))}</label>
 <p>${notes[p]} ${f.reason}</p><p class="fan-tip">★ Extra airflow may improve cooling with little or no change in performance.</p>
 <label>Fan limit (₹)<input type="number" data-fan="cap" min="0" max="50000" placeholder="Auto" value="${pref.cap??''}"></label>
 <p>${fmt(room)} remaining before fans · ${fmt(cap)} available. ${custom?'Manual positions use the remaining budget and your limit.':'Automatic allocation stops at 2%.'}</p>
 <label class="fan-product">Case fan${select('model',opt('auto','Auto · standard PWM',pref.model)+fanCatalog.map(a=>opt(a.id,a.name+' · '+a.size+' mm · '+fmt(a.price),pref.model)).join(''))}</label>
 <p>${item.name} · ${item.depth?item.depth+' mm thick':'Check thickness'} · ${item.control} · ${item.bearing} bearing${item.flow?' · '+item.flow+' CFM rated free air':''}. ${link(item.url,item.store)} ${link(THERMAL_SOURCES[item.source],'Specs')}</p>
 <div class="fan-bill"><b>${fanLine(f)}</b><p>${included} supplied · ${total-qty} reused · ${qty} added</p>
 ${qty?'<p>'+(f.packs?f.packs+' × '+link(RF_PACK.url,'3-pack')+' at ₹1,350 · ':'')+(qty-f.packs*3)+' singles at '+fmt(item.price)+(pref.hub?' + ₹1,199 hub':'')+'</p>':''}
 <p>${f.incoming} intake · ${f.outgoing} exhaust including radiator fans</p>
 <p>Pressure · ${f.pressure}. Filter, mesh, radiator resistance and installed fan curves are unverified. Illustrative airflow only, not CFD or a measurement.</p></div>
 <div class="fan-actions"><button type="button" data-plan="auto" aria-pressed="${!custom&&pref.cap===null}">Auto</button><button type="button" data-plan="stock" aria-pressed="${pref.cap===0}">Included only</button></div>
 <details class="fan-mounts" ${open?'open':''}><summary>Inspect fans &amp; positions</summary><p>${esc(parts.kase.n)} · ${link(spec.url,'Case specs')||'Unverified model'}</p>
 ${f.rads.map(r=>'<p>'+K.NAMES.air[r.side]+' · '+r.size+' mm radiator, dedicated pressure fans. Mount locked.</p>').join('')}
 ${fields||'<p>No verified free mount in this model.</p>'}
 <p>Directions apply to the entire bank. Exact clearance and maximum thickness need verification. Case and cooler geometry are representative.</p></details>
 <details class="fan-power" ${el.querySelector('.fan-power')?.open?'open':''}><summary>Electrical checks · Verify</summary>
 <p>${esc(parts.mobo.n)} · Verify spare fan headers, PWM or DC mode, per-header current and startup load before using a splitter. ${qty&&item.amps?'Added motor rating '+(qty*item.amps).toFixed(2)+' A combined.':'Complete motor load unknown.'} Check pump header and SATA power. Match lighting headers separately (5 V ARGB or 12 V RGB).</p>
 ${item.control.includes('PWM')?'<label>Include powered hub<input type="checkbox" data-fan="hub" '+(pref.hub?'checked':'')+'></label><p>'+link(FAN_HUB.url,FAN_HUB.name)+' · ₹1,199. Charged only with new fans. Verify SATA power and PWM input.</p>':'<p>Check the specified power connector before adding a controller.</p>'}
 </details>
 ${f.warnings.map(w=>'<p class="th-warn">'+esc(w)+'</p>').join('')}
 <details><summary>Fan catalogue</summary><p>Retail snapshots before shipping. Check stock, cables and exact dimensions. Larger and smaller sizes require documented mounts.</p>
 ${fanCatalog.map(a=>'<p>'+link(a.url,a.name)+' · '+fmt(a.price)+'</p>').join('')}
 <p>${link(THERMAL_SOURCES[31],'80 mm F8')} and ${link(THERMAL_SOURCES[13],'92 mm F9')} · no matching mount or verified price in this catalogue.</p></details></div>`;
 if(active)el.querySelector('[data-fan="'+active+'"]')?.focus({preventScroll:true});
 function update(next){
   fanPrefs[zone]=safeFans(next);
   if(zone==='home')renderHomeLive();else{
     renderDesktop();
     if(BIG.v&&byId('pcView').open){
       BIG.it=homeParts(sel);fanPanel('viewFans',BIG.it);
       byId('pcNotes').innerHTML=pc3dSet(BIG.v,BIG.it).map(s=>'<li>'+esc(s)+'</li>').join('');
     }
   }
   persist();
 }
 el.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.fan==='cap'){e.preventDefault();e.target.blur()}};
 el.onchange=e=>{
   const s=e.target.dataset.fan,v=e.target.value;
   const layout={...pref,layout:key,mounts:Object.fromEntries(sides.map(k=>[k,parseInt(b[k])])),reverse:custom?pref.reverse:[],replace:custom?pref.replace:[]};
   if(s==='cap')update({...pref,cap:v===''?null:Math.max(0,Math.round(+v))});
   else if(s==='hub')update({...pref,hub:e.target.checked});
   else if(s==='profile')update({...pref,profile:v,layout:'',mounts:{}});
   else if(s==='model')update({...pref,model:v,cap:pref.cap===0?null:pref.cap,layout:'',mounts:{}});
   else if(K.SIDES.includes(s))update({...layout,mounts:{...layout.mounts,[s]:+v}});
   else if(s.startsWith('dir-')||s.startsWith('swap-')){
     const [tag,k]=s.split('-'),field=tag==='dir'?'reverse':'replace',on=tag==='dir'?+v!==spec.mounts[k].direction:e.target.checked;
     const data={...layout,[field]:[...layout[field].filter(x=>x!==k),...(on?[k]:[])]};
     if(tag==='swap'&&on)data.mounts[k]=Math.min(data.mounts[k],Math.max(...allowed[k].filter(z=>z.endsWith('x'+item.size)).map(z=>parseInt(z))));
     update(data);
   }
 };
 el.onclick=e=>{const mode=e.target.dataset.plan;if(mode)update(mode==='stock'?{cap:0,profile:p}:{profile:p})};
}
function fanReceipt(f,target){
return '<div class="fan-receipt"><button type="button" data-editfans="'+target+'">Case fans ★ <b>'+fmt(f.cost)+'</b></button><small>'+(f.qty?f.qty+' × '+f.item.name+(f.packs?' · pack saving':'')+(f.pref.hub?' + powered hub':''):'Included fans only')+'</small><small>★ Extra fans may improve cooling with little or no performance gain.</small></div>';
}
document.addEventListener('click',e=>{const el=byId(e.target.closest('[data-editfans]')?.dataset.editfans||'');if(el){el.open=true;el.scrollIntoView({block:'center'});el.querySelector('summary').focus({preventScroll:true})}});

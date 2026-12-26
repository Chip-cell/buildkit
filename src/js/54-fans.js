const fanCatalog=[
 ['carbon','Ant Esports Carbonflow',350,'PC Studio','https://www.pcstudio.in/product/ant-esports-carbonflow-black-cabinet-fan-single-pack/'],
 ['rf','DeepCool RF120 FS',500,'PC Studio','https://www.pcstudio.in/product/deepcool-rf120-fs-120mm-cabinet-fan-single-pack/'],
 ['antec','Antec P12',789,'Computech','https://computechstore.in/product/antec-p12-pwm-120mm-single-pack/'],
 ['slim','Arctic P12 Slim PWM PST',984,'Computech','https://computechstore.in/product/arctic-p12-slim-pwm-pst-fan-single-pack/']
].map(([id,name,price,store,url])=>({id,name,price,store,url}));
function safeFans(x){
 if(typeof x==='string')try{x=JSON.parse(x)}catch{x=null}
 return {cap:Number.isInteger(x?.cap)&&x.cap>=0?Math.min(x.cap,50000):null,
 model:fanCatalog.some(a=>a.id===x?.model)?x.model:'auto',
 layout:typeof x?.layout==='string'&&x.layout.length<500?x.layout:'',
 mounts:Object.fromEntries(['front','shroud','gpufan','side','bottom','top','rear'].filter(s=>Number.isInteger(x?.mounts?.[s])&&x.mounts[s]>=0&&x.mounts[s]<=4).map(s=>[s,x.mounts[s]]))};
}
let fanPrefs={home:safeFans(),build:safeFans()};
function fanLayout(parts,raw){
 if(!window.BuildKit3D && byId('bk3dSource'))pc3dLoad().catch(()=>{});
 if(!window.BuildKit3D)return {b:raw,qty:0,cost:0,included:parts.kase.includedFans||0};
 const K=BuildKit3D, ctx=parts.fanContext, {base,limit,zone}=ctx,pref=fanPrefs[zone];
 const corsair=/3000D/i.test(parts.kase.n),msi=/M051A/i.test(parts.kase.n);
 const included=parts.kase.includedFans??parts.kase.fans??0;
 const model=K.resolve({...raw,fanPlan:'custom',front:'0',rear:'0',frontRad:corsair&&raw.cooler==='aio360'}).build;
 const key=[parts.kase.id,model.cooler,model.gpu,model.form,model.ssd25].join('|');
 const blocked=new Set(K.radiators(model).map(r=>r.side));
 const high=K.isHigh(model), stock={...model};
 K.SIDES.forEach(s=>stock[s]='0');
 function valid(b,s,n){
   if(blocked.has(s)||(corsair&&(s==='gpufan'||(s==='top'&&n>2)))||(msi&&(s==='shroud'||s==='gpufan'||(s==='top'&&n>2))))return false;
   const v=n?n+'x120':'0';
   if(!K.fanOptions(b,s).includes(v))return false;
   const c={...b,[s]:v}, next=K.resolve(c).build;
   return Object.keys(c).every(k=>next[k]===c[k]);
 }
 const capacities={},num=(b,s)=>parseInt(b[s])||0;
 for(const s of K.SIDES){
   let n=0;while(n<4&&valid(stock,s,n+1))n++;
   if(n)capacities[s]=n;
 }
 const sides=Object.keys(capacities),b={...stock};
 function add(s){
   const n=num(b,s)+1;
   if(n<=capacities[s]&&valid(b,s,n)){b[s]=n+'x120';return true}
   return false;
 }
 const order=['front','bottom','side','rear','shroud','gpufan','top'];
 const first=corsair&&/RGB/i.test(parts.kase.n)?['front','front','front']:['rear','front','bottom','side'];
 let left=included;
 for(const s of first.concat(order.flatMap(s=>[s,s,s])))if(left&&add(s))left--;
 Object.assign(stock,b);
 const room=Math.max(0,Math.floor(limit-base)||0), cap=Math.min(room,pref.cap??Math.floor(limit*.02));
 const plan=[], custom=pref.layout===key;
 for(const s of ['rear','front','bottom','side','shroud','gpufan','top']){
   const target=custom?pref.mounts[s]||0:Math.min(capacities[s]||0,s==='top'?2:3);
   for(let j=num(b,s);j<target&&j<capacities[s];j++)plan.push(s);
 }
 const desired=custom?plan.length:high?plan.length:Math.min(plan.length,Math.max(1,3-included));
 const count=Math.min(desired,Math.floor(cap/fanCatalog[0].price));
 const tier=limit<=75000?0:limit<=150000?1:limit<=250000?2:3;
 const item=fanCatalog.find(a=>a.id===pref.model)||fanCatalog.slice(0,tier+1).filter(a=>count&&a.price*count<=cap).pop()||fanCatalog[0];
 let qty=0;
 for(const s of plan.slice(0,Math.min(desired,Math.floor(cap/item.price))))if(add(s))qty++;
 const cost=qty*item.price,total=included-left+qty;
 return {b,stock,key,high,custom,qty,cost,item,total,included,room,cap,capacities,sides,desired,zone,pref,base,limit};
}
function fanPrice(selection=sel){return selection?pc3dBuild(homeParts(selection)).fans.cost:0}
function fanLine(f){
 return f.qty?f.qty+' × '+f.item.name+' · '+fmt(f.cost):'Included fans only';
}
function fanPanel(id,parts){
 const el=byId(id);if(!el||!parts||!window.BuildKit3D)return;
 const K=BuildKit3D,f=pc3dBuild(parts).fans;
 const {b,stock,key,custom,qty,cost,item,total,included,room,cap,capacities,sides,desired,zone,pref}=f;
 el.hidden=false;
 const pick=(value,label,current)=>'<option value="'+value+'" '+(current===value?'selected':'')+'>'+label+'</option>';
 const fields=sides.map(s=>{
   const min=parseInt(stock[s])||0,max=capacities[s];
   return '<label>'+K.NAMES.air[s]+'<select data-fan="'+s+'" '+(min===max?'disabled':'')+'>'+Array.from({length:max-min+1},(_,i)=>pick(min+i,(min+i?min+i+' × 120 mm':'Off'),parseInt(b[s]))).join('')+'</select></label>'
 }).join('');
 const active=el.contains(document.activeElement)?document.activeElement.dataset.fan:null;
 el.innerHTML=`<summary>Fan budget <sup>★</sup><span>${qty?'+'+qty+' · ':''}${fmt(cost)}</span></summary>
 <div class="fan-body">
 <p class="fan-tip">★ Extra fans may improve cooling, but you may see little or no performance gain.</p>
 <label>Spending limit<input type="number" inputmode="numeric" data-fan="cap" min="0" max="50000" step="1" placeholder="Auto · ${fmt(cap)}" value="${pref.cap??''}"></label>
 <p>${pref.cap===null?'Auto uses up to 2% of your PC budget. ':''}${fmt(room)} left after parts and setup. We’ll spend at most ${fmt(cap)} on fans.</p>
 <label class="fan-product">120 mm fan<select data-fan="model">${pick('auto','Auto · match PC budget',pref.model)}${fanCatalog.map(a=>pick(a.id,a.name+' · '+fmt(a.price),pref.model)).join('')}</select></label>
 <div class="fan-bill"><b>${qty?qty+' × '+fmt(item.price)+' = '+fmt(cost):'No extra fans added'}</b>
 ${qty||pref.model!=='auto'?'<a target="_blank" rel="noopener noreferrer" href="'+item.url+'">'+item.name+' ↗</a><p>'+item.store+' · Check price, stock and connectors.</p>':''}
 ${qty<desired?'<p>'+(qty?'Only '+qty+' of '+desired+' fit the fan budget.':'Raise the fan limit or free up more of the PC budget.')+'</p>':''}
 <p>${included} included with the case · ${total} shown</p></div>
 <div class="fan-actions"><button type="button" data-plan="auto" aria-pressed="${!custom&&pref.cap===null&&pref.model==='auto'}">Auto</button><button type="button" data-plan="stock" aria-pressed="${pref.cap===0}">Included only</button></div>
 <details class="fan-mounts"><summary>Fan positions</summary>${fields}<p>Counts include stock fans. Radiator fans are separate. Check mounts on the exact case before ordering.</p></details>
 <details class="fan-mounts"><summary>Prices and budget tiers</summary><p>Auto picks a tier based on the whole PC budget and steps down if needed. Prices are snapshots for one fan, before shipping.</p>
 ${fanCatalog.map((a,i)=>'<p style="margin-top:8px">'+['Up to ₹75,000','Above ₹75,000','Above ₹1,50,000','Above ₹2,50,000'][i]+' · '+fmt(a.price)+'<br><a style="color:var(--teal);text-decoration:underline" target="_blank" rel="noopener noreferrer" href="'+a.url+'">'+a.name+' ↗</a> · '+a.store+'</p>').join('')}</details>
 </div>`;
 if(active&&K.SIDES.includes(active))el.querySelector('.fan-mounts').open=true;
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
   if(s==='cap')update({...pref,cap:v===''?null:Math.max(0,Math.round(+v))});
   else if(s==='model')update({...pref,model:v,cap:pref.cap===0?null:pref.cap});
   else if(K.SIDES.includes(s))update({...pref,layout:key,mounts:{...Object.fromEntries(sides.map(k=>[k,parseInt(b[k])])),[s]:+v}});
 };
 el.onclick=e=>{const mode=e.target.dataset.plan;if(mode)update(mode==='stock'?{cap:0}:{})};
}
function fanReceipt(f,target){
return '<div class="fan-receipt"><button type="button" data-editfans="'+target+'">Case fans ★ <b>'+fmt(f.cost)+'</b></button><small>'+(f.qty?f.qty+' × '+f.item.name+' at '+fmt(f.item.price)+' each':'Included fans only')+'</small><small>★ Extra fans may improve cooling with little or no performance gain.</small></div>';
}
document.addEventListener('click',e=>{const el=byId(e.target.closest('[data-editfans]')?.dataset.editfans||'');if(el){el.open=true;el.scrollIntoView({block:'center'});el.querySelector('summary').focus({preventScroll:true})}});

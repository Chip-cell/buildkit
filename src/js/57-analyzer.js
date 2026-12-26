function analyzeBuild(parts,total,counts,upgrades){
 const {cpu,gpu,ram}=parts,f=pc3dBuild(parts).fans,w=workloadFor(uc,res),cpuRow=gamePart('cpu',gamePartName('cpu',cpu)),gpuRow=gamePart('gpu',gamePartName('gpu',gpu));
 const ramLow=ram.gb<16,videoLow=Number.isFinite(gpu.vram)&&gpu.vram<w.vram;
 const balance=gpu.includedWithCpu?'Integrated graphics share system RAM. Dedicated GPU tests do not apply.':!gpuRow||!cpuRow?'No matched gaming indices for this combination.':cpu.pi*w.cap<gpu.pi?'CPU throughput deserves a closer look for this workload. Check CPU-sensitive game targets.':'Check GPU results at your chosen resolution before spending more on the CPU.';
 const power=cpu.tdpPeak||cpu.tdpBase;
 const rows=[
  ['Gaming · '+(res===2160?'4K':res+'p'),gameOutlook(cpu,gpu,ram,res)[0]+' (estimate). '+balance],
  ['Memory',ram.gb+' GB RAM · '+ramSticksCount(ram)+' module(s)'+(gpu.vram?' · '+gpu.vram+' GB VRAM':'')+'. '+(ramLow?'Check the game’s RAM requirement. ':'')+(videoLow?'Texture capacity falls below the builder’s workload target.':'Check actual texture settings in Game Check.')],
  ['Planning load',power&&Number.isFinite(gpu.tdp)?(power+gpu.tdp+90)+' W estimate · '+power+' W CPU rating + '+gpu.tdp+' W GPU rating + 90 W allowance for the rest. Wall power unavailable.':'Incomplete component power ratings.'],
  ['Cooling',fanLine(f)+' · '+(f.reason||'3D unavailable.')],
  ['Compatibility',counts.fail+' conflicts · '+counts.verify+' checks outstanding. Confirm headers and physical clearance before ordering.']
 ];
 for(const [label,r] of [['CPU',cpuRow],['GPU',gpuRow]])if(r){
   const k=label==='CPU'?'cpu':'gpu',c=parts[k];
   const value=c.priceBasis==='VERIFIED'&&c.price>0?(r.score*1000/c.price).toFixed(2):null;
   rows.push([label+' gaming index',benchScore(r.score)+(r.tested?' calculated':' estimated')+' · '+BM_BASE[r.kind+'|game']+' = 100.'+(value?' '+value+' index points per ₹1,000 of component price.':' Price ratio unavailable.')]);
 }
 for(const step of upgrades){
   const k=['gpu','cpu'].find(k=>parts[k].n===step.currentPart);
   if(!k||!(step.additionalCost>0))continue;
   const a=CAT[k].find(c=>c.n===step.targetPart),from=k==='gpu'?gpuRow:cpuRow,to=a&&gamePart(k,gamePartName(k,a));
   if(from&&to&&from.tested&&to.tested&&to.score>from.score){
     rows.push(['Upgrade comparison',step.targetPart+' · '+fmt(step.additionalCost)+' extra for a '+Math.round((to.score/from.score-1)*100)+'% higher component gaming index. Actual game gains depend on the full system.']);break;
   }
 }
 const host=byId('p4Build');if(!host)return;
 host.innerHTML='<summary>Analyze this PC</summary><dl>'+rows.map(([title,text])=>'<div><dt>'+esc(title)+'</dt><dd>'+esc(text)+'</dd></div>').join('')+'</dl><div class="chips"><button type="button" class="chip" data-analyze="game">Game Check</button><button type="button" class="chip" data-analyze="desk">CPU rendering</button>'+(gpuRow?'<button type="button" class="chip" data-analyze="dgpu">GPU gaming</button>':'')+'</div>';
 host.onclick=e=>{
   const k=e.target.dataset.analyze;if(!k)return;
   if(k==='game'){byId('olGames').click();GM.res=String(res);renderGames();return}
   const m=k==='desk'?'render':'game',t=benchRows(k,m),r=k==='desk'?benchRow(k,benchData().parts[cpu.id]):gpuRow,ref=benchBase(k,m);
   if(!r){bkSay('No comparable rendering observation for this CPU.');return}
   const other=ref&&ref!==r?ref:t.find(x=>x!==r&&x.ver===r.ver);
   if(!other)return;
   switchTab('benchmarks',true);Lab41.fromBuilder(k,[r.name,other.name],m);
 };
 byId('p4Total').textContent=total>budget?'No fit · '+money(total)+' required':money(total)+' of '+fmt(budget);
}

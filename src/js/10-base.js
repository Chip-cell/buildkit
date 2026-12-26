/* rev 6 — production is silent. These were diagnostics for the data pipeline, and on a
   static site they leak the shape of the catalogue and the validator's internals to anyone
   with devtools open. Set window.__BK_DEBUG__=true (or add ?debug=1 while developing) to
   get them back. Genuine render failures still surface in the on-page error box. */
var BK_DEBUG=(function(){
  try{ return window.__BK_DEBUG__===true || /(?:^|[?&])debug=1(?:&|$)/.test(location.search); }
  catch(e){ return false; }
})();
var bkLog={
  warn:function(){ if(BK_DEBUG&&window.console&&console.warn)console.warn.apply(console,arguments); },
  error:function(){ if(BK_DEBUG&&window.console&&console.error)console.error.apply(console,arguments); }
};
var COOLING_RANK={0:0,1:1,2:2,3:3,4:4,STOCK:1,ENTRY:1,MAINSTREAM:2,HIGH:3,EXTREME:4};

function neededPSU(s,CAT){
  var g=CAT.gpu[s.gpu],c=CAT.cpu[s.cpu],load=(c.tdpPeak||c.tdpBase||0)+(g.tdp||0)+90;
  return Math.max(g.rec||0,Math.ceil(load*1.35/50)*50);
}
function requiredCoolingTier(cpu){
  var recorded=COOLING_RANK[cpu.coolingTier]||1;
  if(!cpu.box) recorded=Math.max(2,recorded);
  return recorded;
}
function coolerTier(cool){return COOLING_RANK[cool.suitabilityTier]===undefined?(COOLING_RANK[cool.cls]||0):COOLING_RANK[cool.suitabilityTier];}
function coolerSocketState(cool,cpu){if(!Array.isArray(cool.socketSupport))return null;return cool.socketSupport.indexOf(cpu.socket)>=0;}
function boardFormFits(kase,board){var supported=kase.formFactors||[kase.ff];return supported.indexOf(board.ff)>=0;}
function psuConnectorState(psu,gpu){
  var connector=gpu.powerConnector||gpu.conn;
  if(connector==="16-pin")return psu.native12v2x6===true?true:psu.exact===true?false:null;
  if(connector==="2x8-pin")return Number.isFinite(psu.pcie8PinCount)?psu.pcie8PinCount>=2:null;
  return true;
}
function radiatorFits(kase,size){if(!size)return true;var sizes=Object.values(radiatorLocations(kase)).flat();return sizes.length?sizes.indexOf(size)>=0:null;}
function coolerPhysicalState(cool,kase){
  if(cool.radiatorSize||cool.aioRad)return radiatorFits(kase,cool.radiatorSize||cool.aioRad);
  var h=cool.heightMm===undefined?cool.coolH:cool.heightMm,max=kase.maxCoolerHeightMm||kase.maxCoolH;
  if(!Number.isFinite(h)||!Number.isFinite(max))return null;
  return h<=max;
}
function gpuPhysicalState(gpu,kase){
  var length=gpu.lengthMm===undefined?gpu.len:gpu.lengthMm,clearance=kase.gpuClearanceMm||kase.clr;
  if(!Number.isFinite(length)||!Number.isFinite(clearance))return null;
  return length<=clearance;
}
function gpuThicknessState(gpu,kase){
  var slots=gpu.thicknessSlots===undefined?gpu.slots:gpu.thicknessSlots,max=kase.maxGpuSlots;
  if(!Number.isFinite(slots)||!Number.isFinite(max))return null;
  return slots<=max;
}

/* Resolve a slot defensively: an out-of-range or missing index must degrade to a clear
   "cannot check" row rather than throwing and blanking the whole panel. */
function slotItem(CAT,key,idx){
  var list=CAT[key]||[];
  if(typeof idx!=="number"||idx<0||idx>=list.length||!list[idx])return null;
  return list[idx];
}
/* Processors a chipset was released before. The board supports them, but one that sat in a warehouse may need a BIOS update first. */
var CHIPSET_OLDER_THAN={A520:["ZEN3"],B550:["ZEN3"],X570:["ZEN3"],A620:["ZEN5"],B650:["ZEN5"],B650E:["ZEN5"],X670:["ZEN5"],X670E:["ZEN5"],H610:["INTEL13","INTEL14"],B660:["INTEL13","INTEL14"],Z690:["INTEL13","INTEL14"],B760:["INTEL14"],Z790:["INTEL14"],B860:["ULTRA200S_PLUS"],Z890:["ULTRA200S_PLUS"]};
/* Cards that use 8 of the 16 lanes. On a PCIe 3.0 board they get a quarter of the bandwidth of PCIe 5.0. */
function isEightLane(g){return /RTX (40|50)(50|60)\b|RX (6600|6650|7600)\b|RX 9050/.test(String(g.gpuChip||g.n));}
function halfLanes(g,m){return isEightLane(g)&&m&&m.pcieGen===3;}
/* Three answers only: pass (compatible), fail (incompatible), verify (requires verification). A missing specification is always verify. */
function compatChecks(s,CAT,wifiReq){
  var cpu=slotItem(CAT,"cpu",s.cpu),m=slotItem(CAT,"mobo",s.mobo),ram=slotItem(CAT,"ram",s.ram),
      g=slotItem(CAT,"gpu",s.gpu),p=slotItem(CAT,"psu",s.psu),k=slotItem(CAT,"kase",s.kase),
      cool=slotItem(CAT,"cool",s.cool),out=[];
  var missing=[["CPU",cpu],["motherboard",m],["memory",ram],["graphics card",g],["power supply",p],["case",k],["cooler",cool]]
    .filter(function(x){return !x[1];}).map(function(x){return x[0];});
  if(missing.length){out.push(["verify","<b>Incomplete selection:</b> no "+missing.join(", ")+" is selected. Pick a part for every slot to check them all."]);return out;}
  function row(status,label,text){out.push([status,"<b>"+label+":</b> "+text]);}
  function state(v,label,yes,unknown,no){row(v===true?"pass":v===false?"fail":"verify",label,v===true?yes:v===false?no:unknown);}
  var short=cpu.n.replace(/^(AMD|Intel) /,"");
  row(cpu.socket===m.socket?"pass":"fail","Processor socket",cpu.socket+" processor on "+(/^A/.test(m.socket)?"an ":"a ")+m.socket+" board.");
  if(cpu.socket===m.socket){
    var gens=m.supportedCpuGenerations,known=Array.isArray(gens)&&cpu.generation?gens.indexOf(cpu.generation)>=0:null,late=(CHIPSET_OLDER_THAN[m.chipset]||[]).indexOf(cpu.generation)>=0;
    if(known===false)row("fail","Processor support",short+" is not on this board's support list.");
    else if(known===null)row("verify","Processor support","We don't have this board's processor list. Look for "+short+" on the maker's support page.");
    else if(late)row("verify","BIOS version","The board supports "+short+", but "+m.chipset+" boards came out first. Ask the store whether the BIOS is new enough"+(m.biosFlashback===true?". This board can also update it from a USB stick without a processor.":"."));
    else row("pass","Processor support",short+" is supported.");
  }
  if(neededVrmRank(cpu)<=1)row("pass","Board power delivery",short+" peaks near "+(cpu.tdpPeak||cpu.tdpBase)+"W, a light load for a desktop board.");
  else row("verify","Board power delivery",(vrmTooWeak(m,cpu)?"We would not pair these: it is a basic board and ":"")+short+" can draw about "+(cpu.tdpPeak||cpu.tdpBase)+"W, and we have no measured power test for this board. Check the maker's processor list and a review before long, heavy work.");
  row(ram.ddr===m.ddr?"pass":"fail","Memory type",ram.ddr+" memory on a "+m.ddr+" board.");
  var sticks=ramSticksCount(ram);
  state(Number.isFinite(m.dimmSlots)&&sticks?sticks<=m.dimmSlots:null,"Memory slots",sticks+" of "+m.dimmSlots+" slots used.","The number of memory slots is not recorded for this "+(sticks?"board":"memory")+".",sticks+" sticks do not fit in "+m.dimmSlots+" slots.");
  state(Number.isFinite(m.maxRamGB)?ram.gb<=m.maxRamGB:null,"Memory amount",ram.gb+"GB is within the board's "+m.maxRamGB+"GB limit.","The board's memory limit is not recorded.",ram.gb+"GB is over the board's "+m.maxRamGB+"GB limit.");
  row(boardFormFits(k,m)?"pass":"fail","Board size",m.ff+" board in "+k.n+".");
  if(g.includedWithCpu===true)row(gpuIsAllowedWithCpu(g,cpu)?"pass":"fail","Graphics",gpuIsAllowedWithCpu(g,cpu)?"Built into the "+short+".":"This graphics chip is not part of the "+short+".");
  else{
    state(gpuPhysicalState(g,k),"Card length",(g.lengthMm||g.len)+"mm card, "+(k.gpuClearanceMm||k.clr)+"mm of room.",(Number.isFinite(g.lengthMm||g.len)?"The room in this case is not recorded.":"The store does not state this card's length. The case has room for "+(k.gpuClearanceMm||k.clr||"an unrecorded length")+(Number.isFinite(k.gpuClearanceMm||k.clr)?"mm.":".")),"The card is longer than the case allows.");
    state(gpuThicknessState(g,k),"Card thickness",(g.thicknessSlots||g.slots)+" slots fit in this case.","The card's thickness or the case's slot limit is not recorded.","The card is thicker than the case allows.");
    row("pass","Graphics slot",halfLanes(g,m)?"The card works here, but this board has an older PCIe 3.0 slot and the card uses only half its lanes. Expect to lose a few percent in some games.":"Any PCIe x16 slot takes this card.");
  }
  state(coolerIsIncludedWithCpu(cool,cpu)?true:coolerSocketState(cool,cpu),"Cooler mount","Fits "+cpu.socket+".","The cooler's socket list is not recorded.","The cooler does not list "+cpu.socket+".");
  state(coolerPhysicalState(cool,k),cool.radiatorSize?"Radiator space":"Cooler height",cool.radiatorSize?"The case takes a "+cool.radiatorSize+"mm radiator.":"The cooler fits under the side panel.",cool.radiatorSize?"The case's radiator sizes are not recorded.":"The cooler's height, or the room in the case, is not recorded.",cool.radiatorSize?"The case does not take a "+cool.radiatorSize+"mm radiator.":"The cooler is too tall for this case.");
  row(coolerTier(cool)>=requiredCoolingTier(cpu)&&coolerIsSelectable(cool,cpu)?"pass":"fail","Cooling",coolerIsIncludedWithCpu(cool,cpu)?"This is the cooler the maker ships with the processor.":coolerTier(cool)>=requiredCoolingTier(cpu)&&coolerIsSelectable(cool,cpu)?"The cooler is in the class this processor needs.":"The cooler is too small for this processor, or only ships with other ones.");
  var need=neededPSU(s,CAT);
  row(p.w>=need?"pass":"fail","Power supply size",p.w+"W for a build that needs about "+need+"W.");
  if(g.includedWithCpu!==true){var plug=g.powerConnector||g.conn;state(plug?psuConnectorState(p,g):null,"Graphics power plug",plug+" plug is on this supply.",plug?"Check that the supply has "+(plug==="2x8-pin"?"two separate 8-pin graphics cables":"a "+plug+" cable")+".":"The store does not state which power plug this card needs.","This supply has no "+plug+" plug.");}
  var L=Number.isFinite(p.lengthMm)?p.lengthMm:null,room=Number.isFinite(k.maxPsuLengthMm)?k.maxPsuLengthMm:null;
  state(L===null||room===null?null:L<=room,"Power supply length",L+"mm supply, "+room+"mm of room.","The supply's length, or the room in the case, is not recorded.",L+"mm supply is too long for "+room+"mm.");
  var ssd=slotItem(CAT,"ssd",s.ssd);
  if(ssd&&ssd.interface==="SATA")state(Number.isFinite(m.sata)?m.sata>=1:null,"Drive plug","The board has "+m.sata+" SATA ports.","This drive uses a SATA port, and we don't have this board's port list. Almost every new desktop board has some.","The board has no SATA port.");
  else state(Number.isFinite(m.m2)?m.m2>=1:null,"Drive slot","The board has "+m.m2+" M.2 slot"+(m.m2===1?"":"s")+". This build uses one.","The number of M.2 slots is not recorded.","The board has no M.2 slot.");
  if(k.frontUsbc===true){var header=boardHasFrontUsbcHeader(m);state(header,"Front USB-C","The case's USB-C port has a matching plug on the board.","The board's front USB-C plug is not recorded. Without one, the port on the case will not work.","The board has no plug for the case's front USB-C port, so that port will not work.");}
  if(wifiReq)state(m.wifi===true&&m.bluetooth===true?true:m.wifi===false?false:null,"Wi-Fi and Bluetooth","Both are on the board.","The board's wireless details are incomplete.","The board has no Wi-Fi.");
  row("verify","Fan power","Check the board manual for PWM/DC modes, spare headers, startup current, SATA power and RGB voltage.");
  if(radiatorOf(cool))row("verify","Radiator clearance","Confirm total stack depth, tube reach, pump orientation and clearance above memory, power heatsinks and the graphics card.");
  var fans=k.includedFans||k.fans;
  state(k.frontMesh===true&&fans>=2||fans>=3?true:null,"Case airflow",(k.frontMesh===true?"Mesh front with ":"Comes with ")+fans+" fans.",Number.isFinite(fans)&&fans<2?"The case comes with "+(fans?"one fan":"no fans")+". Plan for at least two.":"The front panel or number of fans is not recorded.","");
  return out;
}
var COMPAT_WORD={pass:"Compatible",fail:"Incompatible",verify:"Requires verification"};
function compatCount(checks){var n={pass:0,fail:0,verify:0};checks.forEach(function(c){n[c[0]]++;});return n;}


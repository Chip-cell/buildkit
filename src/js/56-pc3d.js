/* ---------- The PC in 3D ----------
   The 3D work lives in its own 3d/ folder and is never edited here. This file picks the shapes that match the chosen parts,
   loads the 3D files once the page itself is ready, and keeps a still picture if 3D cannot start. See docs/3d-slot.md. */
var PC3D_MODES=[["assembled","Assembled"],["open","Glass off"],["xray","Transparent"],["exploded","Exploded"],["airflow","Airflow"]],
    PC3D_VIEWS=[["hero","Corner"],["front","Front"],["side","Side"],["back","Back"],["top","Top"]],
    PC3D_TO={kase:"case",mobo:"board",cool:"cooler"},PC3D_FROM={case:"kase",board:"mobo",cooler:"cool",fans:"kase"},
    PC3D_CARD={single:172,dualc:202,dual:250,triple:330,over:352};
var PC3D_SAY={
  assembled:"Drag to turn it. It shows the type of each part at a usual size, not the exact model.",
  open:"The glass panel is off. Tap a part to see its name.",
  xray:"The case is see-through, so you can see where everything sits.",
  exploded:"Every part pulled apart. Tap one to see its name.",
  airflow:"Teal shows intake and amber shows exhaust. Airflow is illustrative, not a CFD simulation."
};
/* The closest shape for each part. `notes` says in plain words where the 3D PC differs from the real parts. */
function pc3dBuild(it){
  var b={},notes=[],k=it.kase,m=it.mobo,g=it.gpu,c=it.cool,itx=/ITX/i.test(k.ff),matx=/mATX|Micro/i.test(k.ff),slots=m.dimmSlots;
  b.case=/\bO11\b/.test(k.n)?"pano":itx?"sff":matx?"mini":k.gpuClearanceMm>=430?"full":"mid";
  b.form=/ITX/i.test(m.ff)?"itx":/mATX|Micro/i.test(m.ff)?"matx":/E-?ATX/i.test(m.ff)?"eatx":"atx";
  b.tier=m.vrm==="ENTRY"?"low":m.vrm==="STRONG"||m.vrm==="ENTHUSIAST"?"high":"mid";
  if(b.form==="matx")b.tier=slots===2?"low":b.tier==="low"&&slots===4?"mid":b.tier;
  b.socket=/^AM/.test(m.socket)?"am5":"lga1700";
  if(m.socket==="AM4")notes.push("Your board has an AM4 socket and DDR4 memory. There is no AM4 board in 3D yet, so an AM5 one is shown.");
  else if(m.socket!=="AM5"&&m.socket!=="LGA1700")notes.push("Your board has an "+m.socket+" socket. The 3D board shows LGA1700, which is almost the same size.");
  var rad=radiatorOf(c),tall=c.heightMm||c.coolH;
  b.cooler=rad?"aio"+rad:/boxed|stock/i.test(c.n)||tall&&tall<60?b.socket==="am5"?"stock_amd":"stock_intel":tall&&tall<90?"low":/peerless|nh-d15|phantom spirit|dark rock pro/i.test(c.n)?"tower_d2":"tower_s";
  b.ramGen=b.socket==="am5"||m.ddr!=="DDR4"?"ddr5":"ddr4";b.ramCount=ramSticksCount(it.ram)||2;
  b.ramKind=/RGB/i.test(it.ram.n)?"lit":/crucial|adata|aegis/i.test(it.ram.n)?"std":"lp";
  var len=g.lengthMm||g.len;
  b.gpu=g.includedWithCpu?"none":Number.isFinite(len)?len<187?"single":len<226?"dualc":len<270?"dual":len<341?"triple":"over":g.tdp<150?"dualc":g.tdp<230?"dual":"triple";
  if(!g.includedWithCpu){
    if(!Number.isFinite(len))notes.push("No store or maker gives the length of this card, so a usual length for its power is shown.");
    else if(Math.abs(len-PC3D_CARD[b.gpu])>12)notes.push("Your card is "+len+"mm long. The 3D one is "+PC3D_CARD[b.gpu]+"mm.");
  }
  b.psu=/SFX-?L/i.test(it.psu.n)?"sfxl":/SFX/i.test(it.psu.n)?"sfx":"atx";b.psuMod=/full/i.test(it.psu.modular||"")?"full":/semi/i.test(it.psu.modular||"")?"semi":"non";
  b.m2=it.ssd.interface==="SATA"?0:1;b.ssd25=it.ssd.interface==="SATA"?1:0;b.m2hs=false;b.hdd35=0;
  const f=fanLayout(it,b);
  notes.push(...(f.warnings||[]));notes.push(f.included+" case fans included. "+fanLine(f)+". Mounts are approximate.");
  return {build:{...f.b,case:b.case,gpu:b.gpu,cooler:b.cooler},notes,fans:f};
}
var PC3D_LOAD=null;
function pc3dLoad(){
  if(window.BuildKit3D)return Promise.resolve();
  if(!PC3D_LOAD)PC3D_LOAD=new Promise(function(ok,no){
    var s=document.createElement("script"),own=byId("bk3dSource");
    if(own){s.textContent=own.textContent;document.head.appendChild(s);if(window.BuildKit3D)ok();else no();return;}
    s.src=window.__BK_3D__.script;s.onload=function(){if(window.BuildKit3D)ok();else no();};s.onerror=no;document.head.appendChild(s);
  }).catch(function(e){PC3D_LOAD=null;throw e||new Error("3D");});
  return PC3D_LOAD;
}
/* `fast` also asks for a real graphics chip: a processor drawing 3D by itself would make the whole page slow. */
function pc3dGL(fast){
  try{
    var c=document.createElement("canvas"),g=c.getContext("webgl2",{failIfMajorPerformanceCaveat:Boolean(fast)}),x=g&&g.getExtension("WEBGL_lose_context"),d=fast&&g&&g.getExtension("WEBGL_debug_renderer_info"),ok=Boolean(g)&&!(d&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(g.getParameter(d.UNMASKED_RENDERER_WEBGL))));
    if(x)x.loseContext();return ok;
  }catch(ignore){return false;}
}
/* Closing a viewer also gives up its graphics memory, which must not look like losing it. */
function pc3dEnd(v){v.ended=true;v.destroy();}
/* Gives back a running viewer, or fails. `gone` is called if the graphics memory is taken away later. */
function pc3dOpen(host,it,options,gone){
  return pc3dLoad().then(function(){
    if(!pc3dGL(false))throw new Error("no WebGL");
    var pack=byId("bk3dPack"),o={quality:window.matchMedia("(max-width:780px), (prefers-reduced-motion:reduce)").matches||navigator.hardwareConcurrency<=4?"phone":undefined,base:"3d/",theme:"light",force:true,now:true,build:pc3dBuild(it).build},v;
    if(pack)o.pack=window.__BK_3D_PACK__=window.__BK_3D_PACK__||JSON.parse(pack.textContent);
    Object.keys(options).forEach(function(k){o[k]=options[k];});
    v=window.BuildKit3D.mount(host,o);
    if(window.IntersectionObserver&&v.pause&&v.resume){
      const visibility=new IntersectionObserver(entries=>{if(!v.ended){if(entries[0].isIntersecting)v.resume();else v.pause();}});
      visibility.observe(host);const destroy=v.destroy.bind(v);v.destroy=()=>{visibility.disconnect();destroy()};
    }
    return v.ready.then(function(ok){
      if(!ok){pc3dEnd(v);throw new Error("3D did not start");}
      v.cv.addEventListener("webglcontextlost",function(){if(v.ended)return;pc3dEnd(v);gone();});
      return v;
    });
  });
}
/* The viewer has its own idea of what fits its model cases. BuildKit's fit check uses the real sizes, so only that one speaks. */
function pc3dSet(v,it){
  var want=pc3dBuild(it),got=v.setBuild(want.build).build,n=want.notes.slice();v.status("");
  if(got.case!==want.build.case)n.push("This board does not fit the case you chose, so a bigger case is drawn.");
  if(got.gpu!==want.build.gpu)n.push("The 3D case has less room than yours, so the card is drawn shorter.");
  if(got.cooler!==want.build.cooler)n.push("The 3D case has less room than yours, so another cooler shape is shown.");
  return n;
}
/* The bright light suits solid metal on the dark first screen. The see-through views need the other one. */
function pc3dMode(v,mode){v.setTheme(mode==="xray"||mode==="airflow"?"dark":"light");v.setMode(mode);if(mode==="exploded")v.zoom(.78);}
function pc3dButtons(list,name){return list.map(function(x){return "<button type='button' data-"+name+"='"+x[0]+"' aria-pressed='false'>"+x[1]+"</button>";}).join("");}
function pc3dPress(box,name,value){box.querySelectorAll("[data-"+name+"]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-"+name)===value));});}

/* ---------- The 3D PC in the page ----------
   There is one live 3D PC. It sits on the homepage and, on a wide screen, moves to the side of the PC builder. A still picture
   taken from the same angle holds its place until it runs. It starts by itself, on phones too. Only a visitor who saves data, a
   device with very little memory, or one without a real graphics chip gets a button instead. */
var PIC={v:null,wait:false,it:null,home:null,build:null,where:"home",mode:"assembled",timer:0,on:false,self:false,lost:0};
function picInit(){
  if(PIC.on||!window.__BK_3D__||!window.WebGL2RenderingContext)return;
  PIC.on=true;PIC.self=!(navigator.deviceMemory&&navigator.deviceMemory<=2||navigator.connection&&navigator.connection.saveData);
  byId("picBar").hidden=false;byId("picModes").innerHTML=pc3dButtons(PC3D_MODES,"pic");
  byId("picBar").addEventListener("click",function(e){var b=e.target.closest("[data-pic]");if(b)picShow(b.dataset.pic);else if(e.target.closest("#rig3dBtn"))picShow("assembled");});
  picPaint();
}
function picSet(it){
  PIC.it=it;if(!PIC.v){picAuto();return;}
  window.clearTimeout(PIC.timer);PIC.timer=window.setTimeout(function(){if(PIC.v)pc3dSet(PIC.v,PIC.it);},90);
}
function mount3D(it){fanPanel("homeFans",it);picInit();PIC.home=it;if(PIC.on&&PIC.where==="home")picSet(it);}
function mountBuild3D(it){fanPanel("buildFans",it);picInit();PIC.build=it;if(PIC.on&&PIC.where==="build")picSet(it);}
/* Called when the visitor changes section. The same 3D PC moves with them, so only one is ever running in the page. */
function picTab(name){
  picInit();if(!PIC.on)return;
  var to=name==="home"?"home":name==="build"&&window.matchMedia("(min-width:941px)").matches?"build":null;if(!to)return;
  if(to!==PIC.where){PIC.where=to;byId(to==="home"?"rigPic":"buildRig").appendChild(byId("rig3d"));if(PIC.v){PIC.v.select(null,true);pc3dMode(PIC.v,to==="home"?PIC.mode:"assembled");}if(to==="home")rigFocus(null,true);}
  if(PIC[to])picSet(PIC[to]);picPaint();
}
function picAuto(){
  if(!PIC.self||PIC.v||PIC.wait)return;
  var go=function(){whenNear(byId(PIC.where==="home"?"rigPic":"buildRig"),function(){(window.requestIdleCallback||window.setTimeout)(function(){
    if(PIC.v||PIC.wait)return;if(pc3dGL(true))picShow(PIC.mode,true);else{PIC.self=false;picPaint();}
  },{timeout:1200});});};
  if(document.readyState==="complete")go();else window.addEventListener("load",go,{once:true});
}
function picPaint(note){
  var live=Boolean(PIC.v),btn=byId("rig3dBtn"),modes=byId("picModes"),say=live?"":PIC.self||PIC.wait?"Loading 3D":"A typical PC. The 3D view shows this build.";
  byId("rig3d").classList.toggle("on",live);byId("rigPic").classList.toggle("live",live&&PIC.where==="home");
  btn.hidden=live||PIC.self;btn.disabled=PIC.wait;btn.textContent=PIC.wait?"Loading 3D":"See it in 3D";
  modes.hidden=!live&&!PIC.self;modes.querySelectorAll("button").forEach(function(b){b.disabled=!live;});pc3dPress(modes,"pic",PIC.mode);
  if(PIC.where==="home")byId("picNote").textContent=note||say||PC3D_SAY[PIC.mode];
  byId("buildRig").hidden=!live&&!PIC.self;byId("buildNote").textContent=PIC.where==="build"?note||say:"";
}
function picShow(mode,quiet){
  PIC.mode=mode;
  if(PIC.v){pc3dMode(PIC.v,mode);picPaint();return;}
  if(PIC.wait)return;PIC.wait=true;picPaint();
  pc3dOpen(byId("rig3d"),PIC.it,{labels:false,zoom:false,returnHome:true,label:"This PC in 3D. Arrow keys turn it.",onSelect:function(p){
    var k=PC3D_FROM[p]||p,c=k&&PIC.it[k];if(PIC.where==="home")rigFocus(k||null,true);
    picPaint(c?RIG_PARTS.filter(function(x){return x[0]===k;})[0][1]+": "+c.n+". "+partSizeNote(k,c,PIC.it):"");
  }},function(){PIC.v=null;if(++PIC.lost>2)PIC.self=false;picPaint();picAuto();}).then(function(v){
    PIC.v=v;PIC.wait=false;pc3dSet(v,PIC.it);if(PIC.where==="home"&&PIC.mode!=="assembled")pc3dMode(v,PIC.mode);picPaint();
  }).catch(function(){PIC.wait=false;PIC.self=false;picPaint(quiet?"":"3D could not start on this device. This picture shows a typical PC, not this build.");});
}

/* ---------- In the PC builder: a large view ---------- */
var BIG={v:null,it:null,mode:"assembled",sel:null,out:{},alone:false,run:0};
function bigParts(){
  byId("pcParts").innerHTML=RIG_PARTS.map(function(p){
    var k=p[0],c=BIG.it[k],on=BIG.sel===k,none=k==="gpu"&&c.includedWithCpu;
    return "<li class='"+(on?"on":"")+(BIG.out[k]?" is-out":"")+"'><button type='button' data-pc-part='"+k+"' aria-expanded='"+on+"'><span>"+p[1]+(BIG.out[k]?", taken out":"")+"</span><b>"+esc(c.n)+"</b></button>"+
      (on?"<div class='pc-more'><p>"+esc(partSizeNote(k,c,BIG.it))+"</p>"+(none||!BIG.v?"":"<button type='button' data-pc-alone aria-pressed='"+BIG.alone+"'>"+(BIG.alone?"Show the whole PC":"Look at it alone")+"</button>"+(k==="kase"?"":"<button type='button' data-pc-out>"+(BIG.out[k]?"Put it back":"Take it out")+"</button>"))+"</div>":"")+"</li>";
  }).join("");
}
function bigPick(k,from3D){
  if(BIG.alone&&BIG.v){BIG.alone=false;BIG.v.inspect(null);}
  BIG.sel=k;bigParts();if(!from3D&&BIG.v)BIG.v.select(PC3D_TO[k]||k||null,true);
  var li=byId("pcParts").querySelector(".on");if(from3D&&li&&li.scrollIntoView)li.scrollIntoView({block:"nearest"});
}
function bigMode(m){BIG.mode=m;BIG.alone=false;if(BIG.v)pc3dMode(BIG.v,m);pc3dPress(byId("pcModes"),"pc-mode",m);byId("pcSay").textContent=PC3D_SAY[m];bigParts();}
function openPC3D(){
  var d=byId("pcView"),run=++BIG.run,s=sel;if(!s||!d)return;
  BIG.it=homeParts(s);BIG.sel=null;BIG.out={};BIG.alone=false;BIG.v=null;
  /* A phone keeps one 3D scene in memory at a time. */
  if(PIC.v&&window.matchMedia("(pointer:coarse)").matches){pc3dEnd(PIC.v);PIC.v=null;picPaint();}
  var n=compatCount(compatChecks(s,CAT,Boolean(byId("wifiReq")&&byId("wifiReq").checked)));
  byId("pcFit").textContent=n.fail?n.fail+(n.fail===1?" thing does":" things do")+" not fit in this build.":n.verify?"Nothing clashes. "+n.verify+(n.verify===1?" detail":" details")+" to check before you buy.":"Every part is confirmed to fit.";
  byId("pcModes").innerHTML=pc3dButtons(PC3D_MODES,"pc-mode")+"<button type='button' id='pcZoomMode' aria-pressed='false'>Zoom</button>";byId("pcViews").innerHTML=pc3dButtons(PC3D_VIEWS,"pc-cam").replace(/ aria-pressed='false'/g,"")+"<button type='button' data-pc-zoom='.8' aria-label='Zoom in'>+</button><button type='button' data-pc-zoom='1.25' aria-label='Zoom out'>−</button><button type='button' data-pc-cam='hero'>Reset</button>";
  bigMode("assembled");byId("pcNotes").innerHTML=pc3dBuild(BIG.it).notes.map(function(x){return "<li>"+esc(x)+"</li>";}).join("");
  byId("pcDiff").open=window.matchMedia("(min-width:941px)").matches;byId("pcWait").innerHTML="<p>Loading 3D</p>";byId("pcWait").hidden=false;byId("pcControls").hidden=true;
  var host=document.createElement("div");host.className="pc3d";byId("pcStage").querySelectorAll(".pc3d").forEach(function(x){x.remove();});byId("pcStage").appendChild(host);
  if(d.showModal)d.showModal();else d.setAttribute("open","");document.body.style.overflow="hidden";
  var bad=function(){if(run!==BIG.run)return;BIG.v=null;bigParts();byId("pcWait").hidden=false;byId("pcControls").hidden=true;byId("pcWait").querySelector("p").textContent="3D could not start on this device. Your parts are still in the list.";};
  pc3dOpen(host,BIG.it,{labels:window.matchMedia("(min-width:941px)").matches,zoom:true,label:"Your PC in 3D. Arrow keys turn it, plus and minus zoom.",onSelect:function(p){bigPick(PC3D_FROM[p]||p,true);}},bad).then(function(v){
    if(run!==BIG.run||!d.open){pc3dEnd(v);return;}
    BIG.v=v;fanPanel("viewFans",BIG.it);byId("pcWait").hidden=true;byId("pcControls").hidden=false;byId("pcNotes").innerHTML=pc3dSet(v,BIG.it).map(function(x){return "<li>"+esc(x)+"</li>";}).join("");bigParts();if(BIG.sel)v.select(PC3D_TO[BIG.sel]||BIG.sel,true);
  }).catch(bad);
}
function closePC3D(){
  var d=byId("pcView");d.classList.remove("immersive");BIG.run++;if(BIG.v){pc3dEnd(BIG.v);BIG.v=null;}byId("pcStage").querySelectorAll(".pc3d").forEach(function(x){x.remove();});
  document.body.style.overflow="";if(d.open){if(d.close)d.close();else d.removeAttribute("open");}
}
function bindPC3D(){
  var d=byId("pcView");if(!window.__BK_3D__||!window.WebGL2RenderingContext||!d)return;
  document.querySelectorAll("[data-open3d]").forEach(function(b){b.hidden=false;b.addEventListener("click",openPC3D);});
  d.addEventListener("close",closePC3D);
  d.addEventListener("click",function(e){
    var t=e.target,b=t.closest("button"),v=BIG.v;if(t===d){closePC3D();return;}if(!b)return;
    if(b.id==="pcClose")closePC3D();
    else if(b.id==="pcCheck"){closePC3D();document.querySelector(".compat").scrollIntoView({behavior:loadingPrefersReducedMotion()?"auto":"smooth"});}
    else if(b.dataset.pcPart)bigPick(BIG.sel===b.dataset.pcPart?null:b.dataset.pcPart);
    else if(!v)return;
    else if(b.id==="pcZoomMode"){
      let active=d.classList.toggle("immersive");
      b.textContent=active?"Exit zoom":"Zoom";b.setAttribute("aria-pressed",String(active));
      d.scrollTop=0;requestAnimationFrame(()=>v.resize());
    }
    else if(b.dataset.pcMode)bigMode(b.dataset.pcMode);
    else if(b.dataset.pcCam)v.view(b.dataset.pcCam);
    else if(b.dataset.pcZoom)v.zoom(+b.dataset.pcZoom);
    else if("pcAlone" in b.dataset){
      BIG.alone=!BIG.alone;if(BIG.alone){if(BIG.out[BIG.sel]){BIG.out[BIG.sel]=false;v.hide(PC3D_TO[BIG.sel]||BIG.sel,false);}if(BIG.mode!=="assembled"){BIG.mode="assembled";pc3dMode(v,"assembled");pc3dPress(byId("pcModes"),"pc-mode","assembled");byId("pcSay").textContent=PC3D_SAY.assembled;}}
      v.inspect(BIG.alone?PC3D_TO[BIG.sel]||BIG.sel:null);bigParts();byId("pcParts").querySelector("[data-pc-alone]").focus();
    }else if("pcOut" in b.dataset){
      BIG.out[BIG.sel]=!BIG.out[BIG.sel];if(BIG.alone){BIG.alone=false;v.inspect(null);}v.hide(PC3D_TO[BIG.sel]||BIG.sel,BIG.out[BIG.sel]);bigParts();byId("pcParts").querySelector("[data-pc-out]").focus();
    }
  });
}

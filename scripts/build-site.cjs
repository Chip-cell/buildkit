// Build the site: node scripts/build-site.cjs [--standalone file.html]
//   src/index.html + src/css + src/js + data/catalogue  ->  index.html, assets/*.css, assets/*.js, assets/data/*.json
// Every file in assets carries a hash of its contents in its name, so a browser can keep it until it really changes.
// --standalone writes one HTML file with everything inside, for previews that have no server.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),list=(d,e)=>fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith(e)).sort();
let esbuild=null;for(const p of ['esbuild','/tmp/tools/node_modules/esbuild'])try{esbuild=esbuild||require(p);}catch(e){}

/* What each data file holds. The first screen needs only `parts`. Notes and evidence load when a laptop is opened. */
const LATER=['specSourceNote','fieldEvidence','listingTitle','warranty','webcam','source'];          // laptop fields shown in the detail view
const UNUSED=['buyUrl','evidenceConfidence','recordStatus','cpuPlatform','platform','stockStatus','fkRating','fkRatingCount'];
const NOTES=['priceCheckNote','stockNote','linkNote','checkedFields'];                                 // price notes shown in the detail view
const DROP=['priceEvidenceMethod','skuSourceUrl','skuCorrectedAt','sourceNote'];
const omit=(o,keys)=>Object.fromEntries(Object.entries(o).filter(([k,v])=>!keys.includes(k)&&v!==null&&v!==undefined));
/* The value most offers have is written once for the file. An offer without the field at all says null. */
const USUAL={region:'India',offerType:'ONLINE',linkStatus:'VERIFIED',httpStatus:200,exactSkuMatch:true,configurationVerified:true,sourceQuality:'PRODUCT_PAGE',priceCheckStatus:'VERIFIED_PRICE_IN_STOCK',stock:'IN_STOCK',inStock:true,listingSourced:false,operatorSupplied:false,retailer:'Flipkart'};
function slimOffer(o){const x=omit(o,[...NOTES,...DROP]);if(x.canonicalUrl===x.sourceUrl)x.canonicalUrl=1;for(const k in USUAL)if(x[k]===USUAL[k])delete x[k];else if(x[k]===undefined)x[k]=null;return x;}
/* Laptop photos need a licence. data/photos.json: {"laptop id":{src,w,h,credit,license,sourceUrl}}. The picture itself lives in assets/photos/. */
function licensedPhotos(laptops){
  const f=path.join(root,'data/photos.json');if(!fs.existsSync(f))return {};
  const all=JSON.parse(fs.readFileSync(f,'utf8')),ids=new Set(laptops.map(L=>L.id)),out={};
  for(const [id,p] of Object.entries(all)){
    if(!ids.has(id)||!p.credit||!p.license||!/^https:\/\//.test(p.sourceUrl||'')||!(p.w>0&&p.h>0)||!/^assets\/photos\/[\w.-]+\.(webp|avif|jpg)$/.test(p.src)||!fs.existsSync(path.join(root,p.src)))throw Error('Photo for '+id+' needs a real laptop, a file in assets/photos, a size, a credit, a licence and a source');
    out[id]={src:p.src,w:p.w,h:p.h,credit:p.credit};
  }
  return out;
}
/* The separate 3D work: 3d/manifest.json names its script. The page fetches it, and one small file per part, only when wanted. See docs/3d-slot.md. */
function threeSlot(){
  const f=path.join(root,'3d/manifest.json');if(!fs.existsSync(f))return null;
  const m=JSON.parse(fs.readFileSync(f,'utf8'));
  if(!/^[\w-]+\.js$/.test(m.script)||!fs.existsSync(path.join(root,'3d',m.script))||!fs.existsSync(path.join(root,'3d/core.json')))throw Error('3d/manifest.json names a file that is not in 3d/');
  return {script:'3d/'+m.script+'?v='+crypto.createHash('sha256').update(read('3d/'+m.script)).digest('hex').slice(0,8)};
}
/* One page with everything inside carries the 3D script and its parts as plain text, so nothing runs before it is asked for. */
function threeInside(){
  const t=threeSlot();if(!t)return '';
  const pack=JSON.parse(read('3d/core.json'));for(const f of list('3d/parts','.json'))pack[f.slice(0,-5)]=JSON.parse(read('3d/parts/'+f));
  const js=read(t.script.split('?')[0]);if(/<\/script|<!--/i.test(js))throw Error('The 3D script cannot be placed inside a page');
  return '<script>window.__BK_3D__={}</script>\n<script type="text/plain" id="bk3dSource">'+js+'</script>\n<script type="application/json" id="bk3dPack">'+safe(pack)+'</script>\n';
}
exports.shape=function(data){
  const b=data.benchmarks,open=b.open,own=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v[5]==='D'));
  const {components:pc,laptops:pl,...meta}=data.prices;
  const parts={components:data.components,prices:{...meta,components:Object.fromEntries(Object.entries(pc).map(([id,r])=>[id,{...(r.verifiedAt?{verifiedAt:r.verifiedAt}:{}),offers:(r.offers||[]).map(o=>omit(o,DROP))}])),laptops:{}},
    benchmarks:{...b,games:undefined,open:{...open,cpu:own(open.cpu),gpu:{},card:open.card,laptops:{},geekbench:{cpu:{},laptops:{}}}},counts:{laptops:data.laptops.length,brands:new Set(data.laptops.map(L=>L.brand)).size,chips:Object.keys(open.cpu).length+Object.keys(open.gpu).length,stores:new Set([...Object.values(pl),...Object.values(pc)].flatMap(r=>(r.offers||[]).filter(o=>o.sourceUrl).map(o=>o.retailer))).size}};
  const photos=licensedPhotos(data.laptops);
  const details={},laptops={usual:USUAL,records:[],prices:{}};
  for(const L of data.laptops){
    const rec=pl[L.id]||{},offers=rec.offers||[],lite=omit(L,[...LATER,...UNUSED]),at=offers.findIndex(o=>o.sourceUrl&&o.sourceUrl===L.specSource);
    if(at>=0)lite.specSource=at;if(photos[L.id])lite.photo=photos[L.id];
    laptops.records.push(lite);laptops.prices[L.id]={...(rec.verifiedAt?{verifiedAt:rec.verifiedAt}:{}),offers:offers.map(slimOffer)};
    const more=Object.fromEntries(LATER.filter(k=>L[k]!==null&&L[k]!==undefined&&k!=='specSourceNote').map(k=>[k,L[k]])),notes=offers.map(o=>Object.fromEntries(NOTES.filter(k=>o[k]).map(k=>[k,o[k]])));
    if(notes.some(n=>Object.keys(n).length))more.notes=notes;if(Object.keys(more).length)details[L.id]=more;
  }
  /* Price history: one point per store and day, only for prices that were read on a store page. */
  const stores=[],si=s=>{const i=stores.indexOf(s);return i>=0?i:stores.push(s)-1;},trail=recs=>{const out={};for(const [id,r] of Object.entries(recs)){const seen={};
    for(const x of [...r.history||[],...(r.offers||[]).filter(o=>!o.withdrawn&&o.price&&o.checkedAt&&/^VERIFIED_PRICE/.test(o.priceCheckStatus||'')).map(o=>({observedAt:o.checkedAt,retailer:o.retailer,price:o.price}))])
      if(x.price>0&&x.observedAt)seen[x.observedAt.slice(0,10)+'|'+(x.retailer||'Store')]=x.price;
    const rows=Object.entries(seen).map(([k,p])=>{const [d,s]=k.split('|');return [d,si(s),p];}).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);if(rows.length)out[id]=rows;}return out;};
  const history={laptops:trail(pl),parts:trail(pc),stores};
  const lab41=Object.fromEntries(['release','reference','observations','sources','specs','enrichment'].map(k=>[k,JSON.parse(read('data/lab41/'+k+'.json'))]));return {parts,laptops,scores:{...b,lab41,hardware:require("./lab50.cjs")(data,lab41,require("./hardware.cjs").compile(data,lab41))},details,history};
};
exports.css=()=>list('src/css','.css').map(f=>read('src/css/'+f)).join('\n');
exports.js=()=>'"use strict";\n'+list('src/js','.js').filter(f=>f!=='00-theme.js').map(f=>read('src/js/'+f)).join('\n');
const mini=(s,loader)=>{if(!esbuild)throw Error('Run "npm install" first: esbuild makes the files small.');return esbuild.transformSync(s,{loader,minifyWhitespace:true,minifySyntax:true,minifyIdentifiers:loader==='js',charset:'utf8',legalComments:'none',target:loader==='css'?['chrome90','safari14','firefox90']:'es2017'}).code;};
const csp=(script,connect,img)=>`default-src 'none'; script-src ${script}; style-src 'self' 'unsafe-inline'; img-src ${img}; font-src 'self' data:; connect-src ${connect}; form-action 'none'; base-uri 'none'; object-src 'none'`;
const safe=o=>JSON.stringify(o).replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--');
exports.standalone=function({minify=false,note=''}={}){
  const files=exports.shape(require('./site-data.cjs').load()),theme=read('src/js/00-theme.js'),js=exports.js(),css=exports.css();
  let fonts=css;for(const f of fs.existsSync(path.join(root,'assets/fonts'))?list('assets/fonts','.woff2'):[])fonts=fonts.split('fonts/'+f).join('data:font/woff2;base64,'+fs.readFileSync(path.join(root,'assets/fonts',f)).toString('base64'));
  return read('src/index.html').replace(/3d\/(hero-[\w-]+\.webp)/g,(m,f)=>'data:image/webp;base64,'+fs.readFileSync(path.join(root,'3d',f)).toString('base64')).replace('<!-- build:csp -->',()=>`<meta http-equiv="Content-Security-Policy" content="${csp("'unsafe-inline'","'none'","data:")}">`+note)
    .replace('<!-- build:theme -->',()=>'<script>\n'+theme+'</script>').replace('<!-- build:css -->',()=>'<style>\n'+(minify?mini(fonts,'css'):fonts)+'</style>')
    .replace('<!-- build:app -->',()=>threeInside()+'<script id="bk-embedded-data">\nwindow.__BK_EMBEDDED__='+safe(files)+';\n</script>\n<script>\n'+(minify?mini(js,'js'):js)+'\n</script>');
};
exports.build=function(){
  const files=exports.shape(require('./site-data.cjs').load()),hash=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,10),out=path.join(root,'assets');
  fs.mkdirSync(path.join(out,'data'),{recursive:true});
  for(const f of fs.readdirSync(out))if(/^(app|site)\.[0-9a-f]{10}\.(js|css)$/.test(f))fs.rmSync(path.join(out,f));
  for(const f of fs.readdirSync(path.join(out,'data')))fs.rmSync(path.join(out,'data',f));
  const map={};for(const [k,v] of Object.entries(files)){const s=JSON.stringify(v),name=`data/${k}.${hash(s)}.json`;fs.writeFileSync(path.join(out,name),s);map[k]='assets/'+name;}
  const css=mini(exports.css(),'css'),js=mini(exports.js(),'js'),cssFile=`assets/site.${hash(css)}.css`,jsFile=`assets/app.${hash(js)}.js`;
  fs.writeFileSync(path.join(root,cssFile),css);fs.writeFileSync(path.join(root,jsFile),js);
  const three=threeSlot();
  const boot=(mini(read('src/js/00-theme.js'),'js').trim()+'window.__BK_FILES__='+JSON.stringify(map)+';'+(three?'window.__BK_3D__='+JSON.stringify(three)+';':'')).replace(/\n/g,''),sum=crypto.createHash('sha256').update(boot).digest('base64');
  const html=read('src/index.html').replace('<!-- build:csp -->',()=>`<meta http-equiv="Content-Security-Policy" content="${csp(`'self' 'sha256-${sum}'`,"'self'","'self' data:")}">`)
    .replace('<!-- build:theme -->',()=>'<script>'+boot+'</script>')
    .replace('<!-- build:css -->',()=>`<link rel="stylesheet" href="${cssFile}">\n  <link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>\n  <link rel="preload" href="${map.parts}" as="fetch" type="application/json" crossorigin>`)
    .replace('<!-- build:app -->',()=> (three?'<script src="'+three.script+'" defer></script>':'')+`<script src="${jsFile}" defer></script>`).replace(/<!--(?!\[if)[\s\S]*?-->\n?/g,'').replace(/\n{2,}/g,'\n').replace(/^[ \t]+/gm,'');
  fs.writeFileSync(path.join(root,'index.html'),html);
  return {html,css,js,files:map};
};
if(require.main===module){
  const i=process.argv.indexOf('--standalone');
  if(i>0){const s=exports.standalone({minify:true});fs.writeFileSync(process.argv[i+1],s);console.log('Standalone page: '+(Buffer.byteLength(s)/1e6).toFixed(2)+' MB');}
  else{const z=require('node:zlib'),r=exports.build(),kb=s=>(Buffer.byteLength(s)/1024).toFixed(0).padStart(5)+' KB, '+(z.gzipSync(s).length/1024).toFixed(0).padStart(4)+' KB sent';
    console.log('page       '+kb(r.html)+'\nstyles     '+kb(r.css)+'\ncode       '+kb(r.js));for(const [k,f] of Object.entries(r.files))console.log(k.padEnd(11)+kb(fs.readFileSync(path.join(root,f),'utf8')));}
}

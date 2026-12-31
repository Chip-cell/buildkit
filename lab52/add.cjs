const fs=require('fs');
module.exports=(lab,hardware)=>{
 const key='cpu|Core i3-4010U',id='BK01156';
 if(hardware.ids[key]||hardware.registry[id])throw Error('Duplicate CPU');
 hardware.ids[key]=id;hardware.registry[id]=key;
 const src=lab.enrichment.urls.push('https://www.intel.com/content/www/us/en/products/sku/75107/intel-core-i34010u-processor-3m-cache-1-70-ghz/specifications.html')-1;
 lab.enrichment.profiles[key]={original:{},values:{'Physical cores':2,Threads:4,'L3 MB':3},source:{'Physical cores':src,Threads:src,'L3 MB':src},na:[],unverified:[],systems:[]};
 lab.research52={};
 for(const [i,[model,repo,system,rows]] of Object.entries(require('./scores.json'))){
  if(hardware.registry[i]!==model||!/^[-\w]+\/[-.\w]+$/.test(repo))throw Error('Invalid source '+i);
  const seen=new Set();
  for(const [mode,test,n] of rows){
   const token=mode+'|'+test;
   if(!mode||seen.has(token)||!Number.isSafeInteger(n)||n<=0||!(/^(cpu|desk)\|/.test(model)?/^(Geekbench 6|Cinebench R23) (single|multi)$/.test(test):test==='3DMark Time Spy Graphics'))throw Error(i+' '+token);
   seen.add(token)
  }
  const license=fs.readFileSync(__dirname+'/'+repo.split('/')[0]+'.txt','utf8');
  if(!license.includes('MIT License'))throw Error(repo);
  lab.research52[i]={repo,system,rows,license}
 }
}

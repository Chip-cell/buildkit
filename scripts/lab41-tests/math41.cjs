const {chromium}=require('playwright-core'),assert=require('node:assert');
(async()=>{let browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});try{
for(let width of [1300]){
let p=await browser.newPage({viewport:{width,height:900},colorScheme:width===390?'dark':'light'});p.setDefaultTimeout(60000);let errs=[];p.on('pageerror',e=>{errs.push(e.message);console.log(e.stack.slice(0,450))});
await p.goto('file://'+require('path').resolve(process.argv[2] || 'BuildKit-Phase-4.1.html')+'#benchmarks');
await p.waitForSelector('.rbox')
let click=(a,x)=>p.locator('[data-act="'+a+'"]'+(x?'[data-val="'+x+'"]':'')).first().click()
await click('compare')
let values=async s=>p.locator(s).allTextContents()
assert.deepEqual(await values('.rscore'),['20.9 / 100','36.7 / 100'])
assert((await p.locator('#rl7').innerText()).includes('₹6,328'))
await click('mode','actual');assert((await p.locator('.rchart').first().innerText()).includes('+75.3%'))
await p.selectOption('[data-field=Rating]','game');assert((await values('.rscore'))[0].startsWith('—'))
await click('tab','rank');await p.locator('#research details summary').first().click();await p.selectOption('[data-field=brand]','AMD');await p.selectOption('[data-field=India]','yes');await click('sort','price');let prices=await values('#rtable td:nth-child(10)');let vals=prices.map(x=>Number(x.replace(/\D/g,'')));assert(vals.length>2&&vals.every((x,i)=>x>0&&(!i||x>=vals[i-1])));console.log('AMD ascending',vals)
const diff=await p.evaluate(()=>benchRows('desk','render').find(r=>r.ver).name)
let url=p.url().split('#')[0];await p.goto(url+'#research=desk&view=results&mode=actual&id=Ryzen+5+5600&id='+encodeURIComponent(diff));await p.waitForSelector('#rl2');assert((await p.locator('#rl2').innerText()).includes('Different Blender versions'))
await p.goto(url+'#research=dgpu&view=results&mode=actual&id=RTX+5060+8GB&id=RTX+5070+12GB');await p.waitForFunction(()=>research.innerText.includes('854.341'));await p.selectOption('[data-field=fps-res]','1440');assert((await p.locator('#rgame').innerText()).includes('68 FPS'));await p.evaluate(()=>switchTab('build',true));await p.locator('#p4Build summary').click();await p.locator('[data-analyze=desk]').click();await p.waitForSelector('.rscore');assert.deepEqual(errs,[]);console.log('PASS arithmetic, price, filters, missing scores, version separation, raw GPU, 1440p and builder')
}}finally{await browser.close()}})()

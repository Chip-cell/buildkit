const {chromium}=require('playwright-core'),assert=require('node:assert');
(async()=>{let browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});try{
for(let width of [1300,390,320,360,412,430]){
let p=await browser.newPage({hasTouch:width<500,viewport:{width,height:width===1300?900:844},colorScheme:width===390?'dark':'light'});p.setDefaultTimeout(60000);let errs=[];p.on('pageerror',e=>{errs.push(e.message);console.log(e.stack.slice(0,450))});
await p.goto('file://'+require('path').resolve(process.argv[2] || 'BuildKit-Phase-4.1.html')+'#benchmarks');
let act=(a,x='')=>p.locator('[data-act="'+a+'"]'+(x?'[data-val="'+x+'"]':'')),click=async(a,x)=>act(a,x).first().click(),wait=ms=>p.waitForTimeout(ms),shot=async n=>{await wait(300);if([1300,390].includes(width))await p.screenshot({path:'Lab-'+width+'-'+n+'.png'})},check=async n=>{let w=await p.evaluate(()=>document.documentElement.scrollWidth);if(w>width)console.log('overflow',width,w,n);assert(w<=width)};
await act('compare').waitFor();await shot('Compare');await check('compare');
if(width===1300){require('fs').writeFileSync('counts41.json',JSON.stringify(await p.evaluate(()=>Lab41.audit())));console.log(await p.evaluate(()=>CAT.cpu.filter(c=>c.priceBasis==='VERIFIED').map(c=>gamePartName('cpu',c))))}
await click('compare');await check('results');await shot('Overview');
console.log(width,await p.locator('.rscore').allTextContents(),await p.locator('#rl7 .rn').allTextContents().then(a=>a.slice(1,4)))
let u=p.url();await click('mode','actual');await shot('Results');await check('actual');
await click('mode','relative');assert((await p.locator('.rbar').first().textContent()).includes('100 %'));await p.check('#rdiff');assert(!await p.locator('.same:visible').count());
await act('check','1').first().click();console.log((await p.locator('#rplan').innerText()).slice(0,165));await check('plan');
await click('tab','rank');await check('rank');await p.locator('#rquery').fill('Ryzen 5');await click('sort','price');await act('tray').first().click();await act('tray').nth(1).click();await click('traygo');await check('tray');
await p.goto(u);await p.reload();await p.waitForSelector('.rscore');assert((await p.locator('.rmodel').first().innerText()).includes('5600'));
await click('tab','compare');await click('swap');await click('add');await p.locator('[data-pick="2"]').fill('9800x3d');await act('pick').first().click();await click('add');await p.locator('[data-pick="3"]').fill('7800x3d');await act('pick').first().click();await click('compare');assert.equal(await p.locator('.rscore').count(),4);await check('4');
for(let k of ['cpu','gpu','igpu','dgpu']){
await click('tab','compare');await click('kind',k);await click('compare');await check(k);if(width===1300)console.log(k,await p.locator('.rnames').innerText(),(await p.locator('#rgame').innerText()).slice(-240));
if(k==='dgpu'){await click('mode','rating');await shot('Graphics');await click('tab','db');await p.locator('#rquery').fill('5060');await p.locator('#rtable a').first().click();await p.waitForSelector('.rscore');await check('profile')}
}
await click('tab','games');await p.waitForSelector('#gmOut');await check('games');
if([390,1300,320].includes(width)){
await p.evaluate(()=>switchTab('build',true));await p.locator('[data-open3d]:visible').first().click();await p.locator('[data-pc-mode=airflow]').click();await p.locator('#pcZoomMode').click();await wait(500);await check('3d');await p.locator('[data-pc-zoom]').first().click();await shot('Zoom');await p.locator('#pcViews button').last().click();await p.locator('#pcZoomMode').click();await p.locator('#pcClose').click()
}
assert.deepEqual(errs,[]);await p.close();console.log('PASS',width)
}}finally{await browser.close()}})()

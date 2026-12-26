const THERMAL_SOURCES={"6":"https://www.corsair.com/us/en/explorer/diy-builder/cases/3000d-rgb-airflow-mid-tower-case/","7":"https://www.msi.com/PC-Case/PRO-FORGE-M051A/Specification","10":"https://www.arctic.de/en/P12-Slim-PWM-PST","11":"https://www.deepcool.com/products/Cooling/fans/2021/11405.shtml","12":"https://www.arctic.de/en/P14-PWM-PST/","13":"https://www.arctic.de/en/F9-PWM-PST/ACFAN00214A","14":"https://www.deepcool.com/products/Cases/CH370-Micro-ATX-Case/2022/15949.shtml","15":"https://www.deepcool.com/products/Cases/CH560-New-Generation-of-Airflow-Case/2023/17101.shtml","16":"https://lian-li.com/product/lancool-216/","17":"https://lian-li.com/product/o11d-evo-rgb/","20":"https://www.deepcool.com/products/Cases/CH360-New-Generation-of-Airflow-M-ATX-Case/2023/17713.shtml","21":"https://www.asus.com/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/","22":"https://lian-li.com/product/a3-matx/","23":"https://lian-li.com/product/lancool-207/","24":"https://www.fractal-design.com/products/cases/pop-series/pop-air/pop-air-black-solid/","25":"https://www.fractal-design.com/products/cases/north-series/north/north-charcoal-black/","26":"https://www.fractal-design.com/products/cases/torrent-series/torrent/torrent-black-solid/","27":"https://sfcc-dev.coolermaster.com/en-global/products/cmp-520.html","28":"https://www.coolermaster.com/en-us/products/masterbox-nr400-with-odd.html","29":"https://www.montechpc.com/air-100-ARGB","30":"https://antesports.com/collections/gaming-cabinet/products/ant-esports-chassis-100-air-mini","31":"https://www.arctic.de/media/f9/28/58/1654783278/Spec_Sheet_F8_PWM_PST_EN.pdf#page=1","42":"https://www.pcstudio.in/product/arctic-10-port-pwm-cabinet-fan-hub-with-sata-power/","47":"https://www.arctic.de/en/P14-Pro/ACFAN00313A"};
// Conservative mount subsets. Counts after the slash refer to 140 mm, never additive.
const CASE_MAP={
 matx_mesh:[0,{},{}],atx_mesh3:[0,{},{}],
 msi_m051a:[7,{front:'3/2',top:'2',rear:'1'},{front:'3x120',rear:'1x120'}],
 corsair_3000d_rgb:[6,{front:'3/2',rear:'1',top:'2/2',shroud:'2'},{front:'3x120'}],
 corsair_3000d:[6,{front:'3/2',rear:'1',top:'2/2',shroud:'2'},{front:'1x120',rear:'1x120'}],
 deepcool_ch370:[14,{front:'3/2',top:'2/2',shroud:'2',rear:'1'},{rear:'1x120'}],
 deepcool_ch360:[20,{front:'3/2',top:'2/2',shroud:'2',rear:'1'},{front:'2x140',rear:'1x120'}],
 deepcool_ch560:[15,{front:'3/3',top:'3/2',rear:'1',shroud:'2'},{front:'3x140',rear:'1x120'}],
 lancool216:[16,{front:'3/2',top:'3/2',rear:'1/1',shroud:'2/2'},{front:'2x160',rear:'1x140'}],
 lancool207:[23,{front:'0/2',rear:'1',shroud:'2',top:'3/2'},{front:'2x140',shroud:'2x120'}],
 asus_ap201:[21,{top:'3/2',rear:'1'},{rear:'1x120'}],
 lianli_a3:[22,{top:'3',rear:'1',side:'3/2',bottom:'3'},{}],
 lianli_o11devo:[17,{top:'3/2',side:'3/2',bottom:'3/2',rear:'1'},{}],
 fractal_popair:[24,{front:'2/2',top:'2/2',rear:'1'},{front:'2x120',rear:'1x120'}],
 fractal_north:[25,{front:'3/2',top:'2/2',rear:'1'},{front:'2x140'}],
 fractal_torrent:[26,{front:'3/3',bottom:'3/3',rear:'1/1'},{front:'2x180',bottom:'3x140'}],
 cm_cmp520:[27,{front:'3/2',top:'2/2',rear:'1'},{front:'3x120'}],
 coolermaster_nr400:[28,{front:'2/2',top:'1/1',rear:'1'},{front:'1x120',rear:'1x120'}],
 montech_air100:[29,{front:'3/2',top:'2/2',rear:'1'},{front:'3x120',rear:'1x120'}],
 antesports_ice100:[30,{front:'2',rear:'1',top:'2',bottom:'2'},{front:'2x120'}]
};
const TH_SIDES=['front','side','bottom','rear','top','shroud','gpufan'];
const fanSpecs={
 carbon:[120,null,'Molex',null,40,'fluid dynamic',0],
 rf:[120,25,'PWM',.17,56.5,'hydro',11],
 antec:[120,null,'Verify pinout',null,null,'unknown',0],
 slim:[120,15,'PWM PST',.12,34.51,'fluid dynamic',10],
 p14:[140,27,'PWM',.35,110,'fluid dynamic',47],
 f9:[92,25,'PWM PST',.15,null,'fluid dynamic',13],
 f8:[80,25,'PWM PST',null,null,'unknown',31]
};
const FAN_HUB={price:1199,name:'Arctic 10-port PWM hub',url:THERMAL_SOURCES[42]};
const RF_PACK={price:1350,url:'https://www.pcstudio.in/product/deepcool-rf120-fs-3-in-1-case-fan/'};
function caseSpec(c){
 const [source,mounts,stock]=CASE_MAP[c.id.replace(/^case_/,'')]||[0,{},{}];
 return {url:THERMAL_SOURCES[source],stock,mounts:Object.fromEntries(Object.entries(mounts).map(([s,v])=>{
   const [a,b]=v.split('/').map(Number);
   const sizes={120:a,140:b||0};
   if(stock[s]){const [n,z]=stock[s].split('x');sizes[z]=Math.max(sizes[z]||0,+n)}
   return [s,{sizes,depth:null,direction:['rear','top'].includes(s)?-1:1,radiators:radiatorLocations(c)[s]||[],stock:stock[s]||'0'}];
 }))};
}

function radiatorLocations(c){
 const overrides={
  case_deepcool_ch360:{top:[120,140,240],front:[120,140,240,280,360]},
  case_deepcool_ch370:{top:[120,140,240],front:[120,140,240,280,360]},
  case_asus_ap201:{top:[120,140,240,280,360],rear:[120]},
  case_lianli_a3:{top:[240,360],side:[240,280,360],bottom:[240]},
  case_lancool207:{top:[240,280,360]},
  case_lianli_o11devo:{top:[240,360,420],side:[240,280,360],bottom:[240,280,360]},
  case_fractal_torrent:{front:c.radiatorFront||[]},
 };
 return overrides[c.id]||{front:c.radiatorFront||[],top:c.radiatorTop||[]};
}

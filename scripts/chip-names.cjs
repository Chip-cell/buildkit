// One key per chip model, used for both Blender device names and BuildKit catalogue names.
// Returns null when a name does not say exactly which chip it is. Nothing is guessed.
const clean=s=>String(s||'').replace(/\((?:R|TM|C)\)|®|™/gi,' ').replace(/\s+/g,' ').trim();
const up=s=>s.toUpperCase();
function cpuKey(name){const s=clean(name);let m;
  if(/^\d+X |xeon|epyc|threadripper|virtual|genuine/i.test(s))return null; // servers, workstations and two-processor machines
  const pro=/\bPRO\b/.test(s)?'PRO ':'';
  if(/apple/i.test(s)){if(m=s.match(/\bM([1-9])(?:\s+(Pro|Max|Ultra))?\b/))return 'Apple M'+m[1]+(m[2]?' '+m[2]:'');return (m=s.match(/\bA(1[0-9])( Pro)?\b/))?'Apple A'+m[1]+(m[2]||''):null;}
  if(/snapdragon/i.test(s)){
    if(m=s.match(/\bX(1|2)([EP]?)-?(\d{2})-?(\d{3})\b/i))return 'Snapdragon X'+(m[1]==='2'?'2':'')+({E:' Elite',P:' Plus','':''})[up(m[2])]+' X'+m[1]+up(m[2])+'-'+m[3]+'-'+m[4];
    return /snapdragon X$/i.test(s)?'Snapdragon X X1-26-100':null;} // the only plain "Snapdragon X"
  if(m=s.match(/Core Ultra (X?[3579])\b.*?\b(\d{3}[A-Z]{0,2})\b(?:.*?\b(Plus)\b)?/i))return 'Core Ultra '+up(m[1])+' '+up(m[2])+(m[3]?' Plus':'');
  if(m=s.match(/Core i([3579]).*?\b(\d{4,5}(?:[A-Z]{1,3}\d?)?)\b(?! ?(?:th|nd|rd))/i))return 'Core i'+m[1]+'-'+up(m[2]);
  if(m=s.match(/Core ([3579]) \d+th Gen (\d{4,5}[A-Z]{1,2})\b/i))return 'Core i'+m[1]+'-'+up(m[2]); // store name for a Core i chip
  if(m=s.match(/Core ([3579]) .*?\b(N?\d{3}[A-Z]{0,2})\b/i))return 'Core '+m[1]+' '+up(m[2]);
  if(m=s.match(/(?:Celeron|Pentium|Processor|Intel)\b.*?\b(N\d{2,4}|J\d{4})\b/i))return (/celeron/i.test(s)?'Celeron ':/pentium/i.test(s)?'Pentium ':'Intel ')+up(m[1]);
  if(m=s.match(/Ryzen AI Max\+? (?:PRO )?(\d{3})\b/i))return 'Ryzen AI Max'+(/Max\+/i.test(s)?'+':'')+' '+pro+m[1];
  if(m=s.match(/Ryzen AI ([3579]) (?:HX )?(?:PRO )?(\d{3}[A-Z]{0,2})\b/i))return 'Ryzen AI '+m[1]+' '+(/\bHX\b/i.test(s)?'HX ':'')+pro+up(m[2]);
  if(m=s.match(/Ryzen ([3579]) (?:PRO )?(?:H )?(\d{2,4}(?:[A-Z]{1,3})?(?:3D2?)?(?:XT)?)\b/i))return 'Ryzen '+m[1]+' '+pro+up(m[2]);
  if(m=s.match(/Athlon (?:Gold |Silver )?(?:PRO )?(\d{3,4}[A-Z]{1,2})\b/i))return 'Athlon '+up(m[1]);
  if(m=s.match(/Athlon Silver (10|20)\b/i))return 'Athlon Silver '+m[1];
  return null;}
// "laptop", "desktop" or "both". Uses the makers' own naming: a letter such as H or U marks a laptop chip.
function cpuPlace(name){const key=name.replace('PRO ','');let m;
  if(/^Apple M\d Ultra/.test(key))return 'desktop';if(/^Apple (A|M\d( Pro| Max)?$)/.test(key))return 'laptop';
  if(/^Snapdragon/.test(key))return 'laptop';
  if(m=key.match(/^Core Ultra X?\d (\d)\d\d([A-Z]*)/))return /^(H|HX|U|V)$/.test(m[2])||m[1]==='3'||(m[1]==='1')?'laptop':'desktop';
  if(m=key.match(/^Core i\d-(\d{4,5})([A-Z]*)(\d?)$/)){const suf=m[2];if(suf==='G'||m[3])return 'laptop';return /^(U|H|HK|HQ|HX|P|Y|M|MQ|MX|QM|XM|HF)$/.test(suf)?'laptop':/^(|K|KF|F|KS|T|S|X|XE|R|C|TE|E)$/.test(suf)?'desktop':null;}
  if(m=key.match(/^Core \d (N?)(\d{3})([A-Z]*)$/))return m[1]||/^(U|H|HL)$/.test(m[3])||/^3/.test(m[2])&&!m[3]?'laptop':null; // Core 5 320 and the other 300 numbers are laptop chips
  if(/^(Celeron|Pentium) N/.test(key))return 'laptop';if(/^Intel N/.test(key))return 'laptop';
  if(/^Ryzen AI Max/.test(key))return 'laptop';if(m=key.match(/^Ryzen AI \d (?:HX )?\d{3}([A-Z]*)$/))return /G/.test(m[1])?'desktop':'laptop';
  if(m=key.match(/^Ryzen \d (\d{2,3})([A-Z]*)$/))return 'laptop'; // Ryzen 5 40, Ryzen 7 170, Ryzen 7 260
  if(m=key.match(/^Ryzen \d \d{4}([A-Z]*)(3D2?)?$/)){const suf=m[1];return /^(U|H|HS|HX|C)$/.test(suf)?'laptop':/^(|X|XT|G|GE|GT|F|E|AF)$/.test(suf)?'desktop':null;}
  if(/^Athlon Silver \d\d$/.test(key))return 'laptop';if(m=key.match(/^Athlon \d+([A-Z]+)$/))return /U|C/.test(m[1])?'laptop':'desktop';
  return null;}
// Laptop graphics only. A name that a desktop card shares is skipped, because it could be either.
function gpuKey(name,vram){const s=clean(name);let m;
  if(/ (?:Ada|PRO|A\d{3,4})\b|Quadro|RTX A|Ti A\b|\d{4} ?A\b/.test(s))return null;
  if(m=s.match(/\bRTX (\d{4})( Ti| SUPER)?\b/i)){const n=m[1],ti=/ti/i.test(m[2]||'')?' Ti':'';
    if(/super/i.test(m[2]||'')&&!/max-q|laptop/i.test(s))return null;
    if(n==='2050')return 'RTX 2050';if(n==='3050'&&!ti){const gb=/6GB/i.test(s)?6:/Laptop GPU/i.test(s)?(vram===undefined?4:vram):null;return gb===4||gb===6?'RTX 3050 '+gb+'GB':null;}
    if(/Max-Q/i.test(s))return 'RTX '+n+ti+(/super/i.test(m[2]||'')?' SUPER':'')+' Max-Q';
    return /Laptop GPU/i.test(s)?'RTX '+n+ti:null;}
  if((m=s.match(/GTX (\d{4})( Ti)?.*Max-Q/i)))return 'GTX '+m[1]+(m[2]||'')+' Max-Q';
  if(m=s.match(/^(?:NVIDIA )?(?:GeForce )?(MX\d{3})$/i))return 'GeForce '+up(m[1]);
  if(m=s.match(/Radeon RX (\d{4}(?:M|S))( XT)?\b/i))return 'Radeon RX '+up(m[1])+(m[2]||'');
  if(m=s.match(/^(?:AMD )?Radeon (\d{3,4}[MS])\b/i))return 'Radeon '+up(m[1]);
  if(m=s.match(/Arc (1[34]0[TV]|B3[79]0)\b/i))return 'Intel Arc '+up(m[1]);
  if(m=s.match(/Arc (A\d{3}M)\b/i))return 'Intel Arc '+up(m[1]);
  if(m=s.match(/^Apple (M\d(?: Pro| Max)?|A1\d Pro) \(GPU - (\d+) cores?\)$/i))return 'Apple '+m[1]+' ('+m[2]+'-core graphics)';
  return null;}
// Desktop graphics cards only. Kept to families whose laptop chips always say so in their name (RTX 30 and newer, Radeon RX 5000 and
// newer, Arc A and B). Older GeForce names such as "RTX 2060" can be either, and "RTX 3050" covers a 6GB and an 8GB card, so both are skipped.
function cardKey(name){const s=clean(name);let m;
  if(/laptop|max-q|mobile|\bPRO\b|quadro|zluda|\bada\b|RTX A|OEM|5090 D|4090 D/i.test(s))return null;
  if(m=s.match(/^(?:NVIDIA )?(?:GeForce )?RTX ([345]0[5-9]0)( Ti SUPER| SUPER| Ti)?(?: \d+GB)?$/i)){if(m[1]==='3050')return null;return 'RTX '+m[1]+({' ti super':' Ti SUPER',' super':' SUPER',' ti':' Ti'}[(m[2]||'').toLowerCase()]||'');}
  if(m=s.match(/^(?:AMD )?Radeon RX (\d{4})( XTX| XT| GRE)?(?: \d+GB)?$/i))return Number(m[1])>=5000?'Radeon RX '+m[1]+up(m[2]||''):null;
  if(m=s.match(/^(?:Intel )?Arc ([AB]\d{3})(?: Graphics)?(?: \d+GB)?$/i))return 'Intel Arc '+up(m[1]);
  return null;}
// Graphics built into a processor. Everything else in a laptop is a separate graphics chip.
const integrated=key=>/^Apple |^Radeon \d{3,4}M$|^Intel Arc (1[34]0|B3[79]0)/.test(key);
module.exports={clean,cpuKey,cpuPlace,gpuKey,cardKey,integrated};

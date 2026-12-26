/* ---------- price primitives (trusted prices only — STAGE 0) ---------- */
function componentPrice(item){ return item && Number.isFinite(item.price) ? item.price : null; }
/* A boxed cooler that ships inside the CPU's retail package costs the buyer nothing extra.
   Charging for it would inflate every value build and unfairly penalise CPUs that include
   one. The selection is passed in so this can see which CPU was actually chosen. */
/* A boxed cooler is not a product you shop for — it exists only because it came in a CPU
   box. So it may only be selected for a CPU that actually includes one; pairing it with a
   cooler-less CPU would both fail compatibility and charge for hardware never shipped. */
function coolerIsSelectable(cool, cpu){
  if (!cool) return false;
  if (cool.includedWithBoxedCpu === true) return !!cpu && cpu.box === true;
  return true;
}
function coolerIsIncludedWithCpu(cool, cpu){
  /* Data-driven, not name-guessing: the catalogue marks which coolers ship inside a CPU
     box, and the CPU record says whether it includes one. Both must be true. */
  if (!cool || !cpu) return false;
  if (cpu.box !== true) return false;
  return cool.includedWithBoxedCpu === true;
}
function gpuIsAllowedWithCpu(gpu, cpu){
  if (!gpu || !cpu) return false;
  if (gpu.includedWithCpu !== true) return true;
  return Array.isArray(gpu.requiredCpuIds) && gpu.requiredCpuIds.indexOf(cpu.id) >= 0;
}
function gpuIsIncludedWithCpu(gpu, cpu){
  return !!gpu && gpu.includedWithCpu === true && gpuIsAllowedWithCpu(gpu, cpu);
}
function priceOfSlot(k, idx, ownedMap, CAT, s){
  if (ownedMap && ownedMap[k]) return 0;
  var item = CAT[k] && CAT[k][idx];
  if (k === "cool" && s && CAT.cpu && coolerIsIncludedWithCpu(item, CAT.cpu[s.cpu])) return 0;
  if (k === "gpu" && s && CAT.cpu && gpuIsIncludedWithCpu(item, CAT.cpu[s.cpu])) return 0;
  /* §29 -- an ESTIMATE (or otherwise non-VERIFIED) price is shown informationally elsewhere
     (the ESTIMATE / PRICE NOT VERIFIED badge in priceConfidence() on this same row), but a
     manual selection can put ANY catalogue item into a slot regardless of price
     verification -- the automatic optimizer's own candidate pools are already restricted to
     VERIFIED-or-free items via autoBuildPriceIsVerified()/priced(), but a manually-picked
     ESTIMATE part bypasses that filter entirely. This is the ONE place every build total,
     budget-used percentage, automatic recommendation and the optimizer's own internal
     spent()/overshoot math all draw a slot's price from, so gating it here (rather than in
     componentPrice(), which stays a plain, unfiltered display helper used elsewhere for
     purely informational figures) is what actually keeps an estimate out of every one of
     those numeric paths at once, including the optimizer's own internal budget checks when
     a manually-selected estimate part is threaded through as a fixed slot. */
  if (item && item.priceBasis && item.priceBasis !== "VERIFIED") return null;
  return componentPrice(item);
}
var SLOT_KEYS = ["cpu","mobo","gpu","ram","ssd","cool","kase","psu"];
/* §32 — THE authoritative build cost. Every surface (builder, homepage, compare, health,
   upgrade path, saved builds) must call this rather than re-summing slots, because the
   pricing rules — owned parts at ₹0, coolers included with the CPU at ₹0 — live here. */
function buildCost(s, ownedMap, CAT, extras){ return buildTotalWithOwned(s, ownedMap, CAT, extras); }
function buildTotalWithOwned(s, ownedMap, CAT, extras){
  /* A null build (no compatible configuration exists for the current manual picks) has no
     cost. Returning 0 here keeps the UI rendering; the caller reports the real problem. */
  if (!s) return extras || 0;
  return SLOT_KEYS.reduce(function(total, k){
    var p = priceOfSlot(k, s[k], ownedMap, CAT, s);
    return total + (p === null ? Infinity : p);
  }, extras || 0);
}
function autoBuildPriceIsVerified(item){
  /* Boxed coolers are a zero-cost CPU inclusion. Every purchasable part must otherwise
     be an exact model backed by a current, in-stock product-page offer. Estimates and
     generic board classes remain searchable, but they cannot set an automatic budget. */
  return !!item && (item.includedWithBoxedCpu===true || item.includedWithCpu===true ||
    (item.exact!==false && item.priceBasis==="VERIFIED" && Number.isFinite(item.price)));
}
var BK_ESTIMATE_POOL=false;   /* see resolveManualSelectionChange(); never set for auto builds */
/* Admissible only while completing a MANUAL build that cannot be completed otherwise:
   still an exact model with a real number attached, just one nobody has re-read on a
   product page today. UNVERIFIED (a figure we no longer trust) stays out either way. */
function manualPoolEligible(it){
  return !!it && it.exact!==false && it.priceBasis==="ESTIMATE" &&
         Number.isFinite(it.price) && it.price>0;
}
function priced(list, ownedKey, ownedMap){
  /* An owned part is usable regardless of price; everything else needs a checkout-ready figure. */
  return (list || []).map(function(it, i){ return {it: it, i: i}; })
    .filter(function(x){ return (ownedMap && ownedMap[ownedKey]) || autoBuildPriceIsVerified(x.it) ||
                                (BK_ESTIMATE_POOL && manualPoolEligible(x.it)); });
}

/* =====================================================================
   BUILDKIT DESKTOP ENGINE v6 — one complete search with a written-down score.

   v5 picked a processor and card first, then fixed the rest in twelve repair passes. A pass
   could spend money another pass needed, so a bigger budget sometimes bought a worse PC.
   v6 looks at every compatible combination of confirmed-price parts and keeps the best one for
   the chosen goal. A bigger budget can therefore never score lower.

   What the score knows
   - Gaming: `pi`, a gaming index where RTX 5060 = 100. data/performance-index-*.json records, for
     each part, whether published game tests back it or it is BuildKit's own estimate.
   - Work: the processor's measured multi-core result from Blender Open Data.
   - Nothing here is a frame rate, and no frame rate is shown to visitors.
   ===================================================================== */
/* How far each part can go before the other holds it back. The processor's ceiling is written on the card's scale.
   A higher resolution slows the card, not the processor, so the processor's ceiling rises. */
var WORKLOADS = {
  esports_1080: { cap:0.50, vram:6,  label:"esports at 1080p" },
  esports_1440: { cap:0.72, vram:8,  label:"esports at 1440p" },
  esports_2160: { cap:1.25, vram:8,  label:"esports at 4K" },
  aaa_1080:     { cap:1.07, vram:8,  label:"AAA gaming at 1080p" },
  aaa_1440:     { cap:1.60, vram:10, label:"AAA gaming at 1440p" },
  aaa_2160:     { cap:2.70, vram:12, label:"AAA gaming at 4K" },
  creator_1080: { cap:1.07, vram:8,  label:"gaming and editing at 1080p", work:0.5 },
  creator_1440: { cap:1.60, vram:12, label:"gaming and editing at 1440p", work:0.5 },
  creator_2160: { cap:2.70, vram:12, label:"gaming and editing at 4K", work:0.5 }
};
function workloadFor(uc, res){
  return WORKLOADS[(uc === "esports" ? "esports" : uc === "creator" ? "creator" : "aaa") + "_" + (res >= 2160 ? "2160" : res >= 1440 ? "1440" : "1080")];
}
var GOALS = {
  balanced:    { key:"balanced",    name:"Balanced build",      short:"Balanced",    line:"Good parts everywhere, no weak spot." },
  performance: { key:"performance", name:"Maximum performance", short:"Performance", line:"The most speed this budget can buy." },
  upgradeable: { key:"upgradeable", name:"Upgradeable build",   short:"Upgradeable", line:"A platform that takes newer parts later." }
};
var GOAL_ORDER = ["performance", "balanced", "upgradeable"];
/* How long new processors are expected for a socket. Sources: AMD, Computex 2026 (AM5 through 2029); Intel's next desktop
   chips use LGA1954; AM4 and LGA1700 take no new generation. */
var SOCKET_FUTURE = { AM5:1, LGA1851:0, AM4:0, LGA1700:0 };

/* The slower of the two sets the pace, with a soft hand-over near the crossing point. */
function gamingIndex(cpu, gpu, ram, w){
  if (!cpu || !gpu) return 0;
  /* One stick of memory halves the bandwidth. Published tests put the loss near 10% when the processor is the limit. */
  var cap = (cpu.pi || 0) * w.cap * (ramSticksCount(ram) === 1 ? 0.89 : 1) * (ram && ram.gb < 16 ? 0.85 : 1);
  var short = Math.max(0, w.vram - (gpu.vram || 0)), card = (gpu.pi || 0) * (1 - Math.min(0.4, short * 0.04));
  if (!cap || !card) return 0;
  return Math.pow(Math.pow(cap, -4) + Math.pow(card, -4), -0.25);
}
/* Measured multi-core result. A chip without one borrows a cautious figure from its core count and is marked. */
function workMeasured(cpu){
  var open = typeof benchData === "function" ? benchData() : null, r = open && open.parts && open.cpu[open.parts[cpu.id]];
  /* Only scores on the main Blender version with five or more runs are safe to pick parts by. */
  return r && r[4] === 0 && r[1] >= 5 ? r[0] : null;
}
function workIndex(cpu, ram){
  var m = workMeasured(cpu), base = m === null ? (cpu.cores || 4) * 20 : m;
  return base * (ram && ram.gb >= 32 ? 1.06 : 1);
}
function speedOf(cpu, gpu, ram, w){
  var g = gamingIndex(cpu, gpu, ram, w);
  return w.work ? Math.pow(g, 1 - w.work) * Math.pow(workIndex(cpu, ram) * 0.4, w.work) : g;
}
var RAM_TARGET = { esports:16, aaa:32, creator:32 };
/* Points for the parts that do not add frames. Speed is worth 100 points per natural log unit, so 1 point is about 1% more speed. */
function platformPoints(goal, cpu, board, ram, uc){
  var p = 0, sticks = ramSticksCount(ram), known = vrmKnown(board), margin = vrmRank(board) - neededVrmRank(cpu);
  if (goal === "performance") return (ram.gb >= 32 ? 1.5 : 0) + (sticks === 1 ? -1 : 0);
  p += ram.gb >= 32 ? (uc === "creator" ? 9 : 5) : 0;
  p += ram.gb >= 64 && uc === "creator" ? 3 : 0;
  p += sticks === 1 ? -4 : 0;
  p += known && margin >= 1 ? 1.5 : 0;
  p += Math.min(board.m2 || 1, 3) * 0.8 + (board.wifi ? 1.2 : 0);
  if (goal === "upgradeable") {
    p += SOCKET_FUTURE[cpu.socket] ? 40 : 0;
    p += (board.dimmSlots >= 4 ? 2 : 0) + (sticks === 1 && board.dimmSlots >= 2 ? 3 : 0) + (known ? Math.max(0, margin) * 1.5 : 0);
  }
  return p;
}
function drivePoints(goal, ssd){
  var tb = ssd.tb || 0, p = ssd.interface === "SATA" ? -1 : 0;
  if (goal === "performance") return p + (tb >= 1 ? 3 : 0);
  return p + (tb >= 1 ? (goal === "balanced" ? 26 : 9) : 0) + (tb >= 2 ? 3 : 0) + (tb >= 4 ? 1.5 : 0);
}
function psuPoints(goal, psu, need){
  if (goal === "performance") return 0;
  var q = psuQualityRank(psu), p = (q >= 3 ? 2.5 : q >= 2 ? 1.5 : 0) + (psu.w >= need * 1.2 ? 1 : 0);
  return goal === "upgradeable" ? p + (psu.w >= need + 150 ? 5 : psu.w >= need + 90 ? 2.5 : 0) + (psu.native12v2x6 ? 1.5 : 0) : p;
}
function casePoints(goal, kase){
  if (goal === "performance") return 0;
  return (kase.frontMesh ? 0.8 : 0) + Math.min(kase.includedFans || kase.fans || 0, 3) * 0.3 + (goal === "upgradeable" && (kase.gpuClearanceMm || kase.clr || 0) >= 330 ? 1 : 0);
}
/* Money has to earn its place: spending another 1% of the budget must add this many points. */
/* The size as sold: a 512GB drive is 512GB, not half a terabyte. */
function driveSize(d){ var m = String(d.n || "").match(/(\d+)\s?GB/); return d.tb < 1 && m ? m[1] + "GB" : d.tb + "TB"; }
var THRIFT = { performance:0.10, balanced:0.12, upgradeable:0.12 };

/* The parts the search may use for one slot. A chosen or owned part is the only candidate for its slot. */
function slotPool(k, CAT, fixed, ownedMap){
  if (fixed[k] !== undefined) {
    var f = CAT[k][fixed[k]];
    if (!f) return [];
    return [{ it:f, i:fixed[k], cost:(ownedMap && ownedMap[k]) || f.includedWithBoxedCpu || f.includedWithCpu ? 0 : (componentPrice(f) || 0) }];
  }
  return priced(CAT[k], k, null).map(function(x){ return { it:x.it, i:x.i, cost:x.it.includedWithBoxedCpu || x.it.includedWithCpu ? 0 : x.it.price }; });
}
/* Cheapest first, keeping an option only if it scores higher than every cheaper one. */
function bestByCost(list){
  list.sort(function(a,b){ return a.cost - b.cost || b.pts - a.pts || (a.id < b.id ? -1 : 1); });
  var best = -1e9;
  return list.filter(function(x){ if (x.pts <= best + 1e-9) return false; best = x.pts; return true; });
}
/* Every workable set of drive, cooler, case and supply for one kind of build. It does not depend on the budget, so moving the
   budget slider reuses it. */
var SUPPORT_CACHE = {}, SUPPORT_SIG = "";
function supportSets(goal, ctx, P){
  var body = [];
  P.cool.forEach(function(c){
    if (!coolerIsSelectable(c.it, ctx.cpu) || !coolerSupportsCpu(c.it, ctx.cpu)) return;
    var coolCost = coolerIsIncludedWithCpu(c.it, ctx.cpu) ? 0 : c.cost, extra = goal !== "performance" && coolerTier(c.it) > requiredCoolingTier(ctx.cpu) ? 1.2 : 0;
    P.kase.forEach(function(k){
      if (!caseFits(k.it, ctx.board, ctx.gpu, c.it)) return;
      if (boardHasFrontUsbcHeader(ctx.board) === false && k.it.frontUsbc === true && P.kase.length > 1) return;
      P.psu.forEach(function(p){
        if ((p.it.w || 0) < ctx.need || psuFits(p.it, k.it) === false || psuConnectorState(p.it, ctx.gpu) === false) return;
        body.push({ cost:coolCost + k.cost + p.cost, pts:casePoints(goal, k.it) + psuPoints(goal, p.it, ctx.need) + extra, cool:c.i, kase:k.i, psu:p.i, id:c.it.id + k.it.id + p.it.id });
      });
    });
  });
  var out = [];
  bestByCost(body).forEach(function(b){ P.drives.forEach(function(d){ out.push({ cost:b.cost + d.cost, pts:b.pts + d.pts, ssd:d.i, cool:b.cool, kase:b.kase, psu:b.psu, id:b.id + d.id }); }); });
  return bestByCost(out);
}
/* fixedIn: slots the visitor chose. ownedMapIn: slots they already have (cost 0). opts.goal: performance, balanced or upgradeable.
   Returns part indexes plus __noFit, __minimumViable and __why, or null when the chosen parts cannot work together. */
function optimizeDesktop(budget, uc, res, fixedIn, ownedMapIn, lockedIn, CAT, extras, wifiReq, opts){
  opts = opts || {};
  var ownedMap = ownedMapIn || {}, goal = GOALS[opts.goal] ? opts.goal : "balanced", tower = budget - (extras || 0), w = workloadFor(uc, res);
  if (!(tower > 0)) return null;
  var P = {}, fixed = fixedIn || {};
  SLOT_KEYS.forEach(function(k){ P[k] = slotPool(k, CAT, fixed, ownedMap); });
  if (SLOT_KEYS.some(function(k){ return !P[k].length; })) return null;
  P.drives = bestByCost(P.ssd.map(function(d){ return { i:d.i, id:d.it.id, cost:d.cost, pts:drivePoints(goal, d.it) }; }));
  var sig = ["cool","kase","psu","ssd"].map(function(k){ return P[k].map(function(x){ return x.i + ":" + x.cost; }).join(","); }).join("|");
  if (sig !== SUPPORT_SIG) { SUPPORT_SIG = sig; SUPPORT_CACHE = {}; }
  var supportCache = SUPPORT_CACHE, best = null, cheapest = null, tested = 0, runners = {}, thrift = THRIFT[goal];
  P.cpu.forEach(function(c){
    var boards = P.mobo.filter(function(m){ return boardSupportsCpu(m.it, c.it) && !vrmTooWeak(m.it, c.it) && (!wifiReq || m.it.wifi); });
    boards.forEach(function(m){
      P.ram.forEach(function(r){
        if (r.it.ddr !== m.it.ddr || (fixed.ram === undefined && (r.it.gb || 0) < 16) || (Number.isFinite(m.it.maxRamGB) && r.it.gb > m.it.maxRamGB)) return;
        if (Number.isFinite(m.it.dimmSlots) && (ramSticksCount(r.it) || 1) > m.it.dimmSlots) return;
        var base = c.cost + m.cost + r.cost, pp = platformPoints(goal, c.it, m.it, r.it, uc);
        P.gpu.forEach(function(g){
          if (!gpuIsAllowedWithCpu(g.it, c.it)) return;
          var need = neededPSU({ cpu:c.i, gpu:g.i }, CAT), key = [goal, c.it.socket, c.it.box ? 1 : 0, requiredCoolingTier(c.it), m.it.ff, boardHasFrontUsbcHeader(m.it), g.it.id, need].join("|");
          var sets = supportCache[key] || (supportCache[key] = supportSets(goal, { cpu:c.it, board:m.it, gpu:g.it, need:need }, P));
          if (!sets.length) return;
          var core = base + g.cost, speed = speedOf(c.it, g.it, r.it, w), pts = (speed > 0 ? 100 * Math.log(speed) : 0) + pp - (halfLanes(g.it, m.it) ? (g.it.vram <= 8 ? 4 : 2) : 0);
          if (!cheapest || core + sets[0].cost < cheapest.cost - 1e-9) cheapest = { cost:core + sets[0].cost, c:c, m:m, r:r, g:g, s:sets[0], speed:speed };
          for (var i = 0; i < sets.length; i++) {
            var cost = core + sets[i].cost;
            if (cost > tower) break;
            tested++;
            var score = pts + sets[i].pts - thrift * 100 * cost / tower;
            if (!best || score > best.score + 1e-9 || (Math.abs(score - best.score) <= 1e-9 && cost < best.cost)) best = { score:score, cost:cost, c:c, m:m, r:r, g:g, s:sets[i], speed:speed };
            var tag = "gpu" + g.i, old = runners[tag];
            if (!old || score > old.score) runners[tag] = { score:score, cost:cost, k:"gpu", c:c, m:m, r:r, g:g, s:sets[i], speed:speed };
            tag = "cpu" + c.i; old = runners[tag];
            if (!old || score > old.score) runners[tag] = { score:score, cost:cost, k:"cpu", c:c, m:m, r:r, g:g, s:sets[i], speed:speed };
          }
        });
      });
    });
  });
  var pick = best || cheapest;
  if (!pick) return null;
  var s = { cpu:pick.c.i, mobo:pick.m.i, gpu:pick.g.i, ram:pick.r.i, ssd:pick.s.ssd, cool:pick.s.cool, kase:pick.s.kase, psu:pick.s.psu };
  s.__goal = goal; s.__noFit = !best; s.__minimumViable = pick.cost + (extras || 0); s.__tested = tested;
  s.__why = best ? explainBuild(best, runners, { goal:goal, uc:uc, w:w, tower:tower, fixed:fixed, CAT:CAT, P:P, wifiReq:wifiReq })
    : { parts:{}, rejected:[], note:"No complete PC fits this budget at current prices. This is the least expensive one that works together." };
  return s;
}
/* ---------- why each part was picked, and what lost to it ---------- */
function pct(a, b){ return Math.round(Math.abs(a / b - 1) * 100); }
function explainBuild(b, runners, x){
  var cpu = b.c.it, gpu = b.g.it, ram = b.r.it, board = b.m.it, CAT = x.CAT, ssd = CAT.ssd[b.s.ssd], psu = CAT.psu[b.s.psu], cool = CAT.cool[b.s.cool], kase = CAT.kase[b.s.kase];
  var cap = (cpu.pi || 0) * x.w.cap, card = gpu.pi || 0, parts = {}, rejected = [], need = neededPSU({ cpu:b.c.i, gpu:b.g.i }, CAT), spare = x.tower - b.cost, m = workMeasured(cpu);
  var chose = function(k){ return x.fixed[k] !== undefined ? "Your choice. " : ""; }, basis = function(it){ return it.piBasis === "TESTED" ? "backed by published game tests" : "BuildKit's estimate"; };
  parts.gpu = chose("gpu") + (gpu.includedWithCpu ? "Built into the processor, so it costs nothing extra. Fine for everyday work and light games. Add a graphics card before you expect new AAA games to run well."
    : (cap < card * 0.9 ? "The processor sets the pace in " + x.w.label + ", so a faster card would add little." : "Sets the pace in " + x.w.label + ".") + " Its gaming level is " + basis(gpu) + "." + ((gpu.vram || 0) < x.w.vram ? " Its " + gpu.vram + "GB of graphics memory is below the " + x.w.vram + "GB we look for here, so lower the texture setting in new games." : ""));
  parts.cpu = chose("cpu") + (cap >= card * 1.35 ? "Has plenty of room for this card." : cap >= card * 0.95 ? "Keeps up with this card." : "The processor is the limit in " + x.w.label + ", as is normal for fast, light games.") +
    (m !== null ? " Multi-core score " + benchScore(m) + ", measured by Blender users." : " No measured multi-core score yet.");
  var needV = neededVrmRank(cpu);
  parts.mobo = chose("mobo") + "Takes this processor and " + board.ddr + " memory" + (board.wifi ? ", with Wi-Fi" : "") + ". " + (needV <= 1 ? "This processor draws little power, so it is easy on the board." : "BuildKit has no measured power-delivery test for this board. Check that its maker lists the " + cpu.n.replace(/^(AMD|Intel) /, "") + ".");
  var sticks = ramSticksCount(ram);
  parts.ram = chose("ram") + ram.gb + "GB" + (sticks === 1 ? " on one stick. It runs single-channel, which can cost about 10% in games. Add a matching second stick when you can." : sticks >= 2 ? " on " + sticks + " sticks, so it runs dual-channel." : ".");
  parts.ssd = chose("ssd") + driveSize(ssd) + "." + (ssd.tb < 1 ? " Small for a gaming PC. The money went to speed; add a second drive later." : "");
  parts.cool = chose("cool") + (coolerIsIncludedWithCpu(cool, cpu) ? "Comes in the processor box at no extra cost." : "Rated for this processor's cooling class.");
  parts.psu = chose("psu") + psu.w + "W for a build that needs about " + need + "W" + (psu.w >= need + 150 ? ", with room for a stronger card later." : ".");
  parts.kase = chose("kase") + "Takes the board" + (gpu.includedWithCpu ? "" : gpuPhysicalState(gpu, kase) === true ? " and the card's full length" : ". The card's length is not published, so measure before you buy") + ".";
  /* What lost: the best complete build around each other card and processor. */
  /* Swap only this part to say how much speed it changes, then say what a complete PC around it would give up. */
  var why = function(o, k){
    var it = k === "gpu" ? o.g.it : o.c.it, now = k === "gpu" ? gpu : cpu, d = speedOf(k === "cpu" ? it : cpu, k === "gpu" ? it : gpu, ram, x.w) / b.speed, more = (k === "gpu" ? o.g.cost - b.g.cost : o.c.cost - b.c.cost);
    var money = more > 300 ? "costs " + fmt(more) + " more" : more < -300 ? "costs " + fmt(-more) + " less" : "costs about the same";
    if (k === "cpu" && it.socket !== cpu.socket) return (d > 1.02 ? "About " + pct(d, 1) + "% faster with this card" : d < 0.98 ? "About " + pct(d, 1) + "% slower with this card" : "No faster with this card") + ", and it needs a different board" + (o.m.it.ddr !== board.ddr ? " and " + o.m.it.ddr + " memory" : "") + ".";
    if (d > 1.02) return "About " + pct(d, 1) + "% faster, but it " + money + " and forces " + compromises(o, b, CAT) + ".";
    if (d < 0.98) return "About " + pct(d, 1) + "% slower in " + x.w.label + ". It " + money + ".";
    return "No real difference in " + x.w.label + ". It " + money + ".";
  };
  ["gpu","cpu"].forEach(function(k){
    if (x.fixed[k] !== undefined) return;
    var own = k === "gpu" ? b.g.i : b.c.i, seen = {};
    seen[String((k === "gpu" ? gpu : cpu).gpuKind || (k === "gpu" ? gpuKind(gpu) : cpu.n))] = 1;
    var list = Object.keys(runners).map(function(t){ return runners[t]; }).filter(function(o){ return o.k === k && (k === "gpu" ? o.g.i : o.c.i) !== own; }).sort(function(a,c){ return c.score - a.score; });
    var kept = 0;
    list.forEach(function(o){
      var it = k === "gpu" ? o.g.it : o.c.it, kind = k === "gpu" ? gpuKind(it) : it.n;
      if (kept >= 2 || seen[kind] || it.includedWithCpu || (k === "cpu" && / Radeon Graphics$/.test(it.n) && !gpu.includedWithCpu)) return;
      seen[kind] = 1; kept++; rejected.push({ slot:k, part:it.n, why:why(o, k) });
    });
    var up = null;
    x.P[k].forEach(function(p){ if ((p.it.pi || 0) > ((k === "gpu" ? gpu : cpu).pi || 0) * 1.05 && !runners[k + p.i] && (!up || p.cost < up.cost)) up = p; });
    if (up) rejected.push({ slot:k, part:up.it.n, why:"Faster, but no complete PC with it fits this budget." });
  });
  if (x.fixed.ram === undefined && sticks === 1) {
    var pair = x.P.ram.filter(function(p){ return p.it.ddr === ram.ddr && ramSticksCount(p.it) >= 2 && p.it.gb >= ram.gb; }).sort(function(a,c){ return a.cost - c.cost; })[0];
    if (pair) rejected.push({ slot:"ram", part:pair.it.n, why:"A dual-channel pair costs " + fmt(pair.cost - b.r.cost) + " more than the stick here." });
  }
  var note = x.goal === "upgradeable" && !SOCKET_FUTURE[cpu.socket] ? "A socket with newer processors coming would leave too little here for graphics. This build keeps room in the board, supply and case instead." : "";
  return { parts:parts, rejected:rejected, goalNote:note, spare:spare, speed:b.speed, cap:cap, limit:gpu.includedWithCpu ? "graphics" : cap < card * 0.9 ? "processor" : "graphics card" };
}
function gpuKind(g){ return String(g.gpuChip || g.n).replace(/^.*?(?=(?:GeForce )?RTX|Radeon|(?:Intel )?Arc)/, "").replace(/GeForce /, "").replace(/^((?:RTX|GTX) \d{4}(?: Ti SUPER| SUPER| Ti)?|Radeon RX \d{4}(?: XTX| XT| GRE)?|(?:Intel )?Arc [AB]\d{3}).*?(\d+GB).*$/i, "$1 $2"); }
function compromises(o, b, CAT){
  var out = [], a = CAT.ssd[o.s.ssd], c = CAT.ssd[b.s.ssd];
  if (a.tb < c.tb) out.push("a " + driveSize(a) + " drive instead of " + driveSize(c));
  if (ramSticksCount(o.r.it) === 1 && ramSticksCount(b.r.it) !== 1) out.push("single-channel memory");
  if (o.r.it.gb < b.r.it.gb) out.push(o.r.it.gb + "GB of memory instead of " + b.r.it.gb + "GB");
  if (o.k === "gpu" && (o.c.it.pi || 0) < (b.c.it.pi || 0) * 0.97) out.push("a slower processor (" + o.c.it.n.replace(/^(AMD|Intel) /, "") + ")");
  if (o.k === "cpu" && (o.g.it.pi || 0) < (b.g.it.pi || 0) * 0.97) out.push("a slower graphics card");
  if (SOCKET_FUTURE[b.c.it.socket] && !SOCKET_FUTURE[o.c.it.socket]) out.push("a platform with no newer processors coming");
  if (o.m.it.wifi !== b.m.it.wifi && b.m.it.wifi) out.push("a board without Wi-Fi");
  if (!out.length) out.push(o.cost > b.cost ? fmt(o.cost - b.cost) + " of extra spending" : "a weaker power supply, case or cooler");
  return out.slice(0, 3).join(", ").replace(/, ([^,]*)$/, " and $1");
}
/* The three answers for one budget. */
function goalBuilds(budget, uc, res, fixed, ownedMap, CAT, extras, wifiReq){
  return GOAL_ORDER.map(function(g){ var s = optimizeDesktop(budget, uc, res, fixed, ownedMap, {}, CAT, extras, wifiReq, { goal:g }); return s ? { goal:GOALS[g], s:s, total:buildTotalWithOwned(s, ownedMap, CAT, extras) } : null; }).filter(Boolean);
}

/* Data uses ENTRY / MAINSTREAM / STRONG / ENTHUSIAST. Lookup is case-insensitive so a
   rename in the catalogue cannot silently disable every VRM check again. */
var VRM_RANK = { entry:1, basic:1, mainstream:2, adequate:2, strong:3, enthusiast:4, premium:4 };
function vrmRank(board){
  if (!board || !board.vrm) return 1;
  return VRM_RANK[String(board.vrm).toLowerCase()] || 1;
}
function neededVrmRank(cpu){
  var p = (cpu && (cpu.tdpPeak || cpu.tdpBase)) || 65;
  if (p >= 200) return 3;
  if (p >= 140) return 2;
  return 1;
}
function vrmKnown(board){ return !!(board && board.vrmSource); }
/* BuildKit sorts boards into power classes from their price and chipset. It is a caution for picking parts, never proof. */
function vrmTooWeak(board, cpu){ return vrmRank(board) < neededVrmRank(cpu); }
function boardSupportsCpu(board, cpu){
  if (!board || !cpu || board.socket !== cpu.socket) return false;
  if (Array.isArray(board.supportedCpuGenerations) && cpu.generation)
    return board.supportedCpuGenerations.indexOf(cpu.generation) >= 0;
  return true;
}
function coolerSupportsCpu(cool, cpu){
  if (!cool || !cpu) return false;
  if (Array.isArray(cool.socketSupport) && cool.socketSupport.indexOf(cpu.socket) < 0) return false;
  if ((cool.cls === 0 || coolerTier(cool) <= 1) && cool.cls === 0 && !cpu.box) return false;
  return coolerTier(cool) >= requiredCoolingTier(cpu);
}
function caseFits(kase, board, gpu, cool){
  if (!kase) return false;
  if(kase.id==="case_fractal_north"&&cool?.radiatorSize===360&&(gpu?.lengthMm||gpu?.len)>300)return false;
  if (board && !boardFormFits(kase, board)) return false;
  if (gpu) {
    if (gpuPhysicalState(gpu, kase) === false) return false;
    if (gpuThicknessState(gpu, kase) === false) return false;
  }
  if (cool && coolerPhysicalState(cool, kase) === false) return false;
  return true;
}
function psuFits(psu, kase){
  if (!psu || !kase) return true;
  var maxL = kase.maxPsuLengthMm || 0;
  return !(maxL && psu.lengthMm && psu.lengthMm > maxL);
}

/* ---------- deterministic comparison ---------- */
function idOf(x){ return String((x && x.it && x.it.id) || (x && x.id) || ""); }
function decide(candidates, keyFns){
  var best = null;
  candidates.forEach(function(cand){
    if (!best) { best = cand; return; }
    for (var i = 0; i < keyFns.length; i++) {
      var a = keyFns[i](cand), b = keyFns[i](best);
      if (a === b) continue;
      if (a > b) best = cand;
      return;
    }
    if (idOf(cand) < idOf(best)) best = cand;   /* fully tied: stable id order */
  });
  return best;
}
function cheapestOf(pool){
  return decide(pool, [function(x){ return -(x.it.price || 0); }]);
}

/* ---------- STAGE 5: motherboard — requirements first, then value ---------- */
function chooseBoard(cpu, ddrWanted, CAT, fixed, ownedMap, wifiReq, budgetCap, prefFF){
  if (fixed.mobo !== undefined) {
    var f = CAT.mobo[fixed.mobo];
    if (!f) return null;
    /* §4/§22/§85-86 root-cause fix -- a fixed (locked/owned/just-anchored) board used to be
       returned unconditionally, with zero validation against the CPU it is actually being
       paired with. That is precisely how an Intel CPU could stay silently paired with an
       AMD X870 board: the board was "fixed" from an earlier selection, and nothing here
       ever re-checked it against a LATER CPU change. A fixed slot is now trusted only when
       it is actually still compatible with everything already decided; otherwise this
       returns null, which correctly excludes it (and, transitively, whichever CPU candidate
       it would have paired with) rather than rendering an invalid combination. */
    if (cpu && !boardSupportsCpu(f, cpu)) return null;
    if (cpu && vrmRank(f) < neededVrmRank(cpu)) return null;
    if (ddrWanted && f.ddr !== ddrWanted) return null;
    if (wifiReq && !f.wifi) return null;
    return { it: f, i: fixed.mobo };
  }
  var pool = priced(CAT.mobo, "mobo", ownedMap).filter(function(x){
    var b = x.it;
    if (!boardSupportsCpu(b, cpu)) return false;
    if (vrmRank(b) < neededVrmRank(cpu)) return false;
    if (ddrWanted && b.ddr !== ddrWanted) return false;
    if (wifiReq && !b.wifi) return false;
    if (prefFF === "compact" && b.ff === "ATX") return false;
    return true;
  });
  if (!pool.length) return null;
  var afford = pool.filter(function(x){ return (ownedMap && ownedMap.mobo) || (x.it.price || 0) <= budgetCap; });
  var use = afford.length ? afford : pool;
  /* Requirements are already met by every survivor, so this is purely value:
     cheapest wins; useful features break ties. Price alone never wins. */
  return decide(use, [
    function(x){ return -(x.it.price || 0); },
    function(x){ return (x.it.m2 || 0); },
    function(x){ return x.it.wifi ? 1 : 0; },
    function(x){ return x.it.biosFlashback ? 1 : 0; }
  ]);
}
/* §7 -- topology of a RAM kit (how many physical sticks make up its capacity) is not always
   explicitly recorded (older catalogue entries carry `sticks`/`modules`, but not every entry
   does), so fall back to parsing the "(NxYGB)" pattern every listed name already carries. A
   confirmed count of exactly 1 stick is a single-channel kit; anything else (2/4-stick kits, or
   genuinely unknown topology) is never penalised -- only a POSITIVELY confirmed single stick is
   ever avoided, and only when a same-capacity matched-kit alternative is actually available. */
function ramSticksCount(it){
  if (!it) return null;
  if (Number.isFinite(it.sticks) && it.sticks > 0) return it.sticks;
  if (Number.isFinite(it.modules) && it.modules > 0) return it.modules;
  var m = /\((\d+)\s*[x×]\s*\d+\s*GB\)/i.exec(it.n || "");
  return m ? parseInt(m[1], 10) : null;
}
function chooseRam(ddr, prof, CAT, fixed, ownedMap, budgetCap, targetGb){
  if (fixed.ram !== undefined) {
    var f = CAT.ram[fixed.ram];
    if (!f) return null;
    /* §6/§23/§85-86 root-cause fix -- same class of bug as chooseBoard(): a fixed RAM kit
       used to be trusted even when its DDR generation no longer matched the board it was
       about to be paired with. */
    if (ddr && f.ddr !== ddr) return null;
    return { it: f, i: fixed.ram };
  }
  var want = targetGb || prof.ramMin;
  var pool = priced(CAT.ram, "ram", ownedMap).filter(function(x){
    return x.it.ddr === ddr && (x.it.gb || 0) >= want;
  });
  /* Fall back to the floor only when the preferred capacity is genuinely unaffordable. */
  if (!pool.length && want > prof.ramMin) {
    pool = priced(CAT.ram, "ram", ownedMap).filter(function(x){
      return x.it.ddr === ddr && (x.it.gb || 0) >= prof.ramMin;
    });
  }
  if (!pool.length) return null;
  var afford = pool.filter(function(x){ return (ownedMap && ownedMap.ram) || (x.it.price || 0) <= budgetCap; });
  var use = afford.length ? afford : pool;
  /* §13/§7 -- matched-kit topology (16GB as 2x8, etc.) is a PREFERENCE applied as an
     opportunistic upgrade once a build is already assembled and affordable (see
     preferMatchedRamKit(), used by topUpCapacity()) -- not baked into the base search here.
     Earlier this filtered the topology preference into the base candidate pool directly, but
     choosePlatformForCpu()/chooseCpuGpuPair() often call this with budgetCap=Infinity during
     the CHEAPEST-VIABLE safety-net search (the fallback that finds "the cheapest thing that
     technically works" at a tight budget), which unconditionally forced the pricier matched
     kit into even that safety net -- pushing the lowest buildable ₹ figure up by the kit's
     price difference regardless of how tight the budget was. Base selection stays cheapest
     first; the preference is applied afterward, only when the real remaining budget allows. */
  return decide(use, [function(x){ return -(x.it.price || 0); }, function(x){ return x.it.gb || 0; }]);
}
function chooseSsd(prof, CAT, fixed, ownedMap, budgetCap){
  if (fixed.ssd !== undefined) { var f = CAT.ssd[fixed.ssd]; return f ? { it: f, i: fixed.ssd } : null; }
  var all = priced(CAT.ssd, "ssd", ownedMap);
  if (!all.length) return null;
  var meeting = all.filter(function(x){ return (x.it.tb || 0) >= prof.ssdMin; });
  var affordableMeeting = meeting.filter(function(x){ return (ownedMap && ownedMap.ssd) || (x.it.price || 0) <= budgetCap; });
  if (affordableMeeting.length) return decide(affordableMeeting, [function(x){ return -(x.it.price || 0); }, function(x){ return x.it.tb || 0; }]);
  var affordableFallback = all.filter(function(x){ return (ownedMap && ownedMap.ssd) || (x.it.price || 0) <= budgetCap; });
  if (affordableFallback.length) return decide(affordableFallback, [function(x){ return x.it.tb || 0; }, function(x){ return -(x.it.price || 0); }]);
  return cheapestOf(meeting.length ? meeting : all);
}
function chooseCooler(cpu, kase, CAT, fixed, ownedMap, budgetCap){
  if (fixed.cool !== undefined) {
    var f = CAT.cool[fixed.cool];
    if (!f) return null;
    /* §9/§85-86 root-cause fix -- validate a fixed cooler against the CPU socket/tier and
       (when known) case fit, rather than trusting it unconditionally. */
    if (cpu && !coolerSupportsCpu(f, cpu)) return null;
    if (cpu && !coolerIsSelectable(f, cpu)) return null;
    if (kase && coolerPhysicalState(f, kase) === false) return null;
    return { it: f, i: fixed.cool };
  }
  var pool = priced(CAT.cool, "cool", ownedMap).filter(function(x){
    if (!coolerIsSelectable(x.it, cpu)) return false;   /* boxed cooler only if the CPU has one */
    if (!coolerSupportsCpu(x.it, cpu)) return false;
    if (kase && coolerPhysicalState(x.it, kase) === false) return false;
    return true;
  });
  /* An included cooler is free, so it must be compared at ₹0 rather than at its notional
     retail figure — otherwise the optimizer would reject the free option as "expensive". */
  pool.forEach(function(x){ x.effPrice = coolerIsIncludedWithCpu(x.it, cpu) ? 0 : (x.it.price || 0); });
  if (!pool.length) return null;
  var afford = pool.filter(function(x){ return (ownedMap && ownedMap.cool) || x.effPrice <= budgetCap; });
  var use = afford.length ? afford : pool;
  /* Lowest-cost adequate solution: a 360mm AIO must not beat a good tower
     cooler when both satisfy the CPU. */
  return decide(use, [function(x){ return -x.effPrice; }, function(x){ return coolerTier(x.it); }]);
}
function choosePsu(s, CAT, fixed, ownedMap, budgetCap){
  var need = neededPSU(s, CAT), gpu = CAT.gpu[s.gpu], kase = CAT.kase[s.kase];
  if (fixed.psu !== undefined) {
    var f = CAT.psu[fixed.psu];
    if (!f) return null;
    /* §11/§85-86 root-cause fix -- validate a fixed PSU's wattage, connector and physical
       fit against the CURRENT build rather than trusting it unconditionally; a locked PSU
       left over from a much smaller system must not silently power a new, hungrier one. */
    if (!((f.w || 0) >= need)) return null;
    if (gpu && psuConnectorState(f, gpu) === false) return null;
    if (kase && psuFits(f, kase) === false) return null;
    return { it: f, i: fixed.psu };
  }
  var base = priced(CAT.psu, "psu", ownedMap).filter(function(x){
    return (x.it.w || 0) >= need && psuFits(x.it, kase);
  });
  if (!base.length) return null;
  var withConn = base.filter(function(x){ return psuConnectorState(x.it, gpu) === true; });
  var unknownConn = base.filter(function(x){ return psuConnectorState(x.it, gpu) === null; });
  /* §9 — explicit, not buried in a filter callback: PASS first, UNKNOWN (VERIFY) second,
     and never a connector FAIL however large the unit. */
  var pool;
  if (withConn.length) { pool = withConn; }
  else if (unknownConn.length) { pool = unknownConn; }
  else { return null; }
  var afford = pool.filter(function(x){ return (ownedMap && ownedMap.psu) || (x.it.price || 0) <= budgetCap; });
  var use = afford.length ? afford : pool;
  /* Watts beyond the requirement are not performance. */
  return decide(use, [
    function(x){ return -(x.it.price || 0); },
    function(x){ return x.it.native12v2x6 ? 1 : 0; },
    function(x){ return ({ basic:1, good:2, strong:3, premium:4 })[x.it.quality] || 2; }
  ]);
}
function boardHasFrontUsbcHeader(board){
  if (!board) return null;
  var h = board.frontUsbcHeader === undefined ? board.usbcHeader : board.frontUsbcHeader;
  return h === undefined || h === null ? null : h === true;
}
function chooseCase(board, gpu, cool, CAT, fixed, ownedMap, budgetCap, prefFF){
  if (fixed.kase !== undefined) {
    var f = CAT.kase[fixed.kase];
    if (!f) return null;
    /* §10/§85-86 root-cause fix -- validate a fixed case actually fits the board/GPU/cooler
       it is being paired with, rather than trusting it unconditionally. */
    if (!caseFits(f, board, gpu, cool)) return null;
    return { it: f, i: fixed.kase };
  }
  var pool = priced(CAT.kase, "kase", ownedMap).filter(function(x){ return caseFits(x.it, board, gpu, cool); });
  /* A case whose front USB-C port the board cannot drive is a real, avoidable mismatch:
     the port simply would not work. Prefer cases the board can fully support; only fall
     back to the mismatched ones if nothing else fits. */
  if (boardHasFrontUsbcHeader(board) === false) {
    var supported = pool.filter(function(x){ return x.it.frontUsbc !== true; });
    if (supported.length) pool = supported;
  }
  if (!pool.length) return null;
  var afford = pool.filter(function(x){ return (ownedMap && ownedMap.kase) || (x.it.price || 0) <= budgetCap; });
  var use = afford.length ? afford : pool;
  /* Fit and value, not fan count or size. */
  return decide(use, [
    function(x){ return -(x.it.price || 0); },
    function(x){ return x.it.frontMesh ? 1 : 0; },
    function(x){ return Math.min(x.it.includedFans || x.it.fans || 0, 3); }
  ]);
}






function getUpgradePath(s, CAT, uc, res, ownedMap, wifiReq){
  /* Rebuilt: every step is derived from THIS build and priced from current BUY prices.
     One schema is used end to end:
       {stage, category, title, currentPart, targetPart, currentPrice, targetPrice,
        additionalCost, description, requirements[], confidence}
     A step is only emitted when a real, compatible, worthwhile target exists in the
     catalogue — no generic advice, and no claims about spare slots we cannot prove. */
  ownedMap = ownedMap || {};
  var out = [];
  if (!s || !CAT || !CAT.cpu) return out;
  var cpu = CAT.cpu[s.cpu], gpu = CAT.gpu[s.gpu], ram = CAT.ram[s.ram], ssd = CAT.ssd[s.ssd],
      board = CAT.mobo[s.mobo], psu = CAT.psu[s.psu], kase = CAT.kase[s.kase], cool = CAT.cool[s.cool];
  if (!cpu || !gpu || !board) return out;
  var prof = { w:workloadFor(uc, res), ramMin:16 };

  function buyPrice(it){ return it && Number.isFinite(it.price) ? it.price : null; }
  function conf(it){ return it && it.priceBasis === "VERIFIED" ? "VERIFIED" : it && it.priceBasis === "ESTIMATE" ? "ESTIMATE" : "UNVERIFIED"; }
  function step(o){
    /* Defensive: never let a missing field reach the DOM. */
    out.push({
      stage: o.stage || "OPTIONAL",
      category: o.category || "COMPONENT",
      title: o.title || "Upgrade",
      currentPart: o.currentPart || "Not selected",
      targetPart: o.targetPart || "No target identified",
      currentPrice: Number.isFinite(o.currentPrice) ? o.currentPrice : 0,
      targetPrice: Number.isFinite(o.targetPrice) ? o.targetPrice : 0,
      additionalCost: Number.isFinite(o.additionalCost) ? o.additionalCost : 0,
      description: o.description || "",
      requirements: Array.isArray(o.requirements) ? o.requirements.filter(Boolean) : [],
      confidence: o.confidence || "UNVERIFIED"
    });
  }

  /* ---------- GPU: the next meaningfully stronger card that this build can take ---------- */
  var gpuNow = buyPrice(gpu);
  var gpuBest = null;
  if (!ownedMap.gpu && Number.isFinite(gpuNow)) {
    priced(CAT.gpu, "gpu", {}).forEach(function(x){
      var g = x.it, p = buyPrice(g);
      if (!Number.isFinite(p) || p <= gpuNow) return;
      var gain = (gamingIndex(cpu, g, ram, prof.w) - gamingIndex(cpu, gpu, ram, prof.w));
      if (gain <= 0) return;
      var extra = p - gpuNow, supporting = [], supportCost = 0;
      /* Induced changes, priced honestly. */
      var trial = Object.assign({}, s); trial.gpu = x.i;
      var needW = neededPSU(trial, CAT);
      if (psu && (psu.w || 0) < needW) {
        var psuFix = choosePsu(trial, CAT, {}, {}, Infinity);
        if (!psuFix) return;
        var pp = buyPrice(psuFix.it);
        if (!Number.isFinite(pp)) return;
        supportCost += Math.max(0, pp - (buyPrice(psu) || 0));
        supporting.push("PSU " + (psu.w || 0) + "W \u2192 " + (psuFix.it.w || 0) + "W (this card needs about " + needW + "W)");
      }
      if (kase && gpuPhysicalState(g, kase) === false) {
        var caseFix = chooseCase(board, g, CAT.cool[s.cool], CAT, {}, {}, Infinity, null);
        if (!caseFix) return;
        var cp = buyPrice(caseFix.it);
        if (!Number.isFinite(cp)) return;
        supportCost += Math.max(0, cp - (buyPrice(kase) || 0));
        supporting.push("Case \u2192 " + caseFix.it.n + " (this card does not fit the current case)");
      }
      if (psuConnectorState(psu, g) === false) supporting.push("Check the PSU's PCIe power connectors for this card");
      var total = extra + supportCost;
      /* Value gate: capability per rupee must be worth the jump. */
      var valueRatio = gain / Math.max(1, total);
      /* "Next" means the nearest step that is actually worth taking, not the strongest card
         in the catalogue. A meaningful gain is at least ~12% more capability; among those,
         the cheapest wins, so the suggestion stays within reach of the current build. */
      var meaningful = gain >= gamingIndex(cpu, gpu, ram, prof.w) * 0.15;
      if (!meaningful) return;
      if (!gpuBest || total < gpuBest.total || (total === gpuBest.total && g.id < gpuBest.it.id)) {
        gpuBest = { it: g, price: p, extra: extra, supporting: supporting, supportCost: supportCost, total: total, gain: gain, valueRatio: valueRatio };
      }
    });
  }
  var gpuFirst = (res >= 1440) || (uc === "aaa");
  if (gpuBest && gpuBest.gain >= 8) {
    step({
      stage: gpuFirst ? "NEXT" : "LATER", category: "GPU", title: "Upgrade the graphics card",
      currentPart: gpu.n, targetPart: gpuBest.it.n,
      currentPrice: gpuNow, targetPrice: gpuBest.price,
      additionalCost: gpuBest.total, confidence: conf(gpuBest.it),
      requirements: gpuBest.supporting,
      description: "The graphics card is the part that moves " + (res === 2160 ? "4K" : res + "p") + " performance most for this build." +
        (gpuBest.supportCost ? " Supporting changes add " + Math.round(gpuBest.supportCost) + " rupees on top of the card itself." : " No other parts need to change.")
    });
  } else if (!ownedMap.gpu) {
    step({
      stage: "OPTIONAL", category: "GPU", title: "GPU path complete",
      currentPart: gpu.n, targetPart: "No worthwhile next tier",
      currentPrice: gpuNow || 0, targetPrice: 0, additionalCost: 0, confidence: conf(gpu),
      description: "This card already suits the target, and the next tier up gives too little for its current price."
    });
  }

  /* ---------- CPU: same socket first, then an explicit platform change ---------- */
  if (!ownedMap.cpu) {
    var cpuNow = buyPrice(cpu), sameSocket = null;
    priced(CAT.cpu, "cpu", {}).forEach(function(x){
      var c = x.it, p = buyPrice(c);
      if (!Number.isFinite(p) || !Number.isFinite(cpuNow) || p <= cpuNow) return;
      if (!boardSupportsCpu(board, c)) return;
      if (vrmRank(board) < neededVrmRank(c)) return;
      var gain = (speedOf(c, gpu, ram, prof.w) - speedOf(cpu, gpu, ram, prof.w)) / Math.max(1, speedOf(cpu, gpu, ram, prof.w)) * 100;
      if (gain <= 0) return;
      var extra = p - cpuNow, reqs = [], supportCost = 0;
      if (board.biosUpdateNeededFor && board.biosUpdateNeededFor.indexOf(c.generation) >= 0)
        reqs.push("BIOS update may be required before this CPU will boot");
      if (!coolerIsSelectable(cool, c) || !coolerSupportsCpu(cool, c)) {
        var cf = chooseCooler(c, kase, CAT, {}, {}, Infinity);
        if (!cf) return;
        var cfp = buyPrice(cf.it);
        if (!Number.isFinite(cfp)) return;
        var coolNowCost = coolerIsIncludedWithCpu(cool, cpu) ? 0 : (buyPrice(cool) || 0);
        supportCost += Math.max(0, cfp - coolNowCost);
        reqs.push("Aftermarket cooler required: " + cf.it.n +
          (coolerIsIncludedWithCpu(cool, cpu) ? " (the current cooler came free with the CPU)" : ""));
      }
      var total = extra + supportCost, ratio = gain / Math.max(1, total);
      if (!sameSocket || ratio > sameSocket.ratio)
        sameSocket = { it: c, price: p, extra: extra, supportCost: supportCost, total: total, gain: gain, ratio: ratio, reqs: reqs };
    });
    if (sameSocket && sameSocket.gain >= 6) {
      step({
        stage: (uc === "esports" && res === 1080) ? "NEXT" : "LATER", category: "CPU",
        title: "Upgrade the processor on this board",
        currentPart: cpu.n, targetPart: sameSocket.it.n,
        currentPrice: cpuNow, targetPrice: sameSocket.price,
        additionalCost: sameSocket.total, confidence: conf(sameSocket.it),
        requirements: sameSocket.reqs,
        description: "The " + board.n + " takes this processor on the same socket, so the board and memory can stay." +
          (uc === "esports" ? " Frame delivery in competitive titles leans on the CPU, which is why this ranks early here." : "")
      });
    } else {
      /* No same-socket step left: describe the whole platform change honestly. */
      var plat = null;
      priced(CAT.cpu, "cpu", {}).forEach(function(x){
        var c = x.it, p = buyPrice(c);
        if (!Number.isFinite(p)) return;
        if ((speedOf(c, gpu, ram, prof.w) - speedOf(cpu, gpu, ram, prof.w)) / Math.max(1, speedOf(cpu, gpu, ram, prof.w)) * 100 <= 10) return;
        var b = chooseBoard(c, null, CAT, {}, {}, wifiReq, Infinity, null);
        if (!b) return;
        var bp = buyPrice(b.it); if (!Number.isFinite(bp)) return;
        var cost = p + bp - (buyPrice(cpu) || 0) - (buyPrice(board) || 0), reqs = [], needRam = null;
        if (ram && b.it.ddr !== ram.ddr) {
          var rf = chooseRam(b.it.ddr, prof, CAT, {}, {}, Infinity, ram.gb);
          if (!rf) return;
          var rp = buyPrice(rf.it); if (!Number.isFinite(rp)) return;
          cost += Math.max(0, rp - (buyPrice(ram) || 0));
          needRam = rf.it.n;
          reqs.push("New memory required: this platform uses " + b.it.ddr + ", the current kit is " + ram.ddr);
        }
        if (!coolerIsSelectable(cool, c) || !coolerSupportsCpu(cool, c)) {
          var cf2 = chooseCooler(c, kase, CAT, {}, {}, Infinity);
          if (cf2 && Number.isFinite(buyPrice(cf2.it))) {
            cost += Math.max(0, buyPrice(cf2.it) - (coolerIsIncludedWithCpu(cool, cpu) ? 0 : (buyPrice(cool) || 0)));
            reqs.push("Cooler required: " + cf2.it.n);
          }
        }
        reqs.unshift("New motherboard: " + b.it.n);
        var ratio = ((speedOf(c, gpu, ram, prof.w) - speedOf(cpu, gpu, ram, prof.w)) / Math.max(1, speedOf(cpu, gpu, ram, prof.w)) * 100) / Math.max(1, cost);
        if (!plat || ratio > plat.ratio) plat = { it: c, price: p, cost: cost, reqs: reqs, ratio: ratio };
      });
      if (plat) {
        step({
          stage: "PLATFORM", category: "CPU + MOTHERBOARD", title: "Move to a newer platform",
          currentPart: cpu.n + " on " + board.n, targetPart: plat.it.n,
          currentPrice: buyPrice(cpu) || 0, targetPrice: plat.price,
          additionalCost: plat.cost, confidence: conf(plat.it), requirements: plat.reqs,
          description: "This socket has no stronger processor left in the catalogue, so a real step up means changing the platform, not just the chip."
        });
      }
    }
  }

  /* ---------- MEMORY: only when the workload can use it ---------- */
  if (!ownedMap.ram && ram) {
    var want = ram.gb < 32 ? 32 : (uc === "creator" && ram.gb < 64 ? 64 : 0);
    if (want) {
      var target = null;
      priced(CAT.ram, "ram", {}).forEach(function(x){
        if (x.it.ddr !== board.ddr || (x.it.gb || 0) < want) return;
        if (Number.isFinite(board.maxRamGB) && (x.it.gb || 0) > board.maxRamGB) return;
        var p = buyPrice(x.it); if (!Number.isFinite(p)) return;
        if (!target || p < buyPrice(target.it)) target = x;
      });
      if (target) {
        /* Only claim "add a kit" when the slot maths actually allows it. */
        var slots = Number.isFinite(board.dimmSlots) ? board.dimmSlots : null;
        var usedSlots = Number.isFinite(ram.modules) ? ram.modules : null;
        var canAdd = slots !== null && usedSlots !== null && usedSlots < slots;
        step({
          stage: "LATER", category: "MEMORY", title: canAdd ? "Add or replace memory" : "Replace the memory kit",
          currentPart: ram.n, targetPart: target.it.n,
          currentPrice: buyPrice(ram) || 0, targetPrice: buyPrice(target.it),
          additionalCost: Math.max(0, buyPrice(target.it) - (buyPrice(ram) || 0)),
          confidence: conf(target.it),
          requirements: canAdd
            ? ["The board has " + slots + " DIMM slots and " + usedSlots + " in use, so a matched kit can be added instead of replaced"]
            : (slots !== null ? ["All " + slots + " DIMM slots are in use \u2014 this replaces the kit rather than adding to it"] : []),
          description: want === 64
            ? "Editing and rendering can genuinely use 64GB; for gaming alone it would sit idle."
            : "32GB is the sensible target for this build; 16GB is the first thing to run short."
        });
      }
    }
  }

  /* ---------- STORAGE: add only if a free M.2 slot is proven ---------- */
  if (!ownedMap.ssd && ssd) {
    var m2 = Number.isFinite(board.m2) ? board.m2 : null;
    var drivesFitted = 1;
    var addTarget = null;
    priced(CAT.ssd, "ssd", {}).forEach(function(x){
      if ((x.it.tb || 0) < 2) return;
      var p = buyPrice(x.it); if (!Number.isFinite(p)) return;
      if (!addTarget || p < buyPrice(addTarget.it)) addTarget = x;
    });
    if (addTarget && (ssd.tb || 0) < 4) {
      var freeSlot = m2 !== null && m2 > drivesFitted;
      step({
        stage: "LATER", category: "STORAGE",
        title: freeSlot ? "Add a second NVMe drive" : "Replace the drive with a larger one",
        currentPart: ssd.n, targetPart: addTarget.it.n,
        currentPrice: buyPrice(ssd) || 0, targetPrice: buyPrice(addTarget.it),
        additionalCost: freeSlot ? buyPrice(addTarget.it) : Math.max(0, buyPrice(addTarget.it) - (buyPrice(ssd) || 0)),
        confidence: conf(addTarget.it),
        requirements: freeSlot
          ? ["The " + board.n + " has " + m2 + " M.2 slots with one in use"]
          : (m2 !== null ? ["All " + m2 + " M.2 slot" + (m2 === 1 ? " is" : "s are") + " in use, so this replaces the current drive"]
                         : ["M.2 slot count is not recorded for this board \u2014 check before buying a second drive"]),
        description: freeSlot
          ? "Adding a drive keeps the current one, giving " + ((ssd.tb || 0) + (addTarget.it.tb || 0)) + "TB total."
          : "Games have grown; a larger drive is the practical fix once slots are full."
      });
    }
  }

  /* ---------- PSU: only as support for a planned GPU, never on size alone ---------- */
  if (!ownedMap.psu && gpuBest && psu) {
    var trialPsu = Object.assign({}, s); trialPsu.gpu = CAT.gpu.indexOf(gpuBest.it);
    var need = neededPSU(trialPsu, CAT);
    if ((psu.w || 0) < need) {
      var pf = choosePsu(trialPsu, CAT, {}, {}, Infinity);
      if (pf && Number.isFinite(buyPrice(pf.it))) {
        step({
          stage: "OPTIONAL", category: "PSU", title: "Power supply, only if you take the GPU step",
          currentPart: psu.n, targetPart: pf.it.n,
          currentPrice: buyPrice(psu) || 0, targetPrice: buyPrice(pf.it),
          additionalCost: Math.max(0, buyPrice(pf.it) - (buyPrice(psu) || 0)),
          confidence: conf(pf.it),
          requirements: ["Needed only alongside the " + gpuBest.it.n + " upgrade above"],
          description: "The current unit is fine for the build as it stands. It only becomes the limit if the graphics card changes."
        });
      }
    }
  }

  /* Order by stage, then keep it short. */
  var rank = { NEXT: 0, LATER: 1, PLATFORM: 2, OPTIONAL: 3 };
  out.sort(function(a, b){ return (rank[a.stage] - rank[b.stage]) || (b.additionalCost - a.additionalCost); });
  return out.slice(0, 5);
}


/* What to expect, by kind of use. The game levels come from published tests of 11 new games at top settings without upscaling: cards near
   68 on the gaming index average about 60 frames a second at 1080p, near 100 at 1440p and near 175 at 4K. No figure here is a test of this PC. */
var AAA_LEVEL={1080:68,1440:100,2160:175};
function gameOutlook(cpu,gpu,ram,r){
  var w=workloadFor("aaa",r),x=gamingIndex(cpu,gpu,ram,w)/AAA_LEVEL[r];
  return x>=1.5?["Very good","Top settings with frames to spare in most new games."]:x>=1?["Good","Top settings in most new games."]:x>=0.72?["Fair","High settings, with a few turned down in heavy games."]:x>=0.5?["Limited","Medium settings, or use upscaling (DLSS, FSR or XeSS)."]:["Weak","Not a good match for new games at this resolution."];
}
function buildOutlook(s,CAT){
  var cpu=CAT.cpu[s.cpu],gpu=CAT.gpu[s.gpu],ram=CAT.ram[s.ram],board=CAT.mobo[s.mobo],psu=CAT.psu[s.psu],rows=[];
  if(!cpu||!gpu||!ram||!board||!psu)return rows;
  [1080,1440,2160].forEach(function(r){var o=gameOutlook(cpu,gpu,ram,r);rows.push(["New games, "+(r===2160?"4K":r+"p"),o[0],o[1]]);});
  var top=CAT.cpu.reduce(function(m,c){return Math.max(m,c.pi||0);},1),part=Math.round((cpu.pi||0)/top*100/5)*5;
  rows.push(["Fast esports games",part>=80?"Very good":part>=65?"Good":part>=45?"Fair":"Limited","The processor sets the pace in these. This one reaches about "+part+"% of the fastest gaming processor."+(ramSticksCount(ram)===1?" A second memory stick would help here.":"")]);
  var r=benchRow("desk",benchData().parts[cpu.id]);
  rows.push(["CPU rendering",!r?"Not measured":!r.rank?"Not ranked":r.rank<=r.of*0.2?"Very good":r.rank<=r.of*0.45?"Good":r.rank<=r.of*0.7?"Fair":"Limited",!r?"There are no public results for this processor.":!r.rank?"Blender median "+benchScore(r.score)+" from "+runCount(r)+(r.ver?" on "+benchVersion(r)+", which can't be ranked against the others.":". Too few to rank it."):"Blender median "+benchScore(r.score)+", number "+r.rank+" of "+r.of+" desktop processors. Measured in "+runCount(r)+" by Blender users."]);
  var next=[];if(SOCKET_FUTURE[cpu.socket])next.push("AMD has promised new processors for this socket until 2029");else next.push("no newer processors are coming for this socket");
  if(Number.isFinite(board.dimmSlots)&&ramSticksCount(ram)&&ramSticksCount(ram)<board.dimmSlots)next.push((board.dimmSlots-ramSticksCount(ram))+" memory slot"+(board.dimmSlots-ramSticksCount(ram)===1?"":"s")+" free");
  if(board.m2>=2)next.push((board.m2-1)+" drive slot"+(board.m2===2?"":"s")+" free");
  var room=psu.w-neededPSU(s,CAT);if(room>=100)next.push(room+"W spare in the supply");
  var score=(SOCKET_FUTURE[cpu.socket]?2:0)+(board.m2>=2?1:0)+(room>=100?1:0);
  rows.push(["Upgrades later",score>=3?"Very good":score>=2?"Good":score>=1?"Fair":"Limited",next.join(", ").replace(/^./,function(c){return c.toUpperCase();})+"."]);
  var draw=(cpu.tdpPeak||cpu.tdpBase||0)+(gpu.tdp||0)+90;
  rows.push(["Power use","About "+draw+"W","The most this PC should draw under full load. For a UPS, look for at least "+(Math.ceil(draw*1.2/0.6/100)*100).toLocaleString("en-IN")+"VA."]);
  return rows;
}


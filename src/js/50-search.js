function parseSearchBudget(query) {
  var lakh = query.match(/(?:under|below|up to)\s*(?:₹|rs\.?\s*)?(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|l)\b/i)||query.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|l)\b/i);
  if (lakh) return Math.round(Number(lakh[1]) * 100000);
  var thousand = query.match(/(?:under|below|up to)\s*(?:₹|rs\.?\s*)?(\d+(?:\.\d+)?)\s*k\b/i)||query.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)\s*k\b/i);
  return thousand ? Math.round(Number(thousand[1]) * 1000) : null;
}

function searchSite(query, LAPTOPS, CAT, actions) {
  if (!query || query.trim().length < 2) return [];

  var q = query.toLowerCase().trim();
  var cap = parseSearchBudget(q);
  var out = [];
  function add(kind, title, action) { out.push({kind: kind, title: title, action: action}); }

  var guideMatches = [
    [/monitor|oled|ips|\bva\b|hdr|refresh/, "g-monitor", "Monitors & display panels"],
    [/motherboard|socket|chipset|am5|b850|x870|b860|z890/, "g-mobo", "Motherboard guide"],
    [/\bcpu\b|processor|x3d/, "g-cpu", "CPU guide"],
    [/\bgpu\b|graphics|rtx|radeon|vram/, "g-gpu", "GPU guide"],
    [/\bram\b|memory|32gb|ddr5/, "g-ram", "RAM guide"],
    [/ssd|storage|nvme|gen4/, "g-ssd", "Storage guide"],
    [/psu|power supply|12v-2x6|atx 3/, "g-psu", "Power supply guide"],
    [/case|desktop cooling|case airflow|cpu cooler/, "g-case", "Case, cooling & airflow guide"],
    [/laptop|notebook|battery|charger|hinge|keyboard|touchpad|webcam|laptop cooling|laptop airflow|thermal throttling/, "g-laptop", "How to choose a laptop"],
    /* Naming-guide search terms (§70). Kept as one expression so every suffix, tier and
       platform keyword jumps straight to the naming chapter. */
    [/\bk\b|\bf\b|\bkf\b|\bks\b|core ultra|series 3|\bx7\b|\bx9\b|suffix|naming|model name|how to read/, "g-naming", "How to read CPU & GPU names"],
    [/x3d2|x3d|ryzen x\b|ryzen g\b|\bxt\b|\bxtx\b|\bgre\b|\bti\b|super|ti super/, "g-naming", "CPU & GPU suffixes explained"],
    [/laptop gpu|\btgp\b|max-q|ryzen ai|\bhx\b|\bhs\b|\bnpu\b|tops/, "g-naming", "Laptop CPU & GPU naming"],
    [/snapdragon|x2 elite|elite extreme|oryon|adreno|hexagon|arm64|windows on arm|x86/, "g-naming", "Snapdragon X & Windows on ARM"],
    [/apple|\bm5\b|m5 pro|m5 max|m-series|ultra|unified memory|neural engine|macbook/, "g-naming", "Apple silicon naming"]
  ];
  guideMatches.forEach(function(match) {
    if (match[0].test(q)) add("Guide", match[2], function() { actions.openGuide(match[1]); });
  });

  if (q.length > 2) gamesData().games.filter(function(g) { return g.name.toLowerCase().indexOf(q) >= 0; }).slice(0, 2).forEach(function(g) {
    add("Game check", g.name, function() { GM.ready = true; if (!GM.cpu) gameFromBuild(); GM.game = g.id; LAB_VIEW = "games"; actions.switchTab("benchmarks"); setLabView("games"); });
  });

  var targetRes = q.indexOf("4k") >= 0 ? 2160 : q.indexOf("1440") >= 0 ? 1440 : q.indexOf("1080") >= 0 ? 1080 : null;
  if (targetRes) {
    add("Desktop preset", (targetRes === 2160 ? "4K" : targetRes + "p") + " desktop" + (cap ? " under " + fmt(cap) : ""), function() {
      if (cap) actions.setDesktopBudget(cap);
      actions.setDesktopRes(targetRes);
      actions.switchTab("build");
    });
  }

  if (q.indexOf("am5") >= 0 && /wifi|wi-fi/.test(q)) {
    var cpuIndex = CAT.cpu.findIndex(function(item) { return item.socket === "AM5" && item.status === "CURRENT" && componentPrice(item) !== null; });
    var boardIndex = CAT.mobo.findIndex(function(item) { return item.socket === "AM5" && item.wifi && item.bluetooth && item.status === "CURRENT" && componentPrice(item) !== null; });
    if (cpuIndex >= 0 && boardIndex >= 0) {
      add("Desktop preset", "Current AM5 build with Wi-Fi + Bluetooth", function() {
        actions.selectDesktopPart("cpu", cpuIndex);
        actions.selectDesktopPart("mobo", boardIndex);
        actions.setWifiReq(true);
        actions.switchTab("build");
      });
    }
  }

  var cleaned = q.replace(/(?:under|below|up to)\s*(?:₹|rs\.?\s*)?\d+(?:\.\d+)?\s*(?:lakh|lakhs|lac|l|k)\b/g, "").trim();
  if (!/\blaptops?\b/.test(q) && !/^(oled|ips|va)$/.test(q)) {
    Object.keys(CAT).forEach(function(category) {
      CAT[category].forEach(function(item, index) {
        var itemPrice = componentPrice(item);
        if (cap && (itemPrice === null || itemPrice > cap)) return;
        var text = (item.n + " " + (item.chipset || "") + " " + (item.socket || "") + " " + (item.status || "")).toLowerCase();
        var terms = cleaned.split(/\s+/).filter(function(word) { return word && !/^(pc|build|desktop)$/.test(word); });
        if (terms.length && terms.every(function(word) { return text.indexOf(word) >= 0; })) {
          /* Section 12 says an estimate must never read like a checked retailer price, but
             search printed representative estimates as bare prices (RTX 5070 at Rs 72,000). */
          add("Desktop part \u00b7 " + (item.status || ""), item.n + " \u00b7 " + (itemPrice === null ? "No price today" : estMoney(itemPrice, partIsEst(item))), function() {
            actions.selectDesktopPart(category, index);
            actions.switchTab("build");
          });
        }
      });
    });
  }

  var laptopTerms = cleaned.split(/\s+/).filter(function(word) { return word && !/^(gaming|student|laptop|laptops)$/.test(word); });
  LAPTOPS.forEach(function(laptop) {
    /* laptopBuyPrice() is THE laptop price (§4/§47) -- the finder, cards, modal and compare
       all use it. priceOf() follows a different freshness rule, so search results said
       "PRICE NOT VERIFIED" for laptops the finder was showing with a price. */
    var price = laptopBuyPrice(laptop);
    var text = (laptop.brand + " " + laptop.family + " " + laptop.modelName + " " + laptop.pn + " " + laptop.cpu + " " + laptop.gpu + " " + (laptop.oled ? "oled" : "") + " " + (laptop.usb4 ? "usb4" : "") + " " + (laptop.categoryTags || []).join(" ")).toLowerCase();
    if (cap && (price === null || price > cap)) return;
    if (q === "va" && !/\bva\b/i.test(laptop.panelType || "")) return;
    if (q === "ips" && !/ips/i.test(laptop.panelType || "")) return;
    if (q === "oled" && !laptop.oled) return;
    if (q.indexOf("gaming") >= 0 && !/(RTX|Radeon RX|Arc A)/i.test(laptop.gpu || "")) return;
    if (q.indexOf("student") >= 0 && !(laptop.categoryTags || []).includes("Students")) return;
    if (!laptopTerms.length || laptopTerms.every(function(word) { return text.indexOf(word) >= 0; })) {
      add("Laptop \u00b7 " + laptopMoney(laptop), laptop.modelName + " \u00b7 " + safeText(laptop.pn), function() {
        actions.switchTab("laptop");
        actions.openLaptop(laptop.id);
      });
    }
  });

  if ((q.indexOf("student laptop") >= 0 || q === "student laptop") && !out.some(function(item) { return item.kind.indexOf("Laptop") === 0; })) {
    add("Laptop finder", "Student laptops" + (cap ? " under " + fmt(cap) : ""), function() {
      if (cap) actions.setLaptopBudget(cap);
      actions.switchTab("laptop");
    });
  }
  return out.slice(0, 10);
}


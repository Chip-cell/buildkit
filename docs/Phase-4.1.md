# BuildKit Phase 4.1 | Preview and evidence report

Open BuildKit-Phase-4.1.html locally and choose Performance Lab. A URL ending in #benchmarks opens Compare. A comparison or profile link stores model names, hardware family, mode and scoring metric. Local links require the same file location. This review copy is unpublished.

## Coverage

The preview contains 961 CPU profiles and 193 graphics profiles. There are 1,151 distinct category and chip keys across 1,154 selectable entries. Three additional desktop GPU memory variants share chip measurements. Counts below are selectable entries, so the shared tests are counted on each applicable variant. Prices are verified catalogue snapshots in India. Mobile and integrated rows refer to a whole laptop.

| Category | Profiles | Blender any version | Rated rendering | Verified ₹ | Release dates | Game index | RT index | Cyberpunk Ultra |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop CPU |411|409|199|19|229|18|0|0|
| Laptop CPU |550|550|219|119|202|0|0|0|
| Desktop GPU |70|69|58|11|59|18|18|0|
| Laptop GPU |74|69|31|11|0|0|0|5|
| Integrated |49|49|39|8|0|0|0|0|

The last column counts the separate laptop 1080p Ultra series. The gaming panel also includes other reviewer results. The first two index columns are calculated from published test gaps. Neither is measured FPS.

| Category | Aztec 1080p | 1440p | 4K | Video composition | Tone mapping | Face detection | Ocean simulation |
|---|---:|---:|---:|---:|---:|---:|---:|
| Desktop CPU |0|0|0|50|0|53|0|
| Laptop CPU |0|0|0|50|0|53|0|
| Desktop GPU |61|60|60|38|27|36|58|
| Laptop GPU |28|29|29|10|0|9|18|
| Integrated |7|7|6|1|3|1|3|

## Sources and rights

- [Kishonti Ltd © 2005–2025](https://github.com/Kishonti-Opensource/GFXBench_and_CompuBench_results/tree/14d729da77fa2d552842103470c0218205587c78) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). BuildKit filtered Windows rows, matched chips, excluded ambiguous repeated device matches and retained 680 source medians on 217 chip keys. GFXBench 5.0 DX12 uses offscreen median FPS, Normal at 1080p and High at 1440p and 4K. CompuBench 1.5 and 2.0 OpenCL use the archive’s raw median units. These synthetic workloads do not measure game FPS or video encoding. Sample distributions are unknown.
- [InnoReviews exports](https://innoreviews.com/data) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Matched 489 dates to canonical device keys. No proprietary scores or rankings imported.
- [Blender Open Data](https://opendata.blender.org/download/) under CC0. Phase 4 supplied 155,020 runs before cleaning and 1,143 chip summaries. One version per chip. The median uses the sum of three scenes. Duplicate and severely low runs are filtered by scripts/summarise-blender.cjs. The middle half of runs describes spread, not a confidence interval. The lab requires at least five runs of 4.5.0 to rate rendering. Other versions remain visible as raw results.
- Phase 4 supplied 70 Notebookcheck test rows in 13 review groups covering 18 chips and five individual laptop readings. These are attributed in data/game-tests-2026-12-25.json. No new reviewer scrape or republication licence was obtained. Confirm reuse rights before public release. Test settings, sample counts and exact game versions vary. FPS differences in the game panel stay within the same review group. The Cyberpunk laptop series pools native 1080p Ultra reports with unreported patch versions, so it is indicative. Manufacturer targets for seven games remain in Game Check. No modelled FPS was added.
- BuildKit’s existing rounded desktop indices use [CPU](https://www.tomshardware.com/reviews/cpu-hierarchy,4312.html) and [GPU](https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html) test gaps. Untested gaming estimates remain in the prior explorer and builder, outside the new ratings. Pricing, history, model specifications and compatibility come from the existing catalogue. Eight enriched chip records link to AMD or NVIDIA in data/lab41/specs.json.

## Investigated but unavailable

No numerical scores were imported from [Geekbench 6](https://www.geekbench.com/editions/), [Cinebench 2024 or R23](https://www.maxon.net/en/legal/eula), [PassMark CPU Mark](https://www.passmark.com/services/market-analysis.php) or [3DMark](https://benchmarks.ul.com/3dmark) Time Spy, Port Royal or Steel Nomad. The accessible rankings did not establish permission for the underlying results. The InnoReviews export excludes the raw third-party scores. Community compilations including [Cinebench scores](https://github.com/sp00n/cinebench_scores) and [laptop CPU results](https://github.com/pierre-haessig/notebook-cpu-performance) did not resolve upstream rights.

[OpenBenchmarking](https://openbenchmarking.org/tests) provides test definitions, but no permission-cleared matched results were established here for compression, decompression, compilation or video encoding. A [modelled game dataset](https://github.com/emilioagustin83/pc-game-fps-dataset) was excluded. No NanoReview scores or code were used.

## Reproducing ratings

BK-2026.12-r1 freezes one ceiling per category and metric in data/lab41/reference.json. Each eligible test has 100% weight for its own rating. Divide raw throughput by the frozen maximum, multiply by 100 and cap at 100. A reference pool needs five entries. No universal composite. For a pair, the difference is 100 × (second ÷ first − 1). Relative bars set the first result to 100%. A rendering lead requires eligible medians more than 5% apart, non-overlapping middle ranges of positive width and medium or high confidence for each. High requires at least 50 runs with relative spread up to 25%. Medium requires 50 runs or 15 with spread up to 45%. These are conservative display rules, without a claim of statistical significance.

Value uses q = category score ÷ 100 × reference budget ÷ verified price, then 100 × q ÷ (1 + q). Reference budgets are ₹20,000 for desktop CPUs, ₹40,000 for desktop GPUs, ₹1,00,000 for laptop GPUs and ₹75,000 for other laptop comparisons. Raw throughput per ₹1,000 and desktop cost per measured FPS are separate. The reference file stays unchanged during normal price updates.

## Limits and next steps

- Detailed specifications are sparse outside the eight enriched records. Device icons are generic. Chip data cannot determine the dimensions or cooling of an unverified board. Dates and prices are snapshots. Motherboard, memory and cooling changes are proposed only when the solver finds a viable combination. Verify warnings before purchase.
- The workload selector can make a positive purchase recommendation for a compatible two-part desktop rendering comparison. Other workloads abstain pending matched evidence. There is no general single-core, multi-core, energy efficiency, productivity, content creation or resolution-wide gaming score. Unsupported settings are disabled. A missing number never means zero.
- No public usage analytics were available. Featured comparisons are curated. Recent comparisons and category preference are saved on the device. Zoom expands to the viewport inside the dialog. Browser and operating system chrome may remain visible.
- The split build fetches the detailed scores with laptop data and caches joined rows in memory. History loads separately. The offline preview embeds its data and 3D assets. No backend or deployment changes are required.

## Build and refresh

Run from the source archive root with Node, npm and Python 3 installed.

1. Run `npm install`, then `npm run build` for the split site or `node scripts/build-site.cjs --standalone BuildKit-Phase-4.1.html` for the portable preview.
2. Run `python3 scripts/import-lab41.py .lab-cache` with a fresh cache for updated source CSVs. The Kishonti revision is pinned. Check release dates, model matches and upstream terms before replacing a snapshot. Run `python3 scripts/check-kishonti.py .lab-cache` and `node scripts/validate-lab41.cjs`. The import uses existing Blender device identities. See scripts/summarise-blender.cjs for the Blender input format.
3. To deliberately change scoring baselines run `node scripts/reference-lab41.cjs NEW_VERSION` after archiving the old snapshot. This step changes comparability. Rebuild and rerun validation after any data edit.
4. Run `npm test`. For browser QA install playwright-core and its matching Chromium. Run each .cjs in scripts/lab41-tests with the standalone file path as the first argument. QA writes screenshots in the working directory.

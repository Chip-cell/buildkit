# BuildKit platform upgrade: gap analysis, plan and limits

Written 24 December 2026, updated 26 December. Phases 1 to 3 are approved. New work goes on its own branch until the owner approves it.

## Where the site stood

| Area | What worked | What was wrong or missing |
|---|---|---|
| PC recommendations | Always returned a build inside the budget | One answer per budget. Around 1,000 lines of repair rules disagreed with each other. The ₹1 lakh build used one memory stick when two cost ₹200 less |
| Part prices | 39 prices read on store pages | 132 "est." prices came from a formula and were never seen in a store. Some confirmed prices were thrown out for looking odd. An RTX 5060 was listed at est. ₹32,500 when stores ask ₹55,866 or more |
| Compatibility | Socket, memory type and size checks | Unknown facts could pass. The motherboard power check had been switched off by a duplicate definition |
| Benchmarks | 660 processors, Blender data | Scores mixed Blender versions (5.3 scores about 10% above 5.2 on NVIDIA). RTX 3080 Ti laptops ranged from 222 to 3,351 because of low-power runs. No desktop graphics cards |
| Laptop scores | Chip scores on each laptop | Could be read as a test of that exact laptop |
| Comparison | Three systems | Long native menus with 1,129 entries. The desktop build joined every comparison. No sharing, no way to hide matching rows |
| Gaming frame rates | None shown | No source with permission to republish |
| Price history and alerts | A few dated prices per product | No scheduled checks, no alerts, few second stores |
| Accounts, community, analytics | None | Needs a server. The site is static files on GitHub Pages |

## Done on this branch: phase 1

- **Build engine replaced.** Three builds per budget: Maximum performance, Balanced, Upgradeable. It compares every complete, compatible set of parts that has a confirmed price. It explains each choice and what each choice beat.
- **Own parts and other costs.** Parts the reader owns cost nothing. Money for a monitor, desk items and a UPS can be set aside first.
- **Compatibility.** Three answers: Compatible, Incompatible, Requires verification. A missing fact always gives the third.
- **Prices.** 143 calculated estimates removed. 71 parts have a price read on a store page. A price read on a store page is never thrown out for looking odd. Both stores' prices show where two stores sell a part.
- **Performance Lab.** Laptop and desktop processors, laptop, desktop and built-in graphics. Up to four chips side by side, search, brand and generation filters, speed per ₹1,000 and per watt, a price against speed chart, share links, and what each score means.
- **Exact versions.** Each score uses one Blender version. Copies are removed, runs under 40% of the middle result are left out and counted, and every score has a confidence level. A chip with fewer than five runs keeps its score: it shows the run count, says low confidence and gets no rank. Ranks need five runs on Blender 4.5.0.
- **Laptop wording.** Scores are labelled as chip averages. Two laptops with one chip show the same score, their own power limits, and a note that nobody tested those exact machines.
- **Comparison page.** Up to four systems, searchable pickers, "Only show what is different", best values marked only when every value is known, score bars, what the extra money buys, share link and download.
- **Guide.** The ₹1 lakh PC guide now matches the builder, and a test keeps them matched.

## Done on this branch: phase 2

- **Game check.** In the Performance Lab, under "Game check", and from "Check a game with this PC" in the builder. Pick a processor, a graphics card, memory and one or two sticks, a game, resolution, settings, ray tracing, upscaling and frame generation. BuildKit shows the frame rate targets the game's maker publishes and whether each chosen part is level with the part the maker lists.
- **What the numbers are.** 35 targets in 7 games: Cyberpunk 2077, VALORANT, Forza Horizon 6, Battlefield 6, Assassin's Creed Shadows, God of War Ragnarök and Ghost of Tsushima. Each links to its source. BuildKit never works out a frame rate. Native, upscaled and frame generation targets have separate lists, and a fourth list holds targets where the maker does not say.
- **No data.** Counter-Strike 2, Fortnite, Red Dead Redemption 2, Forza Horizon 5 and GTA V say "Not enough data", and point to the ranking that helps most.
- **Laptops are kept apart.** A laptop chip is never compared with the desktop card of the same name. For RTX 5050 and RTX 5060 laptops the page quotes Notebookcheck's averages in Cyberpunk 2077 with a link: 22 laptops with the RTX 5060 ran from 68 to 100 frames a second.
- **Laptop speed details.** Every laptop lists what can change its speed: graphics power where known, small graphics memory, and by name what is not on record (power limits, MUX switch, memory sticks, long sessions). Watts are never turned into speed.
- **Rankings and filters.** Speed per ₹1,000 for laptop chips, using the cheapest laptop at a confirmed price. New filters for graphics memory and rated power. The generation list names the chip design where the name settles it.
- **Cheaper alternatives.** The suggestion in a laptop's window now has to have the same kind of graphics, at least 85% of the chip scores and as much memory. It used to be the next price down.

### How the game check decides

1. Your parts and the maker's parts both have a level on the gaming index (RTX 5060 = 100). Parts in the catalogue use the catalogue's level.
2. Older parts have an estimated level. Cards were placed between cards that already had one, using their order and gaps in Tom's Hardware's older-card table. Processors were placed next to catalogue processors by design. The RTX 3070 was not in the table rows read, so it sits between the RTX 3060 Ti and RTX 3080.
3. "Covered" needs a clear lead: 3% for tested parts, 8% for estimated cards, 10% for estimated processors. Inside that margin the answer is "About level".
4. Cards are compared with the maker's card of the same brand first. With ray tracing or frame generation on, only with the same brand.
5. Matching the slower of the maker's two processors is enough. One memory stick takes 11% off the processor.
6. Confidence is Medium at best, because a maker's target is not a test of the reader's PC.

## Done on this branch: phase 3

See [phase-3.md](phase-3.md) for the changelog, the test results, the known limitations and the recommendations. [architecture.md](architecture.md) covers how the site is put together and what each later feature needs.

## Plan

**Phase 4.** Regular price readings and alerts, BuildKit's own game tests, a page for each laptop and part, accounts and saved builds on every device, then community builds.

The 3D PC was made separately and is now on the homepage and in the PC builder: see [3d-slot.md](3d-slot.md).

## Needs a decision or permission

| What | Why it is blocked | What would unblock it |
|---|---|---|
| Measured frame rates per game | Reviewers own their results. The game check shows makers' targets, and short quotes from Notebookcheck with a link, which its contact page allows. It may not copy more | Written permission from a reviewer, or BuildKit's own tests |
| Geekbench scores | Geekbench's terms do not allow copying | Written permission. The site links to its pages until then |
| 3DMark | No permission found to copy its averages. UL gives reviewers free licences on request | Ask UL.BenchmarkPress@ul.com, then run tests |
| PugetBench | A licence is required for commercial or press use, listed at $2,000 | Licence, plus permission to show database results |
| Cinebench | Maxon runs no open results database, and the 2026 version cannot be compared with older ones | BuildKit's own tests |
| Accounts, alerts, community | Need a server, a privacy policy and a monthly cost | A choice of service and a budget |
| Laptop photos | Photos on store and maker sites are not ours to use | Maker press kits or an affiliate programme that allows it |
| Automatic price checks | Some stores block automated reading, and that is respected | Affiliate feeds or store permission |

## Assumptions

- The gaming index sets an RTX 5060 at 100 for cards and a Ryzen 5 9600X at 100 for processors. It follows the order and gaps in Tom's Hardware tests (graphics cards June 2026, processors October 2026). It is rounded, never shown as a frame rate, and parts without a test are marked as estimates.
- Blender's test favours NVIDIA, so it never ranks NVIDIA against another brand for games.
- "Good" for new games means about 60 frames a second on average at top settings in those published tests, for a card of that level.
- Prices were read on 24 December 2026 and can change at any time.

## Known limits

- No complete PC with confirmed prices costs less than about ₹53,300. Budgets below that say so and show the nearest build.
- The RTX 5090 was out of stock, so the most expensive builds stop at the RTX 5080.
- 1,043 laptops have a processor score, up from 934 on the live site. 488 chips have fewer than five runs, so their scores are rough guides. They never decide which parts the builder picks.
- The ASUS Zenbook A14 with the Snapdragon X2E-88-100 has no score. Its runs were in Blender's data on 23 December and not on 24 December.
- Blender's site asks automated tools not to use the search address these runs were read from. The data itself is free to reuse (CC0). The next refresh should use the download file Blender publishes for this.
- Makers' targets are not measurements, and makers often list faster parts than a target needs. A processor can be "Below the list" and still run the game well.
- Three target tables were read on news sites that copied them: Forza Horizon 6, Battlefield 6 and Ghost of Tsushima. Battlefield 6's 144 frames a second target is left out, because sources disagree on its settings.
- No maker publishes 1% lows or a range, so the page says so.
- 77 of the 282 laptops with their own graphics chip have a known graphics power limit, and 19 a known graphics switch. Most of the rest are sold on Flipkart, where neither is listed. No laptop has cooling or processor power on record.
- 138 parts have no price today and stay out of recommendations.
- 26 laptop records have a model number or processor that needs review. They cannot be recommended.
- Motherboard power delivery is judged from the board's class. There is no measured test behind it, so demanding processors get "Requires verification".
- No automated security scan has been run. The scanner needs an API key that is not set up.

## Tests

`node scripts/check-site.cjs` covers 432 builds from ₹30,000 to ₹5,00,000, laptop suggestions from ₹40,000 to ₹2,50,000, price evidence, benchmark versions, compatibility answers, comparisons and the game check. It fails if the page ever shows a frame rate that is not in the source file. The rendered site was checked at 320, 390, 820, 1024 and 1280 pixels in light and dark, with the main flows run on phone and computer sizes.

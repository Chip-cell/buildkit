# Phase 3: what changed, what was tested, what is missing

26 December 2026. Approved for publishing on the same day.

## Changelog

### Performance Lab

- Every number now carries a label: **Measured**, **Calculated**, **Estimate** or **Maker's list**. Each list holds one kind only.
- Desktop processors are compared with a processor. The Ryzen 5 9600X is 100, and the RTX 5060 is no longer their baseline. Cards use the RTX 5060. The baseline is marked on every bar.
- New lists: ray tracing (18 cards), efficiency for processors (44) and cards (33), Cyberpunk 2077 frame rates of laptop chips (5), and single-core (links to Geekbench only, because its scores may not be copied).
- Game check shows what reviewers measured, below the maker's targets and never mixed with them. There are 13 tests with 70 settings in eight games: CS2, GTA V, Red Dead Redemption 2, Forza Horizon 5 and 6, Cyberpunk 2077, Battlefield 6 and Assassin's Creed Shadows.
- Each test shows the average, the 1% low where there is one, resolution, settings, upscaling, frame generation, test computer, date and a link. Anything the notes don't have says "Not noted" or "Not stated".
- Eight laptops in the catalogue match a model a reviewer tested. They show that result, apart from the chip's average.

### Laptops

- 42 laptops corrected from makers' sheets. Graphics power is now known for 77 of 282 laptops with their own graphics chip, up from 43. Memory slots are known for 40, and the graphics switch for 19.
- Ten new filters: graphics chip, graphics memory, graphics power, processor, screen type, brightness, colour range, battery, weight and upgrades. A laptop with a missing fact never counts as a match. The page says how many were left out and can show them.
- Value is ranked for one use at a time: games (34 laptops, measured frame rates), video export (471), 3D work (100), study and office (102, a fixed list of needs). Blender no longer stands in for games.
- The ASUS Vivobook 16 M1607GA-MB029WS now has its model number, its specifications from ASUS and its exact Flipkart listing.
- Price labels keep three facts apart: a price read on the store page, stock seen that day, and anything not confirmed.
- New cards: a drawing to scale from the screen size, main specifications, price history, one strength, one trade-off, compare and watch.
- Details show a price chart with every reading, what is known about speed, and what to ask the seller.

### Look and pages

- New homepage. The first screen is a working builder: move the budget and the 3D PC, the parts and the split of the money change.
- Brand colours kept: anodized teal, brushed titanium, graphite. One typeface, Archivo, served from the site.
- New **Prices** page: price changes at the same store, a watch list and saved builds.
- Charts: price against speed on the homepage, price history on laptops, and the split of the money on builds.
- Filters fold away on phones. The guides, the 404 page and the page of facts share the new look.
- The finished 3D PC is in, unchanged from the files supplied. See `3d-slot.md`.
  - Homepage: the live 3D PC is the first thing visitors see, on phones and computers. It follows the chosen build, with five ways to look at it: assembled, glass off, transparent, exploded and airflow. A still picture holds its place for the moment it needs to start.
  - PC builder: the same 3D PC at the side on computers, and a large view with the chosen parts, camera buttons, and a list where each part can be looked at alone or taken out.
  - It shows the type and usual size of each part, not the exact model. The page says so and lists what differs. BuildKit's own fit check still decides what fits.

### Under the hood

- One 5.3 MB page became separate files for the page, styles, code, parts, laptops, scores, notes and price history. File names change only when their contents change, so browsers can keep them.
- The first screen needs about 237 KB, and the laptop files follow. Before, everything arrived at once: 518 KB.
- The builder, the lower part of the homepage, notes and history wait until they are needed.
- A strict security policy: the page runs only its own script files.
- Saved items have a versioned format, ready for accounts later. See `architecture.md`.
- `data/claim-audit.csv` (12 MB) was removed. The facts page now makes that file for one laptop when asked.

## Test results

| Test | Result |
| --- | --- |
| Data, builds, prices, tests and wording (`npm test`) | All pass, including 432 builds and 1,129 laptops |
| Phase 1 and 2 browser tests, four widths, light and dark | 184 and 354 checks, all pass |
| New Phase 3 browser tests, phone and computer | 125 checks, all pass |
| The 3D PC in a browser: loading, every view, every part, broken files, no graphics support | 55 checks, all pass, with software graphics |
| Accessibility checker (axe), 19 states, phone and computer, light and dark | No issues found. A checker can't replace a person using a screen reader |
| Loading files that fail | The page says what failed and offers another try |

Loading on a simulated slow phone, middle of three runs with Lighthouse:

| | Phase 2 | Phase 3 |
| --- | --- | --- |
| Home, performance score | 60 | 99 |
| Home, first content | 3.3 s | 0.9 s |
| Home, time the page is blocked | 1.5 s | 0.1 s |
| Laptop finder opened directly, score | 55 | 75 |

The home score on a simulated computer is 100. These are simulations on one machine without a graphics chip, not tests on real phones, and they leave out the 3D PC, which starts after the page has loaded. On a phone it adds about 200 KB.

## Known limitations

- **The 3D PC has not been tried on a real budget phone.** It starts by itself on phones, so this is the first thing to check. Visitors who save data, and devices with 2GB of memory or less, get a still picture and a button.
- **3D boards exist for AM5 and LGA1700 only.** AM4 and LGA1851 builds show the closest one, and the page says so.
- **Fortnite has no numbers.** No test was found that BuildKit may show.
- **Game tests are few and some are old.** CS2 is from 2023, Forza Horizon 5 from 2021 and Red Dead Redemption 2 from 2019, on older laptop chips. Desktop tests cover the RTX 5060, plus the RX 7900 XT in CS2.
- **Notebookcheck numbers are short quotes with links.** Its contact page allows quotes up to 100 words. Written permission would be safer before adding more.
- **Laptop value for games uses one game.** Its numbers come from different months, so a gap under 10% is a tie.
- **No laptop photos.** Store and maker photos are not ours to use. The cards draw the laptop to scale instead, and have a place for licensed photos.
- **Many specifications are not published.** Graphics power is missing for 205 of 282 laptops with their own graphics chip, brightness for 947 of 1,129, weight for 930 and cooling for all.
- **28 of 44 graphics cards have no published length on record.** The 3D PC shows a usual length for them, and the page says so.
- **Price history has a few dates only**, from 15 August to 24 December. A short sale can be missed.
- **Watch lists and saved builds stay in one browser.** There are no alerts yet.
- **The finder is slower than the homepage on slow phones**, because it needs all 1,129 laptops at once.
- **No outside security scan was run.** The scanner needs an API key that is not set up.

## Recommendations for phase 4

1. **Regular price readings first.** Alerts and better history both depend on them. Affiliate feeds or store permission are the clean way.
2. **BuildKit's own game tests.** Red Dead Redemption 2, GTA V and Forza Horizon 5 have built-in benchmarks, and the test format is ready. This also fills the Fortnite gap.
3. **A page for each laptop and part**, so people can find them in search.
4. **Accounts with saved builds and alerts**, once there is a budget for a server and a privacy policy.
5. **Community builds last.** They need moderation.

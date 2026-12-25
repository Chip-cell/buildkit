# The PC in 3D

The 3D work arrives as a finished folder, `3d/`. BuildKit uses it as it is and never edits the files inside. The page code around it is in `src/js/56-pc3d.js`.

## Where it appears

- **Homepage.** The to-scale drawing comes first. On a computer with a real graphics chip, the 3D PC takes its place in a quiet moment after the page has loaded. On a phone it loads when the visitor taps **See it in 3D**. The same is true for anyone who saves data, prefers less motion, or has under 4GB of memory. The visitor can go back to the drawing at any time.
- **PC builder.** **See this PC in 3D** opens a large view with the chosen parts, five ways to look at them, camera buttons, and a list where each part can be looked at alone or taken out.

If the files fail to load, WebGL is missing, or the graphics memory is taken away, the drawing stays or comes back.

## What is loaded

| File | Size sent | When |
| --- | --- | --- |
| `3d/buildkit3d.js` | about 180 KB | The 3D view starts |
| `3d/core.json` | about 15 KB | The 3D view starts |
| `3d/parts/<name>.json` | about 1 to 4 KB each | A part of that shape is in the build |

Everything comes from the same site. No extra permission is needed in the content security policy.

## From real parts to 3D shapes

`pc3dBuild(parts)` picks the closest shape for each part and writes down, in plain words, where the 3D PC differs from the real one. The large view shows that list.

| Part | Rule |
| --- | --- |
| Case | By board size. A Lian Li O11 uses the panoramic shape. Cases with 430mm or more of card room use the full tower |
| Motherboard | By board size, memory slots and class. AM4 is shown as AM5, and LGA1851 as LGA1700. The page says so |
| Graphics card | The nearest length. If no length is published, a usual length for the card's power, and the page says so |
| Cooler | Radiator size, or the height and type of an air cooler |
| Fans | The number that comes with the case. Makers rarely say where they sit, so the places are the usual ones |

The 3D viewer has its own fit rules for its model cases. They never reach the visitor: BuildKit's own fit check uses the real sizes and is the only one that speaks.

## Updating the 3D files

1. Replace the contents of `3d/`, and keep `3d/manifest.json`, which names the script: `{ "script": "buildkit3d.js" }`.
2. Run `npm run build`, then `npm test`. The test checks that every part in the catalogue leads to a shape that exists.
3. Look at the homepage and the builder on a phone and a computer.

Without the manifest, nothing about 3D is loaded or mentioned.

## Not done in the 3D work yet

- It has not been tried on a real budget Android phone.
- Only AM5 and LGA1700 boards exist.
- There are no single-part pictures and no 1200×630 picture for shared links.

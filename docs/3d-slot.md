# The PC in 3D

The 3D work arrives as a finished folder, `3d/`. BuildKit uses it as it is and never edits the files inside. The page code around it is in `src/js/56-pc3d.js`.

## Where it appears

- **Homepage.** The live 3D PC, on phones and computers. A still picture from the same angle (`3d/hero-light.webp`, or the 480px one on phones) holds its place until the 3D runs, usually for a moment after the page has loaded.
- **Side of the PC builder**, on wide screens. The same live 3D PC moves here with the visitor and shows the chosen parts, so only one is running in the page.
- **Large view in the PC builder.** The chosen parts, five ways to look at them, camera buttons, and a list where each part can be looked at alone or taken out. On a phone the homepage one is closed first and starts again later, so a phone holds one 3D scene at a time.

It does not start by itself for a visitor who saves data, on a device with 2GB of memory or less, or without a real graphics chip. They see the still picture and a button. The still shows a typical PC and the page says so.

If a file fails to load or WebGL is missing, the still picture stays. If the graphics memory is taken away, the 3D PC starts again, up to three times.

## What is loaded

| File | Size sent | When |
| --- | --- | --- |
| `3d/hero-light-480.webp` or `3d/hero-light.webp` | 23 KB or 84 KB | With the page |
| `3d/buildkit3d.js` | about 180 KB | Right after the page has loaded |
| `3d/core.json` | about 15 KB | Right after the page has loaded |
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

Without the manifest, only the still picture is shown.

## Not done in the 3D work yet

- It has not been tried on a real budget Android phone.
- Only AM5 and LGA1700 boards exist.
- There are no single-part pictures and no 1200×630 picture for shared links.

# BuildKit

A desktop builder, laptop finder and Performance Lab for India, served by GitHub Pages at https://www.buildkit.co.in/.

## Work on the site

You need Node.js 22 or newer.

```sh
npm install      # once: esbuild, which makes the files small
npm run update   # apply the dated data files to the catalogue, then build
npm run build    # src/ + data/catalogue/  ->  index.html + assets/
npm test         # checks on data, builds, prices, tests and wording
```

Edit `src/` and `data/`, never `index.html` or `assets/` by hand. Serve the folder with any static server to look at it. For one file that opens without a server: `node scripts/build-site.cjs --standalone preview.html`.

- `docs/architecture.md`: how the parts fit together, saved items, and what the next features need.
- `docs/3d-slot.md`: how the finished 3D work in `3d/` is used on the homepage and in the PC builder.
- `docs/platform-upgrade.md`: the plan, the changes in each phase, the assumptions and the known limits.

## Data

- `data/catalogue/` is the source of truth. The dated files beside it record what was read on that day, and `scripts/update-catalogue.cjs` applies them. Running it twice changes nothing.
- A price counts as confirmed only when it was read on the store's own page for that exact product. Anything else says `est.` or shows no price.
- Blender scores come from `node scripts/summarise-blender.cjs <runs.json> <YYYY-MM-DD>`. One score never mixes versions.
- Reviewer tests are in `data/game-tests-*.json`. Notebookcheck allows short quotes with a link, so keep each page to a few numbers and never copy a full table. Record only what the page says.
- `data/ray-tracing-index-*.json` and `data/performance-index-*.json` hold rounded indexes, not copied results.
- `data/photos.json` may hold licensed laptop photos: `{"laptop id":{"src":"assets/photos/x.webp","w":1200,"h":800,"credit":"…","license":"…","sourceUrl":"https://…"}}`. The build refuses a photo without a licence.
- `python3 scripts/build_guides.py` rebuilds the guides. `node scripts/audit-claims.cjs` rebuilds the list behind `audit.html`.

## Before publishing

Run `npm test`, look at the pages on a phone and a computer in light and dark, and get the owner's approval.

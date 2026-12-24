# How BuildKit is put together, and where it can grow

## Today

| Folder | What it holds |
| --- | --- |
| `data/catalogue/` | Parts, laptops, prices and scores, one record on each line. This is the source of truth |
| `data/*.json` with a date | What was read on that day: prices, corrections, tests. `scripts/update-catalogue.cjs` applies them |
| `src/` | The page, the styles and the code |
| `assets/` | Built files. Names carry a hash of the contents, so browsers can keep them |
| `scripts/` | Build, update and checks |

The page starts with the parts file. Laptops and scores follow in a quiet moment, or at once when a visitor opens something that needs them. Notes, evidence and price history load when they are asked for.

## Saved items

`BKStore` in `src/js/35-finder.js` keeps one list in the visitor's browser under `bk-saved`:

```json
{ "v": 1, "items": [
  { "type": "laptop", "id": "lap_…", "name": "…", "price": 84990, "at": "2026-12-25" },
  { "type": "build", "id": "b1x2y3", "name": "…", "price": 99071, "at": "2026-12-25", "parts": { "cpu": "cpu_…" }, "data": { "budget": 100000, "uc": "aaa", "res": 1080 } }
] }
```

- `price` and `at` are what the visitor saw when they saved it. Today's price is always read from the catalogue.
- A build keeps part ids, never copies of the parts, so prices and checks stay current.
- `v` changes when the shape changes.

## Next steps, and what each one needs

| Feature | What is ready | What it still needs |
| --- | --- | --- |
| Saved builds and wishlist on every device | Item shape, version number, one place that loads and saves | Sign-in, a database, and rules so people can read only their own items |
| Price alerts | "Then and now" comparison, price history for each store | Regular price readings, a target price on each item, email or push with consent, a way to stop |
| Community builds | Share links with part ids, checks that run on any set of parts | Accounts, moderation, reporting, and a public page for each build |
| A page for each part and laptop | Stable ids, prices, history, tests and sources for each record | A build step that writes one small page for each record with money and stock facts for search engines |
| Prices from more stores | Offers are a list for each product, history is kept for each store | Store permission or a feed. A price may only be used when it matches the exact product |
| BuildKit's own tests | Test format in `data/game-tests-*.json` with place, setting, average, 1% low, power and source | A test plan and a computer to run it. Red Dead Redemption 2, GTA V and Forza Horizon 5 have built-in benchmarks |

## Rules that must survive any change

- A number has a source and a kind: measured, calculated, estimate, or the maker's list. Kinds never share a list.
- Unknown stays unknown. It is never treated as a match, a fit or a zero.
- A price is called in stock only when the store page showed that price and stock.
- Keys and passwords never go in `src/`, `data/` or `assets/`. Anything that needs a secret runs on a server.

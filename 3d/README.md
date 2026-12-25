# BuildKit 3D

Interactive PC for the BuildKit site. Everything is served from this folder. It makes no request to any other website.

## Plug it in

```html
<div id="pc" style="height:520px"></div>
<script src="/3d/buildkit3d.js" defer></script>
<script defer>
  addEventListener('DOMContentLoaded', () => {
    const pc = BuildKit3D.mount(document.getElementById('pc'), {
      theme: 'light',                       // or 'dark'
      base: '/3d/',                         // where this folder is served
      poster: { light: '/3d/hero-light.webp', dark: '/3d/hero-dark.webp' },
      onSelect: part => {}                  // 'gpu', 'cooler', ... or null
    });
  });
</script>
```

The container needs a height. For the homepage hero, add `returnHome: true, zoom: false, labels: false`.

| Call | What it does |
|---|---|
| `setTheme('dark')` | Changes theme without a reload |
| `setBuild({ gpu, cooler, case, ram })` | Simple values: gpu `none / small / medium / large`, cooler `boxed / tower / 240 / 360`, case `matx / atx`, ram `1 / 2 / 4` |
| `setBuild({ case:'pano', form:'atx', tier:'high', cooler:'aio360', gpu:'over', ... })` | Full values. Returns `{ build, notes }`. `notes` says in plain words what else had to change and why |
| `check({ gpu:'over' })` | Same rules, without changing anything |
| `setExploded(true)` / `setMode('assembled' / 'open' / 'xray' / 'exploded' / 'airflow')` | View modes |
| `inspect('gpu')` / `inspect(null)` | One part alone, from any angle |
| `hide('cooler', true)` | Take a part out or put it back |
| `select(part)`, `view('front')`, `zoom(.8)`, `getAirflow()`, `pause()`, `resume()`, `destroy()` | |

Full values: case `sff mini mid full eatx pano` · form `itx matx atx eatx` · tier `low mid high` · socket `am5 lga1700` · cooler `stock_amd stock_intel low tower_s tower_d1 tower_d2 aio120 aio240 aio280 aio360 aio420` · gpu `none lp single dualc dual triple over blower liquid` · ramGen `ddr4 ddr5` · ramKind `std lp tall lit ws` · ramCount `1 2 4` · psu `atx sfx sfxl` · psuMod `non semi full` · m2, ssd25, hdd35 `0 1 2` · front, top, rear, bottom, side for example `3x120`.

## Sizes, compressed

| File | Size | Limit |
|---|---|---|
| Script | 180 KB | 250 KB |
| Models for the first view (`core.json`) | 15 KB | 700 KB |
| All 84 part files, loaded only when chosen | 123 KB | |
| First still, light / dark | 86 / 87 KB | 90 KB |
| Small still, light / dark | 24 / 24 KB | 25 KB |

Serve `.js` and `.json` with gzip or brotli. Board artwork, brushed grain and mesh patterns are drawn in the browser, so there are no texture downloads.

## Speed

Measured in Chrome with the default build turning at full detail, waiting for the graphics chip to finish every frame.

| Graphics | Window | Time per frame | About |
|---|---|---|---|
| Intel integrated (Core Ultra 7 265K) | 1280 × 900 | 9.2 ms | 109 fps |
| Intel integrated | 1920 × 1080 | 13.3 ms | 75 fps |
| Intel integrated | 1440 × 900 on a 2x screen | 22 ms | 45 fps, below the 60 aim; resolution then steps down by itself |
| RX 9070 XT | 1920 × 1080 | 2.4 ms | 400 fps |

Not measured on a real budget Android phone. The 30 fps aim there is still to be confirmed.
Nothing is drawn while the picture is still, off screen or in a hidden tab.

## When only the still shows

Reduced motion, data saving, 2 GB memory or less, or no WebGL 2. Except without WebGL, a button lets the person open the 3D view, and it then runs without automatic movement.

## Dimensions

Boards: hole positions, slot pitch (20.32 mm) and the rear opening (158.75 × 44.45 mm) follow the ATX 2.2 drawings. Mini-ITX and Micro-ATX use the matching holes. Micro-ATX lower holes were read from Intel board drawings. E-ATX is not a strict standard; this board is 305 × 277 mm on ATX holes. Cooler holes: AM5 54 × 90 mm, LGA1700 78 × 78 mm. Power supplies: ATX 150 × 86 × 140, SFX 125 × 63.5 × 100, SFX-L 125 × 63.5 × 130 mm.
Parts are original, unbranded designs. Their own sizes are typical values, not a real product's.

Airflow paths and pressure are an illustration from fan count, size, direction and speed. They are not a CFD simulation.

## Licences

Three.js, MIT (see LICENSES.txt). All models, artwork and stills are original to BuildKit. The preview page also embeds Inter Tight, SIL Open Font License 1.1.

## Not finished

- Real phone test, iPhone and budget Android.
- The matching set of single-part stills (including a laptop) and the 1200 × 630 link-preview image from the first brief.
- AM5 and LGA1700 are the only sockets. LGA1851 uses the same cooler holes but is not a separate choice.

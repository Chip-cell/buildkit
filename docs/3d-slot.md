# The slot for the 3D PC

The homepage shows a drawing of the PC made from the current build. The separate Blender work can take its place without any change to the page code.

## How to plug it in

1. Put the finished files in a `3d/` folder at the top of the repository.
2. Add `3d/manifest.json`:

   ```json
   { "script": "buildkit3d.js", "poster": "pc-light.webp" }
   ```

3. Run `npm run build`. The build checks that the files exist, lets the page load them, and widens the content security policy only for this folder.
4. Run `npm test`, then look at the homepage on a phone and a computer.

Without the manifest, nothing about 3D is loaded or mentioned.

## What the page does

- The drawing stays until the visitor presses **See it in 3D**. Only then is the script fetched.
- The button is hidden when the visitor prefers less motion or saves data, when the device has 2GB of memory or less, or when WebGL is missing.
- If the script fails, the drawing stays and the button offers another try.

## What the script must offer

One global, `BuildKit3D`, with `mount(element, options)`. The page calls:

| Call | When |
| --- | --- |
| `mount(element, {theme, poster, onSelect})` | The visitor presses the button |
| `setBuild({gpu, cooler, case, ram})` | The build changes |
| `select(part)` | A part in the list is pointed at or focused. `null` clears it |

`gpu` is `none`, `small`, `medium` or `large`. `cooler` is `stock`, `tower` or `liquid`. `case` is `itx`, `matx` or `atx`. `ram` is the number of sticks.
Parts are named `case`, `motherboard`, `cpu`, `cooler`, `ram`, `gpu`, `ssd` and `psu`.

The first screen is dark graphite in both themes, so `theme` is always `dark` here. The scene needs a transparent background, or one that matches `#101719`.

The page code is in `src/js/55-home.js`: `mount3D`, `rigFor3D` and `rigFocus`.

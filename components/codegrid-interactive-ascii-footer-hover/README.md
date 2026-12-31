# Interactive ASCII Footer Hover

<!-- demo:start -->

![Interactive ASCII Footer demo](../../assets/gifs/codegrid-interactive-ascii-footer-hover.gif)

<!-- demo:end -->

A full-viewport dark footer that renders a studio wordmark as ASCII art on a canvas. The characters are sampled from a logo image: each grid cell whose average brightness passes a threshold becomes a random letter or digit. Moving the mouse pushes nearby characters radially away from the cursor, and clicking cycles the whole field through scattered, falling and returning states before it settles back into the wordmark.

Rebuilt from the Codegrid tutorial **"Interactive ASCII Footer Hover"** (11:55). All code below was transcribed from the video, not invented.

## Files

| File | Lines | Source |
| --- | --- | --- |
| `index.html` | 17 | copied verbatim from the video |
| `styles.css` | 39 | copied verbatim from the video |
| `script.js` | 195 | copied verbatim from the video |
| `public/logo.png` | - | **not** in the video: a generated stand-in wordmark |

Everything on screen was copied as shown. The only reconstruction is the logo asset. The tutorial samples an existing studio wordmark image; that file is never opened or shown in the video, so `public/logo.png` here is a generated white-on-transparent wordmark ("aperture studio" plus a small aperture mark) that the sampler can read. Swap it for any bright-on-transparent PNG and the ASCII rebuilds from it on load and on resize.

## How it works

- `buildAsciiFromLogo()` sizes the canvas to the viewport times `devicePixelRatio`, then draws the hidden `footer img` into an offscreen canvas that is one pixel per grid cell (`CELL_STEP = 11`). It reads that pixel data back and, for each pixel brighter than `BRIGHTNESS_THRESHOLD` (0.5, after alpha), marks the cell plus the cell to its right as lit.
- Every lit cell becomes an object: `col`, `row`, a random character from `A-Z0-9`, animation offsets, a fall speed, a stagger wait, and a random scatter offset within `SCATTER_RANGE`.
- `updateAsciiCells()` runs one state machine per frame. In the default `logo` phase each cell eases toward zero offset, pushed away from the cursor by `(1 - distance / HOVER_RADIUS) * HOVER_PUSH` when the cursor is inside the radius. `scattered` eases cells toward their random offsets, `fallen` adds gravity and bounces at the last row with `BOUNCE`, and `returning` eases everything home and flips the phase back to `logo` once every cell is within 0.05 of home.
- `staggerCells()` gives each cell a random wait of up to `STAGGER_FRAMES`, so scatter and return move in a loose wave instead of all at once.
- A click cycles `logo -> scattered -> fallen -> returning`; the click into `fallen` also zeroes every `fallSpeed` so the fall starts from rest.
- Below 1000px wide the canvas is dropped entirely and the plain logo image is shown, which is what the CSS media query does.

## Screenshots

| Screenshot | State |
| --- | --- |
| `screenshots/01-desktop-ascii-at-rest.png` | wordmark rendered as ASCII, cursor parked off the field |
| `screenshots/02-desktop-hover-push.png` | cursor in the middle of the wordmark, cells pushed radially away |
| `screenshots/03-desktop-scattered.png` | after the first click, cells drifting to random offsets |
| `screenshots/04-desktop-fallen.png` | after the second click, cells falling under gravity |
| `screenshots/05-desktop-returned.png` | after the third click, cells easing back into the wordmark |
| `screenshots/06-mobile-fallback-image.png` | 390px wide: canvas hidden, plain logo image shown |

## Run

```bash
npm install
npm run dev      # vite dev server
npm run build    # static build in dist/
```

## Note

The transcribed code builds the ASCII field only from the image's `load` event, or immediately if `logo.complete` is already true when the module runs. On a cold cache the module can execute before the image finishes loading, in which case the first render loop call throws once and the canvas stays empty; a refresh (image now cached) draws it. This is the video's own behaviour, so the code is left as shown rather than patched.

## Attribution

Tutorial and design by **Codegrid**: [Interactive ASCII Footer Hover](https://www.youtube.com/watch?v=DE6chAfreFI). This is a study reproduction of their teaching, not original work.

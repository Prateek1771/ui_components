# Otsuka 3D Cards — Codegrid

<!-- demo:start -->

![Otsuka 3D Cards demo](../../assets/gifs/codegrid-otsuka-3d-cards.gif)

<!-- demo:end -->

Four product cards standing in a spotlight row. Each card is a real 3D cube built from six absolutely
positioned faces inside a `perspective` wrapper. Hovering a card tumbles it 180° on its X axis so the cube's
back face lands where the front was, and while it is flipped the card leans toward the cursor: the mouse
offset from the card's centre is mapped into a small `rotationX`/`rotationY` tilt through GSAP. Leaving the
card settles the tilt and tumbles it back.

Rebuilt from the Codegrid tutorial **"GSAP Turned These Sad Little Divs Into Tumbling 3D Cards That React to
Your Cursor on Hover"** (<https://www.youtube.com/watch?v=4E0zSbKZD5k>), video length **7:50 (470 s)**. The
design and the code are Codegrid's, not mine; this folder is a study rebuild.

## Stack

- Vite 5 (static site, no framework)
- GSAP 3.13 — core only

## Files

```
index.html    one .spotlight section holding four empty .card divs
styles.css    the whole cube: custom properties, six faces, front/back content, mobile stacking
script.js     the card data, the cube markup injection, and the flip + parallax handlers
public/       img1.jpg … img4.jpg placeholders
screenshots/  renders of this build
```

The video's page pulls four illustration files from `public/`: `/img1.jpg` … `/img4.jpg`, drawn at 125×155
in the top-right corner of each card. Those originals are Codegrid's artwork, so `public/` holds generated
placeholders at the same paths and the same aspect ratio. Dropping real images in with the same names needs
no code change.

## What is copied from the video and what is reconstructed

Code is transcribed from the editor as it appears on screen. Both `styles.css` and `script.js` were read off
the frames in full. `index.html` was never opened in the video — the editor's tab bar was checked on every
captured frame and `index.html` stays inactive throughout — so it is reconstructed from what the CSS and JS
require.

| Part | State | Notes |
| --- | --- | --- |
| `styles.css` (138 lines) | copied | read from frames at 1:20–2:38, from the `@import` down to the closing brace of the `@media (max-width: 1000px)` block, which is the end of the file |
| `script.js` (126 lines) | copied | read from frames at 2:40–7:50, including `cardsData`, the per-card `innerHTML` injection, `render()`, and the `mouseenter` / `mouseleave` / `mousemove` handlers |
| `index.html` | **reconstructed** | never shown. Built from the selectors the other two files use: a `.spotlight` section containing four empty `.card` divs, the stylesheet link and the module script tag. The card count of four comes from `cardsData` having four entries |
| `public/img1–4.jpg` | generated | placeholders, see above |
| `package.json` | generated | Vite + `gsap`, nothing else |

The only dependency the video installs is `gsap`. Line numbers on screen drift by a few lines across the
capture because the author reformatted the file mid-video (Prettier is enabled in his editor); the transcribed
content is the later, settled version.

### Typed as shown, even where it is invalid CSS

`.card-title` sets `letter-spacing: -2%`. A percentage is not a valid value for `letter-spacing`, so the
browser drops that declaration and the title renders at normal tracking. It is kept exactly as typed rather
than silently corrected.

## How it works

**The cube.** `.card` is the 300×400 window: it carries the three custom properties (`--card-width`,
`--card-height: 400px`, `--card-depth: 340px`) and `perspective: 2000px`. Inside it, `.cube` is
`preserve-3d` and is pushed back by half the depth so the cube rotates around its own centre. The six `.face`
children are absolute and `backface-visibility: hidden`. The front and back faces are the card's real
content and are placed at `±depth/2` on Z, with the back pre-rotated 180° on X so its content reads the right
way up once the cube has turned. The four side faces are the grey slabs you see mid-tumble: `#bcbcbc` for
left/right, `#999999` for top/bottom. Their sizes and offsets are computed from the custom properties, which
is what makes a non-cubic card (300×400×340) still close up properly.

**Content injection.** `cardsData` holds four `{ title, description, thumbImg }` objects. For each `.card`,
`script.js` builds one `faceContent` template string (image, title, description, inline SVG arrow) and writes
the whole six-face cube into the wrapper's `innerHTML`. The front and back faces share the same content, so
the flip reveals the same card face rather than a second design — the visible change is the tumble itself and
the tilt that follows it.

**Flip and tilt.** Each cube gets a plain `rotation` object (`{ flip, tiltX, tiltY }`) that GSAP tweens;
`render()` copies it onto the element with `gsap.set`, adding `flip + tiltX` into `rotationX` and keeping
`z: -cardDepth / 2`. `mouseenter` tweens `flip` to 180 over 0.5 s with `power2.inOut` and `overwrite: "flip"`,
then sets `isFlipped` in `onComplete` — so the tilt is only live once the card has landed. `mousemove`
measures the pointer against the cube's bounding box, normalises it to −0.5…0.5, multiplies by
`PARALLAX_STRENGTH` (40) and tweens the tilt with `overwrite: "tilt"`, which lets the two tilt properties
interrupt themselves without killing the flip tween. `mouseleave` tweens everything back to zero with
`overwrite: true`.

**Layout.** `.spotlight` is a 100svh flex row, centred, 3rem gap, `overflow: hidden`. Four 300 px cards plus
gaps are wider than a 1280 px viewport, so the row clips at both ends — the same as the video's page. Under
1000 px the media query stacks the cards into a column with `padding: 20svh 0` and `height: 100%`.

## Screenshots

| File | What it shows |
| --- | --- |
| `screenshots/01-desktop-rest.png` | 1280×800, the four cards at rest |
| `screenshots/02-desktop-flip-mid.png` | mid-tumble, with the grey side faces and the perspective edge |
| `screenshots/03-desktop-hover-tilt.png` | flipped and leaning toward a cursor in the top-right of the card |
| `screenshots/04-mobile-rest.png` | 390×800, stacked column |
| `screenshots/05-mobile-flipped.png` | 390×800, flipped |

The hover shots were taken by dispatching `mouseenter` / `mousemove` on the first `.cube` in a headless
Chrome, not by a real pointer.

## Run it

```bash
npm install
npm run dev      # or: npm run build && npm run preview
```

## Attribution

Tutorial, design and original code: **Codegrid** — "GSAP Turned These Sad Little Divs Into Tumbling 3D Cards
That React to Your Cursor on Hover", <https://www.youtube.com/watch?v=4E0zSbKZD5k>. This rebuild is for
study; the implementation is not my own work.

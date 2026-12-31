# Circular Image Gallery — Codegrid

<!-- demo:start -->

![Circular Image Gallery demo](../../assets/gifs/codegrid-circular-image-gallery.gif)

<!-- demo:end -->

Twelve images arranged on an oval ring that is tilted like a donut standing on its edge. The ring drifts at a
slow idle speed; scrolling adds speed in the scroll direction, and the speed decays back to idle every frame.
The pointer is hit-tested against the ring each frame: hovering a card scales it up, un-zooms its image, and
dims every other card to a dark, desaturated ghost. A small logo sits in the hole at the centre.

Rebuilt from the Codegrid tutorial **"Nobody Asked for a GSAP Image Gallery Shaped Like a Tilted Donut but
Here We Are"** (<https://www.youtube.com/watch?v=ZgejYqcSGnA>), video length **8:30 (510 s)**. The design and
the code are Codegrid's, not mine; this folder is a study rebuild.

## Stack

- Vite 5 (static site, no framework)
- GSAP 3 — core only

## Files

```
index.html    the .gallery container, the centre logo, the module script
styles.css    the fixed full-screen stage, the 240x160 card, the rounded frame, the logo
script.js     the config, the 12-item build loop, the oval projection, the rAF loop, hover
public/       img1.jpg … img12.jpg placeholders
screenshots/  renders of this build
```

`script.js` loads its images from `/img${index + 1}.jpg`, so the page expects `/img1.jpg` … `/img12.jpg` in
`public/`. The originals are Codegrid's photographs, so `public/` holds generated placeholders at the same
paths and the same 3:2 aspect ratio. Dropping real images in with the same names needs no code change.

## What is copied from the video and what is reconstructed

Both code files were read off the editor frames in full, in their final state.

| Part | State | Notes |
| --- | --- | --- |
| `styles.css` (47 lines) | copied | read from frames at 0:50–2:08, from the `*` reset to the closing brace of `.gallery-logo`, which is the end of the file |
| `script.js` (154 lines) | copied | read from frames at 1:28–8:02: the config, the build loop (lines 36–56), `measureGallery`, `positionItem`, the wheel listener, `animateGallery`, the pointer handlers, `getHoveredItem`, `applyHoverState`, and the final `resize` listener on line 154 |
| `index.html` | **reconstructed** | never shown. The editor's tab bar was checked on every captured frame and `index.html` stays inactive for the whole video. Built from what the other two files require: a `.gallery` element, an element carrying `.gallery-logo`, and the module script |
| `public/img1–12.jpg` | generated | placeholders, see above |
| `package.json` | generated | Vite + `gsap`, nothing else |

Two things worth knowing about the transcription:

- **The code on screen changes during the video.** The author rewrites the build loop and the hover handler
  partway through, and Prettier reflows the file a few times, so line numbers drift by one or two across the
  capture. What is here is the settled version at the end of the video, which is the version that runs in his
  preview: items stored as `{ wrapper, frame, image, ringAngle }`, hover resolved inside the animation loop.
- **`index.html` also carries site chrome in the preview.** The author's preview shows nav labels at the top
  and a wordmark bottom-right; those live in his `index.html` and are not part of the tutorial's code, so this
  rebuild leaves them out. The centre logo is drawn as an inline SVG eye, standing in for his logo file.

## How it works

**The oval.** `measureGallery()` turns the viewport into two radii, `innerWidth * 0.28` and
`innerHeight * 0.26`, and precomputes `cos`/`sin` of the `-20°` tilt. `positionItem()` takes an item and the
current ring rotation in radians, adds the item's own `ringAngle` (its fixed share of the circle), projects
that angle onto the oval, then rotates the resulting point by the tilt:

```
tiltedX = ovalX * tiltCos - ovalY * tiltSin
tiltedY = ovalX * tiltSin + ovalY * tiltCos
```

The result is written straight to `wrapper.style.transform` as a translate. The cards themselves never rotate,
so they stay upright while the ring they sit on is tipped over. With 12 items the gaps close up and the ring
reads as a continuous donut.

**Speed and decay.** The wheel listener records a direction from the sign of `deltaY` and adds
`|deltaY| * 0.0055` to `rotationSpeed`, capped at `2.5`. Every frame `animateGallery()` pulls the speed back
toward `idleRotationSpeed` (0.035) by 5% of the difference, so a flick accelerates the ring and it coasts down
to the idle drift. `ringRotation` accumulates `rotationSpeed * rotationDirection` and is converted to radians
once per frame, then shared by all twelve items.

**Hover.** `pointerX`/`pointerY` are recorded on `mousemove` and reset to `-1` on `mouseleave`. Inside the
animation loop, `getHoveredItem()` bails out when the pointer is off-screen, otherwise hit-tests with
`document.elementFromPoint` and walks up with `closest(".item")` to find the wrapper, then maps that element
back to its item object. Because the test runs every frame rather than on a pointer event, a card that rotates
under a stationary cursor still lights up.

`applyHoverState()` then tweens all twelve items with GSAP, `expo.out` over 1 s: the hovered item's frame goes
to `scale 1.1` and its image back to `scale 1`, while every other item's frame returns to `scale 1`, its image
sits at the idle `scale 1.1` zoom, and its wrapper filter becomes `saturate(0) brightness(0.35)`. With no
hovered item, the filter returns to `saturate(1) brightness(1)`. `overwrite: true` on each tween keeps a fast
pointer sweep from stacking conflicting tweens.

**Layout.** `.gallery` is `position: fixed` at `100svh` with `overflow: hidden`, so the ring is clipped to the
viewport and there is never a scrollbar to fight the wheel handler. `.item` is absolutely positioned at the
50%/50% centre with negative margins of half its 240×160 size, and the translate is applied on top of that.
`.img` is the rounded frame (`border-radius: 0.25rem`, `overflow: hidden`) that holds the actual `<img>`.

## Screenshots

| File | What it shows |
| --- | --- |
| `01-desktop-rest.png` | 1280×800, idle: twelve cards on the tilted oval, logo in the hole |
| `02-desktop-hover.png` | pointer on one card: it scales up and stays bright, the other eleven drop to `saturate(0) brightness(0.35)` |
| `03-desktop-scroll-spin.png` | mid-flick: the ring has rotated and the cards have redistributed around the oval |
| `04-desktop-settled.png` | after the coast-down: back at the idle drift speed |
| `05-mobile-rest.png` | 390×800 idle. The card size is fixed at 240×160 and the radii scale with the viewport, so on a narrow screen the ring is wider than the screen and gets clipped at both edges, exactly as the transcribed CSS produces |
| `06-mobile-hover.png` | 390×800 with the pointer on a card: same dim behaviour |

Captured from the built `dist/` in headless Chrome, no console errors.

## Run

```
npm install
npm run dev      # or: npm run build && npm run preview
```

## Attribution

Tutorial, design and original code: **Codegrid** —
<https://www.youtube.com/watch?v=ZgejYqcSGnA>. This is a study rebuild of their work, not my own design.

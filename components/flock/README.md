# Cursor-Driven Image Flock (rebuilt from a Codegrid video)

<!-- demo:start -->

![Image Flock demo](../../assets/gifs/flock.gif)

<!-- demo:end -->

**Source video:** ["POV: Your Cursor Became a Trail Magnet and Now Images Won't Leave It Alone"](https://www.youtube.com/watch?v=ABnI27QseXk) - 8:40 long
**Channel:** Codegrid (https://www.youtube.com/@Codegrid)
**The code is Codegrid's, not mine.** This rebuild was made by reading the code off the video's
frames and following the narration. Codegrid sells the source separately
(`codegrid.gumroad.com`). The video's project folder is
`codegrid-telescope-cursor-driven-image-flock`.

## What the video does

A single-page site with a headline over a black background. A canvas covers the page. Images sit
on an invisible grid that drifts slowly across the viewport; only the ones near the cursor are
drawn, and each is scaled by how close it is to the cursor. Move the pointer and the cluster of
images follows it, the nearest ones largest, the far ones shrinking away. Everything wraps around
the edges, so the flock never runs out.

## What is copied

Transcribed line by line from the editor in the video. The presenter scrolls within one region of
`script.js` (roughly lines 78 to 160) for most of the code-along, and everything in that region is
copied verbatim:

- `wrapAround(value, min, max)` with `const range = max - min` and
  `return (((value - min) % range) + range) % range + min;`
- `cursorInfluence(distanceFromCursor, maxDistance)`, including the early return, the
  `1 - normalized * normalized` falloff and `return falloff * falloff;`
- `const clusterReveal = { intensity: 0 };`
- `drawCluster(elapsed, deltaMs)` in full: the `viewW`/`viewH`/`dt` setup, the focal point easing
  (`focalPoint.x += (mousePosition.x - focalPoint.x) * dt * config.followSpeed`), the
  `ctx.clearRect`, the `loadedImages.length` guard, the `driftX`/`driftY` pair (the Y drift is
  negated), the four wrap bounds, the nested `row`/`col` loops starting at -1, the cell position
  from `wrapAround`, `imageAtGridPosition(col, row)`, the aspect-ratio branches for
  `imageWidth`/`imageHeight`, the `cellCenter` and `distanceFromCursor` maths, the `cursorReach`
  early return, the `imageScale` product of `cursorInfluence`, `config.maxImageScale` and
  `clusterReveal.intensity`, the `0.02` cutoff and the centred `ctx.drawImage` call.
- `index.html` in full (15 lines), including the `<title>Cursor-Driven Image Flock | Codegrid</title>`
  and the `.spotlight` section with its `<h1>Be among the first to try spotlight</h1>`.

## What is reconstructed

Two parts of the project were never on screen, and I wrote them to match how the transcribed code
uses them:

- **The top of `script.js`** (roughly lines 1 to 78). The editor opens already scrolled to
  `function wrapAround`, and the video never scrolls back up, so the canvas creation, the `config`
  object (`cellSize`, `followSpeed`, `driftSpeed`, `maxImageScale`, `reachRatio`, `imageCount`), the
  grid metrics (`gridStep`, `gridRows`, `gridColumns`, `imageBaseSize`, `cursorReach`), the
  `mousePosition`/`focalPoint` state, `loadedImages`, `resizeCanvas()` and `imageAtGridPosition()`
  are mine. The identifiers and property names are the ones the transcribed code reads; the
  numbers are my choice.
- **The end of `script.js`**: image loading, the pointer listener, and the `requestAnimationFrame`
  loop with the `clusterReveal.intensity` fade-in.
- **`styles.css`**: the tab is open in the video but never selected, so the stylesheet is written
  from the preview pane - black page, centred white headline, full-bleed canvas.
- **The images**: twelve generated gradient placeholders, not the photographs from the video.

Because the config numbers are mine, the flock here is a little wider and more grid-like than the
video's, which sits tighter around the cursor. The algorithm producing it is the video's.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Verification

`npm install` and `npm run build` both pass (Vite, no framework). The effect was rendered in
Chrome at 1280x800 and looked at: the images cluster around the pointer, the nearest largest, the
headline stays legible over them, and moving the pointer moves the flock. Screenshots:
`screenshots/flock-centre.png` and `screenshots/flock-left.png`.

## Attribution

The effect, the technique and the transcribed code are Codegrid's. This rebuild exists to study
the implementation, not as an original piece of work.

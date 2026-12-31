# Yodezeen Scroll Animation (rebuilt from a Codegrid video)

<!-- demo:start -->

![Perspective Flip demo](../../assets/gifs/flip.gif)

<!-- demo:end -->

A pinned scroll section: a portrait card rises in over the heading with a slight zoom, then its
outline turns in full perspective while the image inside stays flat, and past the halfway point
a second image takes over and opens up to fill the screen, landing exactly as the section
unpins.

**Source video:** ["GSAP Did Some Geometry Homework and Now My Image Scroll Animation Has Depth Perception"](https://youtu.be/h8UkwgFtc24)
by **Codegrid** (published 5 days before 22 Dec 2026, 10:00).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames
and following the narration. Codegrid sells the source separately
(`codegrid.gumroad.com`). This rebuild is for personal study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the whole document: the intro heading, the flip section with its header and the
  two flip layers (front image, back image), and the outro heading.
- `styles.css` - the Inter `@import`, the two root custom properties, the resets, the image
  cover rule, the fluid uppercase heading, the full-height centred sections with
  `overflow: hidden`, the flip header stack, and the flip layers: absolute, `z-index: 2`,
  collapsed four-point `clip-path`, `visibility: hidden`, `overflow: visible`, `will-change`,
  with the front layer anchored at the centre and the back layer inset to the section.
- `script.js` - the whole script: the imports and plugin registration, the Lenis/GSAP ticker
  wiring, the element grabs, the seven effect constants, the two parsed eases and the clamp and
  interpolate helpers, the viewport and card measurements, the `gsap.set` that sizes and centres
  the front layer, the four corner directions, and the ScrollTrigger with its pin and full
  `onUpdate` maths: the rise/flip phase split, the mask scale, the half-width and half-height
  interpolation to the viewport, the rotation, cosine, sine and perspective, the per-corner
  depth projection, the near-edge scale, the front/back visibility switch, both clip paths, and
  the two image scales.

Reconstructed (not shown, or not supplied by the video):

- **The two images**, `public/img1.jpg` and `public/img2.jpg`. The video uses its own photography
  and never shows the files; these are generated placeholders.
- **`package.json`.** Not shown. It adds Vite and pins `gsap` and `lenis`.

One reconstruction inside the script: the projected-corner function returns `{ x, y }` objects,
because the code that consumes them destructures `({ x, y })`. The frame-by-frame read left that
one return ambiguous between an array and an object, and only the object form runs.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

`npm run build` completes. Verification this run was DOM-level: the built page loads, all three
headings render, and the script runs without error. I did not get a mid-scroll screenshot of the
flip in this run, so the turning card is confirmed by the code and the DOM, not by a picture.

## How it works

The section is pinned for five viewport heights. Every frame the scroll progress is split into a
rise phase (the first 35%) and a flip phase (the rest), each eased, and the flip is split again
into two halves.

The card's scale starts at 0.45 and grows to 1 as it rises, with a little extra growth during
the first half of the flip. In the second half the half-width and half-height blend from the card
size up to the viewport, so the shape grows to full screen. The flip progress becomes a rotation
from 0 to 180 degrees; its cosine squeezes the corners horizontally and its sine pushes one edge
toward the viewer and the other away.

Each corner's depth is `perspective / (perspective + cornerX * sine)`, which makes near corners
larger and far ones smaller, so the four points form the tilted quadrilateral. The perspective
is tied to the card's current width, so the tilt looks the same whether the card is small or full
screen. Those four points become the layer's `clip-path`, offset by half the layer (or half the
screen, for the back layer) because they are measured outward from the centre. The near-edge
scale is applied to the front image so the picture keeps covering the stretched edge.

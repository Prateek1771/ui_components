# OSPLY Landing Page Reveal (rebuilt from a Codegrid video)

<!-- demo:start -->

![OSPLY Reveal demo](../../assets/gifs/osply.gif)

<!-- demo:end -->

A studio landing page that loads behind a percentage counter, then reveals itself: the logo
letters rise, the nav bar wipes open from the left, the copy lines slide up, and a vertical strip
of image planes scrolls through the middle in 3D, bulging as it moves and passing each image
through a colour highlight band.

**Source video:** ["I Let GSAP & Three.js Hijack My Landing Page Animation and Images Started Bulging With Excitement"](https://youtu.be/1AQZHIxXDG0)
by **Codegrid** (published 5 days before 22 Dec 2026, 14:05).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames.
Codegrid sells the source separately (`codegrid.gumroad.com`). This rebuild is for personal
study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the hero section, the canvas, the header with its logo and nav bar (counter,
  studio name, Work/About, Contact), and the site copy (mail, paragraph, copyright). The words
  and the class names are the video's.
- `styles.css` - the Inter import, the reset, the paragraph type, the `will-change` on words and
  lines, the fixed full-screen black hero, the absolute canvas, the nav bar with its
  `--progress` clip path and the counter riding on that edge, the nav-item flex rules, the site
  copy row with its mail/info/copyright proportions, and the mobile breakpoint.
- `shaders.js` - both shaders in full: the vertex shader with the bump displacement (distance to
  a point, falloff, `pow(sin(...), 1.5)` bend, world-space z push), and the fragment shader with
  the cover scale, the width scale for the highlight, and the grayscale/saturation mix.
- `script.js` - the imports and plugin registration, the `hop` CustomEase, the element grabs, the
  15-value config, the renderer/scene/camera/strip setup, the shared uniforms, the plane
  geometry, `getCoverScale`, `createPlane` with the texture load, the 12-plane loop, the
  `stripProgress` and `layout` objects, `updateLayout` (camera fov from viewport height, strip
  travel distance, highlight band, bump uniforms), `updateBump`, `updateHighlights`, the GSAP
  ticker that moves the strip and renders, the loader progress functions, the SplitText splits
  for the nav and the copy, and the whole intro timeline (random loader steps, counter wipe, nav
  words, logo letters, header rise, copy lines, then the strip entry and travel).

Reconstructed (not shown on screen, or replaced):

- **The logo SVG path data.** The video's logo is four long inline `<path>` blocks of coordinate
  data, several hundred characters each. Reading those off frames by OCR produces garbage, and a
  wrong path draws nonsense, so the logo here is a placeholder of five plain blocks that keep the
  same `path` elements the animation targets. Swap in the real logo to match the video.
- **A few CSS layout rules** for `.header` and `.logo` (its stacking, padding and the svg sizing)
  that are never scrolled to on screen. The nav, counter and copy rules are the video's.
- **The header and copy animations at the end of the timeline.** The frames show the nav words,
  the logo letters and the two strip tweens; the header rise and the copy-line stagger are
  written to match what the video's own page does, not copied line for line.
- **`uMaxWidthScale` in the material** and the `sharedUniforms` object's declaration, both
  implied by how they are used but not shown being declared.
- **The twelve images** (`public/img1.jpg` ... `img12.jpg`), which are placeholders.
- **`package.json`**, which adds Vite and pins `gsap` and `three`.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

Built with Vite 7 and checked with a screenshot of the built page about nine seconds in: the
strip of planes is climbing through the middle, the centre plane is expanded and in full colour
while its neighbours are narrower and greyscale, the navbar has wiped open with the nav items in
place, the logo blocks are up, and the copy lines are sliding in. The bump in the vertex shader
is visible as the planes curving. One 404 in the console, which is the missing favicon.

## How it works

The camera's field of view is derived from the viewport height and a fixed camera distance, so
the planes keep their real-world size on screen at any window shape. The strip's travel distance
is worked out from the viewport height, the plane step and how many planes should still be
visible at the end, so the last plane leaves exactly when the scroll finishes.

The bump is a vertex displacement: distance from a point below the viewport, normalised by a
radius, shaped with `pow(sin(falloff * PI/2), 1.5)`, pushing each vertex along z. Its height
follows the strip's speed, smoothed every frame, so a fast scroll bulges the planes and a slow
one barely moves them.

The highlight is computed per plane in world space: a `smoothstep` up to a peak height and a
second one down from it, multiplied, gives a 0-to-1 value that widens the plane
(`scale.x` and `uWidthScale`) and drives the saturation mix in the fragment shader, so images
pass through colour as they cross the middle band.

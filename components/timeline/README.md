# Two26 Timeline Scroll Animation (rebuilt from a Codegrid video)

<!-- demo:start -->

![SVG Timeline demo](../../assets/gifs/timeline.gif)

<!-- demo:end -->

A scroll-drawn SVG timeline where a thick line snakes down the page, staying level with the
middle of the screen, and each service springs open with its own animated icon as the line
reaches it.

**Source video:** ["ScrollTrigger Taught This SVG Path to Snake Down the Page Without Ever Losing Your Place (GSAP)"](https://youtu.be/PTD7t7IUE0Q)
by **Codegrid** (published 5 days before 22 Dec 2026, 9:50).

**The code is Codegrid's, not mine.** This project was rebuilt by reading the code off the
video's frames and following the narration. Codegrid sells the source for this project
separately (link in the video description, `codegrid.gumroad.com`). This rebuild is for
personal study; it is not an original work and the attribution must stay with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the whole document: intro heading, the timeline section with the SVG
  (track path, progress path, anchor circle) and the seven services with their `data-point`
  and `data-lottie` attributes, then the outro heading.
- `styles.css` - all of it, including the Barlow Condensed `@import`, the five root custom
  properties, the resets, the intro/outro layout, the SVG and path rules, the service and word
  positioning, the icon card, and the `max-width: 1000px` media query.
- `script.js` - the whole script: the four imports and plugin registration, the Lenis setup
  and GSAP ticker wiring, the `config` object with all 17 path points, `getPathData`,
  the viewBox and path drawing, the 800-step path sampling, `getLengthAtHeight`, the initial
  dash array/offset, the service mapping with the Lottie instances, the closed state,
  `showService`, `hideService`, and the ScrollTrigger `onUpdate` loop.

Reconstructed (never fully on screen, or not shown at all):

- **The seven Lottie icon files** (`public/*.json`). The video loads `/code-branch.json`,
  `/qr-code.json`, `/desktop.json`, `/mouse.json`, `/enter-key.json`, `/server.json` and
  `/load-balancer.json`, but these are Codegrid's own assets and are never opened on screen.
  The files here are my own placeholders: a single shape that pops in, one per icon, in the
  site's palette. Swap them for the real icons to match the video exactly.
- **`.service-icon svg { display:block; width:100%; height:100% }`** in the CSS. The video's
  stylesheet never scrolls to a rule for the icon's inner SVG; without it the Lottie canvas
  does not fill the card.
- **`<script type="module" src="/script.js"></script>`** in `index.html`. The end of the
  document is never shown; this is the standard Vite entry point.
- **`package.json`.** Not shown in the video. It adds Vite and pins the libraries the video
  imports: `gsap` (with `ScrollTrigger`), `lenis`, `lottie-web`.

Ambiguities I had to settle: the OCR of the config block read `viewWidth` as 1400 in one
frame and 1420 in another; the path points run to x=1260 and the narration says the drawing
space is 1260 by 5200, so `viewWidth` is set to 1260. `pathSampleCount` is 800, as the
narration states ("we walk along the path 800 times").

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

Built and verified with Vite 7 and Node 22: `npm run build` completes and the page renders.

## How it works

The SVG gets a `viewBox` of 1260 by 5200, so the whole curve scales with the screen. The 17
path points are joined into one smooth cubic curve: each segment's control points are derived
from the neighbouring points and divided by six, so the curve leaves each point in the
direction the previous one arrived.

Because the line curves left and right, a fixed amount of scroll does not draw a fixed amount
of line. The script walks the path 800 times with `getPointAtLength`, records the length and
the height of each sample, and `getLengthAtHeight` interpolates between the two nearest samples.
On every ScrollTrigger update the progress is turned into a height in drawing space, that height
is converted back to a length, and the dash offset is set so the drawn end stays level with the
middle of the screen.

Each service is placed on the curve by turning its point's x and y into percentages of the
drawing space. Services start closed (icon scaled to zero, words pulled in by `wordOffset`);
when the line passes a service's trigger height the words slide apart with an elastic ease and
the icon pops in with a back ease, playing its Lottie from frame zero.

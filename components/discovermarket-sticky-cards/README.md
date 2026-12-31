# Discovermarket Sticky Cards

<!-- demo:start -->

![Discovermarket Sticky Cards demo](../../assets/gifs/discovermarket-sticky-cards.gif)

<!-- demo:end -->

A scroll-driven "spotlight" section: four sticky cards that stack on top of each
other, each one scaling down and lifting slightly as the next slides over it,
with Lenis smoothing the scroll and GSAP ScrollTrigger driving the effect.

Rebuilt from the Codegrid tutorial **"Discovermarket Sticky Cards"**
(https://www.youtube.com/watch?v=WIl3gk3gEZM, 7:20). All credit for the design
and the technique goes to Codegrid. This is a study rebuild, not my own work.

## Stack

- Vite (vanilla, no framework)
- `gsap` + `gsap/ScrollTrigger`
- `lenis` (smooth scroll)
- Ionicons 8.0.13 loaded from the unpkg CDN, exactly as the video does
- Google Sans Flex from Google Fonts via the `@import` in `styles.css`

## Run

```bash
npm install
npm run dev      # vite dev server
npm run build    # production build into dist/
npm run preview  # serve the build
```

## Copied vs reconstructed

The video is a code-along with the editor on screen for the whole build, so the
three source files were transcribed off the screen frame by frame, not written
from memory.

| File | State | Notes |
| --- | --- | --- |
| `index.html` (68 lines) | Transcribed | Read from the editor at several points in the video. Markup, class names, copy and the two Ionicons `<script>` tags plus `/script.js` are exactly as typed on screen. |
| `styles.css` (156 lines) | Transcribed | Every rule read off the editor. Two details worth naming: the `column-gap` on `.spotlight-layout` was typed as `clamp(3rem, 5vw, 6rem)` and an earlier frame caught an intermediate value (`clamp(6rem, 18vw, 16rem)`) while the line was still being edited; the later, final frame was used. `p { letter-spacing: -0.05%; }` is a percentage in the video, which is unusual but is what is on screen, so it was kept. |
| `script.js` (36 lines) | Transcribed | Read line by line: the Lenis + `ScrollTrigger.update` wiring, `gsap.ticker.lagSmoothing(0)`, the `pin()` helper that reads the sticky `top` from the first card, and the per-card `gsap.to` with `scale: 1 - 0.1 * depth` and `y: -20 * depth`. |
| `package.json`, `.gitignore`, Vite scaffolding | Reconstructed | The video never shows project setup, so the Vite config is mine. The dependency set follows what the code imports (`gsap`, `lenis`); version ranges are current releases, not the video's. |
| `--base-100` colour | Transcribed (earlier frame) | `#eeece8`, read from the `:root` block before the editor scrolled past it. |

Nothing else was invented: no extra sections, no extra easing, no extra
scroll triggers. The `ion-icon name="arrow-forward"` on the last card is in the
video, and the Ionicons CDN tags are how the video makes it render.

## Verified

- `npm install` and `npm run build` both succeed in this environment
  (Vite 5, 10 modules transformed, `dist/` produced).
- Rendered at 1280x800 with the built output and screenshotted at three scroll
  positions: the intro headline, the stacked/overlapping cards with the blue
  "You hit publish" card on top and the right-aligned sticky headline, and the
  "Your move" outro. Layout, colours, stacking and the arrow button match the
  preview shown in the video.

## Caveats

- The Google Sans Flex webfont and the Ionicons CDN are network dependencies;
  offline, the text falls back to a system sans and the arrow icon is missing.
- `height: 100svh` and `clamp(..., 34svh, ...)` need a browser with `svh`
  support (current Chrome, Safari, Firefox).

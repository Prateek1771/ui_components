# Gooey Text Reveal

<!-- demo:start -->

![Gooey Text Reveal demo](../../assets/gifs/codegrid-gooey-text-reveal.gif)

<!-- demo:end -->

Headlines that melt. Every line of copy is split into lines by GSAP `SplitText`, wrapped in a span, and given a CSS `filter: url(#blur-matrix) blur(0.4px)`. The SVG filter's `feColorMatrix` throws away every pixel that is not almost fully opaque, so the soft blur turns into separated liquid blobs instead of a grey haze. Each line starts at `blur(0.35em)` and animates to `blur(0em)` on scroll, so the words arrive as mercury dots and fuse into type.

Rebuilt from the Codegrid tutorial **"Melting Next JS Text Into Gooey Liquid Mercury Blobs With SVG and GSAP Animation"** (15:50). The code was transcribed from the video, frame by frame, wherever it was on screen.

## Files

| File | Lines | Source |
| --- | --- | --- |
| `src/app/page.js` | 77 | copied from the video, except the gap described below |
| `src/app/globals.css` | 83 | copied verbatim from the video |
| `src/components/AnimatedCopy/AnimatedCopy.jsx` | 112 | copied from the video, except the tail (see below) |
| `src/components/AnimatedCopy/AnimatedCopy.css` | 11 | copied verbatim from the video |
| `src/components/GooeyFilter/GooeyFilter.jsx` | 23 | copied verbatim from the video |
| `src/app/layout.js` | 14 | **reconstructed**: never opened in the video |
| `src/app/page.module.css` | 0 | **reconstructed**: never opened, unused in the final build |
| `jsconfig.json`, `next.config.mjs` | - | Next.js scaffold, the `@/*` alias the imports need |
| `public/images/img1.jpg` … `img4.jpg` | - | **not** in the video: generated stand-ins |
| `public/fonts/de-fonte-plus.ttf` | - | **not** in the video: stand-in font |

### What is copied and what is reconstructed

Copied, read off the editor:

- `globals.css` in full, `AnimatedCopy.css` in full, `GooeyFilter.jsx` in full.
- `page.js` lines 1-28 (the top: `"use client"`, the Lenis and component imports, hero, first banner, first two paragraphs of the room section), lines 44-81 (second banner, the `.index` list of five `h1`s, third banner, the `.collection` paragraph, fourth banner, the outro).
- `AnimatedCopy.jsx` lines 1-85: imports and plugin registration, the `BLUR_START` / `BLUR_END` constants, `wrapLineForBlur`, the `useGSAP` body with the target collection, the `SplitText.create` loop and the whole `scrub` branch.

Reconstructed, never on screen:

- `page.js`: the run between the room paragraphs and the second banner. The editor jumped from the top of the file to the bottom when the author scrolled, and those lines were never in view in the final revision. What is there is the rest of the second paragraph, its `</h3>`, the `</section>` and blank lines: the rendered page in the video's own demo shows nothing else between the room section and the second banner, so nothing visible is invented.
- `AnimatedCopy.jsx`: the tail after the mode branches, the rest of the `scroll` branch's `scrollTrigger`, the plain `else` branch, the `SplitText.revert()` cleanup and the two render returns. The same tail is visible in an earlier revision of the file at 14:46 of the video (before the `scrub` branch was added), and the reconstruction follows that visible version plus the `scrub` branch that was typed on camera.
- The `mode = "scroll"` default in the prop signature; every call in `page.js` passes `mode` explicitly, so it does not change the render.
- `layout.js` and `page.module.css` are scaffold files the video never opens.

The four banner images and the display font are Codegrid's own assets and are not in the video, so `public/images/img1.jpg` … `img4.jpg` are generated painterly stand-ins (1600x1000) and `public/fonts/de-fonte-plus.ttf` is DejaVu Sans Bold renamed to the family the CSS asks for. The gooey effect is font-independent: it works on any heavy weight.

## How it works

- `GooeyFilter` renders a 0x0 SVG holding one filter, `#blur-matrix`. Its `feColorMatrix` has the row `0 0 0 255 -140`: alpha is multiplied by 255 and shifted down by 140, so only pixels with alpha above roughly 0.55 survive. Feed that a blurred shape and the soft edge is quantised into a hard blobby edge, which is what makes the letters look like mercury.
- `AnimatedCopy.css` puts `filter: url(#blur-matrix) blur(0.4px)` on `.line` and `will-change: filter` on both `.line` and `.line-inner`. The `blur(0.4px)` is the seed: it is small, but it is enough for the colour matrix to bite, and it keeps the filter chain alive so animating the filter value later is cheap.
- `AnimatedCopy` runs everything inside `useGSAP` with `{ scope: containerRef }`. It collects targets from the wrapper's children (the wrapper is tagged `data-copy-wrapper="true"`), splits each one with `SplitText.create(target, { type: "lines", linesClass: "line" })`, then for every produced line calls `wrapLineForBlur`, which moves all of the line's children into a `.line-inner` span and returns it. The animation target is therefore the inner span, while the outer `.line` keeps the filter.
- All the inner spans are set to `blur(0.35em)` in one `gsap.set`, then animated to `blur(0em)` with `power3.out` and `stagger: 0.1`, so the blobs pop in one line after another.
- Two modes. `mode="scrub"` binds the tween to a `ScrollTrigger` from `top 75%` to `bottom 75%` with `scrub: true`, so the melt is tied to the scroll position and reverses when you scroll back. `mode="scroll"` fires the same tween once when the element hits `top 80%`, with `delay` for staggering separate blocks. Anything else runs the tween immediately on mount.
- Single-child blocks are cloned with the ref attached (`React.cloneElement(children, { ref: containerRef })`) so the wrapper div is not added to the DOM; multi-child blocks get the `data-copy-wrapper` div. That is why `.index` (five `h1`s) and `.collection` (one `h3`) both animate correctly with different markup.
- The cleanup returns `splits.forEach((split) => split.revert())` so the DOM is restored if the component unmounts.
- `page.js` wraps the whole page in `<ReactLenis root />` for smooth scrolling, which is what makes the scrubbed melt feel continuous, and drops `<GooeyFilter />` once at the top of the tree so the SVG `defs` exist before any line references them.

## Screenshots

| Screenshot | State |
| --- | --- |
| `screenshots/01-hero.png` | 1280x800, the hero at rest, `The Weight of Old Light` |
| `screenshots/02-index-enter.png` | the `.index` section entering, all five lines still fully blurred |
| `screenshots/03-index-mid.png` | mid-scrub: the first three lines fused and crisp, the fourth and fifth still mercury blobs |
| `screenshots/04-index-clear.png` | the scrub finished, all five lines sharp |
| `screenshots/05-collection-mid.png` | the `.collection` paragraph mid-melt |
| `screenshots/06-collection-clear.png` | the collection paragraph resolved |
| `screenshots/07-outro.png` | the outro, `Step Closer` |
| `screenshots/08-mobile-hero.png` | 420x900 hero, `clamp()` type at the small end |
| `screenshots/09-mobile-index.png` | 420x900, the index list mid-melt |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Attribution

Tutorial and design by **Codegrid**: [Melting Next JS Text Into Gooey Liquid Mercury Blobs With SVG and GSAP Animation](https://www.youtube.com/watch?v=iNGp2XARVYQ) (15:50). This is a study reproduction of their teaching, not original work.

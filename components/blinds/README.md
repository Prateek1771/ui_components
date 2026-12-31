# Images that open like Venetian blinds

<!-- demo:start -->

![Venetian Blinds Reveal demo](../../assets/gifs/blinds.gif)

<!-- demo:end -->

A scroll-triggered image reveal for Next.js. Every image is cut into vertical
strips. Each strip starts collapsed to a single line at its own left edge and then
opens out to its slice of the picture, staggered, as the image comes up the page.
The whole image is also scaling down from 1.5 to 1 while that happens.

## Source

- Video: **"This Next JS Component Treats Every Image Like Venetian Blinds It Can't Wait to Rip Open"** by **Codegrid**
- https://www.youtube.com/watch?v=edRm_AnGGTo
- Channel: https://www.youtube.com/@Codegrid
- The effect is inspired by Door Dennis; the video credits https://www.doordennis.nl

## What is copied

The video runs 11:25 and it is a code-along. It opens on the finished agency site
for 2:24, then builds the component in VS Code with the live result beside it. This
project is transcribed from those frames, not written from scratch.

Read off the screen and copied:

- `src/components/AnimatedImage.jsx` - the whole component: the `"use client"`
  directive, the four imports, the plugin registration, the `{ src, strips = 20 }`
  signature, the `useGSAP` call with its `{ scope: containerRef }`, the strip query,
  `stripWidth`, `overlap = 0.1`, the timeline's ScrollTrigger config (`trigger` the
  container, `start: "top bottom"`, `end: "top 30%"`, `scrub: true`), the
  `clipLeft`/`clipRight` and `collapsedLeft`/`collapsedRight` maths, the per-strip
  `fromTo` with `ease: "none"`, `duration: 1` and position `i * 0.1`, the closing
  `fromTo` on all strips from `scale: 1.5` to `scale: 1` at position `0`, and the
  render: one absolutely positioned `<img className="strip">` per strip, each with
  its collapsed `clipPath` inline and `zIndex: strips - i`.
- `src/app/page.js` - the whole page: the two imports, `ReactLenis` with `root`,
  the intro section, the `spotlight` section wrapping six `AnimatedImage`s, and the
  outro section.
- `src/app/globals.css` - the Instrument Serif `@import`, the reset, the body
  colours (`#141414` on `#fff`), the `img` cover rule, the `h1` clamp, the `section`
  rule, the full-height intro and outro, the `.images` column, the `.img` box at
  `45%` with `aspect-ratio: 5 / 6` and its odd/even alignment, the `.strip` rule
  with `will-change: clip-path, transform`, and the `1000px` media query.

## What is reconstructed

- **The six images** in `public/`. The video's demo uses its own photography and
  never shows the files. These are generated gradient placeholders.
- **`package.json`, `next.config.mjs`, `jsconfig.json`, `src/app/layout.js`.** The
  video shows the file tree but never opens these files, so the versions and the
  `@/*` path alias are mine.
- **`src/app/gallery/page.js` and its styles.** Not in the video. It is a second
  page that puts the same component in a project grid, added to show the `strips`
  prop doing something different (14 strips instead of 20).
- Nothing else. The component's behaviour, its numbers and its structure are as the
  video shows them.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

Next 15, React 19, GSAP 3.13 with `@gsap/react`, Lenis 1.3. `npm run build`
completes cleanly and prerenders both routes.

## How it works

Each strip is a full copy of the image, clipped to one vertical slice. Its collapsed
state is `inset(0% collapsedRight% 0% collapsedLeft%)`, which for strip `i` leaves a
zero-width line at that strip's left edge, so every strip starts as a thin sliver of
itself. Its open state is `inset(0% clipRight% 0% clipLeft%)`, which is that strip's
own slice, widened by the `0.1` overlap on both sides so neighbouring strips overlap
slightly and no seams show.

The timeline holds one `fromTo` per strip, each one unit long and each starting
`i * 0.1` later than the one before it, so the strips open in a wave from left to
right. A final `fromTo` on the whole set runs for the timeline's full duration from
`scale: 1.5` to `scale: 1`, so the picture settles as it opens. Everything is
scrubbed by scroll between the moment the image's top hits the bottom of the
viewport and the moment it hits 30% up the viewport.

Because `strips` is a prop, the number of strips, the width of each and the length
of the stagger all follow from it.

## Verification

Built and screenshot-verified in headless Chrome at 1440x900 and 1440x1100, scrolled
to fixed offsets:

- `verify-video9-260.png` - the intro and the first image entering, strips still
  mostly collapsed.
- `verify-video9-blinds.png` - a close crop of the first image mid-reveal: the left
  strips open, the right ones still thin lines.
- `verify-video9-560.png` - further down, most strips open, the last few still
  closing.
- `verify-video9-gallery-900.png`, `verify-video9-gallery-1500.png` - the gallery
  page with 14-strip tiles, the lower row mid-reveal.

The live values were read at the same time to confirm it is the animation and not a
lucky still: at scroll 300 the computed `clip-path` of strips 0, 5 and 10 were
`inset(0% 94.9% 0% 0%)`, `inset(0% 71.26% 0% 24.93%)` and
`inset(0% 48.81% 0% 49.98%)` while strips 15 and 19 were still
`inset(0% 25% 0% 75%)` and `inset(0% 5% 0% 95%)`, which is the stagger caught
mid-flight. The only console message is a favicon 404.

## Attribution

The component, the page and the styling are the work of **Codegrid**
(https://www.youtube.com/@Codegrid), which sells its source separately at
https://codegrid.gumroad.com/l/codegridpro. This project is a transcription of what
the video shows for study, with the placeholders and scaffolding noted above. It is
not the user's own work and the attribution must not be stripped.

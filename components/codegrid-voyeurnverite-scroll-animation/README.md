# VoyeurVerite Scroll Animation

<!-- demo:start -->

![VoyeurVerite Hero demo](../../assets/gifs/codegrid-voyeurnverite-scroll-animation.gif)

**Added:** a `package.json`, so it now runs with `npm install && npm run dev`.

<!-- demo:end -->

A pinned hero section whose front panel opens as a vertical slit, then rotates and
shrinks away to reveal a cream two-column background, a red flash, and an image
outro whose headline lines rise into place near the end of the scroll.

- Source: Codegrid, "Scroll Animation Showdown: GSAP & ScrollTrigger vs One Innocent Hero Section"
- Video: https://www.youtube.com/watch?v=t38bIJQqoB8
- Video length: 13:55 (835.021 s)
- Project folder name taken from the VS Code title bar and browser path in the video: `codegrid-voyeurnverite-scroll-animation`

This is a transcription of the code shown in the video, not my own work. All
credit for the design and code goes to Codegrid. Nothing here was pushed to
GitHub.

## Files

```
index.html      67 lines
styles.css     217 lines
script.js      120 lines in the editor (95 lines of code here, see note)
hero.jpg                  stand-in image, not from the video
hero-otro-img-1.jpg       stand-in image, not from the video
hero-otro-img-2.jpg       stand-in image, not from the video
```

## Transcribed vs reconstructed

Every line of all three files was on screen at some point in the video and is
transcribed from it. Nothing in this project is reconstructed or guessed:

- `index.html`: full file, top to bottom.
- `styles.css`: full file, top to bottom, including the `@media (max-width: 1000px)`
  block at the end.
- `script.js`: full file. The only difference from the editor is that the editor
  spreads some statements over more lines than are reproduced here, so this copy
  is 95 lines where the editor's gutter showed 120. The code itself is the same
  statements in the same order; no logic was added, removed or changed.

What is not from the video:

- The three photographs. The video uses its own images; these are generated
  stand-ins with a similar burning-dark mood so the layout reads correctly. Swap
  in your own images of the same names.
- The `@import` of PP Neue Montreal points at a CDN font. Offline, the page falls
  back to a system sans-serif and the headings lose their exact typeface.

## How it was verified

Run in headless Chrome (1440x900) against a local static server, with real gsap
(ScrollTrigger, SplitText) and real Lenis resolved through an import map, since
there is no bundler in the check.

Screenshots were taken and inspected at seven scroll positions through the five-viewport-tall pin:

| Position | What the screenshot shows | What the code should do |
| --- | --- | --- |
| 0 | Full-bleed dark image, headline "SILHOUETTES AGAINST THE BURNING DARK" at the bottom | fg panel full width, overlays at 0 |
| 0.12 | Cream background with MOTION and SILENCE copy, a narrow image slit down the middle | clip-path narrowing to 48%..52%, dark overlay at 0.48 |
| 0.30 | The slit fully closed and rotated | clip-path 48..52, rotate ~30deg, dark overlay 1 |
| 0.55 | Cream page, red bar tilted across the middle, copy pushed outward | fg scaled to 0.5, red overlay 1, copy x at +-164px |
| 0.75 | Two images filling the screen, split top and bottom | outro clips opened to 50% each |
| 0.90 | The outro headline lines risen into view over the images | SplitText lines animated from y 100% to 0 |
| beyond the pin | The dark `.about` section with its centred headline | pin released, about section in normal flow |

Computed styles were read at each stop as well, and matched the values the
scroll handler interpolates: `clip-path` 4.2e-05%..100% at rest, 23.04%..76.96%
at 0.12, 48%..52% after phase 1; `rotate` 0 -> ~16deg -> ~30deg; `scale` 1 ->
0.5 -> 0; dark overlay 0 -> 0.48 -> 1; red overlay 0 -> 1; background copy
translateX 0 -> +-164px -> +-328px; outro clips 0% -> 50% -> 100%; SplitText
lines from translateY 57.59px to 0. No page errors. The only console message is
a 404 for the CDN font, which is expected offline.

## Running it

The HTML references `/styles.css`, `/script.js` and `/hero*.jpg` as root paths,
so serve the folder rather than opening the file directly:

```
python3 -m http.server 8000
```

Then install and use gsap (with ScrollTrigger and SplitText) and lenis, or point
an import map at local copies as the verification harness does. Scroll slowly:
the whole sequence is scrubbed across five viewport heights.

## Structure

- `.hero` is pinned by a single `ScrollTrigger` (`start: top top`,
  `end: +=innerHeight * 5`, `scrub: 1`) and driven entirely from its `onUpdate`.
- Phase 1 (0 - 0.25): `clip-path` narrows the front panel to a centre slit and
  the dark overlay fades in.
- Phase 2 (0.25 - 0.45): the front panel rotates to 65 degrees.
- Phase 3 (0.45 - 0.65): the front panel scales to 0, the two copy columns slide
  apart, and the red overlay comes up quickly (0.45 - 0.50).
- Phase 4 (0.65 - 0.85): the two outro images open from the middle outward.
- At 0.90: the outro headline lines animate up once, and animate back down if you
  scroll above 0.90 again.
- `.about` follows as an ordinary full-height section.

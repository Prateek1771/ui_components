# WeroWallet Scroll Animation

<!-- demo:start -->

![WeroWallet Stroke Drawing demo](../../assets/gifs/codegrid-werowallet-scroll-animation.gif)

<!-- demo:end -->

A pinned scroll-scrubbed SVG "stroke drawing" section, rebuilt from a Codegrid tutorial.

- Source video: https://www.youtube.com/watch?v=_2bYFpRmuRY
- Video title: "WeroWallet Scroll Animation | Codegrid"
- Length: 11:10 (670 s)
- Original channel: Codegrid

This project is a rebuild of the technique shown in that video. The design and code are
Codegrid's; this copy is a study reproduction, not original work of mine.

## What it does

Three full-height sections share one pink-to-yellow gradient:

1. `.intro` — "Blink and you'll miss it".
2. `.spotlight` — pinned for four viewport heights while a `gsap.timeline()` is scrubbed.
   13 curved SVG paths draw themselves in a staggered order (each path is duplicated into a
   wider dark "outline" layer behind a slightly narrower yellow "fill" layer, so every stroke
   reads as a yellow band with a thin dark edge). Once every stroke has finished drawing, the
   first message fades out and the second fades in at exactly that moment, three white
   sparkles pop in and out, then the same strokes retract in reverse to reveal the gradient.
3. `.outro` — "Told you it was worth it".

## Files

```
index.html    markup: intro, pinned spotlight (13 stroke paths + 3 sparkles), outro
styles.css    gradient sections, absolute content layers, stroke/sparkle hooks
script.js     Lenis smooth scroll + ScrollTrigger pin + the scrubbed timeline
vendor/gsap   GSAP 3 with ScrollTrigger (copied from node_modules)
vendor/lenis  Lenis smooth scroll
shots/        headless Chrome captures of the verified states
```

## Running it

ES modules and an import map are used, so serve the folder rather than opening the file:

```
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Transcription notes

Everything shown on screen in the video was transcribed from the frames: `index.html` in full,
`styles.css` in full (104 lines), and `script.js` in full. Three small additions or judgement
calls are called out here rather than left implicit:

- **Import map (added).** The video loads GSAP and Lenis from npm through its bundler. To make
  the project run as plain static files, `index.html` carries an 11-line import map pointing
  `gsap`, `gsap/ScrollTrigger` and `lenis` at `vendor/`, and the libraries are vendored. This is
  the only change to the markup beyond what was typed on screen.
- **`const sparkles = document.querySelectorAll(".sparkle");`** — the video's `script.js` uses
  `sparkles.forEach(...)` for the sparkle timeline, but the frame where that binding is declared
  was never on screen (the editor scrolled past it). The one line above is the declaration the
  code needs; it is reconstructed, not transcribed.
- **A stray `});`** appears at one point in the video's `script.js` while the timeline is being
  built, and is gone in the finished file. It was treated as an editing artifact and omitted, so
  the delivered script is balanced and runs.

`OUTLINE_WIDTH`, `SPOTLIGHT_PIN_HEIGHT`, the draw order array `[0, 12, 2, 10, 4, 8, 6, 1, 3, 5, 7, 9, 11]`
and the stagger/wobble helpers are transcribed as typed.

## Verification

Built as static files and run in headless Chrome at 1440x900 with a scripted scroll through the
pinned range (`shots/01-intro` … `shots/08-outro`). Measured, not just eyeballed:

- 13 stroke paths, each cloned into an outline layer (26 `<path>` elements total after setup).
- Dash offsets start at the full path length (1598 px) and reach 0 as the section is scrubbed;
  the stagger order is visible mid-scroll (one path at 221 px while another is at 629 px).
- The message swap fires at the covered moment: `.spotlight-content-in` opacity 1 -> 0 and
  `.spotlight-content-out` 0 -> 1.
- The three sparkles animate scale 0 -> 1 with rotation, then back to 0.
- On the way out the dash offsets go negative (-370, -914, -234 mid-scroll, -1598 at the end),
  which is the reverse retraction.
- `.spotlight` stays pinned at top: 0 through the range and releases afterwards.
- Only console error: a favicon 404. No page errors.

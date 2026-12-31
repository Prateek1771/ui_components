# BucksSauce — Landing Page Reveal (GSAP preloader → hero)

<!-- demo:start -->

![BucksSauce Reveal demo](../../assets/gifs/codegrid-buckssauce-landing-page-reveal.gif)

**Added:** a `package.json`, so it now runs with `npm install && npm run dev`.

<!-- demo:end -->

Recreated from the Codegrid tutorial **"Landing Page Reveal Animation? GSAP Ordered the Whole Menu"**
(YouTube: https://www.youtube.com/watch?v=LOofDiCkk0Y, length 13:05 / 785.021 s).

The design, code and animation are Codegrid's, not mine. This folder is a transcription of the
tutorial for study purposes; all credit goes to Codegrid.

## What is here

| File | Source |
| --- | --- |
| `index.html` lines 1-47 | transcribed verbatim from the editor frames |
| `index.html` lines 48+ (hero image tag, `.hero-footer`, closing tags, script tag) | reconstructed — this part of the file is never shown on screen |
| `styles.css` (all 226 lines) | transcribed verbatim from the editor frames |
| `script.js` (all 159 lines) | transcribed verbatim from the editor frames |
| `logo.png`, `item1-4.png`, `hero.png` | generated stand-ins — the tutorial's real photos and PNG cut-outs are never shown |

## Running it

`script.js` uses bare ES module imports (`gsap`, `gsap/SplitText`), as in the video's Vite project.
Either run it under Vite (`npm create vite`, `npm i gsap`, keep the files at the project root) or add
an import map in `index.html`:

```html
<script type="importmap">
  { "imports": { "gsap": "/vendor/gsap/index.js", "gsap/SplitText": "/vendor/gsap/SplitText.js" } }
</script>
```

Assets are referenced with root-absolute paths (`/styles.css`, `/item1.png`), matching the original,
so serve the folder from a web root (`python3 -m http.server`) rather than opening the file directly.

## What the animation does

1. Four `.preloader-revealer` layers sit stacked over a `.preloader-bg`, each clipped to
   `circle(0%)`. They open one after another to `circle(150%)`, 1.25 s each, overlapping by 1 s,
   so the screen wipes through gold, orange, red and back to near-black.
2. The four food cut-outs (`.item`) scale up from 0 and fly out to four corners with
   `power3.out`; each one starts a looping `sine.inOut` float on its `<img>` in `onStart`.
3. The centred `.preloader-logo` fades and scales in, the preloader background is set to
   `display: none`, and a 1 s spacer beat holds before the exit.
4. The floating tweens are killed, the items and the big logo fly off screen with `power2.in`
   while the nav logo, nav links, headline characters (elastic stagger), footer lines and the
   orange hero circle with the shake arrive underneath. Finally `.preloader` is set to
   `display: none`.

## Notes on the recording

- The author never closes the `items.forEach` / inner block correctly around line 84: the
  timeline's remaining tweens end up inside the `document.fonts.ready.then()` callback rather
  than inside the loop. It still works because the `});` at line 159 closes the callback. This
  is reproduced exactly as it appears on screen.
- The video shows the editor only from the middle of `styles.css` onward; `index.html` is on
  screen for roughly the first 47 lines. Everything listed as reconstructed above is my own
  sensible filler, not the author's code.
- The tutorial's own images (a burger, fries, a beer, a pizza slice, a milkshake photo and the
  fork-and-spoon logo) are only ever visible in the browser preview, never as files. The PNGs
  here are drawn stand-ins with the same names, sizes and roles, so the layout and timing match.

## Verification

Checked in headless Chrome (1440×900) with GSAP and SplitText loaded from a local install via an
import map. Six screenshots in `shots/` walk the sequence: revealer wipe, items flying out,
logo beat, exit, and the settled hero. No console errors from the page itself. The final frame
matches the video's end state: dark page, cream logo top-left, right-aligned nav, large condensed
cream headline, orange circle with the shake at bottom centre, `LOCALLY SOURCED` / `ALWAYS WELCOME`
at the bottom corners.

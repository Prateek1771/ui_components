# GoodFella Landing Page Reveal (Codegrid) - rebuilt from the tutorial video

<!-- demo:start -->

![GoodFella Reveal demo](../../assets/gifs/codegrid-gsap-hero-loading-page-review.gif)

<!-- demo:end -->

Tutorial video: https://www.youtube.com/watch?v=9vrLnWhtlBI
Channel: Codegrid (https://www.youtube.com/@codegrid)
Video title: "Animated Landing Page? GSAP Loaded a Preloader, Wiped the Screen, and Painted the Hero in ASCII"
Length: 11:00 (660 s)

This is a study rebuild of the project shown in that video, made by reading the code off the
screen. It is not my original work and it is not endorsed by Codegrid. All credit for the design
and the code in the video belongs to Codegrid.

## What this is

A one-screen landing page with a staged intro. An orange preloader holds a small block that
unfolds into a row of squares while "Loading" fades in character by character. The orange overlay
is then wiped away by animating a conic-gradient mask, the nav drops in, and each headline line is
revealed by a pair of coloured blocks (white, then orange) that scale across it and back. The hero
photograph is converted to an ASCII grid on a canvas, one span per character, and those characters
fade in and then turn orange in a radial wave that starts at the centre of the image. Built with
Vite and GSAP (with the SplitText plugin).

## Files

- `index.html` - page markup (preloader, nav, hero)
- `styles.css` - all styles, including the conic-gradient mask and the ASCII grid
- `script.js` - ASCII conversion, SplitText setup and the whole GSAP timeline
- `public/logo.svg` - placeholder wordmark (see below)
- `public/hero-img.jpg` - placeholder hero photograph (see below)
- `screenshots/` - verification screenshots

## Run it

```
npm install
npm run dev      # or: npm run build && npm run preview
```

## Copied from the video vs reconstructed

The rule for this batch: where code is visible on screen, it is transcribed, not rewritten.
Every line below marked "transcribed" was read off the editor frames in the video.

| File | Status | Notes |
| --- | --- | --- |
| `index.html` (53 lines) | transcribed | Whole file read off the editor, start to finish. No reconstruction. |
| `styles.css` (346 lines on screen) | transcribed | Every rule read off the editor: the overlay block (52-86), `.preloader-copy p .char` (88-90), the preloader block (92-111), nav (113-124), toggler (137-140), hero copy and media, the ASCII grid rules and the under-1000px media query. Rebuilt file is 278 lines because the editor's blank spacer lines are not reproduced. |
| `script.js` (256 lines) | transcribed except lines 1-4 | Lines 5-256 read off the editor, including the ASCII conversion loop (32-67), the SplitText setup, the per-line reveal timelines and both ASCII wave tweens. |
| `script.js` lines 1-4 | reconstructed | The import/register lines at the top of the file were never scrolled into view. Written as `import gsap from "gsap"`, `import { SplitText } from "gsap/SplitText"` and `gsap.registerPlugin(SplitText)`, which is the setup the rest of the file requires. |
| `public/logo.svg` | reconstructed | The video uses its own logo image; the file is never shown. A plain "IPSUM" wordmark stands in. |
| `public/hero-img.jpg` | reconstructed | The video uses its own portrait photograph, which is not on screen. A generated dark portrait of the same 5:7 proportions stands in, so the ASCII conversion has something to read. |
| `package.json`, `vite` setup | reconstructed | Not shown on screen. Minimal Vite setup with `gsap`, which is the only import the script needs. SplitText ships inside the `gsap` package from 3.13 on; the pinned range is `^3.13.0` and 3.15.1 resolved here. |
| `README.md`, `screenshots/` | added | Not part of the video. |

## Verification

- `npm install` and `npm run build` both pass clean (Vite 7, 8 modules, 81.7 kB JS bundle).
- Rendered in headless Chrome at 1280x800 and screenshotted through the intro:
  - `screenshots/01-preloader-loading.png` - orange overlay, preloader block and "Loading" copy
  - `screenshots/02-preloader-blocks-rotating.png` - the nested blocks unfolded into a row, fading out
  - `screenshots/03-wipe-done-ascii-grey.png` - overlay wiped away, hero photo replaced by the grey ASCII grid before the colour wave
  - `screenshots/04-headline-block-reveal.png` - first headline line revealed behind the white and orange blocks
  - `screenshots/05-settled.png` - the settled page: nav, both headline lines, button, footer line, ASCII grid turned orange
  - `screenshots/06-footer-words-rising.png` - footer words rising out of their mask
  - `screenshots/07-narrow-900.png` - 900px wide viewport, hero stacked by the under-1000px media query
- No page or console errors during the runs.

Notes on the rebuild: the ASCII cell size follows the transcribed line exactly
(`font-size: ${120 / ASCII_COLUMNS}%`), which at 75 columns gives the very fine dithering seen in
the video's own preview. The preloader's "Loading" text is sentence case in the markup exactly as
written on screen.

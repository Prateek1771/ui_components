# Outfit Landing Page Reveal Animation — Codegrid

<!-- demo:start -->

![Outfit Reveal demo](../../assets/gifs/codegrid-outfit-landing-page-reveal.gif)

<!-- demo:end -->

A rebuild of the landing-page preloader/reveal animation from the Codegrid
tutorial "Outfit Landing Page Reveal Animation | Codegrid".

- Source: https://www.youtube.com/watch?v=kbl0OWR19lk
- Channel: Codegrid (https://www.youtube.com/@Codegrid)
- Video length: 8:55 (535 s)
- Original project folder name (from the video's editor title bar):
  `codegrid-outfit-landing-page-reveal`

All credit for the design and the code belongs to Codegrid. This folder is a
study rebuild made by following the tutorial, not original work.

## What it is

A fixed full-screen preloader that plays once on load: six rotated photo cards
scale up from the centre, the word ARCHIVE rises in character by character, a
counter runs 000 to 100, then the cards and the header leave, the preloader
wipes upward and the hero ARCHIVE, nav links and footer words rise into place.

Stack: plain HTML, CSS and ES modules with GSAP (SplitText, CustomEase). No
build step.

## Run it

The page uses root-absolute paths (`/styles.css`, `/script.js`, `/img1.jpg`),
exactly as in the tutorial, so serve the folder as the web root:

    python3 -m http.server 8000

then open http://localhost:8000/. Opening index.html straight off the disk will
not work (module imports and the absolute asset paths need a server).

## Transcription and what is reconstructed

- `index.html`, `styles.css` (153 lines) and `script.js` (149 lines) were
  transcribed from the code on screen in the video, line by line. The editor was
  on screen for the whole build.
- One addition: an import map in `index.html` pointing `gsap`, `gsap/SplitText`
  and `gsap/all` at `vendor/gsap/`. The tutorial resolves those from a bundler's
  node_modules; this folder has no build step, so the same library is vendored
  locally instead. Nothing else in the markup was changed.
- `vendor/gsap/` is the GSAP package (including SplitText and CustomEase) taken
  from a local install. It is the tutorial's library, not tutorial code.
- `img1.jpg` … `img6.jpg` are stand-ins generated for this rebuild. The video
  uses its own stock photographs, which are not redistributable here; any six
  portrait images of the same shape drop in without touching the code.

## Verified

Checked in headless Chrome at 1440x900 against a local static server
(screenshots in `shots/`):

- six `.preloader-img` cards present and scaling in with their set rotations
- preloader ARCHIVE split into 7 characters, counter reads 000 then 096 then 100
- preloader wipe and card/header exit play through to `clip-path` fully closed
- hero ARCHIVE (7 characters), 6 nav words and 3 footer words split and reveal
  to their final positions; nav at top, footer across the bottom
- no console errors other than the browser's automatic favicon 404

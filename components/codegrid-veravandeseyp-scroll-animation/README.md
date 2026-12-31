# Veravandeseyp Scroll Animation

<!-- demo:start -->

![Veravandeseyp Type Wipe demo](../../assets/gifs/codegrid-veravandeseyp-scroll-animation.gif)

<!-- demo:end -->

A scroll-driven type wipe: a fixed "spotlight" panel holds seven full-height SVG words stacked on
top of each other. As you scroll, each word is wiped away upward while the next one grows in from the
bottom, and a small square image sits in the bottom-left corner, scaling in with its word and then
drifting up and out of frame before the next one arrives.

Original tutorial: **Codegrid**, "A Suspiciously Smooth Scroll Animation Where an Image Drifts Off
Like It Has Somewhere to Be (GSAP)"
https://www.youtube.com/watch?v=XCuF9ALLjwo
Video length: 9:20 (560.021 s).

This code was rebuilt from watching that video. It is Codegrid's project, not mine. All credit for
the design and the technique goes to Codegrid.

## Files

- `index.html` (47 lines) - the spotlight frame, seven `.name` divs that fetch their own SVG, six
  `.visual` divs for the images, and the scroll track that gives the page its scroll length.
- `styles.css` (65 lines) - fixed full-viewport spotlight, the stacked absolute `.name` layers, the
  bottom-left `.visual` thumbnail.
- `script.js` (96 lines) - Lenis smooth scroll wired into GSAP's ticker, each `.name` SVG fetched and
  inlined, then `updateNames` / `updateVisuals` driven by a single scrubbed ScrollTrigger.
- `assets/` - `header.svg`, `project_name_1.svg` .. `project_name_6.svg`, `project_img_1.jpg` ..
  `project_img_6.jpg`.

## Run it

Open the folder with any static server (the SVGs are fetched, so `file://` will not work):

```
python3 -m http.server 5500
```

then open http://localhost:5500 and scroll.

## What is transcribed and what is not

- `index.html`, `styles.css` and `script.js` are transcribed line by line from the editor in the
  video. Nothing in the logic is guessed.
- The seven SVG word files and six JPG images in `assets/` are **not** in the video: Codegrid only
  ever shows the finished assets, never their contents. They are generated stand-ins with the same
  filenames, made so the project runs: bold stretched words in the video's yellow / green / purple /
  pink / orange / blue palette, and six abstract images. Swap them for your own art and the code
  behaves identically.

## How it was checked

Rendered in headless Chrome at 1440x900 against a local static server. The page is 700svh tall
(7 words x 100svh) and the fixed spotlight stays in place while the scroll drives it. Screenshots in
`shots/` were taken at 450px scroll intervals:

- `01-y0.png` - first word full bleed, nothing else
- `04-y1350.png`, `06-y2250.png` - mid transition: one word wiping out from the top while the next
  grows from the bottom, and the previous image drifting up and out
- `09-y3600.png`, `11-y4500.png` - later words with their own image
- `13-y5400.png` - final word

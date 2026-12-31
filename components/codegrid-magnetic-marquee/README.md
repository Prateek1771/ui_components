# Magnetic Spotlight Marquee

<!-- demo:start -->

![Magnetic Marquee demo](../../assets/gifs/codegrid-magnetic-marquee.gif)

<!-- demo:end -->

A single full-screen section where a strip of poster images scrolls sideways forever
and follows the pointer up and down. The headline block sits in the middle of the
strip's path with `mix-blend-mode: difference`, so the posters pass through the type.
As the strip drops below its resting line the copy rises by the same amount, and each
text line gets a short velocity "wake" as the strip sweeps past it, which settles back
to zero.

- Source: Codegrid, "Cursor Says Jump, Marquee Says How High (GSAP Animation)"
- Video: https://www.youtube.com/watch?v=Fwr5tUl01_g
- Video length: 10:55 (655.041 s)
- Project folder name taken from the VS Code title bar in the video: `codegrid-magnetic-marquee`
- Page title in the markup: "Magnetic Spotlight Marquee"

This is a transcription of the code shown in the video, not my own work. All
credit for the design and code goes to Codegrid. Nothing here was pushed to
GitHub.

## Files

```
index.html        69 lines in the video, plus an 8-line import map added here
styles.css       157 lines
script.js        151 lines
marquee-img-1.jpg .. marquee-img-6.jpg   generated stand-in posters, not from the video
vendor/gsap/     gsap 3.15.1 core + CSSPlugin + SplitText (+ utils)
shots/           verification screenshots
```

## Transcribed vs reconstructed

All three source files were on screen in the video and are transcribed from the
editor frames:

- `index.html`: full file, from `<!doctype html>` to `</html>` (frames at t=104-153).
- `styles.css`: full file, lines 1-157, including the `@media (max-width: 1000px)`
  block (frames at t=165-348). Nothing reconstructed.
- `script.js`: full file, lines 1-151, from the two imports to the closing of
  `gsap.ticker.add(...)` (frames at t=348-600). Nothing reconstructed.

Two additions that are not in the video:

- An **import map** in `index.html` pointing `gsap` and `gsap/SplitText` at the
  vendored copies in `vendor/gsap/`, so the page runs offline. The video used a
  bundler/dev-server resolution instead.
- The six **poster images** (`marquee-img-1.jpg` … `marquee-img-6.jpg`) are
  generated stand-ins. The video used its own poster artwork, which is not in the
  code and is not reproduced here.

`index.html` keeps the video's absolute paths (`/styles.css`, `/marquee-img-1.jpg`,
`/script.js`), so serve the folder itself as the web root (for example
`python3 -m http.server` from inside the folder) rather than opening the file
directly.

## How it was verified

Served locally and driven in headless Chrome at 1440x900:

- The marquee strip rests with its centre at 175 px (`stripEdgeInset`) and its track
  scrolls continuously (track transform sampled at -283.8 px then -352.7 px, 18 items
  after cloning, 5184 px of track).
- Moving the pointer to the middle of the section lifts the strip (centre 175 → 258 →
  385 px) and moving it low carries the strip down to centre 694 px, inside the
  clamp, while the headline rises (h1 line 1 from 319 px to 99 px, `translateY`
  -219 px).
- Moving the pointer high brings the strip back up (centre 218 px) and the copy
  settles back down.
- `SplitText` produced 16 `.line` elements across the h1, h3 and the two copy
  paragraphs; all six images load (960 px natural width).
- No page errors. The only console entry is the browser's automatic 404 for
  `/favicon.ico`, which this project does not ship.

Screenshots are in `shots/`: `01-rest.png`, `02-strip-at-cursor-mid.png`,
`03-strip-low-content-risen.png`, `04-strip-high.png`, `05-settled.png`.

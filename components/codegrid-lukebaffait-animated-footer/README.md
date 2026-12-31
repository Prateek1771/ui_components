# LukeBaffait Animated Footer

<!-- demo:start -->

![LukeBaffait Footer demo](../../assets/gifs/codegrid-lukebaffait-animated-footer.gif)

<!-- demo:end -->

A footer that lives behind the page and is revealed by scroll. Two photographs of
hands are turned into dot-matrix ASCII, drawn glyph by glyph into a canvas. As the
footer comes up, the hands slide in from the sides, the wordmark characters and the
footer link/copy lines rise into place, and the hands drift with the pointer. Moving
the pointer over a hand lights a random walk of neighbouring cells in orange.

- Source: Codegrid, "Scroll-Triggered Footer Animation With Living ASCII Hands (This Is Pure GSAP Witchcraft)"
- Video: https://www.youtube.com/watch?v=WSFVNidSJlI
- Video length: 14:25 (865.021 s)
- Project folder name taken from the VS Code title bar and browser path in the video: `codegrid-lukebaffait-animated-footer`

This is a transcription of the code shown in the video, not my own work. All
credit for the design and code goes to Codegrid. Nothing here was pushed to
GitHub.

## Files

```
index.html       51 lines in the video, plus a 10-line import map added here
styles.css      143 lines
script.js       329 lines (the editor's file ends at line 330, a trailing blank)
hand-left.jpg             generated stand-in image, not from the video
hand-right.jpg            generated stand-in image, not from the video
vendor/gsap/              gsap 3.15.1 core + CSSPlugin + ScrollTrigger + SplitText + Observer
vendor/lenis/lenis.mjs    Lenis
shots/                    verification screenshots
```

## Transcribed vs reconstructed

All three source files were on screen in the video and are transcribed from the
editor frames:

- `index.html`: full file, from `<!doctype html>` to `</html>`.
- `styles.css`: full file, 1 to 143, including the `@media (max-width: 1000px)`
  block. Nothing reconstructed.
- `script.js`: full file, from the imports to the second `ScrollTrigger.create`
  at the end. Nothing reconstructed.

Two transcription notes, so nothing here reads as more certain than it is:

- The `ASCII_CHARS` ramp on line 49 is a long string of characters that the editor
  renders small. It was read as space-separated glyph pairs,
  `".. .. .. .. .. .. .. .. :: :=+xX#0369"`, and confirmed against the glyphs the
  running page actually draws (the densest cells render as `9`, `6`, `3`, `0`,
  then `#`, `X`, `x`, `+`, `=`, `:`, `.`). If the exact spacing in the original
  differs, it only changes how wide the ramp is, not the effect.
- The editor never re-opened the top of `script.js` after the first pass, so the
  imports and the Lenis setup at lines 1-11 come from that first frame; everything
  from line 13 down comes from later frames. Line numbers in the editor gutter
  drift between passes; the copy here follows the real numbering, verified by a
  second capture pass at a 2-second step over the stretch where the drift was.

What is not from the video:

- `hand-left.jpg` and `hand-right.jpg`. The video uses its own photographs of
  hands. These are generated stand-ins: a dark hand silhouette on a white
  background, which is what the sampler in `script.js` expects (bright pixels map
  to `.` and are skipped, dark pixels map to the dense end of the ramp and are
  drawn in `#803500`). Swap in your own images with the same names and the same
  light-background, dark-hand framing.
- The import map in `index.html`. The video's project runs through a bundler, so
  its `index.html` has no import map. One was added here so the page runs from a
  static server with local copies of gsap, ScrollTrigger, SplitText and Lenis in
  `vendor/`. The transcribed markup and script are unchanged.
- The `@import` of Instrument Sans points at Google Fonts. Offline, the page falls
  back to a system sans-serif and the type loses its exact face.
- The final site shown at the end of the video has a "Luke Baffait." wordmark, an
  email address, a copyright line and GITHUB / LINKEDIN / BEHANCE links in the
  footer. Those are not in the markup in the editor, which still ends on the
  "Blank" / "Canvas" headings. They were a later edit made off-camera, so they are
  not reproduced here rather than guessed at.

## How it was verified

Run in headless Chrome (1440x900) against a local static server, with real gsap
3.15.1 (ScrollTrigger, SplitText) and real Lenis resolved through the import map.
No bundler, no build step.

What the run showed, read from the page and from the screenshots in `shots/`:

| Screenshot | What it shows | What the code should do |
| --- | --- | --- |
| `01-rest.png` | Section "One" on near-black, footer not visible | footer fixed behind the sections at `z-index: 0`, hands off-screen |
| `02-footer-reveal.png` | Footer in view: hand ASCII on both sides, links left, copy right, "Blank Canvas" across the bottom | `reveal` animated to 0, SplitText chars and lines at `yPercent: 0`, canvases drawn |
| `03-hover-highlight.png`, `03b-hover-canvas.png` | A lit orange cluster on the left hand where the pointer is | `highlightCluster` walking up to `CLUSTER_SIZE` neighbours, cells drawn in `HOVER_COLOR` |
| `04-parallax.png` | Hands shifted and scaled with the pointer at a corner | `drift` easing toward the pointer, wrappers at `translate(calc(x + revealX%), y) scale(1.2)` |
| `05-scrolled-back.png` | Footer hidden again after scrolling up | `onLeaveBack: animateOut` pushing chars and lines back down |

Readouts taken during the run:

- Two canvases created, each 3200x4280 device pixels (80 columns x 107 rows,
  `CELL_SIZE` 20, `DPR` 2) for a 900x1200 image, and both carry drawn ink.
- After the reveal: wrapper transforms at `translate(calc(0% + 0px), 0px) scale(1.2)`;
  all 11 SplitText characters on the two headings and all 7 line elements at
  identity transform.
- Pointer over the left hand: 34,970 pixels in the hover colour on that canvas,
  visible as the lit cluster in `03b-hover-canvas.png`.
- Pointer at the bottom-right corner: wrappers at `translate(calc(0% - 5.07px), -7.67px)`
  and `translate(calc(0% + 5.07px), -7.67px)`, i.e. `drift` easing toward the
  pointer with the two hands mirrored, `scale` at 1.2.
- After scrolling back above the trigger: characters back to `translateY 270px`
  (125% of their own height) and wrappers back to `-125%` / `+125%`.
- No page errors. The only console message is a 404 for the favicon.

## Running it

The HTML references `/styles.css`, `/script.js` and `/hand-*.jpg` as root paths,
so serve the folder rather than opening the file directly:

```
python3 -m http.server 8000
```

The page needs gsap (with ScrollTrigger and SplitText) and Lenis. Either install
them and use a bundler, or keep the import map in `index.html` pointed at local
copies as this copy does. Scroll past the three sections slowly: the footer is
fixed behind them and the reveal fires when the `.footer-revealer` spacer reaches
the middle of the viewport.

## Structure

- Three full-height `section`s sit above a fixed `footer` (`z-index: 0`), so the
  page background is the sections and the footer only shows through the
  `.footer-revealer` spacer at the end.
- `splitHeadingChars()` splits the two headings into characters and drops them to
  `yPercent: 125`; `splitContentLines()` splits the link and paragraph text into
  masked lines and drops them to `yPercent: 100`.
- `buildCells()` draws each hand image into an 80-column canvas, samples the pixel
  brightness per cell, and keeps every cell above the `.` step of the ramp.
- `setupHand()` sizes a second canvas and runs a `requestAnimationFrame` loop that
  redraws the glyphs and the lit clusters every frame.
- `hoverHand()` maps the pointer onto the ASCII grid and, within `HOVER_RADIUS`
  cells, starts `highlightCluster()`, a random walk of up to `CLUSTER_SIZE`
  neighbouring cells, each lit for `HIGHLIGHT_LIFETIME` ms.
- `renderParallax()` eases `drift` toward the pointer target and writes the hand
  wrapper transforms every frame; `reveal` is the value the two scroll triggers
  animate between `-125 / 125` and `0 / 0`.
- Two `ScrollTrigger`s on `.footer-revealer`: `top 50%` calls `animateIn`,
  `top 85%` with `onLeaveBack` calls `animateOut`.

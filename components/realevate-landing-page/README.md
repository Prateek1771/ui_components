# Realevate — Landing Page Reveal Animation

<!-- demo:start -->

![Realevate Reveal demo](../../assets/gifs/realevate-landing-page.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial video **"Landing Page Reveal Animation? GSAP Took the Night Off and Still Delivered"**
(YouTube ID `hnvj84yfs68`, https://www.youtube.com/watch?v=hnvj84yfs68, duration 630 s / 10:30).

All credit for the design and the original code goes to **Codegrid**. This folder is a study rebuild of the
tutorial's project, not my own work. Nothing here is published or pushed anywhere.

## What it is

A full-screen landing page for a fictional photography archive ("Lumen", "Long Exposure"): a dark overlay
counts up 27 → 42 → 68 → 99, the overlay wipes away, the nav logo, the giant marquee headline and the copy
rise into place with a masked line reveal, and six stacked photographs clip open one after another in the
centre of the page.

Stack: Vite + GSAP 3 (CustomEase, SplitText).

## How to run

```bash
npm install
npm run dev      # dev server
npm run build    # production build (verified clean: vite 6.4.6, 10 modules, ~87 kB JS)
npm run preview
```

## Copied from the video vs. reconstructed

The code was transcribed frame by frame from the editor as it appears on screen. Where the editor was
readable the code below is what the author typed, character for character, including his class names,
selector strings, durations and easing names.

| File | Copied off the screen | Reconstructed |
| --- | --- | --- |
| `index.html` | Everything: nav (Archive / logo / Commission), marquee with five `<h1>Long Exposure</h1>`, hero copy, callout, overlay with two `.digit-col`, six `.hero-img` images, footer, script tag. | Nothing. |
| `styles.css` lines 1-22, 44-233 | All of it, verbatim (imports, `--dark`/`--light`, resets, nav, `.nav-item`, footer, `.hero`, `.hero-overlay` with its `clip-path`, `.hero-img-wrapper`, `.hero-img`, `.hero-img-wrapper img`, `.hero-copy`, `.marquee`, `.marquee-track h1`, `.counter` with `--digit-h`, `.digit-col span`, `.line`, the 768 px media query). | lines 23-43 (the opening of the `nav` rule plus a link reset) and lines 147-151 (the opening of the `.hero-copy p` rule). The editor jumped over both regions between sampled frames, so they were never visible. |
| `script.js` lines 1-97 | The GSAP/CustomEase/SplitText imports, `DOMContentLoaded` wrapper, `registerPlugin`, the `hop` CustomEase, the `splitText` helper, the digit-column builder, `digitHeight` measurement, `animateCounterTo` (27 / 42 / 68 / 99 at 1 s / 1.75 s / 2.5 s / 3.25 s), the marquee tween (`x: -marqueeItemWidth`, 7.5 s, repeat -1) and the six-image `.hero-img` timeline (clip-path polygon in, `scale: 1` on the inner image, 1.5 s, `hop`, `index * 0.5` stagger). | The reveal timeline that the transcribed `tl` belongs to: the overlay wipe, the nav-logo rise, the marquee rise and the `.line` stagger. Its declaration was never legible in any sampled frame, only its use. |
| `public/img1-6.jpg`, `public/logo.svg` | Nothing — the video never shows the author's image files. | Placeholder solid-colour JPEGs and a text logo, so the page renders. Swap in real photographs and a real logo for a faithful look. |

Two honest caveats:

- The `hop` easing was read as `CustomEase.create("hop", "0.8, 0, 0, 0.02, 1")`, which GSAP rejects as an
  invalid CustomEase (five values). The build uses `"0.8, 0, 0.2, 1"`, the closest valid cubic-bezier to
  what is on screen. The exact control points are the one value in this project I could not read reliably.
- The counter's digits roll with `y: -digit * digitHeight`; the CSS sets `--digit-h: 1.65rem` after using
  it in the same rule, which is what the editor shows.

## Verification

- `npm install` and `npm run build` both succeed in this environment (vite 6.4.6, 10 modules transformed,
  no warnings).
- Rendered at 1280x800 in headless Chrome and screenshotted at 1.2 s, 3.6 s, 5.2 s, 6 s, 7.5 s and 12 s:
  the overlay counter counts, the wipe reveals the page, the nav and marquee lines rise, the copy fades up,
  and the photograph card clips open in the centre. Layout and type scale match the finished page shown at
  the end of the video.
- Not verified: the exact easing curve, and the real photographs/logo (not shown in the video).

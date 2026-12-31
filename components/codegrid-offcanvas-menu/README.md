# Off-Canvas Menu (Codegrid) - rebuilt from the tutorial video

<!-- demo:start -->

![Off-Canvas Menu demo](../../assets/gifs/codegrid-offcanvas-menu.gif)

<!-- demo:end -->

Tutorial video: https://www.youtube.com/watch?v=JsXqmhGMJcM
Channel: Codegrid (https://www.youtube.com/@codegrid)
Video title: "The GSAP Responsive Off-Canvas Menu That Treats Your Page Like a Trapdoor"
Length: 10:30 (630 s)

This is a study rebuild of the project shown in that video, made by reading the code off the
screen. It is not my original work and it is not endorsed by Codegrid. All credit for the design
and the code in the video belongs to Codegrid.

## What this is

A full-screen dark site with a two-line hamburger button. Clicking it slides the whole page down
and scales it into a rounded "trapdoor" panel, revealing a three-column off-canvas menu above it.
Menu links are split into words and stagger up from behind a mask. Scrolling the page hides the
logo and the button (they slide out sideways); scrolling back brings them in. Built with Vite,
GSAP (with the SplitText plugin) and Lenis for smooth scrolling.

## Files

- `index.html` - page markup (nav, menu, page sections)
- `styles.css` - all styles
- `script.js` - GSAP timeline, SplitText word masking, Lenis smooth scroll and nav hide/show
- `public/logo.svg` - placeholder wordmark (see below)
- `public/hero.jpg` - placeholder hero image (see below)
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
| `index.html` (58 lines) | transcribed | Whole file read off the editor, start to finish. No reconstruction. |
| `styles.css` (191 lines) | transcribed | Whole file read off the editor, start to finish, including the shared `section` rule and the under-1000px media query. No reconstruction. |
| `script.js` (74 lines) | transcribed | Whole file read off the editor, including the `menuCols.forEach` word-stagger block. |
| `public/logo.svg` | reconstructed | The video uses its own logo image; the file is never shown. A plain placeholder wordmark stands in. |
| `public/hero.jpg` | reconstructed | The video uses its own hero photograph, which is not in the repo on screen. A generated dark-corridor placeholder of the same proportions stands in. |
| `package.json`, `vite` setup | reconstructed | Not shown on screen. Minimal Vite setup with `gsap` and `lenis`, which are the two imports the script needs. SplitText ships inside the `gsap` package in the version pinned here. |
| `README.md`, `screenshots/` | added | Not part of the video. |

## Verification

- `npm install` and `npm run build` both pass clean (Vite 7, 9 modules, ~104 kB JS bundle).
- Rendered in headless Chrome at 1280x800 and driven through the actual interactions:
  - `screenshots/01-hero-closed.png` - hero at rest, logo and hamburger visible
  - `screenshots/02-menu-opening.png` - mid-animation, page sliding down with rounded corners, hamburger morphed to an X
  - `screenshots/03-menu-open.png` - menu settled, three columns of links revealed, page panel below
  - `screenshots/04-menu-closed-again.png` - back to the closed state, identical to shot 01
  - `screenshots/05-about-scrolled.png` - scrolled to the about section with the nav hidden, matching the hide-on-scroll behaviour
  - `screenshots/06-mobile-menu-open.png` - 900px wide viewport, menu stacked into a single column (the under-1000px media query) with the page panel at 65svh
- No console or page errors during any of the runs.

Not reproduced: the video's own logo art and hero photograph (placeholders instead), and the exact
font file is loaded from Google Fonts exactly as the CSS does it.

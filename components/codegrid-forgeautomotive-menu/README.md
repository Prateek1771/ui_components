# ForgeAutomotive full-screen menu (Codegrid) - a 3D page-to-menu transition with per-character link hovers

<!-- demo:start -->

![ForgeAutomotive Menu demo](../../assets/gifs/codegrid-forgeautomotive-menu.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"This GSAP Menu Didn't Come to Fit In, It Came to Fill Up Your Whole Screen and Look Good Doing It"**
https://www.youtube.com/watch?v=Mfl91qz8N-s (7:20)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video runs 7 minutes 20 seconds. The first stretch is the finished site: a dark editorial page, then
the nav "Menu" click folding the whole page down to a small card while a full-bleed dark-red menu flies
forward out of the background and resolves from blur. From about 2:50 onward the rest of the runtime is
VS Code with `index.html`, `styles.css` and `script.js` open, and all three files were typed on camera and
legible, so all three are transcribed in full.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-97: doctype, head with the `/styles.css` link and `<title>ForgeAutomotive Menu \| Codegrid</title>`, the fixed `nav` with `.nav-logo` and `.nav-toggler`, the `.menu` overlay holding `.menu-content` (three `.menu-link` items pointing at `/catalog`, `/builds`, `/garage`, a `.menu-secondary-links` row of Imprint / Press / Privacy, and the three-part `.menu-footer`), then the `.page-container` > `.page-content` article with four headings and two images, and the module script tag. |
| `styles.css` | **Transcribed.** The whole file, lines 1-235: the Google Fonts `@import` for DM Sans and Instrument Serif, the reset, the `h1` / `p` / `a` / `img` type rules, the fixed `nav`, the `.menu` overlay (`background-color: #600306`, `transform-style: preserve-3d`, `perspective: 1000px`), the `.menu-content` starting pose (`translateZ(350px)`, `filter: blur(10px)`, `opacity: 0`), the giant serif link sizes, the `.line` / `.clone` / `.char` scaffolding the script depends on, the three-column `.menu-footer`, the scrollable `.page-container` with its full-size `clip-path` and `scale(1)`, `.page-content`, and the `max-width: 1000px` block. |
| `script.js` | **Transcribed.** The whole file, lines 1-89: the gsap / SplitText / Lenis imports and `registerPlugin`, Lenis bound to `.page-container` / `.page-content` and driven by a `requestAnimationFrame` loop, the element refs and `isMenuOpen` flag, the paused `tl` timeline whose first tween folds the page (`clipPath` to a zero-area polygon plus `scale: 0.5`) and whose second brings the menu in (`z: 0`, blur to 0, opacity 1, overlapping by `-=0.8`), the click handler that plays or reverses it, and the hover block that splits every menu link into original and clone characters and rolls them with a staggered `yPercent`. |
| `package.json`, `.gitignore`, `public/nav-logo.svg`, `public/logo.svg`, `public/img1.jpg`, `public/img2.jpg` | **Reconstructed.** The project was already scaffolded before the recording starts (the video only ever shows the Vite dev server at `localhost:5173`), and the logo and photo assets never appear in the editor. The scaffold here is Vite 5 plus `gsap` and `lenis`, the two packages the script imports. The two logos are small placeholder SVGs standing in for the logoipsum wordmark and the "UG" mark in the footer, and the two images are generated dark studio-with-car stand-ins; drop in real files at the same paths and nothing else changes. |

Reading notes. `h1` in the stylesheet carries `letter-spacing: -2%`; a percentage is not a valid
`letter-spacing` value, so browsers ignore that declaration. It is kept exactly as typed on camera rather
than "fixed", because this is a transcription. The `.menu` overlay sits on top of the page from the first
paint with its content invisible (`opacity: 0`, blurred, pushed 350px back in Z), so the page is
interactive underneath until the timeline brings the menu forward.

## How it works

Two layers, both fixed. `.page-container` is the scrollable page, sized to the viewport and clipped to a
full rectangle. `.menu` is the overlay behind the scene: a 100svh dark-red plane with `perspective: 1000px`
on it and its `.menu-content` pushed 350px toward the viewer, blurred and fully transparent.

Clicking `.nav-toggler` flips `isMenuOpen` and plays or reverses a single paused GSAP timeline. The first
tween folds the page away by animating its `clip-path` from a full rectangle to a zero-area polygon at the
centre while scaling it to 0.5, which reads as the page shrinking into a card in the middle of the screen.
The second tween, starting 0.8s before the first ends, brings the menu forward: `z` to 0, blur to 0, opacity
to 1. Reversing the timeline plays both backwards, so the page unfolds out of the card and the menu drops
back into depth.

The hover effect on every menu link is built once at load. Each `<a>` is rewritten to hold two stacked
spans, `.line.original` and `.line.clone`, both split into characters by SplitText; the clone is pushed
down by `yPercent: 100` and clipped by the link's `overflow: hidden`. The script pairs each original
character with its clone into one flat array, and a `mouseenter` rolls the whole array up by `yPercent:
-100` with a 0.2s `amount` stagger, so the letters lift out one after another and the clones rise into
their place. `mouseleave` sends the same array back to 0 with the stagger running `from: "end"`, so the
letters fall back in reverse order. Both tweens use `overwrite: true` so a fast in-and-out never leaves a
half-finished roll behind.

## Run it

```bash
npm install
npm run dev
```

## Screenshots

Captured at 1280x800 from the built page (`npm run build`, then serving `dist`):

| File | What it shows |
| --- | --- |
| `screenshots/01-page.png` | The page at rest: nav, the first heading and the first image |
| `screenshots/02-opening.png` | Mid-transition, the page folded into a card while the menu comes forward |
| `screenshots/03-menu-open.png` | The finished menu: CATALOG / BUILDS / GARAGE, the secondary links, and the three-part footer |
| `screenshots/04-hover.png` | CATALOG caught mid-roll, characters lifting out with the clones rising behind them |
| `screenshots/05-hover-done.png` | The same link at the end of the roll |
| `screenshots/06-closed-again.png` | After clicking Menu again: the timeline reversed back to the page |
| `screenshots/07-narrow-menu.png` | 760px wide: the menu open with the secondary links stacked and the two outer footer columns hidden |

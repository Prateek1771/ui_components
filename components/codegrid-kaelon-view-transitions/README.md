# Kaelon view transitions (Codegrid) - page transitions with the View Transition API in Next.js

<!-- demo:start -->

![Kaelon View Transitions demo](../../assets/gifs/codegrid-kaelon-view-transitions.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"The View Transition API Bible for Next JS Page Transitions (Thou Shalt Not Use Libraries)"**
https://www.youtube.com/watch?v=PcCi95eLIFE (10:40)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video runs 10 minutes 40 seconds. It starts on the finished site - a black page with a white navbar,
a huge `KAELON` hero, then `/projects` (four stacked portrait photos scrolling in a Lenis wrapper) and
`/info` (a two-column page, photo left, a paragraph that masks up line by line). Every page change slides
and clips the incoming page in while the outgoing page scales back and rotates away, and the navbar stays
still through all of it because it is given its own named view transition. Most of the runtime is VS Code
with the project open and each file typed on camera; a few stretches are the preview only, which is where
the gaps below come from.

| File | State |
| --- | --- |
| `next.config.mjs` | **Transcribed.** The scaffold comment, `const nextConfig = { experimental: { viewTransition: true } }` and the default export. |
| `src/app/template.jsx` | **Transcribed.** The whole file: `"use client"`, `import { ViewTransition } from "react"`, and the wrapper with `enter="page-enter" exit="page-exit" default="none"`. This is the whole trick - a template re-mounts on navigation, so every route change is wrapped in a `ViewTransition`. |
| `src/components/Navbar.jsx` | **Transcribed.** The whole file, 27 lines. Three `next/link` items (Home / Projects / Info) inside `.navbar-items`, plus the `style={{ viewTransitionName: "navbar" }}` that is added on camera while he explains named transitions. |
| `src/app/page.js` | **Transcribed.** The whole file, 38 lines: a GSAP `SplitText` on `.home h1` with `types: "chars", mask: "chars"`, `gsap.set(..., { y: 400 })`, then a 1s `power3.out` tween with `stagger: 0.075` and `delay: 1.125`. |
| `src/app/projects/page.js` | **Transcribed.** The whole file, 20 lines: `ReactLenis` with `className="projects"` and `options={{ wrapper: undefined }}` around `.projects-container` and four `<img>` tags (`/img1.jpeg` … `/img4.jpeg`). |
| `src/app/layout.js` | **Transcribed.** The whole file, 22 lines: the `globals.css` import, `<ReactLenis root />`, `<Navbar />`, the metadata title and description. |
| `src/app/globals.css` | **Transcribed except lines 48-51 and 154-155.** Captured end to end from the on-screen file apart from two short runs that were never scrolled into view: the link rule that ends with `font-weight: 500;` (49-52) and the `::view-transition-old(.page-exit)` rule that closes on line 156. Both are reconstructed to fit the lines around them - the animation shorthand mirrors the `.page-enter` rule next to it. Everything else, including the `page-out` / `page-in` keyframes and the `::view-transition-group(navbar)` block, is off the screen. |
| `src/app/info/page.js` | **Partly reconstructed.** Lines 1-29 are transcribed: the `SplitText` on `.info p` with `type: "lines", mask: "lines", linesClass: "line"`, `gsap.set(".line", { y: 400 })` and a 2s `power4.out` tween. The return block was never on screen, so the `.info` > two `.col` structure is reconstructed from the CSS and the preview, and **the paragraph itself is placeholder copy** - the real sentence the author typed is not visible anywhere in the recording. |
| `public/img1.jpeg` … `img4.jpeg` | **Reconstructed.** The photos are never shown as files, so these are generated 1200x1500 stand-ins in the colours of the originals. Drop real files at the same paths and nothing else changes. |
| `src/app/page.module.css` | **Left out.** It exists in the explorer as the Next scaffold file, is never opened, and nothing imports it. |

Two things worth knowing when you run it. First, on Next 16.3.4 (the version the recording's error overlay
shows) `experimental.viewTransition` is no longer a recognised key - the build prints `Unrecognized key(s) in
object: 'viewTransition' at "experimental"` and carries on, because view transitions are on by default now.
The config is kept exactly as typed on camera. Second, the font is fetched at runtime from
`fonts.cdnfonts.com` by the `@import` at the top of `globals.css`; that CDN answers 403 to some networks, and
when it does the page falls back to the browser's default serif, which is why the screenshots below show a
serif. Drop a local `PP Neue Montreal` next to the CSS if you want it to look like the video offline.

## How it works

`template.jsx` sits inside the app directory, so React re-mounts it on every navigation. Wrapping
`{children}` in `<ViewTransition>` with `enter="page-enter" exit="page-exit"` gives the outgoing page the
class `.page-exit` and the incoming one `.page-enter`, and the browser then animates
`::view-transition-old(.page-exit)` and `::view-transition-new(.page-enter)` with whatever the CSS says.
`default="none"` means anything not named is left alone rather than cross-faded.

The exit is `page-out`: the old page stays put for the first 40% of the timeline, then shrinks to 0.8 and
fades to half opacity, and by the end it is at `translate(-50%, 20%) rotate(-10deg) scale(0.65)` with a
quarter opacity - it slides off to the lower left. The entrance is `page-in`, 1500ms on the same
`cubic-bezier(0.65, 0, 0.35, 1)` with a 250ms delay so it starts as the old page is already moving: it comes
in from `translateX(100%) translateY(20%)` clipped to the right half (`polygon(50% 50%, 100% 50%, 100% 100%,
50% 100%)`) and lands at zero offset with the full box, so the clip-path wipes the page open.

The navbar escapes all of that because it is a named group: `viewTransitionName: "navbar"` on the `<nav>`
plus `::view-transition-group(navbar) { animation: none; z-index: 100 }` keeps it frozen and on top while the
pages move underneath. Without those two lines the fixed navbar would be captured inside the page snapshot
and would slide and rotate with it.

The rest is GSAP. Both `/` and `/info` split their text with `SplitText` and mask the pieces, then tween them
up from `y: 400`; the home hero staggers per character, the info paragraph per line. Lenis is mounted at the
root in `layout.js` and again inside `/projects` with `wrapper: undefined` so that page scrolls its own
container instead of the window.

## Run it

```bash
npm install
npm run dev
```

## Screenshots

Captured at 1280x800 from the production build (`next build`, then `next start`), plus three at 390x800:

| File | What it shows |
| --- | --- |
| `screenshots/01-home.png` | `/` after the hero tween: white navbar, `KAELON` at `20vw` filling the viewport |
| `screenshots/02-projects.png` | `/projects`: the 30%-wide column of stacked portraits, first two in view |
| `screenshots/03-info.png` | `/info` at 1280: photo column left, paragraph right, lines already masked up |
| `screenshots/04-home-narrow.png` | `/` at 390 wide |
| `screenshots/05-projects-narrow.png` | `/projects` at 390 wide: `.images` widens to `calc(100% - 1rem)` |
| `screenshots/06-info-narrow.png` | `/info` at 390 wide: the `max-width: 1000px` block stacks the two columns |
| `screenshots/07-transition-mid.png` | Caught mid-navigation from `/` to `/projects`, 450ms in: the old page scaled back and rotated away over the black body, the new page wiping in |

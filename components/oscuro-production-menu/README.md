# Oscuro Production Menu (Codegrid) — GSAP + Lenis fullscreen menu reveal

<!-- demo:start -->

![Oscuro Production Menu demo](../../assets/gifs/oscuro-production-menu.gif)

**Known issue:** once open, the menu covers its own toggle, so it cannot be closed with a click.

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"I Let GSAP Direct This Menu Reveal and It Went Full Editorial Mode"**
https://www.youtube.com/watch?v=WYk9_Wwg_T4 (9:35)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video is a code-along: after a short demo it shows VS Code with the project files open for most of
its length. Where code was legible on screen I transcribed it; where it was never shown I wrote a
working equivalent and say so here.

| File | State |
| --- | --- |
| `script.js` | **Transcribed.** The whole file, lines 1-132, was read off the screen (imports, element queries, the two Lenis instances, the paused GSAP timeline, the nav-toggle handler, `openItems()`, `closeItems()` and the three timeline tweens). Only the three lines of the `gsap.timeline({...})` opening above `paused: true` were not captured; I wrote the conventional `const tl = gsap.timeline({`. |
| `styles.css` | **Partly transcribed.** Read off the screen: the `.menu-item` block (`.menu-item`, `.menu-item > div`, `.menu-item-index`, `.menu-item-media` with its `clip-path: polygon(50% 50%, ...)` starting state), `.menu-item-copy` (`flex-direction: column`, `gap: 0.625rem`, its clip-path), `.menu-footer-logo` (`width: 20rem`, its clip-path), the `.menu-items-list` gap of `7.5rem`, and the closing `@media (max-width: 1000px)` block in full. The class names `.menu-container` and `.menu-items-list` come from that block, which is how the markup names were confirmed. Not shown on screen, so reconstructed: everything above line ~135 — the page, nav, hero, the `.menu` panel and the two revealer layers. |
| `index.html` | **Reconstructed.** The markup itself was never shown on screen. The class names and DOM shape follow exactly what `script.js` queries: `.page`, `.menu`, `.nav-toggle`, `.menu-revealer-1 > div`, `.menu-revealer-2 > div`, `.menu-item` with `.menu-item-index`, `.menu-item-media` and `.menu-item-copy`, and `.menu-footer-logo`. Four menu items with placeholder copy. |
| `public/*.jpg` | Placeholder flat-colour images standing in for the black-and-white photography. |

## How it works

- Clicking `MENU` plays a paused GSAP timeline that scales `.page` to 0.8 and wipes two stacked
  revealer layers across the screen with `clipPath` and `power3.inOut`.
- `openItems()` then staggers each menu row: the media block wipes open over 1.25s, the index and the
  copy follow 0.15s and 0.2s later, and the footer logo lands after the last row.
- Closing reverses the timeline; `onReverseComplete` clears the closing lock and scrolls the menu's
  Lenis instance back to the top.
- Lenis is instantiated twice, once on `.page` and once on `.menu`, so the two scroll contexts stay
  independent.

## Verify

```
npm install
npm run build     # vite, passes: 8 modules, dist built in ~1s
npm run dev       # http://localhost:5173
```

Verified by screenshot in Chrome at 1280x800: `screenshots/oscuro-closed.png` (hero, red OSCURO
wordmark, red MENU button) and `screenshots/oscuro-open.png` (menu open, all four rows 01-04 revealed
with media, index and serif copy in place). The row heights in my rebuild are tighter than the video's,
because the media column is a reconstructed size; the reveal cascade itself is the transcribed code.

Not verified: the close animation and the scroll behaviour of the two Lenis instances, which need
interaction beyond a static capture.

# Sticky Card Stack Scroll Animation — GSAP + Lenis

<!-- demo:start -->

![LXCreative Sticky Cards demo](../../assets/gifs/codegrid-lxcreative-sticky-cards.gif)

<!-- demo:end -->

A pinned "spotlight" section where a stack of photo cards fans out and each card exits upward as you scroll, rebuilt from a Codegrid tutorial.

**Source video:** [This GSAP Sticky Card Stack Scroll Animation Has the Energy of a 3D Runway After Midnight](https://www.youtube.com/watch?v=eD6UUtH_Zh0) — Codegrid, 7:10.

All credit for the design and the code belongs to Codegrid. This is a study rebuild, not my own work.

## Run it

```bash
npm install
npm run dev      # or: npm run build && npm run preview
```

Vite + GSAP 3 (ScrollTrigger) + Lenis. `npm install` and `npm run build` both pass.

## What was copied and what was reconstructed

| File | State |
| --- | --- |
| `index.html` | Lines 1–46 transcribed from the screen (head, intro, spotlight copy, five cards, outro). The last three lines below the visible scroll position (`<script type="module" src="/script.js">`, `</body>`, `</html>`) are reconstructed. |
| `styles.css` | Transcribed in full, lines 1–150, including the `@media (max-width: 1000px)` block. |
| `script.js` | Transcribed in full, lines 1–83: Lenis + ScrollTrigger setup, the card constants, the initial `gsap.set`, and the `onUpdate` branch logic for parked, exiting and behind cards. |

Two substitutions, because the assets are not in the video:
- `/public/img1.jpg` … `/img5.jpg` are generated placeholders (gradient + rings), not the model photographs used in the video.
- The copy text ("After Midnight the rules soften…") is transcribed as shown; the intro and outro headings are `Step Into Light` and `The Night Holds` as read from the file on screen.

## Verified

- `npm install` and `npm run build` complete without errors (Vite 5, 10 modules, ~143 kB JS).
- Screenshots at 1280×800 checked visually: intro, card fan, mid-stack, last card, outro; plus a 900 px wide shot to confirm the mobile media query applies. The mobile layout is the transcribed CSS as-is (column stack, cards at `width: 70%`, `height: auto`), so the card overflows the viewport on narrow screens — that is what the tutorial's CSS does, not a change of mine.

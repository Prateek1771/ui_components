# Confetti Burst Animation (Codegrid) — GSAP particle burst on hover

<!-- demo:start -->

![Confetti Burst demo](../../assets/gifs/confetti-burst.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"I Hovered Once and GSAP Threw a Confetti Party (It Won't Stop)"**
https://www.youtube.com/watch?v=-3uSiGKrrT8 (8:20)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video is a code-along: after a short demo it shows VS Code with `index.html`, `styles.css` and
`script.js` open for most of its length. Every line of all three files was legible on screen and was
transcribed. The only things not shown are the binary assets, which are placeholders here.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-22: the `head`, the `section.spotlight` wrapper, `.logo-container` holding `.logo-img > img[src="/logo.png"]` and `.logo-type > h1` reading `Notch`, and the module script tag. |
| `styles.css` | **Transcribed.** The whole file, lines 1-60: the Google Fonts `@import` for Bricolage Grotesque, the reset, `body { background-color: #e3e3db }`, the `img` rule, `.spotlight` (fixed, `100svh`, flex-centred, `overflow: hidden`), `.logo-container` (`padding: 2rem`, column flex, `aspect-ratio: 1`, white background, `3px solid #141414` border, `cursor: pointer`), `.logo-img { width: 8rem }`, `.logo-type h1` (`text-transform: lowercase`, `clamp(4rem, 8vw, 12rem)`, weight 500, `letter-spacing: -2%`), and `.confetti-particle`. |
| `script.js` | **Transcribed.** The whole file, lines 1-99: the `config` object, the two-image `confettiImages` array, `createConfettiParticle()`, `updateParticles()`, the `gsap.ticker.add(updateParticles)` registration, the `.logo-container` query, `triggerBurst()`, and the closing `logoContainer.addEventListener("mouseenter", triggerBurst)`. |
| `public/logo.png` | **Placeholder.** The real logo file is never shown, only rendered in the browser preview: a black "N" mark with a cut corner above the lowercase wordmark. I drew a stand-in PNG with the same footprint (8rem wide). |
| `public/confetti-dark.png`, `public/confetti-light.png` | **Placeholders.** The burst images are referenced by path only. In the preview they look like small circular badges; I generated plain filled circles in the two colours the video's preview shows, one dark `#141414` and one light `#f4f1ea`. |

## How it works

- `config` holds the whole feel: 20 particles per burst, 25-50px, an upward burst of 850, horizontal
  spread of 1000, gravity 2000, and `fadeAfter: 1000`.
- `createConfettiParticle(x, y)` makes an `<img>` with a random one of the two confetti sources, sizes it,
  appends it to `body`, then pushes a record with position, velocity, rotation and spin into
  `activeParticles`.
- `updateParticles()` runs on the GSAP ticker. It normalises the frame delta with
  `gsap.ticker.deltaRatio(60)` so the motion is frame-rate independent, integrates gravity and velocity,
  accumulates travelled distance, fades the particle out over 150 units past `fadeAfter`, and removes it
  from the DOM and the array once opacity reaches zero.
- `triggerBurst()` measures the `.logo-container` bounding box and fires `config.count` particles from its
  centre. It is bound to `mouseenter`, so the party starts the moment the pointer crosses the card.

## Verified

- `npm install` and `npm run build` both pass in this environment (Vite 5, 7 modules, ~73 kB JS).
- Rendered with Playwright at 1280x800 against `vite preview`: `screenshots/confetti-idle.png` (card at
  rest) and `screenshots/confetti-burst.png` (a burst ~350ms after the pointer enters the card). Both were
  inspected; the particles spawn at the card centre and fly outward in both colours.
- Not separately verified: the long-run fade-out and cleanup path, which only shows after ~1s of flight.

## Run it

```bash
npm install
npm run dev      # or: npm run build && npm run preview
```

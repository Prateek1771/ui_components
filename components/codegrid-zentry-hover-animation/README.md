# Zentry Hover Animation

<!-- demo:start -->

![Zentry Hover demo](../../assets/gifs/codegrid-zentry-hover-animation.gif)

<!-- demo:end -->

A one-screen type poster where three words are interrupted by a small black dot. Hovering a dot inflates it into a floating image card: the card eases open, drifts toward the cursor within a 25px leash, tips toward it on both axes, and the picture inside counter-moves so it stays still while the frame slides. Let go and it collapses back into the dot.

Rebuilt from the Codegrid tutorial **"Zentry Hover Animation"** (8:10). All code below was transcribed from the video, not invented.

## Files

| File | Lines | Source |
| --- | --- | --- |
| `index.html` | 46 | copied verbatim from the video |
| `styles.css` | 78 | copied verbatim from the video |
| `script.js` | 159 | copied verbatim from the video, through the closing `});` at line 159 |
| `public/img1.jpg`, `img2.jpg`, `img3.jpg` | - | **not** in the video: generated stand-ins |

No code was reconstructed. The tutorial hovers anime artwork that it never opens as a file, so the three images here are generated abstract stand-ins (sharp geometric gradients, saved at 900x700) that fill the card the same way. Drop your own three images into `public/` with the same names and the effect works unchanged.

## How it works

- Each `.spot` is a 0.4em inline square sitting between two words in the headline. Inside it, `.spot-card` starts as a 0.4em black dot with a 2px border, `overflow: hidden`, and the parent carries `perspective: 800px` for the tilt.
- `expandCard()` runs on `mouseenter`. It bails unless `window.innerWidth >= DESKTOP_MIN` (1000). It zeroes the live and aim values, re-centres the card, starts the tracking loop, then tweens the card to `CARD_OPEN` (18rem x 14rem, 0.4rem radius) over 0.75s `power3.out` while the image fades to full opacity over 0.5s.
- `startTracking()` adds a function to `gsap.ticker`. Each frame it eases `live` toward `aim` with `SMOOTHING = 0.075` on x, y, `tiltX` and `tiltY`, applies x/y/rotateX/rotateY to the card, and applies the negative x/y to the image. That counter-move is what keeps the picture planted while the card drifts.
- `aimAtCursor()` measures the cursor against the dot's centre. The offset is clamped to `DRIFT_MAX = 25` px, so the card can only drift 25px from its dot. Tilt comes from the cursor's position over half the card's width and height, clamped to ±1 and multiplied by `TILT_MAX = 25` degrees; `rotateY` is negated so the card tips toward the cursor rather than away.
- `shrinkCard()` runs on `mouseleave`: it stops the ticker, tweens the card back to `CARD_DOT` (0.4em, 0.04rem radius) over 0.5s `power3.out`, and fades the image out over 0.25s `power2.in`. Its `onComplete` clears `width,height,borderRadius` and re-centres, but only if the pointer has not come back in the meantime.
- Below 1000px the CSS gives `.spot` `pointer-events: none` and `cursor: default`, so phones get plain text with the dots and no card.

One thing worth knowing before you "fix" it: the card paints **behind** the headline text. There is no `z-index` anywhere, so the type draws over the expanded card. That is what the video does (check its last demo seconds), so the code is left as shown.

## Screenshots

| Screenshot | State |
| --- | --- |
| `screenshots/01-desktop-dot-at-rest.png` | all three dots closed, cursor parked off the poster |
| `screenshots/02-desktop-card-expanded.png` | cursor on the middle dot, card open at 18rem x 14rem |
| `screenshots/03-desktop-card-following-cursor.png` | card drifted and tilted toward the cursor, image counter-moved |
| `screenshots/04-desktop-card-shrunk-back.png` | after `mouseleave`, back to the dot (identical to rest) |
| `screenshots/05-mobile-no-card.png` | 390px wide: dots only, no card |

## Run

```bash
npm install
npm run dev      # vite dev server
npm run build    # static build in dist/
```

## Attribution

Tutorial and design by **Codegrid**: [Zentry Hover Animation](https://www.youtube.com/watch?v=SePTLU3U60A). This is a study reproduction of their teaching, not original work.

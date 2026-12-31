# AardvarkBookClub Hover Effect — Codegrid

<!-- demo:start -->

![AardvarkBookClub Hover List demo](../../assets/gifs/codegrid-aardvarkbookclub-hover-effect.gif)

<!-- demo:end -->

A hover-driven "spotlight" list: ten oversized display words stacked in a dark rounded panel. Hovering a
word swaps it for a second hand-drawn copy of the same text (a three-part GSAP tween on opacity, scale and
blur), grows its line, shrinks the other nine by inverse distance, and floats four photo cards in behind it
that follow the hovered line and re-randomise their offset and rotation on every hover.

Rebuilt from the Codegrid tutorial **"The GSAP Hover Animation Where Every Text Has a Second Personality"**
(<https://www.youtube.com/watch?v=6oEo68ZsLaQ>), video length **9:20 (560 s)**. The design and the code are
Codegrid's, not mine; this folder is a study rebuild.

## Stack

- Vite 5 (static site, no framework)
- GSAP 3.13 — core, `ScrollTrigger`, `CustomEase`
- Lenis 1.x for smooth scrolling (wired into the GSAP ticker)

## Files

```
index.html    the two sections: .intro title, .spotlight panel, .outro title
styles.css    all styling, including the card positions and the hand-written alt label
script.js     the hover logic
public/       item_<n>_card_<1-4>.jpg placeholders (40 images)
screenshots/  renders of this build
```

The video's project uses `/item_<itemNumber>_card_<cardIndex>.jpg` for each of the ten lines, i.e. 40 images
in `public/`. The originals are Codegrid's book-cover art, which is not redistributable here, so `public/`
holds generated placeholders at the same paths and the same 2:3 aspect ratio. Swapping in real images with
the same names needs no code change.

## What is copied from the video and what is reconstructed

Code is transcribed from the editor as it appears on screen; the whole of `styles.css` and `script.js` was
read off the frames. One stretch of `index.html` was never on screen.

| Part | State | Notes |
| --- | --- | --- |
| `index.html` 1–43, 69–98 | copied | read from frames at 1:06–1:54 |
| `index.html` 44–69 (items 4–7: Muse In Ink, Runway Reimagined, Bold Brushstroke, Style On Paper) | **reconstructed** | the editor scrolled past this range between two frames; each block is identical in shape to the six blocks that were shown, and the word order is confirmed from the finished page |
| `styles.css` | copied | frames 2:06–2:54; the file ends at `.card-4`, there are no media queries |
| `script.js` | copied | frames 3:06–5:22, including the full `animateLabelText`, `positionPreviewCards`, the list enter/leave handlers and the per-item hover loop |
| `public/*.jpg` | generated | placeholders, see above |

The video's `index.html` is 98 lines and this one is too; `styles.css` is 144 lines here against 147 on
screen and `script.js` 168 against 169 — the small differences are blank lines in ranges that were scrolled
past, not missing rules.

### Typed as shown, even where it is invalid CSS

`styles.css` sets `letter-spacing: -1%` on `h1, h3` and `letter-spacing: -4%` on `.label-alt`. Percentages
are not valid for `letter-spacing`, so both declarations are dropped by the browser and the text renders at
normal tracking. That is exactly what the video's page does too; the lines are kept as typed rather than
silently corrected.

## How it works

**Label swap.** Each line holds two copies of the same word, `.label-default` in Gasoek One and
`.label-alt` in Nanum Pen Script, stacked in the same grid cell. `animateLabelText(label, { opacity,
scaleX, scaleY, blur })` runs three tweens with `overwrite: "auto"`: opacity over 0.1 s with a 0.025 s
delay, scale over 0.25 s on `back.out(1.75)`, and a `blur(px)` filter over 0.25 s on the custom `hop` ease.
Hover sends the default to `opacity 0, scaleX 0.75, scaleY 1.25, blur 1` and the alt to
`opacity 1, scaleX 1, scaleY 1, blur 0`; leaving reverses it.

**Line growth by proximity.** On load and on resize, `calculateBaseItemHeight()` measures the tallest item
and stores `height = tallest + HEIGHT_HEADROOM (10px)` on every line. On hover of item `i`:

```
weight[k]  = k === i ? 0 : 1 / |k - i|
total      = sum(weight)
height[k]  = k === i ? base + 50 : round(base - (50 * weight[k]) / total)
```

so the hovered line takes the full 50 px and the others give up 50 px between them, in inverse proportion
to their distance from it — the line next to it shrinks most, the far ends barely move. All ten tween over
0.5 s on `power2.out`. Leaving the list resets every line to `baseItemHeight` over 0.35 s.

**Cards.** `.cards` is an absolutely positioned layer above the list with `pointer-events: none`, holding
four `<img class="card card-N">` with `data-rotation` values of -10, 10, 8 and -8. `initializePreviewCards()`
reads that rotation into `card.baseRotation`, sets the image to item 1's set and starts it at `scale: 0`.
Entering the list scales the cards to 1 on `elastic.out(1, 0.6)` over 0.75 s; leaving scales them back to 0
on `power3.out` over 0.5 s.

Hovering a line calls `positionPreviewCards(item, itemIndex + 1)`, which points the four images at that
line's set (`/item_<n>_card_<1-4>.jpg`) and tweens each card to a random `x` inside ±100 px, a `y` that
tracks the hovered line's vertical offset from the list centre (`CARD_FOLLOW_STRENGTH` 0.75) plus ±50 px of
jitter, and its base rotation ±20°, over 1 s on `elastic.out(1, 0.5)`. Because the random values are drawn
again on every hover, the same card sits differently each time.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
npm run preview
```

`npm run build` completes clean on this rebuild (Vite 5.4.21).

## Screenshots (rendered from this build)

| File | What it shows |
| --- | --- |
| `screenshots/01-desktop-intro.png` | "The Sketchbook" intro at 1280×800 |
| `screenshots/02-desktop-spotlight.png` | the spotlight panel at rest, all ten lines even |
| `screenshots/03-desktop-hover-mid.png` | mid-hover on "Palette Of Style" — cards scaling in |
| `screenshots/04-desktop-hover-settled.png` | hover settled: handwritten alt label, line grown, neighbours shrunk, four tilted cards |
| `screenshots/05-desktop-after-leave.png` | back to the even state after the pointer leaves |
| `screenshots/06-mobile-intro.png` | intro at 390×800 |
| `screenshots/07-mobile-spotlight.png` | spotlight panel at 390 wide |
| `screenshots/08-mobile-hover.png` | hover state at 390 wide |

The panel is `min-height: 100svh` with `overflow: hidden` and 10rem of vertical padding, so on a short
window the lower lines are clipped exactly as in the video; the desktop panel shots use a 1400 px tall
viewport so the whole list is visible.

## Credit

Tutorial and original design: **Codegrid** — "The GSAP Hover Animation Where Every Text Has a Second
Personality", <https://www.youtube.com/watch?v=6oEo68ZsLaQ>. All credit for the concept, layout and
animation belongs to Codegrid. This is a rebuild for learning, not original work.

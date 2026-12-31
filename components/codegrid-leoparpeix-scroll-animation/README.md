# LeoParpeix scroll animation (Codegrid) - a bee that flies down the page as you scroll

<!-- demo:start -->

![LeoParpeix Bee demo](../../assets/gifs/codegrid-leoparpeix-scroll-animation.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"Ever Wanted a Bee to Buzz Down a Webpage on Scroll? That's the Scroll Animation (Powered by GSAP)"**
https://www.youtube.com/watch?v=Pk6ja-KXoUw (9:50)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video runs 9 minutes 50 seconds. The first stretch is the finished site: a yellow page, a huge centred
headline, a Lottie bee that drifts down the viewport as you scroll, and six photo "spotlight" items with a
caption row each. Around 1:40 the editor opens with `index.html`, `styles.css` and `script.js` in VS Code
and every one of the three files is typed on camera and legible end to end, so all three are transcribed in
full. The last minute of the runtime is the finished page being scrolled, with the editor still open, which
confirms the file ends at line 136 of `script.js`.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-74: doctype, head with `/styles.css` and `<title>LeoParpeix Scroll Animation \| Codegrid</title>`, `section.intro` with its one `h1`, `section.spotlight` holding six `.spotlight-item` blocks (image plus a `.spotlight-item-copy` row of name and number), `section.outro`, the `.lottie-container` with `.bee-shadow` and `.bee`, and the module script tag. |
| `styles.css` | **Transcribed.** The whole file, lines 1-120: the DM Sans Google Fonts `@import`, the reset, the `h1` / `p` / `img` rules, `section` (yellow `#fff318`, `overflow: hidden`), the 100svh `.intro` / `.outro` flex centring, the `.spotlight` padding and the 40%-wide items alternating left and right by `:nth-child`, the fixed `.lottie-container`, the 125px `.bee` and the 115px `.bee-shadow` with `filter: brightness(0) blur(2px)`, and the `max-width: 1000px` block. |
| `script.js` | **Transcribed.** The whole file, lines 1-136: the gsap / ScrollTrigger / lottie-web / Lenis imports and `registerPlugin`, Lenis driven from `gsap.ticker` with `lagSmoothing(0)`, the two `lottie.loadAnimation` calls for the bee and its shadow, the size and flight constants, the two keyframe tables, `sampleKeyframes` with smoothstep easing, `positionBee` (horizontal sway, vertical drop, tilt from look-ahead, shadow offset/scale/opacity), and the `gsap.to` on a plain `{ scrollProgress }` object scrubbed by a ScrollTrigger over `.spotlight` that calls `positionBee`. |
| `package.json`, `public/bee.json`, `public/img1.jpg` … `public/img6.jpg` | **Reconstructed.** The project was already scaffolded before the recording starts (the video only shows the Vite dev server at `localhost:5173`). The scaffold here is Vite 5 plus the three packages the script imports: `gsap`, `lenis` and `lottie-web`. The bee is a Lottie animation the author prepared in the LottieFiles editor, which is shown for a few seconds but never as a file, so `public/bee.json` is a hand-built stand-in: a small yellow-and-black bee drawn from Lottie shapes, static rather than animated, which sits at the same size and takes the same transforms. The six photos never appear as files either, so `img1.jpg` … `img6.jpg` are generated 900x1100 stand-ins in the colours of the originals. Drop real files at the same paths and nothing else changes. |

Reading notes. `h1, p` carry `letter-spacing: -1%`; a percentage is not a valid `letter-spacing` value, so
browsers ignore that declaration. It is kept exactly as typed on camera rather than "fixed", because this is
a transcription. The `.lottie-container` is fixed and painted over the yellow sections, so the bee and its
shadow float above the page while everything else scrolls under them.

## How it works

Three moving parts. Lenis smooths the scroll and hands its `raf` to `gsap.ticker` so GSAP and the smooth
scroll share one frame loop; `lenis.on("scroll", ScrollTrigger.update)` keeps ScrollTrigger in step, and
`lagSmoothing(0)` stops GSAP from skipping frames when the tab stalls.

The flight is a pure function of scroll progress. `horizontalKeyframes` (eleven stops, offsets from -0.3 to
0.7) decide where across the viewport the bee sits, scaled by `SWAY_REACH`, 40% of the viewport width, so the
sway grows on wider screens. `verticalKeyframes` (six stops) decide how far down its flight it has travelled,
interpolated between `flightStartY` (just above the top edge) and `flightEndY` (just below the bottom edge).
`sampleKeyframes` walks the table and smoothsteps each segment, so the path has no corners.

`positionBee(progress)` turns those two values into a transform on `.bee`, and derives a tilt from the
difference between the offset now and the offset 2% of progress later, clamped to +/-14 degrees, so the bee
leans into the direction it is moving. The shadow is placed at the bee's position plus a fixed offset that
grows with `heightFeel = sin(drop * PI)` - zero at both ends of the flight, maximum halfway down - and it is
scaled up, squashed on Y, rotated with the bee and faded as the bee climbs, which reads as height above the
page.

The ScrollTrigger sits on `.spotlight` from `top top` to `bottom bottom` with `scrub: true`, tweening a plain
object from 0 to 1 and calling `positionBee` on every update. So the bee enters as the intro leaves, crosses
the whole gallery, and is gone by the time the outro arrives.

## Run it

```bash
npm install
npm run dev
```

## Screenshots

Captured at 1280x800 from the built page (`npm run build`, then serving `dist`), each at a different scroll
position, plus one at 390x800:

| File | What it shows |
| --- | --- |
| `screenshots/01-intro.png` | The intro at rest: yellow page, centred headline, bee still above the viewport |
| `screenshots/02-bee-enters.png` | 14% through the spotlight: the bee has dropped in over the first item, shadow below it |
| `screenshots/03-spotlight-mid.png` | 35% through: the bee swayed right, just under the 02 caption |
| `screenshots/04-spotlight-low.png` | 65% through: swayed back to the left, level with item 04, shadow under it |
| `screenshots/05-spotlight-end.png` | 93% through: the bee near the bottom edge, about to leave |
| `screenshots/06-outro.png` | The outro at the very bottom of the page |
| `screenshots/07-narrow.png` | 390px wide: the mobile block, 60%-wide items, the bee still flying |

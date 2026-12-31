# Infinite Image Slider (Codegrid) — a fanned deck of cards driven by wheel and touch

<!-- demo:start -->

![Danielson Fanned Slider demo](../../assets/gifs/codegrid-danielson-slider.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"Infinite Image Slider That Fans Out Like Someone Spilled a Box of Polaroids (GSAP)"**
https://www.youtube.com/watch?v=jCk0yHZWQ4s (8:40)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video opens with roughly 90 seconds of the finished effect running inside the author's "Danielson"
photographer portfolio (hero type, a percentage counter, "scroll to explore"), then the rest of the
runtime is VS Code with `index.html`, `styles.css` and `script.js` open. All three files were legible on
screen and were transcribed in full. The surrounding portfolio page from the intro is not part of the
tutorial: the `index.html` the author actually writes is 16 lines and contains only
`section.slider > div.slides`.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-16: doctype, `html lang="en"`, head with charset, viewport, `<title>Infinite Slider \| Codegrid</title>` and the `/styles.css` link, `body` holding `section.slider > div.slides`, the module script tag and the closing tags. |
| `styles.css` | **Transcribed.** The whole file, lines 1-46: the reset, `body { background: #000 }`, `img { width:100%; height:100%; object-fit:cover }`, `.slider` (fixed, `inset: 0`, `touch-action: none`, `overflow: hidden`), `.slides` (absolute, `top: 50%`, `left: 5%`, `width: 60%`, `translateY(-50%)`), `.slide` (absolute, `inset: 0`, `padding: 0.5rem 0.5rem 2rem`, black background, `will-change: transform`), `.slide:first-child { position: relative }` and `.slide-img { aspect-ratio: 3 / 2 }`. |
| `script.js` | **Transcribed.** The whole file, lines 1-165: the `config` object, `slideCount`, the slide-building loop, the two `gsap.utils.wrap` helpers, `updateSlideImage()`, `getSlideZIndex()`, `getSlideOpacity()`, `renderSlides()`, the initial `renderSlides()` call, `snapToSlide()`, `moveSlider()`, the `wheel` listener, the `touchstart`/`touchmove` pair and the `gsap.ticker.add()` smoothing loop. |
| `public/img/1.jpg` … `10.jpg` | **Placeholders.** The video only ever shows the images inside the slider and never opens the `public` folder, so the real photographs are not recoverable. I generated ten plain JPEGs in ten different dark colours so the fan and the brightness falloff are visible while scrolling. |
| `package.json`, `.gitignore` | **Reconstructed.** The project was already scaffolded before the recording starts; the video only ever shows the Vite dev server at `localhost:5173`. The scaffold here is Vite 5 plus `gsap`. |

One small reading note: the `#000` in `body` and in `.slide` renders as a missing-glyph box in some
frames; in the sharper frame it reads `#000`, which matches the black background of the preview, and that
is what is used here.

## How it works

- `config` holds the whole feel: 10 images, 2 slides visible to the left and 12 to the right, an
  `offsetStep` of 12 percent, a rotation step of -7deg, a scale step of 0.05, blur 0.25px and brightness
  0.1 per step down to a floor of 0.25, wheel sensitivity 0.005, touch sensitivity 0.0075, a wheel delta
  clamp of 200, smoothing 0.075, a 250ms snap delay and a 0.5 swap threshold.
- The script builds `visibleSlidesLeft + visibleSlidesRight + 2` (16) identical `.slide` elements and
  appends them to `.slides`. Only the first is `position: relative`, so it sets the deck's height; the
  rest are absolutely positioned on top of it.
- `gsap.utils.wrap()` turns the linear slide index into a circular offset around `currentPosition`, and a
  second wrap maps a position onto one of the ten images. `updateSlideImage()` only rewrites `src` when
  the rounded image index actually changes, which is what makes the deck look infinite.
- `renderSlides()` is the whole look: for every slide it computes the wrapped offset and the absolute
  distance, derives blur and brightness from that distance, and writes `xPercent`, `rotation`, `scale`,
  `filter`, `opacity` and `zIndex` with `gsap.set`. Cards to the right fan out and fall away in
  brightness; the two on the left get a higher z-index so the outgoing card slides out over the front
  card before it is recycled.
- Input only moves `targetPosition`: the wheel listener clamps `deltaY`, scales it by
  `wheelSensitivity` and calls `moveSlider()`; touch does the same from the vertical drag distance.
  `moveSlider()` records the direction, adds to the target and restarts a `snapDelay` timer.
- `snapToSlide()` runs once the input stops: it rounds the target to the nearest whole position in the
  direction of travel, or pushes it one further when more than `swapThreshold` of a card has been
  travelled, so every gesture ends on an exact slide.
- The `gsap.ticker` loop eases `currentPosition` toward `targetPosition` by `smoothing` each frame,
  snaps it when it is within 0.001, and re-renders. That ease is the lag that makes the deck feel heavy.

## Verified

- `npm install` and `npm run build` both pass in this environment (Vite 5.4.21, 7 modules, 73.5 kB JS).
- Rendered with Playwright at 1280x800 against `vite preview`, wheel events at the centre of the screen:
  `screenshots/01-idle.png` (the deck at rest, front card plus the fan to the right),
  `screenshots/02-scrolling.png` (mid-transition, front card dimmed and shifted),
  `screenshots/03-settled.png` and `screenshots/04-advanced.png` (after more scrolling, the deck
  advanced by whole slides with the fan rebuilt behind). All four were inspected: the fan, the
  rotation, the scale falloff and the brightness/blur ramp all match the preview in the video.
- Not verified on a real touch device; the touch handlers are transcribed but were not exercised.

## Run it

```bash
npm install
npm run dev      # or: npm run build && npm run preview
```

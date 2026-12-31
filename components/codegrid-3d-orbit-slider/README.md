# 3D Orbit Slider

<!-- demo:start -->

![3D Orbit Slider demo](../../assets/gifs/codegrid-3d-orbit-slider.gif)

<!-- demo:end -->

A scroll-driven 3D carousel built with nothing but CSS transforms and `requestAnimationFrame`. Ten photo panels sit on the inside of a ring 400px deep, tipped back by a 2000px perspective. Scrolling the wheel spins the ring; the mouse tilts the whole stage toward the cursor. A large preview card floats at the centre, counter-rotating so it always faces you, and it swaps to whichever panel is currently front and centre while the caption below updates.

Rebuilt from the Codegrid tutorial **"I Built a Spinning 3D Carousel With Zero Libraries and GSAP Felt Threatened"** (7:05). All code below was transcribed from the video, not invented. The title is the joke: there is no GSAP and no library at all, only `lerp` and a rAF loop.

## Files

| File | Lines | Source |
| --- | --- | --- |
| `index.html` | 22 | copied verbatim from the video |
| `styles.css` | 78 | copied verbatim from the video |
| `script.js` | 102 | copied verbatim from the video, through the closing `animate();` at line 102 |
| `public/img1.jpg` … `img10.jpg` | - | **not** in the video: generated stand-ins |

No code was reconstructed. The tutorial loads ten photographs it never opens as files, so the ten images here are generated abstract stand-ins (500x650, each a different geometric composition so the ring reads while it spins). Drop your own ten photos into `public/` as `img1.jpg` … `img10.jpg` and the slider works unchanged.

## How it works

- `.slider` is a fixed, full-viewport stage with `perspective: 2000px`; `.stage` and `.orbit` both carry `transform-style: preserve-3d` so the 3D context survives the nesting. `.orbit` is a 100x125 box centred by `top/left: 50%` plus `translate(-50%, -50%)`.
- `script.js` builds the ring at load: for each of the ten image paths it appends a `.panel` div whose inline transform is `rotateY(slideNumber * 36deg) translateZ(400px)`. `angleBetweenSlides` is `360 / totalSlides`, so the ten panels are evenly spaced around a 400px radius.
- State is four numbers: `targetRotation` / `currentRotation` for the spin and `targetTiltX` / `targetTiltY` for the tilt. The wheel listener only moves the target: `targetRotation -= e.deltaY * 0.2`. Nothing is animated by the event itself.
- `animate()` runs every frame. It eases `currentRotation` toward the target with `lerp(current, target, 0.05)` and writes `rotateY` on the orbit, then writes the opposite rotation on `.preview` so the centre card stays square to the camera while the ring turns behind it. `showActiveSlide()` converts the current rotation back into an index (`Math.round(-currentRotation / angleBetweenSlides)`, wrapped positive with `((n % total) + total) % total`) and, when it changes, swaps the preview image and the caption text.
- The tilt is the same idea on the stage: `mousemove` turns the cursor position into a -0.5…0.5 range on each axis and multiplies by `maxTilt = 30`, negating Y for the X tilt so the stage leans toward the pointer. `mouseleave` zeroes both targets, and `updateTilt()` eases them into `rotateX(...) rotateY(...)` on `.stage`.

Two things the video leaves as they are, kept here:

- There are **no media queries**. On a 390px phone the 400px orbit radius and the fixed 250x325 preview card overflow the viewport, so the front panel fills the screen. That is what this code does at that width; the tutorial only ever shows it on a desktop.
- The wheel listener is `{ passive: true }` and the page never scrolls, so the slider only responds to wheel and pointer. There is no touch handler, so on a touch device the ring stays where it is.

## Screenshots

| Screenshot | State |
| --- | --- |
| `screenshots/01-desktop-at-rest.png` | 1440x900, rotation 0, front panel centred, caption `SILENT BLOOM` |
| `screenshots/02-desktop-after-scroll.png` | after six wheel notches, ring at -144deg, caption and preview switched to `SOFT STATIC` |
| `screenshots/03-desktop-tilted.png` | pointer at the top-left corner, stage eased to `rotateX(10deg) rotateY(-11deg)` |
| `screenshots/04-desktop-slide-changed.png` | after eight more notches, ring at -336deg, caption `DISTANT WALL` |
| `screenshots/05-mobile.png` | 390x844, no media queries: the ring overflows and the front panel fills the screen |

## Run

```bash
npm install
npm run dev      # vite dev server
npm run build    # static build in dist/
```

## Attribution

Tutorial and design by **Codegrid**: [I Built a Spinning 3D Carousel With Zero Libraries and GSAP Felt Threatened](https://www.youtube.com/watch?v=f3Vw7svGwpE). This is a study reproduction of their teaching, not original work.

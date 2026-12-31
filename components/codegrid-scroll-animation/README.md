# TrevorNoah scroll animation (Codegrid) - an image that curls itself off the screen as you scroll

<!-- demo:start -->

![Image Curl demo](../../assets/gifs/codegrid-scroll-animation.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"I Taught a Boring Image to Curl Itself Off the Screen When You Scroll and Honestly It's Mesmerizing"**
https://www.youtube.com/watch?v=I5Z1t9kGlxE (10:20)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video runs 10 minutes 20 seconds (620 s). It opens on the finished page and then the editor is open for
almost the whole rest of the runtime, with `index.html`, `styles.css`, `shaders.js` and `script.js` typed on
camera and legible, so all four source files are transcribed in full. The last stretch is the finished page
being scrolled with the editor still open.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-27: doctype, head with `/styles.css` and `<title>TrevorNoah Scroll Animation \| Codegrid</title>`, `section.hero` holding `.hero-img` with the hidden `<img src="/hero-img.jpg">`, `section.about` with `.about-header` and its one `h1`, and the module script tag. |
| `styles.css` | **Transcribed.** The whole file, lines 1-79: the Google Sans Flex `@import`, the reset, `h1` (clamp 2rem-4vw-6rem, weight 600, line-height 1.25), `img` (100% / cover), `section` (flex centring, `#1a1a1a`, white text, `overflow: hidden`), the 125svh `.hero`, the 40%-wide 5/7 `.hero-img` with its `opacity: 0` image, the oversized `.hero-canvas` (200% square, pulled -50% in both directions so the curl has room to unfold outside the image box), the 100svh `.about`, the 65% `.about-header`, and the `max-width: 768px` block (100svh hero, 70% image, 85% header). |
| `shaders.js` | **Transcribed.** The whole file, lines 1-162: the `vertexShader` that only passes `vUv` through, and the fragment shader with its uniforms, constants (`minAmount -0.15`, `maxAmount 1.25`, `scale 500`, `sharpness 3`, `cylinderRadius = 1/pi/2`), the helpers `inRect`, `coverUv`, `getImage`, `transparent`, `hitPoint`, `antiAlias`, `distanceToEdge`, `seeThrough`, `seeThroughWithShadow`, `backside`, and `main` with the two rotation matrices and the cylinder branch. |
| `script.js` | **Transcribed.** The whole file, lines 1-74: the three / gsap / ScrollTrigger / Lenis imports, Lenis driven from `gsap.ticker` with `lagSmoothing(0)`, the orthographic camera at `z = 1`, the alpha WebGL renderer at `min(dpr, 2)` and `SRGBColorSpace`, the canvas appended into `.hero-img`, the five uniforms, the 2x2 plane with a transparent `ShaderMaterial`, the render on `gsap.ticker`, the texture load with `LinearFilter` and no mipmaps, `resize()` with its 2x oversize, and the ScrollTrigger on `.hero` from `top top` for `+=85%` writing `self.progress` into `uProgress`. |
| `package.json`, `public/hero-img.jpg` | **Reconstructed.** The project was already scaffolded before the recording starts (the video only ever shows the Vite dev server at `localhost:5173`), so the scaffold here is Vite 5 plus the three packages `script.js` imports: `three`, `gsap` and `lenis`. The photo itself never appears as a file - it is only ever seen rendered - so `public/hero-img.jpg` is a generated 700x980 stand-in in the colours of the original pop-art portrait (red field, blue trees, cream house, a face with orange glasses). Drop the real file at the same path and nothing else changes. |

Reading notes. `h1` carries `letter-spacing: -2%`; a percentage is not a valid `letter-spacing` value, so
browsers ignore that declaration. It is kept exactly as typed on camera rather than "fixed", because this is
a transcription. In `seeThroughWithShadow` the author computes a `shadow` value and then returns `color`
without ever applying it - that is exactly what is on camera, so it is kept as-is, and the page curl
therefore has no cast shadow on the paper underneath.

## How it works

Everything is one fragment shader on a single 2x2 plane, with no geometry doing the folding.

`uProgress` comes straight from a ScrollTrigger on `.hero` (`top top` to `+=85%`, `scrub: true`), so scroll
position *is* the animation. Lenis smooths the scroll and shares GSAP's frame loop, and `ScrollTrigger.update`
is called from Lenis's scroll event so the two never drift apart.

The shader maps `uProgress` onto `amount`, from `-0.15` to `1.25`, and treats the sheet as wrapped around a
cylinder of radius `1 / pi / 2` - a quarter of the sheet's height, which is the radius that makes a full
half-turn cover exactly the sheet. `cylinderCenter` is that `amount`, so raising it rolls the fold line up
the page, and `cylinderAngle = 2 * pi * amount` keeps the rotation of the rolled part in step.

Each pixel is rotated by a fixed 30 degree matrix (with a small skew in the third column) before anything
else, which is why the fold runs diagonally instead of straight across. `yc`, the rotated y minus the
cylinder centre, then decides which of three regions the pixel is in: above the cylinder (plain image), below
it (nothing), or inside the band, where the pixel is either on the flat sheet in front of the roll, or on the
back of the sheet coming round the cylinder. `hitPoint` maps the angle round the cylinder back to a point on
the sheet, and that point is sampled with `getImage` using the *back* rotation - so the far side of the curl
shows the image again, mirrored and squashed by the curve, exactly like the back of a real curl.

`antiAlias` blends between the sheet and whatever is behind it over a couple of pixels of screen space, and
`backside` gives the reverse of the paper its near-white grey with a soft lit edge, so the rolling tube reads
as paper rather than as a hard-edged shape. `distanceToEdge` fades the sheet out at its own border, which
stops the flat image from ending on a hard line. `discard` on zero alpha lets the dark section background
show through where the sheet has gone.

`coverUv` handles the object-fit: cover maths in the shader, comparing the plane's aspect to the image's, so
the 5/7 image fills the 40%-wide box without stretching. `uPad` (0.25 each side) is why the canvas is twice
the size of the image box: it leaves a quarter of the plane empty all round, so the curl can fold past the
image's own edges without being clipped by the plane.

`resize()` renders at twice the container's CSS size (`setSize(w * 2, h * 2, false)`) and `setPixelRatio`
caps the device ratio at 2, so the shader's edges stay clean on retina screens. The `<img>` in the markup is
`opacity: 0` - it exists only to give the box its 5/7 shape and to be the layout placeholder; the pixels you
see are the canvas.

## Screenshots

`screenshots/` was captured from the built site in headless Chrome at 1280x800 (01-06) and 390x800
(07-09), at scroll positions through the curl: untouched, the corner peeling, the roll crossing the image,
the roll leaving the frame, the empty hero, and the about section.

## Running it

```bash
npm install
npm run dev
```

`npm run build` produces a static `dist/`.

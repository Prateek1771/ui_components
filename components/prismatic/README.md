# Aikawa Kenichi Prismatic Lens (rebuilt from a Codegrid video)

<!-- demo:start -->

![Prismatic Lens demo](../../assets/gifs/prismatic.gif)

<!-- demo:end -->

**Source video:** ["What If Your Images Passed Through a Prismatic Lens on Scroll? (Three JS Image Distortion Tutorial)"](https://www.youtube.com/watch?v=k0BVe_trgM8)
**Channel:** Codegrid (https://www.youtube.com/@Codegrid)
**The code is Codegrid's, not mine.** This rebuild was made by reading the code off the video's
frames and following the narration. Codegrid sells the source separately
(`codegrid.gumroad.com`), and the video credits the original site as the inspiration:
Kenichi Aikawa, https://aikawakenichi.com.

## What the video does

A Vite + Three.js page where each image on the page is replaced by a WebGL plane sitting exactly
on top of its DOM container. The plane is redrawn every frame, and its fragment shader applies a
progressive blur plus RGB channel split that is strongest at the top and bottom of the viewport
and fades to nothing in the middle band. As you scroll, images travel through that band: soft,
split into colour fringes at the edges, sharp as they cross the centre. Lenis smooths the scroll
and GSAP's ticker drives it.

## What is copied

These lines are transcribed from the editor in the video (project folder in the video:
`codegrid-aikawakenichi-image-scroll-animation-v2`):

- The imports and the `config` object (`blurRadius`, `blurZone`, `aberration`, `clampToEdge`).
- The Lenis setup: `gsap.ticker.add((time) => lenis.raf(time * 1000))`, `gsap.ticker.lagSmoothing(0)`.
- The renderer setup (`alpha: true, antialias: true`, pixel ratio clamped to 2) and appending
  `renderer.domElement` to the body.
- The scene, the orthographic camera and the shared `PlaneGeometry(1, 1)`.
- The uniform set: `uBlurRadius`, `uBlurZone`, `uAberration`, `uClampEdges`, plus `uImageSize`
  and `uCoverScale`.
- `updateCoverScale(plane)` using `container.clientWidth / container.clientHeight` and
  `Math.min(containerAspect / plane.aspect, 1)` / `Math.min(plane.aspect / containerAspect, 1)`.
- `resize()`: camera left/right/top/bottom from the viewport halves, `updateProjectionMatrix()`,
  `renderer.setSize()`, then `uniforms.uBlurRadius.value = viewport.height * config.blurRadius`
  and `uniforms.uAberration.value = viewport.height * config.aberration`.
- `updateScroll()`: per plane, position from the container's rect
  (`rect.left + rect.width / 2 - viewport.width / 2`,
  `viewport.height / 2 - rect.top - rect.height / 2`), and the per-plane uniform copies of
  `uClampEdges`, `uBlurRadius`, `uAberration`.
- The fragment shader's `main()`: `padding = uBlurRadius * (1.0 - uClampEdges)`,
  `pixel = vUv * (uImageSize + 2.0 * padding) - padding`,
  `edgeDistance = min(vScreen.y, 1.0 - vScreen.y)`,
  `effectStrength = 1.0 - smoothstep(0.0, uBlurZone, edgeDistance)` then squared,
  `blurRadius = uBlurRadius * effectStrength`,
  `aberrationShift = normalize(vScreen - 0.5 + 0.0001) * uAberration * effectStrength`,
  `sharp = splitColor(pixel, aberrationShift, 0.0)`, `sharpAlpha = edgeMask(pixel, 0.5)`,
  the `blurRadius > 0.1` branch with `smoothstep(0.0, 2.0, blurRadius)` and
  `alpha = mix(sharpAlpha, edgeMask(pixel, mix(blurRadius * 0.6, 0.5, uClampEdges)), t)`,
  then `gl_FragColor = vec4(color, alpha)` and `#include <colorspace_fragment>`.
- The `blurredColor` loop shape: a fixed sample count, `progress` per sample,
  `samplePixel = pixel + vec2(cos(angle), sin(angle)) * sqrt(progress) * radius`,
  `weight = exp(-2.0 * progress)`, accumulate and divide by `totalWeight`.

## What is reconstructed

- `index.html` and `styles.css`. The video shows these tabs but the scrolling never settled on
  them long enough for a clean read, so the markup and layout here (an intro, four image
  figures, an outro) are mine, written to give the effect the same stage the demo has.
- The vertex shader. It never appears on screen in the video. This one just forwards uv and the
  plane's own screen position and applies `uCoverScale` so the texture covers the plane like
  `object-fit: cover`.
- The bodies of the shader helpers `splitColor`, `edgeMask` and the sample constants in
  `blurredColor` (the tap count and the spiral angle). Only their call sites and the loop's
  arithmetic were visible; the inside of each helper is written by me to match what the calls
  expect: `splitColor` pulls red one way and blue the other by `shift`, `edgeMask` feathers the
  image's own border so the blur has no hard cut.
- `createPlane`'s body. The video shows the function being written but my clearest frames catch
  it mid-edit, so the texture loading, the material setup and the returned plane object are
  reconstructed around the parts that were readable (`uImageSize` from the image's natural size,
  `uCoverScale` from the container aspect).
- The image files are generated gradients, not the photographs from the demo.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
```

## How it works

1. Every `.img` figure on the page gets a Three.js plane sized to its container, in CSS pixels,
   with an orthographic camera whose bounds are the viewport in pixels.
2. Each frame, `updateScroll` re-reads every container's rect and moves its plane to match, so
   the WebGL layer stays glued to the DOM while Lenis smooths the scroll.
3. The fragment shader measures how far the fragment is from the vertical centre of the
   viewport. Near the edges `effectStrength` rises, which grows the blur radius and pushes the
   red and blue channels apart; in the middle band the image draws sharp.
4. The blur itself is a 16-tap Vogel disc: taps spread over a disc that grows with
   `sqrt(progress)`, weighted by `exp(-2 * progress)` so the centre of the disc dominates.

## Verification

`vite build` passes. The effect was checked in a real Chrome window at 1280x800 with three
screenshots: an image crossing the middle of the viewport, and the same image near the top edge.
In the middle-band shot the image is sharp with colour fringing only at its border; near the edge
the top and bottom of the image smear and split into red and blue while the centre stays legible.
That is the effect the video demonstrates. What is not verified is a pixel match with the
original: the layout, the placeholder images and the helper internals differ, so the look is
close but not identical.

## Attribution

The effect, the technique and the transcribed code are Codegrid's. This rebuild exists to study
the implementation, not as an original piece of work. Codegrid's paid source for the project is
at `codegrid.gumroad.com`. The visual idea the video works from belongs to Kenichi Aikawa.

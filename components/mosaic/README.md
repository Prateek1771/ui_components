# Chandebootcamp Image Hover (rebuilt from a Codegrid video)

<!-- demo:start -->

![Mosaic Hover demo](../../assets/gifs/mosaic.gif)

<!-- demo:end -->

An image hover effect built with Three.js and a custom shader: the photo is cut into a grid of
rounded tiles, and around the cursor the tiles push apart, shrink and soften, then fall back
into place when the pointer leaves.

**Source video:** ["Mosaic Mode: An Image Hover Effect That Crumbles Photos Into Blocks Around Your Mouse"](https://youtu.be/cQSrEmOS_p8)
by **Codegrid** (published 5 days before 22 Dec 2026, 10:00).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames.
Codegrid sells the source separately (`codegrid.gumroad.com`). This rebuild is for personal
study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the whole document: a `.spotlight` section holding one `.img` div with the
  image.
- `styles.css` - the reset, the image cover rule, the full-height centred section on `#0f0f0f`
  with `overflow: hidden`, the 65% wide / max 350px / 5:7 portrait box, the absolute canvas with
  `pointer-events: none`, and `.img.webgl img { opacity: 0 }`.
- `shaders.js` - both shaders: the pass-through vertex shader, and the fragment shader with its
  eleven uniforms, `roundedBox`, `insideImage`, the cover-fit `getImageColor`, and `main` with
  the pixel/cell/softness setup, the 3x3 neighbourhood loop, the directional push with its
  two-axis falloff, the shrink and radius falloff, the antialiased rounded box, and the mix.
- `script.js` - the whole script: the `three` import, the seven-value `config`, the per-container
  setup (scene, orthographic camera, alpha renderer, pixel ratio), the texture load with the
  image-size uniform and the `webgl` class swap, the mouse and target vectors, the material and
  its uniforms, the full-screen plane, `resize` with the cell snapping and bleed, `updateMouse`,
  the three pointer listeners, the resize listener, and the `setAnimationLoop` that eases the
  mouse and the hover value.

Reconstructed:

- **The last line of the fragment shader.** `gl_FragColor = vec4(mix(uGapColor, color.rgb,
  color.a), 1.0);` is never fully on screen in the frames I sampled; the line before it and the
  line after are. This is the form that makes the gap colour show through the tiles.
- **The image**, `public/img.jpg`. The video uses its own photograph; mine is a placeholder.
- **`package.json`.** Not shown. It adds Vite and pins `three`.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

Built with Vite 7 and checked: the built page renders the image as a grid of rounded tiles with
the gap colour between them, and a synthetic pointer event over the middle pushes and softens
the tiles around it, which is the effect the video demonstrates.

## How it works

Each container gets its own orthographic camera and a full-screen plane. The fragment shader
works in pixels: it divides the pointer position by the cell size to find the cell under the
cursor, then loops over the 3x3 neighbourhood of cells so tiles just outside the cursor still
respond.

For each neighbour it measures the distance from the cell centre to the pointer in units of
`uRadius`, turns that into a direction vector smoothed by `softness`, and pushes the tile along
it with a falloff that is tight across the push axis and wide along it, which is what makes the
tiles appear to slide apart rather than scatter. The same falloff shrinks the tile and increases
its corner radius, and the rounded-box distance function is used as an antialiased mask. Each
tile samples the photo with a CSS `object-fit: cover` equivalent, so nothing stretches.

The cell size is snapped so a whole number of cells fits the width, and the canvas is made one
cell larger on every side (the bleed) so pushed tiles never expose an edge. The renderer runs on
`setAnimationLoop`; the mouse position and a 0-to-1 hover value are both eased every frame.

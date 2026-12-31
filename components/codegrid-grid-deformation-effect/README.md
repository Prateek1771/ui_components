# Grid Deformation Hover Effect (Three.js)

<!-- demo:start -->

![Grid Deformation demo](../../assets/gifs/codegrid-grid-deformation-effect.gif)

**Added:** a `package.json`, so it now runs with `npm install && npm run dev`.

<!-- demo:end -->

A full-screen hero video rendered through a Three.js shader. A grid of
displacement values is stored in a small float data texture; the mouse writes
velocity into the cells around the cursor, the cells relax back to zero every
frame, and the fragment shader offsets each pixel of the video by that grid,
sampling red, green and blue at slightly different offsets so the smear picks up
chromatic fringing. The result is a blocky, pixelated wake that follows fast
mouse movement across the footage.

- Source: Codegrid, "This Pixelated Video Hover Effect Reacts to Your Mouse and It's Weirdly Addictive (Three JS)"
- Video: https://www.youtube.com/watch?v=F-MKzurEZ2Q
- Video length: 8:50 (530.021 s)
- Project folder name taken from the VS Code title bar in the video: `codegrid-grid-deformation-effect`

This is a transcription of the code shown in the video, not my own work. All
credit for the design and code goes to Codegrid. Nothing here was pushed to
GitHub.

## Files

```
index.html           17 lines
styles.css           30 lines
script.js           165 lines
hero-footage.mp4          stand-in footage, not from the video
shots/                    four screenshots from the headless Chrome check
```

## Transcribed vs reconstructed

Every line of all three source files was on screen at some point in the video and
is transcribed from the editor frames. Nothing in this project is reconstructed,
guessed or filled in:

- `index.html`: full file, top to bottom (doctype through the closing tags).
- `styles.css`: full file, top to bottom, all 30 lines.
- `script.js`: full file, all 165 lines: the constants, the scene, orthographic
  camera and renderer setup, `createDataTexture`, `getCoverScale`, the
  `ShaderMaterial` with both shader sources, the mesh, the `loadeddata`,
  `mousemove` and `resize` handlers, and `renderer.setAnimationLoop`.

The shader strings interpolate the two constants directly into the GLSL, exactly
as the video does:

```js
vec2 shift = ${DISPLACEMENT} * offset.rg;
vec2 split = shift * ${ABERRATION};
```

What is not from the video:

- `hero-footage.mp4`. The video plays its own footage. This is a generated
  stand-in clip (8 s, 1280x720, a slow warm orange gradient with a moving yellow
  block) so the shader has something to distort. Replace it with any mp4 of the
  same name; the code reads it through `THREE.VideoTexture` and does not care
  what the content is.

## How it was verified

Run in headless Chrome (1280x800) against a local static server. `three` is
imported as a bare specifier, so the check resolved it through an import map
pointing at three 0.180.0's `three.module.js`; in a real project Vite (or any
bundler) resolves the same import.

Screenshots were taken and inspected, not just the console:

| Shot | What it shows | What the code should do |
| --- | --- | --- |
| `shots/01-at-rest.png` | Undistorted footage, the yellow block sharp and square | every grid cell at 0, so the shader samples at `vUv - 0` |
| `shots/02-hover-sweep.png` | The block smeared along a stepped trail with colour fringing on its edges | cells near the cursor hold velocity, `shift` offsets the sample and `split` separates R/B |
| `shots/03-fast-flick.png` | A wide blocky smear with red/green fringes right across the frame | larger `mouse.vX/vY` writes larger offsets, `power` clamps at 10 |
| `shots/04-after-resize.png` | Portrait 700x900: canvas matches the new size, footage still covers, effect still works | the resize handler rebuilds geometry and data texture and re-points `uDataTexture` |

State read back from the page after load: canvas 1280x800 with CSS `z-index: 1`,
`.hero-video` computed `opacity: 0`, video `readyState 4` and `duration 8` with
`videoWidth/Height 1280x720`. After resizing to 700x900 the canvas reported
700x900 with matching client size.

The only console message was a 404 for `/favicon.ico`, which the page does not
reference.

## Running it

The page needs a bundler or an import map for `three`, and it fetches
`/hero-footage.mp4` from the site root, so serve the folder over HTTP rather than
opening the file directly:

```
npm install three
npx vite
```

Or, without a bundler, add this above the script tag and serve the folder:

```html
<script type="importmap">
  { "imports": { "three": "/node_modules/three/build/three.module.js" } }
</script>
```

Move the pointer fast across the hero to see the effect; slow movement produces
almost nothing because the displacement comes from mouse velocity, not position.

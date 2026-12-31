# AlessandroRessia Image Blob (rebuilt from a Codegrid video)

<!-- demo:start -->

![3D Orb Gallery demo](../../assets/gifs/gallery.gif)

<!-- demo:end -->

A draggable 3D orb of images built with Three.js. Grab it and it spins under the cursor,
keeps gliding when you let go, every panel stays facing you, front panels swell and back ones
shrink, and the whole thing drifts slightly with the mouse behind a soft white vignette.

**Source video:** ["This Draggable 3D Image Gallery Spins Like a Snow Globe That Always Makes Eye Contact (Three.js)"](https://youtu.be/BFMUwlQZR7o)
by **Codegrid** (published 5 days before 22 Dec 2026, 9:25).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames
and following the narration. Codegrid sells the source separately
(`codegrid.gumroad.com`). This rebuild is for personal study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the whole document, which really is this short: a `<section class="gallery">`
  and the module script tag.
- `styles.css` - the reset, the fixed full-screen gallery with `cursor: grab`, `touch-action:
  none` and `overflow: hidden`, the `:active` grabbing cursor, and the `::after` vignette with
  its three-stop radial gradient and `pointer-events: none`.
- `script.js` - the whole script: the `three` import, the 15-value `config`, the scene, camera
  and renderer setup, the texture loader with the cover-fit `repeat`/`offset` maths, the orb
  group, the golden-angle spiral placement, the input state and pointer/wheel handlers, the
  five reusable rotation objects, the full `animate` loop (momentum, drag/wheel angles,
  quaternion slerp, parallax camera, per-panel billboard rotation and depth scaling), and the
  resize handler.

Reconstructed (not shown, or not supplied by the video):

- **The ten images**, `public/img1.jpg` ... `public/img10.jpg`. The script loads
  `/img1.jpg` through `/img10.jpg`; the video uses its own film stills and never shows the
  files. These are generated placeholders in mixed aspect ratios, deliberately not 7:5, so the
  cover-fit cropping is exercised.
- **`package.json`.** Not shown. It adds Vite and pins `three`.

One OCR ambiguity worth naming: the first frames of the config block read `dragSensitivity` as
`2.0035`; later frames and the value's behaviour make it `0.0035`, which is what is used.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

Built with Vite 7 and verified: `npm run build` completes, and the built page renders the orb
in a headless Chrome screenshot (30 panels, all facing the camera, front ones larger, vignette
fading the edges to white).

## How it works

Thirty panels are placed on a sphere with a golden-angle spiral: each panel steps further down
from the top while turning by about 137 degrees, an angle that never lines up with itself, so
the panels spread evenly with no clumps. Each gets a random base size.

Pointer and wheel input are collected into plain objects rather than applied directly. Every
frame the drag movement is lerped into `momentum`, which decays by `momentumFriction` once you
let go, so the orb glides. That movement is turned into two small angles, made into a quaternion
and premultiplied onto the target rotation, so it always turns around the screen's own axes even
when the orb is upside down. The orb's quaternion slerps toward the target by `rotationEase`.

Every panel's rotation is set to the inverse of the orb's rotation times the camera's, which
cancels the orb's turn and keeps each panel facing you. Its depth, from 0 at the back to 1 at
the front, is turned into a scale between `depthScaleBack` and `depthScaleFront` and multiplied
by the panel's base size. The camera drifts with a smoothed cursor value, so closer panels shift
more than distant ones and the whole thing reads as depth.

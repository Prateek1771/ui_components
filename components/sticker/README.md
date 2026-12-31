# Cursor Image Trail (rebuilt from a Codegrid video)

<!-- demo:start -->

![Sticker Trail demo](../../assets/gifs/sticker.gif)

<!-- demo:end -->

A Next.js page where dragging the cursor across the hero flings stickers behind it: each one pops
in at the last cursor position, flies along the direction of travel with a random tilt, holds for
a moment, then shrinks away.

**Source video:** ["This Cursor Image Trail Became a Sticker Cannon and Fires in Whatever Direction You Move"](https://youtu.be/Q2g6LbGxpq4)
by **Codegrid** (published 5 days before 22 Dec 2026, 7:15).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames.
Codegrid sells the source separately (`codegrid.gumroad.com`). This rebuild is for personal
study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `app/layout.js` - the Geist font from `next/font/google`, the `--font-geist-sans` variable,
  the metadata (title and description), and the `RootLayout` that puts the font class on `<html>`.
- `app/page.js` - the `ImageTrail` import from the `@/` alias and the `Home` component that wraps
  the heading in it with `className="hero"`.
- `app/globals.css` - the reset, the full-height hero on `#0a0a0a`, and the heading's size,
  weight, tracking and line height.
- `components/ImageTrail/ImageTrail.css` - the relative, clipping container and the absolutely
  positioned `7rem` trail image with `pointer-events: none`.
- `components/ImageTrail/ImageTrail.jsx` - the client component, the `useGSAP` scope,
  `contextSafe`, the ten-image list, the 100px `THRESHOLD`, the `spawnImage` function with its
  full GSAP timeline (pop in from the previous point, fly to the overshoot target with a random
  rotation, then shrink and remove), and the return JSX.

Reconstructed:

- **The pointer handler.** The frames show `lastPos` and `THRESHOLD` being declared and show
  `spawnImage(from, to)`, but the function that calls it never appeared in the frames I sampled.
  The one here measures the distance from the last point, returns early under the threshold, and
  otherwise spawns and records the new point, which is what the constants and the video's
  narration describe.
- **The ten sticker PNGs** (`public/stickers/s1.png` ... `s10.png`), which are placeholders.
- **`package.json` and `jsconfig.json`.** The video never shows either; they add Next, React,
  GSAP and `@gsap/react`, and the `@/*` path alias the page imports through.

## Run it

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

Built with Next 15 and React 19: `next build` completes and prerenders the page. Checked with a
screenshot while driving the mouse across the hero: sixteen trail images were live at once,
spread along the path in mid-animation behind the heading, with no console errors.

## How it works

The container listens for pointer movement. The first move only records a position. After that,
each move is measured against the last recorded point, and only a move longer than the threshold
spawns anything, so a slow drift leaves no trail.

`spawnImage` appends an `<img>` at the old point, centred with `xPercent`/`yPercent`, at zero
scale with a random rotation between -25 and 25 degrees. The tween takes it to the new point plus
three quarters of the distance again, which is the overshoot that makes it read as thrown rather
than dragged, at `expo.out` so it arrives fast and settles. After a short pause a second tween
scales it to zero and the timeline's `onComplete` removes the element, so the DOM never grows.

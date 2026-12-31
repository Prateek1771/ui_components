# Infinite 3D Slider

<!-- demo:start -->

![Infinite 3D Slider demo](../../assets/gifs/infinite-slider.gif)

<!-- demo:end -->

A scroll-driven "infinite" 3D card slider. Six project cards sit in a perspective
stage; the scroll wheel pushes a single continuous value that each card maps to
its own 3D offset, so cards fly off to alternating top-left / top-right corners
while the next one slides in from depth. The current title updates in a bar that
spans the viewport ("Selected Work" on the left, the active title on the right).

## Source

- Video: "This Infinite 3D Slider Has Commitment Issues and Your Scroll Wheel Is Enabling It"
- Channel: Codegrid (YouTube)
- Link: https://www.youtube.com/watch?v=Mmk5KdnufS0

## What this is

This is a rebuild of the project shown in that video, done by reading the code
off the video frames. All code in the video is Codegrid's work, not mine. Codegrid
sells its source separately; this rebuild exists as a study copy and is not a
substitute for their package.

- **Copied from the video (read off screen):** essentially all of it. The HTML
  shell (`section.slider` > `.stage` + `.slider-bar`), the full CSS, and the
  complete `script.js` including `slidesData`, the `wheel` / `ease` constants, the
  `slides` map that builds the DOM, `lerp`, `updateSlider()`, the `wheel` listener
  and the `requestAnimationFrame` loop. The code window was open on screen for
  most of the video at a readable size, so the script is shown rather than guessed.
- **Reconstructed (not fully visible on screen):**
  - `body { background: #e6e4df; font-family: "Figtree", sans-serif; }` - the video
    never scrolled the stylesheet to a body rule; the background and base font are
    my reconstruction so the page does not sit on plain white. The Figtree import
    and the `.slider-bar` font rule are from the video.
  - The `@media (max-width: 1000px)` block is partly reconstructed: the two rules
    were visible, the closing braces were off screen.
  - Card images `/img1.jpg` ... `/img6.jpg` are **placeholders** I generated
    (soft gradient rectangles with outlined circles). The video used photographs
    it does not ship; the titles ("Contour Study", "Velum Drift", ...) are from
    the video's data array.
  - The `title` in `<head>` reads "Macmillan 3D Slider | Codegrid" as shown on
    screen. "Macmillan" appears to be the fictional studio name used in the video.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve dist/
```

Built and verified with Vite 7 and Node 22. `npm run build` completes cleanly.

## Verification

Screenshot-verified, not just build-verified: the effect was driven with real
wheel events in headless Chrome and captured mid-transition at
`verify-video4-slider.png` - the outgoing card tilted up and to the left, the
incoming card entering from depth behind it, and the title reading "Quiet
Exchange" while the wheel was still moving. The live DOM was also read back at
that moment (six `.slide` nodes with their transforms: two parked at
`translate3d(0,0,-2000px) scale(0.01)`, one flying out, one entering).

Notes:
- The one console message was a 404 for the favicon, which the project does not
  define. It does not affect the slider.
- Scrolling with a trackpad in the browser works the same way; the page
  intentionally prevents the wheel's default scroll.

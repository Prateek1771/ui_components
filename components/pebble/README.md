# Chandebootcamp Scroll Animation (rebuilt from a Codegrid video)

<!-- demo:start -->

![Pebble demo](../../assets/gifs/pebble.gif)

<!-- demo:end -->

A layered section reveal: the section below starts as a dot at the bottom edge, grows into a
stack of seven coloured circles as you scroll, and the next section opens up through them until
it covers the screen, handing the page off without a seam.

**Source video:** ["A GSAP Scroll Animation That Drops a Pebble at the Bottom and Lets It Carry You to the Next Section"](https://youtu.be/RzzpTJ8j6IM)
by **Codegrid** (published 5 days before 22 Dec 2026, 8:15).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames.
Codegrid sells the source separately (`codegrid.gumroad.com`). This rebuild is for personal
study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the whole document: the intro, the pinned section with its heading, paragraph
  and the seven `r="0"` circles in the `.reveal-layers` SVG, the reveal section with its split
  heading, and the outro.
- `styles.css` - the Inter `@import`, all eight custom properties, the resets, the heading and
  paragraph type, the section layout, the four section backgrounds, the absolutely positioned
  layer SVG, the seven per-circle fills, and the reveal section's collapsed `clip-path` with
  `will-change` and `z-index`.
- `script.js` - the whole script: the imports and plugin registration, the Lenis/GSAP ticker
  wiring, the layer and section grabs, the viewport measurements, the layer spacing, the full
  cover radius, the outer max radius, the final layer start progress, the margin that makes room
  for the pinned hand-off, and the ScrollTrigger with `pinSpacing: false` whose `onUpdate` sets
  every circle's radius and the reveal section's clip circle.

Reconstructed:

- **`package.json`.** Not shown in the video. It adds Vite and pins `gsap` and `lenis`.

Nothing else needed inventing: every line of all three files was on screen.

**Verification note:** `npm run build` completes. I did not get a scrolling screenshot of this
one in the run that built it, so the animation is verified by the code and the build, not by a
picture. The video for this one also refused to give up its transcript, so the rebuild is from
the frames alone.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

## How it works

Everything is sized from the viewport. `layerSpacing` is a fraction of the width, floored at
48px. `fullCoverRadius` is the distance from the bottom centre to the furthest corner of the
screen, plus two pixels of slack, so the last circle can cover everything. The outer radius
budget is that plus one spacing for every layer behind it.

The reveal section is pulled up with a negative margin equal to the pin distance, so it sits
just below the pinned section while that section is held. On every scroll update the outer
radius grows with progress, and each circle's radius is that minus its own index times the
spacing, floored at zero, which is what makes the layers trail behind the leading edge like
ripples. The reveal section's clip circle uses the last layer's radius and a centre that rides
up from the bottom edge as the pin distance runs out, so the section opens exactly as the
pinned section lets go.

# Oryzo Slider (rebuilt from a Codegrid video)

<!-- demo:start -->

![Oryzo Lens Slider demo](../../assets/gifs/oryzo.gif)

<!-- demo:end -->

A scroll-driven image slider: one framed slide sits fixed in the middle of the screen while the
page scrolls underneath it. Each scroll step holds, then slides the next image in from the right
with a slight scale and rotation, while the thumbnails on either side track the same movement.
Built with GSAP and Lenis, no ScrollTrigger.

**Source video:** ["Scrolling Through This Slider Feels Like Peeking Through a Camera Lens That Has Opinions (GSAP)"](https://youtu.be/-jFwBLNHDbU)
by **Codegrid** (published 5 days before 22 Dec 2026, 8:05).

**The code is Codegrid's, not mine.** It was rebuilt by reading the code off the video's frames.
Codegrid sells the source separately (`codegrid.gumroad.com`). This rebuild is for personal
study; the attribution stays with it.

## What was copied, what was reconstructed

Read off the video frames (copied as shown):

- `index.html` - the whole document: the fixed slider section with the two thumbnail containers
  and the framed slide window, then the scroll spacer.
- `styles.css` - the reset, the image cover rule, the fixed full-screen `#141414` slider, the two
  thumbnail containers, the absolutely positioned thumbnails with their dimming `::after` (and
  the heavier dim on past thumbnails), the dashed frame, the clipping slide window and the slide
  itself.
- `script.js` - the whole script: the imports, the ten-value config, the element grabs, the four
  arrays, `createImageElement`, the loop that builds a past thumbnail, an upcoming thumbnail and
  a slide for each image, `updateLayout` (frame size and position, thumbnail size, the two
  thumbnail areas, the scroll spacer height, and the layout object), `getSlideProgress` with its
  eased step, `updateSlider` (thumbnail x positions, slide translation, opacity and the image
  scale/rotation), and the Lenis wiring with the GSAP ticker.

Reconstructed:

- **The six images** (`public/img1.jpg` ... `img6.jpg`), which are placeholders.
- **`package.json`**, which adds Vite and pins `gsap` and `lenis`.
- **One CSS value:** the slide-frame's `left`, `top`, `width` and `height` are all set by the
  script, so the stylesheet only carries its padding and dashed border, as on screen.

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

Built with Vite 7 and checked with a screenshot at a mid-transition scroll position: the framed
slide sits centred with the dashed border, the past thumbnails are stacked to its left and the
upcoming ones to its right, and the next slide is part-way in from the right edge, which is the
transition the video demonstrates.

## How it works

`updateLayout` measures the viewport, sizes the frame from the smaller of 87% of the viewport
height and 80% of its width divided by the image aspect, then places the frame, sizes the
thumbnails at 35% of the frame height and works out the two side areas. It then sets the scroll
spacer's height so the page scrolls for exactly as long as the slider needs.

`getSlideProgress` turns a scroll position into a fractional slide index: the scroll is split
into steps of move-plus-hold distance, the part inside the move is clamped to 0-1 and eased with
`power2.inOut`, so each slide holds still and then moves quickly through the middle of its step.

`updateSlider` then places everything from that one number: every slide's offset from the current
position becomes its x translation, its opacity (visible only within one slide width) and its
image's scale and rotation, while the two thumbnail columns get their own x from the same offset,
which is why they slide in step with the frame.

# GlitchAndGrit Infinite Slider

<!-- demo:start -->

![GlitchAndGrit Split Slider demo](../../assets/gifs/codegrid-glitchandgrit-infinite-slider.gif)

<!-- demo:end -->

A rebuild of the infinite, scroll-driven split slider from Codegrid: two columns of the same slide stack, revealed in opposite directions, with drifting images and titles.

- **Video:** [GSAP Split This Infinite Content Slider Down the Middle and Both Halves Started Showing Off](https://www.youtube.com/watch?v=7XBlrAP-5wA)
- **Channel:** Codegrid
- **True duration:** 12:10 (730 s)
- **Stack:** vanilla HTML, CSS and JavaScript, no build step, no dependencies
- **Source:** the code was transcribed from the video, where the editor is on screen for most of the run

## What is and isn't copied

| File | Lines | How it was produced |
| --- | --- | --- |
| `index.html` | 15 | Copied from the editor, seen whole at 2:18 and 2:30 |
| `styles.css` | 112 | Copied from the editor, written out line by line across 2:36 to 4:34 |
| `script.js` | 156 | Copied from the editor across 4:36 to 11:30 |

Every line of code here was read off the screen. Nothing was reconstructed from memory or invented to fill a gap.

The only non-original material is the imagery. The demo uses the channel's own photographs; this rebuild ships ten generated gradient stand-ins (`assets/slide_img_<side>_<1..5>.jpg`) in their place, so the file names and the layout match but the pictures are not the originals. Swap in your own photos at the same paths and nothing else needs to change.

## How it works

`settings` holds the tuning values: scroll sensitivity, the smoothing factor, how many slides to keep buffered either side, image and title drift distances, how long a title holds at rest, image zoom and how far the reveal overlaps past the halfway line.

`slides` is a five-item array of projects, each with a title, three tags, an accent colour and a link. The slider is infinite: the buffer logic wraps the index with a modulo, so the array repeats forever in both directions.

`createSlide(side, index)` builds a slide element from the data and appends it to the left or right column, registering it in that column's `visibleSlides` map.

`updateSlider()` runs every frame. It works out which indices should be visible (`first` to `last`, three slides either side of the current position), creates any that are missing, removes any that have fallen out of range, and for each visible slide computes a reveal amount and a slide progress clamped to 0..2. The reveal amount drives the clip-path, the progress drives the image drift (moving up in the left column, down in the right) and the title drift.

`getRevealShape(side, revealAmount)` returns the clip-path polygon. The left column is revealed from the bottom up and the right column from the top down, each extending past the halfway line by `revealOverlap`, which is what makes the two halves hand off to each other.

`getTitlePosition(slideProgress)` holds the title still for the first `titleHold` of the travel, then eases it away with a smoothstep, so a title sits centred while its slide is in view and only moves once it starts to leave.

`animateSlider()` lerps the current position towards the target and asks for the next frame. Wheel and touch handlers only move the target, which is where the easing comes from.

## Running it

Serve the folder over HTTP (module script, absolute paths):

```
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. Scroll with the wheel or drag on touch.

## Verification

Served locally and driven in a headless Chrome at 1440x900: the initial frame renders Studioform split down the middle with its tags, title and link; scrolling advances through the stack with the two columns revealing in opposite directions and the titles drifting as they leave. Three screenshots from that pass are in `shots/`.

## Attribution

The design and the code are Codegrid's, from the video linked above. This is a study rebuild for learning, not my own work, and it is not for redistribution as original work.

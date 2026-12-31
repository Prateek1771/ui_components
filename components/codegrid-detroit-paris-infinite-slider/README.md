# DetroitParis Infinite Slider

<!-- demo:start -->

![DetroitParis Staircase Slider demo](../../assets/gifs/codegrid-detroit-paris-infinite-slider.gif)

<!-- demo:end -->

A scroll-driven infinite slider of photographs: ten portrait images sit in a row along the bottom of the viewport and grow geometrically from left to right, so the row reads as a staircase running off the right edge. Wheel, trackpad, touch or drag moves the row sideways; the position eases toward the target with a lerp, and slides that leave one end of the strip reappear at the other, so it never runs out.

This is a rebuild of a Codegrid tutorial, not my own work.

- Video: [DetroitParis Infinite Slider | Codegrid](https://www.youtube.com/watch?v=nQ2paGV6gmU)
- Channel: Codegrid
- Length: 8:00 (480 s)

## What is transcribed and what is not

`index.html` (17 lines), `styles.css` (57 lines) and `script.js` (130 lines) are transcribed line by line from the editor in the recording. Every line of all three files appears on screen during the video, so nothing in the code is reconstructed.

Two things were never on screen and are stand-ins:

- **The ten photographs** (`slide-img-1.jpg` to `slide-img-10.jpg`). The video's `img` tags are built in JavaScript and point at files that were already in the author's project folder; the recording never opens that folder or shows a single image file. The ten JPEGs here are generated gradient stand-ins at 800x1000 (the 1 / 1.25 aspect the script expects).
- **Nothing else.** The `Perpetual Motion` heading is typed on screen in `index.html`, and it is the only text content in the page.

## Running it

The markup links `/styles.css` and `/script.js` with root-absolute paths, exactly as in the video, so serve the folder rather than opening the file directly:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/.

The font is PP Neue Montreal, imported in `styles.css` from `https://fonts.cdnfonts.com/css/pp-neue-montreal`. That is the video's own import. Without a network connection the `font-family` falls back to the browser's default sans-serif; the layout does not depend on the font loading.

## How it works

- `config` holds `totalSlides: 10`, `lerp: 0.075`, `scrollSpeed: 3.5`, `minSize: 0.1`, `growth: 0.25`, `aspect: 1 / 1.25`, `baseline: 0.0`.
- `slideCount` is derived from those numbers: `ceil(log(1 + (growthRatio - 1) / minSize) / growth) + 4`, which comes out at 10 for this config.
- `edgeX(position, width)` returns the x of the edge at a fractional stream position: `width * minSize * (growth^position - 1) / (growth - 1)`. A slide's `left` is `edgeX(i - scroll)` and its `right` is `edgeX(i - scroll + 1)`, so the strip is a geometric series of widths.
- Each slide's stream index is wrapped into `[-1, slideCount - 1]` every frame, which is what makes the strip endless in both directions.
- Input only moves `scrollTarget`: `wheel` (deltaY + deltaX), horizontal touch drag, and pointer drag. `render()` then eases `scroll` toward it and writes width, height, z-index and transform each frame under `requestAnimationFrame`.

## Verification

Built and run in headless Chrome at 1440x900 (see `shots/`):

- 10 `.slide` elements created, all ten image sources load, page background `#edede7`, `h1` renders at 72px (5vw) in PP Neue Montreal.
- At rest the first slide is 144px wide and each following slide is wider than the last (144, 185, 237, 305, 388, 494, 628, 799, 1017, 1294), the staircase in `shots/01-rest.png`.
- Six wheel notches move the strip and the widths change; a longer wheel run (`shots/03-wheel-far.png`) and 80 notches backwards past zero (`shots/04-wheel-back-past-zero.png`) both keep ten slides on the strip with the sequence intact, so the wrap works in both directions.
- A 500px pointer drag scrolls the strip (`shots/05-drag.png`).
- No page errors; the only console message is a 404 for `favicon.ico`, which the project does not have.

One behaviour worth knowing, since it follows from the transcribed code rather than from a mistake: because `slideCount` and `totalSlides` are both 10 and each element's stream index stays congruent to its original index mod 10, each `div.slide` always ends up showing the same image. The strip looks endless because the elements wrap; the images do not shuffle between elements. That is what the video's code does.

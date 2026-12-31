# Starfield Scroll Animation

<!-- demo:start -->

![Starfield demo](../../assets/gifs/codegrid-starfield-animation.gif)

<!-- demo:end -->

A scroll-driven starfield built on HTML canvas, GSAP ScrollTrigger, SplitText and Lenis. As you scroll, a pinned section streaks a thousand stars outward from a hole in the centre while three stacked headlines fade in and out word by word, each one scaling slightly as it leaves.

Built from the Codegrid tutorial **"Starfield Scroll Animation"** — https://www.youtube.com/watch?v=HAvtQrU0v8Y (duration 11:45). All design and code credit belongs to Codegrid. This copy is a study reproduction, not my own work.

## Files

```
index.html    markup, CDN script tags
styles.css    reset, type scale, full-height sections, canvas frame
script.js     canvas starfield + scroll timeline
shots/        screenshots taken from this build
```

## Running it

The page loads GSAP, ScrollTrigger, SplitText and Lenis from jsDelivr, so it needs a network connection. Serve the folder rather than opening the file directly (it uses `<script type="module">`):

```bash
python3 -m http.server 8000
# open http://127.0.0.1:8000
```

## How the code was reproduced

This is a screen transcription from the tutorial video, not a repository clone.

- **Transcribed from the screen:** all of `index.html`, all of `styles.css`, and `script.js` lines 1-207 (the file's whole length as shown in the recording). Every line was read from captured frames of the editor at 5-second intervals and cross-checked across overlapping frames.
- **Reconstructed (not shown on screen):** one line in `script.js`, `const timeline = gsap.timeline({ defaults: { ease: "none" } });`. The recording uses `timeline` inside `fadeHeaderIn`, `fadeHeaderOut`, the call sequence and `ScrollTrigger.create({ animation: timeline })`, but never shows the line that creates it. It is marked with a comment in the file. `defaults: { ease: "none" }` is my choice so the scrubbed word fades track the scroll position linearly; the video never states the ease.

## How it was verified

Rendered in headless Chrome at 1440x900 through a local HTTP server and inspected:

- `shots/01-intro.png` — the intro section, headline "Buckle Up", dark background.
- `shots/02-starfield-a.png` — first pinned state, stars radiating from the centre hole, headline 1 at full opacity.
- `shots/03-starfield-b.png`, `04-starfield-c.png` — headline 2 fading in word by word and scaling, star streaks lengthening with scroll.
- `shots/05-starfield-d.png` — headline 3 state near the end of the pin.
- `shots/06-outro.png` — the outro section, "We're Home".

The page throws no script errors, ScrollTrigger pins the starfield section (document height 7200px at a 900px viewport, i.e. the 500% pin plus three sections), and the canvas redraws on every scroll update.

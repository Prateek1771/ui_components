# Gradient Card Trail

<!-- demo:start -->

![Gradient Card Trail demo](../../assets/gifs/gradient-card-trail.gif)

<!-- demo:end -->

A DVD-screensaver-style white card that bounces around the viewport and drags a hundred
colour-shifted copies behind it, forming a rainbow ribbon. Plain HTML, CSS and JavaScript.
No libraries, no build step required at runtime.

![preview](preview.png)

## Source

This is a rebuild of a tutorial by **Codegrid**:

- Video: [I Rebuilt the DVD Screensaver, but Now It Drags a Hundred Colourful Clones Behind It](https://youtu.be/SC7qRXfmvDs)
- Channel: [Codegrid](https://www.youtube.com/@Codegrid) (published 20 December 2026, 6:30 long)
- Codegrid's own version of the source is sold through their membership: https://codegrid.gumroad.com/l/codegridpro
- The tutorial credits [Wix Timeline](https://www.thewixtimeline.com/) as the inspiration.

**The code in this repository is not original work.** It is the tutorial's code, transcribed
from what was on screen. All credit for the technique and the implementation belongs to
Codegrid. It is published here as a learning reference and a starting point, not as anyone's
portfolio piece.

## What is copied, what is reconstructed

Everything below was read off the video frames at 720p and typed out line by line, so the
logic, identifiers, values and comments match what the video shows.

| File | Status |
| --- | --- |
| `index.html` | Copied from the video (shown complete, lines 1-21). |
| `styles.css` | Copied from the video (shown complete, lines 1-59). |
| `script.js` | Copied from the video (shown complete, lines 1-89). |
| `package.json`, `.gitignore` | Added by me. The video runs the project on a Vite dev server (`localhost:5173`) but never shows its config, so the tooling files are mine. |
| `README.md`, `preview.png` | Added by me. |

Nothing in the three source files had to be invented: the video pauses on each block long
enough to read every line. Two details worth knowing:

- The video sets `letter-spacing: -2%` on `.card h1`. That is not valid CSS (percentages are
  not accepted for `letter-spacing`), so browsers drop the declaration. It is left exactly as
  the video shows it rather than "fixed".
- The trail colours are the video's own eight hex values, `#39ff14` through `#fff200`. They are
  blended with `color-mix(in srgb, ...)` so the ribbon runs smoothly from one to the next.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Build for production:

```bash
npm run build    # outputs to dist/
npm run preview
```

It also runs with no tooling at all: serve the folder with any static server
(`python3 -m http.server`) and open `index.html`. Opening the file directly over `file://`
will not work, because `index.html` references `/styles.css` and `/script.js` from the site root.

## How it works, in short

1. `config` holds every tunable: `trailCount` (100 copies), `speed` (2 px per axis per frame),
   `trailGap` (6 px between copies) and the colour list.
2. A loop creates the 100 `.trail-card` divs, each with a `color-mix()` background so the
   colours interpolate across the trail, and prepends them so the oldest sits furthest back.
3. The card's position starts centred and moves by `velocity`, flipping on each axis when it
   reaches an edge. Every frame's position is pushed onto `positionHistory`.
4. `updateTrail()` places each copy `framesBack = (i + 1) * framesPerCopy` frames into that
   history, interpolating between the two neighbouring recorded positions so the spacing stays
   even regardless of speed.
5. `requestAnimationFrame` drives it forever.

Card sizing is one custom property: `--card-width: max(25vw, 250px)`. The height is 3/5 of it
and every font size and the padding are calculated from it, so the whole thing scales together.

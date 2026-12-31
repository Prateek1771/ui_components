# Origami unfold headline

<!-- demo:start -->

![Origami Unfold demo](../../assets/gifs/origami-unfold.gif)

<!-- demo:end -->

A scroll-driven headline where every letter is folded shut on a horizontal crease
and unfolds flat as you scroll, letter by letter, with the chromatic fringing on the
type settling as the fold flattens.

## Source

- Video: "ScrollTrigger Said Unfold, and This Whole Letter Obeyed Like Origami in Reverse on Scroll"
- Channel: Codegrid (YouTube)
- Link: https://www.youtube.com/watch?v=gSnKp332VR8

## What this is

A rebuild of the effect shown in that video. The video runs 15:25 and it does
contain a code-along: the finished site is shown first, then the effect is built in
VS Code with a live preview from about 1:00 to 9:00.

- **Copied from the video:** the look and the sequence - a light grey page, a client
  logo grid (twilio, aws, GENESYS, 8x8, Five9), the "LEARN MORE AT FIN.AI/VOICE"
  line, a plain black dot cursor, and the oversized black headline that unfolds on
  scroll with red/cyan fringes on the letterforms.
- **The code-along was not transcribed.** An earlier pass over this video sampled
  it at one frame per second and concluded that no editor appeared anywhere; that
  conclusion was wrong, and the code is on screen for most of the video. This
  project was written by watching the finished effect rather than by reading that
  code, so it is a reconstruction of the visible behaviour, not a transcription of
  Codegrid's source. GSAP + ScrollTrigger are used because the video's title names
  ScrollTrigger.
- **Reconstructed, and worth knowing:**
  - The exact fold geometry is my reading of the stills: I split each letter into a
    top and bottom half around a horizontal crease, tilt the whole letter back on X
    and unfold the bottom half. The video never holds on a single letter long enough
    to measure its real fold axis.
  - The second line "AT WHAT WE DO" is invented - the video only ever shows the first
    line "A QUIET LOOK" in full, with the start of a second line cropped at the frame
    edge.
  - Logo marks are set as text, not the real logos.
  - The dot cursor uses `mix-blend-mode: difference`, my choice.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve dist/
```

Built and verified with Vite 7, GSAP 3.13 (ScrollTrigger), Node 22. `npm run build`
completes cleanly.

## How it works

- Each character becomes a `.letter` with two clipped copies of the glyph: a top half
  (`clip-path: inset(0 0 50% 0)`) and a bottom half (`inset(50% 0 0 0)`).
- One scrubbed ScrollTrigger timeline pins the section: the letters rotate from
  `rotateX(-62deg)` back to flat with a 0.045 stagger, and the bottom halves unfold
  from `rotateX(-96deg)` to 0 on the same stagger, which is what makes the crease
  open rather than the whole letter just tilting.
- A `textShadow` tween carries the red/cyan fringes from full offset to zero as the
  fold flattens.

## Verification

Screenshot-verified, not just build-verified: scrolled into the middle of the unfold in
headless Chrome and captured at `verify-video7-unfold.png` - the first line is part
unfolded, later letters still folded back, second line just starting to open, which is
the state the video shows mid-scroll. Live transforms read at the same moment show the
stagger working: first letter at rotateX(-3.3deg), sixth at rotateX(-13.5deg).

Only console message was a favicon 404, no effect on the page.

# What we do best - dealing cards

<!-- demo:start -->

![Deal Cards demo](../../assets/gifs/deal-cards.gif)

<!-- demo:end -->

A pinned black section where service cards are dealt in from alternating sides as
you scroll. Each card lands centred, then the next one slides over it and pushes it
back into a stack, so the previous cards stay visible as coloured edges behind the
current one.

## Source

- Video: "This Scroll Animation Deals Cards From Both Sides and Stacks Them Like a Dealer Who Loves GSAP"
- Channel: Codegrid (YouTube)
- Link: https://www.youtube.com/watch?v=8qZBXhhqOkU

## What this is

A rebuild of the section shown in that video. The video runs 7:25 and it does
contain a code-along: the finished section is shown first, then it is built in VS
Code with a live preview from 1:45 to the end.

- **Copied from the video:** the design and behaviour - black page, big black dot
  cursor, a client logo grid (twilio, aws, GENESYS, 8x8, Five9), then the pinned
  "WHAT WE DO BEST" section where numbered service cards deal in from left and
  right and stack, each with a number, category label, oversized title, short
  description and a photo panel on the right. The card copy for REBRANDING, WEB &
  DIGITAL and DESIGN SUPPORT is transcribed from the frames.
- **The code-along was not transcribed.** An earlier pass over this video sampled
  it at one frame per second and concluded that no editor appeared anywhere; that
  conclusion was wrong, and the code is on screen for most of the video. This
  project was written by watching the finished section rather than by reading that
  code, so it is a reconstruction of the visible behaviour, not a transcription of
  Codegrid's source. GSAP + ScrollTrigger are used because the video's title names
  GSAP.
- **Reconstructed, and worth knowing:**
  - Cards (1) BRANDS and (4) SOCIAL CONTENT are my own fillers: the video only ever
    shows cards 2, 3 and 5 in full, so the first and fourth cards' copy is invented
    to make a five-card sequence.
  - The photo panel on each card is a flat gradient placeholder. The video's
    photography is not included.
  - Client logos are set as text, not the real marks.
  - The dot cursor uses `mix-blend-mode: difference`, a choice of mine; the video's
    cursor is a plain black dot.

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

- Five `.card` elements are created from a data array and stacked in a pinned stage.
- One ScrollTrigger timeline with `scrub` drives everything: each card starts 160%
  off to its side, rotated 7 degrees, and animates to centre; then a second tween
  lifts it slightly and scales it to 0.955 as the next card arrives, which is what
  leaves the stacked colour edges behind.

## Verification

Screenshot-verified, not just build-verified: scrolled into the middle of the deal in
headless Chrome and captured at `verify-video6-cards.png` - the pink RE-BRANDS card
sliding in over the green BRANDS card, which is the moment the video is named after.
The live transforms were read at the same time: card 1 parked at scale 0.955, card 2
mid-flight at translate(12.9%, 3.1%), cards 3-5 still off-stage at ±160%.

Only console message was a favicon 404, no effect on the page.

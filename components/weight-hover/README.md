# Font-weight hover hero

<!-- demo:start -->

![Font-Weight Hover demo](../../assets/gifs/weight-hover.gif)

<!-- demo:end -->

A full-screen hero where the headline reacts to the cursor: each letter is its own
element, and the ones near the pointer lose weight and cross-fade into a serif
face while the rest of the line stays heavy and sans. A small media box trails the
cursor, and a client logo strip runs along the bottom.

## Source

- Video: "My Text Got Self-Conscious About Its Font-Weight When My Cursor Showed Up (GSAP Hover Animation)"
- Channel: Codegrid (YouTube)
- Link: https://www.youtube.com/watch?v=Tq0B10VPnDo

## What this is

A rebuild of the effect shown in that video. The video runs 8:20 and it does
contain a code-along: the finished site is shown first, then the same effect is
built in VS Code with a live preview from 1:28 to 8:09.

- **Copied from the video:** the visual design and the behaviour only - the Dutch
  agency hero ("BRENGT JE MERK IN BEWEGING", kicker "Social content, video's &
  animatie", the "Ontdek meer" link with its blue squiggle and chevron), the
  per-letter weight change near the cursor, the cursor-following media box, and the
  scrolling client strip (JANZEN, Source, Nationaal Archief, Cordaid, Fontys,
  JUMBO).
- **The code-along was not transcribed.** An earlier pass over this video sampled
  it at one frame per second and concluded that no editor appeared anywhere; that
  conclusion was wrong, and the code is on screen for most of the video. This
  project was written by watching the finished effect rather than by reading that
  code, so **it is a reconstruction of the visible behaviour, not a transcription
  of Codegrid's source**. GSAP is used because the video's title names it as the
  animation library.
- **Reconstructed choices worth knowing:**
  - Fonts are Google Fonts substitutes: Archivo (variable, `wght` axis) for the
    heavy sans and Instrument Serif for the serif layer. The video's actual faces
    are not identified in it. The serif layer is scaled to 0.94 and centred on each
    letter box so the two faces sit on the same baseline; the exact optical match
    to the original is approximate.
  - The headline reads "BRENGT JE MERK IN BEWEGING" - the video crops the right
    edge of the line, so the final "K" of "MERK" is my completion of the phrase.
  - The cursor-following box in the video plays a showreel video; here it is an
    animated gradient placeholder labelled "showreel". No footage is included.
  - Client names are set as plain text, not their real logos.
  - The kicker and the "Ontdek meer" label are Dutch and are copied as shown.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve dist/
```

Built and verified with Vite 7, GSAP 3.13, Node 22. `npm run build` completes cleanly.

## How the effect works

- The headline is split into one `<span class="letter">` per character, each with a
  stacked serif copy.
- On every GSAP ticker frame, each letter's distance to the pointer is mapped to a
  0-1 "mix" inside a 190px radius, then eased.
- The mix drives two things: `font-variation-settings: "wght"` on Archivo (820 at
  rest, down to 140 under the cursor) and the opacity of the serif copy on top.
- The media box follows the pointer with `gsap.quickTo`.

## Verification

Screenshot-verified, not just build-verified: driven with real pointer moves in
headless Chrome, captured at `verify-video5-weight.png` - the letters on the right
of the headline are visibly serif and light while the left of the line is still
heavy sans, which is the effect the video demonstrates. The live DOM was read at the
same moment: letters far from the pointer hold `wght 820` and serif opacity 0,
letters near it sit around `wght 456` with serif opacity 0.44, and both Google fonts
reported as loaded.

Only console message was a favicon 404, no effect on the page.

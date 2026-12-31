# SVG Scroll Animation: BUILD heading cascade (rebuilt from a Codegrid video)

<!-- demo:start -->

![Pensatori Irrazionali Heading demo](../../assets/gifs/codegrid-pensatori-irrazionali-scroll-animation.gif)

<!-- demo:end -->

**Source video:** ["What If a Scroll Animation Detonated Your Heading and the Debris Became a Button?"](https://www.youtube.com/watch?v=0BwRVCsilNE) - 9:15 long (555 s)
**Channel:** Codegrid (https://www.youtube.com/@Codegrid)
**The code is Codegrid's, not mine.** This rebuild was made by reading the code off the video's
frames and following the narration. Codegrid sells the source separately
(`codegrid.gumroad.com`). The video's project folder is
`codegrid-pensatori-irrazionali-scroll-animation`.

## What the video does

A three-section page: an INTRO panel, a white SPOTLIGHT section, an OUTRO panel. The spotlight holds
six copies of the same full-width SVG spelling BUILD, stacked exactly on top of each other. As the
section scrolls, the six copies shrink and shift downward by a few pixels each, so the word fans out
into a stack of echoes that compresses into one word. Past the halfway point the letter I (the third
`<path>`) is rotated to 90 degrees, slid down 2500 SVG units and left at scale 1, so it drops out of
the word and becomes a horizontal dark bar with the label "CONTACT US" set white on it, revealed with
GSAP's ScrambleTextPlugin. Scrolling back up reverses all of it. Lenis drives the smooth scroll and
ScrollTrigger feeds its progress into a single `onUpdate`.

## What is copied

Transcribed line by line from the editor in the video (VS Code, three files):

- `script.js` - all 106 lines. Imports, Lenis wiring, the SVG `<g>` wrapper injected around the I
  path, `getBBox` centre, the `rotate(-90 ...)` label, the paused scramble tween, the viewport
  branches, the resize handler and the ScrollTrigger `onUpdate` body are verbatim.
- `styles.css` - all 63 lines. The DM Sans import, the resets, the `clamp()` h1, `100svh` sections,
  the `.spotlight-header` absolute layer with `transform-origin: bottom center`, the svg rule and the
  `.i-link-text` rule (fill #fff, 125px, DM Sans 600) are verbatim.
- `index.html` - the document shell, the intro / spotlight / outro sections, six identical
  `.spotlight-header` blocks each wrapping one SVG, the title and the two asset links. Line numbers
  match the video (182 lines).

## What is reconstructed

| Item | Why | What I did |
| --- | --- | --- |
| The five SVG letter outlines (B, U, I, L, D) | Each `d` attribute is a multi-KB string that wraps across the editor; the frame I could read legibly showed one letter in part. Only the D was readable enough to check against. | Took the letter outlines from the SVG published on the original site the video rebuilds (pensatori-irrazionali.com, `viewBox="0 0 1811 493"`, same five paths, same order) and scaled them by x 3.6791 / y 3.6409 into the tutorial's `viewBox="0 0 6661 1780"`. The transcribed D path from the video agrees with the scaled D to within about 1% (the tutorial's export is a re-export at a slightly different size), so the glyphs are the same shapes. |
| `index.html` indentation and line wrapping | The video's editor wraps long attributes; the wrapping is a formatting choice. | Reformatted so each `path` sits on its own indented block. Element order, attributes and values are as shown. |

Everything else is as it appears in the video. Nothing else was invented.

## Verification

- `npm install` then `npm run build` succeed in this environment (Vite 7.3.8, gsap 3.15.1, lenis 1.3.32).
- `ScrambleTextPlugin` is imported from `gsap/ScrambleTextPlugin` exactly as in the video; since gsap
  3.13 that plugin ships in the public package, so the import resolves and the scramble runs with no
  shim.
- Screenshots at 1280x800 of the built site at five scroll positions (start of the cascade, mid
  cascade, settled cascade, and the CONTACT US reveal at the end) were captured with headless Chrome
  and inspected: the six headers fan out and compress, the I rotates and drops out of the word, and
  the scrambled "CONTACT US" label ends up on the horizontal bar. The visual matches the demo footage
  in the video (the demo is a capture of the original site, whose UI chrome the tutorial's rebuild
  does not include).
- Screenshots live in this folder under `screenshots/`.

## Run it

```bash
npm install
npm run dev      # or: npm run build && npm run preview
```

Codegrid's own source for this project is sold on their Gumroad; this copy exists to study the
technique, not as a substitute for it.

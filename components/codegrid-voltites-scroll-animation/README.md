# Voltites scroll animation (hero spotlight gallery)

<!-- demo:start -->

![Voltites Spotlight Gallery demo](../../assets/gifs/codegrid-voltites-scroll-animation.gif)

**Added:** a `package.json`, so it now runs with `npm install && npm run dev`.

<!-- demo:end -->

A rebuild of the scroll choreography from the Codegrid video
**"I Made a Scroll Animation Where the Hero Section Choreographs Its Own Disappearance"**
(YouTube: https://www.youtube.com/watch?v=or9XVlQfgeA, length 14:40 / 880.021 s).

This is a study rebuild of a tutorial project. The design and the code come from Codegrid,
not from me. If you reuse it, credit Codegrid and link the video above.

## What it does

The hero is a full-bleed 3x3 image gallery scaled up to 300% of the viewport. The hero section
is pinned for four viewport heights and, as you scroll, one `onUpdate` callback drives the whole
sequence:

- the gallery scales from `1` down to `0.5` over the first 75% of the pin,
- the images inside it scale from `1.25` back to `1`, so the tiles settle as the grid pulls back,
- the fixed logo shrinks from `6` (or `2` on mobile) to `1` and travels up to the top-left corner,
- the footer line scales down, blurs to 20px and fades out between 5% and 25%,
- the headline splits into words with GSAP `SplitText` and the words plus the button fade in
  one after another, starting at 10% and staggered by `headerFadeStep`.

A second `ScrollTrigger` on `.studio` (`top bottom` to `top top`, `scrub: true`) slides the hero
inner up by 25% and fades a black overlay in, so the hero appears to exit as the next section
arrives. Lenis drives smooth scrolling and feeds `ScrollTrigger.update` from GSAP's ticker.

## Files

- `index.html` - logo, hero (gallery, header, footer, overlay), studio and connect sections
- `styles.css` - layout, typography and the mobile breakpoint at 1000px
- `script.js` - Lenis setup, the two ScrollTriggers and all the interpolation helpers
- `logo.svg`, `img1.jpg` ... `img9.jpg` - stand-in assets, see below
- `shots/` - screenshots from the headless-Chrome verification run

## Transcribed vs reconstructed

Everything on screen was transcribed from the recording, frame by frame:

- `index.html` (77 lines): the head, the logo block, the full 3x3 `hero-spotlight-gallery`,
  the `hero-header` with its `<h3>` and `<a class="btn">Request Access</a>`, the `hero-footer`
  with `<h5>An archive of the unreal</h5>`, and the `studio` and `connect` sections.
- `styles.css` (187 lines): every rule, including the shared `h1, h3, h5` typography block,
  the `calc(300% + 2rem)` gallery sizing, the `.studio { margin-top: 300svh }` rule and the
  1000px media query.
- `script.js` (106 lines): all four imports, the Lenis wiring, the element lookups, `lerp`,
  `mapRange`, the `SplitText` headline split, the header fade maths, the `matchMedia` logo
  scale and both `ScrollTrigger.create` blocks.

Two small things are reconstructed rather than read off the screen:

1. `const spotlightGallery = document.querySelector(".hero-spotlight-gallery");` on line 13.
   The variable is used by the first ScrollTrigger but the editor never showed that exact line;
   the declaration follows the pattern of the six lookups around it.
2. Line breaks and indentation of the long `<h3>` sentence, which the editor wrapped itself.

The author writes and edits live in the recording, so the last state of each file was taken
where the editor scrolled back over it.

## Stand-in assets

The video's photographs and the Voltites logo never appear as files on screen, so they are not
reproducible. `img1.jpg` to `img9.jpg` are flat generated images (dark tones with soft shapes
and a "stand-in N" label) and `logo.svg` is a plain white "VOLTITES" wordmark. Both are
placeholders, not the original assets. Drop in real photographs at the same paths and the
animation works unchanged.

## Running it

The page is written for a bundler-style import map, as in the video:

```html
<script type="importmap">
  {"imports":{"gsap":"/gsap/index.js","gsap/ScrollTrigger":"/gsap/ScrollTrigger.js","gsap/SplitText":"/gsap/SplitText.js","lenis":"/lenis/dist/lenis.mjs"}}
</script>
```

Serve the folder over HTTP (`python3 -m http.server`) with `gsap` and `lenis` installed, or
`npm i gsap lenis` and swap the imports for bare specifiers in your own setup. Note that
`SplitText` is a GSAP Club plugin and is not in the free npm package.

## Verification

Verified in headless Chrome (1440x900) with the real GSAP, ScrollTrigger, SplitText and Lenis
libraries loaded through an import map, no console errors:

- `document.body.scrollHeight` = 5400px, i.e. the hero pin adds the expected 4 x 900px.
- `SplitText` produced 18 `.word` elements from the headline.
- At the end of the pin the gallery computed `matrix(0.5, ...)`, the logo `matrix(1, ...)` with
  `y = -821px` (fully travelled), the overlay `opacity: 1` and the button `opacity: 1`.
- Screenshots at seven scroll positions in `shots/`: `a-start.png` (zoomed gallery, big logo),
  `b-quarter.png`, `c-half.png` (grid at half scale, headline words fading in),
  `d-three.png`, `e-pinend.png`, `f-studio.png` (olive Studio section), `g-connect.png`
  (dark Connect section).

The Google Fonts `@import` for Plus Jakarta Sans needs network access; offline it falls back to
the system sans-serif and nothing else changes.

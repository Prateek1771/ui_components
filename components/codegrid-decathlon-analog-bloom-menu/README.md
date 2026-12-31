# Analog Bloom cassette-deck overlay menu (Codegrid) - a purple menu that wipes up and fires tapes at you

<!-- demo:start -->

![Analog Bloom Menu demo](../../assets/gifs/codegrid-decathlon-analog-bloom-menu.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"Your Overlay Menu Is Boring, So GSAP Gave This One a Cassette Deck That Fires Tapes Onscreen"**
https://www.youtube.com/watch?v=glb4oMUZutM (6:40)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video runs 6 minutes 40 seconds. It opens on the finished page: an off-white hero with a huge
"SLIDE ONE OUT", a yellow "ANALOG BLOOM" pill top left and a yellow "MENU" pill top right. Clicking MENU
wipes a purple overlay up from the bottom edge, a lighter circle fades in behind it, four cassettes rise
into a row and a cassette deck rises underneath them; clicking again sends the tapes back down and closes
the wipe. The editor opens at about 1:10 with `index.html`, `styles.css` and `script.js` in VS Code and all
three files are typed on camera and legible end to end. The last 20 seconds are the finished page again,
with no editor on screen, which confirms the code is finished by then.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-41: doctype, head with `/styles.css` and `<title>DecathlonYestalgia Menu \| Codegrid</title>`, the fixed `nav` with `.nav-logo` ("Analog Bloom") and `.nav-toggler` ("Menu"), the `.menu-overlay` holding `.menu-overlay-bg`, a `.menu-media` row of four `a.tape` elements each with its `/menu-item-N.png`, and the `.player` with `/cassette.png`, then `section.hero` with its one `h1`, then the module script tag. |
| `styles.css` | **Transcribed.** The whole file, lines 1-124: the Google Sans Flex `@import`, the reset, `img` with `object-fit: contain`, the full-height flex `section` and its `h1`, the fixed `nav`, the shared `.nav-logo` / `.nav-toggler` pill (`#f5e089` on a `0.165rem` `#0f0f0f` border, `scale(0.9)` on `:active`), `.menu-overlay` (`#7b70f5`, `clip-path` collapsed to the bottom edge, `z-index: 10`), the `.menu-overlay-bg` circle (75% wide, `aspect-ratio: 1`, pushed half below the bottom edge), `.menu-media`, the 30vw `.player` and the 20vw `.tape` (both `position: absolute`, `will-change: transform`), and the `max-width: 1000px` block. |
| `script.js` | **Transcribed.** The whole file, lines 1-124: the gsap import, the five element lookups, the `isMobile` media query, the two `gsap.set` starting positions (deck and tapes parked 300-325% below with a 30 degree tilt), the click handler that toggles `isMenuOpen` and restarts one of two paused timelines, `openTl` (clip-path wipe, background circle, deck and tapes rising, then the tapes fanning into a row), and `closeTl` (separate mobile and desktop branches for the tapes, a `keyframes` wobble on the deck, the deck and tapes dropping away, then the wipe closing). |
| `package.json`, `public/menu-item-1.png` … `menu-item-4.png`, `public/cassette.png` | **Reconstructed.** The project was already scaffolded before the recording starts (the video only ever shows the Vite dev server), so the scaffold here is Vite 5 plus the one package the script imports, `gsap`. The four cassette images and the deck image never appear as files on camera, only as finished artwork in the preview, so all five are generated stand-ins drawn at the same aspect ratios and in the same colours and labels as the originals: DISCography (blue), TOUR DATES (pink), THE STORE (orange), MERCH (purple), and the deck with its pink-to-orange gradient window. Drop the real files at the same paths and nothing else changes. |

Reading notes. `section h1` carries `letter-spacing: -2%`; a percentage is not a valid `letter-spacing`
value, so browsers ignore that declaration. It is kept exactly as typed on camera rather than "fixed",
because this is a transcription. The click handler on line 18 calls `openTl.restart()` / `closeTl.restart()`
while `openTl` and `closeTl` are declared further down (lines 21 and 62); that is fine because the handler
only runs after the module has finished evaluating, and it is kept as typed. The on-camera project folder
is spelled `codegrid-decathlonynestalgia-menu` in the title bar.

## How it works

Two paused GSAP timelines, one for opening and one for closing, and a click handler that restarts whichever
one the new state wants. Because both are paused and only ever `.restart()`ed, clicking MENU repeatedly
never leaves a half-finished tween behind.

The wipe is a single `clip-path` tween on `.menu-overlay`. The element is fixed and full-height, but its
`polygon` starts collapsed onto the bottom edge (`0% 100%, 100% 100%, 100% 100%, 0% 100%`), so it is
invisible; `openTl` moves the top two points to `0% 0%` and `100% 0%` over one second, which grows the
purple panel up from the bottom. `will-change: clip-path` keeps that on the compositor. The pale circle
inside it is a separate 75%-wide element sitting half below the bottom edge, translated up by 25%, and it
slides to `y: 0%` on the same beat, so it reads as rising with the panel.

The tapes and the deck start parked out of sight: `gsap.set` puts the deck at `yPercent: 300` and the tapes
at `yPercent: 325`, both rotated 30 degrees. `openTl` brings both to `yPercent: 0` and `rotation: -15` at
0.2 seconds in, so they arrive tilted, then straightens the tapes and lifts them by a further 175px, then
pulls the deck down to a resting `yPercent: 175` on a `power2.inOut`. The last step is the fan: each tape
gets `xPercent` of `(i - 1.5) * 110`, which spaces the four of them evenly around the centre (indices 0 to 3
give -165, -55, 55, 165), with a 0.035s stagger so they settle one after another rather than as a block.
On a phone the same timeline branches: `xPercent` stays 0 and each tape gets its own `yPercent` of
`-75 + i * 65`, which stacks the four cassettes vertically instead of fanning them.

Closing reverses the picture rather than the timeline. On desktop the tapes snap back to a stack at
`yPercent: 5` with `overwrite: "auto"` (so it wins over the fan tween still holding them), then drop to
`yPercent: 250`; on mobile they go straight to 250. The deck does a small `keyframes` wobble
(175 -> 185 -> 175 with a -4 degree rock) and then everything drops to `yPercent: 300` at the 1.5 second
mark. Only then does the `clip-path` collapse back to the bottom edge and the circle slide back down by
25%, so the panel is empty by the time it leaves.

## Run it

```bash
npm install
npm run dev
```

## Screenshots

Captured at 1280x800 from the built page (`npm run build`, then serving `dist`), plus 390x800 for the
mobile branch:

| File | What it shows |
| --- | --- |
| `screenshots/01-hero-closed.png` | The page at rest: off-white hero, "SLIDE ONE OUT", both yellow pills |
| `screenshots/02-overlay-mid.png` | 0.5s after clicking MENU: the overlay is up, the deck rising tilted from below |
| `screenshots/03-tapes-rising.png` | A beat later: the four tapes tilted and overlapping, mid-fan, deck still climbing |
| `screenshots/04-overlay-open.png` | Fully open: tapes fanned into a row across the pale circle, deck below them |
| `screenshots/05-closing.png` | Mid-close: the fan collapsed back to a stack, the deck rising again on its wobble |
| `screenshots/06-hero-again.png` | Closed: back to the hero, identical to the start |
| `screenshots/07-narrow-closed.png` | 390px wide, closed |
| `screenshots/08-narrow-mid.png` | 390px wide, opening: the deck tilted in, the stacked tapes still below |
| `screenshots/09-narrow-open.png` | 390px wide, open: four cassettes stacked vertically, deck at the bottom |

# Voltlites Landing Page Reveal — Codegrid

<!-- demo:start -->

![Voltlites Tile Reveal demo](../../assets/gifs/codegrid-voltites-landing-page-reveal.gif)

<!-- demo:end -->

A full-screen preloader built out of a wall of acid-green tiles, and the landing page it uncovers. The tiles
fade in one at a time in random order, a white progress marker hops along the middle row of the wall counting
up, then the light grey backdrop behind the wall is dropped and every tile collapses to zero height, leaving
the marker's last stop behind for a beat before it goes too. Underneath is a dark hero page whose nav links,
title and subtitle rise out of masked characters, words and lines.

Rebuilt from the Codegrid tutorial **"Animated Landing Page? GSAP Built This Whole Preloader Then Tore It
Down"** (<https://www.youtube.com/watch?v=jVhVWb4eVeo>), video length **8:15 (495 s)**. The design and the code
are Codegrid's, not mine; this folder is a study rebuild.

## Stack

- Vite 6 (static site, no framework)
- GSAP 3.15 — core, `Flip`, `SplitText`

`SplitText` is a paid Club GSAP plugin historically, but it ships free in the public `gsap` package from 3.13
on. `package.json` pins `gsap` at `^3.13.0`, which resolves to 3.15.1 here.

## Files

```
index.html    the preloader shell, the nav, the hero section, the module script
styles.css    the tile wall, the marker, the nav, the hero, one mobile breakpoint
script.js     the tile grid, the marker stops, the Flip hops, the timeline
public/       hero-bg.jpg and logo.png placeholders
screenshots/  renders of this build
```

## What is copied from the video and what is reconstructed

All three source files were read off the editor frames in full, in their final state.

| Part | State | Notes |
| --- | --- | --- |
| `index.html` (44 lines) | copied | read from the editor frames at 1:00–1:36, `<!doctype html>` through `</html>` |
| `styles.css` (151 lines) | copied | read from frames at 1:24–2:36, the `@import` of the three Google fonts through the closing brace of the `@media (max-width: 1000px)` block, which is the end of the file |
| `script.js` (161 lines) | copied | read from frames at 3:24–7:48. The file stands at 141 lines until about 7:36, when the author appends the three reveal tweens for the title, subtitle and nav; the version here is the final one |
| `public/hero-bg.jpg` | generated | placeholder. The original is a photograph of an event lighting rig with a green screen, Codegrid's asset |
| `public/logo.png` | generated | placeholder mark, standing in for the author's logo, which is only ever seen as a tiny glyph inside the marker tile |
| `package.json` | generated | Vite + `gsap` |

Two notes on the transcription:

- **The video opens on a demo of the finished site, not on the code.** The first ~50 s are a screen recording
  of the animation running at full size (the demo uses the word VOLT where the code uses "Frme"), then the
  editor opens and the build starts. Everything above was read from the editor, not from the demo.
- **The editor moves between the three tabs.** `styles.css` and `script.js` get the screen for most of the
  video; `index.html` is only open near the start, before the CSS is written. Line numbers in the captured
  frames were used to stitch the files together, and the last frame showing each file was taken as the
  settled version.

## How it works

**The wall.** `script.js` sizes the grid from the viewport, not from the CSS. On desktop it divides
`innerWidth` and `innerHeight` by 85 px, on mobile by 50 px, floors both, then snaps each to an odd number with
`snapToOdd`, so there is always an exact centre column and centre row. Tile size is the smaller of the two
resulting divisions, so the tiles stay square. The grid is built two columns wider and two rows taller than the
viewport (`totalColumns = columnCount + 2`, same for rows) and centred with a translate, so the wall bleeds past
every edge and the collapse never shows a seam. At 1280×800 that is 15×9 cells, 17×11 tiles, 187 divs; on a
390×800 phone it is 7×15 cells.

**The marker.** The marker starts as the `25` in the HTML, is sized to one tile, and is positioned by measuring
its target tile's rect against the preloader's rect. Four tiles on the middle row are painted white to act as
stops: `centerColumn - 5`, `+3`, `+5`, and the centre itself on desktop (`-2`, `+1`, `+2`, centre on mobile).
`moveMarkerTo` is a `Flip` on the marker element: capture the state, write the new offset, swap the marker's
child for the new label (`<p>50</p>`, `<p>75</p>`, then the `<img>` logo), and let `Flip.from` tween the
difference over 1 s. The stops turn back to green as the marker leaves them.

**The teardown.** A single `gsap.timeline` with a 1 s delay runs the whole sequence: the non-stop tiles fade in
over 2.5 s with a random stagger; the marker hops to 50 at 0.25 s, to 75 at 1.5 s, and to the logo at 2.75 s
while the three earlier stops fade back to green; at 2.75 s `preloaderBg` is removed from the DOM, taking the
grey field away and leaving the green wall on the page's own background. Half a second later every tile except
the centre one collapses with `scaleY: 0` from `transformOrigin: top`, 0.75 s each on a 0.0035 s random
stagger, and the centre tile and the marker collapse together on `"<"` (same start time) once the wall is gone.
The tiles fall from the top edge downward, which is what makes it read as the wall dropping away rather than
shrinking.

**The reveal.** `SplitText.create` is called three times before the timeline: `.hero-title h1` split into
chars, `.hero-subtitle h3` into lines, `nav a` into words, each with `mask` set to its own type and a matching
class. Every split piece is set to `y: 100%` up front, so the page under the wall is blank when the wall goes.
After the collapse the timeline brings the title chars to `y: 0%` (1 s, random 0.05 s stagger), then the
subtitle lines at `"<0.5"`, then the nav words at `"<0.25"`, each `power3.out`. The masks are what make the
text look like it slides up out of the page rather than fading in.

**Layout.** The preloader is `position: fixed` at `100svh` with `overflow: hidden` and `z-index: 2`, so it owns
the screen until it collapses; the nav and hero sit at `z-index: 1` underneath. The hero is a `100svh` flex row
pinned to `flex-end`, with `.hero-bg` absolutely filling it behind the `h1` and `h3`. The single breakpoint at
1000 px matches the `isDesktop` test in the script: below it the nav links stack into a right-aligned column and
the hero becomes a column with the title above the subtitle.

## Screenshots

| File | What it shows |
| --- | --- |
| `01-desktop-preloader-progress.png` | 1280×800, ~1 s in: tiles fading in at random, marker on the first stop showing 25 |
| `02-desktop-preloader-marker-75.png` | mid-sequence: the wall is full green, the marker sits on the third stop at 75 |
| `03-desktop-preloader-logo.png` | the marker's last hop: logo tile at the centre, the wall already collapsed away around it |
| `04-desktop-tiles-collapsing.png` | the final beat: only the centre tile and the marker left |
| `05-desktop-revealed.png` | the landing page after the reveal: FRME in Barlow Condensed, subtitle, nav across the top |
| `06-mobile-preloader.png` | 390×800, marker on the 50 stop. Smaller tiles (50 px cap) so the wall reads denser |
| `07-mobile-revealed.png` | 390×800 revealed: nav links stacked right, title and subtitle in a column |

Captured from the built `dist/` in headless Chrome, no console errors.

## Run

```
npm install
npm run dev      # or: npm run build && npm run preview
```

## Attribution

Tutorial, design and original code: **Codegrid** —
<https://www.youtube.com/watch?v=jVhVWb4eVeo>. This is a study rebuild of their work, not my own design.

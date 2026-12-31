# Block Reveal Page Transition (Obsidian Assembly)

<!-- demo:start -->

![Obsidian Assembly Block Reveal demo](../../assets/gifs/codegrid-obsidianassembly-page-transition.gif)

**Assets added:** `public/img1.jpg` to `img3.jpg` were missing, so images from `assets/samples` are used as the hero backgrounds.

<!-- demo:end -->

A Next.js page transition: clicking a nav link covers the screen with four full-width cream blocks
that scale in from the left one after another, a masked heading rises word by word over them, and the
next page loads behind; on the way out the words drop away and the blocks collapse to the right,
revealing the new page.

Original tutorial: **Codegrid**, "The $10,000 Next JS Page Transition That Took Me One Coffee and
Four Divs"
https://www.youtube.com/watch?v=0TA4LTy4Ib0
Video length: 13:30 (810.021 s).

This code was rebuilt from watching that video. It is Codegrid's project, not mine. All credit for
the design and the technique goes to Codegrid.

## Files

```
src/app/layout.js            root layout, fonts, Navbar + TransitionProvider
src/app/page.js              "Genesis" hero page
src/app/threshold/page.js    "Threshold" hero page
src/app/sanctum/page.js      "Sanctum" hero page
src/app/globals.css          137 lines: navbar, heroes, transition grid, transition text
src/components/Navbar.jsx    fixed navbar with the three links
src/components/TransitionProvider.jsx  the transition itself (GSAP + SplitText)
package.json, jsconfig.json, next.config.mjs
```

## Run it

```
npm install
npm run dev
```

then open http://localhost:3000 and click between Genesis, Threshold and Sanctum.

The transition needs `gsap` (with the SplitText and CustomEase plugins, both now free in GSAP 3.13)
and `next-transition-router`, which wires a GSAP timeline into the App Router's navigation.

## How the transition works

`TransitionProvider` renders a fixed grid of `ROWS = 4` blocks plus a fixed `.transition-text`
heading whose words are split by SplitText (masked, each word wrapped so it can slide out of a
window). It hands two timelines to `TransitionRouter`:

- `animateIn` (on `leave`): blocks get `transformOrigin: left center`, `scaleX: 0`, then scale to 1
  with `ease: "hop"` and `stagger: 0.075`; the heading words rise from `y: "100%"` to `0%` with
  `power4.out`, overlapping the block stagger by `"-=0.6"`.
- `animateOut` (on `enter`): `transformOrigin` flips to `right center`, the words drop back to
  `y: "100%"`, and the blocks collapse to `scaleX: 0`, again on the `hop` ease, overlapping by
  `"-=1"`.

`hop` is a `CustomEase` created from the cubic bezier `"0.9, 0, 0.1, 1"` - a fast start with a long
settle, which is what makes the blocks feel like they snap and then ease into place.

## What is transcribed and what is not

- `globals.css` (137 lines), `Navbar.jsx` (26 lines), `threshold/page.js` and `sanctum/page.js`
  (9 lines each) and `TransitionProvider.jsx` (1-93 plus the JSX return) are transcribed from the
  editor frames in the video. The author edits live, so the final state of each file was taken from
  the last frame in which it appears, not an early one.
- `src/app/page.js` (the Genesis page) is the one file the recording never shows on screen. It is
  written to match its two siblings exactly, with `<h1>Genesis</h1>`.
- `layout.js` is transcribed from the editor, but the `<TransitionProvider>` wrapper around
  `Navbar` and `children` is the one structural addition: the provider has to mount above the routed
  pages for the transition to run, and that exact edit is not shown in a frame.
- The three hero backgrounds are CSS gradients standing in for Codegrid's `/img1.jpg`, `/img2.jpg`
  and `/img3.jpg` photos (the video only shows them in Finder, never their contents).

## How it was checked

`next build` could not be run in this environment: `npm install` stalls part-way through unpacking
Next.js, so `node_modules/next` is incomplete and the dev server never starts. What was verified
instead, in headless Chrome at 1440x900: the transcribed `globals.css` plus the two timelines above,
rebuilt as a plain-JS harness with the real GSAP and CustomEase builds from the installed package.
Screenshots in `shots/`:

- `01-hero-genesis.png` - hero page, navbar in place
- `02-in-35.png` - transition in, 35%: four blocks staggered in from the left, masked heading rising
- `03-in-100.png` - transition in, complete: full cream cover
- `04-out-45.png` - transition out, 45%: blocks collapsing to the right, staggered
- `05-out-100.png` - transition out, complete: page revealed

Console was clean apart from a favicon 404. The React/App Router wiring itself is transcribed but not
run end to end here.

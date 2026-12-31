# Clip-Mask Page Transition | Aethos (Codegrid rebuild)

<!-- demo:start -->

![Clip-Mask Page Transition demo](../../assets/gifs/codegrid-next-clip-mask-page-transition.gif)

**Fix applied:** `src/app/template.jsx` imports `unstable_ViewTransition`, the name Next.js 15.5.4 exports. With the original import every route returned a 500.

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"I Fired GSAP and Let the View Transition API Do My Page Transitions in Next JS"**
by Codegrid: https://www.youtube.com/watch?v=kNE0Lzoj3PA

Video length: **11:00 (660 s)** as measured in the player. This code is Codegrid's, transcribed from the video for study. It is not my own work, and it is not affiliated with or endorsed by Codegrid.

## What it is

A three-route Next.js App Router site ("Aethos") where moving between routes is animated with the browser's View Transition API through React's `ViewTransition` component, enabled by `experimental.viewTransition` in `next.config.mjs`. Each route is a full-viewport photo hero with one huge uppercase word. The navbar is pinned in place across the transition (`viewTransitionName: "navbar"`), the outgoing page scales up and fades out, and the incoming page wipes in through a clip-path polygon that opens from a thin horizontal slit into the full frame.

## Stack

- Next.js (App Router, `src/` directory) + React 19
- React `ViewTransition` (`enter` / `exit` class names supplied by `app/template.jsx`)
- `next/font/google`: WDXL Lubrifont SC (headlines) and Instrument Sans (nav)
- Plain CSS in `src/app/globals.css`

## Files

```
next.config.mjs                    experimental.viewTransition: true
jsconfig.json                      "@/*" -> "./src/*"
package.json
src/app/layout.js                  root layout, fonts, metadata, Navbar
src/app/template.jsx               ViewTransition wrapper for every route
src/app/page.js                    "/"        Genesis
src/app/gateway/page.js            "/gateway" Gateway
src/app/colony/page.js             "/colony"  Colony
src/app/globals.css                all styling, view-transition rules, keyframes
src/components/Navbar.jsx          fixed navbar, shared element
public/img1.jpg img2.jpg img3.jpg  hero backgrounds (see note)
shots/                             screenshots of the rendered result
```

## Run it

```
npm install
npm run dev
```

`ViewTransition` needs a browser with the View Transitions API (current Chrome or Edge). In Safari or Firefox the pages still work; the animation is skipped.

## How this was verified, and what is transcribed vs reconstructed

The video was played in a browser and the editor frames were captured at 6-second steps across the whole 11:00 runtime; the source files were read off those frames.

Transcribed from the screen, value for value:

- `src/app/layout.js` (34 lines) - fonts, metadata, root layout
- `src/components/Navbar.jsx` (26 lines + trailing blank) - including the `style={{ viewTransitionName: "navbar" }}` added later in the video
- `src/app/page.js` (Genesis)
- `src/app/colony/page.js` (Colony)
- `src/app/template.jsx`
- `next.config.mjs`
- `src/app/globals.css` (148 numbered lines) - including the commented-out first version of the two keyframes, which the author leaves in the file

Not shown on screen, so reconstructed here (each is marked in the file):

- `src/app/gateway/page.js` - the author's Gateway page never appears in an editor tab. It is written to match the Colony page exactly (same structure, `hero gateway`, heading "Gateway"), which is what the route needs.
- `package.json` - never opened. Standard Next.js App Router package with React 19 and the usual scripts.
- `jsconfig.json` - never opened. The layout imports `@/components/Navbar`, which needs the `@/*` -> `src/*` path alias.
- `public/img1.jpg`, `img2.jpg`, `img3.jpg` - the channel's photos are not obtainable from the video, so these are generated gradient stand-ins in the same mood (dark, muted). Drop in your own photos at the same paths.

`globals.css` may be off by a blank line or two against the editor's numbering; every rule and value is as shown.

## Screenshots

`shots/01-genesis-route.png`, `shots/02-colony-route.png`, `shots/03-genesis-mobile-760.png` are renders of the CSS and markup from this folder with the stand-in images, taken with headless Chrome at 1440x900 and 760x900. The layout, type scale and mobile navbar stacking match the tutorial. The transition itself is not captured in a still.

## Note on fonts

The two Google fonts are loaded by `next/font` at build time, so the project needs network access on first `npm run dev` / `npm run build`. The screenshots were taken with local fallback fonts, so the headline in them is not WDXL Lubrifont SC.

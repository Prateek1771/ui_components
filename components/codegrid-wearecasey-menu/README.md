# WeAreCasey Menu

<!-- demo:start -->

![WeAreCasey Menu demo](../../assets/gifs/codegrid-wearecasey-menu.gif)

<!-- demo:end -->

A full-screen menu for a photography portfolio ("Obscura"). The page opens on a blurred portrait with a small `MENU` toggle in the corner. Clicking it fades in a dark wash and the six menu entries type themselves open one after another: the index number and first letter slide up from a mask, a thin divider rotates down into a slash, and the rest of each word unfolds letter by letter. Clicking `CLOSE` reverses the whole timeline.

Rebuilt from the Codegrid tutorial **"WeAreCasey Menu"** (8:30). All code below was transcribed from the video, not invented.

## Files

| File | Lines | Source |
| --- | --- | --- |
| `index.html` | 54 | copied verbatim from the video |
| `styles.css` | 133 | copied verbatim from the video |
| `script.js` | 91 | copied verbatim from the video, through the closing `);` of the timeline |
| `public/hero-bg.jpg` | - | **not** in the video: generated stand-in |

No code was reconstructed. The tutorial's hero is a photographic portrait that it never opens as a file, so the image here is a generated blurred stand-in (a soft blue-violet figure silhouette on a matching gradient) that sits behind the menu the same way. Drop your own portrait into `public/` as `hero-bg.jpg` and the page works unchanged.

## How it works

- Each `.menu-item` is an `<a>` holding an `.item-index` (`01`), an `.item-label` (`Work`) and an `.item-divider`. The divider is a 1px bar with `transform-origin` at its top; at rest it is `scaleY(0)` and rotated 20 degrees, so the reveal reads as a slash snapping into place.
- At load, `script.js` splits every label with GSAP's `SplitText` (`type: "chars", mask: "chars"`) and takes the first character aside. The remaining characters' mask elements are moved into a new `.item-body` span inserted right after the label, and that span is set to `width: 0`, `overflow: hidden`. So each word is two pieces: a first letter that rises from a mask, and a collapsed box of the rest that expands to its own `scrollWidth`.
- The index number gets the same treatment with `type: "words"`, and everything is parked: `yPercent: 100` on the index and first letter, `xPercent: 125` on the trailing characters, `width: 0` on the box.
- One paused timeline holds the whole reveal. `menu-bg` fades to full opacity over 0.75s at time 0. Then each item starts at `0.5 + i * 0.15` (a 150ms cascade) and runs four tweens: index and first letter up over 0.75s, the divider to `scaleY(1)` over 1s, the box to `scrollWidth` over 1s `power4.inOut`, and the trailing characters to `xPercent: 0` with a 0.05s stagger.
- The toggle click flips `isMenuOpen`, adds `.is-menu-open` (which the CSS uses to raise the menu above the hero and set its pointer events), plays or reverses the timeline, and re-splits the toggle's own text between `MENU` and `CLOSE` with a random-order opacity flicker (`flickerTextTo`).

Two details worth knowing before you "fix" them, both faithful to the video:

- The box width is measured **once**, when the timeline is built (`width: trailingCharBox.scrollWidth`). If the DM Serif Display / DM Sans webfont finishes loading after that line runs, the width was measured against the fallback font and the longest entries settle a touch short: on a 1440px desktop `Retrospective` and `Selected` keep their last letter partly behind the divider. At phone widths the words fit and read complete. The video's own demo shows the same clipped tail while the widths are still animating.
- The menu is a fixed overlay with no scroll lock and no route change: the six links point at `/work`, `/portfolio`, `/retrospective`, `/lens`, `/selected`, `/enquire`, which do not exist in this project.

## Screenshots

| Screenshot | State |
| --- | --- |
| `screenshots/01-desktop-hero-at-rest.png` | desktop, menu closed, `MENU` in the corner |
| `screenshots/02-desktop-menu-mid-reveal.png` | ~0.6s after the click, first entries rising and unfolding |
| `screenshots/03-desktop-menu-open.png` | timeline finished: all six entries open, dividers as slashes, toggle reads `CLOSE` |
| `screenshots/04-desktop-menu-closed-again.png` | after a second click, timeline reversed back to the hero |
| `screenshots/05-mobile-menu-open.png` | 390px wide, menu open, words complete at the smaller type size |

## Run

```bash
npm install
npm run dev      # vite dev server
npm run build    # static build in dist/
```

## Attribution

Tutorial and design by **Codegrid**: [WeAreCasey Menu](https://www.youtube.com/watch?v=XKS1Zd6Q2hk). This is a study reproduction of their teaching, not original work.

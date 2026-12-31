# Underlume — Animated Landing Page Reveal

<!-- demo:start -->

![Underlume Reveal demo](../../assets/gifs/codegrid-livespot360-landing-page-reveal.gif)

<!-- demo:end -->

A preloader counts to 100 while three things run at once: a rotating word, a flipping image strip, and the image frame itself sliding out of the second headline row. Then the preloader wipes upward with a `clip-path` and the headline arrives word by word from opposite edges. When the words land, the small image frame is promoted to `position: fixed` at its own current geometry and expanded to the full viewport behind the text.

Rebuilt from the Codegrid tutorial **"This Animated Landing Page Reveal Has Better Timing Than I Do (GSAP)"** (15:55). The code was transcribed from the video, frame by frame, wherever it was on screen.

## Files

| File | Lines | Source |
| --- | --- | --- |
| `index.html` | 72 | copied verbatim from the video |
| `styles.css` | 170 | copied verbatim from the video |
| `script.js` | 186 | copied verbatim from the video |
| `assets/img1.jpg` … `img10.jpg` | - | **not** in the video: generated stand-ins (550x300) |
| `screenshots/` | - | captured from this build, not from the video |

### What is copied and what is reconstructed

Everything in all three source files is copied, read off the editor. There is no reconstructed code in this project.

The transcription was done in two passes. The first pass sampled every 8 seconds and left seven short stretches unread, all of them where the editor scrolled past a region faster than the sampler caught it: `styles.css` lines 48-54, 100-105, 131-134 and 150-154, and `script.js` lines 24-84. A second pass re-sampled 260 s to 808 s at 4-second steps and closed all of them, so the line counts above are exact and no line in any file is a guess.

Two small corrections that pass turned up, worth recording because they are the kind of thing a plausible reconstruction gets wrong:

- `.hero-footer` has no `width` rule, only `position: absolute`, `left: 2.5rem`, `bottom: 2.5rem`.
- `.preloader-header`, `.preloader-counter` and `.preloader-footer-copy` share **one** `will-change: opacity` rule with a three-selector list; there is no separate `.preloader-footer-copy` block.

The ten hero images and the display font are Codegrid's own assets and are not in the video. `assets/img1.jpg` … `img10.jpg` are generated gradient stand-ins at the tutorial's own frame size (275x150 CSS px, so 550x300 at 2x); the original set is a sequence of blue-toned photographs. `styles.css` line 1 imports "PP Neue Montreal" from `fonts.cdnfonts.com`. With that request blocked or offline the page falls back to the system sans, which is what the screenshots show; the layout is driven by `clamp()` and `rem`, so the fallback changes letterforms but not composition.

## How it works

- `CustomEase.create("hop", "0.8, 0, 0.1, 1")` defines the house easing used by both the preloader wipe and the image expansion. It starts fast and lands hard, which is what gives the whole reveal its snap.
- One `gsap.timeline({ delay: 0.5 })` owns the sequence. Four tweens start at position `0` and run for the same 3 seconds: the counter object to `progress: 100`, `heroImageFrame.x` to `0`, `wordCycle.progress` to `ROTATING_WORDS.length - 1`, and `imageCycle.progress` to `heroImages.length * 3 - 1`. Because they share a duration and an `ease: "none"`, the counter, the rotating word and the ten-image flip stay locked to each other for the whole count.
- The counter, word and image are not DOM animations. Each is a plain object tweened with `onUpdate` calling a small render function, so the visible state is derived from one number: `renderCounter` pads `Math.round(counter.progress)` to three digits, `renderWord` swaps `innerText` when the rounded index changes, `renderImage` flips `opacity` on the image whose index matches `Math.round(imageCycle.progress) % heroImages.length`. The `if (index === activeX) return;` guards keep the DOM writes to one per actual change rather than one per frame.
- The headline is split with `SplitText.create(heading, { type: "words", mask: "words", wordsClass: "word" })`. `mask: "words"` wraps each word in an overflow-hidden parent, so translating the word out of view hides it cleanly. Row 0 and row 2 are set to `x: "-100%"`, row 1 to `x: "100%"`, which is why the three lines arrive from alternating sides.
- `leftEdgeOffset` is computed before the timeline runs: `2.5 * rootFontSize - heroImageFrame.getBoundingClientRect().left`. The frame starts life inside the second row, so it is pushed left by exactly the amount that puts its left edge at the page's `2.5rem` gutter. The 3-second `x: 0` tween then slides it from the gutter back into place inside the row while the counter counts, so the image travels during the preloader and settles into the layout just as the preloader wipes away.
- The wipe is `clipPath: "polygon(0% 0%, 100% 0, 100% 0%, 0% 0%)"` on the preloader, which collapses it upward. `onComplete` calls `preloader.remove()`, so nothing is left stacked over the page afterwards.
- `expandImageToFullscreen` runs on the completion of the word reveal. It first freezes every `.hero-header-row` with `flex: "none"` and an explicit pixel `height` taken from `getBoundingClientRect()`, so the rows do not reflow when the frame leaves the flow. It then reads the frame's rect and sets it to `position: fixed` at that exact `top`, `left`, `width`, `height` with `x: 0, y: 0, zIndex: -1`, and tweens to `top: 0, left: 0, width: innerWidth, height: innerHeight` over 1.25 s. The frame's left edge is already at the gutter from the earlier offset, so the expansion reads as the image growing out of the headline rather than jumping.
- `zIndex: -1` puts the image behind the text, and every piece of type carries `mix-blend-mode: difference` with `color: #fff`. Over white that renders black; over the blue image it inverts to warm orange. That single line is why the headline changes colour the moment the image passes behind it, and why `nav` and `.hero-footer` stay legible over both states.
- `nav` is set to `y: -300` up front and tweened back to `0` on the same beat as the footer fade, so the chrome arrives last.
- `styles.css` has one breakpoint at 1000 px: the frame shrinks to 100x50 and `.hero-footer` moves up to `bottom: 25svh`. Below that the type still uses `clamp(2.5rem, 10vw, 15rem)`, so at phone widths the three lines run together at the bottom of the screen; that is the tutorial's own CSS, reproduced rather than fixed.

## Screenshots

All 1280x800 except the two mobile shots, captured from this build with headless Chrome.

| Screenshot | State |
| --- | --- |
| `screenshots/01-preloader-000.png` | preloader at rest, counter `000`, "STUDIOS" |
| `screenshots/02-preloader-counting.png` | mid-count, counter in the 040s, rotating word switched to "ARCHIVE", frame sliding in from the left gutter |
| `screenshots/03-preloader-fading.png` | counter at 100, "VISION", the preloader copy fading out before the wipe |
| `screenshots/04-hero-words-arriving.png` | preloader gone, the three headline words sliding in from opposite edges |
| `screenshots/05-hero-settled.png` | words landed, frame back in the second row, nav and footer still hidden |
| `screenshots/06-image-fullscreen.png` | final state: frame expanded to the viewport at `z-index: -1`, headline inverted to orange by `mix-blend-mode: difference` |
| `screenshots/07-mobile-preloader.png` | 420x900, preloader |
| `screenshots/08-mobile-final.png` | 420x900, final state |

## Run

No build step and no dependencies to install. Any static server works:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

GSAP, CustomEase and SplitText load from the jsDelivr CDN in `index.html`, so the page needs a network connection on first load. Opening `index.html` directly from the filesystem will not work: the scripts are an ES module and the stylesheet uses root-absolute paths.

## Attribution

Tutorial and design by **Codegrid**: [This Animated Landing Page Reveal Has Better Timing Than I Do (GSAP)](https://www.youtube.com/watch?v=PmlXAhlv9Vk) (15:55). This is a study reproduction of their teaching, not original work.

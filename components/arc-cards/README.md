# Cards on an arc, one snapping to fullscreen

<!-- demo:start -->

![Arc Cards demo](../../assets/gifs/arc-cards.gif)

<!-- demo:end -->

A scroll-driven section where five type-specimen cards sit on a shared arc. Scrolling walks the arc: the active card rotates upright and the others tilt away, fanning out from a common centre below the viewport. When the last card reaches the front, it leaves the arc and scales to fill the whole viewport.

## Source

- Video: **"This Scroll Animation Orbits Cards on an Arc Until One of Them Snaps and Goes Fullscreen"** by **Codegrid**
- https://www.youtube.com/watch?v=K2HgLyGZ9r4
- Channel: https://www.youtube.com/@Codegrid

## What is copied

Nothing, in the literal sense. **The video is 10:00 long and it does contain a code-along.** It opens on the finished site, then builds the effect in VS Code with a live preview from 1:28 to about 9:53. This project is a reconstruction written from watching the animation, not a transcription of that code. An earlier pass over the video missed the editor and reported that no code appeared anywhere; that was wrong and is corrected here.

## What is reconstructed (i.e. all of it)

- **The arc.** Cards are placed on a circle of radius 720px with 22 degrees between neighbours. Scroll progress picks a fractional "active" index; each card's angle is its distance from that index times the spacing, so its position is `sin(a)*R, R - cos(a)*R` and its rotation is the tangent angle. This produces the fan where the front card is upright and the rest lean away. The exact radius and spacing are my values - the video only shows the result.
- **The pin.** The section is pinned for three viewport heights with ScrollTrigger (`scrub: 0.6`) while the arc is walked.
- **The snap.** A second ScrollTrigger runs from the outro's top hitting the viewport bottom to it hitting the top. On enter, the last card is moved to `document.body` (a pinned ancestor creates a containing block, so `position: fixed` inside it does not reach the viewport), then width, height and offset are interpolated by hand from card size to `100vw x 100svh`. The video's version is a smooth push through the card; the interpolation here approximates it.
- **Content.** The specimen letters (Aa, Bb, Cc, Dd, Ee) and the caption lines are **placeholders I wrote**, drawing on the type-specimen language visible in the video ("Renaissance polyphony of styles and characters", "Michelangelo is a well-balanced, elegant font in four styles"). The video's cards carry photographs - a handwritten Italian manuscript page is visible in one close-up. No images from the video are used; the cards are CSS gradients instead.
- **Type.** Archivo and Instrument Serif from Google Fonts stand in for the video's serif display face.

## What was added to make it run

- Vite 7 scaffold, `gsap` + `ScrollTrigger` as dependencies.
- A dot cursor following the pointer (the video shows one).
- Intro and outro sections so the pin and the snap have somewhere to travel to.

## Build and verify

```
npm install
npm run build     # vite build, passes clean
npm run preview
```

Verified in headless Chrome at 1440x900 with a scroll-position harness:

- `verify-video8-a-orbit1.png` - early in the arc: two cards fanned left of the active card, which is upright.
- `verify-video8-b-orbit2.png` - later: the fan has walked one card along, active card upright, neighbours tilting.
- `verify-video8-snap.png` - mid-snap: the last card detached from the arc and growing in the middle of the viewport while the arc sits above.
- `verify-video8-full.png` - the card filling the viewport, index and specimen scaled to the screen.

All four are screenshots of the running page, not mockups. The arc and the fullscreen state were both seen running.

## Attribution

The animation, layout and design are the work of **Codegrid** (https://www.youtube.com/@Codegrid). Codegrid sells its source separately, so this attribution is not optional and must not be stripped or softened. This project is an independent reconstruction of the visible result, written by watching the video; it is not Codegrid's code and is not presented as anyone's original work.

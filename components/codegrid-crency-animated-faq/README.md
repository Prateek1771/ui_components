# Scroll-Powered FAQ Animation (Codegrid) - chat bubbles that open as you scroll

<!-- demo:start -->

![Crency Animated FAQ demo](../../assets/gifs/codegrid-crency-animated-faq.gif)

<!-- demo:end -->

Rebuilt from the Codegrid tutorial **"Making an FAQ So Good People Will Scroll to the Bottom Just to Watch It Happen with GSAP"**
https://www.youtube.com/watch?v=zs0OH5Nz_jY (8:55)

All original design and code are Codegrid's. This is a study rebuild, not my own work, and it is not
presented as such anywhere.

## What was transcribed off the video, and what was reconstructed

The video opens with about fifty seconds of the finished page running (the "INTRO" title, then the FAQ
opening bubble by bubble as the author scrolls), then the rest of the runtime is VS Code with
`index.html`, `styles.css` and `script.js` open. All three files were typed on camera and were legible,
so all three are transcribed in full.

| File | State |
| --- | --- |
| `index.html` | **Transcribed.** The whole file, lines 1-116: doctype, head with the `/styles.css` link and `<title>Scroll-Powered FAQ Animation \| Codegrid</title>`, `section.intro`, `section.faq` holding the heading and three `.faq-item` blocks (each a question row and an answer row, both with a three-dot typing indicator and a `.faq-content`), `section.outro`, and the module script tag. |
| `styles.css` | **Transcribed.** The whole file, lines 1-189: the Google Fonts `@import` for Barlow Condensed and Host Grotesk, the `:root` palette (`--base-100: #e6b552`, `--base-200: #d2e2eb`, `--base-300: #282828`), the reset, the type rules, `section`, `.intro`/`.outro`, `.faq`, `.faq-container`, `.faq-item`, the question and answer bubbles, the two row slots, `.faq-message`, `.faq-content`, the typing indicator and its `typing-pulse` keyframes, and the `max-width: 768px` block. |
| `script.js` | **Transcribed.** The whole file, lines 1-110: the gsap/ScrollTrigger/Lenis imports, the Lenis + ticker wiring, the `.faq-message` loop that measures each bubble, pins its width and its row's min-height, collapses it to a 64px circle with `gsap.set`, builds the `enterTimeline` and the multi-step `expandTimeline`, and hangs two `ScrollTrigger.create` calls off it (one at `top 85%` for the circle, one at `top 75%` for the expand). |
| `package.json`, `.gitignore` | **Reconstructed.** The project was already scaffolded before the recording starts; the video only ever shows the Vite dev server at `localhost:5173`. The scaffold here is Vite 5 plus `gsap` and `lenis`, the two packages the script imports. |

Two reading notes. `h1` in the stylesheet carries `letter-spacing: -1%`; a percentage is not a valid
`letter-spacing` value, so browsers ignore that line. It is kept exactly as typed on screen rather than
"fixed", because this is a transcription. The three paragraphs of each answer are `opacity: 0` in CSS and
are faded in by the GSAP timeline, which is why the bubbles look empty until they open.

## How it works

Each `.faq-message` is one chat bubble. On load the script measures the bubble at its natural size, then
freezes that width on the element and its height on the parent row, so nothing reflows later. It then
shrinks the bubble to a 64px circle with a three-dot typing indicator in the middle.

Two scroll triggers do the rest. At `top 85%` the circle scales in, and when it scrolls back out it either
reverses or, if it was already open, waits for the collapse to finish first. At `top 75%` the expand
timeline runs: the dots fade out, the bubble grows to its measured width and radius, then to its measured
height, and the answer paragraphs fade in with a small stagger. Scrolling back up reverses both. Lenis
drives smooth scrolling and feeds ScrollTrigger through `gsap.ticker`.

## Run it

```bash
npm install
npm run dev
```

## Screenshots

Captured at 1280x800 from the built page (`npm run build`, then serving `dist`):

| File | What it shows |
| --- | --- |
| `screenshots/01-intro.png` | The full-screen INTRO section |
| `screenshots/02-faq-top.png` | The FAQ heading with the first question and answer open |
| `screenshots/03-expanding.png` | Further down: the second answer open and the third question still collapsed |
| `screenshots/04-answers.png` | All three items expanded |
| `screenshots/05-deep.png`, `screenshots/06-outro.png` | The bottom of the page |
| `screenshots/07-narrow.png` | 760px wide, showing the media query and a collapsed bubble with its typing dots |

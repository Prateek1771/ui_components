"""Write README.md and each component's README. Safe to re-run."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = {
"Scroll animations": """
arc-cards|Arc Cards|Cards fan along an arc as you scroll until the last one snaps to fullscreen.
animated-header-char-wipe|Header Character Wipe|Headline characters fade and skew in, then wipe away as you scroll.
blinds|Venetian Blinds Reveal|Images are cut into vertical strips that open like blinds as they enter the page.
crency-animated-faq|Crency Animated FAQ|FAQ chat bubbles that pop open as you scroll.
gooey-text-reveal|Gooey Text Reveal|Text melts into place line by line through an SVG goo filter.
leoparpeix-scroll-animation|LeoParpeix Bee|A bee flies a path down the page as you scroll.
lxcreative-sticky-cards|LXCreative Sticky Cards|A pinned 3D card stack whose cards peel away upward.
pensatori-irrazionali-scroll-animation|Pensatori Irrazionali Heading|A heading bursts into echoing outlines, then resolves into a button.
scroll-animation|Image Curl|An image curls itself off the screen like a turning page.
starfield-animation|Starfield|A warp-speed canvas starfield with headlines fading word by word.
veravandeseyp-scroll-animation|Veravandeseyp Type Wipe|Full-width words squash and wipe into one another.
voltites-scroll-animation|Voltites Spotlight Gallery|The hero image shrinks into a full gallery grid.
voyeurnverite-scroll-animation|VoyeurVerite Hero|The hero closes to a slit, rotates away and reveals the outro.
werowallet-scroll-animation|WeroWallet Stroke Drawing|Thick SVG strokes draw themselves across a pinned section.
card-deal|Card Deal|Cards curl up from below like paper, fill with light and flatten into a grid. React, TypeScript and Tailwind.
deal-cards|Deal Cards|Service cards are dealt from alternating sides into a stack.
discovermarket-sticky-cards|Discovermarket Sticky Cards|Sticky cards scale down as the next one slides over.
flip|Perspective Flip|A card turns in 3D and opens into a fullscreen image.
origami-unfold|Origami Unfold|Headline letters unfold along a crease, one at a time.
contact|Contact|A machine tracks the two hands in the Creation of Adam and closes the gap as you scroll, until they spark.
pebble|Pebble|A dot grows into coloured rings that open the next section.
prismatic|Prismatic Lens|Images bend and split into colour as they scroll through a WebGL lens.
sticky-cards-flip|Sticky Cards Flip|Cards slide in, flip over in place and leave as you scroll.
wavy-image-scroll|Wavy Image Scroll|A column of images sways into a wave as it scrolls by.
timeline|SVG Timeline|A line snakes down the page and springs each service open as it arrives.
""",
"Sliders and galleries": """
3d-orbit-slider|3D Orbit Slider|Photo panels orbit a centre card that previews the front one.
circular-image-gallery|Circular Image Gallery|A tilted ring of images that spins with the wheel and reacts to hover.
danielson-slider|Danielson Fanned Slider|An infinite deck of cards fanned like spilled Polaroids.
detroit-paris-infinite-slider|DetroitParis Staircase Slider|An infinite strip whose slides grow like a staircase.
glitchandgrit-infinite-slider|GlitchAndGrit Split Slider|An infinite slider split in half, each side moving the opposite way.
opera|Opera|Choose a box or seat in a 3D opera house, glide down into it, take your ticket and raise the curtain.
sleepless|Sleepless|A cut block of a city you turn like a clock; one full turn is a day, and a click dives into the street.
gallery|3D Orb Gallery|A draggable globe of images that always face you.
infinite-3d-tunnel|Infinite 3D Tunnel|Scroll through an endless tunnel of images flying past.
infinite-slider|Infinite 3D Slider|Cards fly past the camera while the next arrives from depth.
oryzo|Oryzo Lens Slider|A fixed centre frame swaps images as thumbnails track alongside.
""",
"Hover and cursor effects": """
aardvarkbookclub-hover-effect|AardvarkBookClub Hover List|Words switch to handwriting while photo cards float in behind.
grid-deformation-effect|Grid Deformation|Fast cursor movement smears a hero video through a pixel grid.
interactive-ascii-footer-hover|Interactive ASCII Footer|An ASCII wordmark that dodges the cursor and scatters on click.
magnetic-marquee|Magnetic Marquee|An endless poster strip that follows the cursor through the text.
otsuka-3d-cards|Otsuka 3D Cards|Product cards are real cubes that tumble on hover.
zentry-hover-animation|Zentry Hover|Small dots in the text inflate into tilting image cards.
ascii-logo-interactive-grid|Interactive ASCII Logo|A logo drawn in ASCII cells that scatter and scramble around the cursor.
confetti-burst|Confetti Burst|Hovering the logo throws a burst of confetti.
cursor-driven-material-spotlight|Material Spotlight|The cursor lights up a second, glossy material on a 3D form.
fluid-cursor-trail|Fluid Cursor Trail|A liquid trail follows the cursor and inverts what it covers.
flock|Image Flock|A flock of images gathers around the cursor.
mosaic|Mosaic Hover|A photo breaks into rounded tiles around the cursor.
pocket|Pocket|Three island worlds you touch to burn, bloom or freeze into their other side; click to flip the whole page.
touch-grass|Touch Grass|Reach through a glowing desk window into a meadow; your hand turns to glass and parts the grass.
sticker|Sticker Trail|Moving the cursor flings stickers in its direction.
weight-hover|Font-Weight Hover|Letters near the cursor lose weight and turn serif.
""",
"Menus and footers": """
decathlon-analog-bloom-menu|Analog Bloom Menu|A cassette deck slides up and fires out tapes as menu items.
forgeautomotive-menu|ForgeAutomotive Menu|The page tips away in 3D to reveal a menu with rolling letters.
lukebaffait-animated-footer|LukeBaffait Footer|A footer revealed under the page, with two ASCII hands that light up.
offcanvas-menu|Off-Canvas Menu|The page drops down to uncover the menu above it.
squiggle-curtain-menu|Squiggle Curtain Menu|A wavy curtain drops over the page to reveal a menu with ink-line links. React, TypeScript and Tailwind.
wearecasey-menu|WeAreCasey Menu|Menu words type themselves open from their first letter.
fullscreen-svg-menu|Fullscreen SVG Menu|A menu that unfolds across the screen with an SVG clip path.
oscuro-production-menu|Oscuro Production Menu|An editorial fullscreen menu revealed in layered wipes.
""",
"Landing page reveals": """
ascii-image-reveal|ASCII Image Reveal|A gallery scrambles through ASCII characters on load, then resolves into images.
buckssauce-landing-page-reveal|BucksSauce Reveal|Colour rings and flying food lead into the hero.
gsap-hero-loading-page-review|GoodFella Reveal|A preloader wipes away to a hero drawn in ASCII.
livespot360-landing-page-reveal|Underlume Reveal|A counter and image strip expand into a fullscreen hero.
outfit-landing-page-reveal|Outfit Reveal|A stack of images builds up, then resolves into the headline.
voltites-landing-page-reveal|Voltlites Tile Reveal|A wall of tiles fills up, then collapses to show the hero.
gradient-card-trail|Gradient Card Trail|A bouncing card drags a rainbow of copies behind it.
osply|OSPLY Reveal|A counter opens onto a bulging WebGL strip of images.
preloader-landing-reveal|Preloader Landing Reveal|A terminal-style preloader you click through to reveal the hero.
realevate-landing-page|Realevate Reveal|A counter gives way to a running headline and a framed image.
""",
"Page transitions": """
kaelon-view-transitions|Kaelon View Transitions|Page changes using the browser's View Transition API.
next-clip-mask-page-transition|Clip-Mask Page Transition|The next page opens from a thin slit to the full frame.
obsidianassembly-page-transition|Obsidian Assembly Block Reveal|Cream blocks cover the screen, then peel back on the new page.
"""}
NOTE = {
"card-deal": "To use it in your own shadcn project, copy `src/components/ui/card-deal.tsx` into `components/ui`. It needs React and Tailwind, and no other packages. `src/demo.tsx` shows it in use.",
"squiggle-curtain-menu": "To use it in your own shadcn project, copy `src/components/ui/squiggle-curtain-menu.tsx` into `components/ui`. It needs React 19 and no other packages. `src/demo.tsx` shows it in use.",
"ascii-logo-interactive-grid": "**Fix applied:** the scramble timer redrew the whole canvas once per character, which brought the page to a crawl. It now leaves drawing to the animation loop.",
"opera": "Opens directly in a browser. three.js and the fonts load from a CDN, so it needs a connection. The whole theatre, including the marble figure, is generated in code. Arrow keys move between seats; Escape gets up again.",
"contact": "The fresco is a public-domain scan loaded from Wikimedia, with `fresco.jpg` as the fallback. Without a connection, serve the folder: browsers block reading pixels from local files, so the ID cards would have no effects.",
"sleepless": "Opens directly in a browser. three.js and the fonts load from a CDN, so it needs a connection. Drag, scroll or use the arrow keys to turn it; click a label or district to dive; Escape flies back.",
"touch-grass": "Opens directly in a browser, no server needed. Click the window, then scroll or use the arrow keys to walk on; Escape goes back to the desk. Text is in the `COPY` object, pictures are in the `ART` constant.\n\nThe pictures were recovered from a reference video of someone else's design, so keep them for private use.",
"pocket": "Opens directly in a browser, no server needed. Scroll, arrow keys or the dots change place. Copy, colours and edge styles are at the top of the main script; the art is embedded in the `ART` constant.\n\nThe island pictures were recovered from a reference video of someone else's design, so keep them for private use.",
"next-clip-mask-page-transition": "**Fix applied:** `src/app/template.jsx` imports `unstable_ViewTransition`, the name Next.js 15.5.4 exports. With the original import every route returned a 500.",
"obsidianassembly-page-transition": "**Assets added:** `public/img1.jpg` to `img3.jpg` were missing, so images from `assets/samples` are used as the hero backgrounds.",
"oscuro-production-menu": "**Known issue:** once open, the menu covers its own toggle, so it cannot be closed with a click.",
**dict.fromkeys(("buckssauce-landing-page-reveal", "grid-deformation-effect", "voltites-scroll-animation", "voyeurnverite-scroll-animation"),
 "**Added:** a `package.json`, so it now runs with `npm install && npm run dev`."),
}
OWN = ("pocket", "touch-grass", "sleepless", "contact", "opera", "squiggle-curtain-menu", "card-deal")   # not from the tutorials
CREDIT = "Based on tutorials by [Codegrid](https://www.youtube.com/@codegrid)."
rows = {t: [l.split("|") for l in b.strip().splitlines()] for t, b in G.items()}
names = [r[0] for v in rows.values() for r in v]
assert sorted(names) == sorted(os.listdir(os.path.join(ROOT, "components"))), set(names) ^ set(os.listdir(os.path.join(ROOT, "components")))
missing = [n for n in names if not os.path.exists(os.path.join(ROOT, "assets", "gifs", n + ".gif"))]

out = [f"""# UI Components

{len(names)} animated web components: scroll effects, sliders, hover effects, menus, landing page reveals and page transitions. Each folder in `components/` is a standalone project.

## Run a component

```bash
cd components/<name>
npm install
npm run dev
```

Click any demo to open its code. Entries marked "static" have no `package.json`. Serve the folder instead:

```bash
cd components/<name>
python -m http.server 8000
```

## Contents
"""]
slug = lambda t: t.lower().replace(" ", "-")
out += [f"- [{t}](#{slug(t)}) ({len(v)})" for t, v in rows.items()]
for t, v in rows.items():
    out.append(f"\n## {t}\n")
    cells = []
    for n, title, desc in v:
        d = os.path.join(ROOT, "components", n); p = os.path.join(d, "README.md")
        kind = "static" if not os.path.exists(os.path.join(d, "package.json")) else "Next.js" if '"next"' in open(os.path.join(d, "package.json"), encoding="utf8").read() else "Vite"
        img = n not in missing
        pic = f'<a href="components/{n}"><img src="assets/gifs/{n}.gif" alt="{title} demo" width="100%"></a><br>' if img else ""
        cells.append(f'<td width="50%" valign="top">{pic}<b><a href="components/{n}">{title}</a></b> <sub>{kind}</sub><br>{desc}</td>')
        run = "python -m http.server 8000" if kind == "static" else "npm install\nnpm run dev"
        parts = (f"# {title}", desc, f"![{title} demo](../../assets/gifs/{n}.gif)" if img else "", NOTE.get(n, ""), f"## Run\n\n```bash\n{run}\n```", "" if n in OWN else CREDIT)
        open(p, "w", encoding="utf8", newline="\n").write("\n\n".join(x for x in parts if x) + "\n")
    out.append("<table>\n" + "\n".join("<tr>\n" + "\n".join(cells[i:i + 2]) + "\n</tr>" for i in range(0, len(cells), 2)) + "\n</table>\n")
out.append("""## Re-recording the GIFs

```bash
pip install playwright pillow && playwright install chromium
pip install --target tools/ffmpeg imageio-ffmpeg
python tools/record.py <name>     # no name = every component without a GIF
python tools/build_readme.py
```

`tools/record.py` is written for Windows.
""")
out.append(CREDIT.replace("Based", "All components except Pocket, Touch Grass, Sleepless, Contact, Opera, Squiggle Curtain Menu and Card Deal are based") + "\n")
open(os.path.join(ROOT, "README.md"), "w", encoding="utf8", newline="\n").write("\n".join(out))
print(len(names), "components; missing GIFs:", missing)

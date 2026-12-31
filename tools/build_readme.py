"""Write README.md and put each GIF at the top of its component's README. Safe to re-run."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = {
"Scroll animations": """
arc-cards|Arc Cards|Cards fan along an arc as you scroll until the last one snaps to fullscreen.
blinds|Venetian Blinds Reveal|Images are cut into vertical strips that open like blinds as they enter the page.
codegrid-crency-animated-faq|Crency Animated FAQ|FAQ chat bubbles that pop open as you scroll.
codegrid-gooey-text-reveal|Gooey Text Reveal|Text melts into place line by line through an SVG goo filter.
codegrid-leoparpeix-scroll-animation|LeoParpeix Bee|A bee flies a path down the page as you scroll.
codegrid-lxcreative-sticky-cards|LXCreative Sticky Cards|A pinned 3D card stack whose cards peel away upward.
codegrid-pensatori-irrazionali-scroll-animation|Pensatori Irrazionali Heading|A heading bursts into echoing outlines, then resolves into a button.
codegrid-scroll-animation|Image Curl|An image curls itself off the screen like a turning page.
codegrid-starfield-animation|Starfield|A warp-speed canvas starfield with headlines fading word by word.
codegrid-veravandeseyp-scroll-animation|Veravandeseyp Type Wipe|Full-width words squash and wipe into one another.
codegrid-voltites-scroll-animation|Voltites Spotlight Gallery|The hero image shrinks into a full gallery grid.
codegrid-voyeurnverite-scroll-animation|VoyeurVerite Hero|The hero closes to a slit, rotates away and reveals the outro.
codegrid-werowallet-scroll-animation|WeroWallet Stroke Drawing|Thick SVG strokes draw themselves across a pinned section.
deal-cards|Deal Cards|Service cards are dealt from alternating sides into a stack.
discovermarket-sticky-cards|Discovermarket Sticky Cards|Sticky cards scale down as the next one slides over.
flip|Perspective Flip|A card turns in 3D and opens into a fullscreen image.
origami-unfold|Origami Unfold|Headline letters unfold along a crease, one at a time.
pebble|Pebble|A dot grows into coloured rings that open the next section.
prismatic|Prismatic Lens|Images bend and split into colour as they scroll through a WebGL lens.
timeline|SVG Timeline|A line snakes down the page and springs each service open as it arrives.
""",
"Sliders and galleries": """
codegrid-3d-orbit-slider|3D Orbit Slider|Photo panels orbit a centre card that previews the front one.
codegrid-circular-image-gallery|Circular Image Gallery|A tilted ring of images that spins with the wheel and reacts to hover.
codegrid-danielson-slider|Danielson Fanned Slider|An infinite deck of cards fanned like spilled Polaroids.
codegrid-detroit-paris-infinite-slider|DetroitParis Staircase Slider|An infinite strip whose slides grow like a staircase.
codegrid-glitchandgrit-infinite-slider|GlitchAndGrit Split Slider|An infinite slider split in half, each side moving the opposite way.
gallery|3D Orb Gallery|A draggable globe of images that always face you.
infinite-slider|Infinite 3D Slider|Cards fly past the camera while the next arrives from depth.
oryzo|Oryzo Lens Slider|A fixed centre frame swaps images as thumbnails track alongside.
""",
"Hover and cursor effects": """
codegrid-aardvarkbookclub-hover-effect|AardvarkBookClub Hover List|Words switch to handwriting while photo cards float in behind.
codegrid-grid-deformation-effect|Grid Deformation|Fast cursor movement smears a hero video through a pixel grid.
codegrid-interactive-ascii-footer-hover|Interactive ASCII Footer|An ASCII wordmark that dodges the cursor and scatters on click.
codegrid-magnetic-marquee|Magnetic Marquee|An endless poster strip that follows the cursor through the text.
codegrid-otsuka-3d-cards|Otsuka 3D Cards|Product cards are real cubes that tumble on hover.
codegrid-zentry-hover-animation|Zentry Hover|Small dots in the text inflate into tilting image cards.
confetti-burst|Confetti Burst|Hovering the logo throws a burst of confetti.
flock|Image Flock|A flock of images gathers around the cursor.
mosaic|Mosaic Hover|A photo breaks into rounded tiles around the cursor.
sticker|Sticker Trail|Moving the cursor flings stickers in its direction.
weight-hover|Font-Weight Hover|Letters near the cursor lose weight and turn serif.
""",
"Menus and footers": """
codegrid-decathlon-analog-bloom-menu|Analog Bloom Menu|A cassette deck slides up and fires out tapes as menu items.
codegrid-forgeautomotive-menu|ForgeAutomotive Menu|The page tips away in 3D to reveal a menu with rolling letters.
codegrid-lukebaffait-animated-footer|LukeBaffait Footer|A footer revealed under the page, with two ASCII hands that light up.
codegrid-offcanvas-menu|Off-Canvas Menu|The page drops down to uncover the menu above it.
codegrid-wearecasey-menu|WeAreCasey Menu|Menu words type themselves open from their first letter.
oscuro-production-menu|Oscuro Production Menu|An editorial fullscreen menu revealed in layered wipes.
""",
"Landing page reveals": """
codegrid-buckssauce-landing-page-reveal|BucksSauce Reveal|Colour rings and flying food lead into the hero.
codegrid-gsap-hero-loading-page-review|GoodFella Reveal|A preloader wipes away to a hero drawn in ASCII.
codegrid-livespot360-landing-page-reveal|Underlume Reveal|A counter and image strip expand into a fullscreen hero.
codegrid-outfit-landing-page-reveal|Outfit Reveal|A stack of images builds up, then resolves into the headline.
codegrid-voltites-landing-page-reveal|Voltlites Tile Reveal|A wall of tiles fills up, then collapses to show the hero.
gradient-card-trail|Gradient Card Trail|A bouncing card drags a rainbow of copies behind it.
osply|OSPLY Reveal|A counter opens onto a bulging WebGL strip of images.
realevate-landing-page|Realevate Reveal|A counter gives way to a running headline and a framed image.
""",
"Page transitions": """
codegrid-kaelon-view-transitions|Kaelon View Transitions|Page changes using the browser's View Transition API.
codegrid-next-clip-mask-page-transition|Clip-Mask Page Transition|The next page opens from a thin slit to the full frame.
codegrid-obsidianassembly-page-transition|Obsidian Assembly Block Reveal|Cream blocks cover the screen, then peel back on the new page.
"""}
NOTE = {
"codegrid-next-clip-mask-page-transition": "**Fix applied:** `src/app/template.jsx` imports `unstable_ViewTransition`, the name Next.js 15.5.4 exports. With the original import every route returned a 500.",
"codegrid-obsidianassembly-page-transition": "**Assets added:** `public/img1.jpg` to `img3.jpg` were missing, so images from `assets/samples` are used as the hero backgrounds.",
"oscuro-production-menu": "**Known issue:** once open, the menu covers its own toggle, so it cannot be closed with a click.",
**dict.fromkeys(("codegrid-buckssauce-landing-page-reveal", "codegrid-grid-deformation-effect", "codegrid-voltites-scroll-animation", "codegrid-voyeurnverite-scroll-animation"),
 "**Added:** a `package.json`, so it now runs with `npm install && npm run dev`."),
}
A, B = "<!-- demo:start -->", "<!-- demo:end -->"
rows = {t: [l.split("|") for l in b.strip().splitlines()] for t, b in G.items()}
names = [r[0] for v in rows.values() for r in v]
assert sorted(names) == sorted(os.listdir(os.path.join(ROOT, "components"))), set(names) ^ set(os.listdir(os.path.join(ROOT, "components")))
missing = [n for n in names if not os.path.exists(os.path.join(ROOT, "assets", "gifs", n + ".gif"))]

out = [f"""# UI Components

{len(names)} animated web components: scroll effects, sliders, hover effects, menus, landing page reveals and page transitions. Each folder in `components/` is a standalone project.

**Credit:** the designs and code are by [Codegrid](https://www.youtube.com/@codegrid). These are study rebuilds of the tutorials, not original work, and the bundled notes ask that they not be published or passed off as anyone's own. Each entry links to its source video.

## Run a component

```bash
cd components/<name>
npm install
npm run dev
```

Entries marked *static* have no `package.json`. Serve the folder instead:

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
    for n, title, desc in v:
        d = os.path.join(ROOT, "components", n); p = os.path.join(d, "README.md")
        txt = open(p, encoding="utf8").read()
        link = re.search(r"https://(?:www\.youtube\.com/watch\?v=|youtu\.be/)[\w-]{11}", txt)[0]
        kind = "static" if not os.path.exists(os.path.join(d, "package.json")) else "Next.js" if '"next"' in open(os.path.join(d, "package.json"), encoding="utf8").read() else "Vite"
        img = f"![{title} demo](assets/gifs/{n}.gif)\n\n" if n not in missing else ""
        out.append(f"### {title}\n\n{desc}\n\n{img}[Code](components/{n}) · [Video]({link}) · *{kind}*\n")
        block = "\n\n".join(x for x in (A, f"![{title} demo](../../assets/gifs/{n}.gif)" if img else "", NOTE.get(n, ""), B) if x)
        txt = re.sub(re.escape(A) + ".*?" + re.escape(B) + r"\n\n", "", txt, flags=re.S)
        head, _, rest = txt.partition("\n")
        assert head.startswith("# "), n
        open(p, "w", encoding="utf8", newline="\n").write(f"{head}\n\n{block}\n\n{rest.lstrip(chr(10))}")
out.append("""## Re-recording the GIFs

```bash
pip install playwright pillow && playwright install chromium
pip install --target tools/ffmpeg imageio-ffmpeg
python tools/record.py <name>     # no name = every component without a GIF
python tools/build_readme.py
```

`tools/record.py` is written for Windows.
""")
open(os.path.join(ROOT, "README.md"), "w", encoding="utf8", newline="\n").write("\n".join(out))
print(len(names), "components; missing GIFs:", missing)

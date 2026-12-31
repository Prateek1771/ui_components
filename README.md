# UI Components

56 animated web components: scroll effects, sliders, hover effects, menus, landing page reveals and page transitions. Each folder in `components/` is a standalone project.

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

- [Scroll animations](#scroll-animations) (20)
- [Sliders and galleries](#sliders-and-galleries) (8)
- [Hover and cursor effects](#hover-and-cursor-effects) (11)
- [Menus and footers](#menus-and-footers) (6)
- [Landing page reveals](#landing-page-reveals) (8)
- [Page transitions](#page-transitions) (3)

## Scroll animations

### Arc Cards

Cards fan along an arc as you scroll until the last one snaps to fullscreen.

![Arc Cards demo](assets/gifs/arc-cards.gif)

[Code](components/arc-cards) · [Video](https://www.youtube.com/watch?v=K2HgLyGZ9r4) · *Vite*

### Venetian Blinds Reveal

Images are cut into vertical strips that open like blinds as they enter the page.

![Venetian Blinds Reveal demo](assets/gifs/blinds.gif)

[Code](components/blinds) · [Video](https://www.youtube.com/watch?v=edRm_AnGGTo) · *Next.js*

### Crency Animated FAQ

FAQ chat bubbles that pop open as you scroll.

![Crency Animated FAQ demo](assets/gifs/codegrid-crency-animated-faq.gif)

[Code](components/codegrid-crency-animated-faq) · [Video](https://www.youtube.com/watch?v=zs0OH5Nz_jY) · *Vite*

### Gooey Text Reveal

Text melts into place line by line through an SVG goo filter.

![Gooey Text Reveal demo](assets/gifs/codegrid-gooey-text-reveal.gif)

[Code](components/codegrid-gooey-text-reveal) · [Video](https://www.youtube.com/watch?v=iNGp2XARVYQ) · *Next.js*

### LeoParpeix Bee

A bee flies a path down the page as you scroll.

![LeoParpeix Bee demo](assets/gifs/codegrid-leoparpeix-scroll-animation.gif)

[Code](components/codegrid-leoparpeix-scroll-animation) · [Video](https://www.youtube.com/watch?v=Pk6ja-KXoUw) · *Vite*

### LXCreative Sticky Cards

A pinned 3D card stack whose cards peel away upward.

![LXCreative Sticky Cards demo](assets/gifs/codegrid-lxcreative-sticky-cards.gif)

[Code](components/codegrid-lxcreative-sticky-cards) · [Video](https://www.youtube.com/watch?v=eD6UUtH_Zh0) · *Vite*

### Pensatori Irrazionali Heading

A heading bursts into echoing outlines, then resolves into a button.

![Pensatori Irrazionali Heading demo](assets/gifs/codegrid-pensatori-irrazionali-scroll-animation.gif)

[Code](components/codegrid-pensatori-irrazionali-scroll-animation) · [Video](https://www.youtube.com/watch?v=0BwRVCsilNE) · *Vite*

### Image Curl

An image curls itself off the screen like a turning page.

![Image Curl demo](assets/gifs/codegrid-scroll-animation.gif)

[Code](components/codegrid-scroll-animation) · [Video](https://www.youtube.com/watch?v=I5Z1t9kGlxE) · *Vite*

### Starfield

A warp-speed canvas starfield with headlines fading word by word.

![Starfield demo](assets/gifs/codegrid-starfield-animation.gif)

[Code](components/codegrid-starfield-animation) · [Video](https://www.youtube.com/watch?v=HAvtQrU0v8Y) · *static*

### Veravandeseyp Type Wipe

Full-width words squash and wipe into one another.

![Veravandeseyp Type Wipe demo](assets/gifs/codegrid-veravandeseyp-scroll-animation.gif)

[Code](components/codegrid-veravandeseyp-scroll-animation) · [Video](https://www.youtube.com/watch?v=XCuF9ALLjwo) · *static*

### Voltites Spotlight Gallery

The hero image shrinks into a full gallery grid.

![Voltites Spotlight Gallery demo](assets/gifs/codegrid-voltites-scroll-animation.gif)

[Code](components/codegrid-voltites-scroll-animation) · [Video](https://www.youtube.com/watch?v=or9XVlQfgeA) · *Vite*

### VoyeurVerite Hero

The hero closes to a slit, rotates away and reveals the outro.

![VoyeurVerite Hero demo](assets/gifs/codegrid-voyeurnverite-scroll-animation.gif)

[Code](components/codegrid-voyeurnverite-scroll-animation) · [Video](https://www.youtube.com/watch?v=t38bIJQqoB8) · *Vite*

### WeroWallet Stroke Drawing

Thick SVG strokes draw themselves across a pinned section.

![WeroWallet Stroke Drawing demo](assets/gifs/codegrid-werowallet-scroll-animation.gif)

[Code](components/codegrid-werowallet-scroll-animation) · [Video](https://www.youtube.com/watch?v=_2bYFpRmuRY) · *static*

### Deal Cards

Service cards are dealt from alternating sides into a stack.

![Deal Cards demo](assets/gifs/deal-cards.gif)

[Code](components/deal-cards) · [Video](https://www.youtube.com/watch?v=8qZBXhhqOkU) · *Vite*

### Discovermarket Sticky Cards

Sticky cards scale down as the next one slides over.

![Discovermarket Sticky Cards demo](assets/gifs/discovermarket-sticky-cards.gif)

[Code](components/discovermarket-sticky-cards) · [Video](https://www.youtube.com/watch?v=WIl3gk3gEZM) · *Vite*

### Perspective Flip

A card turns in 3D and opens into a fullscreen image.

![Perspective Flip demo](assets/gifs/flip.gif)

[Code](components/flip) · [Video](https://youtu.be/h8UkwgFtc24) · *Vite*

### Origami Unfold

Headline letters unfold along a crease, one at a time.

![Origami Unfold demo](assets/gifs/origami-unfold.gif)

[Code](components/origami-unfold) · [Video](https://www.youtube.com/watch?v=gSnKp332VR8) · *Vite*

### Pebble

A dot grows into coloured rings that open the next section.

![Pebble demo](assets/gifs/pebble.gif)

[Code](components/pebble) · [Video](https://youtu.be/RzzpTJ8j6IM) · *Vite*

### Prismatic Lens

Images bend and split into colour as they scroll through a WebGL lens.

![Prismatic Lens demo](assets/gifs/prismatic.gif)

[Code](components/prismatic) · [Video](https://www.youtube.com/watch?v=k0BVe_trgM8) · *Vite*

### SVG Timeline

A line snakes down the page and springs each service open as it arrives.

![SVG Timeline demo](assets/gifs/timeline.gif)

[Code](components/timeline) · [Video](https://youtu.be/PTD7t7IUE0Q) · *Vite*


## Sliders and galleries

### 3D Orbit Slider

Photo panels orbit a centre card that previews the front one.

![3D Orbit Slider demo](assets/gifs/codegrid-3d-orbit-slider.gif)

[Code](components/codegrid-3d-orbit-slider) · [Video](https://www.youtube.com/watch?v=f3Vw7svGwpE) · *Vite*

### Circular Image Gallery

A tilted ring of images that spins with the wheel and reacts to hover.

![Circular Image Gallery demo](assets/gifs/codegrid-circular-image-gallery.gif)

[Code](components/codegrid-circular-image-gallery) · [Video](https://www.youtube.com/watch?v=ZgejYqcSGnA) · *Vite*

### Danielson Fanned Slider

An infinite deck of cards fanned like spilled Polaroids.

![Danielson Fanned Slider demo](assets/gifs/codegrid-danielson-slider.gif)

[Code](components/codegrid-danielson-slider) · [Video](https://www.youtube.com/watch?v=jCk0yHZWQ4s) · *Vite*

### DetroitParis Staircase Slider

An infinite strip whose slides grow like a staircase.

![DetroitParis Staircase Slider demo](assets/gifs/codegrid-detroit-paris-infinite-slider.gif)

[Code](components/codegrid-detroit-paris-infinite-slider) · [Video](https://www.youtube.com/watch?v=nQ2paGV6gmU) · *static*

### GlitchAndGrit Split Slider

An infinite slider split in half, each side moving the opposite way.

![GlitchAndGrit Split Slider demo](assets/gifs/codegrid-glitchandgrit-infinite-slider.gif)

[Code](components/codegrid-glitchandgrit-infinite-slider) · [Video](https://www.youtube.com/watch?v=7XBlrAP-5wA) · *static*

### 3D Orb Gallery

A draggable globe of images that always face you.

![3D Orb Gallery demo](assets/gifs/gallery.gif)

[Code](components/gallery) · [Video](https://youtu.be/BFMUwlQZR7o) · *Vite*

### Infinite 3D Slider

Cards fly past the camera while the next arrives from depth.

![Infinite 3D Slider demo](assets/gifs/infinite-slider.gif)

[Code](components/infinite-slider) · [Video](https://www.youtube.com/watch?v=Mmk5KdnufS0) · *Vite*

### Oryzo Lens Slider

A fixed centre frame swaps images as thumbnails track alongside.

![Oryzo Lens Slider demo](assets/gifs/oryzo.gif)

[Code](components/oryzo) · [Video](https://youtu.be/-jFwBLNHDbU) · *Vite*


## Hover and cursor effects

### AardvarkBookClub Hover List

Words switch to handwriting while photo cards float in behind.

![AardvarkBookClub Hover List demo](assets/gifs/codegrid-aardvarkbookclub-hover-effect.gif)

[Code](components/codegrid-aardvarkbookclub-hover-effect) · [Video](https://www.youtube.com/watch?v=6oEo68ZsLaQ) · *Vite*

### Grid Deformation

Fast cursor movement smears a hero video through a pixel grid.

![Grid Deformation demo](assets/gifs/codegrid-grid-deformation-effect.gif)

[Code](components/codegrid-grid-deformation-effect) · [Video](https://www.youtube.com/watch?v=F-MKzurEZ2Q) · *Vite*

### Interactive ASCII Footer

An ASCII wordmark that dodges the cursor and scatters on click.

![Interactive ASCII Footer demo](assets/gifs/codegrid-interactive-ascii-footer-hover.gif)

[Code](components/codegrid-interactive-ascii-footer-hover) · [Video](https://www.youtube.com/watch?v=DE6chAfreFI) · *Vite*

### Magnetic Marquee

An endless poster strip that follows the cursor through the text.

![Magnetic Marquee demo](assets/gifs/codegrid-magnetic-marquee.gif)

[Code](components/codegrid-magnetic-marquee) · [Video](https://www.youtube.com/watch?v=Fwr5tUl01_g) · *static*

### Otsuka 3D Cards

Product cards are real cubes that tumble on hover.

![Otsuka 3D Cards demo](assets/gifs/codegrid-otsuka-3d-cards.gif)

[Code](components/codegrid-otsuka-3d-cards) · [Video](https://www.youtube.com/watch?v=4E0zSbKZD5k) · *Vite*

### Zentry Hover

Small dots in the text inflate into tilting image cards.

![Zentry Hover demo](assets/gifs/codegrid-zentry-hover-animation.gif)

[Code](components/codegrid-zentry-hover-animation) · [Video](https://www.youtube.com/watch?v=SePTLU3U60A) · *Vite*

### Confetti Burst

Hovering the logo throws a burst of confetti.

![Confetti Burst demo](assets/gifs/confetti-burst.gif)

[Code](components/confetti-burst) · [Video](https://www.youtube.com/watch?v=-3uSiGKrrT8) · *Vite*

### Image Flock

A flock of images gathers around the cursor.

![Image Flock demo](assets/gifs/flock.gif)

[Code](components/flock) · [Video](https://www.youtube.com/watch?v=ABnI27QseXk) · *Vite*

### Mosaic Hover

A photo breaks into rounded tiles around the cursor.

![Mosaic Hover demo](assets/gifs/mosaic.gif)

[Code](components/mosaic) · [Video](https://youtu.be/cQSrEmOS_p8) · *Vite*

### Sticker Trail

Moving the cursor flings stickers in its direction.

![Sticker Trail demo](assets/gifs/sticker.gif)

[Code](components/sticker) · [Video](https://youtu.be/Q2g6LbGxpq4) · *Next.js*

### Font-Weight Hover

Letters near the cursor lose weight and turn serif.

![Font-Weight Hover demo](assets/gifs/weight-hover.gif)

[Code](components/weight-hover) · [Video](https://www.youtube.com/watch?v=Tq0B10VPnDo) · *Vite*


## Menus and footers

### Analog Bloom Menu

A cassette deck slides up and fires out tapes as menu items.

![Analog Bloom Menu demo](assets/gifs/codegrid-decathlon-analog-bloom-menu.gif)

[Code](components/codegrid-decathlon-analog-bloom-menu) · [Video](https://www.youtube.com/watch?v=glb4oMUZutM) · *Vite*

### ForgeAutomotive Menu

The page tips away in 3D to reveal a menu with rolling letters.

![ForgeAutomotive Menu demo](assets/gifs/codegrid-forgeautomotive-menu.gif)

[Code](components/codegrid-forgeautomotive-menu) · [Video](https://www.youtube.com/watch?v=Mfl91qz8N-s) · *Vite*

### LukeBaffait Footer

A footer revealed under the page, with two ASCII hands that light up.

![LukeBaffait Footer demo](assets/gifs/codegrid-lukebaffait-animated-footer.gif)

[Code](components/codegrid-lukebaffait-animated-footer) · [Video](https://www.youtube.com/watch?v=WSFVNidSJlI) · *static*

### Off-Canvas Menu

The page drops down to uncover the menu above it.

![Off-Canvas Menu demo](assets/gifs/codegrid-offcanvas-menu.gif)

[Code](components/codegrid-offcanvas-menu) · [Video](https://www.youtube.com/watch?v=JsXqmhGMJcM) · *Vite*

### WeAreCasey Menu

Menu words type themselves open from their first letter.

![WeAreCasey Menu demo](assets/gifs/codegrid-wearecasey-menu.gif)

[Code](components/codegrid-wearecasey-menu) · [Video](https://www.youtube.com/watch?v=XKS1Zd6Q2hk) · *Vite*

### Oscuro Production Menu

An editorial fullscreen menu revealed in layered wipes.

![Oscuro Production Menu demo](assets/gifs/oscuro-production-menu.gif)

[Code](components/oscuro-production-menu) · [Video](https://www.youtube.com/watch?v=WYk9_Wwg_T4) · *Vite*


## Landing page reveals

### BucksSauce Reveal

Colour rings and flying food lead into the hero.

![BucksSauce Reveal demo](assets/gifs/codegrid-buckssauce-landing-page-reveal.gif)

[Code](components/codegrid-buckssauce-landing-page-reveal) · [Video](https://www.youtube.com/watch?v=LOofDiCkk0Y) · *Vite*

### GoodFella Reveal

A preloader wipes away to a hero drawn in ASCII.

![GoodFella Reveal demo](assets/gifs/codegrid-gsap-hero-loading-page-review.gif)

[Code](components/codegrid-gsap-hero-loading-page-review) · [Video](https://www.youtube.com/watch?v=9vrLnWhtlBI) · *Vite*

### Underlume Reveal

A counter and image strip expand into a fullscreen hero.

![Underlume Reveal demo](assets/gifs/codegrid-livespot360-landing-page-reveal.gif)

[Code](components/codegrid-livespot360-landing-page-reveal) · [Video](https://www.youtube.com/watch?v=PmlXAhlv9Vk) · *static*

### Outfit Reveal

A stack of images builds up, then resolves into the headline.

![Outfit Reveal demo](assets/gifs/codegrid-outfit-landing-page-reveal.gif)

[Code](components/codegrid-outfit-landing-page-reveal) · [Video](https://www.youtube.com/watch?v=kbl0OWR19lk) · *static*

### Voltlites Tile Reveal

A wall of tiles fills up, then collapses to show the hero.

![Voltlites Tile Reveal demo](assets/gifs/codegrid-voltites-landing-page-reveal.gif)

[Code](components/codegrid-voltites-landing-page-reveal) · [Video](https://www.youtube.com/watch?v=jVhVWb4eVeo) · *Vite*

### Gradient Card Trail

A bouncing card drags a rainbow of copies behind it.

![Gradient Card Trail demo](assets/gifs/gradient-card-trail.gif)

[Code](components/gradient-card-trail) · [Video](https://youtu.be/SC7qRXfmvDs) · *Vite*

### OSPLY Reveal

A counter opens onto a bulging WebGL strip of images.

![OSPLY Reveal demo](assets/gifs/osply.gif)

[Code](components/osply) · [Video](https://youtu.be/1AQZHIxXDG0) · *Vite*

### Realevate Reveal

A counter gives way to a running headline and a framed image.

![Realevate Reveal demo](assets/gifs/realevate-landing-page.gif)

[Code](components/realevate-landing-page) · [Video](https://www.youtube.com/watch?v=hnvj84yfs68) · *Vite*


## Page transitions

### Kaelon View Transitions

Page changes using the browser's View Transition API.

![Kaelon View Transitions demo](assets/gifs/codegrid-kaelon-view-transitions.gif)

[Code](components/codegrid-kaelon-view-transitions) · [Video](https://www.youtube.com/watch?v=PcCi95eLIFE) · *Next.js*

### Clip-Mask Page Transition

The next page opens from a thin slit to the full frame.

![Clip-Mask Page Transition demo](assets/gifs/codegrid-next-clip-mask-page-transition.gif)

[Code](components/codegrid-next-clip-mask-page-transition) · [Video](https://www.youtube.com/watch?v=kNE0Lzoj3PA) · *Next.js*

### Obsidian Assembly Block Reveal

Cream blocks cover the screen, then peel back on the new page.

![Obsidian Assembly Block Reveal demo](assets/gifs/codegrid-obsidianassembly-page-transition.gif)

[Code](components/codegrid-obsidianassembly-page-transition) · [Video](https://www.youtube.com/watch?v=0TA4LTy4Ib0) · *Next.js*

## Re-recording the GIFs

```bash
pip install playwright pillow && playwright install chromium
pip install --target tools/ffmpeg imageio-ffmpeg
python tools/record.py <name>     # no name = every component without a GIF
python tools/build_readme.py
```

`tools/record.py` is written for Windows.
#   u i _ c o m p o n e n t s  
 
# UI Components

73 animated web components: scroll effects, sliders, hover effects, menus, landing page reveals and page transitions. Each folder in `components/` is a standalone project.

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

- [Scroll animations](#scroll-animations) (25)
- [Sliders and galleries](#sliders-and-galleries) (11)
- [Hover and cursor effects](#hover-and-cursor-effects) (16)
- [Menus and footers](#menus-and-footers) (8)
- [Landing page reveals](#landing-page-reveals) (10)
- [Page transitions](#page-transitions) (3)

## Scroll animations

<table>
<tr>
<td width="50%" valign="top"><a href="components/arc-cards"><img src="assets/gifs/arc-cards.gif" alt="Arc Cards demo" width="100%"></a><br><b><a href="components/arc-cards">Arc Cards</a></b> <sub>Vite</sub><br>Cards fan along an arc as you scroll until the last one snaps to fullscreen.</td>
<td width="50%" valign="top"><a href="components/animated-header-char-wipe"><img src="assets/gifs/animated-header-char-wipe.gif" alt="Header Character Wipe demo" width="100%"></a><br><b><a href="components/animated-header-char-wipe">Header Character Wipe</a></b> <sub>Next.js</sub><br>Headline characters fade and skew in, then wipe away as you scroll.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/blinds"><img src="assets/gifs/blinds.gif" alt="Venetian Blinds Reveal demo" width="100%"></a><br><b><a href="components/blinds">Venetian Blinds Reveal</a></b> <sub>Next.js</sub><br>Images are cut into vertical strips that open like blinds as they enter the page.</td>
<td width="50%" valign="top"><a href="components/crency-animated-faq"><img src="assets/gifs/crency-animated-faq.gif" alt="Crency Animated FAQ demo" width="100%"></a><br><b><a href="components/crency-animated-faq">Crency Animated FAQ</a></b> <sub>Vite</sub><br>FAQ chat bubbles that pop open as you scroll.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/gooey-text-reveal"><img src="assets/gifs/gooey-text-reveal.gif" alt="Gooey Text Reveal demo" width="100%"></a><br><b><a href="components/gooey-text-reveal">Gooey Text Reveal</a></b> <sub>Next.js</sub><br>Text melts into place line by line through an SVG goo filter.</td>
<td width="50%" valign="top"><a href="components/leoparpeix-scroll-animation"><img src="assets/gifs/leoparpeix-scroll-animation.gif" alt="LeoParpeix Bee demo" width="100%"></a><br><b><a href="components/leoparpeix-scroll-animation">LeoParpeix Bee</a></b> <sub>Vite</sub><br>A bee flies a path down the page as you scroll.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/lxcreative-sticky-cards"><img src="assets/gifs/lxcreative-sticky-cards.gif" alt="LXCreative Sticky Cards demo" width="100%"></a><br><b><a href="components/lxcreative-sticky-cards">LXCreative Sticky Cards</a></b> <sub>Vite</sub><br>A pinned 3D card stack whose cards peel away upward.</td>
<td width="50%" valign="top"><a href="components/pensatori-irrazionali-scroll-animation"><img src="assets/gifs/pensatori-irrazionali-scroll-animation.gif" alt="Pensatori Irrazionali Heading demo" width="100%"></a><br><b><a href="components/pensatori-irrazionali-scroll-animation">Pensatori Irrazionali Heading</a></b> <sub>Vite</sub><br>A heading bursts into echoing outlines, then resolves into a button.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/scroll-animation"><img src="assets/gifs/scroll-animation.gif" alt="Image Curl demo" width="100%"></a><br><b><a href="components/scroll-animation">Image Curl</a></b> <sub>Vite</sub><br>An image curls itself off the screen like a turning page.</td>
<td width="50%" valign="top"><a href="components/starfield-animation"><img src="assets/gifs/starfield-animation.gif" alt="Starfield demo" width="100%"></a><br><b><a href="components/starfield-animation">Starfield</a></b> <sub>static</sub><br>A warp-speed canvas starfield with headlines fading word by word.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/veravandeseyp-scroll-animation"><img src="assets/gifs/veravandeseyp-scroll-animation.gif" alt="Veravandeseyp Type Wipe demo" width="100%"></a><br><b><a href="components/veravandeseyp-scroll-animation">Veravandeseyp Type Wipe</a></b> <sub>static</sub><br>Full-width words squash and wipe into one another.</td>
<td width="50%" valign="top"><a href="components/voltites-scroll-animation"><img src="assets/gifs/voltites-scroll-animation.gif" alt="Voltites Spotlight Gallery demo" width="100%"></a><br><b><a href="components/voltites-scroll-animation">Voltites Spotlight Gallery</a></b> <sub>Vite</sub><br>The hero image shrinks into a full gallery grid.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/voyeurnverite-scroll-animation"><img src="assets/gifs/voyeurnverite-scroll-animation.gif" alt="VoyeurVerite Hero demo" width="100%"></a><br><b><a href="components/voyeurnverite-scroll-animation">VoyeurVerite Hero</a></b> <sub>Vite</sub><br>The hero closes to a slit, rotates away and reveals the outro.</td>
<td width="50%" valign="top"><a href="components/werowallet-scroll-animation"><img src="assets/gifs/werowallet-scroll-animation.gif" alt="WeroWallet Stroke Drawing demo" width="100%"></a><br><b><a href="components/werowallet-scroll-animation">WeroWallet Stroke Drawing</a></b> <sub>static</sub><br>Thick SVG strokes draw themselves across a pinned section.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/card-deal"><img src="assets/gifs/card-deal.gif" alt="Card Deal demo" width="100%"></a><br><b><a href="components/card-deal">Card Deal</a></b> <sub>Vite</sub><br>Cards curl up from below like paper, fill with light and flatten into a grid. React, TypeScript and Tailwind.</td>
<td width="50%" valign="top"><a href="components/deal-cards"><img src="assets/gifs/deal-cards.gif" alt="Deal Cards demo" width="100%"></a><br><b><a href="components/deal-cards">Deal Cards</a></b> <sub>Vite</sub><br>Service cards are dealt from alternating sides into a stack.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/discovermarket-sticky-cards"><img src="assets/gifs/discovermarket-sticky-cards.gif" alt="Discovermarket Sticky Cards demo" width="100%"></a><br><b><a href="components/discovermarket-sticky-cards">Discovermarket Sticky Cards</a></b> <sub>Vite</sub><br>Sticky cards scale down as the next one slides over.</td>
<td width="50%" valign="top"><a href="components/flip"><img src="assets/gifs/flip.gif" alt="Perspective Flip demo" width="100%"></a><br><b><a href="components/flip">Perspective Flip</a></b> <sub>Vite</sub><br>A card turns in 3D and opens into a fullscreen image.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/origami-unfold"><img src="assets/gifs/origami-unfold.gif" alt="Origami Unfold demo" width="100%"></a><br><b><a href="components/origami-unfold">Origami Unfold</a></b> <sub>Vite</sub><br>Headline letters unfold along a crease, one at a time.</td>
<td width="50%" valign="top"><a href="components/contact"><img src="assets/gifs/contact.gif" alt="Contact demo" width="100%"></a><br><b><a href="components/contact">Contact</a></b> <sub>static</sub><br>A machine tracks the two hands in the Creation of Adam and closes the gap as you scroll, until they spark.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/pebble"><img src="assets/gifs/pebble.gif" alt="Pebble demo" width="100%"></a><br><b><a href="components/pebble">Pebble</a></b> <sub>Vite</sub><br>A dot grows into coloured rings that open the next section.</td>
<td width="50%" valign="top"><a href="components/prismatic"><img src="assets/gifs/prismatic.gif" alt="Prismatic Lens demo" width="100%"></a><br><b><a href="components/prismatic">Prismatic Lens</a></b> <sub>Vite</sub><br>Images bend and split into colour as they scroll through a WebGL lens.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/sticky-cards-flip"><img src="assets/gifs/sticky-cards-flip.gif" alt="Sticky Cards Flip demo" width="100%"></a><br><b><a href="components/sticky-cards-flip">Sticky Cards Flip</a></b> <sub>Vite</sub><br>Cards slide in, flip over in place and leave as you scroll.</td>
<td width="50%" valign="top"><a href="components/wavy-image-scroll"><img src="assets/gifs/wavy-image-scroll.gif" alt="Wavy Image Scroll demo" width="100%"></a><br><b><a href="components/wavy-image-scroll">Wavy Image Scroll</a></b> <sub>Vite</sub><br>A column of images sways into a wave as it scrolls by.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/timeline"><img src="assets/gifs/timeline.gif" alt="SVG Timeline demo" width="100%"></a><br><b><a href="components/timeline">SVG Timeline</a></b> <sub>Vite</sub><br>A line snakes down the page and springs each service open as it arrives.</td>
</tr>
</table>


## Sliders and galleries

<table>
<tr>
<td width="50%" valign="top"><a href="components/3d-orbit-slider"><img src="assets/gifs/3d-orbit-slider.gif" alt="3D Orbit Slider demo" width="100%"></a><br><b><a href="components/3d-orbit-slider">3D Orbit Slider</a></b> <sub>Vite</sub><br>Photo panels orbit a centre card that previews the front one.</td>
<td width="50%" valign="top"><a href="components/circular-image-gallery"><img src="assets/gifs/circular-image-gallery.gif" alt="Circular Image Gallery demo" width="100%"></a><br><b><a href="components/circular-image-gallery">Circular Image Gallery</a></b> <sub>Vite</sub><br>A tilted ring of images that spins with the wheel and reacts to hover.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/danielson-slider"><img src="assets/gifs/danielson-slider.gif" alt="Danielson Fanned Slider demo" width="100%"></a><br><b><a href="components/danielson-slider">Danielson Fanned Slider</a></b> <sub>Vite</sub><br>An infinite deck of cards fanned like spilled Polaroids.</td>
<td width="50%" valign="top"><a href="components/detroit-paris-infinite-slider"><img src="assets/gifs/detroit-paris-infinite-slider.gif" alt="DetroitParis Staircase Slider demo" width="100%"></a><br><b><a href="components/detroit-paris-infinite-slider">DetroitParis Staircase Slider</a></b> <sub>static</sub><br>An infinite strip whose slides grow like a staircase.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/glitchandgrit-infinite-slider"><img src="assets/gifs/glitchandgrit-infinite-slider.gif" alt="GlitchAndGrit Split Slider demo" width="100%"></a><br><b><a href="components/glitchandgrit-infinite-slider">GlitchAndGrit Split Slider</a></b> <sub>static</sub><br>An infinite slider split in half, each side moving the opposite way.</td>
<td width="50%" valign="top"><a href="components/opera"><img src="assets/gifs/opera.gif" alt="Opera demo" width="100%"></a><br><b><a href="components/opera">Opera</a></b> <sub>static</sub><br>Choose a box or seat in a 3D opera house, glide down into it, take your ticket and raise the curtain.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/sleepless"><img src="assets/gifs/sleepless.gif" alt="Sleepless demo" width="100%"></a><br><b><a href="components/sleepless">Sleepless</a></b> <sub>static</sub><br>A cut block of a city you turn like a clock; one full turn is a day, and a click dives into the street.</td>
<td width="50%" valign="top"><a href="components/gallery"><img src="assets/gifs/gallery.gif" alt="3D Orb Gallery demo" width="100%"></a><br><b><a href="components/gallery">3D Orb Gallery</a></b> <sub>Vite</sub><br>A draggable globe of images that always face you.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/infinite-3d-tunnel"><img src="assets/gifs/infinite-3d-tunnel.gif" alt="Infinite 3D Tunnel demo" width="100%"></a><br><b><a href="components/infinite-3d-tunnel">Infinite 3D Tunnel</a></b> <sub>Vite</sub><br>Scroll through an endless tunnel of images flying past.</td>
<td width="50%" valign="top"><a href="components/infinite-slider"><img src="assets/gifs/infinite-slider.gif" alt="Infinite 3D Slider demo" width="100%"></a><br><b><a href="components/infinite-slider">Infinite 3D Slider</a></b> <sub>Vite</sub><br>Cards fly past the camera while the next arrives from depth.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/oryzo"><img src="assets/gifs/oryzo.gif" alt="Oryzo Lens Slider demo" width="100%"></a><br><b><a href="components/oryzo">Oryzo Lens Slider</a></b> <sub>Vite</sub><br>A fixed centre frame swaps images as thumbnails track alongside.</td>
</tr>
</table>


## Hover and cursor effects

<table>
<tr>
<td width="50%" valign="top"><a href="components/aardvarkbookclub-hover-effect"><img src="assets/gifs/aardvarkbookclub-hover-effect.gif" alt="AardvarkBookClub Hover List demo" width="100%"></a><br><b><a href="components/aardvarkbookclub-hover-effect">AardvarkBookClub Hover List</a></b> <sub>Vite</sub><br>Words switch to handwriting while photo cards float in behind.</td>
<td width="50%" valign="top"><a href="components/grid-deformation-effect"><img src="assets/gifs/grid-deformation-effect.gif" alt="Grid Deformation demo" width="100%"></a><br><b><a href="components/grid-deformation-effect">Grid Deformation</a></b> <sub>Vite</sub><br>Fast cursor movement smears a hero video through a pixel grid.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/interactive-ascii-footer-hover"><img src="assets/gifs/interactive-ascii-footer-hover.gif" alt="Interactive ASCII Footer demo" width="100%"></a><br><b><a href="components/interactive-ascii-footer-hover">Interactive ASCII Footer</a></b> <sub>Vite</sub><br>An ASCII wordmark that dodges the cursor and scatters on click.</td>
<td width="50%" valign="top"><a href="components/magnetic-marquee"><img src="assets/gifs/magnetic-marquee.gif" alt="Magnetic Marquee demo" width="100%"></a><br><b><a href="components/magnetic-marquee">Magnetic Marquee</a></b> <sub>static</sub><br>An endless poster strip that follows the cursor through the text.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/otsuka-3d-cards"><img src="assets/gifs/otsuka-3d-cards.gif" alt="Otsuka 3D Cards demo" width="100%"></a><br><b><a href="components/otsuka-3d-cards">Otsuka 3D Cards</a></b> <sub>Vite</sub><br>Product cards are real cubes that tumble on hover.</td>
<td width="50%" valign="top"><a href="components/zentry-hover-animation"><img src="assets/gifs/zentry-hover-animation.gif" alt="Zentry Hover demo" width="100%"></a><br><b><a href="components/zentry-hover-animation">Zentry Hover</a></b> <sub>Vite</sub><br>Small dots in the text inflate into tilting image cards.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/ascii-logo-interactive-grid"><img src="assets/gifs/ascii-logo-interactive-grid.gif" alt="Interactive ASCII Logo demo" width="100%"></a><br><b><a href="components/ascii-logo-interactive-grid">Interactive ASCII Logo</a></b> <sub>Vite</sub><br>A logo drawn in ASCII cells that scatter and scramble around the cursor.</td>
<td width="50%" valign="top"><a href="components/confetti-burst"><img src="assets/gifs/confetti-burst.gif" alt="Confetti Burst demo" width="100%"></a><br><b><a href="components/confetti-burst">Confetti Burst</a></b> <sub>Vite</sub><br>Hovering the logo throws a burst of confetti.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/cursor-driven-material-spotlight"><img src="assets/gifs/cursor-driven-material-spotlight.gif" alt="Material Spotlight demo" width="100%"></a><br><b><a href="components/cursor-driven-material-spotlight">Material Spotlight</a></b> <sub>Vite</sub><br>The cursor lights up a second, glossy material on a 3D form.</td>
<td width="50%" valign="top"><a href="components/fluid-cursor-trail"><img src="assets/gifs/fluid-cursor-trail.gif" alt="Fluid Cursor Trail demo" width="100%"></a><br><b><a href="components/fluid-cursor-trail">Fluid Cursor Trail</a></b> <sub>Vite</sub><br>A liquid trail follows the cursor and inverts what it covers.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/flock"><img src="assets/gifs/flock.gif" alt="Image Flock demo" width="100%"></a><br><b><a href="components/flock">Image Flock</a></b> <sub>Vite</sub><br>A flock of images gathers around the cursor.</td>
<td width="50%" valign="top"><a href="components/mosaic"><img src="assets/gifs/mosaic.gif" alt="Mosaic Hover demo" width="100%"></a><br><b><a href="components/mosaic">Mosaic Hover</a></b> <sub>Vite</sub><br>A photo breaks into rounded tiles around the cursor.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/pocket"><img src="assets/gifs/pocket.gif" alt="Pocket demo" width="100%"></a><br><b><a href="components/pocket">Pocket</a></b> <sub>static</sub><br>Three island worlds you touch to burn, bloom or freeze into their other side; click to flip the whole page.</td>
<td width="50%" valign="top"><a href="components/touch-grass"><img src="assets/gifs/touch-grass.gif" alt="Touch Grass demo" width="100%"></a><br><b><a href="components/touch-grass">Touch Grass</a></b> <sub>static</sub><br>Reach through a glowing desk window into a meadow; your hand turns to glass and parts the grass.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/sticker"><img src="assets/gifs/sticker.gif" alt="Sticker Trail demo" width="100%"></a><br><b><a href="components/sticker">Sticker Trail</a></b> <sub>Next.js</sub><br>Moving the cursor flings stickers in its direction.</td>
<td width="50%" valign="top"><a href="components/weight-hover"><img src="assets/gifs/weight-hover.gif" alt="Font-Weight Hover demo" width="100%"></a><br><b><a href="components/weight-hover">Font-Weight Hover</a></b> <sub>Vite</sub><br>Letters near the cursor lose weight and turn serif.</td>
</tr>
</table>


## Menus and footers

<table>
<tr>
<td width="50%" valign="top"><a href="components/decathlon-analog-bloom-menu"><img src="assets/gifs/decathlon-analog-bloom-menu.gif" alt="Analog Bloom Menu demo" width="100%"></a><br><b><a href="components/decathlon-analog-bloom-menu">Analog Bloom Menu</a></b> <sub>Vite</sub><br>A cassette deck slides up and fires out tapes as menu items.</td>
<td width="50%" valign="top"><a href="components/forgeautomotive-menu"><img src="assets/gifs/forgeautomotive-menu.gif" alt="ForgeAutomotive Menu demo" width="100%"></a><br><b><a href="components/forgeautomotive-menu">ForgeAutomotive Menu</a></b> <sub>Vite</sub><br>The page tips away in 3D to reveal a menu with rolling letters.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/lukebaffait-animated-footer"><img src="assets/gifs/lukebaffait-animated-footer.gif" alt="LukeBaffait Footer demo" width="100%"></a><br><b><a href="components/lukebaffait-animated-footer">LukeBaffait Footer</a></b> <sub>static</sub><br>A footer revealed under the page, with two ASCII hands that light up.</td>
<td width="50%" valign="top"><a href="components/offcanvas-menu"><img src="assets/gifs/offcanvas-menu.gif" alt="Off-Canvas Menu demo" width="100%"></a><br><b><a href="components/offcanvas-menu">Off-Canvas Menu</a></b> <sub>Vite</sub><br>The page drops down to uncover the menu above it.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/squiggle-curtain-menu"><img src="assets/gifs/squiggle-curtain-menu.gif" alt="Squiggle Curtain Menu demo" width="100%"></a><br><b><a href="components/squiggle-curtain-menu">Squiggle Curtain Menu</a></b> <sub>Vite</sub><br>A wavy curtain drops over the page to reveal a menu with ink-line links. React, TypeScript and Tailwind.</td>
<td width="50%" valign="top"><a href="components/wearecasey-menu"><img src="assets/gifs/wearecasey-menu.gif" alt="WeAreCasey Menu demo" width="100%"></a><br><b><a href="components/wearecasey-menu">WeAreCasey Menu</a></b> <sub>Vite</sub><br>Menu words type themselves open from their first letter.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/fullscreen-svg-menu"><img src="assets/gifs/fullscreen-svg-menu.gif" alt="Fullscreen SVG Menu demo" width="100%"></a><br><b><a href="components/fullscreen-svg-menu">Fullscreen SVG Menu</a></b> <sub>Vite</sub><br>A menu that unfolds across the screen with an SVG clip path.</td>
<td width="50%" valign="top"><a href="components/oscuro-production-menu"><img src="assets/gifs/oscuro-production-menu.gif" alt="Oscuro Production Menu demo" width="100%"></a><br><b><a href="components/oscuro-production-menu">Oscuro Production Menu</a></b> <sub>Vite</sub><br>An editorial fullscreen menu revealed in layered wipes.</td>
</tr>
</table>


## Landing page reveals

<table>
<tr>
<td width="50%" valign="top"><a href="components/ascii-image-reveal"><img src="assets/gifs/ascii-image-reveal.gif" alt="ASCII Image Reveal demo" width="100%"></a><br><b><a href="components/ascii-image-reveal">ASCII Image Reveal</a></b> <sub>Vite</sub><br>A gallery scrambles through ASCII characters on load, then resolves into images.</td>
<td width="50%" valign="top"><a href="components/buckssauce-landing-page-reveal"><img src="assets/gifs/buckssauce-landing-page-reveal.gif" alt="BucksSauce Reveal demo" width="100%"></a><br><b><a href="components/buckssauce-landing-page-reveal">BucksSauce Reveal</a></b> <sub>Vite</sub><br>Colour rings and flying food lead into the hero.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/gsap-hero-loading-page-review"><img src="assets/gifs/gsap-hero-loading-page-review.gif" alt="GoodFella Reveal demo" width="100%"></a><br><b><a href="components/gsap-hero-loading-page-review">GoodFella Reveal</a></b> <sub>Vite</sub><br>A preloader wipes away to a hero drawn in ASCII.</td>
<td width="50%" valign="top"><a href="components/livespot360-landing-page-reveal"><img src="assets/gifs/livespot360-landing-page-reveal.gif" alt="Underlume Reveal demo" width="100%"></a><br><b><a href="components/livespot360-landing-page-reveal">Underlume Reveal</a></b> <sub>static</sub><br>A counter and image strip expand into a fullscreen hero.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/outfit-landing-page-reveal"><img src="assets/gifs/outfit-landing-page-reveal.gif" alt="Outfit Reveal demo" width="100%"></a><br><b><a href="components/outfit-landing-page-reveal">Outfit Reveal</a></b> <sub>static</sub><br>A stack of images builds up, then resolves into the headline.</td>
<td width="50%" valign="top"><a href="components/voltites-landing-page-reveal"><img src="assets/gifs/voltites-landing-page-reveal.gif" alt="Voltlites Tile Reveal demo" width="100%"></a><br><b><a href="components/voltites-landing-page-reveal">Voltlites Tile Reveal</a></b> <sub>Vite</sub><br>A wall of tiles fills up, then collapses to show the hero.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/gradient-card-trail"><img src="assets/gifs/gradient-card-trail.gif" alt="Gradient Card Trail demo" width="100%"></a><br><b><a href="components/gradient-card-trail">Gradient Card Trail</a></b> <sub>Vite</sub><br>A bouncing card drags a rainbow of copies behind it.</td>
<td width="50%" valign="top"><a href="components/osply"><img src="assets/gifs/osply.gif" alt="OSPLY Reveal demo" width="100%"></a><br><b><a href="components/osply">OSPLY Reveal</a></b> <sub>Vite</sub><br>A counter opens onto a bulging WebGL strip of images.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/preloader-landing-reveal"><img src="assets/gifs/preloader-landing-reveal.gif" alt="Preloader Landing Reveal demo" width="100%"></a><br><b><a href="components/preloader-landing-reveal">Preloader Landing Reveal</a></b> <sub>Vite</sub><br>A terminal-style preloader you click through to reveal the hero.</td>
<td width="50%" valign="top"><a href="components/realevate-landing-page"><img src="assets/gifs/realevate-landing-page.gif" alt="Realevate Reveal demo" width="100%"></a><br><b><a href="components/realevate-landing-page">Realevate Reveal</a></b> <sub>Vite</sub><br>A counter gives way to a running headline and a framed image.</td>
</tr>
</table>


## Page transitions

<table>
<tr>
<td width="50%" valign="top"><a href="components/kaelon-view-transitions"><img src="assets/gifs/kaelon-view-transitions.gif" alt="Kaelon View Transitions demo" width="100%"></a><br><b><a href="components/kaelon-view-transitions">Kaelon View Transitions</a></b> <sub>Next.js</sub><br>Page changes using the browser's View Transition API.</td>
<td width="50%" valign="top"><a href="components/next-clip-mask-page-transition"><img src="assets/gifs/next-clip-mask-page-transition.gif" alt="Clip-Mask Page Transition demo" width="100%"></a><br><b><a href="components/next-clip-mask-page-transition">Clip-Mask Page Transition</a></b> <sub>Next.js</sub><br>The next page opens from a thin slit to the full frame.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="components/obsidianassembly-page-transition"><img src="assets/gifs/obsidianassembly-page-transition.gif" alt="Obsidian Assembly Block Reveal demo" width="100%"></a><br><b><a href="components/obsidianassembly-page-transition">Obsidian Assembly Block Reveal</a></b> <sub>Next.js</sub><br>Cream blocks cover the screen, then peel back on the new page.</td>
</tr>
</table>

## Re-recording the GIFs

```bash
pip install playwright pillow && playwright install chromium
pip install --target tools/ffmpeg imageio-ffmpeg
python tools/record.py <name>     # no name = every component without a GIF
python tools/build_readme.py
```

`tools/record.py` is written for Windows.

All components except Pocket, Touch Grass, Sleepless, Contact, Opera, Squiggle Curtain Menu and Card Deal are based on tutorials by [Codegrid](https://www.youtube.com/@codegrid).

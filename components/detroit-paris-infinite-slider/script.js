const config = {
  totalSlides: 10,
  lerp: 0.075,
  scrollSpeed: 3.5,
  minSize: 0.1,
  growth: 0.25,
  aspect: 1 / 1.25,
  baseline: 0.0,
};

const slider = document.querySelector(".slider");

const growthRatio = Math.exp(config.growth);

const slideCount =
  Math.ceil(Math.log(1 + (growthRatio - 1) / config.minSize) / config.growth) + 4;

const lerp = (start, end, t) => start + (end - start) * t;
const wrap = (value, max) => ((value % max) + max) % max;
const edgeX = (position, width) =>
  (width * config.minSize * (Math.pow(growthRatio, position) - 1)) /
  (growthRatio - 1);

const slides = [];
const slideStreamIndex = [];

for (let i = 0; i < slideCount; i++) {
  const slide = document.createElement("div");
  slide.className = "slide";
  const img = document.createElement("img");
  slide.appendChild(img);
  slider.appendChild(slide);
  slides.push(slide);
  slideStreamIndex.push(i);
}

function setSlideImage(slide, imageNumber) {
  if (slide.dataset.image === String(imageNumber)) return;
  slide.dataset.image = imageNumber;
  slide.querySelector("img").src = `slide-img-${imageNumber}.jpg`;
}

let scroll = 0;
let scrollTarget = 0;

window.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    scrollTarget += (e.deltaY + e.deltaX) * config.scrollSpeed * 0.0014;
  },
  { passive: false }
);

let lastTouchX = null;

window.addEventListener("touchstart", (e) => {
  lastTouchX = e.touches[0].clientX;
});

window.addEventListener(
  "touchmove",
  (e) => {
    if (lastTouchX === null) return;
    const x = e.touches[0].clientX;
    scrollTarget += (lastTouchX - x) * config.scrollSpeed * 0.004;
    lastTouchX = x;
  },
  { passive: true }
);

window.addEventListener("touchend", () => {
  lastTouchX = null;
});

let lastPointerX = null;

window.addEventListener("pointerdown", (e) => {
  lastPointerX = e.clientX;
  e.target.setPointerCapture?.(e.pointerId);
});

window.addEventListener("pointermove", (e) => {
  if (lastPointerX === null) return;
  scrollTarget += (lastPointerX - e.clientX) * config.scrollSpeed * -0.005;
  lastPointerX = e.clientX;
});

const releasePointer = () => {
  lastPointerX = null;
};

window.addEventListener("pointerup", releasePointer);
window.addEventListener("pointercancel", releasePointer);

function render() {
  scroll += (scrollTarget - scroll) * config.lerp;

  const sliderWidth = slider.clientWidth;
  const sliderHeight = slider.clientHeight;
  const baselineOffset = sliderHeight * config.baseline;

  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    let streamIndex = slideStreamIndex[i];

    while (streamIndex - scroll < -1) streamIndex += slideCount;
    while (streamIndex - scroll > slideCount - 1) streamIndex -= slideCount;

    slideStreamIndex[i] = streamIndex;

    const position = streamIndex - scroll;

    const left = Math.round(edgeX(position, sliderWidth));
    const right = Math.round(edgeX(position + 1, sliderWidth));
    const width = right - left;
    const height = width / config.aspect;

    setSlideImage(slide, wrap(streamIndex, config.totalSlides) + 1);

    slide.style.width = `${width}px`;
    slide.style.height = `${height}px`;
    slide.style.zIndex = Math.round(right);
    slide.style.transform = `translate(${left}px, ${-baselineOffset}px)`;
  }

  requestAnimationFrame(render);
}

render();

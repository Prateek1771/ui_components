import gsap from "gsap";
import Lenis from "lenis";

const config = {
  slideCount: 6,
  slideMoveDistance: 1,
  slideHoldDistance: 0.25,
  slideEase: "power2.inOut",
  imageAspectRatio: 0.75,
  thumbnailScale: 0.35,
  thumbnailGap: 12,
  frameGutter: 15,
  entryScale: 0.25,
  entryRotation: 5,
};

const slideEase = gsap.parseEase(config.slideEase);

const slideFrame = document.querySelector(".slide-frame");
const slideWindow = document.querySelector(".slide-window");
const pastThumbnailsContainer = document.querySelector(".past-thumbnails");
const upcomingThumbnailsContainer = document.querySelector(
  ".upcoming-thumbnails",
);
const scrollSpacer = document.querySelector(".scroll-spacer");

const pastThumbnails = [];
const upcomingThumbnails = [];
const slides = [];
const slideImages = [];

function createImageElement(className, src) {
  const element = document.createElement("div");
  element.className = className;

  const image = document.createElement("img");
  image.src = src;
  image.alt = "";

  element.appendChild(image);

  return element;
}

for (let i = 1; i <= config.slideCount; i++) {
  const src = `/img${i}.jpg`;

  const pastThumbnail = createImageElement("thumbnail", src);
  const upcomingThumbnail = createImageElement("thumbnail", src);
  const slide = createImageElement("slide", src);

  pastThumbnailsContainer.appendChild(pastThumbnail);
  upcomingThumbnailsContainer.appendChild(upcomingThumbnail);
  slideWindow.appendChild(slide);

  pastThumbnails.push(pastThumbnail);
  upcomingThumbnails.push(upcomingThumbnail);
  slides.push(slide);
  slideImages.push(slide.querySelector("img"));
}

let layout = {};

function updateLayout() {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  const frameHeight = Math.round(
    Math.min(
      viewportHeight * 0.87,
      (viewportWidth * 0.8) / config.imageAspectRatio,
    ),
  );

  const frameWidth = Math.round(frameHeight * config.imageAspectRatio);
  const thumbnailHeight = frameHeight * config.thumbnailScale;
  const thumbnailWidth = thumbnailHeight * config.imageAspectRatio;
  const thumbnailAreaWidth =
    (viewportWidth - frameWidth) / 2 - config.frameGutter + config.thumbnailGap;

  slideFrame.style.width = `${frameWidth}px`;
  slideFrame.style.height = `${frameHeight}px`;
  slideFrame.style.left = `${Math.round((viewportWidth - frameWidth) / 2)}px`;
  slideFrame.style.top = `${Math.round((viewportHeight - frameHeight) / 2)}px`;

  pastThumbnailsContainer.style.width = `${thumbnailAreaWidth}px`;
  upcomingThumbnailsContainer.style.width = `${thumbnailAreaWidth}px`;

  [...pastThumbnails, ...upcomingThumbnails].forEach((thumbnail) => {
    thumbnail.style.width = `${thumbnailWidth}px`;
    thumbnail.style.height = `${thumbnailHeight}px`;
  });

  const moveDistance = viewportHeight * config.slideMoveDistance;
  const holdDistance = viewportHeight * config.slideHoldDistance;
  const totalScrollDistance =
    (config.slideCount - 1) * moveDistance +
    (config.slideCount - 2) * holdDistance;

  scrollSpacer.style.height = `${totalScrollDistance + viewportHeight}px`;

  layout = {
    moveDistance,
    stepDistance: moveDistance + holdDistance,
    thumbnailAreaWidth,
    thumbnailWidth,
    thumbnailSpacing: thumbnailWidth + config.thumbnailGap,
    slideWidth: slideWindow.clientWidth,
  };
}

function getSlideProgress(scrollPosition) {
  const slideIndex = Math.floor(scrollPosition / layout.stepDistance);
  const scrollInsideStep = scrollPosition - slideIndex * layout.stepDistance;
  const moveProgress = gsap.utils.clamp(
    0,
    1,
    scrollInsideStep / layout.moveDistance,
  );

  return Math.min(slideIndex + slideEase(moveProgress), config.slideCount - 1);
}

function updateSlider(scrollPosition) {
  const slideProgress = getSlideProgress(scrollPosition);

  slides.forEach((slide, index) => {
    const offset = index - slideProgress;
    const entryProgress = gsap.utils.clamp(0, 1, offset);

    const pastThumbnailX =
      layout.thumbnailAreaWidth + offset * layout.thumbnailSpacing;
    const upcomingThumbnailX =
      offset * layout.thumbnailSpacing - layout.thumbnailWidth;

    pastThumbnails[index].style.transform = `translate3d(${pastThumbnailX}px, -50%, 0)`;
    upcomingThumbnails[index].style.transform = `translate3d(${upcomingThumbnailX}px, -50%, 0)`;

    slide.style.transform = `translate3d(${offset * layout.slideWidth}px, 0, 0)`;
    slide.style.opacity = Math.abs(offset) < 1 ? 1 : 0;

    const imageScale = 1 + config.entryScale * entryProgress;
    const imageRotation = config.entryRotation * entryProgress;

    slideImages[index].style.transform = `scale(${imageScale}) rotate(${imageRotation}deg)`;
  });
}

const lenis = new Lenis();

lenis.on("scroll", ({ scroll }) => updateSlider(scroll));

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

updateLayout();
updateSlider(lenis.scroll);

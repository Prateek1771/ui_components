import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

const frontLayer = document.querySelector(".flip-layer-front");
const backLayer = document.querySelector(".flip-layer-back");
const frontImage = frontLayer.querySelector("img");
const backImage = backLayer.querySelector("img");

const pinLength = 5;
const riseEnd = 0.35;
const maskStartScale = 0.45;
const maskFlipGrowth = 1.05;
const perspectiveRatio = 1.5;
const frontImageStartScale = 1.25;
const backImageStartScale = 1.25;

const riseEase = gsap.parseEase("power2.out");
const flipEase = gsap.parseEase("power1.inOut");
const clamp = gsap.utils.clamp(0, 1);
const interpolate = gsap.utils.interpolate;

const viewportWidth = window.innerWidth;
const viewportHeight = window.innerHeight;
const cardWidth = Math.max(viewportWidth * 0.195, 180);
const cardHeight = cardWidth * 1.5;
const frontLayerWidth = cardWidth * maskFlipGrowth;
const frontLayerHeight = cardHeight * maskFlipGrowth;

gsap.set(frontLayer, {
  width: frontLayerWidth,
  height: frontLayerHeight,
  xPercent: -50,
  yPercent: -50,
});

const maskCorners = [
  { directionX: -1, directionY: -1 },
  { directionX: 1, directionY: -1 },
  { directionX: 1, directionY: 1 },
  { directionX: -1, directionY: 1 },
];

ScrollTrigger.create({
  trigger: ".flip-section",
  start: "top top",
  end: `+=${viewportHeight * pinLength}`,
  pin: true,
  onUpdate: ({ progress }) => {
    const riseProgress = riseEase(clamp(progress / riseEnd));
    const flipProgress = flipEase(clamp((progress - riseEnd) / (1 - riseEnd)));

    const flipFirstHalfProgress = clamp(flipProgress * 2);
    const flipSecondHalfProgress = clamp(flipProgress * 2 - 1);

    const maskScale =
      interpolate(maskStartScale, 1, riseProgress) *
      interpolate(1, maskFlipGrowth, flipFirstHalfProgress);

    const halfMaskWidth =
      interpolate(cardWidth * maskScale, viewportWidth, flipSecondHalfProgress) /
      2;

    const halfMaskHeight =
      interpolate(
        cardHeight * maskScale,
        viewportHeight,
        flipSecondHalfProgress,
      ) / 2;

    const rotation = flipProgress * Math.PI;
    const cosine = Math.cos(rotation);
    const sine = Math.sin(rotation);
    const perspective = halfMaskWidth * 2 * perspectiveRatio;

    const projectedCorners = maskCorners.map(({ directionX, directionY }) => {
      const cornerX = directionX * halfMaskWidth;
      const depthScale = perspective / (perspective + cornerX * sine);

      return {
        x: cornerX * cosine * depthScale,
        y: directionY * halfMaskHeight * depthScale,
      };
    });

    const nearEdgeScale = perspective / (perspective - halfMaskWidth * sine);
    const showFront = flipProgress < 0.5;

    gsap.set(frontLayer, {
      visibility: showFront ? "visible" : "hidden",
      y: (1 - riseProgress) * (viewportHeight / 2 + frontLayerHeight / 2),
      clipPath: `polygon(${projectedCorners
        .map(
          ({ x, y }) =>
            `${x + frontLayerWidth / 2}px ${y + frontLayerHeight / 2}px`,
        )
        .join(", ")})`,
    });

    gsap.set(backLayer, {
      visibility: showFront ? "hidden" : "visible",
      clipPath: `polygon(${projectedCorners
        .map(
          ({ x, y }) =>
            `${x + viewportWidth / 2}px ${y + viewportHeight / 2}px`,
        )
        .join(", ")})`,
    });

    gsap.set(frontImage, {
      scale: interpolate(frontImageStartScale, 1, riseProgress) * nearEdgeScale,
    });

    gsap.set(backImage, {
      scale: interpolate(backImageStartScale, 1, flipSecondHalfProgress),
    });
  },
});

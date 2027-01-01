import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import CustomEase from "gsap/CustomEase";

gsap.registerPlugin(SplitText, CustomEase);

CustomEase.create("hop", "0.9, 0, 0.1, 1");
CustomEase.create("glide", "0.8, 0, 0.2, 1");

document.addEventListener("DOMContentLoaded", () => {
  let preloaderComplete = false;

  const preloaderParagraphs = document.querySelectorAll(".preloader .pb-row p");
  const preloaderBtn = document.querySelector(".preloader-btn");
  const trackCircle = document.querySelector(".svg-strokes .track");
  const progressCircle = document.querySelector(".svg-strokes .progress");
  const svgStrokes = document.querySelector(".svg-strokes svg");

  const svgPathLength = trackCircle.getTotalLength();

  gsap.set([trackCircle, progressCircle], {
    strokeDasharray: svgPathLength,
    strokeDashoffset: svgPathLength,
  });

  preloaderParagraphs.forEach((p) => {
    SplitText.create(p, {
      type: "lines",
      mask: "lines",
      linesClass: "line",
    });
  });

  SplitText.create("#label", {
    type: "lines",
    mask: "lines",
    linesClass: "line",
  });

  SplitText.create(".hero h1", {
    type: "words",
    mask: "words",
    wordsClass: "word",
  });

  const introTl = gsap.timeline({ delay: 1 });

  introTl.to(".preloader .pb-row .line", {
    y: "0%",
    duration: 1,
    ease: "power3.out",
    stagger: 0.05,
  });

  introTl.to(
    trackCircle,
    {
      strokeDashoffset: 0,
      duration: 2,
      ease: "hop",
    },
    0
  );

  introTl.to(
    svgStrokes,
    {
      rotation: 270,
      duration: 2,
      ease: "hop",
    },
    0
  );

  const progressStops = [0.2, 0.25, 0.85, 1].map((base, i) => {
    if (i === 3) return 1;
    return base + (Math.random() - 0.5) * 0.1;
  });

  progressStops.forEach((stop, i) => {
    introTl.to(progressCircle, {
      strokeDashoffset: svgPathLength - svgPathLength * stop,
      duration: 0.75,
      ease: "glide",
      delay: i === 0 ? 0.3 : 0.3 + Math.random() * 0.2,
    });
  });

  introTl.to(
    ".pbpc-logo",
    {
      opacity: 0,
      duration: 0.35,
      ease: "power1.out",
    },
    "-=0.25"
  );

  introTl.to(
    ".preloader-btn",
    {
      scale: 0.9,
      duration: 0.5,
      ease: "power2.out",
    },
    "-=0.1"
  );

  introTl.to(
    "#label .line",
    {
      y: "0%",
      duration: 0.75,
      ease: "power3.out",
      onComplete: () => {
        preloaderComplete = true;
      },
    },
    "-=0.75"
  );

  preloaderBtn.addEventListener("click", () => {
    if (!preloaderComplete) return;
    preloaderComplete = false;

    const exitTl = gsap.timeline();

    exitTl.to(".preloader", {
      scale: 0.9,
      duration: 0.75,
      ease: "power2.inOut",
    });

    exitTl.to(
      [trackCircle, progressCircle],
      {
        strokeDashoffset: -svgPathLength,
        duration: 0.75,
        ease: "power2.inOut",
      },
      "<"
    );

    exitTl.to(
      "#label .line",
      {
        y: "-100%",
        duration: 0.5,
        ease: "power2.inOut",
      },
      "<"
    );

    exitTl.to(
      "#outro-label",
      {
        opacity: 1,
        duration: 0.5,
        ease: "power2.inOut",
      },
      "-=0.35"
    );

    exitTl.to(
      ".preloader",
      {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
        duration: 1.5,
        ease: "hop",
      },
      "-=0.25"
    );

    exitTl.to(
      ".preloader-revealer",
      {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
        duration: 1.5,
        ease: "hop",
        onComplete: () => {
          gsap.set(".preloader", { display: "none" });
        },
      },
      "-=1.45"
    );

    exitTl.to(".hero", {
      scale: 1,
      duration: 1.25,
      ease: "hop",
    });

    exitTl.to(
      ".hero h1 .word",
      {
        y: "0%",
        duration: 1,
        ease: "glide",
        stagger: 0.05,
      },
      "-=1.75"
    );
  });
});

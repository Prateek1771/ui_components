import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(CustomEase, SplitText);
  CustomEase.create("hop", "0.8, 0, 0.2, 1");

  const splitText = (selector, type, className) => {
    return SplitText.create(selector, {
      type: type,
      [`${type}Class`]: `c${className}`,
      mask: type,
    });
  };

  splitText(
    ".nav-item:not(:nth-child(2)) a, .hero-copy > p, .footer p",
    "lines",
    "line",
  );

  const counterColumns = document.querySelectorAll(".digit-col");

  counterColumns.forEach((column) => {
    for (let digit = 0; digit <= 9; digit++) {
      const digitElement = document.createElement("span");
      digitElement.textContent = digit;
      column.appendChild(digitElement);
    }
  });

  const digitHeight = counterColumns[0]
    .querySelector("span")
    .getBoundingClientRect().height;

  const animateCounterTo = (value) => {
    const tens = Math.floor(value / 10);
    const ones = value % 10;

    gsap.to(counterColumns[0], {
      y: -tens * digitHeight,
      duration: 0.75,
      ease: "hop",
    });

    gsap.to(counterColumns[1], {
      y: -ones * digitHeight,
      duration: 0.75,
      ease: "hop",
    });
  };

  gsap.delayedCall(1, () => animateCounterTo(27));
  gsap.delayedCall(1.75, () => animateCounterTo(42));
  gsap.delayedCall(2.5, () => animateCounterTo(68));
  gsap.delayedCall(3.25, () => animateCounterTo(99));

  const marqueeTrack = document.querySelector(".marquee-track");
  const marqueeItemWidth = marqueeTrack.querySelector("h1").offsetWidth;

  gsap.to(marqueeTrack, {
    x: -marqueeItemWidth,
    duration: 7.5,
    ease: "none",
    repeat: -1,
  });

  // reconstructed: the reveal timeline's own code was never legible in the sampled frames.
  // The transcribed file shows a `tl` used by the .hero-img block below, and CSS that starts
  // the overlay closed, the split lines pushed down and the copy at opacity 0.
  const tl = gsap.timeline({ delay: 4 });

  tl.to(
    ".hero-overlay",
    {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1.5,
      ease: "hop",
    },
    0,
  )
    .to(
      ".nav-item img",
      { y: 0, duration: 1, ease: "hop" },
      0.25,
    )
    .to(
      ".marquee-track h1",
      { y: 0, duration: 1.2, stagger: 0.12, ease: "hop" },
      0.3,
    )
    .to(
      ".line",
      { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: "hop" },
      0.6,
    )
    .to(".hero-copy > p", { opacity: 1, duration: 0.6, ease: "hop" }, 0.6);

  document.querySelectorAll(".hero-img").forEach((heroImage, index) => {
    const startTime = 2.2 + index * 0.5;

    tl.to(
      heroImage,
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "hop",
      },
      startTime,
    );

    tl.to(
      heroImage.querySelector("img"),
      {
        scale: 1,
        duration: 1.5,
        ease: "hop",
      },
      startTime,
    );
  });
});

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

document.fonts.ready.then(() => {
  const navLinks = SplitText.create(".nav-items a", {
    type: "words",
    wordsClass: "nav-word",
  });

  const heading = SplitText.create(".hero-header h1", {
    type: "words,chars",
    wordsClass: "word",
    charsClass: "char",
  });

  const footerText = SplitText.create(".hero-footer p", {
    type: "lines",
    linesClass: "footer-line",
  });

  gsap.set(navLinks.words, { yPercent: 120 });
  gsap.set(heading.chars, { y: "110%", opacity: 0, scale: 1.2 });
  gsap.set(footerText.lines, { yPercent: 120 });

  const items = gsap.utils.toArray(".item");
  const floatingTweens = [];

  const itemTargets = [
    { x: "-32vw", y: "-22vh", rotation: -18 },
    { x: "30vw", y: "-26vh", rotation: 14 },
    { x: "-26vw", y: "20vh", rotation: 10 },
    { x: "28vw", y: "18vh", rotation: -12 },
  ];

  const itemExits = [
    { x: "-60vw", y: "-60vh", rotation: -45 },
    { x: "60vw", y: "-55vh", rotation: 40 },
    { x: "-55vw", y: "55vh", rotation: 35 },
    { x: "58vw", y: "60vh", rotation: -40 },
  ];

  const tl = gsap.timeline({ delay: 0.5 });

  tl.to(".preloader-revealer-1", {
    clipPath: "circle(150% at 50% 50%)",
    duration: 1.25,
    ease: "power3.inOut",
  });

  tl.to(
    ".preloader-revealer-2",
    {
      clipPath: "circle(150% at 50% 50%)",
      duration: 1.25,
      ease: "power3.inOut",
    },
    "-=1",
  );

  tl.to(
    ".preloader-revealer-3",
    {
      clipPath: "circle(150% at 50% 50%)",
      duration: 1.25,
      ease: "power3.inOut",
    },
    "-=1",
  );

  tl.to(
    ".preloader-revealer-4",
    {
      clipPath: "circle(150% at 50% 50%)",
      duration: 1.25,
      ease: "power3.inOut",
    },
    "-=1",
  );

  items.forEach((item, i) => {
    const target = itemTargets[i];
    const image = item.querySelector("img");

    tl.to(
      item,
      {
        x: target.x,
        y: target.y,
        scale: 1,
        rotation: target.rotation,
        duration: 1,
        ease: "power3.out",
        onStart: () => {
          floatingTweens[i] = gsap.to(image, {
            y: gsap.utils.random(-15, -25),
            duration: gsap.utils.random(1.5, 2.5),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: gsap.utils.random(0, 0.5),
          });
        },
      },
      i === 0 ? "-=0.55" : "<0.075",
    );
  });

  tl.to(
    ".preloader-logo",
    { scale: 1, opacity: 1, duration: 1, ease: "power3.out" },
    "<",
  );

  tl.set(".preloader-bg", { display: "none" });

  tl.to({}, { duration: 1 });

  tl.add(() => floatingTweens.forEach((tween) => tween.kill()));

  items.forEach((item, i) => {
    const exit = itemExits[i];

    tl.to(
      item,
      {
        x: exit.x,
        y: exit.y,
        scale: 2.5,
        rotation: exit.rotation,
        duration: 0.75,
        ease: "power2.in",
      },
      i === 0 ? ">" : "<0.075",
    );
  });

  tl.to(
    ".preloader-logo",
    { y: "-120vh", scale: 2.5, duration: 0.75, ease: "power2.in" },
    "<",
  );

  tl.to(
    ".nav-logo img",
    { scale: 1, duration: 0.75, ease: "power3.out" },
    "-=0.4",
  );

  tl.to(
    navLinks.words,
    { yPercent: 0, duration: 0.75, stagger: 0.05, ease: "power3.out" },
    "<0.1",
  );

  tl.to(
    heading.chars,
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.5,
      stagger: 0.015,
      ease: "elastic.out(0.75, 0.25)",
    },
    "<0.15",
  );

  tl.to(
    footerText.lines,
    { yPercent: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" },
    "<0.2",
  );

  tl.to(".hero-img-bg", { scale: 1, duration: 1, ease: "power3.out" }, "<0.1");

  tl.to(
    ".hero-img img",
    { y: "-50%", duration: 1, ease: "power3.out" },
    "<0.3",
  );

  tl.set(".preloader", { display: "none" });
});

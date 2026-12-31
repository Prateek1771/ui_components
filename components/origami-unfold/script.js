import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ---------- custom dot cursor ---------- */
const dot = document.querySelector(".cursor-dot");
const dotX = gsap.quickTo(dot, "x", { duration: 0.25, ease: "power2.out" });
const dotY = gsap.quickTo(dot, "y", { duration: 0.25, ease: "power2.out" });
window.addEventListener("pointermove", (e) => {
  dotX(e.clientX);
  dotY(e.clientY);
});

/* ---------- split the headline into folding letters ---------- */
const headline = document.getElementById("headline");
const letters = [];

headline.dataset.text.split("|").forEach((lineText) => {
  const line = document.createElement("span");
  line.className = "line";

  [...lineText].forEach((char) => {
    const letter = document.createElement("span");
    letter.className = "letter";

    const top = document.createElement("span");
    top.className = "half top";
    top.textContent = char === " " ? "\u00A0" : char;

    const bottom = document.createElement("span");
    bottom.className = "half bottom";
    bottom.textContent = char === " " ? "\u00A0" : char;

    letter.append(top, bottom);
    line.appendChild(letter);
    letters.push({ el: letter, top, bottom });
  });

  headline.appendChild(line);
});

/* ---------- the unfold: every letter starts folded shut ---------- */
letters.forEach(({ el, bottom }) => {
  gsap.set(el, { rotateX: -62, z: -60, opacity: 0.001 });
  gsap.set(bottom, { rotateX: -96 });
});

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#unfold",
    start: "top top",
    end: () => "+=" + window.innerHeight * 2.4,
    pin: true,
    scrub: 0.7,
    anticipatePin: 1,
  },
});

tl.to(
  letters.map((l) => l.el),
  { rotateX: 0, z: 0, opacity: 1, duration: 1, stagger: 0.045, ease: "power2.out" },
  0
);

tl.to(
  letters.map((l) => l.bottom),
  { rotateX: 0, duration: 1, stagger: 0.045, ease: "power2.out" },
  0
);

/* chromatic aberration fringes settle as the fold flattens */
tl.fromTo(
  headline,
  { textShadow: "4px 0 0 rgba(255,60,60,0.55), -4px 0 0 rgba(40,140,255,0.55)" },
  { textShadow: "0px 0 0 rgba(255,60,60,0), 0px 0 0 rgba(40,140,255,0)", duration: 1.2 },
  0
);

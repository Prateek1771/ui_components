import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stage = document.getElementById("stage");

const cardsData = [
  {
    n: "1", label: "BRANDING", title: "BRANDS",
    desc: "For new companies that need a name, a voice and a first visual language.",
    bg: "#c8ff4d", ink: "#0a0a0a",
  },
  {
    n: "2", label: "REBRANDING", title: "RE-\nBRANDS",
    desc: "For existing brands that need to change perception, reach a new audience or become more distinctive.",
    bg: "#ff2e8b", ink: "#0a0a0a",
  },
  {
    n: "3", label: "WEBSITES", title: "WEB &\nDIGITAL",
    desc: "Websites based on strong concept, structure, copy, clear UX and memorable visual experience.",
    bg: "#6d5bff", ink: "#0a0a0a",
  },
  {
    n: "4", label: "CONTENT", title: "SOCIAL\nCONTENT",
    desc: "Social content, video's and animation that keep the brand moving after launch.",
    bg: "#ff6a3d", ink: "#0a0a0a",
  },
  {
    n: "5", label: "DESIGN PACK", title: "DESIGN\nSUPPORT",
    desc: "For companies that need regular design: social media visuals, presentations, landing pages and other everyday brand materials.",
    bg: "#f2f0ec", ink: "#0a0a0a",
  },
];

const cards = cardsData.map((data) => {
  const card = document.createElement("div");
  card.className = "card";
  card.style.background = data.bg;
  card.style.color = data.ink;
  card.innerHTML = `
    <div class="card-copy">
      <div class="card-top"><span>(${data.n})</span><span>${data.label}</span></div>
      <h3 class="card-title">${data.title.replace(/\n/g, "<br />")}</h3>
      <p class="card-desc">${data.desc}</p>
    </div>
    <div class="card-media"></div>
  `;
  stage.appendChild(card);
  return card;
});

/* the media blocks are placeholders - flat gradients stand in for the video's photography */
const mediaColors = [
  "linear-gradient(140deg,#2b2b2b,#6b6b6b)",
  "linear-gradient(140deg,#1d1d1d,#8a8a8a)",
  "linear-gradient(140deg,#2a1f4d,#8f7bd6)",
  "linear-gradient(140deg,#3a1d16,#e08a5f)",
  "linear-gradient(140deg,#1b1b1b,#9d9d9d)",
];
cards.forEach((c, i) => {
  c.querySelector(".card-media").style.backgroundImage = mediaColors[i];
});

/* ---------- the deal: each card slides in from an alternating side ---------- */
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#deck",
    start: "top top",
    end: () => "+=" + window.innerHeight * (cards.length + 1),
    pin: true,
    scrub: 0.6,
    anticipatePin: 1,
  },
});

cards.forEach((card, i) => {
  const dir = i % 2 === 0 ? -1 : 1;

  gsap.set(card, {
    xPercent: dir * 160,
    yPercent: i * 4,
    rotate: dir * 7,
    scale: 1,
    zIndex: i,
  });

  tl.to(card, {
    xPercent: 0,
    yPercent: i * 3,
    rotate: 0,
    duration: 1,
    ease: "power3.out",
  });

  // once it has landed, the next card pushes it back into the stack
  tl.to(card, {
    yPercent: -2 - i * 1.2,
    scale: 0.955,
    rotate: dir * -0.6,
    duration: 0.6,
    ease: "power2.inOut",
  }, "+=0.15");
});

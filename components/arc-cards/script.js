import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* dot cursor */
const dot = document.querySelector(".cursor-dot");
const dx = gsap.quickTo(dot, "x", { duration: 0.25, ease: "power2.out" });
const dy = gsap.quickTo(dot, "y", { duration: 0.25, ease: "power2.out" });
window.addEventListener("pointermove", (e) => { dx(e.clientX); dy(e.clientY); });

/* cards */
const stage = document.getElementById("stage");
const data = [
  { specimen: "Aa", caption: "Michelangelo Regular. A well-balanced, elegant text face for long documents." },
  { specimen: "Bb", caption: "Italic. Warm and cursive, for titles and pull quotes." },
  { specimen: "Cc", caption: "Bold. Present in every setting, strong through every contour." },
  { specimen: "Dd", caption: "Bold italic. Renaissance polyphony of styles and characters." },
  { specimen: "Ee", caption: "Small caps and figures, drawn to match the roman." },
];

const cards = data.map((d, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-inner">
      <span class="card-index">${String(i + 1).padStart(2, "0")} / ${String(data.length).padStart(2, "0")}</span>
      <span class="card-specimen">${d.specimen}</span>
      <span class="card-caption">${d.caption}</span>
    </div>`;
  stage.appendChild(card);
  return card;
});

/* ---------- the orbit: cards ride an arc, scroll walks the arc ---------- */
const SPACING = 22;   // degrees between cards
const RADIUS = 720;   // arc radius in px

function place(progress) {
  const active = progress * (cards.length - 1);

  cards.forEach((card, i) => {
    const delta = i - active;
    const angle = delta * SPACING;

    const x = Math.sin((angle * Math.PI) / 180) * RADIUS;
    const y = RADIUS - Math.cos((angle * Math.PI) / 180) * RADIUS;

    gsap.set(card, {
      x,
      y: y + 170,
      rotation: angle,
      scale: 1 - Math.min(Math.abs(delta), 3) * 0.08,
      zIndex: 100 - Math.round(Math.abs(delta) * 10),
      opacity: Math.abs(delta) > 2.6 ? 0 : 1,
    });
  });
}

place(0);

const arc = document.getElementById("arc");
let current = 0;

ScrollTrigger.create({
  trigger: arc,
  start: "top top",
  end: () => "+=" + window.innerHeight * 3,
  pin: true,
  scrub: 0.6,
  onUpdate: (self) => {
    current = self.progress;
    place(current);
  },
});

/* ---------- the snap: the last card breaks the arc and goes fullscreen ---------- */
const last = cards[cards.length - 1];

function applySnap(p) {
  if (!last.classList.contains("full")) return;
    const fromW = Math.min(window.innerWidth * 0.34, 420);
    const fromH = Math.min(window.innerHeight * 0.58, 460);
    const w = fromW + (window.innerWidth - fromW) * p;
    const h = fromH + (window.innerHeight - fromH) * p;
    gsap.set(last, {
      position: "fixed",
      left: "50%",
      top: "50%",
      margin: 0,
      width: w,
      height: h,
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 170 * (1 - p),
      rotation: 0,
      scale: 1,
      borderRadius: 8 * (1 - p),
    zIndex: 400,
  });
}

ScrollTrigger.create({
  trigger: ".outro",
  start: "top bottom",
  end: "top top",
  onEnter: () => {
    last.classList.add("full");
    document.body.appendChild(last);
    applySnap(0);
  },
  onUpdate: (self) => applySnap(self.progress),
  onLeaveBack: () => {
    last.classList.remove("full");
    stage.appendChild(last);
    place(current);
  },
});

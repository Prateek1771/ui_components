import gsap from "gsap";

const headline = document.querySelector(".headline");
const media = document.querySelector(".cursor-media");

/* ---------- build the per-letter headline ---------- */
const lines = headline.dataset.text.split("|");
const letters = [];

lines.forEach((lineText) => {
  const line = document.createElement("span");
  line.className = "line";

  [...lineText].forEach((char) => {
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = char === " " ? "\u00A0" : char;

    const serif = document.createElement("span");
    serif.className = "serif";
    serif.textContent = letter.textContent;
    letter.appendChild(serif);

    line.appendChild(letter);
    letters.push({ el: letter, serif, weight: 820, mix: 0, x: 0, y: 0 });
  });

  headline.appendChild(line);
});

/* ---------- measure letter centres ---------- */
function measure() {
  letters.forEach((l) => {
    const r = l.el.getBoundingClientRect();
    l.x = r.left + r.width / 2;
    l.y = r.top + r.height / 2;
  });
}
measure();
window.addEventListener("resize", measure);

/* ---------- pointer state ---------- */
const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
const RADIUS = 190; // px of influence around the cursor
const HEAVY = 820; // resting weight, far from the cursor
const LIGHT = 140; // weight right under the cursor

window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.active = true;
});

window.addEventListener("pointerleave", () => {
  pointer.active = false;
});

/* ---------- cursor-following showreel box ---------- */
const mediaX = gsap.quickTo(media, "x", { duration: 0.55, ease: "power3.out" });
const mediaY = gsap.quickTo(media, "y", { duration: 0.55, ease: "power3.out" });

gsap.set(media, { xPercent: -50, yPercent: -50 });

/* ---------- the weight animation ---------- */
function render() {
  mediaX(pointer.x);
  mediaY(pointer.y);

  letters.forEach((l) => {
    let target = 0;

    if (pointer.active) {
      const dx = pointer.x - l.x;
      const dy = pointer.y - l.y;
      const dist = Math.hypot(dx, dy);
      target = gsap.utils.clamp(0, 1, 1 - dist / RADIUS);
    }

    // ease both the weight and the serif cross-fade
    l.mix += (target - l.mix) * 0.16;
    l.weight += (gsap.utils.mapRange(0, 1, HEAVY, LIGHT, l.mix) - l.weight) * 0.16;

    l.el.style.fontVariationSettings = `"wght" ${l.weight.toFixed(1)}, "wdth" 100`;
    l.serif.style.opacity = (l.mix * 0.92).toFixed(3);
  });
}

gsap.ticker.add(render);

/* the box fades in the first time the pointer moves */
window.addEventListener(
  "pointermove",
  () => gsap.to(media, { opacity: 1, duration: 0.4, overwrite: true }),
  { once: true }
);

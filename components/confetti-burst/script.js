import gsap from "gsap";

const config = {
  count: 20,
  sizeMin: 25,
  sizeMax: 50,
  burst: 850,
  spread: 1000,
  gravity: 2000,
  fadeAfter: 1000,
};

const confettiImages = ["/confetti-dark.png", "/confetti-light.png"];
const activeParticles = [];

function createConfettiParticle(originX, originY) {
  const particle = document.createElement("img");

  const randomIndex = Math.floor(Math.random() * confettiImages.length);
  particle.src = confettiImages[randomIndex];
  particle.className = "confetti-particle";

  const size =
    config.sizeMin + Math.random() * (config.sizeMax - config.sizeMin);
  particle.style.width = size + "px";
  particle.style.height = size + "px";

  document.body.appendChild(particle);

  const horizontalVelocity = (Math.random() - 0.5) * config.spread;
  const verticalVelocity = -(0.5 + Math.random() * 0.5) * config.burst;

  activeParticles.push({
    element: particle,
    posX: originX - size / 2,
    posY: originY - size / 2,
    velocityX: horizontalVelocity,
    velocityY: verticalVelocity,
    angle: Math.random() * 360,
    spinSpeed: (Math.random() - 0.5) * 800,
    totalDistance: 0,
  });
}

function updateParticles() {
  const deltaRatio = gsap.ticker.deltaRatio(60);
  const step = deltaRatio / 60;

  for (let i = activeParticles.length - 1; i >= 0; i--) {
    const particle = activeParticles[i];

    particle.velocityY += config.gravity * step;

    particle.posX += particle.velocityX * step;
    particle.posY += particle.velocityY * step;

    particle.angle += particle.spinSpeed * step;

    particle.totalDistance =
      particle.totalDistance +
      Math.abs(particle.velocityX * step) +
      Math.abs(particle.velocityY * step);

    let opacity = 1;

    if (particle.totalDistance > config.fadeAfter) {
      const fadeProgress = (particle.totalDistance - config.fadeAfter) / 150;
      opacity = Math.max(0, 1 - fadeProgress);
    }

    gsap.set(particle.element, {
      x: particle.posX,
      y: particle.posY,
      rotation: particle.angle,
      opacity: opacity,
    });

    if (opacity <= 0) {
      particle.element.remove();
      activeParticles.splice(i, 1);
    }
  }
}

gsap.ticker.add(updateParticles);

const logoContainer = document.querySelector(".logo-container");

function triggerBurst() {
  const bounds = logoContainer.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;

  for (let i = 0; i < config.count; i++) {
    createConfettiParticle(centerX, centerY);
  }
}

logoContainer.addEventListener("mouseenter", triggerBurst);

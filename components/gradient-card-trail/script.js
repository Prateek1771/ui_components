const config = {
  trailCount: 100,
  speed: 2,
  trailGap: 6,
  trailColors: [
    "#39ff14",
    "#00f0ff",
    "#3d5afe",
    "#b026ff",
    "#ff2bd6",
    "#ff3864",
    "#ff9f1c",
    "#fff200",
  ],
};

const spotlight = document.querySelector(".spotlight");
const card = document.querySelector(".card");
const colors = config.trailColors;

const trailCards = [];

for (let i = 0; i < config.trailCount; i++) {
  const colorStep = (i / (config.trailCount - 1)) * (colors.length - 1);
  const colorIndex = Math.min(Math.floor(colorStep), colors.length - 2);
  const colorBlend = (colorStep - colorIndex) * 100;

  const trailCard = document.createElement("div");
  trailCard.className = "trail-card";
  trailCard.style.backgroundColor = `color-mix(in srgb, ${colors[colorIndex + 1]} ${colorBlend}%, ${colors[colorIndex]})`;

  spotlight.prepend(trailCard);
  trailCards.push(trailCard);
}

const position = {
  x: (spotlight.offsetWidth - card.offsetWidth) / 2,
  y: (spotlight.offsetHeight - card.offsetHeight) / 2,
};
const velocity = { x: config.speed, y: -config.speed };

const framesPerCopy = config.trailGap / config.speed;
const positionHistory = Array.from(
  { length: Math.ceil(config.trailCount * framesPerCopy) + 2 },
  () => ({ ...position }),
);

function moveCard() {
  const maxX = spotlight.offsetWidth - card.offsetWidth;
  const maxY = spotlight.offsetHeight - card.offsetHeight;

  position.x += velocity.x;
  position.y += velocity.y;

  if (position.x <= 0 || position.x >= maxX) velocity.x *= -1;
  if (position.y <= 0 || position.y >= maxY) velocity.y *= -1;

  position.x = Math.min(Math.max(position.x, 0), maxX);
  position.y = Math.min(Math.max(position.y, 0), maxY);

  card.style.transform = `translate(${position.x}px, ${position.y}px)`;

  positionHistory.unshift({ ...position });
  positionHistory.pop();
}

function updateTrail() {
  trailCards.forEach((trailCard, i) => {
    const framesBack = (i + 1) * framesPerCopy;
    const index = Math.floor(framesBack);
    const blend = framesBack - index;

    const newer = positionHistory[index];
    const older = positionHistory[index + 1];

    const x = newer.x + (older.x - newer.x) * blend;
    const y = newer.y + (older.y - newer.y) * blend;

    trailCard.style.transform = `translate(${x}px, ${y}px)`;
  });
}

function animate() {
  moveCard();
  updateTrail();
  requestAnimationFrame(animate);
}

animate();

// Reconstructed head: the video never scrolls to the top of this file, so the
// canvas setup, the config object and the grid helpers below are written to
// match how the transcribed code below uses them. See README.

const canvas = document.createElement("canvas");
canvas.id = "flock";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

const config = {
  cellSize: 150,
  followSpeed: 6,
  driftSpeed: 18,
  maxImageScale: 1,
  reachRatio: 0.34,
  imageCount: 12,
};

let gridStep = 0;
let gridRows = 0;
let gridColumns = 0;
let imageBaseSize = 0;
let cursorReach = 0;

const mousePosition = { x: 0, y: 0 };
const focalPoint = { x: 0, y: 0 };
const loadedImages = [];

function resizeCanvas() {
  const dpr = Math.min(devicePixelRatio, 2);

  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  gridStep = config.cellSize;
  gridRows = Math.ceil(innerHeight / gridStep) + 2;
  gridColumns = Math.ceil(innerWidth / gridStep) + 2;
  imageBaseSize = gridStep;
  cursorReach = Math.max(innerWidth, innerHeight) * config.reachRatio;
}

function imageAtGridPosition(col, row) {
  if (!loadedImages.length) return null;

  const length = loadedImages.length;
  const index = (((col * 7 + row * 13) % length) + length) % length;

  return loadedImages[index];
}

function wrapAround(value, min, max) {
  const range = max - min;
  return (((value - min) % range) + range) % range + min;
}

function cursorInfluence(distanceFromCursor, maxDistance) {
  if (distanceFromCursor >= maxDistance) return 0;
  const normalized = distanceFromCursor / maxDistance;
  const falloff = 1 - normalized * normalized;
  return falloff * falloff;
}

const clusterReveal = { intensity: 0 };

function drawCluster(elapsed, deltaMs) {
  const viewW = innerWidth;
  const viewH = innerHeight;
  const dt = deltaMs / 1000;

  focalPoint.x += (mousePosition.x - focalPoint.x) * dt * config.followSpeed;
  focalPoint.y += (mousePosition.y - focalPoint.y) * dt * config.followSpeed;

  ctx.clearRect(0, 0, viewW, viewH);

  if (!loadedImages.length) return;

  const driftX = elapsed * config.driftSpeed;
  const driftY = elapsed * -config.driftSpeed;

  const wrapMinX = -gridStep;
  const wrapMaxX = viewW + gridStep;
  const wrapMinY = -gridStep;
  const wrapMaxY = viewH + gridStep;

  for (let row = -1; row < gridRows; row++) {
    for (let col = -1; col < gridColumns; col++) {
      const cellX = wrapAround(col * gridStep + driftX, wrapMinX, wrapMaxX);
      const cellY = wrapAround(row * gridStep + driftY, wrapMinY, wrapMaxY);

      const image = imageAtGridPosition(col, row);
      if (!image) continue;

      const aspectRatio = image.naturalWidth / image.naturalHeight;
      const imageWidth =
        aspectRatio >= 1 ? imageBaseSize : imageBaseSize * aspectRatio;
      const imageHeight =
        aspectRatio >= 1 ? imageBaseSize / aspectRatio : imageBaseSize;

      const cellCenterX = cellX + imageBaseSize / 2;
      const cellCenterY = cellY + imageBaseSize / 2;
      const distanceX = cellCenterX - focalPoint.x;
      const distanceY = cellCenterY - focalPoint.y;
      const distanceFromCursor = Math.sqrt(
        distanceX * distanceX + distanceY * distanceY,
      );

      if (distanceFromCursor > cursorReach) continue;

      const imageScale =
        cursorInfluence(distanceFromCursor, cursorReach) *
        config.maxImageScale *
        clusterReveal.intensity;

      if (imageScale < 0.02) continue;

      const scaledWidth = imageWidth * imageScale;
      const scaledHeight = imageHeight * imageScale;

      ctx.drawImage(
        image,
        cellX + (imageBaseSize - scaledWidth) / 2,
        cellY + (imageBaseSize - scaledHeight) / 2,
        scaledWidth,
        scaledHeight,
      );
    }
  }
}

// Reconstructed tail: image loading, pointer tracking and the frame loop.

function loadImages() {
  const sources = Array.from({ length: config.imageCount }, (_, i) => {
    return `/images/img${i + 1}.jpg`;
  });

  sources.forEach((src) => {
    const image = new Image();
    image.src = src;
    image.onload = () => loadedImages.push(image);
  });
}

function trackPointer(event) {
  mousePosition.x = event.clientX;
  mousePosition.y = event.clientY;
}

let startTime = 0;
let lastTime = 0;

function frame(now) {
  if (!startTime) {
    startTime = now;
    lastTime = now;
    focalPoint.x = mousePosition.x;
    focalPoint.y = mousePosition.y;
  }

  const elapsed = (now - startTime) / 1000;
  const deltaMs = Math.min(now - lastTime, 64);
  lastTime = now;

  clusterReveal.intensity += (1 - clusterReveal.intensity) * 0.02;

  drawCluster(elapsed, deltaMs);

  requestAnimationFrame(frame);
}

mousePosition.x = innerWidth / 2;
mousePosition.y = innerHeight / 2;

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", trackPointer);

resizeCanvas();
loadImages();
requestAnimationFrame(frame);

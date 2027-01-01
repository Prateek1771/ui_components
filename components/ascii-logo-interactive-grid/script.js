let CELL_SIZE = 8;
let CELL_GAP = 2;
let CELL_STEP = CELL_SIZE + CELL_GAP;

const GRID_COLOR = "#171717";
const CHAR_COLOR = "#dadada";
const ASCII_CHARS = " .:-=+*#%@&369";
const THRESHOLD = 0.5;

const PUSH_RADIUS = 5;
const PUSH_FORCE = 30;
const SPRING = 0.025;
const DAMPING = 0.5;

const canvas = document.getElementById("grid");
const ctx = canvas.getContext("2d");
const dpr = window.devicePixelRatio || 1;
const logoImg = document.getElementById("source");

let cells = [];
let cols = 0;
let rows = 0;

function setupCanvas() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (width < 768) {
    CELL_SIZE = 6;
    CELL_GAP = 2;
  } else {
    CELL_SIZE = 8;
    CELL_GAP = 2;
  }
  CELL_STEP = CELL_SIZE + CELL_GAP;

  cols = Math.ceil(width / CELL_STEP);
  rows = Math.ceil(height / CELL_STEP);
}

function drawGrid() {
  ctx.fillStyle = GRID_COLOR;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillRect(col * CELL_STEP, row * CELL_STEP, CELL_SIZE, CELL_SIZE);
    }
  }
}

function sampleLogoIntoCells() {
  cells = [];

  const rect = logoImg.getBoundingClientRect();
  const offscreen = document.createElement("canvas");
  const offCtx = offscreen.getContext("2d");

  offscreen.width = Math.max(1, Math.floor(rect.width));
  offscreen.height = Math.max(1, Math.floor(rect.height));
  offCtx.drawImage(logoImg, 0, 0, offscreen.width, offscreen.height);

  const { data } = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * CELL_STEP + CELL_SIZE / 2;
      const y = row * CELL_STEP + CELL_SIZE / 2;

      let char = ASCII_CHARS[0];
      let isLit = false;

      const px = Math.floor(((x - rect.left) / rect.width) * offscreen.width);
      const py = Math.floor(((y - rect.top) / rect.height) * offscreen.height);

      if (px >= 0 && px < offscreen.width && py >= 0 && py < offscreen.height) {
        const idx = (py * offscreen.width + px) * 4;
        const brightness =
          (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) /
          255;

        if (brightness > THRESHOLD) {
          isLit = true;
          const ramp = Math.min(
            ASCII_CHARS.length - 1,
            Math.floor(brightness * ASCII_CHARS.length)
          );
          char = ASCII_CHARS[ramp];
        }
      }

      cells.push({
        col,
        row,
        char,
        isLit,
        offsetX: 0,
        offsetY: 0,
        velX: 0,
        velY: 0,
      });
    }
  }
}

function renderFrame() {
  ctx.font = `${CELL_SIZE * 2}px monospace`;
  ctx.textBaseline = "top";
  ctx.textAlign = "center";
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  drawGrid();

  ctx.fillStyle = CHAR_COLOR;
  for (const { col, row, char, isLit, offsetX, offsetY } of cells) {
    if (!isLit) continue;
    const x = (col + Math.round(offsetX)) * CELL_STEP;
    const y = (row + Math.round(offsetY)) * CELL_STEP;
    ctx.fillText(char, x + CELL_SIZE / 2, y);
  }
}

let mouse = { col: -999, row: -999, isMoving: false };
let idleTimer = null;

function updatePhysics() {
  for (const cell of cells) {
    if (!cell.isLit) continue;

    if (mouse.isMoving) {
      const dx = cell.col + cell.offsetX - mouse.col;
      const dy = cell.row + cell.offsetY - mouse.row;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < PUSH_RADIUS && dist > 0) {
        const force = (1 - dist / PUSH_RADIUS) ** 2 * PUSH_FORCE;
        cell.velX += (dx / dist) * force;
        cell.velY += (dy / dist) * force;
      }
    }

    cell.velX += -cell.offsetX * SPRING;
    cell.velY += -cell.offsetY * SPRING;
    cell.velX *= DAMPING;
    cell.velY *= DAMPING;
    cell.offsetX += cell.velX;
    cell.offsetY += cell.velY;

    if (Math.abs(cell.offsetX) < 0.01 && Math.abs(cell.velX) < 0.01) {
      cell.offsetX = cell.velX = 0;
    }
    if (Math.abs(cell.offsetY) < 0.01 && Math.abs(cell.velY) < 0.01) {
      cell.offsetY = cell.velY = 0;
    }
  }
}

function animationLoop() {
  updatePhysics();
  renderFrame();
  requestAnimationFrame(animationLoop);
}

function init() {
  setupCanvas();
  sampleLogoIntoCells();
  renderFrame();
}

window.addEventListener("resize", init);

logoImg.complete ? init() : logoImg.addEventListener("load", init);

setInterval(() => {
  for (const cell of cells) {
    if (!cell.isLit) continue;
    cell.char = ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
  }
}, 50);

window.addEventListener("mousemove", (e) => {
  mouse.col = e.clientX / CELL_STEP;
  mouse.row = e.clientY / CELL_STEP;
  mouse.isMoving = true;
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    mouse.isMoving = false;
  }, 50);
});

window.addEventListener("mouseleave", () => {
  mouse.col = mouse.row = -999;
  mouse.isMoving = false;
});

animationLoop();

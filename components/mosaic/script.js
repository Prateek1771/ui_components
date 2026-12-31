import * as THREE from "three";
import { vertexShader, fragmentShader } from "./shaders.js";

const config = {
  cellSize: 30,
  radius: 0.35,
  push: 0.75,
  shrink: 0.5,
  gapColor: "#0f0f0f",
  mouseEase: 0.125,
  hoverEase: 0.1,
};

document.querySelectorAll(".img").forEach((container) => {
  const image = container.querySelector("img");

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const texture = new THREE.TextureLoader().load(image.src, () => {
    uniforms.uImageSize.value.set(texture.image.width, texture.image.height);
    container.classList.add("webgl");
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const mouse = new THREE.Vector2();
  const targetMouse = new THREE.Vector2();
  let isHovered = false;

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTexture: { value: texture },
      uImageSize: { value: new THREE.Vector2(1, 1) },
      uResolution: { value: new THREE.Vector2() },
      uMouse: { value: mouse },
      uBleed: { value: 0 },
      uHover: { value: 0 },
      uCellSize: { value: 0 },
      uRadius: { value: 0 },
      uPush: { value: config.push },
      uShrink: { value: config.shrink },
      uGapColor: { value: new THREE.Color(config.gapColor) },
    },
    vertexShader,
    fragmentShader,
  });

  const uniforms = material.uniforms;

  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    const cellSize = width / Math.round(width / config.cellSize);
    const bleed = Math.ceil(cellSize);

    renderer.setSize(width + bleed * 2, height + bleed * 2);
    renderer.domElement.style.left = `${-bleed}px`;
    renderer.domElement.style.top = `${-bleed}px`;

    uniforms.uResolution.value.set(width, height);
    uniforms.uCellSize.value = cellSize;
    uniforms.uBleed.value = bleed;
    uniforms.uRadius.value = width * config.radius;
  }

  function updateMouse(event) {
    const rect = container.getBoundingClientRect();

    targetMouse.set(
      event.clientX - rect.left,
      rect.height - (event.clientY - rect.top),
    );
  }

  container.addEventListener("pointerenter", (event) => {
    updateMouse(event);
    mouse.copy(targetMouse);
    isHovered = true;
  });

  container.addEventListener("pointermove", updateMouse);

  container.addEventListener("pointerleave", () => {
    isHovered = false;
  });

  window.addEventListener("resize", resize);

  resize();

  renderer.setAnimationLoop(() => {
    mouse.lerp(targetMouse, config.mouseEase);
    uniforms.uHover.value +=
      ((isHovered ? 1 : 0) - uniforms.uHover.value) * config.hoverEase;
    renderer.render(scene, camera);
  });
});

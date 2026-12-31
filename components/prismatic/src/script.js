import * as THREE from "three";
import gsap from "gsap";
import Lenis from "lenis";
import { vertexShader, fragmentShader } from "./shaders.js";

const config = {
  blurRadius: 0.05,
  blurZone: 0.25,
  aberration: 0.05,
  clampToEdge: false,
};

const lenis = new Lenis();
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
const geometry = new THREE.PlaneGeometry(1, 1);

const loader = new THREE.TextureLoader();

const viewport = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const uniforms = {
  uBlurRadius: { value: 0 },
  uBlurZone: { value: config.blurZone },
  uAberration: { value: 0 },
  uClampEdges: { value: config.clampToEdge ? 1 : 0 },
};

function createPlane(el) {
  const image = el.querySelector("img");

  const texture = loader.load(image.src, () => {
    plane.material.uniforms.uImageSize.value.set(image.naturalWidth, image.naturalHeight);
    measure(plane);
    updateCoverScale(plane);
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uImage: { value: texture },
      uImageSize: { value: new THREE.Vector2(1, 1) },
      uCoverScale: { value: new THREE.Vector2(1, 1) },
      ...uniforms,
    },
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  const plane = {
    el,
    image,
    texture,
    mesh,
    material,
    aspect: null,
    bounds: null,
  };

  return plane;
}

const planes = [...document.querySelectorAll(".img")].map(createPlane);

function updateCoverScale(plane) {
  if (!plane.aspect) return;

  const container = plane.el;
  const containerAspect = container.clientWidth / container.clientHeight;

  plane.material.uniforms.uCoverScale.value.set(
    Math.min(containerAspect / plane.aspect, 1),
    Math.min(plane.aspect / containerAspect, 1)
  );
}

function measure(plane) {
  const container = plane.el;
  const imageSize = plane.material.uniforms.uImageSize.value;

  plane.aspect = imageSize.x / imageSize.y;

  plane.mesh.scale.set(container.clientWidth, container.clientHeight, 1);

  plane.bounds = {
    width: container.clientWidth,
    height: container.clientHeight,
  };
}

function resize() {
  viewport.width = window.innerWidth;
  viewport.height = window.innerHeight;

  renderer.setSize(viewport.width, viewport.height);

  camera.left = -viewport.width / 2;
  camera.right = viewport.width / 2;
  camera.top = viewport.height / 2;
  camera.bottom = -viewport.height / 2;
  camera.updateProjectionMatrix();

  uniforms.uBlurRadius.value = viewport.height * config.blurRadius;
  uniforms.uAberration.value = viewport.height * config.aberration;

  planes.forEach((plane) => {
    measure(plane);
    updateCoverScale(plane);
  });
}

function updateScroll() {
  planes.forEach((plane) => {
    const rect = plane.el.getBoundingClientRect();

    plane.mesh.position.set(
      rect.left + rect.width / 2 - viewport.width / 2,
      viewport.height / 2 - rect.top - rect.height / 2,
      0
    );

    plane.material.uniforms.uClampEdges.value = config.clampToEdge ? 1 : 0;
    plane.material.uniforms.uBlurRadius.value = uniforms.uBlurRadius.value;
    plane.material.uniforms.uAberration.value = uniforms.uAberration.value;
  });
}

function tick() {
  updateScroll();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

window.addEventListener("resize", resize);

resize();
tick();

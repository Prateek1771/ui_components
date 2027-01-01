import * as THREE from 'three';
import shaders from './shaders';

export class FluidSimulation {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.config = config;
    this.dt = 0.016;

    this.mouse = {
      x: 0.5,
      y: 0.5,
      lastX: 0.5,
      lastY: 0.5,
      velocityX: 0,
      velocityY: 0,
      moved: false,
    };

    this._renderer();
    this._scene();
    this._targets();
    this._materials();
    this._input();
    this._loop();
  }

  _renderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearAlpha(0);
    this.renderer.autoClear = false;

    window.addEventListener('resize', () => {
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  _scene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.scene.add(this.mesh);
  }

  _createFBO(w, h, filter) {
    const target = new THREE.WebGLRenderTarget(w, h, {
      minFilter: filter,
      magFilter: filter,
      format: THREE.RGBAFormat,
      type: THREE.FloatType,
      depthBuffer: false,
      stencilBuffer: false,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
    });
    return { texture: target.texture, fbo: target, width: w, height: h };
  }

  _createDoubleFBO(w, h, filter) {
    const a = this._createFBO(w, h, filter);
    const b = this._createFBO(w, h, filter);
    return {
      read: a,
      write: b,
      width: w,
      height: h,
      swap() {
        const tmp = this.read;
        this.read = this.write;
        this.write = tmp;
      },
    };
  }

  _targets() {
    const c = this.config;
    const aspect = window.innerWidth / window.innerHeight;
    const simW = Math.round(c.simResolution);
    const simH = Math.round(c.simResolution / aspect);
    const dyeW = Math.round(c.dyeResolution);
    const dyeH = Math.round(c.dyeResolution / aspect);

    const f = THREE.LinearFilter;
    const nf = THREE.NearestFilter;

    this.velocity = this._createDoubleFBO(simW, simH, f);
    this.dye = this._createDoubleFBO(dyeW, dyeH, f);
    this.divergence = this._createFBO(simW, simH, nf);
    this.curl = this._createFBO(simW, simH, nf);
    this.pressure = this._createDoubleFBO(simW, simH, nf);

    this.simTexel = new THREE.Vector2(1 / simW, 1 / simH);
    this.dyeTexel = new THREE.Vector2(1 / dyeW, 1 / dyeH);
    this.aspectRatio = aspect;
  }

  _tex(value) {
    return { value };
  }

  _num(value) {
    return { value };
  }

  _vector2(x, y) {
    return { value: new THREE.Vector2(x, y) };
  }

  _materials() {
    this.material = {};
    Object.keys(shaders).forEach((key) => {
      const [vertexShader, fragmentShader] = shaders[key];
      this.material[key] = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {},
        depthTest: false,
        depthWrite: false,
      });
    });
  }

  _input() {
    const onMove = (clientX, clientY) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = 1 - (clientY - rect.top) / rect.height;

      const dx = (x - this.mouse.lastX) * this.config.forceStrength * 100;
      const dy = (y - this.mouse.lastY) * this.config.forceStrength * 100;

      this.mouse.lastX = x;
      this.mouse.lastY = y;
      this.mouse.x = x;
      this.mouse.y = y;
      this.mouse.velocityX = dx;
      this.mouse.velocityY = dy;
      this.mouse.moved = true;
    };

    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length) onMove(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
  }

  _pass(material, target) {
    this.mesh.material = material;
    const renderTarget = target && target.fbo ? target.fbo : target;
    this.renderer.setRenderTarget(renderTarget);
    this.renderer.render(this.scene, this.camera);
  }

  _set(material, uniforms) {
    Object.keys(uniforms).forEach((key) => {
      if (!material.uniforms[key]) material.uniforms[key] = { value: null };
      material.uniforms[key].value = uniforms[key];
    });
  }

  _splat(x, y, dx, dy) {
    const point = new THREE.Vector2(x, y);
    const radius = this.config.splatRadius / 100;

    this._set(this.material.splat, {
      uTarget: this.velocity.read.texture,
      aspectRatio: this.aspectRatio,
      radius: radius,
      color: new THREE.Vector3(dx, dy, 0),
      point: point,
    });
    this._pass(this.material.splat, this.velocity.write);
    this.velocity.swap();

    this._set(this.material.splat, {
      uTarget: this.dye.read.texture,
      aspectRatio: this.aspectRatio,
      radius: radius,
      color: new THREE.Vector3(1, 1, 1),
      point: point,
    });
    this._pass(this.material.splat, this.dye.write);
    this.dye.swap();
  }

  _simulate() {
    const c = this.config;
    const dt = this.dt;
    const vel = this.velocity;
    const dye = this.dye;
    const pres = this.pressure;
    const simTexel = this.simTexel;
    const m = this.material;

    this._set(m.curl, {
      uVelocity: vel.read.texture,
      texelSize: simTexel,
    });
    this._pass(m.curl, this.curl.fbo);

    this._set(m.vorticity, {
      uVelocity: vel.read.texture,
      uCurl: this.curl.texture,
      curl: c.curl,
      dt: dt,
      texelSize: simTexel,
    });
    this._pass(m.vorticity, vel.write);
    vel.swap();

    this._set(m.divergence, {
      uVelocity: vel.read.texture,
      texelSize: simTexel,
    });
    this._pass(m.divergence, this.divergence.fbo);

    this._set(m.clear, {
      uTexture: pres.read.texture,
      value: c.pressureDecay,
    });
    this._pass(m.clear, pres.write);
    pres.swap();

    for (let i = 0; i < c.pressureIterations; i++) {
      this._set(m.pressure, {
        uPressure: pres.read.texture,
        uDivergence: this.divergence.texture,
        texelSize: simTexel,
      });
      this._pass(m.pressure, pres.write);
      pres.swap();
    }

    this._set(m.gradientSubtract, {
      uPressure: pres.read.texture,
      uVelocity: vel.read.texture,
      texelSize: simTexel,
    });
    this._pass(m.gradientSubtract, vel.write);
    vel.swap();

    this._set(m.advection, {
      uVelocity: vel.read.texture,
      uSource: vel.read.texture,
      texelSize: simTexel,
      dt: dt,
      dissipation: c.velocityDissipation,
    });
    this._pass(m.advection, vel.write);
    vel.swap();

    this._set(m.advection, {
      uVelocity: vel.read.texture,
      uSource: dye.read.texture,
      texelSize: new THREE.Vector2(1 / dye.width, 1 / dye.height),
      dt: dt,
      dissipation: c.dyeDissipation,
    });
    this._pass(m.advection, dye.write);
    dye.swap();
  }

  _render() {
    this._set(this.material.display, {
      uTexture: this.dye.read.texture,
      threshold: this.config.threshold,
      edgeSoftness: this.config.edgeSoftness,
      inkColor: this.config.inkColor,
    });
    this.renderer.setRenderTarget(null);
    this.renderer.clear();
    this._pass(this.material.display, null);
  }

  _loop() {
    let lastTime = Date.now();

    const tick = () => {
      const dt = Math.min((Date.now() - lastTime) / 1000, 0.016);
      lastTime = Date.now();
      this.dt = dt;

      if (this.mouse.moved) {
        this._splat(
          this.mouse.x,
          this.mouse.y,
          this.mouse.velocityX,
          this.mouse.velocityY
        );
        this.mouse.moved = false;
      }

      this._simulate();
      this._render();

      requestAnimationFrame(tick);
    };

    tick();
  }
}

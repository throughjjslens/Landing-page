// Cinematic 3D film reel + looping video strip, built with three.js.
import * as THREE from "three";

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function frameTexture(holeColor) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 436;
  const g = c.getContext("2d");
  g.fillStyle = "#14110d";
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = "#3a3328";
  g.lineWidth = 4;
  g.strokeRect(2, 2, c.width - 4, c.height - 4);
  g.fillStyle = holeColor;
  const n = 5;
  for (let i = 0; i < n; i++) {
    const w = 26;
    const x = (i + 0.5) * (c.width / n) - w / 2;
    g.beginPath();
    g.roundRect(x, 12, w, 20, 5);
    g.fill();
    g.beginPath();
    g.roundRect(x, c.height - 32, w, 20, 5);
    g.fill();
  }
  // transparent window so the video shows through
  g.clearRect(14, 52, c.width - 28, c.height - 104);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeReel(gold, goldDeep) {
  const reel = new THREE.Group();
  const R = 1.15;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, R, 0, Math.PI * 2, false);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62, R * 0.22, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  const mat = new THREE.MeshStandardMaterial({ color: gold, metalness: 0.65, roughness: 0.32 });
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 48 });
  const front = new THREE.Mesh(geo, mat);
  front.position.z = 0.26;
  const back = new THREE.Mesh(geo, mat);
  back.position.z = -0.38;
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(R * 0.78, R * 0.78, 0.55, 64),
    new THREE.MeshStandardMaterial({ color: 0x1a1712, roughness: 0.8 })
  );
  core.rotation.x = Math.PI / 2;
  core.position.z = -0.05;
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(R * 0.3, R * 0.3, 0.7, 40),
    new THREE.MeshStandardMaterial({ color: goldDeep, metalness: 0.7, roughness: 0.3 })
  );
  hub.rotation.x = Math.PI / 2;
  hub.position.z = -0.05;
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(R * 0.12, R * 0.12, 0.8, 24),
    new THREE.MeshStandardMaterial({ color: gold, metalness: 0.8, roughness: 0.25 })
  );
  cap.rotation.x = Math.PI / 2;
  cap.position.z = -0.05;
  reel.add(back, core, hub, cap, front);
  return reel;
}

export function startThreeReel(canvas, opts = {}) {
  const { clips = [], posters = [], getColors, reduceMotion = false, onTime } = opts;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  let colors = getColors();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(colors.bg);
  scene.fog = new THREE.Fog(colors.bg, 7, 17);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);

  scene.add(new THREE.AmbientLight(0xfff1d6, 0.9));
  const key = new THREE.DirectionalLight(0xffe2a8, 2.2);
  key.position.set(-3, 4, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xf2b33d, 18, 14);
  rim.position.set(-6, 1.5, 2);
  scene.add(rim);

  // reel
  const reelPos = new THREE.Vector3(-3.7, -0.5, 0);
  const reel = makeReel(colors.gold, colors.goldDeep);
  reel.position.copy(reelPos);
  reel.rotation.y = 0.45;
  reel.rotation.x = -0.08;
  scene.add(reel);

  // strip path
  const curve = new THREE.CatmullRomCurve3(
    [
      [-2.7, -0.45, 0.3],
      [-1.4, 0.35, 0.9],
      [0.2, -0.5, 1.6],
      [1.9, 0.5, 0.5],
      [3.2, 0.0, -1.0],
      [4.7, -0.55, -0.2],
      [6.4, 0.45, 1.3],
      [8.2, 0.0, 0.2],
    ].map((p) => new THREE.Vector3(...p)),
    false,
    "catmullrom",
    0.5
  );
  const L = curve.getLength();

  // videos
  const videos = clips.map((src) => {
    const v = document.createElement("video");
    v.src = src;
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.preload = "auto";
    return v;
  });
  const loader = new THREE.TextureLoader();
  const slots = videos.map((v, i) => {
    const poster = loader.load(posters[i % posters.length] || posters[0]);
    poster.colorSpace = THREE.SRGBColorSpace;
    const tex = new THREE.VideoTexture(v);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    const slot = { v, poster, tex, mats: [] };
    v.addEventListener("playing", () => {
      slot.mats.forEach((m) => {
        m.map = tex;
        m.needsUpdate = true;
      });
    });
    return slot;
  });
  const playAll = () => videos.forEach((v) => v.play().catch(() => {}));
  playAll();
  const onGesture = () => playAll();
  window.addEventListener("pointerdown", onGesture, { once: true });

  // cells
  const CELLS = 12;
  const SPACING = L / CELLS;
  const CW = 1.0;
  const CH = 1.7;
  const fTex = frameTexture(colors.bg);
  const frameMat = new THREE.MeshBasicMaterial({ map: fTex, transparent: true, side: THREE.DoubleSide, toneMapped: false });
  const frameGeo = new THREE.PlaneGeometry(CW * 0.98, CH);
  const winGeo = new THREE.PlaneGeometry(CW * 0.98 * 0.89, CH * 0.76);
  const cells = [];
  for (let i = 0; i < CELLS; i++) {
    const slot = slots[i % slots.length];
    const m = new THREE.MeshBasicMaterial({ map: slot.poster, side: THREE.DoubleSide, toneMapped: false });
    slot.mats.push(m);
    const win = new THREE.Mesh(winGeo, m);
    win.position.z = -0.004;
    const fr = new THREE.Mesh(frameGeo, frameMat);
    const g = new THREE.Group();
    g.add(win, fr);
    scene.add(g);
    cells.push(g);
  }

  // dust
  const DUST = 260;
  const dpos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dpos[i * 3] = (Math.random() - 0.3) * 18;
    dpos[i * 3 + 1] = (Math.random() - 0.5) * 7;
    dpos[i * 3 + 2] = (Math.random() - 0.4) * 8;
  }
  const dgeo = new THREE.BufferGeometry();
  dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(
    dgeo,
    new THREE.PointsMaterial({ color: colors.gold, size: 0.045, transparent: true, opacity: 0.7, depthWrite: false })
  );
  scene.add(dust);

  // state
  let W = 1;
  let H = 1;
  let raf = 0;
  let last = performance.now();
  const t0 = last;
  let scroll = 0;
  let kick = 0;
  let mx = 0;
  let my = 0;
  let tmx = 0;
  let tmy = 0;
  let dragging = false;
  let lastX = 0;
  let elapsed = reduceMotion ? 8 : 0;
  let frameCount = 0;
  let lastReport = 0;

  const tmpM = new THREE.Matrix4();
  const T = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const P = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);
  const roll = new THREE.Quaternion();
  const look = new THREE.Vector3();

  function resize() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduceMotion) elapsed = (now - t0) / 1000;
    frameCount++;

    if (frameCount % 120 === 0) {
      colors = getColors();
      scene.background.set(colors.bg);
      scene.fog.color.set(colors.bg);
    }

    kick *= Math.pow(0.05, dt);
    scroll += ((reduceMotion ? 0 : 0.35) + kick) * dt;
    mx += (tmx - mx) * Math.min(1, dt * 3);
    my += (tmy - my) * Math.min(1, dt * 3);

    // reveal: strip unrolls out of the reel
    const reveal = easeInOut(clamp((elapsed - 1.2) / 4.2));
    reel.rotation.z = -scroll * 0.9 - elapsed * 0.3;

    for (let i = 0; i < CELLS; i++) {
      let s = (i * SPACING + scroll * 1.0) % L;
      if (s < 0) s += L;
      const u = s / L;
      const vis =
        smooth(0, 0.06, u) * smooth(1, 0.9, u) * clamp((reveal * 1.15 - u) * 6);
      const g = cells[i];
      if (vis < 0.01) {
        g.visible = false;
        continue;
      }
      g.visible = true;
      curve.getPointAt(u, P);
      curve.getTangentAt(u, T).normalize();
      N.crossVectors(T, UP).normalize();
      B.crossVectors(N, T).normalize();
      tmpM.makeBasis(T, B, N);
      g.quaternion.setFromRotationMatrix(tmpM);
      roll.setFromAxisAngle(T, Math.sin(u * 7 + elapsed * 0.45) * 0.28);
      g.quaternion.premultiply(roll);
      g.position.copy(P);
      g.scale.setScalar(0.35 + 0.65 * vis);
    }

    // dust drift
    const arr = dgeo.attributes.position.array;
    for (let i = 0; i < DUST; i++) {
      arr[i * 3 + 1] += dt * (0.08 + (i % 5) * 0.02);
      if (arr[i * 3 + 1] > 3.5) arr[i * 3 + 1] = -3.5;
    }
    dgeo.attributes.position.needsUpdate = true;

    // camera: starts tight on the reel, pulls back and drifts
    const ci = easeInOut(clamp(elapsed / 6));
    const portrait = camera.aspect < 0.95;
    const farZ = portrait ? 11.5 : 7.4;
    const nearZ = portrait ? 5.2 : 3.6;
    const cx = THREE.MathUtils.lerp(-3.9, portrait ? 0.5 : 1.0, ci) + Math.sin(elapsed * 0.17) * 0.7 + mx * 0.7;
    const cy = THREE.MathUtils.lerp(-0.2, 0.15, ci) + Math.sin(elapsed * 0.23) * 0.2 - my * 0.4;
    const cz = THREE.MathUtils.lerp(nearZ, farZ, ci);
    camera.position.set(cx, cy, cz);
    look.set(
      THREE.MathUtils.lerp(-3.7, portrait ? 1.0 : 1.9, ci) + mx * 0.3,
      THREE.MathUtils.lerp(-0.5, 0.0, ci),
      0.2
    );
    camera.lookAt(look);
    camera.fov = THREE.MathUtils.lerp(30, 42, ci);
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);

    if (onTime && now - lastReport > 90) {
      lastReport = now;
      onTime(elapsed);
    }
    if (!reduceMotion) raf = requestAnimationFrame(frame);
  }

  const onMove = (e) => {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    if (dragging) {
      kick = clamp(kick + (e.clientX - lastX) * -0.012, -3, 4);
      lastX = e.clientX;
    }
  };
  const onDown = (e) => {
    dragging = true;
    lastX = e.clientX;
  };
  const onUp = () => {
    dragging = false;
  };
  const onWheel = (e) => {
    kick = clamp(kick + e.deltaY * 0.004, -3, 4);
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("resize", resize);

  resize();
  if (reduceMotion) frame(performance.now());
  else raf = requestAnimationFrame(frame);

  return {
    stop() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onGesture);
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      slots.forEach((s) => {
        s.tex.dispose();
        s.poster.dispose();
      });
      fTex.dispose();
      dgeo.dispose();
      renderer.dispose();
    },
  };
}

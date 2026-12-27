// A chunky film reel that unrolls a long ribbon of video frames across the page.
import * as THREE from "three";

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);

// atlas of film frames: N cells side by side; drawn live from the videos
const CELLS = 12;
const CELL_W = 176;
const ATLAS_H = 200;

function drawAtlas(ctx, sources, bg) {
  const W = CELLS * CELL_W;
  ctx.fillStyle = "#2a2217";
  ctx.fillRect(0, 0, W, ATLAS_H);
  // gold edge bands with perforations
  const band = 26;
  ctx.fillStyle = "#c99a3b";
  ctx.fillRect(0, 0, W, band);
  ctx.fillRect(0, ATLAS_H - band, W, band);
  ctx.fillStyle = "#15110b";
  for (let x = 6; x < W; x += 22) {
    ctx.fillRect(x, 8, 12, 10);
    ctx.fillRect(x, ATLAS_H - 18, 12, 10);
  }
  for (let i = 0; i < CELLS; i++) {
    const src = sources[i % sources.length];
    const x = i * CELL_W + 10;
    const y = band + 8;
    const w = CELL_W - 20;
    const h = ATLAS_H - band * 2 - 16;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    let drawn = false;
    if (src) {
      const iw = src.videoWidth || src.naturalWidth;
      const ih = src.videoHeight || src.naturalHeight;
      const ready = src.readyState === undefined ? !!iw : src.readyState >= 2 && iw;
      if (ready && iw && ih) {
        const ta = w / h;
        const ia = iw / ih;
        let sw = iw;
        let sh = ih;
        let sx = 0;
        let sy = 0;
        if (ia > ta) {
          sw = ih * ta;
          sx = (iw - sw) / 2;
        } else {
          sh = iw / ta;
          sy = (ih - sh) * 0.3;
        }
        try {
          ctx.drawImage(src, sx, sy, sw, sh, x, y, w, h);
          drawn = true;
        } catch (e) {}
      }
    }
    if (!drawn) {
      ctx.fillStyle = "#e7c27a";
      ctx.fillRect(x, y, w, h);
    }
    ctx.restore();
    ctx.strokeStyle = "#c99a3b";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
  }
}

function makeReel(R) {
  const g = new THREE.Group();
  const cream = new THREE.MeshStandardMaterial({ color: 0xe6d3a1, metalness: 0.35, roughness: 0.45 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xc99a3b, metalness: 0.7, roughness: 0.3 });
  const black = new THREE.MeshBasicMaterial({ color: 0x120e08, side: THREE.DoubleSide });
  const filmMat = new THREE.MeshStandardMaterial({ color: 0x2a2217, roughness: 0.6, metalness: 0.2 });

  const depth = 0.62;
  // wound film
  const film = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, depth, 64), filmMat);
  film.rotation.x = Math.PI / 2;
  g.add(film);
  for (const s of [-1, 1]) {
    const z = s * (depth / 2 + 0.03);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.06, 64), cream);
    disc.rotation.x = Math.PI / 2;
    disc.position.z = z;
    g.add(disc);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.035, 12, 80), gold);
    rim.position.z = z;
    g.add(rim);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(R * 0.4, 0.03, 12, 60), gold);
    inner.position.z = z + s * 0.03;
    g.add(inner);
    // black wedge windows
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2 + 0.12;
      const a1 = ((i + 1) / 8) * Math.PI * 2 - 0.12;
      const r0 = R * 0.46;
      const r1 = R * 0.88;
      const sh = new THREE.Shape();
      sh.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
      sh.absarc(0, 0, r1, a0, a1, false);
      sh.absarc(0, 0, r0, a1, a0, true);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 10), black);
      m.position.z = z + s * 0.034;
      g.add(m);
    }
    const hole = new THREE.Mesh(new THREE.CircleGeometry(R * 0.34, 40), black);
    hole.position.z = z + s * 0.035;
    if (s < 0) hole.rotation.y = Math.PI;
    g.add(hole);
  }
  return g;
}

export function startThreeReel(canvas, opts = {}) {
  const { clips = [], posters = [], getColors, reduceMotion = false } = opts;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  let colors = getColors();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(colors.bg);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);

  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const key = new THREE.DirectionalLight(0xfff0d0, 2.4);
  key.position.set(-2, 5, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffe0a8, 0.8);
  fill.position.set(4, -1, 3);
  scene.add(fill);

  // reel
  const R = 1.0;
  const reelHolder = new THREE.Group();
  const reel = makeReel(R);
  reelHolder.add(reel);
  reelHolder.position.set(2.4, 0.55, 0);
  reelHolder.rotation.set(0.28, -0.65, 0);
  scene.add(reelHolder);

  // ribbon path: big sweeping loops
  const curve = new THREE.CatmullRomCurve3(
    [
      [2.3, -0.3, 0.25],
      [1.0, -0.8, 1.2],
      [-0.8, -0.55, 1.6],
      [-2.6, 0.05, 0.9],
      [-3.6, 0.7, -0.5],
      [-2.7, 1.35, -1.7],
      [-0.9, 1.25, -1.5],
      [0.2, 0.55, -0.2],
      [-0.4, 0.0, 0.7],
      [-1.8, 0.2, 0.2],
    ].map((p) => new THREE.Vector3(...p)),
    false,
    "catmullrom",
    0.5
  );
  const L = curve.getLength();
  const HALF_W = 0.3;
  const M = 700;
  const repeats = L / (CELLS * 0.78);

  const positions = new Float32Array((M + 1) * 2 * 3);
  const uvs = new Float32Array((M + 1) * 2 * 2);
  const index = [];
  const UP = new THREE.Vector3(0, 1, 0);
  const P = new THREE.Vector3();
  const T = new THREE.Vector3();
  const S = new THREE.Vector3();
  const U = new THREE.Vector3();
  const W = new THREE.Vector3();
  for (let i = 0; i <= M; i++) {
    const u = i / M;
    curve.getPointAt(u, P);
    curve.getTangentAt(u, T).normalize();
    S.crossVectors(T, UP).normalize();
    U.crossVectors(S, T).normalize();
    const th = 0.95 * Math.sin(u * 9.5 + 0.6) + 0.35 * Math.sin(u * 3.1);
    W.copy(S).multiplyScalar(Math.cos(th)).addScaledVector(U, Math.sin(th));
    const a = i * 2;
    positions.set([P.x + W.x * HALF_W, P.y + W.y * HALF_W, P.z + W.z * HALF_W], a * 3);
    positions.set([P.x - W.x * HALF_W, P.y - W.y * HALF_W, P.z - W.z * HALF_W], (a + 1) * 3);
    uvs.set([u * repeats, 1, u * repeats, 0], a * 2);
    if (i < M) index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const rgeo = new THREE.BufferGeometry();
  rgeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  rgeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  rgeo.setIndex(index);
  rgeo.setDrawRange(0, 0);

  // video + poster sources
  const videos = clips.map((src) => {
    const v = document.createElement("video");
    v.src = src;
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.preload = "auto";
    return v;
  });
  const imgs = posters.map((src) => {
    const im = new Image();
    im.src = src;
    return im;
  });
  const playAll = () => videos.forEach((v) => v.play().catch(() => {}));
  playAll();
  window.addEventListener("pointerdown", playAll, { once: true });
  // mix: videos first, posters fill in until videos are ready
  const sources = videos.map((v, i) => ({ v, p: imgs[i % imgs.length] }));
  const pick = sources.map((s) => (s.v.readyState >= 2 ? s.v : s.p));

  const atlas = document.createElement("canvas");
  atlas.width = CELLS * CELL_W;
  atlas.height = ATLAS_H;
  const actx = atlas.getContext("2d");
  const tex = new THREE.CanvasTexture(atlas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  const rmat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false });
  const ribbon = new THREE.Mesh(rgeo, rmat);
  scene.add(ribbon);

  const refreshAtlas = () => {
    const list = sources.map((s) => (s.v.readyState >= 2 && s.v.videoWidth ? s.v : s.p));
    drawAtlas(actx, list, colors.bg);
    tex.needsUpdate = true;
  };
  refreshAtlas();

  // state
  let w = 1;
  let h = 1;
  let raf = 0;
  let last = performance.now();
  const t0 = last;
  let elapsed = reduceMotion ? 10 : 0;
  let scroll = 0;
  let kick = 0;
  let mx = 0;
  let my = 0;
  let tmx = 0;
  let tmy = 0;
  let dragging = false;
  let lastX = 0;
  let lastAtlas = 0;
  let frameCount = 0;

  function resize() {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const look = new THREE.Vector3();
  const totalIdx = M * 6;

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduceMotion) elapsed = (now - t0) / 1000;
    frameCount++;
    if (frameCount % 120 === 0) {
      colors = getColors();
      scene.background.set(colors.bg);
    }

    kick *= Math.pow(0.05, dt);
    scroll += ((reduceMotion ? 0 : 0.045) + kick * 0.12) * dt * 5;
    mx += (tmx - mx) * Math.min(1, dt * 3);
    my += (tmy - my) * Math.min(1, dt * 3);

    // reel pops in, then the ribbon unrolls out of it
    const reelIn = easeOut((elapsed - 0.2) / 1.2);
    reelHolder.scale.setScalar(0.001 + reelIn * 0.999);
    reel.rotation.z = -scroll * 3.2 - elapsed * 0.25;
    const reveal = easeInOut(clamp((elapsed - 1.0) / 5.0));
    rgeo.setDrawRange(0, Math.floor(reveal * M) * 6);
    tex.offset.x = scroll * 0.35;

    if (now - lastAtlas > 70) {
      lastAtlas = now;
      refreshAtlas();
    }

    // camera: high angle like the reference, slow settle
    const portrait = camera.aspect < 0.95;
    const ci = easeInOut(clamp(elapsed / 6.5));
    const dist = portrait ? 13.5 : 8.6;
    const cx = (portrait ? -0.2 : -0.3) + mx * 0.6 + Math.sin(elapsed * 0.2) * 0.4;
    const cy = THREE.MathUtils.lerp(2.2, portrait ? 6.2 : 4.4, ci) - my * 0.4;
    const cz = THREE.MathUtils.lerp(dist * 0.62, dist, ci);
    camera.position.set(cx, cy, cz);
    look.set(portrait ? -0.5 : -0.5 + mx * 0.2, portrait ? 0.9 : 0.3, 0);
    camera.lookAt(look);
    camera.fov = portrait ? 40 : 36;
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);
    if (!reduceMotion) raf = requestAnimationFrame(frame);
  }

  const onMove = (e) => {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    if (dragging) {
      kick = clamp(kick + (e.clientX - lastX) * -0.05, -6, 8);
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
    kick = clamp(kick + e.deltaY * 0.01, -6, 8);
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("resize", resize);

  resize();
  if (reduceMotion) {
    rgeo.setDrawRange(0, totalIdx);
    frame(performance.now());
  } else raf = requestAnimationFrame(frame);

  return {
    stop() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", playAll);
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      tex.dispose();
      rgeo.dispose();
      renderer.dispose();
    },
  };
}

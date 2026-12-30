// A roll of film that unrolls across the page.
//
// The reel only ever rolls forward along its heading and steers in arcs, so
// the strip it leaves is always a smooth ribbon. When nobody is pointing at it,
// it drives PLAN: a long sweep, a U-turn, a pass back over its own film, and a
// U-turn at the other end. When the pointer moves, it steers there instead,
// then picks the plan up again from wherever it ended.
import * as THREE from "three";

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// Film
const CELLS = 12;
const CELL_PX = 224;
const FILM_PX = 256;
const FILM_WIDTH = 0.98;
const CELL_LENGTH = (FILM_WIDTH * CELL_PX) / FILM_PX;
const ATLAS_LENGTH = CELLS * CELL_LENGTH;

// Reel
const RADIUS = 1;
const BARREL_SEGMENTS = 96;

// Strip
const STEP = 0.08;
const TRAIL_LENGTH = 27;
const TRAIL_FADE = 3.5;
const MAX_POINTS = Math.ceil(TRAIL_LENGTH / STEP) + 4;

// Driving
const PLAN_SPEED = 2.5;
const POINTER_SPEED = 5.4;
const MIN_TURN_RADIUS = 1.15;
const STEER_GAIN = 3.2;
const LOOKAHEAD = 1.3;
const ARRIVE_DISTANCE = 1.15;
const POINTER_IDLE_MS = 2200;
const MAX_LEAN = 0.075;

// The planned route, as [x, z] on the floor (x is right, z is toward the viewer).
const PLAN = [
  [5.2, 2.5],
  [0.2, 0.2],
  [-3.9, -2.1],
  [-6.7, -1.5],
  [-6.6, 1.1],
  [-3.8, 2.0],
  [0.2, 0.1],
  [4.0, -2.3],
  [7.4, -2.5],
  [8.3, 0.4],
];
const PLAN_START = 0.34;

const CAMERA = {
  landscape: { distance: 11.2, elevation: 0.56, shiftX: 0, shiftZ: 0.2, follow: 1.5 },
  portrait: { distance: 15, elevation: 0.66, shiftX: 0, shiftZ: 0, follow: 2.6 },
};
const FOV = 35;

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const isReady = (src) =>
  src.videoWidth ? src.readyState >= 2 : Boolean(src.complete && src.naturalWidth);

const BAND = 30;
const GAP = 6;

function drawFilmBase(ctx) {
  const width = CELLS * CELL_PX;
  ctx.fillStyle = "#b08d4f";
  ctx.fillRect(0, 0, width, FILM_PX);
  ctx.fillStyle = "#6d5228";
  ctx.fillRect(0, 0, width, 3);
  ctx.fillRect(0, FILM_PX - 3, width, 3);
  ctx.fillStyle = "#17120a";
  const pitch = CELL_PX / 8;
  for (let x = pitch / 2; x < width; x += pitch) {
    for (const y of [9, FILM_PX - 9 - 13]) {
      roundedRect(ctx, x - 8, y, 16, 13, 3);
      ctx.fill();
    }
  }
}

function drawCell(ctx, i, src) {
  const x = i * CELL_PX + GAP;
  const y = BAND;
  const w = CELL_PX - GAP * 2;
  const h = FILM_PX - BAND * 2;
  if (!src || !isReady(src)) {
    ctx.fillStyle = "#2a2217";
    ctx.fillRect(x, y, w, h);
    return;
  }
  const iw = src.videoWidth || src.naturalWidth;
  const ih = src.videoHeight || src.naturalHeight;
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  // Faces sit in the upper part of portrait footage.
  ctx.drawImage(src, (iw - sw) / 2, (ih - sh) * 0.35, sw, sh, x, y, w, h);
}

// Closed route resampled by arc length: evenly spaced points with headings.
function buildPlan() {
  const curve = new THREE.CatmullRomCurve3(
    PLAN.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    true,
    "centripetal"
  );
  curve.arcLengthDivisions = 800;
  const length = curve.getLength();
  const count = Math.round(length / 0.05);
  const points = Array.from({ length: count }, (_, i) => {
    const p = curve.getPointAt(i / count);
    const t = curve.getTangentAt(i / count);
    return { x: p.x, z: p.z, heading: Math.atan2(t.x, t.z) };
  });
  const at = (s) => points[((Math.round((s / length) * count) % count) + count) % count];
  return { length, points, at, spacing: length / count };
}

function makeFace() {
  const outer = RADIUS * 0.992;
  const hole = RADIUS * 0.43;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, TAU, false);
  const center = new THREE.Path();
  center.absarc(0, 0, hole, 0, TAU, true);
  shape.holes.push(center);

  // Eight wedge windows, wider at the rim, with softened corners.
  const r0 = RADIUS * 0.545;
  const r1 = RADIUS * 0.945;
  const half = TAU / 27;
  const corner = 0.035;
  const polar = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
  for (let i = 0; i < 8; i++) {
    const mid = (i / 8) * TAU;
    const a0 = mid - half * 0.94;
    const a1 = mid + half * 0.94;
    const c0 = corner / r0;
    const c1 = corner / r1;
    const w = new THREE.Path();
    w.moveTo(...polar(r0, a0 + c0));
    w.quadraticCurveTo(...polar(r0, a0), ...polar(r0 + corner, a0));
    w.lineTo(...polar(r1 - corner, a0));
    w.quadraticCurveTo(...polar(r1, a0), ...polar(r1, a0 + c1));
    w.absarc(0, 0, r1, a0 + c1, a1 - c1, false);
    w.quadraticCurveTo(...polar(r1, a1), ...polar(r1 - corner, a1));
    w.lineTo(...polar(r0 + corner, a1));
    w.quadraticCurveTo(...polar(r0, a1), ...polar(r0, a1 - c0));
    w.absarc(0, 0, r0, a1 - c0, a0 + c0, true);
    shape.holes.push(w);
  }
  return new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false, curveSegments: 72 });
}

// The spinning part of the reel. Its axle is the local x axis.
function makeSpool() {
  const spool = new THREE.Group();
  const side = FILM_WIDTH / 2;
  const tan = new THREE.MeshStandardMaterial({ color: 0xd8bb80, metalness: 0.1, roughness: 0.5 });
  const brass = new THREE.MeshStandardMaterial({ color: 0x8e6f3a, metalness: 0.35, roughness: 0.42 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0f0c08, roughness: 0.9, side: THREE.DoubleSide });

  const face = makeFace();
  const back = new THREE.RingGeometry(RADIUS * 0.44, RADIUS * 0.98, 72);
  const hub = new THREE.RingGeometry(RADIUS * 0.42, RADIUS * 0.52, 72);
  const lip = new THREE.TorusGeometry(RADIUS * 0.425, 0.016, 10, 72);
  const rim = new THREE.TorusGeometry(RADIUS * 0.985, 0.014, 8, 96);
  const stud = new THREE.CircleGeometry(0.014, 12);

  for (const s of [-1, 1]) {
    const half = new THREE.Group();
    half.rotation.y = (s * Math.PI) / 2;
    half.position.x = s * side;
    const add = (geometry, material, z) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.z = z;
      half.add(mesh);
      return mesh;
    };
    add(face, tan, -0.035);
    add(back, black, -0.06);
    add(hub, brass, 0.004);
    add(lip, tan, 0.004);
    add(rim, brass, -0.008);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      const m = add(stud, black, 0.007);
      m.position.x = Math.cos(a) * RADIUS * 0.475;
      m.position.y = Math.sin(a) * RADIUS * 0.475;
    }
    spool.add(half);
  }

  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(RADIUS * 0.43, RADIUS * 0.43, FILM_WIDTH, 64, 1, true),
    black
  );
  tube.rotation.z = Math.PI / 2;
  spool.add(tube);
  return spool;
}

// Film still on the reel. This mesh does not spin; its texture slides instead,
// so the picture meeting the floor is always the one being laid on the strip.
function makeBarrel(texture) {
  const count = BARREL_SEGMENTS + 1;
  const position = new Float32Array(count * 6);
  const uv = new Float32Array(count * 4);
  const color = new Float32Array(count * 6);
  const index = [];
  for (let i = 0; i < count; i++) {
    const a = (i / BARREL_SEGMENTS) * TAU; // 0 at the floor, rising ahead of the reel
    const y = -Math.cos(a) * RADIUS;
    const z = Math.sin(a) * RADIUS;
    position.set([FILM_WIDTH / 2, y, z, -FILM_WIDTH / 2, y, z], i * 6);
    const light = 0.8 + 0.2 * clamp((1 - Math.cos(a)) / 1.3, 0, 1);
    color.fill(light, i * 6, i * 6 + 6);
    if (i < BARREL_SEGMENTS) {
      const k = i * 2;
      index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geometry.setAttribute("color", new THREE.BufferAttribute(color, 3));
  geometry.setIndex(index);
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ map: texture, vertexColors: true, side: THREE.DoubleSide })
  );
  mesh.castShadow = true;
  const slide = (traveled) => {
    const base = (traveled % ATLAS_LENGTH) / ATLAS_LENGTH;
    for (let i = 0; i < count; i++) {
      const u = base + ((i / BARREL_SEGMENTS) * TAU * RADIUS) / ATLAS_LENGTH;
      uv[i * 4] = u;
      uv[i * 4 + 1] = 1;
      uv[i * 4 + 2] = u;
      uv[i * 4 + 3] = 0;
    }
    geometry.attributes.uv.needsUpdate = true;
  };
  return { mesh, slide };
}

function makeStrip(texture) {
  const position = new Float32Array(MAX_POINTS * 6);
  const uv = new Float32Array(MAX_POINTS * 4);
  const color = new Float32Array(MAX_POINTS * 8).fill(1);
  const index = [];
  for (let i = 0; i < MAX_POINTS - 1; i++) {
    const k = i * 2;
    index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geometry.setAttribute("color", new THREE.BufferAttribute(color, 4));
  geometry.setIndex(index);
  // Everything is on the floor plane and drawn oldest first without writing
  // depth, so newer film always lies cleanly on top where the strip crosses.
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      map: texture,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;

  const write = (trail, tip) => {
    const count = trail.length + 1;
    const first = trail[0].s;
    const uBase = Math.floor(first / ATLAS_LENGTH);
    for (let i = 0; i < count; i++) {
      const p = i < trail.length ? trail[i] : tip;
      const lx = (Math.cos(p.heading) * FILM_WIDTH) / 2;
      const lz = (-Math.sin(p.heading) * FILM_WIDTH) / 2;
      position.set([p.x + lx, 0, p.z + lz, p.x - lx, 0, p.z - lz], i * 6);
      const u = p.s / ATLAS_LENGTH - uBase;
      uv.set([u, 1, u, 0], i * 4);
      const alpha = clamp((p.s - first) / TRAIL_FADE, 0, 1);
      color[i * 8 + 3] = alpha;
      color[i * 8 + 7] = alpha;
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.uv.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
    geometry.setDrawRange(0, (count - 1) * 6);
  };
  return { mesh, write };
}

export function startThreeReel(canvas, opts = {}) {
  const { clips = [], posters = [], reduceMotion = false } = opts;

  // Transparent, so the page background (and theme) shows through.
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  // Phones get slightly fewer pixels, softer shadows and fewer film updates.
  const light = window.matchMedia("(max-width: 860px)").matches;
  const atlasInterval = light ? 140 : 80;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, light ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9cbb0, 2.1));
  const key = new THREE.DirectionalLight(0xfff4e0, 2.1);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(light ? 512 : 1024);
  key.shadow.radius = light ? 8 : 16;
  key.shadow.blurSamples = light ? 10 : 20;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 20 });
  scene.add(key, key.target);

  // ---------- film ----------
  const atlas = document.createElement("canvas");
  // Draw the film at 2x where the graphics card allows it (1.5x otherwise, and on phones),
  // so each frame stays sharp. All drawing below stays in the original 224 x 256 units.
  const maxTexture = renderer.capabilities.maxTextureSize || 4096;
  const scale = !light && maxTexture >= 8192 ? 2 : maxTexture >= 4096 ? 1.5 : 1;
  atlas.width = Math.round(CELLS * CELL_PX * scale);
  atlas.height = Math.round(FILM_PX * scale);
  const ctx = atlas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const texture = new THREE.CanvasTexture(atlas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  drawFilmBase(ctx);

  const images = posters.map((src) => {
    const im = new Image();
    im.src = src;
    return im;
  });
  const videos = reduceMotion
    ? []
    : clips.map((src) => {
        const v = document.createElement("video");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = "auto";
        v.src = src;
        return v;
      });
  const playAll = () => videos.forEach((v) => v.play().catch(() => {}));

  // Alternate moving clips with stills; a clip shows a still until it can play.
  const refreshFilm = () => {
    for (let i = 0; i < CELLS; i++) {
      const still = images[i % images.length];
      const clip = i % 2 === 0 ? videos[(i / 2) % videos.length] : null;
      drawCell(ctx, i, clip && isReady(clip) ? clip : still);
    }
    texture.needsUpdate = true;
  };
  refreshFilm();

  // ---------- objects ----------
  const holder = new THREE.Group();
  const leaner = new THREE.Group();
  const spool = makeSpool();
  spool.position.y = RADIUS;
  const barrel = makeBarrel(texture);
  barrel.mesh.position.y = RADIUS;
  leaner.add(spool, barrel.mesh);
  holder.add(leaner);
  scene.add(holder);

  const strip = makeStrip(texture);
  scene.add(strip.mesh);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 6.4),
    new THREE.ShadowMaterial({ opacity: 0.13, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.receiveShadow = true;
  shadow.renderOrder = 2;
  scene.add(shadow);

  // ---------- state ----------
  const plan = buildPlan();
  const planOffset = { x: 0, z: 0 };
  let planS = plan.length * PLAN_START;

  const start = plan.at(planS);
  const reel = { x: start.x, z: start.z, heading: start.heading, s: TRAIL_LENGTH, speed: 0, yaw: 0 };
  const trail = [];
  for (let back = TRAIL_LENGTH; back > STEP / 2; back -= STEP) {
    const p = plan.at(planS - back);
    trail.push({ x: p.x, z: p.z, heading: p.heading, s: TRAIL_LENGTH - back });
  }

  // The still version frames the reel lower, clear of the headline.
  const focus = { x: reel.x, z: reel.z - (reduceMotion ? 1.2 : 0) };
  const pointer = { ndc: new THREE.Vector2(), seenAt: -Infinity };
  let following = false;
  let raf = 0;
  let last = 0;
  let lastAtlas = 0;
  let visible = true;

  const raycaster = new THREE.Raycaster();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();

  // Slide the route under the reel at the point that already faces its way,
  // so going back to the plan never needs a detour or a sudden turn.
  function rejoinPlan() {
    let best = 0;
    let bestError = Infinity;
    plan.points.forEach((p, i) => {
      const error = Math.abs(wrapAngle(p.heading - reel.heading));
      if (error < bestError) {
        bestError = error;
        best = i;
      }
    });
    planS = best * plan.spacing;
    planOffset.x = reel.x - plan.points[best].x;
    planOffset.z = reel.z - plan.points[best].z;
  }

  function drive(now, dt) {
    let tx;
    let tz;
    let wanted = PLAN_SPEED;

    const pointing = now - pointer.seenAt < POINTER_IDLE_MS;
    if (pointing) {
      raycaster.setFromCamera(pointer.ndc, camera);
      if (raycaster.ray.intersectPlane(floorPlane, hit)) {
        // Near the horizon the floor point runs off to infinity.
        const dx = hit.x - reel.x;
        const dz = hit.z - reel.z;
        const far = Math.hypot(dx, dz);
        const k = far > 12 ? 12 / far : 1;
        tx = reel.x + dx * k;
        tz = reel.z + dz * k;
        wanted = far < ARRIVE_DISTANCE ? 0 : clamp(far * 1.5, 1.4, POINTER_SPEED);
      }
    }
    if (tx === undefined) {
      if (following) rejoinPlan();
      const p = plan.at(planS + LOOKAHEAD);
      tx = p.x + planOffset.x;
      tz = p.z + planOffset.z;
    }
    following = pointing;

    reel.speed = damp(reel.speed, wanted, wanted < reel.speed ? 5 : 2.6, dt);
    if (reel.speed < 0.02) reel.speed = 0;

    const error = wrapAngle(Math.atan2(tx - reel.x, tz - reel.z) - reel.heading);
    const limit = reel.speed / MIN_TURN_RADIUS;
    const yaw = clamp(error * STEER_GAIN, -limit, limit);
    reel.yaw = clamp(damp(reel.yaw, yaw, 9, dt), -limit, limit);

    // Small fixed steps keep the strip even at any frame rate.
    const distance = reel.speed * dt;
    const steps = Math.max(1, Math.ceil(distance / STEP));
    for (let i = 0; i < steps; i++) {
      reel.heading += (reel.yaw * dt) / steps;
      reel.x += (Math.sin(reel.heading) * distance) / steps;
      reel.z += (Math.cos(reel.heading) * distance) / steps;
      reel.s += distance / steps;
      if (reel.s - trail[trail.length - 1].s >= STEP) {
        trail.push({ x: reel.x, z: reel.z, heading: reel.heading, s: reel.s });
      }
    }
    while (trail.length > 2 && (reel.s - trail[0].s > TRAIL_LENGTH || trail.length > MAX_POINTS - 1)) {
      trail.shift();
    }
    if (!pointing) planS = (planS + distance) % plan.length;
  }

  function place(dt) {
    holder.position.set(reel.x, 0, reel.z);
    holder.rotation.y = reel.heading;
    spool.rotation.x = (reel.s / RADIUS) % TAU;
    const lean = -clamp(reel.yaw / (POINTER_SPEED / MIN_TURN_RADIUS), -1, 1) * MAX_LEAN;
    leaner.rotation.z = dt ? damp(leaner.rotation.z, lean, 6, dt) : 0;
    barrel.slide(reel.s);
    strip.write(trail, reel);

    // The camera trails the reel, but never lets it leave the frame.
    const view = camera.aspect < 0.95 ? CAMERA.portrait : CAMERA.landscape;
    const halfHeight = view.distance * Math.tan((FOV * Math.PI) / 360);
    const maxX = Math.max(0.2, halfHeight * camera.aspect * 0.6 - RADIUS);
    const maxZ = halfHeight * 0.45;
    if (dt) {
      focus.x = damp(focus.x, reel.x, view.follow, dt);
      focus.z = damp(focus.z, reel.z, view.follow, dt);
    }
    focus.x = clamp(focus.x, reel.x - maxX, reel.x + maxX);
    focus.z = clamp(focus.z, reel.z - maxZ, reel.z + maxZ);
    const lx = focus.x + view.shiftX;
    const lz = focus.z + view.shiftZ;
    camera.position.set(
      lx,
      0.6 + Math.sin(view.elevation) * view.distance,
      lz + Math.cos(view.elevation) * view.distance
    );
    camera.lookAt(lx, 0.6, lz);
    camera.updateMatrixWorld();

    key.position.set(reel.x + 2.4, 8, reel.z - 0.6);
    key.target.position.set(reel.x, 0, reel.z);
    shadow.position.set(reel.x, 0, reel.z);
  }

  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    drive(now, dt);
    place(dt);
    if (now - lastAtlas > atlasInterval) {
      lastAtlas = now;
      refreshFilm();
    }
    renderer.render(scene, camera);
  }

  function renderStill() {
    refreshFilm();
    place(0);
    renderer.render(scene, camera);
  }

  function resize() {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduceMotion) renderStill();
  }

  // Only run while the hero is on screen.
  function setRunning() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (visible && !document.hidden) {
      last = 0;
      playAll();
      raf = requestAnimationFrame(tick);
    } else {
      videos.forEach((v) => v.pause());
    }
  }

  // Listen on the whole hero so the reel keeps following over text and buttons.
  const surface = canvas.parentElement || canvas;
  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.ndc.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      1 - ((e.clientY - r.top) / r.height) * 2
    );
    pointer.seenAt = performance.now();
  };
  const onLeave = (e) => {
    if (e.pointerType === "mouse") pointer.seenAt = -Infinity;
  };
  const onDown = (e) => {
    playAll();
    onPointer(e);
  };

  const resizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    setRunning();
  });

  resize();
  resizeObserver.observe(canvas);
  if (reduceMotion) {
    images.forEach((im) => im.addEventListener("load", renderStill));
  } else {
    surface.addEventListener("pointermove", onPointer);
    surface.addEventListener("pointerdown", onDown);
    surface.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", setRunning);
    viewObserver.observe(canvas);
  }

  return {
    stop() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      images.forEach((im) => im.removeEventListener("load", renderStill));
      surface.removeEventListener("pointermove", onPointer);
      surface.removeEventListener("pointerdown", onDown);
      surface.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", setRunning);
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      key.shadow.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}

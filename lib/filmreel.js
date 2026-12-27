// Film reel that unrolls into a looping strip of photo frames.
// Plain canvas 2D with a tiny 3D projection, so there is nothing to install.

const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);

const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

const DEFAULT_COLORS = {
  film: "#1a1712",
  edge: "#3a3328",
  hole: "#fffcf6",
  gold: "#f2b33d",
  goldDark: "#b8760a",
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function startFilmReel(canvas, opts = {}) {
  const { frames = [], getColors, reduceMotion = false } = opts;
  const ctx = canvas.getContext("2d");

  const imgs = frames.map((src) => {
    const im = new Image();
    im.decoding = "async";
    im.ready = false;
    im.onload = () => {
      im.ready = true;
    };
    im.src = src;
    return im;
  });

  let colors = { ...DEFAULT_COLORS, ...(getColors ? getColors() : {}) };
  let W = 1;
  let H = 1;
  let dpr = 1;
  let geo = null;
  let raf = 0;
  let frameCount = 0;
  let last = performance.now();
  const t0 = last;

  const st = {
    p: reduceMotion ? 1 : 0,
    phase: reduceMotion ? 0.35 : 0,
    kick: 0,
    yaw: 0,
    pitch: 0,
    tyaw: 0,
    tpitch: 0,
  };

  // ---------- geometry ----------
  function build() {
    const A = W / H;
    const portrait = A < 0.95;
    const R = portrait ? 0.3 : 0.36;
    const rc = portrait
      ? { x: -A * 0.2, y: -0.46 }
      : { x: -A * 0.3, y: -0.2 };
    const wd = portrait ? 0.27 : 0.31;
    const cellLen = wd * 1.03;
    const span = portrait ? (1 - rc.y) * 1.4 : (A - rc.x) * 1.35;

    const N = 420;
    const pos = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const wave = Math.sin(TAU * 1.35 * t + 0.5);
      const amp = lerp(0.03, 0.4, Math.pow(t, 0.85));
      const z = 0.5 * t + 0.22 * Math.sin(TAU * 1.1 * t + 1.1);
      if (portrait) {
        pos.push([
          rc.x + A * 0.18 * t + A * 1.35 * amp * wave,
          rc.y + R * 0.05 + span * t,
          z,
        ]);
      } else {
        pos.push([
          rc.x + span * t,
          rc.y + R * 0.05 + 0.2 * t + amp * wave,
          z,
        ]);
      }
    }
    const S = [0];
    const side = [];
    for (let i = 0; i <= N; i++) {
      const a = pos[Math.max(0, i - 1)];
      const b = pos[Math.min(N, i + 1)];
      const T = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      const n0 = norm(cross([0, 0, 1], T));
      const t = i / N;
      const th = 0.55 * Math.sin(TAU * 1.2 * t + 0.3) + 0.25 * Math.sin(TAU * 2.1 * t);
      const c = Math.cos(th);
      const s = Math.sin(th);
      const tn = cross(T, n0);
      side.push([
        n0[0] * c + tn[0] * s,
        n0[1] * c + tn[1] * s,
        n0[2] * c + tn[2] * s,
      ]);
      if (i > 0) {
        const p = pos[i - 1];
        const q = pos[i];
        S.push(S[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]));
      }
    }
    geo = { A, portrait, R, rc, wd, cellLen, N, pos, side, S, L: S[N] };
  }

  function at(s) {
    const { S, N, pos, side } = geo;
    const x = clamp(s, 0, geo.L);
    let lo = 0;
    let hi = N;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (S[mid] <= x) lo = mid;
      else hi = mid;
    }
    const span = S[hi] - S[lo] || 1;
    const f = (x - S[lo]) / span;
    const p = [
      lerp(pos[lo][0], pos[hi][0], f),
      lerp(pos[lo][1], pos[hi][1], f),
      lerp(pos[lo][2], pos[hi][2], f),
    ];
    const w = norm([
      lerp(side[lo][0], side[hi][0], f),
      lerp(side[lo][1], side[hi][1], f),
      lerp(side[lo][2], side[hi][2], f),
    ]);
    return { p, w };
  }

  // ---------- camera ----------
  function proj(x, y, z) {
    const cy = Math.cos(st.yaw);
    const sy = Math.sin(st.yaw);
    const cp = Math.cos(st.pitch);
    const sp = Math.sin(st.pitch);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const f = 1 / (1 - z2 * 0.28);
    const unit = H / 2;
    return [W / 2 + x1 * unit * f, H / 2 + y2 * unit * f, z2];
  }

  // ---------- art ----------
  const CW = 200;
  function cellHeight() {
    return CW / 1.03;
  }

  function drawCellArt(img, front, number) {
    const cW = CW;
    const cH = cellHeight();
    ctx.fillStyle = colors.film;
    roundRect(ctx, 0, 0, cW, cH, 5);
    ctx.fill();
    if (!front) {
      ctx.fillStyle = colors.goldDark;
      ctx.fillRect(0, cH * 0.46, cW, cH * 0.08);
      return;
    }
    ctx.strokeStyle = colors.edge;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, cW - 2, cH - 2);

    // sprocket holes along both long edges
    const hn = 5;
    const hw = (cW / hn) * 0.5;
    const hh = cH * 0.075;
    ctx.fillStyle = colors.hole;
    for (let i = 0; i < hn; i++) {
      const x = (i + 0.5) * (cW / hn) - hw / 2;
      roundRect(ctx, x, cH * 0.045, hw, hh, hh * 0.3);
      ctx.fill();
      roundRect(ctx, x, cH * 0.955 - hh, hw, hh, hh * 0.3);
      ctx.fill();
    }

    // photo window (photo's "up" points along the strip)
    const wx = cW * 0.06;
    const wy = cH * 0.155;
    const ww = cW * 0.88;
    const wh = cH * 0.69;
    ctx.save();
    ctx.beginPath();
    ctx.rect(wx, wy, ww, wh);
    ctx.clip();
    if (img && img.ready) {
      ctx.translate(wx, wy);
      const iw = ww;
      const ih = wh;
      const ia = img.naturalWidth / img.naturalHeight;
      const ta = iw / ih;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (ia > ta) {
        sw = sh * ta;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = sw / ta;
        sy = (img.naturalHeight - sh) * 0.28;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, iw, ih);
    } else {
      const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
      g.addColorStop(0, colors.goldDark);
      g.addColorStop(1, colors.gold);
      ctx.fillStyle = g;
      ctx.fillRect(wx, wy, ww, wh);
    }
    ctx.restore();

    // frame number
    ctx.fillStyle = colors.gold;
    ctx.font = "600 11px sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(String(number).padStart(2, "0") + "A", cW * 0.07, cH * 0.915);
  }

  // affine map taking local points L0,L1,L2 onto screen points P0,P1,P2
  function setTriangleTransform(P0, P1, P2, L0, L1, L2) {
    const dx1 = L1[0] - L0[0];
    const dy1 = L1[1] - L0[1];
    const dx2 = L2[0] - L0[0];
    const dy2 = L2[1] - L0[1];
    const det = dx1 * dy2 - dx2 * dy1;
    if (Math.abs(det) < 1e-9) return false;
    const a = ((P1[0] - P0[0]) * dy2 - (P2[0] - P0[0]) * dy1) / det;
    const c = ((P2[0] - P0[0]) * dx1 - (P1[0] - P0[0]) * dx2) / det;
    const b = ((P1[1] - P0[1]) * dy2 - (P2[1] - P0[1]) * dy1) / det;
    const d = ((P2[1] - P0[1]) * dx1 - (P1[1] - P0[1]) * dx2) / det;
    const e = P0[0] - a * L0[0] - c * L0[1];
    const f = P0[1] - b * L0[0] - d * L0[1];
    ctx.setTransform(a * dpr, b * dpr, c * dpr, d * dpr, e * dpr, f * dpr);
    return true;
  }

  function corner(s, v) {
    const { p, w } = at(s);
    const half = geo.wd / 2;
    const k = (v - 0.5) * 2 * half;
    return proj(p[0] + w[0] * k, p[1] + w[1] * k, p[2] + w[2] * k);
  }

  function drawStrip(sMax) {
    const cl = geo.cellLen;
    const fr = ((st.phase % cl) + cl) % cl;
    const base = Math.floor(st.phase / cl);
    const n = Math.max(1, imgs.length);
    const cells = [];
    for (let k = 0; ; k++) {
      const s0 = (k - 1) * cl + fr;
      if (s0 >= sMax) break;
      if (s0 + cl <= 0) continue;
      const mid = at(clamp(s0 + cl / 2, 0, geo.L)).p;
      const pr = proj(mid[0], mid[1], mid[2]);
      cells.push({ k, s0, z: pr[2] });
    }
    cells.sort((a, b) => a.z - b.z);

    const SL = 4;
    const cW = CW;
    const cH = cellHeight();
    for (const c of cells) {
      const idx = (((c.k - base) % n) + n) % n;
      const img = imgs[idx];
      const number = ((((c.k - base) % 99) + 99) % 99) + 1;
      for (let j = 0; j < SL; j++) {
        const u0 = j / SL;
        const u1 = (j + 1) / SL;
        const sa = c.s0 + u0 * cl;
        const sb = c.s0 + u1 * cl;
        if (sb <= 0 || sa >= sMax) continue;
        const A = corner(sa, 0);
        const B = corner(sb, 0);
        const C = corner(sb, 1);
        const D = corner(sa, 1);
        const front =
          (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]) > 0;
        let clipEnd = u1;
        if (sb > sMax) clipEnd = u0 + (sMax - sa) / cl;

        // solid backing so no slivers show between pieces
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.beginPath();
        ctx.moveTo(A[0], A[1]);
        ctx.lineTo(B[0], B[1]);
        ctx.lineTo(C[0], C[1]);
        ctx.lineTo(D[0], D[1]);
        ctx.closePath();
        ctx.fillStyle = front ? colors.film : colors.goldDark;
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 1;
        if (clipEnd >= u1) {
          ctx.fill();
          ctx.stroke();
        }

        const tris = [
          [A, B, D, [u0 * cW, 0], [u1 * cW, 0], [u0 * cW, cH]],
          [C, D, B, [u1 * cW, cH], [u0 * cW, cH], [u1 * cW, 0]],
        ];
        for (const [P0, P1, P2, L0, L1, L2] of tris) {
          ctx.save();
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.beginPath();
          ctx.moveTo(P0[0], P0[1]);
          ctx.lineTo(P1[0], P1[1]);
          ctx.lineTo(P2[0], P2[1]);
          ctx.closePath();
          ctx.clip();
          if (setTriangleTransform(P0, P1, P2, L0, L1, L2)) {
            ctx.beginPath();
            ctx.rect(u0 * cW - 0.5, -1, (clipEnd - u0) * cW + 1, cH + 2);
            ctx.clip();
            drawCellArt(img, front, number);
          }
          ctx.restore();
        }
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawReel(p) {
    const { R, rc } = geo;
    const a = norm([0.2, -0.08, 1]);
    let e1 = norm(cross(a, [0, 1, 0]));
    const e2 = cross(a, e1);
    const th = R * 0.5;
    const rot = -st.phase / (R * 0.5);
    const Rw = lerp(R * 0.93, R * 0.4, p);

    const ring = (rad, off, n, phi = 0, cx = 0, cy = 0) => {
      const out = [];
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * TAU + phi;
        const lx = cx + rad * Math.cos(ang);
        const ly = cy + rad * Math.sin(ang);
        const x = rc.x + a[0] * off + e1[0] * lx + e2[0] * ly;
        const y = rc.y + a[1] * off + e1[1] * lx + e2[1] * ly;
        const z = a[2] * off + e1[2] * lx + e2[2] * ly;
        out.push(proj(x, y, z));
      }
      return out;
    };
    const poly = (pts) => {
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
    };

    // back flange
    ctx.beginPath();
    poly(ring(R, -th / 2, 64));
    ctx.fillStyle = colors.goldDark;
    ctx.fill();

    // wound film: side wall
    const f1 = ring(Rw, -th * 0.46, 56);
    const f2 = ring(Rw, th * 0.46, 56);
    for (let i = 0; i < 56; i++) {
      const j = (i + 1) % 56;
      ctx.beginPath();
      ctx.moveTo(f1[i][0], f1[i][1]);
      ctx.lineTo(f1[j][0], f1[j][1]);
      ctx.lineTo(f2[j][0], f2[j][1]);
      ctx.lineTo(f2[i][0], f2[i][1]);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? colors.film : colors.edge;
      ctx.fill();
    }
    // wound film: face with spiral rings
    ctx.beginPath();
    poly(ring(Rw, th * 0.46, 56));
    ctx.fillStyle = colors.film;
    ctx.fill();
    ctx.strokeStyle = colors.edge;
    ctx.lineWidth = 1.2;
    for (let r = R * 0.22; r < Rw; r += R * 0.06) {
      ctx.beginPath();
      poly(ring(r, th * 0.46, 40));
      ctx.stroke();
    }

    // front flange with spoke windows
    const outer = ring(R, th / 2, 72);
    ctx.beginPath();
    poly(outer);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * TAU + rot;
      const cx = Math.cos(ang) * R * 0.6;
      const cy = Math.sin(ang) * R * 0.6;
      poly(ring(R * 0.2, th / 2, 28, 0, cx, cy));
    }
    poly(ring(R * 0.13, th / 2, 20));
    const c0 = proj(rc.x - R, rc.y - R, 0);
    const c1 = proj(rc.x + R, rc.y + R, 0);
    const g = ctx.createLinearGradient(c0[0], c0[1], c1[0], c1[1]);
    g.addColorStop(0, colors.gold);
    g.addColorStop(1, colors.goldDark);
    ctx.fillStyle = g;
    ctx.fill("evenodd");
    ctx.lineWidth = 2;
    ctx.strokeStyle = colors.goldDark;
    ctx.beginPath();
    poly(outer);
    ctx.stroke();

    // hub
    ctx.beginPath();
    poly(ring(R * 0.3, th / 2 + 0.002, 40));
    ctx.fillStyle = colors.film;
    ctx.fill();
    ctx.beginPath();
    poly(ring(R * 0.1, th / 2 + 0.004, 24));
    ctx.fillStyle = colors.gold;
    ctx.fill();
  }

  // ---------- loop ----------
  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    build();
    if (reduceMotion) frame(performance.now());
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    frameCount++;
    if (getColors && frameCount % 90 === 0) {
      colors = { ...DEFAULT_COLORS, ...getColors() };
    }

    if (!reduceMotion) {
      if (!st.hold) st.p = easeOut((now - t0 - 300) / 3400);
      st.kick *= Math.pow(0.04, dt);
      if (!st.hold) st.phase += (0.1 + st.kick) * dt;
      st.yaw += (st.tyaw - st.yaw) * Math.min(1, dt * 3);
      st.pitch += (st.tpitch - st.pitch) * Math.min(1, dt * 3);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const sMax = st.p * geo.L * 0.985;
    drawStrip(sMax);
    drawReel(st.p);

    if (!reduceMotion) raf = requestAnimationFrame(frame);
  }

  // ---------- input ----------
  const onMove = (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    st.tyaw = nx * 0.22;
    st.tpitch = ny * 0.12;
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      st.phase += (dx + dy) / (H * 0.5) * 0.5;
      st.kick = clamp(st.kick + (dx + dy) * 0.004, -2, 3);
    }
  };
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  const onDown = (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  };
  const onUp = () => {
    dragging = false;
  };
  const onWheel = (e) => {
    st.kick = clamp(st.kick + e.deltaY * 0.0018, -2, 3);
  };

  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("resize", resize);

  resize();
  if (!reduceMotion) raf = requestAnimationFrame(frame);

  // test hook: render a fixed moment
  const api = {
    stop() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
    },
    state: st,
    renderAt(p, phase) {
      cancelAnimationFrame(raf);
      st.hold = true;
      st.p = p;
      st.phase = phase;
      frame(performance.now());
      cancelAnimationFrame(raf);
    },
  };
  return api;
}

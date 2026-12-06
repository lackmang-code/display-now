// 시뮬레이션 — HUD 앞유리의 두 면 반사로 생기는 이중상과, 쐐기형 PVB 중간막으로 두 상을 겹치는 조건을 본다.
// 왼쪽은 앞유리 단면(바깥 유리 / PVB / 안쪽 유리)을 입체로 그리고 주상·이중상 광선과 허상 위치를 표시한다.
// 오른쪽 위는 운전자에게 보이는 표시, 아래는 남은 각간격을 사람 눈 기준 두 가지와 비교한 막대다.
//
// 모델과 한계
// - 2차원 평판 기하광학. 판 두께 t, 굴절률 n, 입사각 θi, 유리 속 굴절각 θt(sinθt = sinθi/n).
// - 바깥 면 반사광의 평행 이동 s = 2t·tanθt·cosθi. 눈에서 본 두 상의 각간격 Δθ ≈ s/VID (VID = Ri + Rv).
//   Hughes US5013134A 명세서의 평판 식 (1)~(3)의 작은 각 극한과 같다.
// - 쐐기각 α에서 바깥 면 반사광이 꺾이는 각 δ ≈ 2n·α·cosθt/cosθi. 남는 각간격 = (s − δ·Ri)/VID.
//   두 상이 겹치는 쐐기각 α0 = s·cosθi/(2n·cosθt·Ri). 광선추적(테커 도구 hud_raytrace.py)과 1% 안에서 맞는다.
// - 기준선: Harman US11887220B2의 실험 인지 한계 1/60°(0.29 mrad), Lumetrics SPIE 2016의 눈 각분해능 약 0.2 mrad.
// - 앞유리 곡률, 투사 광학 수차, 편광에 따른 두 상 밝기 차이, 유리–PVB 내부 경계 반사는 넣지 않았다.
// - 그림의 두께·쐐기각·광선 각은 보이도록 키웠다. 허상 사이 간격만 계산값에 비례한다.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 440;
const N_GLASS = 1.52;
const LIM_HARMAN = (Math.PI / 180) / 60; // rad
const LIM_EYE = 0.2e-3; // rad

const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const GLASS = [124, 196, 228];
const PVB = [246, 185, 74];
const PRIM = '#5ce08a';
const GHOST = '#ff8a5c';
const OK = '#1fdc6a';
const BAD = '#ff5a36';
const DX = -34;
const DY = -22;

const PRESETS = [
  { key: 'static', label: 'Static HUD, 2.5 m', s: { t: 4.96, th: 65, vid: 2.5, rv: 0.8, a: 0 } },
  { key: 'ar', label: 'AR-HUD, 10 m', s: { t: 4.96, th: 65, vid: 10, rv: 0.8, a: 0 } },
  { key: 'thin', label: 'Thin 1.1 / 0.76 / 1.1', s: { t: 3.06, th: 65, vid: 2.5, rv: 0.8, a: 0 } },
];

export function solve(s) {
  const t = s.t * 1e-3;
  const ti = (s.th * Math.PI) / 180;
  const tt = Math.asin(Math.sin(ti) / N_GLASS);
  const shift = 2 * t * Math.tan(tt) * Math.cos(ti);
  const Ri = Math.max(0.05, s.vid - s.rv);
  const dtheta = shift / s.vid;
  const a0 = (shift * Math.cos(ti)) / (2 * N_GLASS * Math.cos(tt) * Ri);
  const a = s.a * 1e-3;
  const delta = (2 * N_GLASS * a * Math.cos(tt)) / Math.cos(ti);
  const resid = (shift - delta * Ri) / s.vid;
  return { shift, dtheta, a0, resid, Ri, tt };
}

const arcmin = (rad) => (rad * 180 * 60) / Math.PI;

function pill(ctx, s, x, y, col = INK, size = 12, align = 'center') {
  ctx.font = `700 ${size}px ${FONT}`;
  const w = ctx.measureText(s).width;
  const pad = 6;
  const h = size + 9;
  const left = align === 'left' ? x : align === 'right' ? x - w - pad * 2 : x - w / 2 - pad;
  ctx.fillStyle = 'rgba(8,11,14,.82)';
  ctx.beginPath();
  ctx.roundRect(left, y - h / 2, w + pad * 2, h, 5);
  ctx.fill();
  ctx.fillStyle = col;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, left + pad, y + 1);
}

export function mount(container) {
  const state = { ...PRESETS[0].s, preset: 'static' };

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Two glass surfaces reflect the HUD image. Tilt the interlayer until the two images merge.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Case</label>
          <div class="sim-toggle-group" data-presets style="flex-wrap:wrap">
            ${PRESETS.map((p) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 140px;min-width:0" data-p="${p.key}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Windshield thickness <span data-out="t"></span> mm</label>
          <input type="range" min="2" max="6" step="0.02" data-in="t" />
        </div>
        <div class="sim-control">
          <label>Angle of incidence <span data-out="th"></span>°</label>
          <input type="range" min="50" max="72" step="0.5" data-in="th" />
        </div>
        <div class="sim-control">
          <label>Virtual image distance <span data-out="vid"></span> m</label>
          <input type="range" min="2" max="15" step="0.1" data-in="vid" />
        </div>
        <div class="sim-control">
          <label>Eye to windshield <span data-out="rv"></span> m</label>
          <input type="range" min="0.6" max="1.2" step="0.05" data-in="rv" />
        </div>
        <div class="sim-control">
          <label>Wedge angle <span data-out="a"></span> mrad</label>
          <input type="range" min="0" max="1" step="0.005" data-in="a" />
        </div>
        <div class="sim-control">
          <button type="button" class="sim-toggle-btn" data-fit style="width:100%">Set the wedge that merges the images</button>
        </div>
        <div class="sim-readout" data-out="readout"></div>
      </div>
    </div>`;

  const canvas = container.querySelector('canvas');
  const ctx = hidpi(canvas, W, H);
  const out = (k) => container.querySelector(`[data-out="${k}"]`);
  const inputs = [...container.querySelectorAll('[data-in]')];
  const pbtns = [...container.querySelectorAll('[data-p]')];
  const fitBtn = container.querySelector('[data-fit]');

  function text(s, x, y, color, size, weight, align) {
    ctx.font = `${weight || 600} ${size || 13}px ${FONT}`;
    ctx.fillStyle = color || INK;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  }
  function poly(pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }
  function line(a, b, col, w, dash) {
    ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.setLineDash([]);
  }
  function arrowHead(a, b, col) {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const s = 8;
    poly([b, [b[0] - s * Math.cos(ang - 0.45), b[1] - s * Math.sin(ang - 0.45)], [b[0] - s * Math.cos(ang + 0.45), b[1] - s * Math.sin(ang + 0.45)]], col);
  }
  const rgb = (c, k = 1, al = 1) => `rgba(${c.map((v) => Math.round(Math.min(255, v * k))).join(',')},${al})`;
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const sh = (p) => [p[0] + DX, p[1] + DY];

  // 화면 좌표(y 아래)에서 앞유리 단면. 운전자는 왼쪽, 차 앞은 오른쪽.
  function drawScene(s, r) {
    const ti = (s.th * Math.PI) / 180;
    // 눈으로 가는 반사광 방향 rv = (-1, 0). 안쪽 법선 nIn은 rv를 θ만큼 아래로 돌린 방향.
    // 눈은 상을 약간 내려다본다(그림용 6°). 그래서 허상 쪽 연장선은 유리에서 위로 멀어진다.
    const phiR = Math.PI - (6 * Math.PI) / 180;
    const rv = [Math.cos(phiR), Math.sin(phiR)]; // 화면 좌표: 아래가 +y
    const phiN = phiR - ti;
    const nIn = [Math.cos(phiN), Math.sin(phiN)];
    const u = [Math.cos(phiN - Math.PI / 2), Math.sin(phiN - Math.PI / 2)]; // 유리면 방향(오른쪽 아래로)
    const dIn = [rv[0] - 2 * (rv[0] * nIn[0] + rv[1] * nIn[1]) * nIn[0], rv[1] - 2 * (rv[0] * nIn[0] + rv[1] * nIn[1]) * nIn[1]];
    const P = [210, 236];
    const out = [-nIn[0], -nIn[1]]; // 차 밖 방향
    const Tpx = 10 + s.t * 5.2; // 그림 두께
    const aVis = Math.min(0.11, s.a * 0.11); // 그림 쐐기(rad)
    const HALF = 150;
    const A = add(P, u, -HALF); // 위 끝(운전자 쪽)
    const B = add(P, u, HALF); // 아래 끝
    // 바깥 면: 위 끝이 더 두껍다(쐐기)
    const thick = (f) => Tpx + aVis * HALF * (1 - f); // f: -1 위 끝, +1 아래 끝 → 위가 두껍다
    const outerAt = (f) => add(add(P, u, f * HALF), out, thick(f));
    const layerAt = (f, k) => add(add(P, u, f * HALF), out, k);
    const glassIn = 0.36 * Tpx;
    const glassOut = 0.36 * Tpx;
    const pvbIn = (f) => glassIn;
    const pvbOut = (f) => thick(f) - glassOut;

    const layers = [
      { a: () => 0, b: () => glassIn, col: GLASS },
      { a: pvbIn, b: pvbOut, col: PVB },
      { a: pvbOut, b: thick, col: GLASS },
    ];
    // 윗면(옆으로 뻗은 입체)
    const topOuter = [outerAt(-1), outerAt(1), sh(outerAt(1)), sh(outerAt(-1))];
    poly(topOuter, rgb(GLASS, 0.75, 0.55), 'rgba(255,255,255,.18)', 1);
    // 끝면(위 끝)
    layers.forEach((L) => {
      const a0 = layerAt(-1, L.a(-1)), b0 = layerAt(-1, L.b(-1));
      poly([a0, b0, sh(b0), sh(a0)], rgb(L.col, 1.05, 0.9), 'rgba(0,0,0,.3)', 0.6);
    });
    // 앞면(단면)
    layers.forEach((L) => {
      poly([layerAt(-1, L.a(-1)), layerAt(1, L.a(1)), layerAt(1, L.b(1)), layerAt(-1, L.b(-1))], rgb(L.col, 0.95, 0.85), 'rgba(0,0,0,.35)', 0.8);
    });
    // 안쪽 면(실내 쪽) 반투명 띠
    poly([A, B, sh(B), sh(A)], 'rgba(124,196,228,.10)');

    // 허상 위치(유리 너머, 오른쪽). 간격만 계산값에 비례(1 mrad = 26 px).
    const E = add(P, rv, 150);
    const toP = [P[0] - E[0], P[1] - E[1]];
    const lenEP = Math.hypot(toP[0], toP[1]);
    const dirEP = [toP[0] / lenEP, toP[1] / lenEP];
    const I = add(E, dirEP, lenEP + 150);
    const sep = Math.max(-46, Math.min(46, r.resid * 1e3 * 26));
    const perp = [0, -1];
    const Ig = add(I, perp, sep);
    // 이중상 광선이 안쪽 면을 지나는 점 Q: E→Ig 직선과 안쪽 면의 교점
    const dg = [Ig[0] - E[0], Ig[1] - E[1]];
    const denom = dg[0] * nIn[0] + dg[1] * nIn[1];
    const tq = ((P[0] - E[0]) * nIn[0] + (P[1] - E[1]) * nIn[1]) / denom;
    const Q = add(E, dg, tq);
    // 유리 속 경로(그림용): 바깥 면에서 반사해 Q로 나온다
    const tanT = Math.tan(r.tt);
    const step = thick(0) * tanT;
    const O = add(add(Q, u, step), out, thick(0) - 1);
    const P0 = add(Q, u, 2 * step);
    const S = add(P, dIn, -170);
    // 영상 생성 장치
    poly([add(S, [-26, 0]), add(S, [26, 0]), add(S, [26, 16]), add(S, [-26, 16])], '#2a3440', '#4b5a6a', 1);
    text('PGU + mirrors', S[0], S[1] + 30, MUTE, 11, 600, 'center');
    // 들어오는 광선
    line(S, P, PRIM, 2.2);
    line(S, P0, GHOST, 1.8);
    line(P0, O, GHOST, 1.8);
    line(O, Q, GHOST, 1.8);
    // 눈으로 가는 광선
    line(P, E, PRIM, 2.4); arrowHead(P, E, PRIM);
    line(Q, E, GHOST, 2); arrowHead(Q, add(E, [Q[0] - E[0], Q[1] - E[1]], 0.08), GHOST);
    // 허상 쪽 연장(점선)
    line(P, I, 'rgba(92,224,138,.55)', 1.4, [5, 5]);
    line(Q, Ig, 'rgba(255,138,92,.55)', 1.4, [5, 5]);
    ctx.fillStyle = PRIM; ctx.beginPath(); ctx.arc(I[0], I[1], 6, 0, Math.PI * 2); ctx.fill();
    if (Math.abs(sep) > 1.5) { ctx.fillStyle = GHOST; ctx.beginPath(); ctx.arc(Ig[0], Ig[1], 5, 0, Math.PI * 2); ctx.fill(); }
    pill(ctx, Math.abs(sep) > 1.5 ? 'image + ghost' : 'one image', Math.min(I[0], Ig[0]) - 12, Math.min(I[1], Ig[1]) - 20, Math.abs(sep) > 1.5 ? GHOST : PRIM, 11, 'right');
    // 눈
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(E[0] - 4, E[1], 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = BG; ctx.beginPath(); ctx.arc(E[0] - 2, E[1], 3, 0, Math.PI * 2); ctx.fill();
    text('eye', E[0] - 6, E[1] + 20, MUTE, 11, 600, 'center');
    pill(ctx, s.a > 0 ? 'glass / wedge PVB / glass' : 'glass / PVB / glass', outerAt(-0.75)[0] + 4, outerAt(-0.75)[1] - 16, rgb(GLASS), 11, 'left');
    pill(ctx, 'inner surface', B[0] - 6, B[1] + 16, rgb(GLASS), 11, 'right');
  }

  function drawView(s, r) {
    const x0 = 398, y0 = 58, w = 206, h = 150;
    const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
    g.addColorStop(0, '#2b3a4a'); g.addColorStop(0.55, '#3b4652'); g.addColorStop(1, '#22272d');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.stroke();
    // 도로
    poly([[x0 + w * 0.42, y0 + h * 0.55], [x0 + w * 0.58, y0 + h * 0.55], [x0 + w * 0.95, y0 + h], [x0 + w * 0.05, y0 + h]], '#2c3036');
    text("Driver's view", x0, y0 - 16, INK, 14, 700);
    const px = 2.8; // px per arcmin
    const off = Math.max(-40, Math.min(40, arcmin(r.resid) * px));
    const cx = x0 + w / 2, cy = y0 + 58;
    const glyph = (dy, col, al) => {
      ctx.globalAlpha = al;
      ctx.font = `800 30px ${FONT}`; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('60', cx - 22, cy + dy);
      ctx.font = `700 13px ${FONT}`; ctx.fillText('km/h', cx + 26, cy + dy + 6);
      ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 30, cy + 40 + dy); ctx.lineTo(cx, cy + 26 + dy); ctx.lineTo(cx + 30, cy + 40 + dy); ctx.stroke();
      ctx.globalAlpha = 1;
    };
    if (Math.abs(off) > 0.4) glyph(-off, '#bdf7d0', 0.5);
    glyph(0, '#bdf7d0', 0.95);
    text('offset enlarged: 1 arcmin = 2.8 px', x0, y0 + h + 14, MUTE, 11, 600);
  }

  function drawBars(s, r) {
    const x0 = 398, x1 = 604, y = 270;
    const MAX = 6; // arcmin
    const X = (v) => x0 + (Math.min(MAX, v) / MAX) * (x1 - x0);
    text('Remaining separation', x0, y - 26, INK, 14, 700);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(x0, y, x1 - x0, 22);
    const v = Math.abs(arcmin(r.resid));
    const col = r.resid * 1 === 0 || Math.abs(r.resid) <= LIM_EYE ? OK : Math.abs(r.resid) <= LIM_HARMAN ? '#e6c84a' : BAD;
    ctx.fillStyle = col; ctx.fillRect(x0, y, X(v) - x0, 22);
    for (const [lim, lab, dy] of [[LIM_EYE, '0.2 mrad (Lumetrics)', 40], [LIM_HARMAN, "1' (Harman)", 58]]) {
      const xx = X(arcmin(lim));
      line([xx, y - 6], [xx, y + 28], INK, 1.4, [3, 3]);
      text(lab, xx, y + dy, MUTE, 11, 600, 'center');
    }
    for (let k = 0; k <= MAX; k += 2) text(`${k}'`, X(k), y + 78, MUTE, 11, 600, 'center');
    text('arcmin', x1, y + 96, MUTE, 11, 600, 'right');
    const over = r.resid < -1e-7;
    text(`${v.toFixed(2)}'  (${(Math.abs(r.resid) * 1e3).toFixed(3)} mrad)${over ? ', over-corrected' : ''}`, x0, y + 122, INK, 13, 700);
  }

  function draw(s, r) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    text('Windshield section', 20, 26, INK, 15, 700);
    text('thickness, wedge and ray angles enlarged', 20, 46, MUTE, 11, 600);
    drawScene(s, r);
    drawView(s, r);
    drawBars(s, r);
    text('green: inner-surface image   orange: outer-surface ghost', 20, H - 18, MUTE, 11, 600);
  }

  function refresh() {
    for (const el of inputs) {
      const k = el.dataset.in;
      el.value = String(state[k]);
      out(k).textContent = k === 'a' ? state.a.toFixed(3) : k === 't' ? state.t.toFixed(2) : k === 'th' ? state.th.toFixed(1) : k === 'rv' ? state.rv.toFixed(2) : state[k].toFixed(1);
    }
    for (const b of pbtns) b.setAttribute('aria-pressed', String(b.dataset.p === state.preset));
    const r = solve(state);
    draw(state, r);
    out('readout').innerHTML =
      `surface offset s <strong>${(r.shift * 1e3).toFixed(2)}</strong> mm · without wedge <strong>${arcmin(r.dtheta).toFixed(2)}'</strong> (${(r.dtheta * 1e3).toFixed(2)} mrad)<br>` +
      `wedge that merges the images <strong>${(r.a0 * 1e3).toFixed(3)}</strong> mrad`;
  }

  for (const el of inputs) {
    el.addEventListener('input', (e) => {
      state[el.dataset.in] = Number(e.target.value);
      state.preset = '';
      refresh();
    });
  }
  for (const b of pbtns) {
    b.addEventListener('click', () => {
      Object.assign(state, PRESETS.find((q) => q.key === b.dataset.p).s);
      state.preset = b.dataset.p;
      refresh();
    });
  }
  fitBtn.addEventListener('click', () => {
    const r = solve(state);
    state.a = Math.min(1, Math.round(r.a0 * 1e3 / 0.005) * 0.005);
    refresh();
  });
  refresh();
}

export default mount;

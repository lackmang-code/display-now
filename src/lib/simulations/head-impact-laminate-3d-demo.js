// 시뮬레이션 — 차량 디스플레이 접합 커버에 머리 모형(또는 낙하 구)이 부딪칠 때, 받침의 강성과 좌굴이 감속도와 처짐을 어떻게 바꾸는지 본다.
// 왼쪽은 접합 커버(유리 / PVB / 유리)와 받침, 충격체의 3D 장면(재생하면 충돌을 시간 순서로 보여 준다), 오른쪽은 감속도-시간 그래프다.
//
// 모델과 한계
// - 1자유도 질량-스프링. 충격체 질량 m이 속도 v로 커버에 닿고, 커버와 받침을 하나의 스프링으로 둔다. 커버의 휨·파손은 계산하지 않는다.
// - 받침은 선형(강성 k)이거나, 좌굴 하중 F_b를 넘으면 강성이 k의 5%로 떨어지는 이중선형이다. 하중 제거도 같은 길을 따른다(비선형 탄성).
//   좌굴 받침의 착상은 코닝 연구진 GPD 2025(Shubin 외)이고, 그 논문의 해석은 감속도를 33~42% 낮췄다. 이 시뮬의 k·F_b 값은 그 논문의 값이 아니다.
// - 시간 적분은 0.005 ms 간격의 속도 베를레. 감속도 a = F/m, 80 g를 연속으로 넘은 가장 긴 시간을 잰다(FMVSS 201 S5.1: 80 g를 3 ms 넘게 이어서 넘지 않는다).
//   이 기준은 6.8 kg 머리 모형에만 적용된다. 낙하 구의 g 값은 비교용이다.
// - 충격체: FMVSS 201 머리 모형 6.8 kg, 24 km/h(약 151 J, 3편). AGC US11077645B2 시험 구 19.6 kg, 793 mm 낙하(3.94 m/s, 약 152 J).
//   두 충격체는 에너지가 같아 같은 받침에서 최대 힘과 최대 처짐이 같고(선형이면 F = √(2Ek)), 감속도만 질량에 반비례해 달라진다.
// - 처짐 50 mm는 코닝 US12545111B2가 든 침입 한계다.
// - 그림의 판 두께와 처짐은 보이도록 키웠다.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 460;
const G0 = 9.81;

const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const GLASS = [124, 196, 228];
const PVB = [246, 185, 74];
const STEEL = [150, 160, 176];
const OK = '#1fdc6a';
const BAD = '#ff5a36';
const OTHER = 'rgba(185,185,176,.55)';

const IMPACTORS = {
  head: { label: 'FMVSS 201 head form, 6.8 kg, 24 km/h', m: 6.8, v: 24 / 3.6, r: 82.5 },
  ball: { label: 'AGC drop ball, 19.6 kg, 793 mm', m: 19.6, v: Math.sqrt(2 * G0 * 0.793), r: 82.5 },
};

export function simulate(m, v, k, Fb) {
  const k2 = 0.05 * k;
  const force = (x) => {
    if (x <= 0) return 0;
    if (!Fb || k * x <= Fb) return k * x;
    const xb = Fb / k;
    return Fb + k2 * (x - xb);
  };
  const dt = 5e-6;
  let x = 0, u = v, t = 0;
  let a = -force(x) / m;
  const pts = [];
  let xmax = 0, Fmax = 0, over = 0, overMax = 0;
  for (let i = 0; i < 200000; i++) {
    x += u * dt + 0.5 * a * dt * dt;
    const an = -force(x) / m;
    u += 0.5 * (a + an) * dt;
    a = an;
    t += dt;
    const F = force(x);
    const g = F / m / G0;
    if (g > 80) { over += dt; overMax = Math.max(overMax, over); } else over = 0;
    xmax = Math.max(xmax, x);
    Fmax = Math.max(Fmax, F);
    if (i % 20 === 0) pts.push({ t, x, g });
    if (x <= 0 && u < 0) break;
  }
  pts.push({ t, x: 0, g: 0 });
  return { pts, xmax, Fmax, gmax: Fmax / m / G0, over80: overMax, T: t, E: 0.5 * m * v * v };
}

function pill(ctx, s, x, y, col = INK, size = 13, align = 'center') {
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

const rgb = (c, k = 1) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(',')})`;

export function mount(container) {
  const state = { imp: 'head', k: 1.0, fb: 0 };
  let raf = 0, t0 = 0, playing = false, tNow = -1;

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Hit a laminated in-car cover with the same energy two ways.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <button type="button" class="sim-toggle-btn" data-play aria-pressed="false">Play impact</button>
        </div>
        <div class="sim-control">
          <label>Impactor</label>
          <div class="sim-toggle-group" style="flex-wrap:wrap">
            ${Object.entries(IMPACTORS).map(([k, p]) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 160px;min-width:0" data-i="${k}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Support stiffness <span data-out="k"></span> kN/mm</label>
          <input type="range" min="0.2" max="3" step="0.05" data-in="k" />
        </div>
        <div class="sim-control">
          <label>Buckling load <span data-out="fb"></span></label>
          <input type="range" min="0" max="15" step="0.5" data-in="fb" />
        </div>
        <div class="sim-readout" data-out="readout"></div>
      </div>
    </div>`;

  const canvas = container.querySelector('canvas');
  const ctx = hidpi(canvas, W, H);
  const out = (k) => container.querySelector(`[data-out="${k}"]`);
  const inputs = [...container.querySelectorAll('[data-in]')];
  const ibtns = [...container.querySelectorAll('[data-i]')];
  const play = container.querySelector('[data-play]');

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

  const runs = () => {
    const k = state.k * 1e6; // N/m
    const fb = state.fb > 0 ? state.fb * 1e3 : 0;
    const res = {};
    for (const key of Object.keys(IMPACTORS)) res[key] = simulate(IMPACTORS[key].m, IMPACTORS[key].v, k, fb);
    return res;
  };

  // 접합 커버 한 장(사선 투영). 가운데가 처짐 d(px)만큼 내려간다.
  function drawScene(r, x_m, imp) {
    const X0 = 40, X1 = 300, Y0 = 250, DX = 60, DY = -44;
    const NSEG = 30;
    const sc = 2.2; // px per mm, 처짐 확대
    const d = Math.min(x_m * 1000 * sc, 120);
    const layers = [
      { th: 9, col: GLASS }, { th: 7, col: PVB }, { th: 9, col: GLASS },
    ];
    const prof = (u) => d * Math.exp(-((u - 0.5) ** 2) / 0.035); // u 0..1
    // 받침(브래킷) 두 개와 스프링
    const totalTh = layers.reduce((s, l) => s + l.th, 0);
    const baseY = Y0 + totalTh + 150;
    poly([[X0 - 10, baseY], [X1 + 10, baseY], [X1 + 10 + DX, baseY + DY], [X0 - 10 + DX, baseY + DY]], 'rgba(255,255,255,.06)', 'rgba(255,255,255,.18)');
    for (const u of [0.18, 0.5, 0.82]) {
      const x = X0 + (X1 - X0) * u + DX / 2;
      const top = Y0 + totalTh + prof(u) + DY / 2;
      const bot = baseY + DY / 2;
      ctx.strokeStyle = rgb(STEEL); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x, top);
      const n = 8;
      for (let i = 1; i < n; i++) ctx.lineTo(x + (i % 2 ? 9 : -9), top + ((bot - top) * i) / n);
      ctx.lineTo(x, bot); ctx.stroke();
    }
    // 판: 윗면 → 옆면 → 앞면(층)
    const topPts = [];
    for (let i = 0; i <= NSEG; i++) { const u = i / NSEG; topPts.push([X0 + (X1 - X0) * u, Y0 + prof(u)]); }
    const shf = (p) => [p[0] + DX, p[1] + DY];
    for (let i = 0; i < NSEG; i++) {
      const p = topPts[i], q = topPts[i + 1];
      const slope = (q[1] - p[1]) / (q[0] - p[0]);
      poly([p, q, shf(q), shf(p)], rgb(GLASS, 1.0 - Math.max(-0.25, Math.min(0.25, slope * 0.6))));
    }
    // 오른쪽 옆면
    let yy = 0;
    for (const L of layers) {
      const a = [X1, Y0 + yy], b = [X1, Y0 + yy + L.th];
      poly([a, b, shf(b), shf(a)], rgb(L.col, 0.7));
      yy += L.th;
    }
    // 앞면
    yy = 0;
    for (const L of layers) {
      const pts = [];
      for (let i = 0; i <= NSEG; i++) { const u = i / NSEG; pts.push([X0 + (X1 - X0) * u, Y0 + yy + prof(u)]); }
      for (let i = NSEG; i >= 0; i--) { const u = i / NSEG; pts.push([X0 + (X1 - X0) * u, Y0 + yy + L.th + prof(u)]); }
      poly(pts, rgb(L.col, 0.92), 'rgba(10,14,18,.5)', 1);
      yy += L.th;
    }
    // 충격체(구): 판 가운데 위
    const cx = X0 + (X1 - X0) * 0.5 + DX / 2;
    const Rpx = imp === 'head' ? 46 : 46;
    const gap = 0;
    const cy = Y0 + DY / 2 + d - Rpx - gap;
    const grd = ctx.createRadialGradient(cx - Rpx * 0.35, cy - Rpx * 0.4, Rpx * 0.1, cx, cy, Rpx);
    if (imp === 'head') { grd.addColorStop(0, '#ffe2c6'); grd.addColorStop(0.55, '#d99a6c'); grd.addColorStop(1, '#6b3d22'); }
    else { grd.addColorStop(0, '#e9edf2'); grd.addColorStop(0.5, '#8d96a3'); grd.addColorStop(1, '#2b3139'); }
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(cx + 10, Y0 + DY / 2 + d + 2, Rpx * 0.8, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, cy, Rpx, 0, Math.PI * 2); ctx.fill();
    if (tNow < 0) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx, cy + Rpx + 8); ctx.lineTo(cx, cy + Rpx + 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 7, cy + Rpx + 32); ctx.lineTo(cx, cy + Rpx + 42); ctx.lineTo(cx + 7, cy + Rpx + 32); ctx.stroke(); }
    pill(ctx, `${IMPACTORS[imp].m} kg · ${IMPACTORS[imp].v.toFixed(2)} m/s`, cx, cy - Rpx - 14, INK, 12);
    pill(ctx, 'glass 1.1 / PVB 0.76 / glass 1.1 mm', X0 - 6, Y0 + totalTh + d * 0.15 + 24, MUTE, 11, 'left');
    pill(ctx, `deflection ${(x_m * 1000).toFixed(1)} mm`, X0 - 6, baseY + 22, x_m * 1000 > 50 ? BAD : INK, 12, 'left');
  }

  function drawGraph(res) {
    const gx0 = 360, gx1 = 600, y0 = 90, y1 = 330;
    const Tmax = Math.max(res.head.T, res.ball.T) * 1000;
    const gmax = Math.max(150, res.head.gmax * 1.1, res.ball.gmax * 1.1);
    const X = (t) => gx0 + (t * 1000 / Tmax) * (gx1 - gx0);
    const Y = (g) => y1 - (g / gmax) * (y1 - y0);
    text('Deceleration of the impactor', gx0, 56, INK, 14, 700);
    text('time from first contact', gx0, 74, MUTE, 11, 600);
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1;
    const gs = gmax > 300 ? 100 : 50;
    for (let g = 0; g <= gmax; g += gs) { ctx.beginPath(); ctx.moveTo(gx0, Y(g)); ctx.lineTo(gx1, Y(g)); ctx.stroke(); text(`${g}`, gx0 - 6, Y(g), MUTE, 11, 600, 'right'); }
    const ts = Tmax > 30 ? 10 : 5;
    for (let t = 0; t <= Tmax; t += ts) text(`${t}`, X(t / 1000), y1 + 14, MUTE, 11, 600, 'center');
    text('ms', gx1, y1 + 30, INK, 12, 600, 'right');
    text('g', gx0 - 6, y0 - 14, INK, 12, 600, 'right');
    ctx.strokeStyle = BAD; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(gx0, Y(80)); ctx.lineTo(gx1, Y(80)); ctx.stroke(); ctx.setLineDash([]);
    pill(ctx, '80 g', gx1 - 4, Y(80) - 12, BAD, 11, 'right');
    for (const key of ['ball', 'head']) {
      const r = res[key];
      const cur = key === state.imp;
      ctx.strokeStyle = cur ? INK : OTHER; ctx.lineWidth = cur ? 3 : 2;
      ctx.beginPath();
      r.pts.forEach((p, i) => (i ? ctx.lineTo(X(p.t), Y(p.g)) : ctx.moveTo(X(p.t), Y(p.g))));
      ctx.stroke();
    }
    const other = state.imp === 'head' ? 'ball' : 'head';
    const rp = res[other].pts[Math.floor(res[other].pts.length / 2)];
    pill(ctx, other === 'head' ? 'head form' : 'drop ball', X(rp.t), Y(rp.g) - 14, MUTE, 11);
    if (tNow >= 0) { ctx.strokeStyle = OK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(tNow), y0); ctx.lineTo(X(tNow), y1); ctx.stroke(); }
    const r = res[state.imp];
    const pass = state.imp === 'head' ? r.over80 <= 0.003 : null;
    text(`peak force ${(r.Fmax / 1000).toFixed(1)} kN · peak ${Math.round(r.gmax)} g`, gx0, 372, INK, 13, 700);
    text(`above 80 g for ${(r.over80 * 1000).toFixed(1)} ms`, gx0, 394, pass === null ? MUTE : pass ? OK : BAD, 13, 700);
    text(pass === null ? '3 ms rule applies to the head form only' : pass ? 'meets 80 g, 3 ms' : 'exceeds 80 g for more than 3 ms', gx0, 414, pass === null ? MUTE : pass ? OK : BAD, 12, 600);
  }

  function frame(res) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    text('Laminated cover on a support', 20, 26, INK, 15, 700);
    text('plate and deflection enlarged', 20, 46, MUTE, 11, 600);
    const r = res[state.imp];
    let x = r.xmax;
    if (tNow >= 0) {
      const p = r.pts.find((q) => q.t >= tNow) || r.pts[r.pts.length - 1];
      x = p.x;
    }
    drawScene(r, x, state.imp);
    drawGraph(res);
  }

  let cache = null;
  function refresh() {
    for (const el of inputs) {
      const k = el.dataset.in;
      el.value = String(state[k]);
      out(k).textContent = k === 'fb' ? (state.fb > 0 ? `${state.fb.toFixed(1)} kN` : 'off (linear)') : state.k.toFixed(2);
    }
    for (const b of ibtns) b.setAttribute('aria-pressed', String(b.dataset.i === state.imp));
    cache = runs();
    frame(cache);
    const h = cache.head, b = cache.ball;
    out('readout').innerHTML =
      `energy <strong>${h.E.toFixed(0)}</strong> J vs <strong>${b.E.toFixed(0)}</strong> J · peak force ${(h.Fmax / 1000).toFixed(1)} vs ${(b.Fmax / 1000).toFixed(1)} kN<br>` +
      `peak deceleration <strong>${Math.round(h.gmax)}</strong> g (head form) vs <strong>${Math.round(b.gmax)}</strong> g (ball) · deflection ${(h.xmax * 1000).toFixed(1)} mm (limit 50)`;
  }

  function loop(ts) {
    if (!playing) return;
    if (!t0) t0 = ts;
    const r = cache[state.imp];
    tNow = ((ts - t0) / 1000) * (r.T / 2.0); // 충돌 시간을 2초로 늘려 보여 준다
    if (tNow >= r.T) { tNow = -1; playing = false; play.setAttribute('aria-pressed', 'false'); play.textContent = 'Play impact'; }
    frame(cache);
    if (playing) raf = requestAnimationFrame(loop);
  }

  play.addEventListener('click', () => {
    playing = !playing;
    play.setAttribute('aria-pressed', String(playing));
    play.textContent = playing ? 'Stop' : 'Play impact';
    cancelAnimationFrame(raf);
    t0 = 0;
    if (playing) { tNow = 0; raf = requestAnimationFrame(loop); } else { tNow = -1; frame(cache); }
  });
  for (const el of inputs) el.addEventListener('input', (e) => { state[el.dataset.in] = Number(e.target.value); refresh(); });
  for (const b of ibtns) b.addEventListener('click', () => { state.imp = b.dataset.i; refresh(); });
  refresh();
}

export default mount;

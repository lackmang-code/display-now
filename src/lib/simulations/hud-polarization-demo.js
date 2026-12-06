// 시뮬레이션 — HUD 앞유리에서 s편광과 p편광 영상이 얼마나 반사되는지, 앞유리 안 반사층과 편광 선글라스가 무엇을 바꾸는지 본다.
// 왼쪽은 유리 한 면의 s·p 반사율 곡선(프레넬 식), 오른쪽은 운전자에게 돌아오는 세 반사(안쪽 면 S4, 반사층, 바깥 면 S1)의 밝기 막대다.
//
// 모델과 한계
// - 공기–유리(n = 1.52) 한 면의 프레넬 반사율 Rs, Rp. 브루스터각 arctan(n) ≈ 56.7°.
// - 세 반사(흡수·다중 반사 없음, 유리–PVB 내부 경계 반사 없음):
//   안쪽 면 = R, 반사층 = (1 − R)²·RL, 바깥 면 = (1 − R)²·(1 − RL)²·R. R은 고른 편광의 한 면 반사율.
// - 반사층 RL은 편광·파장·각도와 무관한 값으로 둔다(실제 층은 p편광용으로 설계되며 s편광에서는 다르다).
// - 편광 선글라스는 p편광만 투과한다고 둔다(BMW US10551621B2 명세서: 렌즈는 일반적으로 p편광을 투과).
// - 반사층 기준선 10%(청구항 1)와 15%(실시예)는 생고뱅 US11914144B2.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 420;
const N = 1.52;

const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const SCOL = '#ff8a5c';
const PCOL = '#7cc4e4';
const LAYER = '#c9a2ff';
const OK = '#1fdc6a';
const BAD = '#ff5a36';

export function fresnel(thDeg) {
  const ti = (thDeg * Math.PI) / 180;
  const tt = Math.asin(Math.sin(ti) / N);
  const ci = Math.cos(ti), ct = Math.cos(tt);
  const rs = (ci - N * ct) / (ci + N * ct);
  const rp = (N * ci - ct) / (N * ci + ct);
  return { Rs: rs * rs, Rp: rp * rp };
}

export function reflections(thDeg, pol, RL) {
  const f = fresnel(thDeg);
  const R = pol === 's' ? f.Rs : f.Rp;
  const T = 1 - R;
  return { inner: R, layer: T * T * RL, outer: T * T * (1 - RL) * (1 - RL) * R };
}

export function mount(container) {
  const state = { th: 65, pol: 's', RL: 0, glasses: false };

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Switch the HUD image between s and p polarisation and add a reflective layer inside the windshield.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Image polarisation</label>
          <div class="sim-toggle-group">
            <button type="button" class="sim-toggle-btn" data-pol="s">s-polarised</button>
            <button type="button" class="sim-toggle-btn" data-pol="p">p-polarised</button>
          </div>
        </div>
        <div class="sim-control">
          <label>Angle of incidence <span data-out="th"></span>°</label>
          <input type="range" min="0" max="85" step="0.5" data-in="th" />
        </div>
        <div class="sim-control">
          <label>Reflective layer in the windshield <span data-out="RL"></span>%</label>
          <input type="range" min="0" max="25" step="0.5" data-in="RL" />
        </div>
        <div class="sim-control">
          <div class="sim-toggle-group">
            <button type="button" class="sim-toggle-btn" data-glasses>Polarised sunglasses</button>
          </div>
        </div>
        <div class="sim-readout" data-out="readout"></div>
      </div>
    </div>`;

  const canvas = container.querySelector('canvas');
  const ctx = hidpi(canvas, W, H);
  const out = (k) => container.querySelector(`[data-out="${k}"]`);
  const inputs = [...container.querySelectorAll('[data-in]')];
  const polBtns = [...container.querySelectorAll('[data-pol]')];
  const gBtn = container.querySelector('[data-glasses]');

  function text(s, x, y, color, size, weight, align) {
    ctx.font = `${weight || 600} ${size || 13}px ${FONT}`;
    ctx.fillStyle = color || INK;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  }
  function line(a, b, col, w, dash) {
    ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawCurves() {
    const x0 = 56, x1 = 316, y0 = 60, y1 = 330;
    const X = (a) => x0 + (a / 90) * (x1 - x0);
    const YMAX = 40;
    const Y = (r) => y1 - (r / YMAX) * (y1 - y0);
    text('Reflectance of one glass surface', x0 - 40, 28, INK, 14, 700);
    ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1;
    for (let r = 0; r <= YMAX; r += 10) {
      ctx.beginPath(); ctx.moveTo(x0, Y(r)); ctx.lineTo(x1, Y(r)); ctx.stroke();
      text(`${r}`, x0 - 8, Y(r), MUTE, 11, 600, 'right');
    }
    for (let a = 0; a <= 90; a += 15) {
      ctx.beginPath(); ctx.moveTo(X(a), y0); ctx.lineTo(X(a), y1); ctx.stroke();
      text(`${a}°`, X(a), y1 + 14, MUTE, 11, 600, 'center');
    }
    text('%', x0 - 8, y0 - 14, MUTE, 11, 600, 'right');
    text('angle of incidence', x1, y1 + 32, INK, 12, 600, 'right');
    const brew = (Math.atan(N) * 180) / Math.PI;
    line([X(brew), y0], [X(brew), y1], 'rgba(124,196,228,.5)', 1.2, [3, 3]);
    text(`Brewster ${brew.toFixed(1)}°`, X(brew) - 4, y0 + 10, PCOL, 11, 700, 'right');
    for (const [key, col] of [['Rs', SCOL], ['Rp', PCOL]]) {
      ctx.strokeStyle = col; ctx.lineWidth = key === (state.pol === 's' ? 'Rs' : 'Rp') ? 3.4 : 1.8;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0 - 2, x1 - x0, y1 - y0 + 2); ctx.clip();
      ctx.beginPath();
      for (let a = 0; a <= 89; a += 0.5) {
        const v = 100 * fresnel(a)[key];
        a === 0 ? ctx.moveTo(X(a), Y(v)) : ctx.lineTo(X(a), Y(v));
      }
      ctx.stroke(); ctx.restore();
    }
    text('s', X(62) - 10, Y(100 * fresnel(62).Rs) - 4, SCOL, 13, 800, 'center');
    text('p', X(80) + 8, Y(100 * fresnel(80).Rp), PCOL, 13, 800, 'left');
    line([X(state.th), y0], [X(state.th), y1], INK, 1.4);
    const f = fresnel(state.th);
    for (const [v, col] of [[f.Rs, SCOL], [f.Rp, PCOL]]) {
      if (100 * v <= YMAX) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(state.th), Y(100 * v), 5, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  function drawBars() {
    const x0 = 360, x1 = 604, top = 70;
    const r = reflections(state.th, state.pol, state.RL / 100);
    const pass = state.glasses && state.pol === 's' ? 0 : 1;
    const items = [
      ['inner surface (S4)', r.inner, state.pol === 's' ? SCOL : PCOL],
      ['reflective layer', r.layer, LAYER],
      ['outer surface (S1)', r.outer, state.pol === 's' ? SCOL : PCOL],
    ];
    text('Returned to the driver', x0, 28, INK, 14, 700);
    text(state.glasses ? `through polarised sunglasses (${state.pol === 's' ? 's blocked' : 'p passes'})` : 'no sunglasses', x0, 48, MUTE, 11, 600);
    const MAX = 30;
    const X = (v) => x0 + (Math.min(MAX, v) / MAX) * (x1 - x0);
    items.forEach(([lab, v, col], i) => {
      const y = top + i * 74;
      text(lab, x0, y, INK, 12, 700);
      ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(x0, y + 12, x1 - x0, 20);
      ctx.fillStyle = col; ctx.globalAlpha = pass ? 1 : 0.25; ctx.fillRect(x0, y + 12, Math.max(0, X(100 * v) - x0), 20); ctx.globalAlpha = 1;
      text(`${(100 * v * pass).toFixed(2)} %`, x1, y, pass ? INK : MUTE, 12, 700, 'right');
    });
    for (const g of [10, 15]) {
      const xx = X(g);
      line([xx, top + 74 + 8], [xx, top + 74 + 36], 'rgba(201,162,255,.8)', 1.2, [3, 3]);
    }
    text("10 % claim · 15 % example (Saint-Gobain)", x0, top + 74 + 46, MUTE, 10.5, 600);
    // 주상과 이중상
    const vals = [r.inner, r.layer, r.outer].map((v) => v * pass);
    const main = Math.max(...vals);
    const ghosts = vals.filter((v) => v !== main);
    const worst = main > 0 ? Math.max(...ghosts) / main : 0;
    const y = 330;
    text('Brightest image', x0, y, INK, 13, 700);
    text(`${(100 * main).toFixed(2)} %`, x1, y, INK, 13, 700, 'right');
    text('Strongest ghost / image', x0, y + 26, INK, 13, 700);
    const col = main === 0 ? MUTE : worst <= 0.1 ? OK : worst <= 0.3 ? '#e6c84a' : BAD;
    text(main === 0 ? 'nothing visible' : `${(100 * worst).toFixed(0)} %`, x1, y + 26, col, 13, 700, 'right');
    // 막대 눈금
    for (let v = 0; v <= MAX; v += 10) text(`${v}`, X(v), top + 3 * 74 - 8, MUTE, 11, 600, 'center');
    text('% of the image light', x1, top + 3 * 74 + 10, MUTE, 11, 600, 'right');
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    drawCurves();
    drawBars();
    text('n = 1.52, no absorption, layer reflectance taken as the same for s and p', 20, H - 16, MUTE, 11, 600);
  }

  function refresh() {
    for (const el of inputs) {
      const k = el.dataset.in;
      el.value = String(state[k]);
      out(k).textContent = k === 'th' ? state.th.toFixed(1) : state.RL.toFixed(1);
    }
    for (const b of polBtns) b.setAttribute('aria-pressed', String(b.dataset.pol === state.pol));
    gBtn.setAttribute('aria-pressed', String(state.glasses));
    draw();
    const f = fresnel(state.th);
    out('readout').innerHTML =
      `at ${state.th.toFixed(1)}°: s <strong>${(100 * f.Rs).toFixed(2)}</strong>% · p <strong>${(100 * f.Rp).toFixed(2)}</strong>% per surface`;
  }

  for (const el of inputs) el.addEventListener('input', (e) => { state[el.dataset.in] = Number(e.target.value); refresh(); });
  for (const b of polBtns) b.addEventListener('click', () => { state.pol = b.dataset.pol; refresh(); });
  gBtn.addEventListener('click', () => { state.glasses = !state.glasses; refresh(); });
  refresh();
}

export default mount;

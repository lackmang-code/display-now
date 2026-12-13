// 시뮬레이션 — 반사형 체적 홀로그램(HOE)의 반사 스펙트럼과, 흰빛이 필름을 지날 때 남는 투과 스펙트럼을 본다.
//
// 모델과 한계
// - 비경사·무손실 반사 격자, 수직 입사. 결합파(Kogelnik) 결합모드 식:
//   κ = π·Δn/λ, δ = 2πn/λ − π/Λ (Λ = λB/2n), s = √(κ² − δ²),
//   R(λ) = |κ·sinh(s·d) / (s·cosh(s·d) + i·δ·sinh(s·d))|². 피크 R = tanh²(π·Δn·d/λB)(DuPont US4950567A 명세서의 효율 식).
// - 검증: DuPont 실시예 42 합판 전(24.2 μm, Δn 0.0070, 477 nm) → 65.0%, 반값폭 3.9 nm(실측 65%, 4 nm).
// - 프리셋: DuPont 실시예 42, Blanche 외 2020 Bayfol HX200 피팅(7.2 μm, 0.026, 565 nm), GM US11835720B2 패널 범위(두께 60 μm, Δn 0.003·0.02).
// - 흡수·산란·무늬 경사·두께 방향 불균일(처프)은 넣지 않았다. 평균 굴절률 n = 1.5.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 400;
const NAVG = 1.5;
const L0 = 400;
const L1 = 700;

const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';

const PRESETS = [
  { key: 'dp', label: 'DuPont ex. 42, before lamination', s: { d: 24.2, dn: 0.007, lb: 477 } },
  { key: 'bx', label: 'Bayfol HX200 fit (Blanche 2020)', s: { d: 7.2, dn: 0.026, lb: 565 } },
  { key: 'gml', label: 'GM panel, Δn 0.003', s: { d: 60, dn: 0.003, lb: 550 } },
  { key: 'gmh', label: 'GM panel, Δn 0.02', s: { d: 60, dn: 0.02, lb: 550 } },
];

// 복소수 최소 구현
const C = (re, im = 0) => ({ re, im });
const add = (a, b) => C(a.re + b.re, a.im + b.im);
const mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a, b) => { const q = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / q, (a.im * b.re - a.re * b.im) / q); };
const csqrt = (x) => (x >= 0 ? C(Math.sqrt(x)) : C(0, Math.sqrt(-x)));
const csinh = (z) => C(Math.sinh(z.re) * Math.cos(z.im), Math.cosh(z.re) * Math.sin(z.im));
const ccosh = (z) => C(Math.cosh(z.re) * Math.cos(z.im), Math.sinh(z.re) * Math.sin(z.im));

export function reflect(lamNm, s) {
  const lam = lamNm * 1e-9, d = s.d * 1e-6, lb = s.lb * 1e-9;
  const Lam = lb / (2 * NAVG);
  const k = (Math.PI * s.dn) / lam;
  const de = (2 * Math.PI * NAVG) / lam - Math.PI / Lam;
  const sq = csqrt(k * k - de * de);
  const sd = mul(sq, C(d));
  const num = mul(C(k), csinh(sd));
  const den = add(mul(sq, ccosh(sd)), mul(C(0, de), csinh(sd)));
  const r = div(num, den);
  return r.re * r.re + r.im * r.im;
}

export function peakFwhm(s) {
  let m = 0, lo = null, hi = null;
  const pts = [];
  for (let l = s.lb - 80; l <= s.lb + 80; l += 0.02) { const v = reflect(l, s); pts.push([l, v]); if (v > m) m = v; }
  for (const [l, v] of pts) if (v >= m / 2) { if (lo === null) lo = l; hi = l; }
  return { peak: m, fwhm: hi - lo };
}

// 파장 → 화면 색(근사)
function lamColor(l, a = 1) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else { r = 1; }
  const f = l < 420 ? 0.3 + 0.7 * (l - 400) / 20 : l > 680 ? 0.3 + 0.7 * (700 - l) / 20 : 1;
  return `rgba(${Math.round(255 * r * f)},${Math.round(255 * g * f)},${Math.round(255 * b * f)},${a})`;
}

export function mount(container) {
  const state = { ...PRESETS[0].s, preset: 'dp' };

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Change the film thickness and index modulation and watch the reflection band of a volume hologram.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Preset</label>
          <div class="sim-toggle-group" style="flex-wrap:wrap">
            ${PRESETS.map((p) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 140px;min-width:0" data-p="${p.key}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Film thickness <span data-out="d"></span> μm</label>
          <input type="range" min="3" max="100" step="0.1" data-in="d" />
        </div>
        <div class="sim-control">
          <label>Index modulation Δn <span data-out="dn"></span></label>
          <input type="range" min="0.001" max="0.04" step="0.0005" data-in="dn" />
        </div>
        <div class="sim-control">
          <label>Bragg wavelength <span data-out="lb"></span> nm</label>
          <input type="range" min="440" max="660" step="1" data-in="lb" />
        </div>
        <div class="sim-readout" data-out="readout"></div>
      </div>
    </div>`;

  const canvas = container.querySelector('canvas');
  const ctx = hidpi(canvas, W, H);
  const out = (k) => container.querySelector(`[data-out="${k}"]`);
  const inputs = [...container.querySelectorAll('[data-in]')];
  const pbtns = [...container.querySelectorAll('[data-p]')];

  function text(s, x, y, color, size, weight, align) {
    ctx.font = `${weight || 600} ${size || 13}px ${FONT}`;
    ctx.fillStyle = color || INK;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  }

  const gx0 = 60, gx1 = 596;
  const X = (l) => gx0 + ((l - L0) / (L1 - L0)) * (gx1 - gx0);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    // 위: 반사 스펙트럼
    const y0 = 50, y1 = 210;
    const Y = (v) => y1 - v * (y1 - y0);
    text('Reflected by the hologram', gx0, 26, INK, 14, 700);
    ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1;
    for (let v = 0; v <= 1.0001; v += 0.25) { ctx.beginPath(); ctx.moveTo(gx0, Y(v)); ctx.lineTo(gx1, Y(v)); ctx.stroke(); text(`${Math.round(v * 100)}`, gx0 - 8, Y(v), MUTE, 11, 600, 'right'); }
    text('%', gx0 - 8, y0 - 16, MUTE, 11, 600, 'right');
    const step = 0.25;
    for (let l = L0; l < L1; l += step) {
      const v = reflect(l + step / 2, state);
      ctx.fillStyle = lamColor(l, 0.95);
      ctx.fillRect(X(l), Y(v), X(l + step) - X(l) + 0.6, y1 - Y(v));
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath();
    for (let l = L0; l <= L1; l += step) { const v = reflect(l, state); l === L0 ? ctx.moveTo(X(l), Y(v)) : ctx.lineTo(X(l), Y(v)); }
    ctx.stroke();
    // 아래: 투과
    const t0 = 250, t1 = 340;
    text('White light after the film (transmitted)', gx0, t0 - 18, INK, 14, 700);
    for (let l = L0; l < L1; l += 1) {
      const T = 1 - reflect(l + 0.5, state);
      ctx.fillStyle = lamColor(l, 1);
      ctx.fillRect(X(l), t0 + (1 - T) * (t1 - t0), X(l + 1) - X(l) + 0.6, T * (t1 - t0));
    }
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeRect(gx0, t0, gx1 - gx0, t1 - t0);
    for (let l = 400; l <= 700; l += 50) text(`${l}`, X(l), t1 + 14, MUTE, 11, 600, 'center');
    text('wavelength, nm', gx1, t1 + 34, INK, 12, 600, 'right');
    const pf = peakFwhm(state);
    text(`peak ${(pf.peak * 100).toFixed(1)} %   FWHM ${pf.fwhm.toFixed(1)} nm`, gx1, 26, INK, 13, 700, 'right');
    text('uniform grating, normal incidence, n = 1.5, no absorption or scattering', 20, H - 14, MUTE, 11, 600);
  }

  function refresh() {
    for (const el of inputs) {
      const k = el.dataset.in;
      el.value = String(state[k]);
      out(k).textContent = k === 'dn' ? state.dn.toFixed(4) : k === 'd' ? state.d.toFixed(1) : String(state.lb);
    }
    for (const b of pbtns) b.setAttribute('aria-pressed', String(b.dataset.p === state.preset));
    draw();
    const pf = peakFwhm(state);
    out('readout').innerHTML =
      `peak reflection <strong>${(pf.peak * 100).toFixed(1)}</strong>% · FWHM <strong>${pf.fwhm.toFixed(1)}</strong> nm` +
      (state.preset === 'dp' ? '<br>DuPont measured 65 % and 4 nm before lamination, 84 % and 50 nm after' : '');
  }

  for (const el of inputs) el.addEventListener('input', (e) => { state[el.dataset.in] = Number(e.target.value); state.preset = ''; refresh(); });
  for (const b of pbtns) b.addEventListener('click', () => { Object.assign(state, PRESETS.find((q) => q.key === b.dataset.p).s); state.preset = b.dataset.p; refresh(); });
  refresh();
}

export default mount;

// 시뮬레이션 — 앞유리 속 HOE가 반사하는 파장이 입사각과 무늬 간격 변화에 따라 어떻게 움직이는지 본다.
// 왼쪽은 필름 속 무늬 면을 입체로 그린 그림(들어오는 흰빛, 반사되는 색), 오른쪽은 입사각–반사 파장 곡선이다.
//
// 모델과 한계
// - 각도: λp = λpo·cosθi, θi = asin(sinθe / n) — Hughes US5335099A 명세서 식 (1)(2). n = 1.512(같은 특허의 DuPont 포토폴리머 값).
//   검증: λpo 520 nm, θe 75° → 400.1 nm(특허 예시 400 nm).
// - 무늬 간격 변화: 간격이 ε 늘면 반사 파장도 (1 + ε)배.
// - 프리셋 ε: DuPont US4950567A 실시예 42~45 합판 전후 피크 이동(+4.4, +5.7, +6.9, +14.0%),
//   Blanche 외 2020 Bayfol HX200 23 → 171 °C(565 → 602 nm, +6.5%). 재료·공정이 서로 달라 한 곡선으로 잇지 않는다.
// - 대역폭·효율 변화, 무늬 경사, 굴절률의 온도 변화는 넣지 않았다. 그림의 무늬 간격·각은 키웠다.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 420;
const N = 1.512;

const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const DX = 64;
const DY = -34;

const SHIFTS = [
  { key: 'none', label: 'As recorded', e: 0 },
  { key: 'd42', label: 'DuPont ex. 42 +4.4 %', e: 0.044 },
  { key: 'd44', label: 'DuPont ex. 44 +6.9 %', e: 0.069 },
  { key: 'd45', label: 'DuPont ex. 45 +14.0 %', e: 0.14 },
  { key: 'bx', label: 'Bayfol 23 → 171 °C +6.5 %', e: 0.065 },
];

export function peakAt(l0, thDeg, e) {
  const ti = Math.asin(Math.sin((thDeg * Math.PI) / 180) / N);
  return l0 * (1 + e) * Math.cos(ti);
}

function lamColor(l, a = 1) {
  if (l < 380 || l > 750) return `rgba(120,120,130,${a})`;
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else { r = 1; }
  const f = l < 420 ? 0.35 + 0.65 * (l - 380) / 40 : l > 700 ? 0.35 + 0.65 * (750 - l) / 50 : 1;
  return `rgba(${Math.round(255 * r * f)},${Math.round(255 * g * f)},${Math.round(255 * b * f)},${a})`;
}

export function mount(container) {
  const state = { l0: 520, th: 35, e: 0, preset: 'none' };

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Tilt the light and stretch the fringes. The reflected colour moves.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Fringe spacing change</label>
          <div class="sim-toggle-group" style="flex-wrap:wrap">
            ${SHIFTS.map((p) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 140px;min-width:0" data-p="${p.key}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Reflected wavelength at normal incidence <span data-out="l0"></span> nm</label>
          <input type="range" min="440" max="660" step="1" data-in="l0" />
        </div>
        <div class="sim-control">
          <label>Angle of incidence in air <span data-out="th"></span>°</label>
          <input type="range" min="0" max="80" step="0.5" data-in="th" />
        </div>
        <div class="sim-control">
          <label>Spacing change <span data-out="e"></span> %</label>
          <input type="range" min="-5" max="16" step="0.1" data-in="e" />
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
  const sh = (p) => [p[0] + DX, p[1] + DY];

  function drawFilm(lp) {
    const x0 = 40, x1 = 280, yT = 190, yB = 270;
    text('HOE film, fringes enlarged', 20, 26, INK, 15, 700);
    // 윗면, 옆면
    poly([[x0, yT], [x1, yT], sh([x1, yT]), sh([x0, yT])], 'rgba(190,170,240,.22)', 'rgba(255,255,255,.25)', 1);
    poly([[x1, yT], [x1, yB], sh([x1, yB]), sh([x1, yT])], 'rgba(150,130,210,.35)', 'rgba(255,255,255,.2)', 1);
    // 앞면
    poly([[x0, yT], [x1, yT], [x1, yB], [x0, yB]], 'rgba(170,150,230,.28)', 'rgba(255,255,255,.3)', 1);
    // 무늬 면(간격 ∝ 1+ε)
    const sp = 9 * (1 + state.e);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, yT, x1 - x0 + DX, yB - yT); ctx.clip();
    for (let y = yT + sp / 2; y < yB; y += sp) {
      line([x0, y], [x1, y], 'rgba(230,220,255,.55)', 1.2);
      line([x1, y], sh([x1, y]), 'rgba(230,220,255,.35)', 1);
    }
    ctx.restore();
    pill(`fringe spacing ×${(1 + state.e).toFixed(3)}`, x0 + 6, yB + 18, INK);
    // 광선: 공기 중 입사각 θe(그림), 필름 위 한 점에서 반사
    const P = [160, yT];
    const a = (state.th * Math.PI) / 180;
    const L = 115;
    const inStart = [P[0] - L * Math.sin(a), P[1] - L * Math.cos(a)];
    const outEnd = [P[0] + L * Math.sin(a), P[1] - L * Math.cos(a)];
    const grd = ctx.createLinearGradient(inStart[0], inStart[1], P[0], P[1]);
    grd.addColorStop(0, '#ffffff'); grd.addColorStop(1, '#e8e8e8');
    line(inStart, P, grd, 4);
    line(P, outEnd, lamColor(lp), 5);
    line([P[0], P[1] - 120], [P[0], P[1] + 6], 'rgba(255,255,255,.35)', 1, [4, 4]);
    text('white light', inStart[0] - 4, inStart[1] - 10, MUTE, 11, 600, 'center');
    pill(`${lp.toFixed(0)} nm`, outEnd[0] + 6, outEnd[1] - 8, lamColor(lp));
    text(`${state.th.toFixed(0)}°`, P[0] - 18, P[1] - 30, MUTE, 11, 700, 'center');
    // 색 견본
    ctx.fillStyle = lamColor(lp); ctx.beginPath(); ctx.roundRect(40, 320, 240, 40, 8); ctx.fill();
    text('reflected colour', 40, 378, MUTE, 11, 600);
  }

  function pill(s, x, y, col) {
    ctx.font = `700 12px ${FONT}`;
    const w = ctx.measureText(s).width;
    ctx.fillStyle = 'rgba(8,11,14,.82)'; ctx.beginPath(); ctx.roundRect(x, y - 11, w + 12, 22, 5); ctx.fill();
    ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x + 6, y + 1);
  }

  function drawCurve(lp) {
    const x0 = 360, x1 = 600, y0 = 60, y1 = 330;
    const X = (a) => x0 + (a / 80) * (x1 - x0);
    const LMIN = 360, LMAX = 760;
    const Y = (l) => y1 - ((l - LMIN) / (LMAX - LMIN)) * (y1 - y0);
    text('Reflected peak vs angle', x0, 26, INK, 14, 700);
    // 가시광 띠
    for (let l = LMIN; l < LMAX; l += 2) { ctx.fillStyle = lamColor(l, 0.18); ctx.fillRect(x0, Y(l + 2), x1 - x0, Y(l) - Y(l + 2) + 0.5); }
    ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1;
    for (let l = 400; l <= 750; l += 50) { ctx.beginPath(); ctx.moveTo(x0, Y(l)); ctx.lineTo(x1, Y(l)); ctx.stroke(); text(`${l}`, x0 - 6, Y(l), MUTE, 11, 600, 'right'); }
    for (let a = 0; a <= 80; a += 20) text(`${a}°`, X(a), y1 + 14, MUTE, 11, 600, 'center');
    text('nm', x0 - 6, y0 - 14, MUTE, 11, 600, 'right');
    text('angle of incidence in air', x1, y1 + 32, INK, 12, 600, 'right');
    const curve = (e, col, w, dash) => {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath();
      for (let a = 0; a <= 80; a += 0.5) { const y = Y(peakAt(state.l0, a, e)); a === 0 ? ctx.moveTo(X(a), y) : ctx.lineTo(X(a), y); }
      ctx.stroke(); ctx.setLineDash([]);
    };
    if (state.e !== 0) curve(0, 'rgba(255,255,255,.5)', 1.5, [5, 4]);
    curve(state.e, INK, 3);
    ctx.fillStyle = lamColor(lp); ctx.beginPath(); ctx.arc(X(state.th), Y(lp), 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    if (state.e !== 0) text('dashed: as recorded', x0 + 6, y0 + 10, MUTE, 11, 600);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    const lp = peakAt(state.l0, state.th, state.e);
    drawFilm(lp);
    drawCurve(lp);
    text('λ = λ0 · cos θi, n = 1.512 (Hughes US5335099A)', 20, H - 14, MUTE, 11, 600);
  }

  function refresh() {
    for (const el of inputs) {
      const k = el.dataset.in;
      el.value = String(k === 'e' ? state.e * 100 : state[k]);
      out(k).textContent = k === 'e' ? (state.e * 100).toFixed(1) : k === 'th' ? state.th.toFixed(1) : String(state.l0);
    }
    for (const b of pbtns) b.setAttribute('aria-pressed', String(b.dataset.p === state.preset));
    draw();
    const lp = peakAt(state.l0, state.th, state.e);
    out('readout').innerHTML = `reflected peak <strong>${lp.toFixed(1)}</strong> nm (as recorded at this angle ${peakAt(state.l0, state.th, 0).toFixed(1)} nm)`;
  }

  for (const el of inputs) el.addEventListener('input', (ev) => {
    const v = Number(ev.target.value);
    if (el.dataset.in === 'e') { state.e = v / 100; state.preset = ''; } else state[el.dataset.in] = v;
    refresh();
  });
  for (const b of pbtns) b.addEventListener('click', () => { state.e = SHIFTS.find((q) => q.key === b.dataset.p).e; state.preset = b.dataset.p; refresh(); });
  refresh();
}

export default mount;

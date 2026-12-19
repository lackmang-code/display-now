// 시뮬레이션 — 두 손가락을 뮤추얼캡, 행·열 셀프캡, 패드 셀프캡으로 읽었을 때의 차이와 전극 수.
//
// 모델과 한계
// - 화면은 6.7형, 20:9로 두었다(155.2 × 69.8 mm). 20:9는 가정이다.
// - 피치 4.5 mm에서 16×34가 되며, 이는 Micromachines 13:942(2022)의 시험 패널 채널 수와 같다.
//   3.7 mm와 5 mm는 BOE US11592947B2가 제시한 피치 범위의 양 끝이다.
// - 손가락 신호는 표준편차 4 mm의 가우스 분포로 가정했다. 크기는 손가락 하나의 최대값을 100%로 둔 상대값이며 실측이 아니다.
// - 행·열 셀프캡은 같은 분포를 행과 열로 더해 봉우리를 찾고, 봉우리끼리 만나는 점을 모두 후보로 둔다.
//   허상은 따로 그려 넣지 않고 이 계산에서 나온다. 실제 터치 IC의 허상 제거 처리는 넣지 않았다.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 410;
const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const BLUE = '#4f93ff';
const ORANGE = '#ff8a3d';
const RED = '#ff5a4f';
const GREEN = '#35e07a';
const YELLOW = '#ffcf4a';
const LX = 155.2, LY = 69.8, SIG = 4;

const MODES = [
  { key: 'mutual', label: 'Mutual', long: 'Mutual-capacitance', sign: -1 },
  { key: 'rowcol', label: 'Self, rows + columns', long: 'Self-capacitance, rows + columns', sign: 1 },
  { key: 'pad', label: 'Self, pads', long: 'Self-capacitance, pads', sign: 1 },
];
const GRIDS = [
  { key: 'mm', label: '16 × 34, 2022 paper', pitch: 4.5 },
  { key: 'b1', label: '3.7 mm, BOE', pitch: 3.7 },
  { key: 'b2', label: '5 mm, BOE', pitch: 5 },
];

export function grid(pitch) { return { nx: Math.round(LX / pitch), ny: Math.round(LY / pitch) }; }

export function scan(mode, fingers, pitch) {
  const { nx, ny } = grid(pitch), px = LX / nx, py = LY / ny;
  const g = (d) => Math.exp(-d * d / (2 * SIG * SIG));
  const map = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) =>
    fingers.reduce((a, [x, y]) => a + g((i + 0.5) * px - x) * g((j + 0.5) * py - y), 0)));
  // 손가락 하나가 전극 가운데에 있을 때 행·열 합의 최대값
  const unit = (p) => { let s = 0; for (let k = -20; k <= 20; k++) s += g(k * p); return s; };
  const sum = mode === 'rowcol';
  const cols = Array.from({ length: nx }, (_, i) => (sum ? map.reduce((a, r) => a + r[i], 0) / unit(py) : Math.max(...map.map((r) => r[i]))));
  const rows = map.map((r) => (sum ? r.reduce((a, v) => a + v, 0) / unit(px) : Math.max(...r)));
  const pts = [];
  if (sum) {
    const peaks = (v) => v.map((s, i) => i).filter((i) => v[i] > 0.35 && v[i] > (v[i - 1] ?? 0) + 1e-9 && v[i] >= (v[i + 1] ?? 0) - 1e-9);
    for (const i of peaks(cols)) for (const j of peaks(rows)) pts.push([(i + 0.5) * px, (j + 0.5) * py]);
  } else {
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const s = map[j][i];
      if (s < 0.35) continue;
      let top = true;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        if (!a && !b) continue;
        const n = map[j + b]?.[i + a] ?? 0;
        // 같은 값이면 앞선 칸 하나만 봉우리로 센다
        if (b < 0 || (b === 0 && a < 0) ? n >= s - 1e-9 : n > s + 1e-9) top = false;
      }
      if (top) pts.push([(i + 0.5) * px, (j + 0.5) * py]);
    }
  }
  // 손가락마다 가장 가까운 보고점 하나를 짝짓는다. 짝이 둘이면 합쳐진 점, 없으면 허상
  const owned = pts.map(() => 0);
  for (const [x, y] of fingers) {
    let k = -1, best = 15;
    pts.forEach(([a, b], i) => { const d = Math.hypot(a - x, b - y); if (d < best) { best = d; k = i; } });
    if (k >= 0) owned[k] += 1;
  }
  return { nx, ny, map, cols, rows, points: pts.map((p, i) => ({ p, ghost: owned[i] === 0, merged: owned[i] > 1 })) };
}

export function mount(container) {
  const state = { mode: 'rowcol', pitch: 4.5, dx: 72, dy: 32 };

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Move two fingers apart and see which positions each sensing method reports.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}" role="img" aria-label="Touch panel with two fingers, electrode signals and lead counts"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Sensing method</label>
          <div class="sim-toggle-group" style="flex-wrap:wrap">
            ${MODES.map((m) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 80px;min-width:0" data-m="${m.key}">${m.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Electrode grid from papers and patents</label>
          <div class="sim-toggle-group" style="flex-wrap:wrap">
            ${GRIDS.map((p) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 80px;min-width:0" data-g="${p.key}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Electrode pitch <span data-out="pitch"></span> mm</label>
          <input type="range" min="3.5" max="8" step="0.1" data-in="pitch" />
        </div>
        <div class="sim-control">
          <label>Finger spacing, long side <span data-out="dx"></span> mm</label>
          <input type="range" min="0" max="110" step="1" data-in="dx" />
        </div>
        <div class="sim-control">
          <label>Finger spacing, short side <span data-out="dy"></span> mm</label>
          <input type="range" min="0" max="48" step="1" data-in="dy" />
        </div>
        <div class="sim-readout" data-out="readout"></div>
      </div>
    </div>`;

  const ctx = hidpi(container.querySelector('canvas'), W, H);
  const out = (k) => container.querySelector(`[data-out="${k}"]`);
  const inputs = [...container.querySelectorAll('[data-in]')];
  const mb = [...container.querySelectorAll('[data-m]')];
  const gb = [...container.querySelectorAll('[data-g]')];

  function text(s, x, y, color, size, weight, align) {
    ctx.font = `${weight || 600} ${size || 13}px ${FONT}`;
    ctx.fillStyle = color || INK; ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  }
  function tag(s, x, y, color) {
    ctx.font = `700 13px ${FONT}`;
    const w = ctx.measureText(s).width + 12;
    ctx.fillStyle = 'rgba(8,11,14,.86)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 10, w, 20, 4); ctx.fill();
    text(s, x, y, color, 13, 700, 'center');
  }
  // 패널 좌표(mm) → 화면. 긴 변은 오른쪽 위로, 짧은 변은 오른쪽 아래로 간다
  const P = (x, y, z = 0) => [16 + x * 1.44 + y * 1.36, 236 - x * 0.62 + y * 0.92 - z];
  function quad(a, fill, stroke) {
    ctx.beginPath(); a.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }
  const cell = (x0, x1, y0, y1, fill) => quad([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)], fill);

  function finger(x, y, ghost) {
    const [cx, cy] = P(x, y);
    ctx.save();
    if (!ghost) { ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(cx + 9, cy + 4, 17, 7, 0.3, 0, 7); ctx.fill(); }
    ctx.translate(cx, cy); ctx.rotate(0.16);
    ctx.beginPath(); ctx.moveTo(-12, -78); ctx.lineTo(-12, -12); ctx.bezierCurveTo(-12, 4, 12, 4, 12, -12); ctx.lineTo(12, -78); ctx.closePath();
    const g = ctx.createLinearGradient(0, -78, 0, -20);
    if (ghost) {
      ctx.fillStyle = 'rgba(255,90,79,.16)'; ctx.fill();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = RED; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
    } else {
      const s = ctx.createLinearGradient(-12, 0, 12, 0);
      s.addColorStop(0, '#f3c9a8'); s.addColorStop(0.35, '#ffdcc0'); s.addColorStop(1, '#b97f5c');
      ctx.fillStyle = s; ctx.fill();
      // 위쪽은 배경으로 자연스럽게 사라지게 한다
      g.addColorStop(0, BG); g.addColorStop(1, 'rgba(16,20,24,0)'); ctx.fillStyle = g; ctx.fillRect(-13, -79, 26, 60);
      ctx.fillStyle = 'rgba(255,240,228,.85)'; ctx.beginPath(); ctx.roundRect(-7, -22, 13, 15, 6); ctx.fill();
    }
    ctx.restore();
  }

  function panel(r, m) {
    // 패널 몸통
    const t = 12;
    quad([P(0, 0), P(0, LY), P(0, LY, -t), P(0, 0, -t)], '#2b3440');
    quad([P(0, LY), P(LX, LY), P(LX, LY, -t), P(0, LY, -t)], '#1f2731');
    quad([P(0, 0), P(LX, 0), P(LX, LY), P(0, LY)], '#141b23', '#56616e');
    const px = LX / r.nx, py = LY / r.ny, gx = px * 0.12, gy = py * 0.12;
    if (m.key === 'pad') {
      for (let j = 0; j < r.ny; j++) for (let i = 0; i < r.nx; i++)
        cell(i * px + gx, (i + 1) * px - gx, j * py + gy, (j + 1) * py - gy, `rgba(79,147,255,${0.2 + 0.8 * Math.min(r.map[j][i], 1)})`);
    } else {
      const on = m.key === 'rowcol';
      for (let i = 0; i < r.nx; i++) cell(i * px + gx, (i + 1) * px - gx, 0, LY, `rgba(79,147,255,${0.16 + (on ? 0.6 * Math.min(r.cols[i], 1) : 0)})`);
      for (let j = 0; j < r.ny; j++) cell(0, LX, j * py + gy, (j + 1) * py - gy, `rgba(255,138,61,${0.14 + (on ? 0.6 * Math.min(r.rows[j], 1) : 0)})`);
      if (!on) for (let j = 0; j < r.ny; j++) for (let i = 0; i < r.nx; i++) if (r.map[j][i] > 0.05)
        cell(i * px + gx, (i + 1) * px - gx, j * py + gy, (j + 1) * py - gy, `rgba(255,236,200,${0.95 * Math.min(r.map[j][i], 1)})`);
    }
  }

  function graph(title, v, len, y0, h, m, color, hits) {
    const x0 = 388, x1 = 606, n = v.length;
    const top = 2.1, Y = (s) => (m.sign > 0 ? y0 + h - (Math.min(s, top) / top) * h : y0 + (Math.min(s, top) / top) * h);
    text(title, x0, y0 - 17, INK, 13, 700);
    for (const s of [0, 1, 2]) {
      ctx.strokeStyle = s ? 'rgba(255,255,255,.10)' : 'rgba(255,255,255,.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, Y(s)); ctx.lineTo(x1, Y(s)); ctx.stroke();
      text(s ? `${m.sign > 0 ? '+' : '−'}${s * 100}%` : '0', x0 - 6, Y(s), MUTE, 12, 600, 'right');
    }
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { ctx.fillStyle = color; const a = Y(0), b = Y(v[i]); ctx.fillRect(x0 + i * w + 0.6, Math.min(a, b), Math.max(w - 1.2, 1), Math.max(Math.abs(b - a), 1)); }
    for (const q of hits) { const x = x0 + (q / len) * (x1 - x0); ctx.strokeStyle = GREEN; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + h); ctx.stroke(); ctx.setLineDash([]); }
    const step = len > 100 ? 50 : 20;
    for (let q = 0; q <= len; q += step) text(q + step > len ? `${q} mm` : String(q), Math.min(x0 + (q / len) * (x1 - x0), x1 - 18), y0 + h + 11, MUTE, 12, 600, 'center');
  }

  function draw(r, m, fingers) {
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    text(m.long, 16, 22, INK, 15, 700);
    text(`6.7-inch panel, ${r.ny} × ${r.nx} electrodes`, 16, 42, MUTE, 13);
    panel(r, m);

    const items = [...fingers.map((p) => ({ p })), ...r.points.filter((q) => q.ghost).map((q) => ({ p: q.p, ghost: true }))];
    items.sort((a, b) => P(...a.p)[1] - P(...b.p)[1]);
    for (const q of items) finger(q.p[0], q.p[1], q.ghost);
    for (const { p, ghost, merged } of r.points) {
      const [cx, cy] = P(...p);
      ctx.strokeStyle = ghost ? RED : merged ? YELLOW : GREEN; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(cx, cy, 17, 10, -0.1, 0, 7); ctx.stroke();
      if (ghost || merged) tag(ghost ? 'ghost' : 'two read as one', cx, cy + 23, ghost ? '#ff8f86' : YELLOW);
    }
    // 범례
    let lx = 16;
    for (const [c, s] of [[GREEN, 'found'], [RED, 'ghost'], [YELLOW, 'merged']]) { ctx.strokeStyle = c; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(lx + 8, 388, 8, 5, 0, 0, 7); ctx.stroke(); text(s, lx + 22, 388, INK, 13); lx += 36 + ctx.measureText(s).width; }

    const sum = m.key === 'rowcol';
    graph(sum ? `${r.nx} columns along the long side` : 'Strongest node along the long side', r.cols, LX, 42, 80, m, BLUE, fingers.map((f) => f[0]));
    graph(sum ? `${r.ny} rows along the short side` : 'Strongest node along the short side', r.rows, LY, 178, 80, m, sum || m.key === 'mutual' ? ORANGE : BLUE, fingers.map((f) => f[1]));

    // 같은 격자에서 방식별 인출선 수
    text('Leads to the touch IC', 388, 300, INK, 13, 700);
    const all = [['mutual', 'mutual', r.nx + r.ny], ['rowcol', 'rows + columns', r.nx + r.ny], ['pad', 'pads', r.nx * r.ny]];
    all.forEach(([k, s, n], i) => {
      const y = 322 + i * 24, on = k === m.key;
      text(s, 388, y, on ? INK : MUTE, 13, on ? 700 : 600);
      ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(496, y - 6, 74, 12);
      ctx.fillStyle = on ? (k === 'pad' ? RED : GREEN) : '#66707c'; ctx.fillRect(496, y - 6, Math.max(74 * n / 900, 2), 12);
      text(String(n), 606, y, on ? INK : MUTE, 13, 700, 'right');
    });
    text('green dashes: finger centres', 388, 394, MUTE, 12);
  }

  function refresh() {
    for (const el of inputs) { el.value = String(state[el.dataset.in]); out(el.dataset.in).textContent = el.dataset.in === 'pitch' ? state.pitch.toFixed(1) : String(state[el.dataset.in]); }
    for (const b of mb) b.setAttribute('aria-pressed', String(b.dataset.m === state.mode));
    for (const b of gb) b.setAttribute('aria-pressed', String(GRIDS.find((q) => q.key === b.dataset.g).pitch === state.pitch));
    const m = MODES.find((q) => q.key === state.mode);
    const fingers = [[(LX - state.dx) / 2, (LY - state.dy) / 2], [(LX + state.dx) / 2, (LY + state.dy) / 2]];
    const r = scan(state.mode, fingers, state.pitch);
    const g = r.points.filter((q) => q.ghost).length, mg = r.points.some((q) => q.merged);
    const leads = state.mode === 'pad' ? r.nx * r.ny : r.nx + r.ny;
    const verdict = g ? `two fingers found, plus <strong>${g}</strong> ghost${g > 1 ? 's' : ''}` : mg ? 'the two fingers read as <strong>1</strong> merged position' : 'both fingers found, <strong>0</strong> ghosts';
    out('readout').innerHTML = `${verdict}<br>leads <strong>${leads}</strong> · values per scan <strong>${state.mode === 'rowcol' ? r.nx + r.ny : r.nx * r.ny}</strong>`;
    draw(r, m, fingers);
  }

  for (const el of inputs) el.addEventListener('input', (e) => { state[el.dataset.in] = Number(e.target.value); refresh(); });
  for (const b of mb) b.addEventListener('click', () => { state.mode = b.dataset.m; refresh(); });
  for (const b of gb) b.addEventListener('click', () => { state.pitch = GRIDS.find((q) => q.key === b.dataset.g).pitch; refresh(); });
  refresh();
}

export default mount;

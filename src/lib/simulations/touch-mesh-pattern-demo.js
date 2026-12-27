// 시뮬레이션 — 메탈 메쉬 터치 전극의 가지와 더미가 경계 길이, 전극 면적, 저항을 어떻게 바꾸는가.
//
// 모델과 한계
// - 메쉬 간격 50 µm(Micromachines 13:942의 화소 피치), 전극 한 칸의 변 2.8 mm, 전극 피치 4.0 mm(BOE US11592947B2의 예).
// - 격자점이 속한 전극이 다르면 그 사이 금속선을 끊는다. 가지는 A와 B가 같은 수로 번갈아 나와 두 전극의 면적이 같다.
// - 더미는 전극 테두리에서 안쪽으로 일정 거리보다 깊은 격자점이다. 특허 도면의 십자 연결선은 넣지 않았다.
// - 저항은 모든 금속선의 저항이 같다고 두고 전극 한 칸의 양 끝 목에 전압을 걸어 격자 회로를 푼 값이다(절점 방정식, SOR).
// - 세 값 모두 가지와 더미가 없는 전극을 100%로 둔 상대값이다. 정전용량은 계산하지 않는다.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 420;
const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const BLUE = '#4f93ff';
const ORANGE = '#ff8a3d';
const GREY = '#8f9aa8';
const GREEN = '#35e07a';
const RED = '#ff5a4f';
const A0 = 28, MG = 4, R0 = 42, N = 2 * R0 + 1, G = 0.05;
const id = (i, j) => (j + R0) * N + i + R0;

// 변을 따라 A 가지와 B 가지가 번갈아 나온다. A의 목에 가까운 끝은 A, B의 목에 가까운 끝은 B
function edge(s, n, len) {
  if (!n || !len || Math.abs(s) >= A0 - MG) return A0;
  const k = Math.floor(((s + A0 - MG) / (2 * (A0 - MG))) * 2 * n);
  return A0 + (k % 2 ? 1 : -1) * len / 2;
}

/** kind: 0 = B 전극, 1 = A 전극, 2 = 더미 */
export function layout({ n, len, dum }) {
  const kind = new Uint8Array(N * N);
  for (let j = -R0; j <= R0; j++) for (let i = -R0; i <= R0; i++) {
    const inside = i <= edge(j, n, len) && j <= edge(i, n, len) && -i <= edge(-j, n, len) && -j <= edge(-i, n, len);
    kind[id(i, j)] = inside ? 1 : 0;
  }
  // 가운데에서 이어지지 않는 A 조각은 B로 넘긴다
  const seen = new Uint8Array(N * N), st = [id(0, 0)]; seen[st[0]] = 1;
  while (st.length) { const k = st.pop(); for (const m of [k - 1, k + 1, k - N, k + N]) if (kind[m] === 1 && !seen[m]) { seen[m] = 1; st.push(m); } }
  for (let k = 0; k < N * N; k++) if (kind[k] === 1 && !seen[k]) kind[k] = 0;
  // 테두리에서 잰 거리(격자 칸)
  const dist = new Int16Array(N * N).fill(-1), q = [];
  for (let k = 0; k < N * N; k++) if (kind[k] === 0) { dist[k] = 0; q.push(k); }
  for (let h = 0; h < q.length; h++) {
    const k = q[h], x = k % N, y = (k / N) | 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      if (x + a < 0 || x + a >= N || y + b < 0 || y + b >= N) continue;
      const m = k + a + b * N; if (dist[m] < 0) { dist[m] = dist[k] + 1; q.push(m); }
    }
  }
  if (dum > 0) for (let k = 0; k < N * N; k++) if (kind[k] === 1 && dist[k] > A0 + 1 - dum) kind[k] = 2;
  return kind;
}

export function measure(kind) {
  let cuts = 0, area = 0, dummy = 0;
  const idx = [];
  for (let j = -R0; j <= R0; j++) for (let i = -R0; i <= R0; i++) {
    const k = id(i, j);
    if (kind[k] === 1) { area++; idx.push(k); } else if (kind[k] === 2) dummy++;
    for (const [a, b] of [[1, 0], [0, 1]]) {
      if (i + a > R0 || j + b > R0) continue;
      const m = id(i + a, j + b);
      if ((kind[k] === 1 && kind[m] === 0) || (kind[k] === 0 && kind[m] === 1)) cuts++;
    }
  }
  // 절점 방정식: 양 끝 목에 1과 0을 주고 SOR로 푼다
  const v = new Float64Array(N * N), fix = new Uint8Array(N * N);
  for (const k of idx) {
    const i = (k % N) - R0, j = ((k / N) | 0) - R0;
    v[k] = 0.5 + (i + j) / (4 * A0);
    if (Math.abs(i) <= A0 && Math.abs(j) <= A0) { if (i + j >= 2 * A0 - 5) { fix[k] = 1; v[k] = 1; } else if (i + j <= -2 * A0 + 5) { fix[k] = 1; v[k] = 0; } }
  }
  const free = Int32Array.from(idx.filter((k) => !fix[k]));
  const off = [-1, 1, -N, N], L = new Int32Array(free.length * 4), D = new Uint8Array(free.length);
  free.forEach((k, a) => { for (const o of off) if (kind[k + o] === 1) L[a * 4 + D[a]++] = k + o; });
  for (let t = 0; t < 1200; t++) {
    let e = 0;
    for (let a = 0; a < free.length; a++) {
      const n = D[a]; if (!n) continue;
      let sum = 0; for (let b = a * 4; b < a * 4 + n; b++) sum += v[L[b]];
      const d = sum / n - v[free[a]]; v[free[a]] += 1.93 * d;
      if (d > e) e = d; else if (-d > e) e = -d;
    }
    if (e < 3e-6) break;
  }
  let cur = 0;
  for (const k of idx) if (fix[k] && v[k] === 1) for (const m of [k - 1, k + 1, k - N, k + N]) if (kind[m] === 1 && !fix[m]) cur += 1 - v[m];
  return { cuts, area, dummy, res: 1 / cur };
}

const BASE = measure(layout({ n: 0, len: 0, dum: 0 }));
export function relative(p) {
  const kind = layout(p), m = measure(kind);
  return { kind, edge: 100 * m.cuts / BASE.cuts, area: 100 * m.area / BASE.area, res: 100 * m.res / BASE.res, share: 100 * m.dummy / (m.dummy + m.area) };
}

const PRESETS = [
  { key: 'plain', label: 'Plain diamond', p: { n: 0, len: 0, dum: 0 } },
  { key: 'comb', label: 'Branched edge', p: { n: 3, len: 16, dum: 0 } },
  { key: 'both', label: 'Branches + dummy', p: { n: 3, len: 16, dum: 19 } },
];
const DUMS = [0, 11, 15, 18, 20, 22, 23, 24, 25];

export function mount(container) {
  const state = { ...PRESETS[2].p };
  let curve = [], curveKey = '', timer = 0;

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Cut branches and a dummy area into one mesh electrode and read what changes.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}" role="img" aria-label="Metal mesh touch electrode with branches and dummy area, with relative edge length, area and resistance"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Electrode pattern</label>
          <div class="sim-toggle-group" style="flex-wrap:wrap">
            ${PRESETS.map((p) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 80px;min-width:0" data-p="${p.key}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Branches per side <span data-out="n"></span></label>
          <input type="range" min="0" max="4" step="1" data-in="n" />
        </div>
        <div class="sim-control">
          <label>Branch length <span data-out="len"></span> mm</label>
          <input type="range" min="0" max="20" step="2" data-in="len" />
        </div>
        <div class="sim-control">
          <label>Dummy area <span data-out="dum"></span>% of the electrode</label>
          <input type="range" min="0" max="25" step="1" data-in="dum" />
        </div>
        <div class="sim-readout" data-out="readout"></div>
      </div>
    </div>`;

  const ctx = hidpi(container.querySelector('canvas'), W, H);
  const out = (k) => container.querySelector(`[data-out="${k}"]`);
  const inputs = [...container.querySelectorAll('[data-in]')];
  const pb = [...container.querySelectorAll('[data-p]')];

  function text(s, x, y, color, size, weight, align) {
    ctx.font = `${weight || 600} ${size || 13}px ${FONT}`;
    ctx.fillStyle = color || INK; ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  }
  // 격자 축이 그대로 등각 축이 된다
  const P = (i, j, z = 0) => [178 + (i - j) * 2.0, 196 + (i + j) * 1.28 - z];
  const COL = [ORANGE, BLUE, GREY];

  function slab() {
    const r = R0, c = [P(-r, -r), P(r, -r), P(r, r), P(-r, r)], t = 14;
    const f = (a, s) => { ctx.beginPath(); a.forEach((p, k) => (k ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.fillStyle = s; ctx.fill(); };
    f([c[3], c[2], [c[2][0], c[2][1] + t], [c[3][0], c[3][1] + t]], '#2b3440');
    f([c[2], c[1], [c[1][0], c[1][1] + t], [c[2][0], c[2][1] + t]], '#1c242d');
    f(c, '#0b0f13');
  }
  function mesh(kind) {
    for (const c of [0, 1, 2]) {
      ctx.strokeStyle = COL[c]; ctx.globalAlpha = c === 2 ? 0.55 : 0.95; ctx.lineWidth = 0.9; ctx.beginPath();
      for (let j = -R0; j <= R0; j++) for (let i = -R0; i <= R0; i++) {
        if (kind[id(i, j)] !== c) continue;
        for (const [a, b] of [[1, 0], [0, 1]]) if (i + a <= R0 && j + b <= R0 && kind[id(i + a, j + b)] === c) { ctx.moveTo(...P(i, j)); ctx.lineTo(...P(i + a, j + b)); }
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // 경계 한 곳의 확대: 끊긴 금속선
  function lens(kind) {
    const cx = 70, cy = 344, r = 46, s = 15;
    let best = [0, A0];
    for (let j = 8; j <= R0 - 6; j++) if (kind[id(6, j)] === 1 && kind[id(6, j + 1)] === 0) { best = [6, j]; break; }
    const [x, y] = P(...best);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx + 30, cy - 36); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = '#05080b'; ctx.fill(); ctx.clip();
    const q = (i, j) => [cx + (i - j) * s, cy + (i + j + 0) * s * 0.64 - s * 0.64];
    ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let b = -5; b <= 5; b++) for (let a = -5; a <= 5; a++) for (const [da, db] of [[1, 0], [0, 1]]) {
      const i = best[0] + a, j = best[1] + b;
      if (Math.max(Math.abs(i + da), Math.abs(j + db), Math.abs(i), Math.abs(j)) > R0) continue;
      const k1 = kind[id(i, j)], k2 = kind[id(i + da, j + db)], p = q(a, b), t = q(a + da, b + db), c = k1 === k2 ? 1 : 0.3;
      ctx.strokeStyle = COL[k1]; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(p[0] + (t[0] - p[0]) * c, p[1] + (t[1] - p[1]) * c); ctx.stroke();
      if (k1 !== k2) { ctx.strokeStyle = COL[k2]; ctx.beginPath(); ctx.moveTo(...t); ctx.lineTo(t[0] + (p[0] - t[0]) * c, t[1] + (p[1] - t[1]) * c); ctx.stroke(); }
    }
    ctx.restore(); ctx.lineCap = 'butt';
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
    text('cuts in the line', cx, 403, MUTE, 12, 600, 'center');
  }

  function draw(r) {
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    text('One crossing of the touch mesh', 16, 22, INK, 15, 700);
    text('pitch 4.0 mm, mesh 50 µm', 16, 42, MUTE, 13);
    slab(); mesh(r.kind); lens(r.kind);
    let y = 330;
    for (const [c, s] of [[BLUE, 'electrode A'], [ORANGE, 'electrode B'], [GREY, 'dummy, floating']]) { ctx.fillStyle = c; ctx.fillRect(150, y - 5, 20, 10); text(s, 178, y, INK, 13); y += 24; }

    // 오른쪽 위: 더미 비율에 따른 면적과 저항
    const x0 = 402, x1 = 602, y0 = 48, y1 = 220, XM = 80, YM = 500;
    const X = (q) => x0 + (q / XM) * (x1 - x0), Y = (q) => y1 - (Math.min(q, YM) / YM) * (y1 - y0);
    text('Electrode A vs dummy area', x0, 22, INK, 14, 700);
    for (let q = 0; q <= YM; q += 100) { ctx.strokeStyle = q === 100 ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.1)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, Y(q)); ctx.lineTo(x1, Y(q)); ctx.stroke(); text(`${q}%`, x0 - 6, Y(q), MUTE, 12, 600, 'right'); }
    for (let q = 0; q <= XM; q += 20) text(q === XM ? '80%' : String(q), X(q), y1 + 13, MUTE, 12, 600, 'center');
    text('dummy area', x1, y1 + 31, MUTE, 12, 600, 'right');
    for (const [key, c] of [['res', RED], ['area', GREEN]]) {
      ctx.strokeStyle = c; ctx.lineWidth = 2.4; ctx.beginPath(); curve.forEach((q, k) => (k ? ctx.lineTo(X(q.share), Y(q[key])) : ctx.moveTo(X(q.share), Y(q[key])))); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X(r.share), Y(r[key]), 5, 0, 7); ctx.fill(); ctx.strokeStyle = BG; ctx.lineWidth = 1.5; ctx.stroke();
    }
    text('resistance', x0 - 40, y1 + 31, RED, 13, 700); text('metal area', x0 + 36, y1 + 31, GREEN, 13, 700);

    // 오른쪽 아래: 세 값
    text('Compared with a plain diamond', x0 - 62, 278, INK, 14, 700);
    [['edge length', r.edge, BLUE], ['metal area', r.area, GREEN], ['resistance', r.res, RED]].forEach(([s, q, c], k) => {
      const yy = 306 + k * 30, bx = 424, bw = 124;
      text(s, x0 - 62, yy, INK, 13);
      ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(bx, yy - 8, bw, 16);
      ctx.fillStyle = c; ctx.fillRect(bx, yy - 8, bw * Math.min(q, 500) / 500, 16);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(bx + bw / 5, yy - 11); ctx.lineTo(bx + bw / 5, yy + 11); ctx.stroke();
      text(`${q.toFixed(0)}%`, 604, yy, INK, 14, 700, 'right');
    });
    text('white line: plain diamond, 100%', x0 - 62, 400, MUTE, 12);
  }

  function refresh() {
    const r = relative(state), key = `${state.n}/${state.len}`;
    if (key !== curveKey) {
      // 곡선은 회로를 아홉 번 풀어야 하므로 슬라이더가 멈춘 뒤에 계산한다
      curve = []; curveKey = key; clearTimeout(timer);
      timer = setTimeout(() => { curve = DUMS.map((d) => relative({ ...state, dum: d })); draw(relative(state)); }, curveKey === `${PRESETS[2].p.n}/${PRESETS[2].p.len}` ? 0 : 160);
    }
    for (const el of inputs) el.value = String(state[el.dataset.in]);
    out('n').textContent = String(state.n); out('len').textContent = (state.len * G).toFixed(1); out('dum').textContent = r.share.toFixed(0);
    for (const b of pb) { const p = PRESETS.find((q) => q.key === b.dataset.p).p; b.setAttribute('aria-pressed', String(p.n === state.n && p.len === state.len && p.dum === state.dum)); }
    out('readout').innerHTML = `edge between A and B <strong>${r.edge.toFixed(0)}</strong>% · metal area <strong>${r.area.toFixed(0)}</strong>%<br>resistance of one electrode cell <strong>${r.res.toFixed(0)}</strong>%`;
    draw(r);
  }

  for (const el of inputs) el.addEventListener('input', (e) => {
    state[el.dataset.in] = Number(e.target.value);
    // 가지 수와 길이는 함께 있어야 모양이 생긴다
    if (el.dataset.in === 'n' && state.n > 0 && state.len === 0) state.len = 16;
    if (el.dataset.in === 'len' && state.len > 0 && state.n === 0) state.n = 3;
    refresh();
  });
  for (const b of pb) b.addEventListener('click', () => { Object.assign(state, PRESETS.find((q) => q.key === b.dataset.p).p); refresh(); });
  refresh();
}

export default mount;

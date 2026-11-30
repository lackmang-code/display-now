// 시뮬레이션 — UTG 위에 고분자 커버층을 접착층으로 붙여 안쪽으로 접을 때, 접착층의 무르기에 따라 유리 아랫면이 얼마나 늘어나는지 본다.
// 왼쪽은 접힌 적층의 3D 단면(앞면이 절단면, 접힘 구간에 변형률 색), 오른쪽은 접힘 한가운데의 두께 방향 변형률 그래프다.
//
// 모델과 한계
// - 층은 접힘 안쪽부터 고분자 커버(두께 tp, 탄성률 Ep), 접착층(ta, 전단탄성률 G), 유리(tg, Eg)다. 안쪽 접기라 유리 아랫면이 가장 늘어난다.
// - 두 층 부분 합성보(partial interaction). 접힘 구간 길이 L = π(R + 전체두께/2)에서 곡률 κ를 일정하게 둔다(클레임 adhesive-neutral-plane-demo와 같은 가정).
//   층 i의 변형률 ε = κ·(y − c_i) + η(x)·κ·(c_i − y_c). y는 안쪽 겉면에서 잰 깊이, c_i는 층의 가운데, y_c는 완전 접착일 때의 중립면
//   y_c = Σ(E_i·t_i·c_i)/Σ(E_i·t_i)(3M US10147772B2 명세서의 도심 식).
//   η(x) = 1 − exp(−αL/2)·cosh(αx), α² = (G/ta)·(1/(Eg·tg) + 1/(Ep·tp)). η = 1이면 완전 접착, η = 0이면 층마다 따로 굽는 완전 분리.
// - 접힘 경계의 미끄러짐 s = κ·d·(1 − exp(−αL))/(2α), d = 두 층 가운데 사이 거리, 접착층 전단 변형률 γ = s/ta. 선형 탄성이라 큰 값은 규모만 읽는다.
// - κ = 1/(R + y_c). 평면변형률 보정(1−ν²), 강화 응력, 점탄성·온도, 펜 충격은 넣지 않았다. 바깥 접기는 다루지 않는다.
// - 기준선 1.2%는 UTI US12044822B2 표 1에서 계산한 단독 유리의 20만 회 95% 통과 겉면 변형률(5편). 적층 시편의 합격선이 아니다.
// - 유리 Eg 73.3 GPa(쇼트 US12698232B2 실시예), 고분자 Ep 기본 5 GPa(TPK US11647645B2 표의 PI 3~8 GPa 가운데).
// - 접착층 프리셋: 폴더블용 OCA 약 30 kPa, 일반 OCA 약 70 kPa(IntechOpen 2019, 3M 저자), 3M 특허가 층 분리 상한으로 든 1 MPa, 접착층 없는 직접 코팅(TPK).
// - 그림의 층 두께는 보이도록 키웠고 반경은 실제 비율이 아니다.
// 캔버스 안 글자는 전부 영어로 쓴다.

import { hidpi } from './_hidpi.js';

const W = 620;
const H = 460;
const EG = 73.3e9; // Pa
const LIMIT = 1.2; // %
const EMAX = 2.0; // 색 눈금 끝 (%)

const FONT = '"IBM Plex Sans KR", system-ui, sans-serif';
const INK = '#f4f4ef';
const MUTE = '#b9b9b0';
const BG = '#101418';
const GLASS = [124, 196, 228];
const POLY = [246, 185, 74];
const ADHC = [150, 160, 176];
const ZERO = [244, 244, 238];
const HOT = [240, 40, 30];
const COLD = [20, 95, 255];
const NP = '#1fdc6a';
const OK = '#1fdc6a';
const BAD = '#ff5a36';

const DX = 70;
const DY = -40;

const PRESETS = [
  { key: 'oca30', label: 'Foldable OCA, 30 kPa', G: 30e3 },
  { key: 'oca70', label: 'General OCA, 70 kPa', G: 70e3 },
  { key: 'm1', label: '3M upper bound, 1 MPa', G: 1e6 },
  { key: 'dc', label: 'No adhesive (coated)', G: Infinity },
];
const GMIN = 10e3;
const GMAX = 1e9;
const s2G = (v) => (v >= 1000 ? Infinity : GMIN * (GMAX / GMIN) ** (v / 990));
const G2s = (g) => (g === Infinity ? 1000 : Math.round((990 * Math.log10(g / GMIN)) / Math.log10(GMAX / GMIN)));

const mix = (a, b, f) => a.map((v, i) => Math.round(v + (b[i] - v) * f));
const rgb = (c, k = 1) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(',')})`;
function heat(e) {
  const f = Math.min(1, Math.abs(e) / EMAX);
  return mix(ZERO, e > 0 ? HOT : COLD, f);
}

export function solve(s) {
  const tg = s.tg * 1e-6;
  const tp = s.tp * 1e-6;
  const ta = s.tp > 0 ? s.ta * 1e-6 : 0;
  const Ep = s.ep * 1e9;
  const R = s.R * 1e-3;
  const cp = tp / 2;
  const cg = tp + ta + tg / 2;
  const total = tp + ta + tg;
  const yc = s.tp > 0 ? (Ep * tp * cp + EG * tg * cg) / (Ep * tp + EG * tg) : cg;
  const kappa = 1 / (R + yc);
  const L = Math.PI * (R + total / 2);
  let alpha = Infinity;
  if (s.tp > 0 && ta > 0 && s.G !== Infinity) alpha = Math.sqrt((s.G / ta) * (1 / (EG * tg) + 1 / (Ep * tp)));
  const eta = (x) => {
    if (s.tp <= 0) return 0;
    if (alpha === Infinity) return 1;
    return 1 - Math.exp((-alpha * L) / 2) * Math.cosh(alpha * x);
  };
  const strain = (y, x) => {
    // y: 안쪽 겉면에서 잰 깊이(m). 백분율로 돌려준다.
    const e = eta(x);
    if (y <= tp) return 100 * kappa * (y - cp + e * (cp - yc));
    if (y < tp + ta) return null;
    return 100 * kappa * (y - cg + e * (cg - yc));
  };
  const d = cg - cp;
  let slip = 0;
  if (s.tp > 0 && ta > 0 && alpha !== Infinity) slip = (kappa * d * (1 - Math.exp(-alpha * L))) / (2 * alpha);
  const gamma = ta > 0 ? (100 * slip) / ta : 0;
  return {
    tg, tp, ta, total, yc, cg, cp, kappa, L, eta, strain, slip, gamma,
    eta0: eta(0),
    glassBot: strain(total, 0),
    glassBotBonded: 100 * kappa * (total - yc),
    glassBotFree: 100 * kappa * (tg / 2),
  };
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

export function mount(container) {
  const state = { tg: 30, tp: 50, ta: 25, ep: 5, R: 1.5, G: 30e3, preset: 'oca30' };

  container.innerHTML = `
    <div class="sim-head">
      <span class="sim-tag">Model</span>
      <span>Fold a polymer layer on ultra-thin glass and soften the adhesive between them.</span>
    </div>
    <div class="sim-body">
      <div class="sim-canvas-wrap">
        <canvas width="${W}" height="${H}"></canvas>
      </div>
      <div class="sim-controls">
        <div class="sim-control">
          <label>Adhesive</label>
          <div class="sim-toggle-group" data-presets style="flex-wrap:wrap">
            ${PRESETS.map((p) => `<button type="button" class="sim-toggle-btn" style="flex:1 1 140px;min-width:0" data-p="${p.key}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div class="sim-control">
          <label>Adhesive shear modulus <span data-out="G"></span></label>
          <input type="range" min="0" max="1000" step="1" data-in="G" />
        </div>
        <div class="sim-control">
          <label>Glass <span data-out="tg"></span> μm</label>
          <input type="range" min="20" max="100" step="1" data-in="tg" />
        </div>
        <div class="sim-control">
          <label>Polymer layer <span data-out="tp"></span> μm</label>
          <input type="range" min="0" max="150" step="5" data-in="tp" />
        </div>
        <div class="sim-control">
          <label>Adhesive <span data-out="ta"></span> μm</label>
          <input type="range" min="5" max="75" step="5" data-in="ta" />
        </div>
        <div class="sim-control">
          <label>Inner fold radius <span data-out="R"></span> mm</label>
          <input type="range" min="0.5" max="5" step="0.1" data-in="R" />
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

  // U자로 접힌 판. o = 안쪽 겉면에서 바깥으로 잰 거리(px).
  const CX = 140, CY = 230, RPX = 60, LEG = 128;
  const arcPt = (o, phi) => [CX + (RPX + o) * Math.sin(phi), CY + (RPX + o) * Math.cos(phi)];
  const legPt = (o, side, f) => [CX + side * (RPX + o), CY - LEG * f];
  const sh = (p) => [p[0] + DX, p[1] + DY];

  function curvePts(o, N, phiAt) {
    const pts = [];
    for (let k = 4; k >= 1; k--) pts.push(legPt(o, -1, k / 4));
    for (let i = 0; i <= N; i++) pts.push(arcPt(o, phiAt(i)));
    for (let k = 1; k <= 4; k++) pts.push(legPt(o, 1, k / 4));
    return pts;
  }

  function drawStack(r) {
    const TPX = 64;
    const sc = TPX / r.total; // px per m
    const layers = [];
    if (r.tp > 0) layers.push({ a: 0, b: r.tp, col: POLY, name: 'polymer' });
    if (r.ta > 0) layers.push({ a: r.tp, b: r.tp + r.ta, col: ADHC, name: 'adhesive' });
    layers.push({ a: r.tp + r.ta, b: r.total, col: GLASS, name: 'glass' });
    const N = 36;
    const phiAt = (i) => -Math.PI / 2 + (Math.PI * i) / N;
    const xAt = (i) => r.L * (i / N - 0.5);

    // 안쪽 겉면 띠(U 안쪽으로 보이는 면)
    const inner = curvePts(0, N, phiAt);
    for (let i = 0; i < inner.length - 1; i++) {
      const p = inner[i], q = inner[i + 1];
      const lit = 0.62 + 0.3 * (i / inner.length);
      poly([p, q, sh(q), sh(p)], rgb(layers[0].col, lit));
    }
    // 바깥 겉면 띠(유리 아랫면, 오른쪽 아래로 보이는 면)
    const outer = curvePts(TPX, N, phiAt);
    for (let i = 0; i < outer.length - 1; i++) {
      const p = outer[i], q = outer[i + 1];
      if (q[0] < CX - 4 && p[1] < CY) continue;
      poly([p, q, sh(q), sh(p)], rgb(GLASS, 0.55 + 0.3 * (1 - i / outer.length)), 'rgba(0,0,0,.08)', 0.5);
    }
    // 다리 꼭대기 끝면
    for (const side of [-1, 1]) {
      layers.forEach((L) => {
        const a = legPt(L.a * sc, side, 1), b = legPt(L.b * sc, side, 1);
        poly([a, b, sh(b), sh(a)], rgb(L.col, 1.08), 'rgba(0,0,0,.25)', 0.6);
      });
    }

    // 앞면(절단면): 다리는 층 색, 접힘 구간은 변형률 색
    const M = 5;
    layers.forEach((L) => {
      const isAdh = L.name === 'adhesive';
      for (const side of [-1, 1]) {
        poly([legPt(L.a * sc, side, 1), legPt(L.b * sc, side, 1), legPt(L.b * sc, side, 0), legPt(L.a * sc, side, 0)], rgb(L.col, 0.95));
      }
      for (let i = 0; i < N; i++) {
        const xm = (xAt(i) + xAt(i + 1)) / 2;
        for (let m = 0; m < M; m++) {
          const y0 = L.a + ((L.b - L.a) * m) / M, y1 = L.a + ((L.b - L.a) * (m + 1)) / M;
          const col = isAdh ? rgb(ADHC, 0.9) : rgb(heat(r.strain((y0 + y1) / 2, xm)));
          poly([arcPt(y0 * sc, phiAt(i)), arcPt(y0 * sc, phiAt(i + 1)), arcPt(y1 * sc, phiAt(i + 1)), arcPt(y1 * sc, phiAt(i))], col, col, 0.6);
        }
      }
    });
    // 층 경계선
    ctx.strokeStyle = 'rgba(10,14,18,.6)'; ctx.lineWidth = 1;
    const bounds = new Set();
    layers.forEach((L) => { bounds.add(L.a); bounds.add(L.b); });
    for (const yy of bounds) {
      ctx.beginPath();
      curvePts(yy * sc, N, phiAt).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.stroke();
    }
    // 중립면(절단면 위 선): 층마다 ε = 0인 깊이
    ctx.strokeStyle = NP; ctx.lineWidth = 2.2; ctx.setLineDash([5, 3]);
    for (const L of layers.filter((q) => q.name !== 'adhesive')) {
      const c = (L.a + L.b) / 2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= N; i++) {
        const y = c - r.eta(xAt(i)) * (c - r.yc);
        if (y < L.a || y > L.b) { started = false; continue; }
        const p = arcPt(y * sc, phiAt(i));
        if (!started) { ctx.moveTo(p[0], p[1]); started = true; } else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    const gb = arcPt(TPX, 0);
    const col = r.glassBot > LIMIT ? BAD : OK;
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(gb[0], gb[1] + 1, 5, 0, Math.PI * 2); ctx.fill();
    pill(ctx, `glass bottom ${r.glassBot.toFixed(2)} %`, gb[0] + 8, gb[1] + 28, col, 13);
    if (r.tp > 0) pill(ctx, 'polymer', legPt(0, 1, 0.55)[0] - 8, legPt(0, 1, 0.55)[1], rgb(POLY), 12, 'right');
    pill(ctx, 'glass', legPt(TPX, -1, 0.55)[0] - 8, legPt(TPX, -1, 0.55)[1], rgb(GLASS), 12, 'right');
    pill(ctx, 'neutral plane', CX, CY - 14, NP, 12);
  }

  function drawGraph(r) {
    const gx0 = 370, gx1 = 600, y0 = 104, y1 = 330;
    const Y = (y) => y0 + (y / r.total) * (y1 - y0);
    const em = Math.max(2.0, Math.abs(100 * r.kappa * r.yc) * 1.05, r.glassBotBonded * 1.1);
    const X = (e) => (gx0 + gx1) / 2 + (Math.max(-em, Math.min(em, e)) / em) * ((gx1 - gx0) / 2);
    text('At the fold centre', gx0, 60, INK, 14, 700);
    text('top of axis = inside of the fold', gx0, 78, MUTE, 11, 600);
    if (r.tp > 0) { ctx.fillStyle = 'rgba(246,185,74,.16)'; ctx.fillRect(gx0, Y(0), gx1 - gx0, Y(r.tp) - Y(0)); }
    if (r.ta > 0) { ctx.fillStyle = 'rgba(150,160,176,.16)'; ctx.fillRect(gx0, Y(r.tp), gx1 - gx0, Y(r.tp + r.ta) - Y(r.tp)); }
    ctx.fillStyle = 'rgba(124,196,228,.2)'; ctx.fillRect(gx0, Y(r.tp + r.ta), gx1 - gx0, Y(r.total) - Y(r.tp + r.ta));
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1;
    const step = em > 4 ? 2 : 1;
    for (let v = -Math.floor(em); v <= Math.floor(em); v += step) {
      ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y1); ctx.stroke();
      text(`${v}`, X(v), y1 + 14, MUTE, 11, 600, 'center');
    }
    ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(X(0), y0); ctx.lineTo(X(0), y1); ctx.stroke();
    text('strain, % (+ tension)', gx1, y1 + 32, INK, 12, 600, 'right');
    ctx.strokeStyle = OK; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(X(LIMIT), y0); ctx.lineTo(X(LIMIT), y1); ctx.stroke(); ctx.setLineDash([]);
    pill(ctx, '1.2 %', X(LIMIT), y0 - 6, OK, 11);
    const segs = [];
    if (r.tp > 0) segs.push([0, r.tp]);
    segs.push([r.tp + r.ta, r.total]);
    const lineAt = (f, w, colr, dash) => {
      ctx.strokeStyle = colr; ctx.lineWidth = w; ctx.setLineDash(dash || []);
      for (const [a, b] of segs) { ctx.beginPath(); ctx.moveTo(X(f(a)), Y(a)); ctx.lineTo(X(f(b)), Y(b)); ctx.stroke(); }
      ctx.setLineDash([]);
    };
    const cOf = (y) => (y <= r.tp ? r.cp : r.cg);
    lineAt((y) => 100 * r.kappa * (y - r.yc), 1.5, 'rgba(255,255,255,.45)');
    lineAt((y) => 100 * r.kappa * (y - cOf(y)), 1.5, 'rgba(255,255,255,.45)', [5, 4]);
    lineAt((y) => r.strain(y, 0), 3.2, INK);
    ctx.fillStyle = r.glassBot > LIMIT ? BAD : OK;
    ctx.beginPath(); ctx.arc(X(r.glassBot), Y(r.total), 5.5, 0, Math.PI * 2); ctx.fill();
    text('grey solid: fully bonded', gx0, 374, MUTE, 11, 600);
    text('grey dashed: fully decoupled', gx0, 390, MUTE, 11, 600);
    text(`bonding ratio η = ${r.eta0.toFixed(2)}`, gx0, 414, INK, 13, 700);
  }

  function draw(r) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    text('Inward fold, cut face', 20, 26, INK, 15, 700);
    text('layers enlarged, radius not to scale', 20, 46, MUTE, 11, 600);
    drawStack(r);
    drawGraph(r);
    const lx = 24, ly = 418, lw = 220;
    for (let i = 0; i < lw; i++) { ctx.fillStyle = rgb(heat(-EMAX + (2 * EMAX * i) / lw)); ctx.fillRect(lx + i, ly, 1, 10); }
    text(`−${EMAX}`, lx, ly + 22, MUTE, 11, 600, 'left');
    text('0', lx + lw / 2, ly + 22, MUTE, 11, 600, 'center');
    text(`+${EMAX} % strain`, lx + lw, ly + 22, MUTE, 11, 600, 'right');
  }

  function gLabel(g) {
    if (g === Infinity) return 'no adhesive';
    if (g >= 1e9) return `${(g / 1e9).toFixed(1)} GPa`;
    if (g >= 1e6) return `${(g / 1e6).toFixed(g >= 1e7 ? 0 : 1)} MPa`;
    return `${Math.round(g / 1e3)} kPa`;
  }

  function refresh() {
    for (const el of inputs) {
      const k = el.dataset.in;
      el.value = String(k === 'G' ? G2s(state.G) : state[k]);
      out(k).textContent = k === 'G' ? gLabel(state.G) : k === 'R' ? state.R.toFixed(1) : String(state[k]);
    }
    for (const b of pbtns) b.setAttribute('aria-pressed', String(b.dataset.p === state.preset));
    const s = { ...state, ta: state.G === Infinity ? 0 : state.ta };
    const r = solve(s);
    draw(r);
    const ratio = r.glassBot / r.glassBotFree;
    out('readout').innerHTML =
      `glass bottom <strong>${r.glassBot.toFixed(2)}</strong>% (glass alone ${r.glassBotFree.toFixed(2)}%, ×${ratio.toFixed(2)}) · ` +
      `${r.glassBot > LIMIT ? 'above' : 'below'} the 1.2 % line<br>` +
      (r.ta > 0 && r.tp > 0 ? `adhesive shear at the fold edge <strong>${Math.round(r.gamma)}</strong>% (slip ${(r.slip * 1e6).toFixed(1)} μm)` : 'no adhesive gap: the layers bend as one');
  }

  for (const el of inputs) {
    el.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      if (el.dataset.in === 'G') state.G = s2G(v); else state[el.dataset.in] = v;
      state.preset = '';
      refresh();
    });
  }
  for (const b of pbtns) {
    b.addEventListener('click', () => { state.G = PRESETS.find((q) => q.key === b.dataset.p).G; state.preset = b.dataset.p; refresh(); });
  }
  refresh();
}

export default mount;

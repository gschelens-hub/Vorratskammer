// 552 – Szenarien: Deko im Zimmer, umschaltbar im Entwicklermenü.
// Neue Szenarien: einen Eintrag in SCENES ergänzen (label + svg()) und ggf. Styles in styles.css ("scene").
// Koordinaten wie die Möbel-Zeichnung (PLAN in logic.js: x 1000–2180, y 330–1350).

const BULB_COLORS = ['#ff4d4d', '#ffd84d', '#4dff88', '#4db8ff', '#ff6bd6', '#ff9a3c'];

/** Points along a quadratic curve P0 -> P2 with control point P1. */
function curvePoints([x0, y0], [x1, y1], [x2, y2], n) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const c = t * t;
    pts.push([a * x0 + b * x1 + c * x2, a * y0 + b * y1 + c * y2]);
  }
  return pts;
}

let seed = 7;
const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);

function bulb([x, y], i) {
  const c = BULB_COLORS[i % BULB_COLORS.length];
  const dur = (1.6 + rand() * 2.4).toFixed(2);
  const delay = (-rand() * 4).toFixed(2);
  return `<g class="bulb" style="--dur:${dur}s;--delay:${delay}s">
    <circle class="bulb-glow" cx="${x}" cy="${y + 12}" r="26" fill="${c}"/>
    <rect x="${x - 5}" y="${y - 2}" width="10" height="8" rx="2" class="bulb-cap"/>
    <ellipse class="bulb-glass" cx="${x}" cy="${y + 14}" rx="8" ry="12" fill="${c}"/>
    <ellipse cx="${x - 2.5}" cy="${y + 9}" rx="2.5" ry="4" fill="#fff" opacity=".7"/>
  </g>`;
}

function garland() {
  seed = 7;
  const swags = [
    [[1000, 345], [1295, 520], [1590, 345]],
    [[1590, 345], [1885, 520], [2180, 345]],
  ];
  const wire = swags.map(([a, b, c]) => `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`).join(' ');
  let i = 0;
  const bulbs = swags.flatMap(([a, b, c]) => curvePoints(a, b, c, 10)).map((p) => bulb(p, i++)).join('');
  return `<g class="garland"><path d="${wire}" class="wire"/>${bulbs}</g>`;
}

function fir() {
  // small fir tree in the free corner left of the dog basket
  const x = 1092; // centre
  const top = 585;
  const tiers = [
    [top + 40, 34],
    [top + 95, 52],
    [top + 155, 68],
    [top + 215, 82],
  ];
  const branches = tiers
    .map(([y, half], k) => {
      const yTop = k === 0 ? top : tiers[k - 1][0] - 18;
      return `<path d="M${x} ${yTop} L${x + half} ${y} Q${x} ${y + 12} ${x - half} ${y} Z" class="fir-${k % 2 ? 'b' : 'a'}"/>`;
    })
    .join('');
  seed = 11;
  const baubles = [
    [x - 14, top + 52], [x + 18, top + 78], [x - 26, top + 112], [x + 10, top + 128],
    [x + 34, top + 160], [x - 38, top + 172], [x - 6, top + 186], [x + 46, top + 212], [x - 52, top + 222], [x + 16, top + 228],
  ]
    .map(([bx, by], k) => {
      const c = BULB_COLORS[k % BULB_COLORS.length];
      return `<circle class="bauble" cx="${bx}" cy="${by}" r="6.5" fill="${c}" style="--dur:${(1.4 + rand() * 2).toFixed(2)}s;--delay:${(-rand() * 3).toFixed(2)}s"/>`;
    })
    .join('');
  const star = `<path class="star" d="M${x} ${top - 26} l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2Z"/>`;
  return `<g class="fir">
    <rect x="${x - 10}" y="${top + 225}" width="20" height="22" rx="3" class="trunk"/>
    <path d="M${x - 26} ${top + 244} h52 l-6 28 h-40 Z" class="pot"/>
    ${branches}${baubles}${star}</g>`;
}

export const SCENES = {
  normal: { label: 'Normal', svg: () => '' },
  lights: { label: 'Lichterkette mit Tanne', svg: () => garland() + fir() },
};

/** Draws the chosen scene over the furniture (or removes it). */
export function renderScene(el, name) {
  const scene = SCENES[name] || SCENES.normal;
  const markup = scene.svg();
  // <svg> has no .hidden property, so toggle the attribute itself
  if (markup) el.removeAttribute('hidden');
  else el.setAttribute('hidden', '');
  el.innerHTML = markup;
  el.dataset.scene = markup ? name : '';
}

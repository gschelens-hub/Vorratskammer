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

// ---------- birthday: letter banner + cake ----------
const PARTY = ['#ff4d6d', '#ffb703', '#3a86ff', '#2ec4b6', '#9b5de5', '#ff7f11'];
const xmlEsc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function letterBanner(name) {
  const who = (String(name || '').trim().toUpperCase().slice(0, 12) || 'DIR') + '!';
  const n = [...who].length;
  const step = n <= 7 ? 45 : 38;
  const end = 1530 + step * n;
  const groups = [
    ['ALLES GUTE', [[1005, 340], [1240, 440], [1475, 340]]],
    [who, [[1530, 340], [(1530 + end) / 2, 340 + Math.min(90, step * n * 0.3)], [end, 340]]],
  ];
  let i = 0;
  let out = '';
  for (const [text, [a, b, c]] of groups) {
    out += `<path d="M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}" class="bday-wire"/>`;
    const chars = [...text];
    const pts = curvePoints(a, b, c, chars.length);
    chars.forEach((ch, k) => {
      if (ch === ' ') return;
      const [x, y] = pts[k];
      const col = PARTY[i++ % PARTY.length];
      out += `<g class="sway" style="--dur:${(2 + rand() * 2).toFixed(2)}s;--delay:${(-rand() * 3).toFixed(2)}s">
        <path d="M${x - 20} ${y - 4} h40 v44 l-20 11 l-20 -11Z" fill="${col}"/>
        <text x="${x.toFixed(1)}" y="${(y + 30).toFixed(1)}" class="bday-letter">${xmlEsc(ch)}</text></g>`;
    });
  }
  return out;
}

/** Three-tier cake, (x, bottom) = centre of the plate. */
function cake(x, bottom, scale = 1) {
  const tiers = [
    [220, 90, '#ffd6e0', '#ff8fab'],
    [170, 80, '#fff1c1', '#ffb703'],
    [120, 70, '#d8f3ff', '#3a86ff'],
  ];
  let y = 0;
  let s = `<ellipse cx="0" cy="6" rx="150" ry="18" fill="#000" opacity=".12"/><rect x="-140" y="-10" width="280" height="14" rx="7" fill="#d9d4cc"/>`;
  for (const [w, h, fill, icing] of tiers) {
    y -= h;
    const drips = Array.from({ length: 8 }, () => `q${w / 16} 22 ${w / 8} 0`).join(' ');
    s += `<rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}"/>
      <path d="M${-w / 2} ${y + 14} ${drips} V${y + 6} a6 6 0 0 0 -6 -6 H${-w / 2 + 6} a6 6 0 0 0 -6 6Z" fill="${icing}"/>`;
  }
  [-40, -14, 12, 38].forEach((cx, k) => {
    s += `<rect x="${cx - 5}" y="${y - 46}" width="10" height="46" rx="3" fill="${PARTY[k]}"/>
      <rect x="${cx - 5}" y="${y - 40}" width="10" height="5" fill="#fff" opacity=".6"/><rect x="${cx - 5}" y="${y - 26}" width="10" height="5" fill="#fff" opacity=".6"/>
      <g class="flame" style="--dur:${(0.5 + rand() * 0.4).toFixed(2)}s"><circle cx="${cx}" cy="${y - 62}" r="18" fill="#ffd166" opacity=".3"/>
      <path d="M${cx} ${y - 78} q12 14 0 24 q-12 -10 0 -24z" fill="#ff9f1c"/><path d="M${cx} ${y - 68} q5 7 0 12 q-5 -5 0 -12z" fill="#fff3b0"/></g>`;
  });
  return `<g class="cake" transform="translate(${x} ${bottom}) scale(${scale})">${s}</g>`;
}

function confetti(x0, y0, x1, y1, n) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = (x0 + rand() * (x1 - x0)).toFixed(1);
    const y = (y0 + rand() * (y1 - y0)).toFixed(1);
    const c = PARTY[i % PARTY.length];
    s += i % 3
      ? `<rect x="${x}" y="${y}" width="16" height="7" rx="2" fill="${c}" transform="rotate(${(rand() * 360) | 0} ${+x + 8} ${+y + 3})"/>`
      : `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
  }
  return `<g class="confetti">${s}</g>`;
}

function birthday({ name, dogs } = {}) {
  seed = 9;
  // the dog basket sits in the free corner top left, then the cake moves between the two lower chairs
  const party = dogs
    ? cake(1590, 1334, 0.6) + confetti(1420, 1125, 1760, 1340, 12)
    : cake(1300, 820) + confetti(1020, 520, 1580, 860, 24);
  return `<g class="birthday">${letterBanner(name)}${party}</g>`;
}

export const SCENES = {
  normal: { label: 'Normal', svg: () => '' },
  lights: { label: 'Lichterkette mit Tanne', svg: () => garland() + fir() },
  birthday: { label: 'Geburtstag (Torte & Banner)', person: true, svg: birthday },
};

/** Draws the chosen scene over the furniture (or removes it). opts: { name, dogs } for the birthday scene. */
export function renderScene(el, name, opts = {}) {
  const scene = SCENES[name] || SCENES.normal;
  const key = scene.person ? `${name}|${opts.name || ''}|${opts.dogs ? 1 : 0}` : name;
  if (el.dataset.key === key) return; // unchanged: keep the animations running
  const markup = scene.svg(opts);
  // <svg> has no .hidden property, so toggle the attribute itself
  if (markup) el.removeAttribute('hidden');
  else el.setAttribute('hidden', '');
  el.innerHTML = markup;
  el.dataset.scene = markup ? name : '';
  el.dataset.key = key;
}

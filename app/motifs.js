// 552 – Urlaubsmotive für den Tisch (Status "Urlaub"). Standard + Strand, Ski, Wandern, Städtetrip.
// Gezeichnet in einer 212×100-Fläche, die den ganzen Tisch füllt.

export const MOTIFS = {
  standard: { label: 'Standard', short: '', icon: '✈️', dark: false },
  beach: { label: 'Strand', short: 'Strand', icon: '🏖️', dark: false },
  ski: { label: 'Ski', short: 'Ski', icon: '⛷️', dark: false },
  hike: { label: 'Wandern', short: 'Wandern', icon: '🥾', dark: false },
  city: { label: 'Städtetrip', short: 'Städtetrip', icon: '🏙️', dark: true },
};
export const motifOf = (m) => (MOTIFS[m] ? m : 'standard');
/** Text for the desk pill, e.g. "🏖️ Urlaub · Strand". */
export const motifText = (m) => {
  const x = MOTIFS[motifOf(m)];
  return `${x.icon} Urlaub${x.short ? ` · ${x.short}` : ''}`;
};

const dots = (pts, r, fill) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

/** The picture for a motif; uid keeps gradient ids unique when several desks show one. */
export function motifSvg(m, uid = 'm') {
  const g = `vg-${uid}`;
  const art = {
    standard: `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a6b"/><stop offset="1" stop-color="#ffd59e"/></linearGradient></defs>
      <rect width="212" height="100" fill="url(#${g})"/>
      <circle cx="170" cy="30" r="14" fill="#fff3c4" opacity=".9"/>
      <path d="M118 22 q30 -14 62 2" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4" opacity=".8"/>
      <g class="vac-plane" transform="translate(112 16) rotate(-12)"><path d="M0 6 l18 -2 l8 -6 l3 1 l-5 7 l10 -1 l3 -3 l2 1 l-2 4 l2 3 l-2 1 l-3 -2 l-10 1 l5 7 l-3 1 l-8 -6 l-18 -1z" fill="#fff"/></g>
      <g transform="translate(150 52)"><rect x="0" y="6" width="44" height="34" rx="5" fill="#2f7ac2"/><rect x="14" y="0" width="16" height="8" rx="3" fill="none" stroke="#1d4f80" stroke-width="3"/>
        <rect x="6" y="12" width="10" height="7" rx="2" fill="#ffd84d"/><circle cx="31" cy="26" r="5" fill="#ff6b8a"/><rect x="8" y="27" width="12" height="6" rx="2" fill="#7ed957"/>
        <circle cx="8" cy="41" r="3" fill="#333"/><circle cx="36" cy="41" r="3" fill="#333"/></g>`,
    beach: `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ec8f2"/><stop offset="1" stop-color="#bde9fb"/></linearGradient></defs>
      <rect width="212" height="100" fill="url(#${g})"/>
      <circle cx="176" cy="24" r="13" fill="#ffd84d"/>
      <rect y="58" width="212" height="16" fill="#2a9fd6"/><path d="M0 60 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>
      <path d="M0 72 q106 -10 212 0 v28 h-212z" fill="#f4d58d"/>
      <g transform="translate(160 40)"><path d="M10 50 q-4 -26 4 -44" fill="none" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round"/>
        <path d="M14 6 q-18 -8 -30 6 q14 -4 30 -6 q-6 -14 -24 -14 q14 6 24 14 q4 -16 22 -18 q-14 8 -22 18 q20 -6 30 6 q-16 -6 -30 -6z" fill="#2fa84f"/></g>
      <g transform="translate(118 50)"><path d="M0 14 a22 14 0 0 1 44 0z" fill="#ff5a5f"/><path d="M11 14 a11 14 0 0 1 22 0" fill="#fff" opacity=".9"/><line x1="22" y1="2" x2="22" y2="40" stroke="#555" stroke-width="2"/></g>`,
    ski: `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8dc"/><stop offset="1" stop-color="#cfe2f3"/></linearGradient></defs>
      <rect width="212" height="100" fill="url(#${g})"/>
      <path d="M60 100 L120 26 L150 60 L172 38 L212 82 V100Z" fill="#e8eef5"/><path d="M120 26 L106 44 L114 42 L120 50 L128 40 L134 44Z" fill="#fff"/><path d="M172 38 L164 48 L172 46 L180 50Z" fill="#fff"/>
      <path d="M120 26 L150 60 L172 38 L212 82 V100 H140Z" fill="#c9d6e4" opacity=".6"/>
      <path d="M178 60 q-10 8 -2 14 t-6 16" fill="none" stroke="#8aa1b8" stroke-width="1.5" stroke-dasharray="3 3"/>
      <g fill="#fff">${dots([[20, 14], [48, 30], [92, 12], [200, 20], [140, 16], [34, 50], [70, 8]], 2.2, '#fff')}</g>
      <g transform="translate(176 52) rotate(-20)"><rect x="-1.5" y="0" width="3" height="40" rx="1.5" fill="#d64541"/><rect x="8" y="2" width="3" height="40" rx="1.5" fill="#3b6fd8"/></g>`,
    hike: `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f5"/><stop offset="1" stop-color="#e6f5d8"/></linearGradient></defs>
      <rect width="212" height="100" fill="url(#${g})"/>
      <circle cx="196" cy="18" r="10" fill="#ffd84d" opacity=".9"/>
      <path d="M70 100 L140 24 L212 90 V100Z" fill="#6b8f5e"/><path d="M140 24 L130 36 L138 34 L144 40 L150 32Z" fill="#fff"/>
      <line x1="140" y1="24" x2="140" y2="10" stroke="#555" stroke-width="1.5"/><path d="M140 10 h10 l-3 3 l3 3 h-10z" fill="#d64541"/>
      <path d="M0 100 Q60 58 130 74 T212 70 V100Z" fill="#4f8a3a"/>
      <path d="M118 100 q10 -14 30 -18 q16 -4 20 -16" fill="none" stroke="#e8d7a8" stroke-width="3" stroke-dasharray="5 4"/>
      <g fill="#2f6b36">${[[176, 70], [188, 74], [198, 68]].map(([x, y]) => `<path d="M${x} ${y - 14} l7 14 h-14z"/>`).join('')}</g>`,
    city: `
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a6b"/><stop offset="1" stop-color="#e2788f"/></linearGradient></defs>
      <rect width="212" height="100" fill="url(#${g})"/>
      <circle cx="200" cy="14" r="7" fill="#fff3c4" opacity=".9"/>
      <g fill="#1e1b3a">
        <rect x="96" y="54" width="18" height="46"/><rect x="116" y="40" width="16" height="60"/><path d="M142 100 V30 l6 -14 l6 14 V100Z"/><rect x="158" y="48" width="20" height="52"/><rect x="180" y="60" width="14" height="40"/><rect x="196" y="44" width="16" height="56"/>
        <path d="M70 100 l10 -50 l2 -10 l2 10 l10 50 h-6 l-4 -20 h-4 l-4 20z"/></g>
      <g fill="#ffd84d" opacity=".9">${[[100, 60], [106, 68], [120, 46], [126, 58], [120, 72], [146, 40], [150, 56], [162, 54], [170, 62], [164, 74], [184, 66], [200, 50], [204, 62], [100, 80]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="4"/>`).join('')}</g>`,
  }[motifOf(m)];
  return `<svg class="vac-art" viewBox="0 0 212 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art}</svg>`;
}

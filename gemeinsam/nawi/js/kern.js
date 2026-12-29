// Kleine Helfer für Physik, Biologie und Chemie: Text mit Formeln, Zahlen, Zufall, Symbole
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Text: $…$ ist eine Formel (KaTeX, mit \ce{…}), danach darf das Fach noch etwas umschreiben ---------- */
let fachText = (t) => t;
export const setzeFachText = (f) => { fachText = f || ((t) => t); };
export function formel(tex, block = false) {
  try { return window.katex.renderToString(tex, { displayMode: block, throwOnError: false, strict: false }); } catch { return esc(tex); }
}
export const txt = (t) => String(t ?? '').split(/(\$[^$]+\$)/).map((x, i) => (i % 2 ? formel(x.slice(1, -1)) : fachText(x))).join('').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/* ---------- Zahlen ---------- */
// de(1234.5) → „1234,5“, ab 10 000 mit schmalem Leerzeichen; st = höchstens so viele Nachkommastellen
export function de(n, st = 3) {
  const [g, k] = Math.abs(+(+n).toFixed(st)).toFixed(st).split('.');
  const kk = (k || '').replace(/0+$/, '');
  return (+(+n).toFixed(st) < 0 ? '−' : '') + (g.length > 4 ? g.replace(/\B(?=(\d{3})+$)/g, '\u202f') : g) + (kk ? ',' + kk : '');
}
// dasselbe für Formeln in $…$
export const tz = (n, st = 3) => de(n, st).replace(',', '{,}').replace(/\u202f/g, '\\,').replace('−', '-');
// Eingabe eines Kindes als Zahl: „1 200“, „12.000“, „3,5“, „3·10^8“, „3/4“; sonst NaN
export function lies(s) {
  let t = String(s).trim().replace(/[−–]/g, '-').replace(/[\s\u202f\u00a0']/g, '');
  if (!t) return NaN;
  const hoch = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-' };
  t = t.replace(/10([⁻⁰¹²³⁴-⁹]+)/, (_, h) => '10^' + [...h].map((c) => hoch[c]).join(''));
  const eins = (x) => {
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(x)) x = x.replace(/\./g, '');
    x = x.replace(',', '.');
    return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(x) ? +x : NaN;
  };
  let m = t.match(/^(.+?)[·*x×]10\^\(?(-?\d+)\)?$/i); if (m) return eins(m[1]) * 10 ** +m[2];
  m = t.match(/^10\^\(?(-?\d+)\)?$/); if (m) return 10 ** +m[1];
  m = t.match(/^([^/]+)\/([^/]+)$/); if (m) return eins(m[1]) / eins(m[2]);
  return eins(t);
}

/* ---------- Zufall ---------- */
export const z = {
  ganz: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  schritt: (a, b, s) => +(a + s * Math.floor(Math.random() * (Math.round((b - a) / s) + 1))).toFixed(6),
  aus: (l) => l[Math.floor(Math.random() * l.length)],
};
export function mische(l) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- Symbole (Linien, 24er-Raster) ---------- */
const P = {
  pfeil: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', zurueck: '<path d="m15 18-6-6 6-6"/>', zu: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  suche: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', menue: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  klasse: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.500"/>',
  buch: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.500 2H20v20H6.500a2.500 2.500 0 0 1 0-5H20"/>', stift: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  versuch: '<path d="M9 3h6M10 3v6.500L4.600 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.400-2.500L14 9.500V3"/><path d="M7.200 15h9.600"/>', merken: '<path d="M6 3h12v18l-6-4.500L6 21z"/>',
  tipp: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.500.7.7 1.300 1.500 1.500 2.500"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', auge: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.750 10.750 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.750 10.750 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  misch: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.300-1.700l5.454-7.600a4 4 0 0 1 3.300-1.700H22"/><path d="M2 6h1.972a4 4 0 0 1 3.600 2.200"/><path d="M22 18h-6.041a4 4 0 0 1-3.300-1.800l-.359-.45"/>',
  drucken: '<path d="M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3"/><path d="M7 14h10v7H7z"/>', flagge: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  nochmal: '<path d="M3 12a9 9 0 1 0 9-9 9.750 9.750 0 0 0-6.740 2.740L3 8"/><path d="M3 3v5h5"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3.500"/>',
  hoch: '<path d="m6 15 6-6 6 6"/>', runter: '<path d="m6 9 6 6 6-6"/>', werkzeug: '<path d="M14.700 6.300a4 4 0 0 1 5-5L17 4l3 3 2.700-2.700a4 4 0 0 1-5 5L8 19a2.100 2.100 0 0 1-3-3z" transform="translate(-1 2)"/>',
  gross: '<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/>', regler: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>', arbeit: '<path d="M9 4h6v3H9z"/><path d="M15 5h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3"/><path d="m9 14 2 2 4-4"/>',
  raum: '<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5"/><path d="M12 12v10"/>', warnung: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.1"/>',
};
export const icon = (n, kl = '') => `<svg class="ic ${kl}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || n || ''}</svg>`;

let flashUhr;
export function flash(t) { const f = $('#flash'); if (!f) return; f.textContent = t; f.classList.add('an'); clearTimeout(flashUhr); flashUhr = setTimeout(() => f.classList.remove('an'), 2600); }

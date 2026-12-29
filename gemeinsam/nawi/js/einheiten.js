// Einheiten im Antwortfeld: „72 km/h“ gilt auch, wenn nach m/s gefragt ist. Dazu passende Einheiten- und Winkeltasten für die Bildschirmtastatur.
import { RECHNEN } from './rechnen.js';

// Größe: Name im Hinweis, Einheiten mit Faktor (die ersten stehen auf der Tastatur)
const GROESSEN = [
  ['eine Länge', { m: 1, cm: 0.01, mm: 1e-3, km: 1000, 'µm': 1e-6, nm: 1e-9, dm: 0.1, pm: 1e-12 }], ['eine Zeit', { s: 1, min: 60, h: 3600, ms: 1e-3, d: 86400, a: 31557600, 'µs': 1e-6, ns: 1e-9 }],
  ['eine Masse', { kg: 1, g: 1e-3, t: 1000, mg: 1e-6, u: 1.66053906892e-27 }], ['eine Geschwindigkeit', { 'm/s': 1, 'km/h': 1 / 3.6, 'km/s': 1000, 'cm/s': 0.01 }], ['eine Beschleunigung', { 'm/s²': 1, 'cm/s²': 0.01 }],
  ['eine Kraft', { N: 1, kN: 1000, mN: 1e-3, 'µN': 1e-6, MN: 1e6 }], ['eine Energie', { J: 1, kJ: 1000, MJ: 1e6, Wh: 3600, kWh: 3.6e6, eV: 1.602176634e-19, keV: 1.602176634e-16, MeV: 1.602176634e-13, mJ: 1e-3, 'µJ': 1e-6, GJ: 1e9, TJ: 1e12, Nm: 1, Ws: 1 }],
  ['eine Leistung', { W: 1, kW: 1000, MW: 1e6, mW: 1e-3, 'µW': 1e-6, GW: 1e9 }], ['ein Druck', { Pa: 1, hPa: 100, kPa: 1000, bar: 1e5, 'N/cm²': 1e4, MPa: 1e6, mbar: 100, 'N/m²': 1 }], ['eine Fläche', { 'm²': 1, 'cm²': 1e-4, 'mm²': 1e-6, 'km²': 1e6, 'dm²': 0.01 }],
  ['ein Volumen', { l: 1e-3, 'cm³': 1e-6, 'm³': 1, ml: 1e-6, 'dm³': 1e-3, L: 1e-3, mL: 1e-6 }], ['eine Dichte', { 'g/cm³': 1000, 'kg/m³': 1, 'kg/l': 1000, 'kg/L': 1000, 'g/l': 1 }], ['eine Spannung', { V: 1, mV: 1e-3, kV: 1000, MV: 1e6, 'µV': 1e-6 }],
  ['eine Stromstärke', { A: 1, mA: 1e-3, 'µA': 1e-6, kA: 1000 }], ['ein Widerstand', { 'Ω': 1, 'kΩ': 1000, 'MΩ': 1e6, 'mΩ': 1e-3 }], ['eine Ladung', { C: 1, 'µC': 1e-6, nC: 1e-9, mC: 1e-3, pC: 1e-12, Ah: 3600, mAh: 3.6, As: 1 }],
  ['eine Kapazität', { F: 1, 'µF': 1e-6, nF: 1e-9, pF: 1e-12, mF: 1e-3 }], ['eine Induktivität', { H: 1, mH: 1e-3, 'µH': 1e-6 }], ['eine Frequenz', { Hz: 1, kHz: 1000, MHz: 1e6, GHz: 1e9, THz: 1e12, '1/s': 1, '1/min': 1 / 60 }], ['eine Flussdichte', { T: 1, mT: 1e-3, 'µT': 1e-6 }],
  ['eine Federkonstante', { 'N/m': 1, 'N/cm': 100, 'kN/m': 1000 }], ['eine Feldstärke', { 'V/m': 1, 'kV/m': 1000, 'N/C': 1, 'kV/cm': 1e5 }], ['eine Energiedosis', { Gy: 1, mGy: 1e-3, 'µGy': 1e-6 }], ['eine Äquivalentdosis', { Sv: 1, mSv: 1e-3, 'µSv': 1e-6 }], ['eine Aktivität', { Bq: 1, kBq: 1000, MBq: 1e6, GBq: 1e9 }],
];
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹', glatt = (t) => t.replace(/μ/g, 'µ').replace(/Ohm/g, 'Ω').replace(/(?<=[ms])[\^]?([23])(?!\d)/g, (_, z) => HOCH[z]).replace(/\s*\/\s*/g, '/').trim();
const finde = (e) => { for (const [name, l] of GROESSEN) if (Object.hasOwn(l, e)) return { name, l, f: l[e] }; return null; };
/** „· 10⁻²⁷ kg“ → { f: 1e-27, e: 'kg' } */
export const vorfaktor = (e) => { const q = /^·\s*10([⁻⁰¹²³⁴-⁹]+)\s*(.*)$/.exec(e); return q ? { f: 10 ** +[...q[1]].map((c) => (c === '⁻' ? '-' : HOCH.indexOf(c))).join(''), e: q[2] } : { f: 1, e }; };

/** Trennt die Einheit ab, die am Ende der Eingabe steht: { zahl, einheit } */
export function trenne(text) {
  const t = String(text).trim(), q = /^(.*?[\d⁰¹²³⁴-⁹)])\s*([a-zA-ZµμΩ%°€].*)$/.exec(t); if (!q) return { zahl: t, einheit: '' };
  return { zahl: q[1], einheit: glatt(q[2]) };
}
/** Eingabe x mit Einheit e bei einer Aufgabe mit Einheit soll, umgerechnet auf die gesuchte Einheit. text: Aufgabentext, damit sich Umrechenaufgaben nicht umgehen lassen */
export function umgerechnet(x, e, soll = '', text = '') {
  const { f, e: s } = vorfaktor(glatt(soll)); if (!e) return { x };
  if (e === s) return { x: x / f }; if (e === glatt(soll)) return { x };
  const a = finde(e), b = finde(s);
  if (!a) return { hinweis: `Die Einheit „${e}“ passt hier nicht.` }; // unbekannt oder vertippt
  if (!b || a.l !== b.l) return { hinweis: b ? `Gesucht ist ${b.name}. ${e} ist eine Einheit für ${a.name}.` : `Die Einheit ${e} passt hier nicht.` };
  if (new RegExp(`\\d[\\s\\u202f\\u00a0]*${e.replace(/[/²³]/g, '\\$&')}(?![\\wµ/²³])`).test(text)) return { hinweis: `Rechne das Ergebnis noch in ${s} um.` };
  return { x: (x * a.f) / b.f / f };
}

/* ---------- Tastatur ---------- */
const winkel = { wsin: ['sin', 'sin(|)'], wcos: ['cos', 'cos(|)'], wtan: ['tan', 'tan(|)'], wasin: ['sin<sup>−1</sup>', 'sin⁻¹(|)', 'Umkehrung von Sinus'], wacos: ['cos<sup>−1</sup>', 'cos⁻¹(|)', 'Umkehrung von Kosinus'], watan: ['tan<sup>−1</sup>', 'tan⁻¹(|)', 'Umkehrung von Tangens'] };
const BREIT = { 2: [3, 3], 3: [2, 2, 2], 4: [2, 2, 1, 1], 5: [2, 1, 1, 1, 1], 6: [1, 1, 1, 1, 1, 1] };
/** Ebene für eine Zahlenaufgabe: „rechnen“, bei Winkelaufgaben mit sin und Umkehrung, sonst mit den Einheiten der gesuchten Größe */
export function ebeneFuer(a, text) {
  const kb = typeof window !== 'undefined' && window.Bildschirmtastatur; if (!kb?.belege || a.tastatur) return a.tastatur || 'rechnen';
  if (a.einheit === '°' || /\\(sin|cos|tan)|\b(sin|cos|tan)\b|\d\s*°(?!\s*C)/.test(`${text} ${JSON.stringify(a.weg || '')}`)) {
    kb.belege({ ebenen: { winkel: { ...RECHNEN, name: 'Winkel', reihen: [Object.keys(winkel).map((k) => `{m:${k}}`).join(' '), ...RECHNEN.reihen], loeschen: (v) => /(?:sin|cos|tan)(?:⁻¹)?\($/.exec(v)?.[0].length || RECHNEN.loeschen(v) } }, tasten: Object.fromEntries(Object.entries(winkel).map(([k, [html, ein, ansage]]) => [k, { html, ein, art: 'o', klasse: 'lpt-text', ansage: ansage || html }])) });
    return 'winkel';
  }
  const s = vorfaktor(glatt(a.einheit || '')), g = !a.einheiten && s.f === 1 && finde(s.e); if (!g) return 'rechnen';
  const l = [s.e, ...Object.keys(g.l).filter((x) => x !== s.e)].slice(0, 5), b = BREIT[l.length]; if (!b) return 'rechnen';
  kb.belege({ ebenen: { einheit: { ...RECHNEN, name: 'Einheiten', reihen: [l.map((_, i) => `{m:einheit${i}:${b[i]}}`).join(' '), ...RECHNEN.reihen], loeschen: (v) => / [a-zA-ZµΩ][^\d]*$/.exec(v)?.[0].length || RECHNEN.loeschen(v) } },
    tasten: Object.fromEntries(l.map((e, i) => [`einheit${i}`, { text: e, ein: ` ${e}`, art: 'o', klasse: 'lpt-text', ansage: `Einheit ${e}` }])) });
  return 'einheit';
}

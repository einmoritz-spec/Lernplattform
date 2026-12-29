// Gemeinsame Bausteine der Prüfungsaufgaben: Schritte mit Punkten (BE), Übungslink und kleinen Zeichnungen
import { zahlSchritt, auswahlSchritt, reihenSchritt, folge } from '../trainer/funktionsklassen/gemeinsam.js';
import { dezTex, dezText, mischen } from '../trainer/gemeinsam.js';
import { REAL_THEMEN } from '../schulform.js';

export { wahl, zufall, mischen, nichtNull } from '../trainer/gemeinsam.js';
export const z = (v, n = 2) => dezTex(v, n);
export const t = (v, n = 2) => dezText(v, n);
// große Zahlen mit schmalem Abstand für den Fließtext und für TeX
export const gt = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
export const gz = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
export const eur = (v) => v.toFixed(2).replace('.', ',');
export const eurz = (v) => v.toFixed(2).replace('.', '{,}');
export const ein = (e) => `\\text{ ${e}}`;
export const DEG = Math.PI / 180;

const THEMA_VON = {};
for (const th of Object.values(REAL_THEMEN).flat()) for (const m of th.module) THEMA_VON[m] ??= th.id;
const mit = (s, p, afb, ueb) => Object.assign(s, { p, afb, ueb, thema: THEMA_VON[ueb] });

// Zahlen eingeben. felder: [[label, soll, einheit]]; tol = erlaubte Abweichung (Runden!)
export const Z = (p, afb, ueb, frage, felder, loesung, { tol = 0.006, tipps = [] } = {}) =>
  mit(zahlSchritt({ id: '', titel: '', frage, felder: felder.map(([label, soll, nach]) => ({ label, soll, nach: nach || '' })), tipps, loesung, tol }), p, afb, ueb);
// Auswahl: die erste Option ist richtig, gemischt wird hier
export const A = (p, afb, ueb, frage, optionen, loesung = '', { fest = false } = {}) => {
  const l = [...new Set(optionen)].map((text, i) => ({ id: `o${i}`, text }));
  return mit(auswahlSchritt({ id: '', titel: '', frage, optionen: fest ? l : mischen(l), soll: 'o0', loesung: loesung || optionen[0] }), p, afb, ueb);
};
// Feste Reihenfolge, soll = Index
export const F = (p, afb, ueb, frage, optionen, soll, loesung) => mit(auswahlSchritt({ id: '', titel: '', frage, optionen: optionen.map((text, i) => ({ id: `o${i}`, text })), soll: `o${soll}`, loesung }), p, afb, ueb);
// Mehrere Aussagen: zeilen = [[text, idRichtig]]
export const R = (p, afb, ueb, frage, zeilen, optionen, loesung) => mit(reihenSchritt({ id: '', titel: '', frage, reihen: zeilen.map(([label, soll]) => ({ label, soll, optionen })), loesung }), p, afb, ueb);
export const WF = [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }];

export function aufgabe(text, schritte, tex = null) {
  schritte.forEach((s, i) => { s.id = `t${i}`; });
  return folge({ text, tex, schritte });
}

// ---------- Zeichnungen ----------
const INK = '#334155', BLAU = '#2563eb', ROT = '#e11d48';
// Koordinatensystem: linien = Funktionen, punkte = [[x, y, name]]
export function koordinaten({ x0 = -5, x1 = 5, y0 = -5, y1 = 5, fns = [], punkte = [], vieleck = null, label = 'Koordinatensystem mit Graph' }) {
  const e = 19, W = (x1 - x0) * e + 24, H = (y1 - y0) * e + 24, X = (x) => 12 + (x - x0) * e, Y = (y) => 12 + (y1 - y) * e;
  let o = '';
  for (let x = Math.ceil(x0); x <= x1; x++) o += `<path d="M${X(x)} ${Y(y0)}V${Y(y1)}" stroke="#dbe3ee" stroke-width="1"/>`;
  for (let y = Math.ceil(y0); y <= y1; y++) o += `<path d="M${X(x0)} ${Y(y)}H${X(x1)}" stroke="#dbe3ee" stroke-width="1"/>`;
  o += `<path d="M${X(x0)} ${Y(0)}H${X(x1) + 7}M${X(0)} ${Y(y0)}V${Y(y1) - 7}" stroke="${INK}" stroke-width="1.6"/><path d="M${X(x1) + 10} ${Y(0)}l-7 -4v8zM${X(0)} ${Y(y1) - 10}l-4 7h8z" fill="${INK}"/>`;
  const txt = (x, y, s, a = 'middle', f = INK, g = 11) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${g}" fill="${f}">${s}</text>`;
  for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % 2 === 0) o += txt(X(x), Y(0) + 13, String(x).replace('-', '−'));
  for (let y = Math.ceil(y0); y <= y1; y++) if (y && y % 2 === 0) o += txt(X(0) - 5, Y(y) + 4, String(y).replace('-', '−'), 'end');
  o += txt(X(x1) + 6, Y(0) - 7, 'x', 'middle', INK, 13) + txt(X(0) + 11, Y(y1) - 1, 'y', 'middle', INK, 13);
  if (vieleck) o += `<path d="M${vieleck.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}Z" fill="#dbeafe" fill-opacity=".7" stroke="${BLAU}" stroke-width="2"/>`;
  fns.forEach((f, i) => {
    let d = '', an = false;
    for (let k = 0; k <= 240; k++) { const x = x0 + ((x1 - x0) * k) / 240, y = f(x); if (!Number.isFinite(y) || y > y1 + 0.02 || y < y0 - 0.02) { an = false; continue; } d += `${an ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; an = true; }
    o += `<path d="${d}" fill="none" stroke="${i ? ROT : BLAU}" stroke-width="2.4"/>`;
  });
  punkte.forEach(([x, y, n = '']) => { o += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${INK}"/>${txt(X(x) + 7, Y(y) - 6, n, 'start', INK, 13)}`; });
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto;display:block;margin:10px auto;background:#fff;border-radius:8px" role="img" aria-label="${label}">${o}</svg>`;
}

// Säulendiagramm mit beschrifteten Säulen
export function saeulen(werte, namen, { max, schritt, einheit = '', label = 'Säulendiagramm' }) {
  const W = 320, H = 190, l = 44, b = 28, h = H - b - 14, y = (v) => 14 + h - (h * v) / max, w = (W - l - 8) / werte.length;
  let o = '';
  for (let v = 0; v <= max + 1e-9; v += schritt) o += `<path d="M${l} ${y(v)}H${W - 6}" stroke="${v ? '#dbe3ee' : INK}" stroke-width="${v ? 1 : 1.6}"/><text x="${l - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${INK}">${t(v)}</text>`;
  werte.forEach((v, i) => { o += `<rect x="${l + w * i + w * 0.2}" y="${y(v)}" width="${w * 0.6}" height="${y(0) - y(v)}" rx="2" fill="${BLAU}"/><text x="${l + w * (i + 0.5)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="${INK}">${namen[i]}</text>`; });
  if (einheit) o += `<text x="${l + 4}" y="10" font-size="11" fill="${INK}">${einheit}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto;display:block;margin:10px auto;background:#fff;border-radius:8px" role="img" aria-label="${label}">${o}</svg>`;
}

// Tabelle als HTML (erste Zeile Kopf)
export const tabelle = (zeilen) => `<span class="tk-huelle"><table class="tk ohne-kopf">${zeilen.map((r, i) => `<tr>${r.map((c, j) => (i === 0 || j === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</table></span>`;

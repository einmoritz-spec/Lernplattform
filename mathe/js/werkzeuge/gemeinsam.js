// Gemeinsame Bausteine der Rechner-Werkzeuge (Eingabe lesen, Zahlen setzen, Rechenweg anzeigen)

import { Bruch, kgV } from '../core/bruch.js';
import { loesePolynom } from '../core/loesen.js';
import { formel, mitFormeln } from '../ui/formel.js';

// "3", "-1,5", "2/3", "-4/6", "30%" → Bruch (leer = 0, ungültig = null)
// Ungültig sind auch ein Nenner 0 und Zahlen ab einer Billion (dann wäre nicht mehr exakt zu rechnen).
// tausender: "1.000" gilt als tausend (sonst nur, wenn eindeutig: "1.000.000" oder "1.000,5")
export function lies(t, { tausender = false } = {}) {
  let s = String(t).trim().replace(/\s/g, '').replace(/−/g, '-');
  s = s.replace(/(^|\/)([+-]?[1-9]\d{0,2}(?:\.\d{3})+)(?=(,\d*)?%?($|\/))/g, (m, v, zahl, komma) => (tausender || komma || zahl.indexOf('.') !== zahl.lastIndexOf('.') ? v + zahl.replace(/\./g, '') : m));
  s = s.replace(/,/g, '.');
  if (!s || s === '+') return new Bruch(0);
  if (s === '-') return new Bruch(-1);
  let teiler = 1;
  if (s.endsWith('%')) { s = s.slice(0, -1); teiler = 100; }
  const m = /^([+-]?(?:\d+\.?\d*|\.\d+))(?:\/([+-]?(?:\d+\.?\d*|\.\d+)))?$/.exec(s);
  if (!m) return null;
  const za = parseFloat(m[1]), ne = m[2] === undefined ? 1 : parseFloat(m[2]);
  if (!(Math.abs(za) < 1e12 && Math.abs(ne) < 1e12)) return null;
  const n = Bruch.ausDezimal(ne);
  if (n.null) return null;
  const z = Bruch.ausDezimal(za).div(n);
  return teiler === 1 ? z : z.div(new Bruch(teiler));
}

// Text für HTML und für Attribute entschärfen
export const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Schreibweise „f(x) = …“ oder „y = …“ vor einem Funktionsterm weglassen
export const ohneKopf = (t) => String(t).replace(/^\s*(?:[a-zA-Z]'*\s*\(\s*x\s*\)|y)\s*=/, '');

// Alle reellen Nullstellen eines Polynoms. Exakt, wenn es mit Schulverfahren geht,
// sonst genähert. Findet auch doppelte Nullstellen und solche weit außen.
export function reelleNullstellen(p) {
  if (p.grad < 1) return [];
  const nenner = p.k.reduce((m, c) => kgV(m, c.n), 1);
  // bei sehr großen Zahlen würde die Teilersuche den Browser blockieren
  if (p.k.every((c) => Math.abs((c.z * nenner) / c.n) <= 1e7)) {
    const r = loesePolynom(p);
    if (r.exakt) return r.loesungen;
  }
  return numerisch(p.k.map((c) => c.wert)).map((x) => ({ wert: x, rational: false, text: () => String(+x.toFixed(4)).replace('.', ',').replace('-', '−'), tex: () => `\\approx ${dezTex(x, 4)}` }));
}

// Zwischen den Nullstellen der Ableitung ist das Polynom monoton: dort wird halbiert
function numerisch(k) {
  const n = k.length - 1;
  if (n < 1) return [];
  if (n === 1) return [-k[0] / k[1]];
  const wert = (x) => k.reduce((s, c, i) => s + c * x ** i, 0);
  const rausch = (x) => 1e-11 * k.reduce((s, c, i) => s + Math.abs(c * x ** i), 0);
  const R = 1 + Math.max(...k.slice(0, n).map((c) => Math.abs(c / k[n])));
  const stellen = [-R, ...numerisch(k.slice(1).map((c, i) => c * (i + 1))), R];
  const art = stellen.map((x) => { const y = wert(x); return Math.abs(y) <= rausch(x) ? 0 : Math.sign(y); });
  const r = [];
  for (let i = 0; i < stellen.length; i++) {
    if (art[i] === 0) r.push(stellen[i]);
    if (i + 1 < stellen.length && art[i] * art[i + 1] < 0) {
      let lo = stellen[i], hi = stellen[i + 1];
      for (let j = 0; j < 100; j++) { const m = (lo + hi) / 2; if (Math.sign(wert(m)) === art[i]) lo = m; else hi = m; }
      r.push((lo + hi) / 2);
    }
  }
  return r.filter((x, i) => i === 0 || x - r[i - 1] > 1e-7);
}

// Dezimalzahl, deutsch gesetzt (für TeX bzw. Text), mit höchstens st Stellen
export const dezTex = (x, st = 2) => {
  const r = Math.round(x * 10 ** st) / 10 ** st;
  const t = (Object.is(r, -0) ? 0 : r).toFixed(st);
  return (t.includes('.') ? t.replace(/\.?0+$/, '') : t).replace('.', '{,}');
};
export const dezText = (x, st = 2) => dezTex(x, st).replace('{,}', ',').replace('-', '−');

// Wahrscheinlichkeit mit 4 gültigen Stellen (sehr kleine als Zehnerpotenz)
export function wahrTex(x) {
  if (x === 0) return '0';
  if (x >= 0.001) return String(Number(x.toPrecision(4))).replace('.', '{,}');
  const [m, e] = x.toExponential(3).split('e');
  return `${String(Number(m)).replace('.', '{,}')} \\cdot 10^{${parseInt(e, 10)}}`;
}

// Klammer um negative Zahlen: 3 → "3", -3 → "(-3)"
export const kl = (b) => (b.vz < 0 ? `(${b.tex()})` : b.tex());

// Ganzzahl-Wurzel: √(z) = k·√m mit quadratfreiem m
export function wurzelZerlegen(z) {
  let k = 1, m = z;
  for (let i = 2; i <= 1e6 && i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; }
  return { k, m };
}

// Rechenweg als nummerierte Karten
export function schritteHtml(schritte, start = 1) {
  return `<ol class="rw-schritte">${schritte.map((s, i) => `<li><div class="rw-s-kopf"><span class="schritt-nr">${i + start}</span><b>${s.titel}</b></div>${s.text ? `<p>${mitFormeln(s.text.replace(/\$(.+?)\$/g, '\\($1\\)'))}</p>` : ''}${s.tex ? `<div class="rw-tex">${formel(s.tex, { block: true })}</div>` : ''}</li>`).join('')}</ol>`;
}

export const ergebnisHtml = (art, titel, tex) => `<div class="rw-ergebnis ${art}"><span>${titel}</span>${formel(tex, { block: true })}</div>`;

// Schöne Achsenschritte (1, 2, 5, 10 …)
export function achsenSchritt(spanne, ziel = 6) {
  const roh = spanne / ziel, p = 10 ** Math.floor(Math.log10(roh)), f = roh / p;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
}

// Funktionsgraph als SVG: f, Bereich, Punkte [{x, y, label, farbe, dy}], optional schraffierte Fläche {a, b}
export function grafikSvg(f, { x0, x1, punkte = [], flaeche = null, W = 560, H = 300 } = {}) {
  const rand = 34, n = 160;
  const ys = Array.from({ length: n + 1 }, (_, i) => f(x0 + ((x1 - x0) * i) / n)).filter(Number.isFinite);
  let y0 = Math.min(0, ...ys, ...punkte.map((p) => p.y)), y1 = Math.max(0, ...ys, ...punkte.map((p) => p.y));
  // extreme Ausreißer abfangen
  const grenze = punkte.length ? 4 * Math.max(...punkte.map((p) => Math.abs(p.y)), 1) : Infinity;
  y0 = Math.max(y0, -grenze * 3); y1 = Math.min(y1, grenze * 3);
  const pad = (y1 - y0 || 2) * 0.12; y0 -= pad; y1 += pad;
  const X = (x) => rand + ((x - x0) / (x1 - x0)) * (W - 2 * rand), Y = (y) => H - rand - ((y - y0) / (y1 - y0)) * (H - 2 * rand);
  const clampY = (y) => Math.max(8, Math.min(H - 8, Y(y)));
  const sX = achsenSchritt(x1 - x0), sY = achsenSchritt(y1 - y0);
  let gitter = '', beschr = '';
  const fmt = (v) => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−');
  for (let x = Math.ceil(x0 / sX) * sX; x <= x1 + 1e-9; x += sX) { gitter += `<path d="M${X(x)} ${rand / 2}V${H - rand / 2}"/>`; if (Math.abs(x) > 1e-9) beschr += `<text x="${X(x)}" y="${Math.min(H - 8, Math.max(14, Y(0) + 15))}" text-anchor="middle">${fmt(x)}</text>`; }
  for (let y = Math.ceil(y0 / sY) * sY; y <= y1 + 1e-9; y += sY) { gitter += `<path d="M${rand / 2} ${Y(y)}H${W - rand / 2}"/>`; if (Math.abs(y) > 1e-9) beschr += `<text x="${Math.min(W - 6, Math.max(26, X(0) - 6))}" y="${Y(y) + 4}" text-anchor="end">${fmt(y)}</text>`; }
  let pfad = '', offen = false;
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = f(x); if (!Number.isFinite(y) || y < y0 - 5 * (y1 - y0) || y > y1 + 5 * (y1 - y0)) { offen = false; continue; } pfad += `${offen ? 'L' : 'M'}${X(x).toFixed(1)} ${clampY(y).toFixed(1)}`; offen = true; }
  let fl = '';
  if (flaeche) {
    const m = 120, a = Math.max(x0, flaeche.a), b = Math.min(x1, flaeche.b);
    if (b > a) {
      let teil = [], ptsP = '', ptsN = '';
      const pos = [], neg = [];
      for (let i = 0; i <= m; i++) { const x = a + ((b - a) * i) / m, y = f(x); if (Number.isFinite(y)) { pos.push(`${X(x).toFixed(1)},${clampY(Math.max(0, y)).toFixed(1)}`); neg.push(`${X(x).toFixed(1)},${clampY(Math.min(0, y)).toFixed(1)}`); } }
      const nul = (xx) => `${X(xx).toFixed(1)},${Y(0).toFixed(1)}`;
      fl = `<polygon points="${nul(a)} ${pos.join(' ')} ${nul(b)}" fill="rgba(37,99,235,.22)"/><polygon points="${nul(a)} ${neg.join(' ')} ${nul(b)}" fill="rgba(225,29,72,.20)"/>`;
    }
  }
  const achsen = `${y0 < 0 && y1 > 0 ? `<path d="M${rand / 2} ${Y(0)}H${W - rand / 2}"/>` : ''}${x0 < 0 && x1 > 0 ? `<path d="M${X(0)} ${rand / 2}V${H - rand / 2}"/>` : ''}`;
  const pts = punkte.map((p) => `<circle cx="${X(p.x)}" cy="${clampY(p.y)}" r="4.8" fill="${p.farbe || '#e11d48'}" stroke="#fff" stroke-width="2"/>${p.label ? `<text class="pl" x="${X(p.x)}" y="${clampY(p.y) + (p.dy ?? -10)}" text-anchor="middle" fill="${p.farbe || '#e11d48'}">${p.label}</text>` : ''}`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="rw-skizze" role="img" aria-label="Funktionsgraph"><g stroke="#e8edf3" stroke-width="1">${gitter}</g>${fl}<g stroke="#94a3b8" stroke-width="1.6">${achsen}</g><g class="beschr">${beschr}</g><path d="${pfad}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/>${pts}</svg>`;
}

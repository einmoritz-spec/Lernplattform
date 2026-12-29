// Rechnen im Antwortfeld: „12,5 : 36,5“ oder „-lg(0,01)“ wird ausgerechnet. Dazu die Tastatur-Ebene „rechnen“ für alle Zahlenaufgaben.
import { lies } from './kern.js';

const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const FUNKTION = { lg: Math.log10, log: Math.log10, ln: Math.log, sqrt: Math.sqrt, sin: (x) => Math.sin((x * Math.PI) / 180), cos: (x) => Math.cos((x * Math.PI) / 180), tan: (x) => Math.tan((x * Math.PI) / 180) };
const GRAD = 180 / Math.PI, UMKEHR = { sin: (x) => Math.asin(x) * GRAD, cos: (x) => Math.acos(x) * GRAD, tan: (x) => Math.atan(x) * GRAD };
for (const k of ['sin', 'cos', 'tan']) FUNKTION[`arc${k}`] = UMKEHR[k];

/** Wert eines Rechenausdrucks oder NaN. Komma oder Punkt als Dezimalzeichen, · * × : / ÷ ^ √ lg ln sin cos tan (Winkel in Grad) */
export function rechne(text) {
  let t = String(text).replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, (h) => `^(${[...h].map((c) => (c === '⁻' ? '-' : c === '⁺' ? '+' : HOCH.indexOf(c))).join('')})`)
    .replace(/[−–]/g, '-').replace(/[·*×]/g, '*').replace(/[:÷]/g, '/').replace(/√/g, 'sqrt').replace(/π/g, `(${Math.PI})`).replace(/[\s\u202f\u00a0°]/g, '');
  if (!t || t.length > 200) return NaN;
  let i = 0;
  const nimm = (c) => (t[i] === c ? (i++, true) : false);
  const summe = () => { let x = produkt(); for (;;) { if (nimm('+')) x += produkt(); else if (nimm('-')) x -= produkt(); else return x; } };
  const produkt = () => {
    let x = vorzeichen();
    for (;;) {
      if (nimm('*')) x *= vorzeichen(); else if (nimm('/')) x /= vorzeichen();
      else if (/[(a-z]/.test(t[i] || '')) x *= potenz(); // 2(3+4), 2√3
      else return x;
    }
  };
  const vorzeichen = () => (nimm('-') ? -vorzeichen() : nimm('+') ? vorzeichen() : potenz());
  const potenz = () => { const x = grund(); return nimm('^') ? x ** vorzeichen() : x; };
  const grund = () => {
    if (nimm('(')) { const x = summe(); if (i < t.length && !nimm(')')) throw 0; return x; } // schließende Klammer am Ende darf fehlen
    let q = /^[a-z]+/.exec(t.slice(i));
    if (q) { i += q[0].length; let f = FUNKTION[q[0]]; if (UMKEHR[q[0]] && t.startsWith('^(-1)', i)) { i += 5; f = UMKEHR[q[0]]; } if (!f) throw 0; return f(t[i] === '(' ? grund() : potenz()); }
    q = /^\d[\d.,]*(?:e[-+]?\d+)?/i.exec(t.slice(i)); if (!q) throw 0;
    i += q[0].length; const x = lies(q[0]); if (Number.isNaN(x)) throw 0; return x;
  };
  try { const x = summe(); return i === t.length && Number.isFinite(x) ? x : NaN; } catch { return NaN; }
}
/** Zahl oder Rechnung aus einem Eingabefeld */
export const zahlOderRechnung = (t) => { const x = lies(t); return Number.isNaN(x) ? rechne(t) : x; };
/** Steht im Feld eine Rechnung (und nicht nur eine Zahl)? */
export const istRechnung = (t) => /[-+−–·*×:÷/^√a-z(⁰¹²³⁴-⁹]/i.test(String(t).trim().replace(/^[-−–+]/, '')) && !/^[-−–]?[\d.,\s]+([·*×]\s*10(\^?[-−(]?\d+\)?|[⁻⁰¹²³⁴-⁹]+))?$/.test(String(t).trim());
/** Ergebnis mit vier gültigen Ziffern, sehr große und kleine Zahlen mit Zehnerpotenz */
export function ergebnis(x) {
  if (!x) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= 6 || e < -3) { const k = e, a = x / 10 ** k; return `${zeig(a, 3)} · 10${[...String(k)].map((c) => (c === '-' ? '⁻' : HOCH[c])).join('')}`; }
  return zeig(x, Math.max(0, 3 - e));
}
const zeig = (x, st) => (+x.toFixed(st)).toString().replace('.', ',').replace('-', '−').replace(/^(−?\d{2,3})(\d{3})(?=,|$)/, '$1\u202f$2');

/** Hochzahlen beim Tippen hochstellen: 10^-5 → 10⁻⁵, - → − bleibt lesbar */
export const schoen = (t) => t.replace(/\^([-−]?\d+)/g, (_, h) => [...h].map((c) => (/\d/.test(c) ? HOCH[c] : '⁻')).join('')).replace(/([⁰¹²³⁴-⁹⁻]+)(\d+)/g, (_, h, z) => h + [...z].map((c) => HOCH[c]).join(''));

const tasten = {
  rlg: { text: 'lg', ein: 'lg(|)', art: 'o', v: 'rlg rln', klasse: 'lpt-text' }, rln: { text: 'ln', ein: 'ln(|)', art: 'o' },
  rhoch: { html: 'x<sup>n</sup>', ein: '^', art: 'o', v: 'rhoch rquadrat', ansage: 'hoch' }, rquadrat: { html: 'x<sup>2</sup>', ein: '²', art: 'o', ansage: 'Quadrat' },
  rwurzel: { text: '√', ein: '√(|)', art: 'o', ansage: 'Wurzel' }, rzehn: { html: '·10<sup>n</sup>', ein: '·10^', art: 'o', klasse: 'lpt-text', ansage: 'mal zehn hoch' },
  rmal: { text: '·', ein: ' · ', art: 'o', ansage: 'mal' }, rdurch: { text: ':', ein: ' : ', art: 'o', ansage: 'geteilt durch' },
  rplus: { text: '+', ein: ' + ', art: 'o', ansage: 'plus' }, rminus: { text: '−', ein: '-', art: 'o', ansage: 'minus' },
};
const loeschen = (v) => (/(?: [·:+] |lg\(|ln\(|√\()$/.exec(v)?.[0].length || (/·10$/.test(v) ? 3 : 1));
export const RECHNEN = { name: 'Rechnen', taste: '123', raster: 6, max: 560, loeschen, reihen: ['{m:rlg} 7 8 9 {m:rdurch} {del}', '{m:rhoch} 4 5 6 {m:rmal} (', '{m:rwurzel} 1 2 3 {m:rminus} )', '{m:rzehn} 0 , {pfeile} {m:rplus} {enter}'] };
if (typeof window !== 'undefined') window.Bildschirmtastatur?.belege?.({ ebenen: { rechnen: RECHNEN }, tasten });

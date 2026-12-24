// Kleine Helfer für die Algebra- und Prozent-Übungen (Klasse 7/8)

import { mischen, wahl } from '../gemeinsam.js';
import { teilAufgabe } from '../potenzen/gemeinsam.js';

// Zahl als TeX bzw. Text mit Dezimalkomma; ab 5 Stellen mit schmalem Abstand
function teile(v, n) {
  let [g, d] = String(Math.abs(+(+v).toFixed(n))).split('.');
  return { minus: +(+v).toFixed(n) < 0, g, d };
}
export function zahl(v, n = 2) {
  const { minus, g, d } = teile(v, n);
  return `${minus ? '-' : ''}${g.length >= 5 ? g.replace(/\B(?=(\d{3})+$)/g, '\\,') : g}${d ? `{,}${d}` : ''}`;
}
export function text(v, n = 2) {
  const { minus, g, d } = teile(v, n);
  return `${minus ? '−' : ''}${g.length >= 5 ? g.replace(/\B(?=(\d{3})+$)/g, '\u202f') : g}${d ? `,${d}` : ''}`;
}
export const euro = (v) => `${Number.isInteger(+(+v).toFixed(2)) ? text(v) : text(v).replace(/,(\d)$/, ',$10')} €`;
export const vz = (v) => (v < 0 ? `- ${zahl(-v)}` : `+ ${zahl(v)}`);
export const kl = (v) => (v < 0 ? `(${zahl(v)})` : zahl(v));
export const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));

// n verschiedene Teilaufgaben aus einer Liste von Generatoren
export function ziehe(gens, n = 4) {
  const liste = mischen(gens), aus = [], gesehen = new Set();
  for (let i = 0; aus.length < n && i < 80; i++) {
    const t = liste[i % liste.length]();
    const k = `${t.tex}|${t.frage || ''}`;
    if (!gesehen.has(k)) { gesehen.add(k); aus.push(t); }
  }
  return aus;
}

// pools[art][stufe] = [Generatoren]; texte[art] = Arbeitsauftrag
// Ohne Art (Klassenarbeit): aus vier Arten je eine Teilaufgabe der gewählten Stufe
export function artAufgabe(pools, texte, stufe, art, n = 4) {
  const ids = Object.keys(pools);
  if (art === 'mix') art = wahl(ids);
  if (pools[art]) return teilAufgabe(texte[art], ziehe(pools[art][stufe] || pools[art].mittel, n));
  const gew = mischen(ids).slice(0, n);
  while (gew.length < n) gew.push(wahl(ids));
  const aus = [], gesehen = new Set();
  for (const id of gew) {
    for (let v = 0; v < 20; v++) {
      const t = wahl(pools[id][stufe] || pools[id].mittel)();
      const k = `${t.tex}|${t.frage || ''}`;
      if (!gesehen.has(k)) { gesehen.add(k); aus.push(t); break; }
    }
  }
  return teilAufgabe(texte.alle, aus);
}

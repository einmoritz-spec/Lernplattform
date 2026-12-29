// Formeln lesen: „Ca(OH)2“, „SO4^2-“, „CuSO4·5H2O“ → Anzahl der Atome und Ladung. Eingaben von Schülern werden großzügig gelesen.
import { element } from './elemente.js';

const TIEF = '₀₁₂₃₄₅₆₇₈₉', HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** Tiefgestellte, hochgestellte Ziffern und Sonderstriche in einfache Zeichen übersetzen */
export function glaetten(t) {
  let hoch = false, aus = '';
  for (const c of String(t).trim()) {
    const i = TIEF.indexOf(c), j = HOCH.indexOf(c);
    if (i >= 0) { aus += i; hoch = false; continue; }
    if (j >= 0 || c === '⁺' || c === '⁻') {
      if (!hoch) { aus += '^'; hoch = true; }
      aus += j >= 0 ? j : c === '⁺' ? '+' : '-';
      continue;
    }
    hoch = false;
    aus += /[−–]/.test(c) ? '-' : /[·∙*]/.test(c) ? '·' : c;
  }
  return aus.replace(/_|\{|\}/g, '');
}

/** → { atome: {H: 2, O: 1}, ladung: 0 } oder null, wenn die Formel nicht lesbar ist */
export function leseFormel(text) {
  let t = glaetten(text).replace(/\s+/g, '').replace(/\((s|l|g|aq)\)$/, '');
  if (!t) return null;
  let ladung = 0;
  const l = /\^?(\d*)([+-])$/.exec(t);
  if (l) {
    const mitDach = t[l.index] === '^';
    // „SO42-“ ohne Dach ist mehrdeutig: nur ein Zeichen vor dem Vorzeichen zählt zur Ladung, wenn davor schon eine Zahl steht („SO42-“ → 4 und 2-)
    let zahl = l[1], vor = t.slice(0, l.index);
    if (!mitDach && zahl.length > 1) { vor += zahl.slice(0, -1); zahl = zahl.slice(-1); }
    else if (!mitDach && zahl.length === 1 && !/^[A-Z][a-z]?$/.test(vor)) { vor += zahl; zahl = ''; }
    ladung = (Number(zahl || 1)) * (l[2] === '+' ? 1 : -1);
    t = vor;
  }
  if (t === 'e' && ladung === -1) return { atome: {}, ladung }; // Elektron
  const atome = {};
  for (const teil of t.split('·')) {
    const m = /^(\d*)(.*)$/.exec(teil);
    const a = leseTeil(m[2]);
    if (!a) return null;
    for (const [s, n] of Object.entries(a)) atome[s] = (atome[s] || 0) + n * Number(m[1] || 1);
  }
  return { atome, ladung };
}

function leseTeil(t) {
  if (!t) return null;
  const stapel = [{}];
  let i = 0;
  while (i < t.length) {
    const rest = t.slice(i);
    let m;
    if (rest[0] === '(' || rest[0] === '[') { stapel.push({}); i++; continue; }
    if ((m = /^[)\]](\d*)/.exec(rest))) {
      if (stapel.length < 2) return null;
      const oben = stapel.pop(), unten = stapel.at(-1), f = Number(m[1] || 1);
      if (!f) return null;
      for (const [s, n] of Object.entries(oben)) unten[s] = (unten[s] || 0) + n * f;
      i += m[0].length; continue;
    }
    m = /^([A-Z][a-z]?)(\d*)/.exec(rest);
    if (m && m[1].length === 2 && !element(m[1])) m = /^([A-Z])(\d*)/.exec(rest);
    if (!m || !element(m[1]) || m[2] === '0') return null;
    stapel.at(-1)[m[1]] = (stapel.at(-1)[m[1]] || 0) + Number(m[2] || 1);
    i += m[0].length;
  }
  return stapel.length === 1 ? stapel[0] : null;
}

const gleicheAtome = (a, b) => { const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((s) => a[s] === b[s]); };

/** Ist die Eingabe dieselbe Formel? „gleich“ | „reihenfolge“ (Atome stimmen, anders geschrieben) | „ladung“ | „falsch“ | „unlesbar“ */
export function vergleiche(eingabe, soll) {
  const e = leseFormel(eingabe), s = leseFormel(soll);
  if (!e) return 'unlesbar';
  if (!gleicheAtome(e.atome, s.atome)) return 'falsch';
  if (e.ladung !== s.ladung) return 'ladung';
  const norm = (x) => glaetten(x).replace(/[\s^]/g, '').replace(/1([+-])$/, '$1').replace(/\((s|l|g|aq)\)$/, '');
  return norm(eingabe) === norm(soll) ? 'gleich' : 'reihenfolge';
}

/** Masse in u (für Moleküle und Formeleinheiten) */
export const formelMasse = (f) => { const a = leseFormel(f); return a && Object.entries(a.atome).reduce((x, [s, n]) => x + n * element(s).masse, 0); };

const maske = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
/** Formel als HTML mit tief- und hochgestellten Zahlen (für Beschriftungen, Knöpfe und SVG-freie Stellen ohne KaTeX) */
export function formelHtml(f) {
  const t = glaetten(f);
  const l = /\^(\d*[+-])$/.exec(t);
  const kern = l ? t.slice(0, l.index) : t;
  return maske(kern).replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>') + (l ? `<sup>${l[1].replace('-', '−')}</sup>` : '');
}
/** Formel als reiner Text mit Unicode-Ziffern (für SVG-Text und Vorlesehilfen) */
export function formelText(f) {
  const t = glaetten(f);
  const l = /\^(\d*)([+-])$/.exec(t);
  const kern = (l ? t.slice(0, l.index) : t).replace(/([A-Za-z)\]])(\d+)/g, (_, a, z) => a + [...z].map((c) => TIEF[c]).join(''));
  return kern + (l ? [...l[1]].map((c) => HOCH[c]).join('') + (l[2] === '+' ? '⁺' : '⁻') : '');
}

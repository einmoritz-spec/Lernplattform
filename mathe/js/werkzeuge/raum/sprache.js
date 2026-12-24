// Eingabesprache des 3D-Werkzeugs
//   A = (1|2|3)          Punkt           u = (1, 0, 2)   Vektor
//   AB                   Vektor von A nach B (auch: v = AB)
//   g: X = A + t·AB      Gerade          g: AB          Gerade durch A und B
//   E: 2x + y − z = 4    Ebene (Koordinatenform)
//   E: A + r·AB + s·AC   Ebene (Parameterform)          E: ABC   Ebene durch drei Punkte
//   ABC                  Dreieck         [AB]           Strecke
//   M = (A+B)/2          Punkt berechnen                w = 2u − v     Vektor berechnen
//   u·v   u×v   |AB|     Skalarprodukt, Vektorprodukt, Länge

import { leseZahl } from '../../core/vergleich.js';
import { einlesen, auswerten } from '../../core/ausdruck.js';
import { sub, add, mal, kreuz, betrag, skalar, ebeneAusParam, kuerzeVektor, istNull } from '../../core/raum.js';

const zahl = (t) => {
  const r = leseZahl(t.trim().replace(/−/g, '-'));
  if (r.fehler) throw new Error(`„${t.trim()}“ ist keine Zahl`);
  return r.wert;
};

function literal(t) {
  t = t.trim();
  const m = /^[([]\s*(.*?)\s*[)\]]$/.exec(t);
  // nur eine Klammer um Koordinaten, nicht „(A+B)/2“ oder „(1|0|0) + (0|1|0)“
  if (!m || !/[|;,]/.test(m[1])) return null;
  let tiefe = 0;
  for (const c of m[1]) { if ('(['.includes(c)) tiefe++; if (')]'.includes(c) && --tiefe < 0) return null; }
  let teile, art;
  if (m[1].includes('|')) { teile = m[1].split('|'); art = 'punkt'; }
  else if (m[1].includes(';')) { teile = m[1].split(';'); art = 'vektor'; }
  else { teile = m[1].split(','); art = 'vektor'; }
  if (teile.length !== 3) throw new Error('Drei Koordinaten angeben, z. B. (1|2|3)');
  return { art, w: teile.map(zahl) };
}

// Objekt aus Namen, Literal oder Rechnung: A, AB, 2u − v, (A+B)/2, u·v, u×v, |AB|
function objekt(t, env) {
  t = t.trim().replace(/^\\?vec\{?([A-Za-z]+)\}?$/, '$1');
  const lit = literal(t);
  if (lit) return lit;
  if (env.has(t)) return env.get(t);
  const r = rechne(t, env);
  if (r.zahl !== undefined) return { art: 'zahl', wert: r.zahl };
  // Gewicht 1: ein Punkt (A + u, Mittelpunkt), sonst ein Vektor
  if (Math.abs(r.g - 1) < 1e-9) return { art: 'punkt', w: r.w };
  return { art: 'vektor', w: r.w, von: r.von };
}

function rechne(t, env) {
  const unbekannt = () => new Error(`„${t}“ ist unbekannt`);
  const tok = [];
  const re = /\s*(\d+(?:[.,]\d+)?|[A-ZÄÖÜ][0-9']*(?:_[0-9]+)?|[a-zäöü][0-9']*(?:_[0-9]+)?|[()+*·⋅×/|;,−-])/y;
  let m;
  while (re.lastIndex < t.length && (m = re.exec(t))) tok.push(m[1]);
  if (tok.join('').length !== t.replace(/\s/g, '').length || !tok.length) throw unbekannt();
  let p = 0;
  const istName = (x) => /^[A-Za-zÄÖÜäöü]/.test(x || '');
  const vektor = (w, g = 0, von) => ({ w, g, von });
  const skaliere = (a, k) => (a.zahl !== undefined ? { zahl: a.zahl * k } : vektor(mal(a.w, k), a.g * k));
  function summe() {
    let a = produkt();
    while (['+', '-', '−'].includes(tok[p])) {
      const vz = tok[p++] === '+' ? 1 : -1, b = skaliere(produkt(), vz);
      if ((a.zahl === undefined) !== (b.zahl === undefined)) throw new Error('Zahlen und Vektoren kann man nicht addieren');
      a = a.zahl !== undefined ? { zahl: a.zahl + b.zahl } : vektor(add(a.w, b.w), a.g + b.g);
    }
    return a;
  }
  function produkt() {
    let a = faktor();
    for (;;) {
      const o = tok[p];
      let b;
      if (['*', '·', '⋅'].includes(o)) { p++; b = faktor(); }
      else if (o === '/') {
        p++; b = faktor();
        if (b.zahl === undefined || !b.zahl) throw new Error('Teilen geht nur durch eine Zahl ungleich 0');
        a = skaliere(a, 1 / b.zahl); continue;
      } else if (o === '×') {
        p++; b = faktor();
        if (a.zahl !== undefined || b.zahl !== undefined) throw new Error('Das Vektorprodukt braucht zwei Vektoren');
        a = vektor(kreuz(a.w, b.w)); continue;
      } else if (a.zahl !== undefined && (istName(o) || o === '(')) b = faktor();
      else return a;
      if (a.zahl !== undefined) a = skaliere(b, a.zahl);
      else if (b.zahl !== undefined) a = skaliere(a, b.zahl);
      else a = { zahl: skalar(a.w, b.w) };
    }
  }
  function faktor() {
    const x = tok[p++];
    if (x === '-' || x === '−') return skaliere(faktor(), -1);
    if (x === '|') {
      const a = summe();
      if (tok[p++] !== '|') throw unbekannt();
      return { zahl: a.zahl !== undefined ? Math.abs(a.zahl) : betrag(a.w) };
    }
    if (x === '(') {
      // Koordinaten in Klammern: (1|2|3)
      let tiefe = 1, i = p, trenner = false;
      for (; i < tok.length && tiefe; i++) {
        if (tok[i] === '(') tiefe++;
        else if (tok[i] === ')') tiefe--;
        else if (tiefe === 1 && (tok[i] === '|' || tok[i] === ';')) trenner = true;
      }
      if (trenner && !tiefe) {
        const lit = literal(`(${tok.slice(p, i - 1).join('')})`);
        p = i;
        return vektor(lit.w, lit.art === 'punkt' ? 1 : 0);
      }
      const a = summe();
      if (tok[p++] !== ')') throw new Error('Schließende Klammer fehlt.');
      return a;
    }
    if (/^\d/.test(x || '')) return { zahl: +x.replace(',', '.') };
    if (istName(x)) {
      const o = env.get(x);
      if (o?.art === 'punkt') {
        // AB: zwei Punktnamen hintereinander
        const n = env.get(tok[p]);
        if (/^[A-ZÄÖÜ]/.test(x) && /^[A-ZÄÖÜ]/.test(tok[p] || '') && n?.art === 'punkt') { p++; return vektor(sub(n.w, o.w), 0, o.w); }
        return vektor(o.w, 1);
      }
      if (o?.art === 'vektor') return vektor(o.w, 0, o.von);
      if (o?.art === 'zahl') return { zahl: o.wert };
      throw new Error(`„${x}“ ist unbekannt`);
    }
    throw unbekannt();
  }
  const r = summe();
  if (p < tok.length) throw unbekannt();
  return r;
}

// Summe auf oberster Ebene zerlegen: ['+', 'A'], ['-', 't*(1,2,3)'] …
function summanden(t) {
  const r = []; let tiefe = 0, akt = '', vz = '+';
  for (const ch of t) {
    if ('([{'.includes(ch)) tiefe++;
    if (')]}'.includes(ch)) tiefe--;
    if (tiefe === 0 && (ch === '+' || ch === '-' || ch === '−') && akt.trim()) { r.push([vz, akt.trim()]); vz = ch === '+' ? '+' : '-'; akt = ''; continue; }
    if (tiefe === 0 && (ch === '-' || ch === '−') && !akt.trim()) { vz = vz === '-' ? '+' : '-'; continue; }
    akt += ch;
  }
  if (akt.trim()) r.push([vz, akt.trim()]);
  return r;
}

// p + t·v (+ s·w)
function parameterform(rechts, env) {
  rechts = rechts.replace(/^\s*(?:\\vec\{?x\}?|X|x)\s*=\s*/, '');
  const st = summanden(rechts);
  let stuetz = null; const richt = [];
  for (const [vz, s] of st) {
    const m = /^([a-zλμ])\s*(?:[*·⋅]\s*|\s+|(?=[([]))(.+)$/.exec(s);
    // Ein Buchstabe, der kein bekannter Vektor ist, ist ein Parameter
    if (m && !env.has(m[1])) {
      const o = objekt(m[2], env);
      if (!o.w) throw new Error(`Nach dem ${m[1]} muss ein Vektor stehen`);
      richt.push(mal(o.w, vz === '-' ? -1 : 1));
    } else {
      const o = objekt(s, env);
      if (!o.w) throw new Error(`„${s}“ ist kein Punkt und kein Vektor`);
      stuetz = add(stuetz || [0, 0, 0], mal(o.w, vz === '-' ? -1 : 1));
    }
  }
  if (!stuetz) stuetz = [0, 0, 0];
  return { p: stuetz, richt };
}

// Koordinatenform: linke Seite linear in x, y, z
function koordinatenform(t) {
  const [l, r] = t.split('=');
  if (r === undefined) throw new Error('Gleichung mit „=“ angeben');
  const L = einlesen(l.replace(/−/g, '-')), Rr = einlesen(r.replace(/−/g, '-'));
  const f = (x, y, z) => auswerten(L, { x, y, z }) - auswerten(Rr, { x, y, z });
  const c0 = f(0, 0, 0);
  const n = [f(1, 0, 0) - c0, f(0, 1, 0) - c0, f(0, 0, 1) - c0];
  for (let i = 0; i < 4; i++) {
    const p = [Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3];
    if (Math.abs(f(...p) - (skalar(n, p) + c0)) > 1e-7) throw new Error('Die Gleichung ist nicht linear');
  }
  if (istNull(n)) throw new Error('Mindestens x, y oder z muss vorkommen');
  return { n, d: -c0 };
}

// x₁, x₂, x₃ aus dem Schulbuch als x, y, z lesen
const achsen = (t) => t.replace(/x_?\{?([123₁₂₃])\}?(?![0-9])/g, (m, i) => 'xyz'['123'.indexOf(i) >= 0 ? '123'.indexOf(i) : '₁₂₃'.indexOf(i)]);

const NAME = /^\s*([A-Za-zÄÖÜäöü][A-Za-z0-9_']*)\s*(=|:)\s*(.+)$/;
const PUNKT_KURZ = /^\s*([A-Z][0-9']*)\s*(\(.*\|.*\))\s*$/;

export function auswerte(zeilen) {
  const env = new Map();
  const ergebnis = [];
  for (const zeile of zeilen) {
    const text = (zeile.text || '').trim();
    if (!text) { ergebnis.push(null); continue; }
    try {
      ergebnis.push(eine(text, env));
      const e = ergebnis[ergebnis.length - 1];
      if (e?.name) env.set(e.name, e);
    } catch (err) {
      ergebnis.push({ fehler: err.message });
    }
  }
  return ergebnis;
}

function eine(text, env) {
  let m = PUNKT_KURZ.exec(text);
  if (m) return { name: m[1], ...literalPunkt(m[2]) };
  const strecke = /^\s*\[\s*([A-Z][0-9']*)\s*([A-Z][0-9']*)\s*\]\s*$/.exec(text);
  if (strecke) {
    const A = env.get(strecke[1]), B = env.get(strecke[2]);
    if (A?.art !== 'punkt' || B?.art !== 'punkt') throw new Error('Strecke: zwei bekannte Punkte, z. B. [AB]');
    return { art: 'strecke', a: A.w, b: B.w, anzeige: `[${strecke[1]}${strecke[2]}]`, laenge: betrag(sub(B.w, A.w)) };
  }
  const drei = /^\s*([A-Z][0-9']*)([A-Z][0-9']*)([A-Z][0-9']*)\s*$/.exec(text);
  if (drei && [1, 2, 3].every((i) => env.get(drei[i])?.art === 'punkt')) {
    const e = [1, 2, 3].map((i) => env.get(drei[i]).w);
    return { art: 'dreieck', ecken: e, anzeige: drei.slice(1).join('') };
  }
  m = NAME.exec(text);
  if (!m || /^[xyz]$/.test(m[1])) {
    if (/=/.test(text)) throw new Error('Gib einen Namen an, z. B. E: x + y = 2');
    // ohne Namen: Vektor wie AB, Länge wie |AB|, Produkt wie u·v
    const o = objekt(text, env);
    if (o.art === 'zahl') return { art: 'zahl', wert: o.wert, anzeige: text };
    if (o.art !== 'vektor') throw new Error('Gib einen Namen an, z. B. A = (1|2|3)');
    return { art: 'vektor', w: o.w, von: o.von, anzeige: text };
  }
  const [, name, trenner] = m;
  const rechts = achsen(m[3]);
  // Zuweisung: Punkt oder Vektor
  if (trenner === '=') {
    try {
      const o = objekt(rechts, env);
      if (o.art === 'punkt') return { name, art: 'punkt', w: o.w };
      if (o.art === 'zahl') return { name, art: 'zahl', wert: o.wert };
      return { name, art: 'vektor', w: o.w, von: o.von };
    } catch (e) {
      // „g = A + t·u“: dann als Gerade oder Ebene lesen
      if (!/(^|[+−-])\s*[a-zλμ]\s*[*·⋅(]/.test(rechts)) throw e;
    }
  }
  // Ebene/Gerade
  {
    // „X = A + t·u“ ist die Parameterform, „x = 3“ eine Koordinatengleichung
    const kopf = /^\s*(?:\\vec\{?x\}?|X|x)\s*=(.*)$/.exec(rechts);
    const parameter = kopf && /[A-ZÄÖÜ(\[]|[a-wλμ]/.test(kopf[1]);
    if (rechts.includes('=') && !parameter && /[xyz]/.test(rechts)) {
      const e = koordinatenform(rechts);
      return { name, art: 'ebene', ...e, form: 'koordinaten' };
    }
    const zwei = /^\s*([A-Z][0-9']*)([A-Z][0-9']*)\s*$/.exec(rechts);
    if (zwei && env.get(zwei[1])?.art === 'punkt' && env.get(zwei[2])?.art === 'punkt') {
      const A = env.get(zwei[1]).w, B = env.get(zwei[2]).w;
      if (istNull(sub(B, A))) throw new Error('Die Punkte sind gleich');
      return { name, art: 'gerade', p: A, v: sub(B, A) };
    }
    const dreiP = /^\s*([A-Z][0-9']*)([A-Z][0-9']*)([A-Z][0-9']*)\s*$/.exec(rechts);
    if (dreiP && [1, 2, 3].every((i) => env.get(dreiP[i])?.art === 'punkt')) {
      const [A, B, C] = [1, 2, 3].map((i) => env.get(dreiP[i]).w);
      const e = ebeneAusParam(A, sub(B, A), sub(C, A));
      if (istNull(e.n)) throw new Error('Die drei Punkte liegen auf einer Geraden');
      return { name, art: 'ebene', ...e, form: 'param' };
    }
    const { p, richt } = parameterform(rechts, env);
    if (richt.length === 1) {
      if (istNull(richt[0])) throw new Error('Der Richtungsvektor darf nicht 0 sein');
      return { name, art: 'gerade', p, v: richt[0] };
    }
    if (richt.length === 2) {
      const e = ebeneAusParam(p, richt[0], richt[1]);
      if (istNull(e.n)) throw new Error('Die Spannvektoren sind parallel');
      return { name, art: 'ebene', ...e, form: 'param' };
    }
    throw new Error('Gerade: A + t·u, Ebene: A + r·u + s·v oder 2x + y − z = 4');
  }
}

function literalPunkt(t) {
  const l = literal(t);
  return { art: 'punkt', w: l.w };
}

export { kuerzeVektor };

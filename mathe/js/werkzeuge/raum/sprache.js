// Eingabesprache des 3D-Werkzeugs
//   A = (1|2|3)          Punkt           u = (1, 0, 2)   Vektor
//   AB                   Vektor von A nach B (auch: v = AB)
//   g: X = A + t·AB      Gerade          g: AB          Gerade durch A und B
//   E: 2x + y − z = 4    Ebene (Koordinatenform)
//   E: A + r·AB + s·AC   Ebene (Parameterform)          E: ABC   Ebene durch drei Punkte
//   ABC                  Dreieck         [AB]           Strecke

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
  if (!m) return null;
  let teile, art;
  if (m[1].includes('|')) { teile = m[1].split('|'); art = 'punkt'; }
  else if (m[1].includes(';')) { teile = m[1].split(';'); art = 'vektor'; }
  else { teile = m[1].split(','); art = 'vektor'; }
  if (teile.length !== 3) throw new Error('Drei Koordinaten angeben, z. B. (1|2|3)');
  return { art, w: teile.map(zahl) };
}

// Objekt aus Namen oder Literal
function objekt(t, env) {
  t = t.trim().replace(/^\\?vec\{?([A-Za-z]+)\}?$/, '$1');
  const lit = literal(t);
  if (lit) return lit;
  if (env.has(t)) return env.get(t);
  if (/^[A-Z][0-9']*[A-Z][0-9']*$/.test(t)) {
    const [a, b] = t.match(/[A-Z][0-9']*/g);
    const A = env.get(a), B = env.get(b);
    if (A?.art === 'punkt' && B?.art === 'punkt') return { art: 'vektor', w: sub(B.w, A.w), von: A.w };
  }
  throw new Error(`„${t}“ ist unbekannt`);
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
    if (m && !/^[a-z]$/.test(s)) {
      const o = objekt(m[2], env);
      richt.push(mal(o.w, vz === '-' ? -1 : 1));
    } else {
      const o = objekt(s, env);
      if (stuetz) throw new Error('Nur ein Stützvektor ohne Parameter');
      stuetz = mal(o.w, vz === '-' ? -1 : 1);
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
  if (!m) {
    // ohne Namen: Vektor wie AB
    const o = objekt(text, env);
    if (o.art !== 'vektor') throw new Error('Gib einen Namen an, z. B. A = (1|2|3)');
    return { art: 'vektor', w: o.w, von: o.von, anzeige: text.trim() };
  }
  const [, name, trenner, rechts] = m;
  // Zuweisung: Punkt oder Vektor
  if (trenner === '=') {
    try {
      const o = objekt(rechts, env);
      if (o.art === 'punkt') return { name, art: 'punkt', w: o.w };
      return { name, art: 'vektor', w: o.w, von: o.von };
    } catch (e) {
      if (!/[+]|[a-zλμ]\s*[*·(]/.test(rechts)) throw e;
    }
  }
  // Ebene/Gerade
  {
    if (/[xyz]/.test(rechts.replace(/\\vec\{?x\}?/, '')) && rechts.includes('=') && !/[([]/.test(rechts.split('=')[0]) && !/^\s*[Xx]\s*=/.test(rechts)) {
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

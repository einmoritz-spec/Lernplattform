// Terme einlesen (deutsche Schreibweise) → Termbaum; auswerten; als LaTeX schreiben.
// Knoten: {t:'zahl', b:Bruch} | {t:'konst', name} | {t:'var', name} | {t:'op', op, a, b}
//         | {t:'neg', a} | {t:'fn', name, a}

import { Bruch } from './bruch.js';

const FUNKTIONEN = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  ln: Math.log, lg: Math.log10, log: Math.log10, exp: Math.exp,
  sqrt: Math.sqrt, wurzel: Math.sqrt, abs: Math.abs, betrag: Math.abs,
};
const KONSTANTEN = { pi: Math.PI, e: Math.E };
const VARIABLEN = ['x', 'z', 't', 'u', 'a', 'b', 'c', 'k', 'm', 'n', 'p', 'q', 'r', 's', 'y', 'd', 'v', 'w'];
const NAMEN = [...Object.keys(FUNKTIONEN), ...Object.keys(KONSTANTEN), ...VARIABLEN].sort((p, q) => q.length - p.length);

const HOCH = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
const BRUCHZEICHEN = { '½': '(1/2)', '⅓': '(1/3)', '⅔': '(2/3)', '¼': '(1/4)', '¾': '(3/4)', '⅕': '(1/5)', '⅛': '(1/8)' };

// Schreibweisen von Zahlen: „12 000“, „1.234.567“, „1.234,5“, „12’000“ und gemischte Zahlen „1 1/2“, „1½“
export function zahlenGlaetten(roh) {
  return String(roh)
    .replace(/[\u00a0\u2009\u202f]/g, ' ')
    .replace(/(^|[^\d.,])(\d{1,3}(?:[ '’]\d{3})+)(?![\d'’])/g, (_, v, z) => v + z.replace(/[ '’]/g, ''))
    .replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{3}){2,})(?![\d.])/g, (_, v, z) => v + z.replace(/\./g, ''))
    .replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{3})+)(?=,\d)/g, (_, v, z) => v + z.replace(/\./g, ''))
    .replace(/(^|[^\d.,/^])(\d+)\s*([½⅓⅔¼¾⅕⅛])/g, (_, v, g, b) => `${v}(${g}+${BRUCHZEICHEN[b]})`)
    .replace(/(^|[^\d.,/^\s]|[^\d.,/^)\s]\s+)(\d+) +(\d+) *\/ *(\d+)(?![\d.,])/g, (_, v, g, z, n) => `${v}(${g}+${z}/${n})`);
}

export function normalisieren(roh) {
  return zahlenGlaetten(roh)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => '^(' + [...m].map((c) => HOCH[c]).join('') + ')')
    .replace(/[½⅓⅔¼¾⅕⅛]/g, (c) => BRUCHZEICHEN[c])
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi')
    .replace(/,/g, '.')
    .replace(/[·×⋅*]/g, '*')
    .replace(/[:÷]/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function zerlegeName(id) {
  const teile = [];
  let rest = id.toLowerCase();
  while (rest.length) {
    const n = NAMEN.find((k) => rest.startsWith(k));
    if (!n) throw new Error(`Unbekannt: „${id}“`);
    teile.push(n);
    rest = rest.slice(n.length);
  }
  return teile;
}

function zerlegen(roh) {
  const s = normalisieren(roh);
  if (!s) throw new Error('Bitte etwas eingeben.');
  const tok = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === ' ') { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let z = '';
      while (i < s.length && /[0-9.]/.test(s[i])) z += s[i++];
      if ((z.match(/\./g) || []).length > 1 || z === '.') throw new Error(`Ungültige Zahl „${z.replace('.', ',')}“`);
      tok.push({ t: 'zahl', z });
      continue;
    }
    if (/[a-zA-ZäöüÄÖÜ]/.test(c)) {
      let id = '';
      while (i < s.length && /[a-zA-ZäöüÄÖÜ]/.test(s[i])) id += s[i++];
      for (const n of zerlegeName(id)) {
        if (n in FUNKTIONEN) tok.push({ t: 'fn', n });
        else if (n in KONSTANTEN) tok.push({ t: 'konst', n });
        else tok.push({ t: 'var', n });
      }
      continue;
    }
    if ('+-*/^()|'.includes(c)) { tok.push({ t: 'op', o: c }); i++; continue; }
    if (c === '[') { tok.push({ t: 'op', o: '(' }); i++; continue; }
    if (c === ']') { tok.push({ t: 'op', o: ')' }); i++; continue; }
    throw new Error(`Ungültiges Zeichen „${c}“`);
  }
  // Betragsstriche |…| → abs(…)
  const out = [];
  let offen = 0;
  for (let k = 0; k < tok.length; k++) {
    const t = tok[k];
    if (t.o === '|') {
      const prev = out[out.length - 1];
      const startet = !prev || (prev.t === 'op' && prev.o !== ')') || prev.t === 'fn';
      if (startet || offen === 0) { out.push({ t: 'fn', n: 'abs' }, { t: 'op', o: '(' }); offen++; }
      else { out.push({ t: 'op', o: ')' }); offen--; }
    } else out.push(t);
  }
  // unsichtbares Mal: 2x, 3(x+1), (x+1)(x-1), x sin(x)
  const fertig = [];
  out.forEach((t, k) => {
    fertig.push(t);
    const n = out[k + 1];
    if (!n) return;
    if (t.t === 'zahl' && n.t === 'zahl') throw new Error('Zwischen zwei Zahlen fehlt ein Rechenzeichen.');
    const endet = t.t === 'zahl' || t.t === 'var' || t.t === 'konst' || t.o === ')';
    const beginnt = n.t === 'zahl' || n.t === 'var' || n.t === 'konst' || n.t === 'fn' || n.o === '(';
    if (endet && beginnt) fertig.push({ t: 'op', o: '*', still: true });
  });
  return fertig;
}

export function einlesen(roh) {
  const tok = zerlegen(roh);
  let p = 0;
  const ist = (o) => tok[p] && tok[p].t === 'op' && tok[p].o === o;

  function summe() {
    let a = produkt();
    while (ist('+') || ist('-')) {
      const o = tok[p++].o;
      a = { t: 'op', op: o, a, b: produkt() };
    }
    return a;
  }
  function produkt() {
    let a = vorzeichen();
    while (ist('*') || ist('/')) {
      const o = tok[p++].o;
      const b = vorzeichen();
      // Zahlbruch zusammenfassen: 3/8 x² → Koeffizient 3/8
      if (o === '/' && a.t === 'zahl' && b.t === 'zahl' && !b.b.null) a = { t: 'zahl', b: a.b.div(b.b) };
      else a = { t: 'op', op: o, a, b };
    }
    return a;
  }
  function vorzeichen() {
    if (ist('-')) { p++; return { t: 'neg', a: vorzeichen() }; }
    if (ist('+')) { p++; return vorzeichen(); }
    return potenz();
  }
  function potenz() {
    const basis = einfach();
    if (ist('^')) { p++; return { t: 'op', op: '^', a: basis, b: vorzeichen() }; }
    return basis;
  }
  function einfach() {
    const t = tok[p];
    if (!t) throw new Error('Der Term ist unvollständig.');
    if (t.t === 'zahl') { p++; return { t: 'zahl', b: Bruch.ausDezimal(parseFloat(t.z)) }; }
    if (t.t === 'var') { p++; return { t: 'var', name: t.n }; }
    if (t.t === 'konst') { p++; return { t: 'konst', name: t.n }; }
    if (t.t === 'fn') {
      p++;
      const name = { wurzel: 'sqrt', betrag: 'abs', log: 'lg' }[t.n] || t.n;
      if (!ist('(')) {
        // sin x, sqrt 2 – ein einzelner Faktor als Argument
        return { t: 'fn', name, a: potenz() };
      }
      p++;
      const a = summe();
      if (!ist(')')) throw new Error(`„)“ fehlt bei ${t.n}(…)`);
      p++;
      return { t: 'fn', name, a };
    }
    if (ist('(')) {
      p++;
      const a = summe();
      if (!ist(')')) throw new Error('Schließende Klammer fehlt.');
      p++;
      return { t: 'klammer', a };
    }
    throw new Error(`Unerwartet: „${t.o ?? ''}“`);
  }

  const baum = summe();
  if (p < tok.length) throw new Error(`Unerwartet: „${tok[p].o ?? tok[p].n ?? tok[p].z}“`);
  return entklammern(baum);
}

// Klammer-Knoten nur fürs Einlesen; danach weg (LaTeX setzt Klammern selbst)
function entklammern(k) {
  if (k.t === 'klammer') return entklammern(k.a);
  if (k.t === 'op') return { ...k, a: entklammern(k.a), b: entklammern(k.b) };
  if (k.t === 'neg' || k.t === 'fn') return { ...k, a: entklammern(k.a) };
  return k;
}

// ---------- Auswerten ----------
export function auswerten(k, werte = {}) {
  switch (k.t) {
    case 'zahl': return k.b.wert;
    case 'konst': return KONSTANTEN[k.name];
    case 'var': {
      if (!(k.name in werte)) throw new Error(`Variable ${k.name} hat keinen Wert`);
      return werte[k.name];
    }
    case 'neg': return -auswerten(k.a, werte);
    case 'fn': {
      const f = FUNKTIONEN[k.name];
      return f(auswerten(k.a, werte));
    }
    case 'op': {
      const a = auswerten(k.a, werte), b = auswerten(k.b, werte);
      switch (k.op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        case '^': return Math.pow(a, b);
      }
    }
  }
  throw new Error('Unbekannter Knoten');
}

export function variablen(k, menge = new Set()) {
  if (k.t === 'var') menge.add(k.name);
  if (k.a) variablen(k.a, menge);
  if (k.b && k.b.t) variablen(k.b, menge);
  return menge;
}

// Schnelle Funktion x ↦ f(x) für Graphen
export function alsFunktion(k, v = 'x') {
  return (x) => { try { return auswerten(k, { [v]: x }); } catch { return NaN; } };
}

// ---------- LaTeX in Schulschreibweise ----------
const RANG = { '+': 1, '-': 1, '*': 2, '/': 2, neg: 2, '^': 4 };
const rang = (k) => (k.t === 'op' ? RANG[k.op] : k.t === 'neg' ? RANG.neg : k.t === 'zahl' && (k.b.vz < 0 || !k.b.ganz) ? 2 : 9);

function texFaktor(k, min) {
  const s = tex(k);
  return rang(k) < min ? `\\left(${s}\\right)` : s;
}

const FN_TEX = { sin: '\\sin', cos: '\\cos', tan: '\\tan', ln: '\\ln', lg: '\\lg', exp: '\\exp' };

export function tex(k) {
  switch (k.t) {
    case 'zahl': return k.b.tex();
    case 'konst': return k.name === 'pi' ? '\\pi' : '\\mathrm{e}';
    case 'var': return k.name;
    case 'neg': return `-${texFaktor(k.a, 2)}`;
    case 'fn': {
      if (k.name === 'sqrt') return `\\sqrt{${tex(k.a)}}`;
      if (k.name === 'abs') return `\\left|${tex(k.a)}\\right|`;
      return `${FN_TEX[k.name]}\\left(${tex(k.a)}\\right)`;
    }
    case 'op': {
      const { op, a, b } = k;
      if (op === '+') {
        if (b.t === 'neg') return `${tex(a)} - ${texFaktor(b.a, 2)}`;
        if (b.t === 'zahl' && b.b.vz < 0) return `${tex(a)} - ${b.b.abs().tex()}`;
        return `${tex(a)} + ${tex(b)}`;
      }
      if (op === '-') return `${tex(a)} - ${texFaktor(b, 2)}`;
      if (op === '/') return `\\frac{${tex(a)}}{${tex(b)}}`;
      if (op === '^') {
        const basis = a.t === 'fn' || a.t === 'neg' || a.t === 'op' || (a.t === 'zahl' && (a.b.vz < 0 || !a.b.ganz)) ? `\\left(${tex(a)}\\right)` : tex(a);
        return `${basis}^{${tex(b)}}`;
      }
      if (op === '*') {
        const links = texFaktor(a, 2), rechts = texFaktor(b, 3);
        // Malpunkt nur, wenn rechts eine Zahl beginnt: 3x, x(x-2), (x+1)(x-1), 2·3
        const beginntMitZahl = (k) => k.t === 'zahl' || (k.t === 'op' && (k.op === '*' || k.op === '^' || k.op === '/') && rang(k) >= 3 && beginntMitZahl(k.a));
        const geklammert = rang(b) < 3;
        return !geklammert && beginntMitZahl(b) ? `${links} \\cdot ${rechts}` : `${links}${rechts}`;
      }
    }
  }
  return '?';
}

export const texVon = (roh) => tex(einlesen(roh));

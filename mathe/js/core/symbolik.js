// Symbolischer Kern des Lösers: Einlesen, Termbaum (so wie eingegeben), Polynome in mehreren Variablen, LaTeX.
//
// Knoten:
//   { t:'z', b:Bruch }            Zahl
//   { t:'v', n:'x' }              Variable
//   { t:'mono', c:Bruch, e:{x:2} } normiertes Monom (Koeffizient ≥ 0, Vorzeichen steht in der Summe)
//   { t:'add', a:[{ s:±1, k }] }  Summe mit Vorzeichen je Summand
//   { t:'mul', a:[k…], punkt }    Produkt
//   { t:'div', z, n }             Bruch
//   { t:'pow', a, b }             Potenz
//   { t:'neg', a }                Minus vor einem Faktor
//   { t:'kl', a }                 Klammer
//   { t:'gl', l, r, rel }         Gleichung

import { Bruch, kgV } from './bruch.js';

export class EingabeFehler extends Error {}
const F = (m) => new EingabeFehler(m);

// ---------- Einlesen ----------
export function normalisieren(s) {
  return String(s)
    // n-te Wurzel und Logarithmus mit Basis: root(3, x), wurzel(3; x), cbrt(x), ∛x, log(2, x) → sqrt_3(x), log_2(x)
    .replace(/(?:root|wurzel|sqrt|√)\s*\(\s*(\d+)\s*[,;]\s*/gi, 'sqrt_$1(').replace(/cbrt\s*\(/g, 'sqrt_3(').replace(/∛/g, 'sqrt_3').replace(/∜/g, 'sqrt_4')
    .replace(/log\s*\(\s*(\d+(?:[.,]\d+)?|e)\s*[,;]\s*/g, (m, b) => `log_${b.replace(',', '.')}(`)
    .replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/[:÷]/g, '/')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')')
    .replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, '').replace(/pi/g, 'π').replace(/√/g, 'sqrt').replace(/wurzel/g, 'sqrt').replace(/betrag/g, 'abs').replace(/<=|=</g, '≤').replace(/>=|=>/g, '≥');
}

function zerlegen(s) {
  const tok = [];
  const re = /(\d+\.?\d*|\.\d+)|(sqrt|abs|ln|lg|log|exp|sin|cos|tan)|([a-zA-Zπ])|([-+*/^()=|_;<>≤≥])|(.)/g;
  let m;
  while ((m = re.exec(s))) {
    if (m[1] !== undefined) tok.push({ t: 'zahl', z: m[1] });
    else if (m[2] !== undefined) tok.push({ t: 'fn', n: m[2] });
    else if (m[3] !== undefined) tok.push({ t: 'var', n: m[3] });
    else if (m[4] !== undefined) tok.push({ t: 'op', o: m[4] });
    else throw F(`Unbekanntes Zeichen „${m[5]}“`);
  }
  return tok;
}

export function einlesen(text) {
  const tok = zerlegen(normalisieren(text));
  if (!tok.length) throw F('Bitte etwas eingeben.');
  let p = 0;
  const ist = (o) => tok[p] && tok[p].t === 'op' && tok[p].o === o;

  function gleichung() {
    const l = summe();
    const REL = ['=', '<', '>', '≤', '≥'];
    if (REL.some(ist)) {
      const rel = tok[p++].o;
      if (p >= tok.length) throw F('Rechts vom Zeichen fehlt etwas.');
      const r = summe();
      if (REL.some(ist)) throw F('Bitte nur ein Gleichheits- oder Ungleichheitszeichen.');
      return rel === '=' ? { t: 'gl', l, r } : { t: 'gl', l, r, rel };
    }
    return l;
  }
  function summe() {
    const a = [];
    let s = 1;
    if (ist('-')) { p++; s = -1; } else if (ist('+')) p++;
    a.push({ s, k: produkt() });
    while (ist('+') || ist('-')) { s = tok[p++].o === '-' ? -1 : 1; a.push({ s, k: produkt() }); }
    return a.length === 1 && a[0].s === 1 ? a[0].k : { t: 'add', a };
  }
  let betrag = 0;
  const beginnt = () => { const t = tok[p]; return t && (t.t === 'zahl' || t.t === 'var' || t.t === 'fn' || (t.t === 'op' && (t.o === '(' || (t.o === '|' && !betrag)))); };
  function produkt() {
    let cur = faktor();
    for (;;) {
      if (ist('*')) { p++; cur = mal(cur, faktor(), true); }
      else if (ist('/')) { p++; cur = { t: 'div', z: cur, n: faktor() }; }
      else if (beginnt()) cur = mal(cur, faktor(), false);
      else break;
    }
    return cur;
  }
  const mal = (a, b, punkt) => (a.t === 'mul' && !a.gesperrt ? { ...a, a: [...a.a, b], punkt: a.punkt || punkt } : { t: 'mul', a: [a, b], punkt });
  function faktor() {
    if (ist('-')) { p++; return { t: 'neg', a: faktor() }; }
    if (ist('+')) { p++; return faktor(); }
    const basis = einfach();
    if (ist('^')) {
      p++;
      let ex;
      if (ist('-')) { p++; ex = { t: 'neg', a: einfach() }; } else ex = einfach();
      return { t: 'pow', a: basis, b: ex };
    }
    return basis;
  }
  function einfach() {
    const t = tok[p];
    if (!t) throw F('Der Term ist unvollständig.');
    if (t.t === 'zahl') {
      p++;
      if (t.z.replace('.', '').length > 12) throw F('Die Zahl ist zu lang.');
      return { t: 'z', b: Bruch.ausDezimal(parseFloat(t.z)), roh: t.z };
    }
    if (t.t === 'var') { p++; return { t: 'v', n: t.n }; }
    if (t.t === 'fn') {
      p++;
      let basis = null;
      if (t.n === 'log' && ist('_')) { p++; basis = einfach(); }
      let idx = null;
      if (t.n === 'sqrt' && ist('_')) {
        p++; idx = einfach();
        if (idx.t !== 'z' || !idx.b.ganz || idx.b.z < 2 || idx.b.z > 12) throw F('Der Wurzelexponent muss eine ganze Zahl ab 2 sein, z. B. sqrt_3(x).');
      }
      let a;
      if (ist('(')) { p++; a = summe(); if (!ist(')')) throw F('Eine schließende Klammer fehlt.'); p++; }
      else if (t.n === 'sqrt') a = einfach();
      else throw F(`Nach „${t.n}“ fehlt die Klammer, z. B. ${t.n}(x).`);
      if (idx && idx.b.z !== 2) return { t: 'pow', a: a.t === 'add' ? { t: 'kl', a } : a, b: zahl(new Bruch(1, idx.b.z)), wurzel: idx.b.z };
      if (t.n === 'exp') return { t: 'pow', a: { t: 'v', n: 'e' }, b: a.t === 'add' ? { t: 'kl', a } : a };
      return { t: 'fn', n: t.n, a, basis };
    }
    if (ist('|')) {
      p++; betrag++;
      const a = summe();
      betrag--;
      if (!ist('|')) throw F('Der Betragsstrich wird nicht geschlossen.');
      p++;
      return { t: 'fn', n: 'abs', a };
    }
    if (ist('(')) {
      p++;
      if (ist(')')) throw F('Leere Klammer.');
      const a = summe();
      if (!ist(')')) throw F('Eine schließende Klammer fehlt.');
      p++;
      return { t: 'kl', a };
    }
    if (ist(')')) throw F('Eine öffnende Klammer fehlt.');
    throw F(`„${t.o}“ steht an einer unerwarteten Stelle.`);
  }

  const baum = gleichung();
  if (p < tok.length) throw F(ist(')') ? 'Eine öffnende Klammer fehlt.' : `„${tok[p].o ?? tok[p].n ?? tok[p].z}“ steht an einer unerwarteten Stelle.`);
  return baum;
}

// ---------- Polynome in mehreren Variablen ----------
const schluessel = (e) => Object.keys(e).filter((v) => e[v]).sort().map((v) => `${v}${e[v]}`).join('');

export class MPoly {
  constructor(terme = []) {
    this.m = new Map();
    for (const t of terme) this.plus(t.c, t.e);
  }
  plus(c, e) {
    c = Bruch.von(c);
    const ee = {};
    for (const v of Object.keys(e)) if (e[v]) ee[v] = e[v];
    const k = schluessel(ee);
    const alt = this.m.get(k);
    const neu = alt ? alt.c.add(c) : c;
    if (neu.null) this.m.delete(k); else this.m.set(k, { c: neu, e: ee });
    return this;
  }
  static zahl(b) { return new MPoly([{ c: b, e: {} }]); }
  static variable(n) { return new MPoly([{ c: new Bruch(1), e: { [n]: 1 } }]); }
  get terme() { return [...this.m.values()]; }
  add(o) { const r = new MPoly(this.terme); o.terme.forEach((t) => r.plus(t.c, t.e)); return r; }
  neg() { return new MPoly(this.terme.map((t) => ({ c: t.c.neg(), e: t.e }))); }
  sub(o) { return this.add(o.neg()); }
  skal(b) { return new MPoly(this.terme.map((t) => ({ c: t.c.mul(b), e: t.e }))); }
  mul(o) {
    const r = new MPoly();
    for (const a of this.terme) for (const b of o.terme) r.plus(a.c.mul(b.c), monoMal(a.e, b.e));
    return r;
  }
  hoch(n) { let r = MPoly.zahl(new Bruch(1)); for (let i = 0; i < n; i++) r = r.mul(this); return r; }
  get null() { return this.m.size === 0; }
  get konstant() { return this.terme.every((t) => !Object.keys(t.e).length); }
  get wert() { return this.m.get('')?.c ?? new Bruch(0); }
  variablen() { const s = new Set(); this.terme.forEach((t) => Object.keys(t.e).forEach((v) => s.add(v))); return [...s].sort(); }
  grad(v) { return this.terme.reduce((g, t) => Math.max(g, v ? t.e[v] || 0 : Object.values(t.e).reduce((a, b) => a + b, 0)), this.null ? -Infinity : 0); }
  koef(v, k) { return this.terme.filter((t) => (t.e[v] || 0) === k).reduce((s, t) => s.add(t.c), new Bruch(0)); }
  gleich(o) { return this.sub(o).null; }
  sortiert() { return sortiereMonome(this.terme); }
  auswerten(werte) { return this.terme.reduce((s, t) => s + t.c.wert * Object.keys(t.e).reduce((p, v) => p * werte[v] ** t.e[v], 1), 0); }
}

export const monoMal = (a, b) => { const r = { ...a }; for (const v of Object.keys(b)) r[v] = (r[v] || 0) + b[v]; return r; };
export const gleichartig = (a, b) => schluessel(a) === schluessel(b);

// Schulreihenfolge: Variablen alphabetisch, jeweils höchste Potenz zuerst, Zahl zuletzt
export function vergleicheMonome(a, b) {
  const vs = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
  for (const v of vs) { const d = (b[v] || 0) - (a[v] || 0); if (d) return d; }
  return 0;
}
export const sortiereMonome = (liste) => [...liste].sort((x, y) => vergleicheMonome(x.e, y.e));

// ---------- Baum → Polynom ----------
export function alsPoly(k) {
  switch (k.t) {
    case 'z': return MPoly.zahl(k.b);
    case 'v': return MPoly.variable(k.n);
    case 'mono': return new MPoly([{ c: k.c, e: k.e }]);
    case 'kl': return alsPoly(k.a);
    case 'neg': { const a = alsPoly(k.a); return a && a.neg(); }
    case 'add': {
      let r = new MPoly();
      for (const { s, k: x } of k.a) { const a = alsPoly(x); if (!a) return null; r = s < 0 ? r.sub(a) : r.add(a); }
      return r;
    }
    case 'mul': {
      let r = MPoly.zahl(new Bruch(1));
      for (const x of k.a) { const a = alsPoly(x); if (!a) return null; r = r.mul(a); }
      return r;
    }
    case 'div': {
      const z = alsPoly(k.z), n = alsPoly(k.n);
      if (!z || !n || !n.konstant) return null;
      if (n.null) throw F('Division durch 0.');
      return z.skal(new Bruch(1).div(n.wert));
    }
    case 'pow': {
      const a = alsPoly(k.a), e = alsPoly(k.b);
      if (!a || !e || !e.konstant) return null;
      const w = e.wert;
      if (!w.ganz) return null;
      if (w.z < 0) {
        if (!a.konstant || a.null) return a.null ? (() => { throw F('Division durch 0.'); })() : null;
        return MPoly.zahl(new Bruch(1).div(a.wert.pow(-w.z)));
      }
      if (w.z > 12) throw F('Der Exponent ist zu groß.');
      return a.hoch(w.z);
    }
  }
  return null;
}

export function variablenVon(k, s = new Set()) {
  if (k.t === 'v') s.add(k.n);
  if (k.t === 'mono') Object.keys(k.e).forEach((v) => s.add(v));
  for (const x of kinder(k)) variablenVon(x, s);
  return s;
}

export function kinder(k) {
  switch (k.t) {
    case 'add': return k.a.map((x) => x.k);
    case 'mul': return k.a;
    case 'div': return [k.z, k.n];
    case 'pow': return [k.a, k.b];
    case 'neg': case 'kl': return [k.a];
    case 'fn': return k.basis ? [k.a, k.basis] : [k.a];
    case 'gl': return [k.l, k.r];
  }
  return [];
}

// ---------- Knoten bauen ----------
export const zahl = (b) => ({ t: 'z', b: Bruch.von(b) });
// Monom mit Vorzeichen → Summand { s, k }
export function summand(c, e) {
  c = Bruch.von(c);
  const s = c.vz < 0 ? -1 : 1, a = c.abs();
  const vs = Object.keys(e).filter((v) => e[v]);
  return { s, k: vs.length ? { t: 'mono', c: a, e } : { t: 'z', b: a } };
}
export function polyKnoten(liste) {
  if (!liste.length) return zahl(0);
  const a = liste.map((t) => summand(t.c, t.e));
  return a.length === 1 && a[0].s === 1 ? a[0].k : { t: 'add', a };
}
export const ausPoly = (p) => polyKnoten(p.sortiert());

// ---------- LaTeX ----------
// Dezimalschreibweise, wenn die Eingabe Dezimalzahlen enthält
let DEZ = false;
export const setzeDezimal = (an) => { DEZ = an; };
const bt = (b) => b.tex({ dezimal: DEZ });
function monoTex(c, e) {
  const vs = Object.keys(e).filter((v) => e[v]).sort((a, b) => (a === 'π' ? -1 : b === 'π' ? 1 : a < b ? -1 : 1));
  const teil = vs.map((v) => { const n = v === 'π' ? '\\pi ' : v === 'e' ? '\\mathrm{e}' : v; return e[v] === 1 ? n : `${n.trim()}^{${e[v]}}`; }).join('').trim();
  if (!vs.length) return bt(c);
  if (c.eq(1)) return teil;
  return `${bt(c)}${teil}`;
}

const brauchtKlammer = (k) => k.t === 'add' || (k.t === 'z' && (k.b.vz < 0)) || k.t === 'neg';

export function tex(k) {
  switch (k.t) {
    case 'z': return k.b.vz < 0 ? `-${bt(k.b.abs())}` : bt(k.b);
    case 'v': return k.n === 'π' ? '\\pi ' : k.n === 'e' ? '\\mathrm{e}' : k.n;
    case 'mono': return monoTex(k.c, k.e);
    case 'kl': return `\\left(${tex(k.a)}\\right)`;
    case 'neg': return `-${brauchtKlammer(k.a) ? `\\left(${tex(k.a)}\\right)` : tex(k.a)}`;
    case 'add': return k.a.map(({ s, k: x }, i) => {
      const t = x.t === 'add' ? `\\left(${tex(x)}\\right)` : tex(x);
      return i === 0 ? (s < 0 ? `-${t}` : t) : `${s < 0 ? '-' : '+'} ${t}`;
    }).join(' ');
    case 'mul': {
      let out = '';
      k.a.forEach((x, i) => {
        let t = x.t === 'add' || x.t === 'neg' || (x.t === 'z' && x.b.vz < 0 && i > 0) ? `\\left(${tex(x)}\\right)` : tex(x);
        if (i > 0) {
          const vor = k.a[i - 1];
          const zahlFolgt = x.t === 'z' || (x.t === 'mono' && !x.c.eq(1)) || (x.t === 'div') || (x.t === 'pow' && x.a.t === 'z' && !x.wurzel);
          const sep = zahlFolgt || x.t === 'neg' || (vor.t === 'kl' && x.t === 'z') ? ' \\cdot ' : '';
          out += sep + t;
        } else out += t;
      });
      return out;
    }
    case 'div': return `\\frac{${tex(entklammert(k.z))}}{${tex(entklammert(k.n))}}`;
    case 'pow': {
      if (k.wurzel) return `\\sqrt[${k.wurzel}]{${tex(entklammert(k.a))}}`;
      if (k.a.t === 'fn' && ['sin', 'cos', 'tan'].includes(k.a.n)) return `\\${k.a.n}^{${tex(entklammert(k.b))}}\\left(${tex(entklammert(k.a.a))}\\right)`;
      const b = k.a.t === 'kl' || k.a.t === 'v' || k.a.t === 'fn' || (k.a.t === 'z' && k.a.b.vz >= 0 && k.a.b.ganz) ? tex(k.a) : `\\left(${tex(k.a)}\\right)`;
      return `${b}^{${tex(entklammert(k.b))}}`;
    }
    case 'fn': {
      const inn = tex(entklammert(k.a));
      if (k.n === 'sqrt') return `\\sqrt{${inn}}`;
      if (k.n === 'abs') return `\\left|${inn}\\right|`;
      if (k.n === 'log' && k.basis) return `\\log_{${tex(k.basis)}}\\left(${inn}\\right)`;
      return `\\${k.n === 'log' ? 'lg' : k.n}\\left(${inn}\\right)`;
    }
    case 'gl': return `${tex(k.l)} ${REL_TEX[k.rel || '=']} ${tex(k.r)}`;
  }
  return '?';
}
export const REL_TEX = { '=': '=', '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge' };
const entklammert = (k) => (k.t === 'kl' ? k.a : k);

// Polynom direkt als TeX (Schulreihenfolge)
export const polyTex = (p) => tex(ausPoly(p));

// ---------- Einsetzen ----------
export function einsetzen(k, v, wert) {
  // wert: Knoten; in Klammern, wenn negativ oder Bruch
  const neg = wert.t === 'z' && wert.b.vz < 0, bruch = wert.t === 'z' && !wert.b.ganz;
  const w = neg ? { t: 'kl', a: wert } : wert;
  const wPot = neg || bruch ? { t: 'kl', a: wert } : wert;
  const rek = (x) => {
    switch (x.t) {
      case 'v': return x.n === v ? w : x;
      case 'mono': {
        if (!x.e[v]) return x;
        const rest = { ...x.e }; delete rest[v];
        const f = [];
        if (!x.c.eq(1) || !Object.keys(rest).length) f.push(zahl(x.c));
        f.push(x.e[v] === 1 ? w : { t: 'pow', a: wPot, b: zahl(x.e[v]) });
        if (Object.keys(rest).length) f.push({ t: 'mono', c: new Bruch(1), e: rest });
        return f.length === 1 ? f[0] : { t: 'mul', a: f, punkt: true };
      }
      case 'add': return { ...x, a: x.a.map((y) => ({ s: y.s, k: rek(y.k) })) };
      case 'mul': return { ...x, a: x.a.map(rek), punkt: true };
      case 'div': return { ...x, z: rek(x.z), n: rek(x.n) };
      case 'pow': return { ...x, a: x.a.t === 'v' && x.a.n === v ? wPot : rek(x.a), b: rek(x.b) };
      case 'neg': case 'kl': return { ...x, a: rek(x.a) };
      case 'fn': return { ...x, a: rek(x.a) };
      case 'gl': return { ...x, l: rek(x.l), r: rek(x.r) };
    }
    return x;
  };
  return rek(k);
}

export const kgVNenner = (p) => p.terme.reduce((m, t) => kgV(m, t.c.n), 1);

// ---------- Exakt auswerten (auch mit Brüchen und Variablen im Nenner) ----------
export function wertBruch(k, env) {
  const w = (x) => wertBruch(x, env);
  switch (k.t) {
    case 'z': return k.b;
    case 'v': if (!(k.n in env)) throw F(`${k.n} hat keinen Wert.`); return env[k.n];
    case 'mono': return Object.keys(k.e).reduce((p, v) => p.mul(wertBruch({ t: 'v', n: v }, env).pow(k.e[v])), k.c);
    case 'kl': return w(k.a);
    case 'neg': return w(k.a).neg();
    case 'add': return k.a.reduce((s, { s: vz, k: x }) => (vz < 0 ? s.sub(w(x)) : s.add(w(x))), new Bruch(0));
    case 'mul': return k.a.reduce((p, x) => p.mul(w(x)), new Bruch(1));
    case 'div': { const n = w(k.n); if (n.null) throw F('Division durch 0.'); return w(k.z).div(n); }
    case 'pow': {
      const e = w(k.b);
      if (!e.ganz) throw F('Nur ganzzahlige Exponenten.');
      const b = w(k.a);
      if (e.z < 0) { if (b.null) throw F('Division durch 0.'); return new Bruch(1).div(b.pow(-e.z)); }
      return b.pow(e.z);
    }
  }
  throw F('Unbekannter Ausdruck.');
}

// ---------- Rationale Terme Z/N (ohne Kürzen) ----------
export function alsRational(k) {
  const p = alsPoly(k);
  if (p) return { z: p, n: MPoly.zahl(new Bruch(1)) };
  switch (k.t) {
    case 'kl': return alsRational(k.a);
    case 'neg': { const a = alsRational(k.a); return a && { z: a.z.neg(), n: a.n }; }
    case 'add': {
      let r = { z: new MPoly(), n: MPoly.zahl(new Bruch(1)) };
      for (const { s, k: x } of k.a) {
        const a = alsRational(x); if (!a) return null;
        const z = a.z.mul(r.n), z2 = r.z.mul(a.n);
        r = { z: s < 0 ? z2.sub(z) : z2.add(z), n: r.n.mul(a.n) };
      }
      return r;
    }
    case 'mul': {
      let r = { z: MPoly.zahl(new Bruch(1)), n: MPoly.zahl(new Bruch(1)) };
      for (const x of k.a) { const a = alsRational(x); if (!a) return null; r = { z: r.z.mul(a.z), n: r.n.mul(a.n) }; }
      return r;
    }
    case 'div': {
      const a = alsRational(k.z), b = alsRational(k.n);
      if (!a || !b) return null;
      if (b.z.null) throw F('Division durch 0.');
      return { z: a.z.mul(b.n), n: a.n.mul(b.z) };
    }
    case 'pow': {
      const e = alsPoly(k.b);
      if (!e || !e.konstant || !e.wert.ganz) return null;
      const a = alsRational(k.a); if (!a) return null;
      const n = e.wert.z;
      if (Math.abs(n) > 12) throw F('Der Exponent ist zu groß.');
      return n >= 0 ? { z: a.z.hoch(n), n: a.n.hoch(n) } : { z: a.n.hoch(-n), n: a.z.hoch(-n) };
    }
  }
  return null;
}

// Alle Nenner mit Variablen (Knoten) sammeln
export function nennerMitVariable(k, liste = []) {
  if (k.t === 'div' && variablenVon(k.n).size) liste.push(k.n);
  if (k.t === 'pow' && k.b.t === 'neg' && variablenVon(k.a).size) liste.push(k.a);
  kinder(k).forEach((x) => nennerMitVariable(x, liste));
  return liste;
}

export const KONSTANTEN = new Set(['π', 'e']);
export const echteVariablen = (k) => [...variablenVon(k)].filter((v) => !KONSTANTEN.has(v)).sort();

// ---------- Kommazahl-Auswertung (auch Wurzel, Betrag, Logarithmus, e) ----------
export function wertZahl(k, env = {}) {
  const w = (x) => wertZahl(x, env);
  switch (k.t) {
    case 'z': return k.b.wert;
    case 'v': if (k.n === 'π') return Math.PI; if (k.n === 'e' && !('e' in env)) return Math.E; if (!(k.n in env)) throw F(`${k.n} hat keinen Wert.`); return env[k.n];
    case 'mono': return Object.keys(k.e).reduce((p, v) => p * wertZahl({ t: 'v', n: v }, env) ** k.e[v], k.c.wert);
    case 'kl': return w(k.a);
    case 'neg': return -w(k.a);
    case 'add': return k.a.reduce((s, { s: vz, k: x }) => s + vz * w(x), 0);
    case 'mul': return k.a.reduce((p, x) => p * w(x), 1);
    case 'div': return w(k.z) / w(k.n);
    case 'pow': return w(k.a) ** w(k.b);
    case 'fn': {
      const a = w(k.a);
      if (k.n === 'sqrt') return a < 0 ? NaN : Math.sqrt(a);
      if (k.n === 'abs') return Math.abs(a);
      if (['sin', 'cos', 'tan'].includes(k.n)) { const r = env.__grad ? (a * Math.PI) / 180 : a; return Math[k.n](r); }
      if (a <= 0) return NaN;
      if (k.n === 'ln') return Math.log(a);
      if (k.n === 'lg' || (k.n === 'log' && !k.basis)) return Math.log10(a);
      return Math.log(a) / Math.log(w(k.basis));
    }
  }
  return NaN;
}

// enthält der Baum einen Knoten, auf den pred zutrifft?
export function enthaelt(k, pred) { return pred(k) || kinder(k).some((x) => enthaelt(x, pred)); }
export const mitVariable = (k) => echteVariablen(k).length > 0;

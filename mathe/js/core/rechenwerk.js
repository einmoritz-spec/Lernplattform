// Rechenwerk des Taschenrechners: Ausdruck einlesen und auswerten.
// Ergebnis { f: Dezimalzahl, b: Bruch | null } – b ist gesetzt, solange exakt gerechnet werden kann.

import { Bruch, ggT, kgV } from './bruch.js';

export class RechenFehler extends Error {}
const fehler = (m) => new RechenFehler(m);

const GRENZE = 9e15;
const sicher = (b) => b && Number.isSafeInteger(b.z) && Number.isSafeInteger(b.n);
const wert = (f, b = null) => ({ f, b: sicher(b) ? b : null });

// ---------- Vorbereitung ----------
export function normalisieren(s) {
  return String(s)
    .replace(/\s+/g, '')
    .replace(/(sin|cos|tan)(h?)⁻¹/g, 'a$1$2')
    .replace(/⁻¹/g, '^(-1)')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/π/g, 'pi')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/∛/g, 'cbrt')
    .replace(/√/g, 'sqrt')
    .replace(/,/g, '.');
}

// Buchstabenfolgen ohne Malzeichen trennen: "xy" = x·y, "2πx", "πsin(30)".
// Ein Funktionsname gilt nur direkt vor der Klammer (bei Wurzeln auch ohne).
function namen(folge, danach) {
  const teile = [];
  for (let i = 0; i < folge.length;) {
    const rest = folge.slice(i);
    const wurzelName = ['sqrt', 'cbrt'].find((n) => rest.startsWith(n));
    const funktionsName = danach === '(' && (FUNKTIONEN.has(rest) || ['ggT', 'kgV', 'nCr', 'nPr'].includes(rest));
    const n = funktionsName ? rest : wurzelName || (rest.startsWith('Ans') ? 'Ans' : rest.startsWith('pi') ? 'pi' : rest[0]);
    teile.push(n);
    i += n.length;
  }
  return teile;
}

function zerlegen(s) {
  const tok = [];
  const re = /(\d+\.?\d*|\.\d+)|([□‸])|([A-Za-z_]+)|([+\-*\/^!%(),;=°])|(.)/g;
  let m;
  while ((m = re.exec(s))) {
    if (m[1] !== undefined) tok.push({ t: 'zahl', z: m[1] });
    else if (m[2] !== undefined) tok.push({ t: 'name', n: m[2] });
    else if (m[3] !== undefined) for (const n of namen(m[3], s[re.lastIndex])) tok.push({ t: 'name', n });
    else if (m[4] !== undefined) tok.push({ t: 'op', o: m[4] === ',' ? ';' : m[4] });
    else throw fehler('Syntaxfehler');
  }
  return tok;
}

// ---------- Parser ----------
const KONST = new Set(['pi', 'e']);
export const FUNKTIONEN = new Set([
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',
  'log', 'ln', 'lg', 'exp', 'sqrt', 'cbrt', 'wurzel', 'abs', 'floor', 'ceil', 'round', 'fact',
  'ncr', 'npr', 'ggt', 'kgv', 'mod', 'bruch', 'zufall', 'ableit', 'integral', 'summe', 'produkt', 'solve', 'sign',
]);

export function einlesen(text) {
  const tok = zerlegen(normalisieren(text));
  let p = 0;
  const ist = (o) => tok[p] && tok[p].t === 'op' && tok[p].o === o;
  const nimm = (o) => { if (!ist(o)) throw fehler('Syntaxfehler'); p++; };

  function gleichung() {
    const a = summe();
    if (ist('=')) { p++; return { t: 'gl', a, b: summe() }; }
    return a;
  }
  function summe() {
    let a = produkt();
    while (ist('+') || ist('-')) { const o = tok[p++].o; a = { t: 'bin', o, a, b: produkt() }; }
    return a;
  }
  const beginntOperand = () => {
    const t = tok[p];
    return t && (t.t === 'zahl' || t.t === 'name' || (t.t === 'op' && t.o === '('));
  };
  function produkt() {
    let a = vorzeichen();
    for (;;) {
      if (ist('*') || ist('/')) { const o = tok[p++].o; a = { t: 'bin', o, a, b: vorzeichen() }; }
      else if (beginntOperand()) {
        // zwei Zahlen direkt hintereinander ("2,5,3") sind ein Tippfehler, kein Malnehmen
        if (tok[p].t === 'zahl' && tok[p - 1].t === 'zahl') throw fehler('Syntaxfehler');
        a = { t: 'bin', o: '*', a, b: potenz(), still: true }; // 2π, 3(4+1), 2sin(30)
      }
      else break;
    }
    return a;
  }
  function vorzeichen() {
    if (ist('-')) { p++; return { t: 'neg', a: vorzeichen() }; }
    if (ist('+')) { p++; return vorzeichen(); }
    return potenz();
  }
  function potenz() {
    const basis = nachsatz();
    if (ist('^')) { p++; return { t: 'bin', o: '^', a: basis, b: vorzeichen() }; }
    return basis;
  }
  function nachsatz() {
    let a = einfach();
    for (;;) {
      if (ist('!')) { p++; a = { t: 'fak', a }; }
      else if (ist('%')) { p++; a = { t: 'bin', o: '/', a, b: { t: 'zahl', f: 100, b: new Bruch(100) } }; }
      else if (ist('°')) { p++; a = { t: 'grad', a }; }
      else break;
    }
    return a;
  }
  function einfach() {
    const t = tok[p];
    if (!t) throw fehler('Syntaxfehler');
    if (t.t === 'zahl') {
      p++;
      const f = parseFloat(t.z);
      let b = null;
      const stellen = (t.z.split('.')[1] || '').length;
      if (stellen <= 9 && t.z.replace('.', '').length <= 15) b = Bruch.ausDezimal(f);
      return { t: 'zahl', f, b, roh: t.z };
    }
    if (t.t === 'name') {
      p++;
      const n = t.n.toLowerCase();
      if (t.n === 'Ans') return { t: 'var', n: 'Ans' };
      if (t.n === '□' || t.n === '‸') return { t: 'var', n: t.n };
      if (FUNKTIONEN.has(n) && n !== 'e') {
        if (ist('(')) {
          p++;
          const args = [];
          if (!ist(')')) {
            args.push(gleichung());
            while (ist(';')) { p++; args.push(gleichung()); }
          }
          if (ist(')')) p++; else if (p < tok.length) throw fehler('Syntaxfehler');
          return { t: 'fn', n, args };
        }
        if (n === 'sqrt' || n === 'cbrt') return { t: 'fn', n, args: [potenz()] };
        throw fehler('Syntaxfehler');
      }
      if (t.n === 'e') return { t: 'konst', n: 'e' };
      if (n === 'pi') return { t: 'konst', n: 'pi' };
      if (t.n.length === 1) return { t: 'var', n: t.n };
      throw fehler('Syntaxfehler');
    }
    if (ist('(')) {
      p++;
      const a = summe();
      if (ist(')')) p++; // fehlende schließende Klammer am Ende wird ergänzt
      else if (p < tok.length) throw fehler('Syntaxfehler');
      return { ...a, klammer: (a.klammer || 0) + 1 }; // selbst gesetzte Klammer bleibt in der Anzeige sichtbar
    }
    throw fehler('Syntaxfehler');
  }

  if (!tok.length) throw fehler('Syntaxfehler');
  const baum = gleichung();
  if (p < tok.length) throw fehler('Syntaxfehler');
  return baum;
}

// ---------- Exakte Hilfen ----------
const klein = (b) => Math.abs(b.z) <= 3e7 && b.n <= 3e7;
const exakt = (a, b, fn) => (a.b && b.b && klein(a.b) && klein(b.b) ? fn(a.b, b.b) : null);

function hoch(a, b) {
  // exakte Potenz mit ganzzahligem Exponenten
  if (a.b && b.b && b.b.ganz && Math.abs(b.b.z) <= 40) {
    const n = Math.abs(b.b.z);
    let r = new Bruch(1);
    for (let i = 0; i < n; i++) {
      if (!klein(r) || !klein(a.b)) return wert(Math.pow(a.f, b.f));
      r = r.mul(a.b);
    }
    if (b.b.z < 0) {
      if (r.null) throw fehler('Division durch 0');
      r = new Bruch(1).div(r);
    }
    return wert(r.wert, r);
  }
  // ungerade Wurzel aus negativer Zahl
  if (a.f < 0 && b.b && !b.b.ganz && b.b.n % 2 === 1) {
    const r = Math.pow(-a.f, b.f);
    return wert(b.b.z % 2 === 0 ? r : -r);
  }
  const r = Math.pow(a.f, b.f);
  if (!Number.isFinite(r)) throw fehler('Mathematischer Fehler');
  return wert(r);
}

const fak = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const ganzArg = (x, name) => {
  if (!x.b || !x.b.ganz) throw fehler(`${name}: ganze Zahl nötig`);
  return x.b.z;
};
const quadratwurzel = (x) => {
  if (x.f < 0) throw fehler('Mathematischer Fehler');
  if (x.b) {
    const z = Math.round(Math.sqrt(x.b.z)), n = Math.round(Math.sqrt(x.b.n));
    if (z * z === x.b.z && n * n === x.b.n) return wert(z / n, new Bruch(z, n));
  }
  return wert(Math.sqrt(x.f));
};

// ---------- Auswerten ----------
const RAD = (w, x) => (w === 'deg' ? (x * Math.PI) / 180 : w === 'gra' ? (x * Math.PI) / 200 : x);
const AUS = (w, x) => (w === 'deg' ? (x * 180) / Math.PI : w === 'gra' ? (x * 200) / Math.PI : x);
export const bereinige = (v) => (Number.isFinite(v) ? Number(v.toPrecision(14)) : v);
const trig = (v) => (Math.abs(v) < 1e-13 ? 0 : v);

export function auswerten(baum, env = {}, winkel = 'deg') {
  const ctx = { winkel, schritte: 0 };
  const r = ausw(baum, env, ctx);
  if (!Number.isFinite(r.f)) throw fehler('Mathematischer Fehler');
  return { f: bereinige(r.f), b: r.b };
}

function ausw(k, env, ctx) {
  if (++ctx.schritte > 3e6) throw fehler('Zu aufwendig');
  const w = ctx.winkel;
  switch (k.t) {
    case 'zahl': return wert(k.f, k.b);
    case 'konst': return wert(k.n === 'pi' ? Math.PI : Math.E);
    case 'var': {
      const v = env[k.n] ?? env[k.n.toLowerCase()] ?? env[k.n.toUpperCase()];
      if (v === undefined) throw fehler(k.n === 'Ans' ? 'Noch kein Ergebnis' : `${k.n} hat keinen Wert`);
      return typeof v === 'number' ? wert(v) : wert(v.f, v.b ? new Bruch(v.b.z, v.b.n) : null);
    }
    case 'neg': { const a = ausw(k.a, env, ctx); return wert(-a.f, a.b ? a.b.neg() : null); }
    case 'grad': {
      // Gradzahl in das eingestellte Winkelmaß umrechnen
      const a = ausw(k.a, env, ctx);
      if (w === 'rad') return wert((a.f * Math.PI) / 180);
      return w === 'gra' ? wert((a.f * 10) / 9, exakt(a, wert(0, new Bruch(10, 9)), (x, y) => x.mul(y))) : a;
    }
    case 'fak': {
      const a = ausw(k.a, env, ctx);
      const n = ganzArg(a, 'x!');
      if (n < 0 || n > 170) throw fehler('Mathematischer Fehler');
      const f = fak(n);
      return wert(f, n <= 18 ? new Bruch(f) : null);
    }
    case 'gl': { const a = ausw(k.a, env, ctx), b = ausw(k.b, env, ctx); return wert(a.f - b.f, exakt(a, b, (x, y) => x.sub(y))); }
    case 'bin': {
      const a = ausw(k.a, env, ctx), b = ausw(k.b, env, ctx);
      switch (k.o) {
        case '+': return wert(a.f + b.f, exakt(a, b, (x, y) => x.add(y)));
        case '-': return wert(a.f - b.f, exakt(a, b, (x, y) => x.sub(y)));
        case '*': return wert(a.f * b.f, exakt(a, b, (x, y) => x.mul(y)));
        case '/':
          if (b.f === 0) throw fehler('Division durch 0');
          return wert(a.f / b.f, exakt(a, b, (x, y) => x.div(y)));
        case '^': return hoch(a, b);
      }
      break;
    }
    case 'fn': return funktion(k, env, ctx);
  }
  throw fehler('Syntaxfehler');
}

const arg = (k, i, env, ctx) => {
  if (!k.args[i]) throw fehler('Syntaxfehler');
  return ausw(k.args[i], env, ctx);
};
const nArgs = (k, n) => { if (k.args.length !== n) throw fehler('Syntaxfehler'); };

// Funktion eines Ausdrucks in x (für Analysis-Funktionen)
const alsFunktion = (knoten, env, ctx, name = 'x') => (t) => {
  const r = ausw(knoten, { ...env, [name]: wert(t) }, ctx);
  return r.f;
};

function ableitung(g, a) {
  const h = 1e-3 * Math.max(1, Math.abs(a));
  return (8 * (g(a + h) - g(a - h)) - (g(a + 2 * h) - g(a - 2 * h))) / (12 * h);
}

function simpson(g, a, b) {
  const rek = (a, fa, m, fm, b, fb, ganz, tol, tiefe) => {
    const l = (a + m) / 2, r = (m + b) / 2, fl = g(l), fr = g(r);
    const links = ((m - a) / 6) * (fa + 4 * fl + fm), rechts = ((b - m) / 6) * (fm + 4 * fr + fb);
    if (tiefe <= 0 || Math.abs(links + rechts - ganz) <= 15 * tol) return links + rechts + (links + rechts - ganz) / 15;
    return rek(a, fa, l, fl, m, fm, links, tol / 2, tiefe - 1) + rek(m, fm, r, fr, b, fb, rechts, tol / 2, tiefe - 1);
  };
  const m = (a + b) / 2, fa = g(a), fm = g(m), fb = g(b);
  return rek(a, fa, m, fm, b, fb, ((b - a) / 6) * (fa + 4 * fm + fb), 1e-12, 40);
}

function nullstelle(g, start) {
  // Newton ab Startwert, sonst Intervallsuche mit Bisektion
  let x = start;
  for (let i = 0; i < 80; i++) {
    const y = g(x);
    if (!Number.isFinite(y)) break;
    if (Math.abs(y) < 1e-14) return x;
    const d = ableitung(g, x);
    if (!Number.isFinite(d) || Math.abs(d) < 1e-14) break;
    const nx = x - y / d;
    if (Math.abs(nx - x) < 1e-13 * Math.max(1, Math.abs(x))) { if (Math.abs(g(nx)) < 1e-8) return nx; break; }
    x = nx;
  }
  for (let br = 0.5; br <= 1e6; br *= 2) {
    const n = 200;
    let px = start - br, py = g(px);
    for (let i = 1; i <= n; i++) {
      const cx = start - br + (2 * br * i) / n, cy = g(cx);
      if (Number.isFinite(py) && Number.isFinite(cy) && py * cy <= 0) {
        let lo = px, hi = cx, flo = py;
        for (let k = 0; k < 100; k++) { const mi = (lo + hi) / 2, fm = g(mi); if (flo * fm <= 0) hi = mi; else { lo = mi; flo = fm; } }
        return (lo + hi) / 2;
      }
      px = cx; py = cy;
    }
  }
  throw fehler('Keine Lösung gefunden');
}

function funktion(k, env, ctx) {
  const w = ctx.winkel;
  const n = k.n;
  const a0 = () => arg(k, 0, env, ctx);
  const f1 = (fn, bereich) => {
    nArgs(k, 1);
    const x = a0();
    if (bereich && !bereich(x.f)) throw fehler('Mathematischer Fehler');
    return wert(fn(x.f));
  };
  switch (n) {
    case 'sin': return f1((x) => trig(Math.sin(RAD(w, x))));
    case 'cos': return f1((x) => trig(Math.cos(RAD(w, x))));
    case 'tan': {
      nArgs(k, 1);
      const x = a0();
      const r = RAD(w, x.f);
      if (Math.abs(Math.cos(r)) < 1e-13) throw fehler('Mathematischer Fehler');
      return wert(trig(Math.tan(r)));
    }
    case 'asin': return f1((x) => AUS(w, Math.asin(x)), (x) => Math.abs(x) <= 1);
    case 'acos': return f1((x) => AUS(w, Math.acos(x)), (x) => Math.abs(x) <= 1);
    case 'atan': return f1((x) => AUS(w, Math.atan(x)));
    case 'sinh': return f1(Math.sinh);
    case 'cosh': return f1(Math.cosh);
    case 'tanh': return f1(Math.tanh);
    case 'asinh': return f1(Math.asinh);
    case 'acosh': return f1(Math.acosh, (x) => x >= 1);
    case 'atanh': return f1(Math.atanh, (x) => Math.abs(x) < 1);
    case 'ln': return f1(Math.log, (x) => x > 0);
    case 'lg': return f1(Math.log10, (x) => x > 0);
    case 'log': {
      if (k.args.length === 2) {
        const b = arg(k, 0, env, ctx), x = arg(k, 1, env, ctx);
        if (b.f <= 0 || b.f === 1 || x.f <= 0) throw fehler('Mathematischer Fehler');
        return wert(Math.log(x.f) / Math.log(b.f));
      }
      return f1(Math.log10, (x) => x > 0);
    }
    case 'exp': return f1(Math.exp);
    case 'sqrt': { nArgs(k, 1); return quadratwurzel(a0()); }
    case 'cbrt': return f1(Math.cbrt);
    case 'wurzel': {
      nArgs(k, 2);
      const n2 = arg(k, 0, env, ctx), x = arg(k, 1, env, ctx);
      if (n2.f === 0) throw fehler('Mathematischer Fehler');
      return hoch(x, wert(1 / n2.f, n2.b && n2.b.z !== 0 ? new Bruch(1).div(n2.b) : null));
    }
    case 'bruch': {
      nArgs(k, 2);
      const a = arg(k, 0, env, ctx), b = arg(k, 1, env, ctx);
      if (b.f === 0) throw fehler('Division durch 0');
      return wert(a.f / b.f, exakt(a, b, (x, y) => x.div(y)));
    }
    case 'abs': { nArgs(k, 1); const x = a0(); return wert(Math.abs(x.f), x.b ? x.b.abs() : null); }
    case 'sign': return f1(Math.sign);
    case 'floor': { nArgs(k, 1); const r = Math.floor(a0().f); return wert(r, new Bruch(r)); }
    case 'ceil': { nArgs(k, 1); const r = Math.ceil(a0().f); return wert(r, new Bruch(r)); }
    case 'round': { nArgs(k, 1); const r = Math.round(a0().f); return wert(r, new Bruch(r)); }
    case 'fact': { nArgs(k, 1); const nn = ganzArg(a0(), 'x!'); if (nn < 0 || nn > 170) throw fehler('Mathematischer Fehler'); const f = fak(nn); return wert(f, nn <= 18 ? new Bruch(f) : null); }
    case 'ncr': case 'npr': {
      nArgs(k, 2);
      const nn = ganzArg(arg(k, 0, env, ctx), 'nCr'), kk = ganzArg(arg(k, 1, env, ctx), 'nCr');
      if (nn < 0 || kk < 0 || kk > nn || nn > 170) throw fehler('Mathematischer Fehler');
      let r = 1;
      if (n === 'npr') for (let i = 0; i < kk; i++) r *= nn - i;
      else { const m = Math.min(kk, nn - kk); for (let i = 1; i <= m; i++) r = (r * (nn - m + i)) / i; r = Math.round(r); }
      return wert(r, r <= GRENZE ? new Bruch(r) : null);
    }
    case 'ggt': case 'kgv': {
      if (k.args.length < 2) throw fehler('Syntaxfehler');
      const zs = k.args.map((a, i) => ganzArg(arg(k, i, env, ctx), n === 'ggt' ? 'ggT' : 'kgV'));
      const r = zs.reduce((s, z) => (n === 'ggt' ? ggT(s, z) : kgV(s, z)));
      return wert(r, new Bruch(r));
    }
    case 'mod': {
      nArgs(k, 2);
      const a = arg(k, 0, env, ctx), b = arg(k, 1, env, ctx);
      if (b.f === 0) throw fehler('Division durch 0');
      const r = a.f - b.f * Math.floor(a.f / b.f);
      return wert(r, a.b && b.b && a.b.ganz && b.b.ganz ? new Bruch(r) : null);
    }
    case 'zufall': { const r = Math.floor(Math.random() * 1000) / 1000; return wert(r, new Bruch(Math.round(r * 1000), 1000)); }
    case 'ableit': {
      nArgs(k, 2);
      const a = arg(k, 1, env, ctx);
      const g = alsFunktion(k.args[0], env, ctx);
      const d = ableitung(g, a.f);
      if (!Number.isFinite(d)) throw fehler('Mathematischer Fehler');
      return wert(Number(d.toPrecision(9)));
    }
    case 'integral': {
      nArgs(k, 3);
      const a = arg(k, 1, env, ctx), b = arg(k, 2, env, ctx);
      const g = alsFunktion(k.args[0], env, ctx);
      if (a.f === b.f) return wert(0, new Bruch(0));
      const s = a.f < b.f ? 1 : -1;
      const v = s * simpson(g, Math.min(a.f, b.f), Math.max(a.f, b.f));
      if (!Number.isFinite(v)) throw fehler('Mathematischer Fehler');
      return wert(Number(v.toPrecision(10)));
    }
    case 'summe': case 'produkt': {
      nArgs(k, 4);
      const nameKnoten = k.args[1];
      if (nameKnoten.t !== 'var') throw fehler('Syntaxfehler');
      const a = ganzArg(arg(k, 2, env, ctx), 'Σ'), b = ganzArg(arg(k, 3, env, ctx), 'Σ');
      if (b - a > 1e6) throw fehler('Zu aufwendig');
      let acc = n === 'summe' ? wert(0, new Bruch(0)) : wert(1, new Bruch(1));
      for (let i = a; i <= b; i++) {
        const t = ausw(k.args[0], { ...env, [nameKnoten.n]: wert(i, new Bruch(i)) }, ctx);
        acc = n === 'summe' ? wert(acc.f + t.f, exakt(acc, t, (x, y) => x.add(y))) : wert(acc.f * t.f, exakt(acc, t, (x, y) => x.mul(y)));
      }
      return acc;
    }
    case 'solve': {
      if (k.args.length < 1 || k.args.length > 2) throw fehler('Syntaxfehler');
      const start = k.args[1] ? arg(k, 1, env, ctx).f : 0;
      const g = alsFunktion(k.args[0], env, ctx);
      const x = nullstelle(g, start);
      return wert(Number(x.toPrecision(12)));
    }
  }
  throw fehler('Syntaxfehler');
}

export function rechne(text, env = {}, winkel = 'deg') {
  return auswerten(einlesen(text), env, winkel);
}

// ---------- Anzeige ----------
const komma = (s) => s.replace('.', '{,}');

export function zahlText(v) {
  if (v === 0) return '0';
  const a = Math.abs(v);
  if (a >= 1e10 || a < 1e-9) {
    const [m, e] = v.toExponential(9).split('e');
    return { m: String(Number(m)), e: parseInt(e, 10) };
  }
  let s = Number(v.toPrecision(10)).toString();
  // sehr kleine Zahlen ausschreiben, ohne Stellen zu verlieren
  if (s.includes('e')) s = v.toFixed(Math.min(20, 9 - Math.floor(Math.log10(a)))).replace(/0+$/, '').replace(/\.$/, '');
  return s;
}

export function zahlTex(v) {
  const z = zahlText(v);
  if (typeof z === 'object') return `${komma(z.m)}\\times 10^{${z.e}}`;
  return komma(z).replace(/^-/, '-');
}
export function zahlPlain(v) {
  const z = zahlText(v);
  if (typeof z === 'object') return `${z.m.replace('.', ',')}×10^${z.e}`;
  return z.replace('.', ',').replace(/^-/, '−');
}

function wurzelForm(v) {
  // v = a·√m / q  mit kleinen Zahlen?
  if (!(v !== 0 && Number.isFinite(v))) return null;
  const v2 = v * v;
  for (let q = 1; q <= 24; q++) {
    const p = v2 * q * q;
    const pr = Math.round(p);
    if (pr < 1 || pr > 20000 || Math.abs(p - pr) > 1e-11 * Math.max(1, p)) continue;
    // pr = a²·m
    let a = 1, m = pr;
    for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; a *= i; }
    if (m === 1) return null; // rational – wird anderswo behandelt
    const g = ggT(a, q);
    return { z: (v < 0 ? -1 : 1) * (a / g), n: q / g, m };
  }
  return null;
}

function piForm(v) {
  const u = v / Math.PI;
  for (let q = 1; q <= 24; q++) {
    const p = u * q;
    const pr = Math.round(p);
    if (pr !== 0 && Math.abs(pr) <= 400 && Math.abs(p - pr) < 1e-9 * Math.max(1, Math.abs(p))) {
      const g = ggT(Math.abs(pr), q);
      return { z: pr / g, n: q / g };
    }
  }
  return null;
}

// Anzeige eines Ergebnisses: { tex, text, hatBruch, dezTex, dezText }
export function anzeige(res, { bruch = true, mitPi = false } = {}) {
  if (res.b && !(res.b instanceof Bruch)) res = { f: res.f, b: new Bruch(res.b.z, res.b.n) };
  const dezTex = zahlTex(res.f), dezText = zahlPlain(res.f);
  const basis = { dezTex, dezText, symbolisch: false };
  if (res.b && !res.b.ganz && Math.abs(res.b.z) < 1e15) {
    const t = res.b.tex();
    return { ...basis, symbolisch: true, tex: bruch ? t : dezTex, text: bruch ? `${res.b.z}/${res.b.n}`.replace('-', '−') : dezText };
  }
  if (res.b && res.b.ganz) return { ...basis, tex: dezTex, text: dezText };
  if (bruch && Number.isFinite(res.f) && res.f !== 0) {
    if (mitPi) {
      const p = piForm(res.f);
      if (p) {
        const zt = `${Math.abs(p.z) === 1 ? '' : Math.abs(p.z)}\\pi`;
        const tex = p.n === 1 ? `${p.z < 0 ? '-' : ''}${zt}` : `${p.z < 0 ? '-' : ''}\\frac{${zt}}{${p.n}}`;
        const text = `${p.z < 0 ? '−' : ''}${Math.abs(p.z) === 1 ? '' : Math.abs(p.z)}π${p.n === 1 ? '' : `/${p.n}`}`;
        return { ...basis, symbolisch: true, tex, text };
      }
    }
    const wf = wurzelForm(res.f);
    if (wf) {
      const rad = `${Math.abs(wf.z) === 1 ? '' : Math.abs(wf.z)}\\sqrt{${wf.m}}`;
      const tex = wf.n === 1 ? `${wf.z < 0 ? '-' : ''}${rad}` : `${wf.z < 0 ? '-' : ''}\\frac{${rad}}{${wf.n}}`;
      const text = `${wf.z < 0 ? '−' : ''}${Math.abs(wf.z) === 1 ? '' : Math.abs(wf.z)}√${wf.m}${wf.n === 1 ? '' : `/${wf.n}`}`;
      return { ...basis, symbolisch: true, tex, text };
    }
  }
  return { ...basis, tex: dezTex, text: dezText };
}

// ---------- Eingabe als Formel (LaTeX) ----------
const RANG = { gl: 0, '+': 1, '-': 1, '*': 2, '/': 2, neg: 2, '^': 4 };
const rangVon = (k) => (k.t === 'bin' ? RANG[k.o] : k.t === 'neg' ? RANG.neg : k.t === 'gl' ? 0 : 9);
const kl = (k, min) => (!k.klammer && rangVon(k) < min ? `\\left(${texVon(k)}\\right)` : texVon(k));
const TRIG = { sin: '\\sin', cos: '\\cos', tan: '\\tan', sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh', ln: '\\ln', lg: '\\lg', exp: '\\exp' };
export const CURSOR = '\\htmlClass{tr-cursor}{\\vphantom{X}}';

const ohneKlammer = (k) => (k.klammer ? { ...k, klammer: k.klammer - 1 } : k);
export function texVon(k) {
  let t = texRoh(k);
  for (let i = 0; i < (k.klammer || 0); i++) t = `\\left(${t}\\right)`;
  return t;
}
function texRoh(k) {
  switch (k.t) {
    case 'zahl': return (k.roh ?? String(k.f)).replace('.', '{,}');
    case 'konst': return k.n === 'pi' ? '\\pi' : '\\mathrm{e}';
    case 'var': return k.n === '□' ? '\\htmlClass{tr-platz}{\\square}' : k.n === '‸' ? CURSOR : k.n === 'Ans' ? '\\mathrm{Ans}' : k.n;
    case 'neg': return `-${kl(k.a, 3)}`;
    case 'grad': return `${kl(k.a, 9)}^{\\circ}`;
    case 'fak': return `${kl(k.a, 9)}!`;
    case 'gl': return `${texVon(k.a)} = ${texVon(k.b)}`;
    case 'bin': {
      const { o, a, b } = k;
      if (o === '+') return `${texVon(a)} + ${kl(b, 1)}`;
      if (o === '-') return `${texVon(a)} - ${kl(b, 2)}`;
      if (o === '/') return `\\dfrac{${texVon(ohneKlammer(a))}}{${texVon(ohneKlammer(b))}}`;
      if (o === '^') return `{${kl(a, 9)}}^{${texVon(b)}}`;
      if (o === '*') {
        const cursor = (x) => x.t === 'var' && x.n === '‸' && !x.klammer;
        if (k.still || cursor(a) || cursor(b)) return `${kl(a, 2)}${cursor(a) || cursor(b) ? '' : '\\,'}${kl(b, 3)}`;
        return `${kl(a, 2)} \\times ${kl(b, 3)}`;
      }
      break;
    }
    case 'fn': {
      const A = k.args.map(texVon);
      const p = (t) => `\\left(${t}\\right)`;
      switch (k.n) {
        case 'bruch': return `\\dfrac{${A[0]}}{${A[1] ?? ''}}`;
        case 'sqrt': return `\\sqrt{${A[0]}}`;
        case 'cbrt': return `\\sqrt[3]{${A[0]}}`;
        case 'wurzel': return `\\sqrt[${A[0]}]{${A[1] ?? ''}}`;
        case 'abs': return `\\left|${A[0]}\\right|`;
        case 'log': return A.length === 2 ? `\\log_{${A[0]}}${p(A[1])}` : `\\log${p(A[0])}`;
        case 'asin': case 'acos': case 'atan': return `\\${k.n.slice(1)}^{-1}${p(A[0])}`;
        case 'asinh': case 'acosh': case 'atanh': return `\\${k.n.slice(1)}^{-1}${p(A[0])}`;
        case 'fact': return `${A[0]}!`;
        case 'ncr': return `{}_{${A[0]}}\\mathrm{C}_{${A[1] ?? ''}}`;
        case 'npr': return `{}_{${A[0]}}\\mathrm{P}_{${A[1] ?? ''}}`;
        case 'ggt': return `\\mathrm{ggT}${p(A.join(';\\,'))}`;
        case 'kgv': return `\\mathrm{kgV}${p(A.join(';\\,'))}`;
        case 'mod': return `${A[0]} \\bmod ${A[1] ?? ''}`;
        case 'zufall': return '\\mathrm{Ran\\#}';
        case 'ableit': return `\\left.\\dfrac{d}{dx}${p(A[0])}\\right|_{x=${A[1] ?? ''}}`;
        case 'integral': return `\\displaystyle\\int_{${A[1] ?? ''}}^{${A[2] ?? ''}} ${A[0]}\\,dx`;
        case 'summe': return `\\displaystyle\\sum_{${A[1] ?? 'k'}=${A[2] ?? ''}}^{${A[3] ?? ''}} ${A[0]}`;
        case 'produkt': return `\\displaystyle\\prod_{${A[1] ?? 'k'}=${A[2] ?? ''}}^{${A[3] ?? ''}} ${A[0]}`;
        case 'solve': return `\\mathrm{SOLVE}${p(A.join(';\\,'))}`;
        case 'floor': return `\\lfloor ${A[0]} \\rfloor`;
        case 'ceil': return `\\lceil ${A[0]} \\rceil`;
        case 'round': return `\\mathrm{rnd}${p(A[0])}`;
        case 'sign': return `\\mathrm{sgn}${p(A[0])}`;
      }
      return `${TRIG[k.n] || `\\mathrm{${k.n}}`}${p(A.join(';\\,'))}`;
    }
  }
  return '';
}

// Eingabe mit Cursor als Formel; unvollständige Eingaben werden für die Anzeige ergänzt
export function eingabeTex(text, pos = null) {
  const ergaenzen = (s) => {
    let t = s.replace(/\(\)/g, '(□)');
    if (/[+\-×÷*\/^(;=−]$/.test(t)) t += '□';
    const offen = (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length;
    return t + ')'.repeat(Math.max(0, offen));
  };
  const versuche = (s) => { try { return texVon(einlesen(ergaenzen(s))); } catch { return null; } };
  if (pos !== null) {
    const mit = versuche(text.slice(0, pos) + '‸' + text.slice(pos));
    if (mit) return mit;
  }
  return versuche(text);
}

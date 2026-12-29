// Formelsammlung: reine Rechnung. Ausdrücke lesen, rechnen, als TeX schreiben, runden, Rechenweg bauen.
import { KLASSEN, einheit } from './formeln-werte.js';

/* ---------- Ausdrücke: eine Quelle für Rechnung und Schreibweise ---------- */
const FN = ['sqrt', 'cbrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'lg', 'exp', 'abs'];
export function lese(text) {
  const t = text.match(/\d+(\.\d+)?(e-?\d+)?|[A-Za-z][A-Za-z0-9_]*|\S/g) || [];
  let i = 0;
  const nimm = (x) => { if (t[i] !== x) throw new Error(`erwartet ${x} in ${text}`); i++; };
  const summe = () => { let a = produkt(); while (t[i] === '+' || t[i] === '-') { const o = t[i++]; a = { o, a, b: produkt() }; } return a; };
  const produkt = () => { let a = vorz(); while (t[i] === '*' || t[i] === '/') { const o = t[i++]; a = { o, a, b: vorz() }; } return a; };
  const vorz = () => { if (t[i] === '-') { i++; return { o: 'neg', a: vorz() }; } return hoch(); };
  const hoch = () => { const a = atom(); if (t[i] === '^') { i++; return { o: '^', a, b: vorz() }; } return a; };
  const atom = () => {
    const x = t[i++];
    if (x === '(') { const a = summe(); nimm(')'); return { ...a, kl: true }; }
    if (/^\d/.test(x)) return { o: 'zahl', v: +x, s: x };
    if (FN.includes(x)) { nimm('('); const a = summe(); nimm(')'); return { o: 'fn', f: x, a }; }
    if (/^[A-Za-z]/.test(x)) return { o: 'var', n: x };
    throw new Error(`unbekannt ${x} in ${text}`);
  };
  const a = summe(); if (i < t.length) throw new Error(`Rest in ${text}`);
  return a;
}
export class Rechenfehler extends Error { constructor(art) { super(art); this.art = art; } }
export function rechne(k, env) {
  const r = (x) => rechne(x, env);
  switch (k.o) {
    case 'zahl': return k.v;
    case 'var': return k.n === 'pi' ? Math.PI : env[k.n];
    case 'neg': return -r(k.a);
    case '+': return r(k.a) + r(k.b);
    case '-': return r(k.a) - r(k.b);
    case '*': return r(k.a) * r(k.b);
    case '/': { const n = r(k.b); if (n === 0) throw new Rechenfehler('null'); return r(k.a) / n; }
    case '^': { const a = r(k.a), b = r(k.b); if (a === 0 && b < 0) throw new Rechenfehler('null'); const v = a ** b; if (Number.isNaN(v)) throw new Rechenfehler('wurzel'); return v; }
    default: {
      let a = r(k.a);
      if (k.f === 'sqrt' && a < 0) { if (a > -1e-12) a = 0; else throw new Rechenfehler('wurzel'); }
      if (k.f === 'asin' || k.f === 'acos') { if (Math.abs(a) > 1 + 1e-12) throw new Rechenfehler('bogen'); a = Math.max(-1, Math.min(1, a)); }
      if ((k.f === 'ln' || k.f === 'lg') && a <= 0) throw new Rechenfehler('log');
      return k.f === 'lg' ? Math.log10(a) : k.f === 'ln' ? Math.log(a) : Math[k.f](a);
    }
  }
}
export const namen = (k, aus = new Set()) => { if (k.o === 'var') { if (k.n !== 'pi') aus.add(k.n); } else { if (k.a) namen(k.a, aus); if (k.b) namen(k.b, aus); } return aus; };

// blatt(name) → { tex, prio } (5 = unteilbar, 2 = Produkt, 0 = negativ)
export function schreibe(k, blatt) {
  const kl = (s) => `\\left(${s}\\right)`;
  const w = (x) => {
    switch (x.o) {
      case 'zahl': return { tex: x.s.replace('.', '{,}'), prio: 5, zahl: true };
      case 'var': return x.n === 'pi' ? { tex: '\\pi', prio: 5, pi: true } : blatt(x.n);
      case 'neg': { const a = w(x.a); return { tex: `-${a.prio < 2 ? kl(a.tex) : a.tex}`, prio: 0.5 }; }
      case '+': case '-': { const a = w(x.a), b = w(x.b); return { tex: `${a.tex} ${x.o} ${b.prio < (x.o === '-' ? 2 : 1) || b.prio === 0.5 ? kl(b.tex) : b.tex}`, prio: 1 }; }
      case '*': {
        const a = w(x.a), b = w(x.b);
        const at = a.prio < 2 && !(a.prio === 0.5) ? kl(a.tex) : a.tex, bt = b.prio < 2 ? kl(b.tex) : b.tex;
        // 2πr ohne Malpunkt, sonst mit
        const ohne = (x.b.o === 'var' && x.b.n === 'pi');
        return { tex: `${at}${ohne ? '\\,' : ' \\cdot '}${bt}`, prio: 2 };
      }
      case '/': { const a = w(x.a), b = w(x.b); return { tex: `${a.zahl && b.zahl ? '\\tfrac' : '\\dfrac'}{${a.tex}}{${b.tex}}`, prio: 4 }; }
      case '^': {
        const a = w(x.a), b = w(x.b);
        const basis = a.prio < 5 || a.einheit ? kl(a.tex) : a.tex;
        return { tex: `${basis}^{${b.tex}}`, prio: 4.5 };
      }
      default: {
        const a = w(x.a);
        if (x.f === 'sqrt') return { tex: `\\sqrt{${a.tex}}`, prio: 5 };
        if (x.f === 'cbrt') return { tex: `\\sqrt[3]{${a.tex}}`, prio: 5 };
        if (x.f === 'exp') return { tex: `\\mathrm{e}^{${a.tex}}`, prio: 4.5 };
        if (x.f === 'abs') return { tex: `\\left|${a.tex}\\right|`, prio: 5 };
        const n = { asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan' }[x.f] || `\\${x.f}`;
        return { tex: `${n}${a.prio >= 5 && !a.einheit ? `\\,${a.tex}` : kl(a.tex)}`, prio: 4 };
      }
    }
  };
  return w(k).tex;
}

/* ---------- Zahlen ---------- */
export const hochZahl = (e) => String(e).replace(/./g, (c) => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c]));
// Zahl mit n gültigen Ziffern; knapp: überflüssige Nullen weg
export function zahl(x, n = 3, knapp = false) {
  if (!Number.isFinite(x)) return { tex: '?', text: '?' };
  if (x === 0 || Math.abs(x) < 1e-300) return { tex: '0', text: '0' };
  let [m, e] = x.toExponential(n - 1).split('e'); e = +e;
  const gross = e >= 6 || e <= -4 || (e >= n && e >= 4);
  let s;
  if (gross) { s = m; } else s = (+`${m}e${e}`).toFixed(Math.max(0, n - 1 - e));
  if (knapp && s.includes('.')) s = s.replace(/\.?0+$/, '');
  let [g, k] = s.split('.');
  const minus = g.startsWith('-'); g = g.replace('-', '');
  if (g.length > 4) g = g.replace(/\B(?=(\d{3})+$)/g, ' ');
  const gk = g + (k ? ',' + k : '');
  const tex = (minus ? '-' : '') + gk.replace(',', '{,}').replace(/ /g, '\\,'), text = (minus ? '−' : '') + gk.replace(/ /g, '\u202f');
  return gross ? { tex: `${tex} \\cdot 10^{${e}}`, text: `${text} · 10${hochZahl(e)}`, zehner: true } : { tex, text };
}
// Zahl so, dass lies() sie wieder versteht (für Eingabefelder)
export function eingabe(x, n = 6) {
  if (!Number.isFinite(x)) return '';
  if (x === 0) return '0';
  let [m, e] = x.toExponential(n - 1).split('e'); e = +e;
  m = m.replace(/\.?0+$/, '');
  if (e >= 6 || e <= -4) return `${m.replace('.', ',')}·10^${e}`;
  return String(+`${m}e${e}`).replace('.', ',');
}
// Gültige Ziffern einer Eingabe („0,020“ → 2, „1500“ → 4, „3·10^8“ → 1)
export function ziffern(s) {
  let t = String(s).replace(/\s/g, '').replace(/[·*x×]?10(\^.*|[⁻⁰¹²³⁴-⁹]+)$/i, '').replace(/e[-+−]?\d+$/i, '').replace(/^[-−+]/, '');
  if (!t) return 1; // nur „10^5“
  if (t.includes('/')) return 9;
  const komma = t.includes(',') || /^\d*\.\d*$/.test(t) && !/^\d{1,3}(\.\d{3})+$/.test(t);
  t = t.replace(/[.,]/g, '').replace(/^0+/, '');
  return Math.max(1, komma ? t.length : t.length);
}
export const stellenAus = (texte) => Math.max(2, Math.min(4, Math.min(...texte.map(ziffern), 9)));

/* ---------- Formel: Einheiten wählen, rechnen ---------- */
export const basis = (vd) => KLASSEN[vd.k].liste[0].n;
// Rechenwinkel sind Bogenmaß, angezeigt wird in Grad
export function rechenEinheiten(F, ein, ziel) {
  const kand = [Object.fromEntries(Object.keys(F.v).map((n) => [n, F.v[n].rein || basis(F.v[n])])), ...(F.sys || []).map((s) => Object.fromEntries(Object.keys(F.v).map((n) => [n, s[n] || F.v[n].rein || basis(F.v[n])])))];
  const punkte = (s) => Object.keys(F.v).reduce((p, n) => p + (n !== ziel && !F.v[n].fest && ein[n]?.einheit === s[n] ? 1 : 0), 0);
  let best = kand[0];
  for (const s of kand.slice(1)) if (punkte(s) > punkte(best)) best = s;
  for (const [n, vd] of Object.entries(F.v)) if (vd.k === 'winkel') best[n] = '°';
  return best;
}
const faktor = (vd, name) => einheit(vd.k, name).f;
// Wert in Rechengröße (Winkel im Bogenmaß)
export const inRechen = (vd, wert, von, nach) => (vd.k === 'winkel' ? wert * faktor(vd, von) : (wert * faktor(vd, von)) / faktor(vd, nach));
export const vonRechen = (vd, wert, rech, nach) => (vd.k === 'winkel' ? wert / faktor(vd, nach) : (wert * faktor(vd, rech)) / faktor(vd, nach));

export function bereichFehler(vd, x) {
  if (vd.min != null && x < vd.min - (vd.min === 1 ? 0.001 : 0)) return vd.min === 0 ? 'darf nicht negativ sein' : vd.min === 1 ? 'muss mindestens 1 sein' : `muss mindestens ${vd.min} sein`;
  if (vd.gt != null && x <= vd.gt) return vd.gt === 0 ? 'muss größer als 0 sein' : `muss größer als ${vd.gt} sein`;
  if (vd.max != null && x > vd.max) return `darf höchstens ${vd.anzeigeMax || vd.max} sein`;
  if (vd.lt != null && x >= vd.lt) return `muss kleiner als ${vd.anzeigeMax || vd.lt} sein`;
  return '';
}
const MELDUNG = {
  null: 'Hier müsstest du durch null teilen. Ändere die Werte so, dass der Nenner nicht 0 ist.',
  wurzel: 'Unter der Wurzel steht eine negative Zahl. Mit diesen Werten gibt es keine Lösung.',
  bogen: 'Der Sinus oder Kosinus wäre größer als 1. So einen Winkel gibt es nicht.',
  log: 'Der Logarithmus braucht eine Zahl größer als 0.',
};
/* ein = { name: { wert: Zahl, einheit, text } }, ziel = gesuchte Größe, zielEinheit
   → { fehler, feld? } oder { wert (in Zieleinheit), rech (Einheiten), env, si } */
export function loese(F, ziel, ein, zielEinheit) {
  const rech = rechenEinheiten(F, ein, ziel), env = {};
  for (const n of Object.keys(F.v)) {
    if (n === ziel) continue;
    const e = ein[n], vd = F.v[n];
    if (!e || !Number.isFinite(e.wert)) return { fehler: `Gib eine Zahl für ${vd.n} ein.`, feld: n, leer: true };
    env[n] = inRechen(vd, e.wert, e.einheit, rech[n]);
    const f = bereichFehler(vd, vd.k === 'winkel' ? env[n] * 180 / Math.PI : e.wert * faktor(vd, e.einheit) / faktor(vd, basis(vd)));
    if (f) return { fehler: `${vd.n} ${f}.`, feld: n };
  }
  let y;
  try { y = rechne(F.sol[ziel], env); } catch (x) { if (!(x instanceof Rechenfehler)) throw x; return { fehler: F.meld?.[x.art] || MELDUNG[x.art] }; }
  if (!Number.isFinite(y)) return { fehler: 'Das Ergebnis ist zu groß für diese Rechnung. Prüfe die Werte.' };
  const vd = F.v[ziel];
  const pruef = vd.k === 'winkel' ? y * 180 / Math.PI : (y * faktor(vd, rech[ziel])) / faktor(vd, basis(vd));
  const f = bereichFehler(vd, pruef);
  if (f && !(vd.gt === 0 && y === 0)) return { fehler: F.meld?.ergebnis || `Mit diesen Werten gibt es keine Lösung: ${vd.n} ${f}.` };
  return { wert: vonRechen(vd, y, rech[ziel], zielEinheit), rech, env: { ...env, [ziel]: y } };
}

/* ---------- Rechenweg als TeX ---------- */
export const einheitTex = (vd, name) => { const e = einheit(vd.k, name); return !e.tex ? '' : (e.tex.startsWith('^\\circ') || e.tex === '\\%' ? e.tex : `\\,${e.tex}`); };
export const wertTex = (vd, x, einh, n = 6, knapp = true) => zahl(x, n, knapp).tex + einheitTex(vd, einh);
export const symTex = (F) => (n) => ({ tex: F.v[n].s, prio: 5 });
export const einsetzTex = (F, env, rech) => (n) => {
  const vd = F.v[n], x = vd.k === 'winkel' ? env[n] * 180 / Math.PI : env[n];
  const z = zahl(x, 6, true), eh = einheitTex(vd, rech[n]);
  return { tex: z.tex + eh, prio: x < 0 ? 0 : eh ? 4.8 : z.zehner ? 2 : 5, einheit: !!eh };
};
export const gleichung = (F, ziel, blatt) => schreibe(F.sol[ziel], blatt);

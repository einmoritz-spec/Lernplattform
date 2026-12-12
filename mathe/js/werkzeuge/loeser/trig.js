// Trigonometrische Gleichungen: Grundwinkel (exakt bei Standardwerten), Symmetrie, Periode, Lösungen im Intervall

import { Bruch } from '../../core/bruch.js';
import { MPoly, alsPoly, ausPoly, tex, polyTex, zahl, mitVariable, wertZahl, enthaelt, EingabeFehler } from '../../core/symbolik.js';
import { dezTex } from '../gemeinsam.js';
import { polynomGleichung } from './gleichung.js';

export const IST_TRIG = (k) => k.t === 'fn' && ['sin', 'cos', 'tan'].includes(k.n) && mitVariable(k.a);
const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);
const fast = (a, b) => Math.abs(a - b) < 1e-9;

// Standardwerte: Wert → Vielfaches von π (Hauptwert der Umkehrfunktion)
const W2 = Math.SQRT2 / 2, W3 = Math.sqrt(3) / 2, T3 = Math.sqrt(3) / 3;
const WERT_TEX = [[0, '0'], [0.5, '\\frac{1}{2}'], [W2, '\\frac{\\sqrt{2}}{2}'], [W3, '\\frac{\\sqrt{3}}{2}'], [1, '1'], [T3, '\\frac{\\sqrt{3}}{3}'], [Math.sqrt(3), '\\sqrt{3}']];
const HAUPT = {
  sin: [[0, 0, 1], [0.5, 1, 6], [W2, 1, 4], [W3, 1, 3], [1, 1, 2]],
  cos: [[1, 0, 1], [W3, 1, 6], [W2, 1, 4], [0.5, 1, 3], [0, 1, 2], [-0.5, 2, 3], [-W2, 3, 4], [-W3, 5, 6], [-1, 1, 1]],
  tan: [[0, 0, 1], [T3, 1, 6], [1, 1, 4], [Math.sqrt(3), 1, 3]],
};
export function wertTex(r) {
  const e = WERT_TEX.find(([w]) => fast(Math.abs(r), w));
  if (e) return r < 0 && e[0] ? `-${e[1]}` : e[1];
  for (let n = 2; n <= 12; n++) if (fast(r * n, Math.round(r * n))) return new Bruch(Math.round(r * n), n).tex();
  return dezTex(r, 4);
}
// Hauptwert als Bruch (Vielfaches von π) oder null
function hauptwert(fn, r) {
  const tab = HAUPT[fn];
  let e = tab.find(([w]) => fast(w, r));
  if (e) return new Bruch(e[1], e[2]);
  if (fn !== 'cos') { e = tab.find(([w]) => fast(-w, r)); if (e) return new Bruch(-e[1], e[2]); }
  return null;
}
const mod = (q, p) => { let r = q.sub(new Bruch(Math.floor(q.wert / p.wert)).mul(p)); if (r.wert < -1e-12) r = r.add(p); if (r.wert >= p.wert - 1e-12) r = r.sub(p); return r; };

// Winkel als TeX: Vielfaches von π bzw. Grad
function winkelTex(q, w, grad) {
  if (grad) {
    const d = q ? q.mul(180).wert : (w * 180) / Math.PI;
    return Number.isInteger(Math.round(d * 1e6) / 1e6) && fast(d, Math.round(d)) ? `${Math.round(d)}^\\circ` : `${dezTex(d, 2)}^\\circ`;
  }
  if (!q) return `${dezTex(w, 4)}`;
  if (q.null) return '0';
  const z = Math.abs(q.z), s = q.vz < 0 ? '-' : '';
  const zt = z === 1 ? '\\pi' : `${z}\\pi`;
  return q.n === 1 ? `${s}${zt}` : `${s}\\frac{${zt}}{${q.n}}`;
}
const naeh = (q, w, grad) => (q ? '' : '\\approx ');

export function trigGl(baum, v, schritte, opt) {
  const grad = opt.winkel === 'grad';
  const pred = (k) => IST_TRIG(k) || (k.t === 'pow' && IST_TRIG(k.a) && k.b.t === 'z' && k.b.b.eq(2));
  // Summanden sammeln
  const sum = (k) => { k = ohneKl(k); return k.t === 'add' ? k.a : [{ s: 1, k }]; };
  const glieder = [...sum(baum.l).map((x) => ({ ...x, seite: 1 })), ...sum(baum.r).map((x) => ({ ...x, seite: -1 }))];
  let A2 = 0, A1 = 0, C = 0, fn = null, arg = null, exakt = true;
  for (const g of glieder) {
    const k = ohneKl(g.k);
    const vz = g.s * g.seite;
    if (!enthaelt(k, pred)) {
      if (mitVariable(k)) throw new EingabeFehler('Diese trigonometrische Gleichung kann der Löser nicht umformen.');
      C += vz * wertZahl(k);
      if (!alsPoly(k)) exakt = false;
      continue;
    }
    // koeff · kern
    let kern = k, koeff = 1;
    if (k.t === 'mul') {
      const t = k.a.filter((x) => enthaelt(x, pred));
      if (t.length !== 1) throw new EingabeFehler('Produkte von Winkelfunktionen kann der Löser noch nicht umformen.');
      kern = ohneKl(t[0]);
      for (const x of k.a) if (x !== t[0]) { if (mitVariable(x)) throw new EingabeFehler('Diese trigonometrische Gleichung kann der Löser nicht umformen.'); koeff *= wertZahl(x); }
    } else if (k.t === 'neg') { kern = ohneKl(k.a); koeff = -1; }
    if (!pred(kern)) throw new EingabeFehler('Diese trigonometrische Gleichung kann der Löser nicht umformen.');
    const f = kern.t === 'pow' ? kern.a : kern;
    if (fn && (fn !== f.n || tex(arg) !== tex(f.a))) throw new EingabeFehler('Es dürfen nur gleiche Winkelfunktionen mit gleichem Argument vorkommen.');
    fn = f.n; arg = f.a;
    if (kern.t === 'pow') A2 += vz * koeff; else A1 += vz * koeff;
  }
  const fT = (inner) => `\\${fn}\\left(${inner}\\right)`;
  const argT = tex(ohneKl(arg));
  // Werte für f(u)
  let werte;
  if (!A2) {
    const r = -C / A1;
    schritte.push({ titel: `${fn} allein stellen`, zeilen: ['Alle anderen Glieder auf die andere Seite bringen und durch den Faktor teilen.'], tex: `${fT(argT)} = ${wertTex(r)}` });
    werte = [r];
  } else {
    const Q = new MPoly([{ c: Bruch.ausDezimal(A2), e: { z: 2 } }, { c: Bruch.ausDezimal(A1), e: { z: 1 } }, { c: Bruch.ausDezimal(C), e: {} }]);
    schritte.push({ titel: 'Substitution', zeilen: [`Setze \\(z = ${fT(argT)}\\). Es entsteht eine quadratische Gleichung.`], tex: `${polyTex(Q)} = 0` });
    const r = polynomGleichung({ t: 'gl', l: ausPoly(Q), r: zahl(0) }, { ohneKopf: true, methode: opt.methode });
    schritte.push(...r.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
    werte = (r.loesungen || []).map((l) => l.wert);
    schritte.push({ titel: 'Rücksubstitution', tex: werte.length ? werte.map((w) => `${fT(argT)} = ${wertTex(w)}`).join(' \\quad\\text{oder}\\quad ') : '\\text{keine Lösung}' });
  }
  // Argument u = b·x + c
  const ap = alsPoly(ohneKl(arg));
  if (!ap || ap.grad(v) !== 1) throw new EingabeFehler('Das Argument der Winkelfunktion muss linear sein, z. B. 2x + 1.');
  const b = ap.koef(v, 1);
  const rest = new MPoly(ap.terme.filter((t) => !t.e[v]));
  const cPi = rest.terme.every((t) => Object.keys(t.e).every((x) => x === 'π') && (t.e.π || 0) <= 1);
  const cq = cPi ? rest.terme.reduce((s, t) => (t.e.π ? s.add(t.c) : s), new Bruch(0)) : null;
  const cKonst = cPi ? rest.terme.reduce((s, t) => (!t.e.π ? s.add(t.c) : s), new Bruch(0)) : null;
  const cW = wertZahl(rest.terme.length ? ausPoly(rest) : zahl(0));
  const exaktC = grad ? cPi && !rest.variablen().includes('π') : cPi && cKonst.null;
  // Grundwinkel je Wert
  const PER = fn === 'tan' ? new Bruch(1) : new Bruch(2);
  const perW = PER.wert * Math.PI;
  const winkel = [];
  const zeilen = [];
  const uT = argT === v ? v : `u`;
  for (const r of werte) {
    if (fn !== 'tan' && Math.abs(r) > 1 + 1e-12) { zeilen.push(`\\(${fT(uT)} = ${wertTex(r)}\\) hat keine Lösung, weil ${fn === 'sin' ? 'der Sinus' : 'der Kosinus'} nur Werte von \\(-1\\) bis \\(1\\) annimmt.`); continue; }
    const h = hauptwert(fn, r);
    const hw = fn === 'sin' ? Math.asin(Math.max(-1, Math.min(1, r))) : fn === 'cos' ? Math.acos(Math.max(-1, Math.min(1, r))) : Math.atan(r);
    const umk = `\\${fn}^{-1}\\left(${wertTex(r)}\\right)`;
    let liste;
    if (fn === 'sin') liste = h ? [h, new Bruch(1).sub(h)] : [hw, Math.PI - hw];
    else if (fn === 'cos') liste = h ? [h, h.neg()] : [hw, -hw];
    else liste = h ? [h] : [hw];
    const norm = liste.map((u) => (u instanceof Bruch ? { q: mod(u, PER), w: mod(u, PER).wert * Math.PI } : { q: null, w: ((u % perW) + perW) % perW }));
    const eind = norm.filter((u, i) => norm.findIndex((x) => fast(x.w, u.w)) === i);
    eind.forEach((u) => winkel.push(u));
    const sym = fn === 'sin' ? `zweiter Winkel: \\(${grad ? '180^\\circ' : '\\pi'} - ${uT}_1\\) (Symmetrie am Einheitskreis)` : fn === 'cos' ? `zweiter Winkel: \\(${grad ? '360^\\circ' : '2\\pi'} - ${uT}_1\\) (Symmetrie am Einheitskreis)` : 'der Tangens wiederholt sich schon nach \\(' + (grad ? '180^\\circ' : '\\pi') + '\\)';
    zeilen.push(`\\(${fT(uT)} = ${wertTex(r)}\\): \\(${uT}_1 = ${umk} = ${naeh(h)}${winkelTex(h, hw, grad)}\\)${eind.length > 1 ? `, ${sym}: \\(${uT}_2 = ${naeh(h)}${winkelTex(eind[1].q, eind[1].w, grad)}\\)` : fn === 'tan' ? `, ${sym}` : ''}`);
  }
  if (argT !== v) zeilen.unshift(`Setze \\(u = ${argT}\\).`);
  schritte.push({ titel: 'Grundwinkel bestimmen', zeilen: [h0(grad), ...zeilen], tex: winkel.length ? winkel.map((u, i) => `${uT}_{${i + 1}} ${u.q ? '=' : '\\approx'} ${winkelTex(u.q, u.w, grad)}`).join(',\\quad ') : '\\text{keine Lösung}' });
  if (!winkel.length) return ergebnis(schritte, [], v, baum, grad, opt, null);
  const perT = grad ? `${PER.mul(180).wert}^\\circ` : PER.eq(1) ? '\\pi' : '2\\pi';
  schritte.push({ titel: 'Periode beachten', zeilen: [`${fn === 'tan' ? 'Der Tangens' : fn === 'sin' ? 'Der Sinus' : 'Der Kosinus'} wiederholt sich alle \\(${perT}\\). Deshalb gibt es unendlich viele Lösungen (\\(k \\in \\mathbb{Z}\\)).`], tex: winkel.map((u) => `${uT} ${u.q ? '=' : '\\approx'} ${u.q && u.q.null ? '' : `${winkelTex(u.q, u.w, grad)} + `}k \\cdot ${perT}`).join('\\\\[6pt]') });
  // x = (u − c)/b
  const allg = [];
  const kand = [];
  const exaktX = (u) => u.q && (exaktC || rest.null);
  const bW = b.wert;
  const xVon = (uw) => (grad ? ((uw * 180) / Math.PI - cW) / bW : (uw - cW) / bW);
  const ende = grad ? 360 : 2 * Math.PI;
  for (const u of winkel) {
    const xq = exaktX(u) ? (grad ? null : u.q.sub(cq || new Bruch(0)).div(b)) : null;
    const xGrad = grad && u.q && Number.isInteger(cW) && !rest.variablen().includes('π') ? u.q.mul(180).sub(new Bruch(cW)).div(b) : null;
    const perX = grad ? PER.mul(180).div(b.abs()) : PER.div(b.abs());
    allg.push(`${v} = ${grad ? (xGrad ? `${dezTex(xGrad.wert, 2)}^\\circ` : `${dezTex(xVon(u.w), 2)}^\\circ`) : xq ? winkelTex(xq, null, false) : dezTex(xVon(u.w), 4)} + k \\cdot ${grad ? `${dezTex(perX.wert, 2)}^\\circ` : winkelTex(perX, null, false)}`);
    for (let k = -Math.ceil(Math.abs(bW)) - 3; k <= Math.ceil(Math.abs(bW)) + 3; k++) {
      const uw = u.w + k * perW;
      const x = xVon(uw);
      if (x < -1e-9 || x >= ende - 1e-9) continue;
      let t;
      if (grad) { const d = x; t = fast(d, Math.round(d)) ? `${Math.round(d)}^\\circ` : `${dezTex(d, 2)}^\\circ`; if (!fast(d, Math.round(d))) t = `\\approx ${t}`; }
      else if (xq) { const q = xq.add(PER.div(b).mul(k)); t = winkelTex(q, null, false); }
      else t = `\\approx ${dezTex(x, 4)}`;
      kand.push({ wert: x, tex: t, z: null });
    }
  }
  if (argT !== v) schritte.push({ titel: `Nach ${v} auflösen`, zeilen: [`\\(${argT} = u\\) nach \\(${v}\\) umstellen.`], tex: allg.join('\\\\[6pt]') });
  return ergebnis(schritte, kand, v, baum, grad, opt, allg);
}
const h0 = (grad) => (grad ? 'Mit der Umkehrfunktion (Taschenrechner im Gradmaß) oder dem Einheitskreis:' : 'Mit der Umkehrfunktion (Taschenrechner im Bogenmaß, RAD) oder dem Einheitskreis:');

function ergebnis(schritte, kand, v, baum, grad, opt, allg) {
  const env = (x) => ({ [v]: x, __grad: grad });
  const ok = kand.filter((k) => { try { const l = wertZahl(baum.l, env(k.wert)), r = wertZahl(baum.r, env(k.wert)); return Number.isFinite(l) && Number.isFinite(r) && Math.abs(l - r) < 1e-7 * Math.max(1, Math.abs(l)); } catch { return false; } });
  const sortiert = ok.sort((a, b) => a.wert - b.wert).filter((x, i, l) => i === 0 || !fast(x.wert, l[i - 1].wert));
  const iv = grad ? '\\left[0^\\circ;\\,360^\\circ\\right[' : '\\left[0;\\,2\\pi\\right[';
  if (opt.bereich === 'alle' && allg) {
    return { schritte, typ: 'trigonometrisch', merk: 'trig', variable: v, loesungen: [], art: allg.length ? 'unendlich' : 'keine', text: 'Alle Lösungen', tex: allg.length ? `\\begin{gathered}${allg.join('\\\\[6pt]')}\\\\[6pt] k \\in \\mathbb{Z}\\end{gathered}` : '\\mathbb{L} = \\{\\,\\}' };
  }
  if (sortiert.length) schritte.push({ titel: 'Lösungen im Intervall', zeilen: [`Alle Lösungen mit \\(${v} \\in ${iv}\\) heraussuchen (k = 0, 1, …).`], tex: sortiert.map((x, i) => `${v}_{${i + 1}} ${x.tex.startsWith('\\approx') ? '' : '='} ${x.tex}`).join(',\\quad ') });
  return {
    schritte, typ: 'trigonometrisch', merk: 'trig', variable: v, loesungen: sortiert,
    art: sortiert.length ? 'eindeutig' : 'keine',
    text: sortiert.length ? `Lösungen in ${grad ? '[0°; 360°[' : '[0; 2π['}` : 'Keine Lösung',
    tex: sortiert.length ? `\\mathbb{L} = \\{${sortiert.map((x) => x.tex).join(';\\ ')}\\}` : '\\mathbb{L} = \\{\\,\\}',
  };
}

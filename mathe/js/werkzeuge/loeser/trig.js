// Trigonometrische Gleichungen: Grundwinkel (exakt bei Standardwerten), Symmetrie, Periode, Lösungen im Intervall

import { Bruch } from '../../core/bruch.js';
import { MPoly, alsPoly, ausPoly, tex, polyTex, zahl, mitVariable, wertZahl, enthaelt, kinder } from '../../core/symbolik.js';
import { dezTex } from '../gemeinsam.js';
import { nullstellenNumerisch } from '../../core/loesen.js';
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

// kommt die Variable nur innerhalb von sin, cos, tan vor? (dann wiederholen sich die Lösungen)
export function nurImWinkel(k) {
  if (IST_TRIG(k)) return true;
  if (k.t === 'v') return k.n === 'π' || k.n === 'e';
  if (k.t === 'mono') return Object.keys(k.e).every((x) => !k.e[x] || x === 'π' || x === 'e');
  return kinder(k).every(nurImWinkel);
}

// Lösungen numerisch im Bereich [0; 2π[ bzw. [0°; 360°[
function trigNaeherung(baum, v, schritte, opt) {
  const grad = opt.winkel === 'grad';
  if (!nurImWinkel(baum)) throw new NichtPeriodisch();
  const ende = grad ? 360 : 2 * Math.PI;
  const f = (x) => wertZahl(baum.l, { [v]: x, __grad: grad }) - wertZahl(baum.r, { [v]: x, __grad: grad });
  const N = 3600, werte = [];
  for (let i = 0; i < N; i++) werte.push(f((ende * (i + 0.5)) / N));
  const da = werte.filter(Number.isFinite);
  const iv = grad ? '\\left[0^\\circ;\\,360^\\circ\\right[' : '\\left[0;\\,2\\pi\\right[';
  if (da.length && da.every((y) => Math.abs(y) < 1e-9)) {
    schritte.push({ titel: 'Beide Seiten sind immer gleich', zeilen: ['Die Gleichung ist eine Identität: Sie stimmt für jede Zahl, für die beide Seiten erklärt sind.'] });
    return { schritte, typ: 'trigonometrisch', merk: 'trig', variable: v, loesungen: [], art: 'unendlich', text: 'Allgemeingültig', tex: '\\mathbb{L} = \\mathbb{R}' };
  }
  const roh = nullstellenNumerisch(f, -ende / 360, ende * (1 + 1 / 360), 36200);
  // Berührstellen ohne Vorzeichenwechsel: kleinste Beträge genau eingrenzen
  const d = ende / 3600;
  for (let i = 0; i <= 3600; i++) {
    const x = d * i, y = Math.abs(f(x));
    if (y < 1e-9) roh.push(x);
    else if (y < 0.01 && y <= Math.abs(f(x - d)) && y <= Math.abs(f(x + d))) {
      let lo = x - d, hi = x + d;
      for (let k = 0; k < 80; k++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) hi = m2; else lo = m1; }
      if (Math.abs(f(lo)) < 1e-9) roh.push(lo);
    }
  }
  const kand = roh.filter((x) => Math.abs(f(x)) < 1e-6 && x > -1e-9 && x < ende - 1e-7).sort((a, b) => a - b)
    .filter((x, i, l) => i === 0 || Math.abs(x - l[i - 1]) > 1e-5)
    .map((x) => {
      const q = grad ? null : bruchNah(x / Math.PI);
      const t = grad ? (Math.abs(x - Math.round(x)) < 1e-6 ? `${Math.round(x)}^\\circ` : `\\approx ${dezTex(x, 2)}^\\circ`) : q ? winkelTex(q, null, false) : `\\approx ${dezTex(x, 4)}`;
      return { wert: x, tex: t, z: null };
    });
  schritte.push({ titel: 'Näherungsweise lösen', zeilen: ['Diese Gleichung lässt sich nicht einfach auf eine einzige Winkelfunktion umformen.', `Deshalb werden die Stellen im Bereich \\(${iv}\\) gesucht, an denen beide Seiten gleich sind.`], tex: kand.length ? kand.map((k, i) => `${v}_{${i + 1}} ${k.tex.startsWith('\\approx') ? '' : '='} ${k.tex}`).join(',\\quad ') : '\\text{keine Lösung}' });
  return ergebnis(schritte, kand, v, baum, grad, { ...opt, bereich: 'intervall' }, null);
}
const bruchNah = (x) => { for (let n = 1; n <= 12; n++) if (Math.abs(x * n - Math.round(x * n)) < 1e-6) return new Bruch(Math.round(x * n), n); return null; };
export class NichtPeriodisch extends Error {}

// Produkt = 0: jeden Faktor einzeln lösen
function trigProdukt(baum, v, schritte, opt) {
  const null0 = (k) => ohneKl(k).t === 'z' && ohneKl(k).b.null;
  let p = null0(baum.r) ? ohneKl(baum.l) : null0(baum.l) ? ohneKl(baum.r) : null;
  while (p && (p.t === 'neg' || (p.t === 'add' && p.a.length === 1))) p = ohneKl(p.t === 'neg' ? p.a : p.a[0].k);
  if (!p || p.t !== 'mul') return null;
  const faktoren = p.a.filter(mitVariable);
  if (faktoren.length < 2 || !faktoren.every((x) => IST_TRIG(ohneKl(x)) || nurImWinkel(x) || alsPoly(x))) return null;
  const grad = opt.winkel === 'grad';
  const periodisch = faktoren.every(nurImWinkel);
  const kand = [], allg = [];
  schritte.push({ titel: 'Satz vom Nullprodukt', zeilen: ['Ein Produkt ist genau dann 0, wenn einer der Faktoren 0 ist. Jeder Faktor wird einzeln gleich 0 gesetzt.'], tex: faktoren.map((x) => `${tex(ohneKl(x))} = 0`).join(' \\quad\\text{oder}\\quad ') });
  for (const x of faktoren) {
    const g = { t: 'gl', l: ohneKl(x), r: zahl(0) };
    if (enthaelt(x, IST_TRIG)) {
      const r = trigGl(g, v, [], { ...opt, sammeln: allg });
      schritte.push(...r.schritte);
      const ende = grad ? 360 : 2 * Math.PI;
      if (r.art === 'unendlich' && opt.bereich !== 'alle') return null;
      kand.push(...(r.kandidaten || []).filter((k) => k.wert < ende));
    } else {
      const r = polynomGleichung(g, { ohneKopf: true, methode: opt.methode });
      schritte.push(...r.schritte.filter((s) => s.titel !== 'Grundmenge prüfen'));
      const ende = grad ? 360 : 2 * Math.PI;
      for (const l of r.loesungen || []) {
        allg.push(`${v} = ${l.tex}`);
        if (l.wert >= -1e-9 && l.wert < ende) kand.push({ wert: l.wert, tex: l.tex, z: l.z });
      }
    }
  }
  return ergebnis(schritte, kand, v, baum, grad, periodisch ? opt : { ...opt, bereich: 'intervall' }, allg);
}

export function trigGl(baum, v, schritte, opt) {
  const grad = opt.winkel === 'grad';
  const prod = trigProdukt(baum, v, [...schritte], opt);
  if (prod) return prod;
  const pred = (k) => IST_TRIG(k) || (k.t === 'pow' && IST_TRIG(k.a) && k.b.t === 'z' && k.b.b.eq(2));
  // Summanden sammeln
  const sum = (k) => { k = ohneKl(k); return k.t === 'add' ? k.a : [{ s: 1, k }]; };
  const glieder = [...sum(baum.l).map((x) => ({ ...x, seite: 1 })), ...sum(baum.r).map((x) => ({ ...x, seite: -1 }))];
  const K = {}; // Koeffizienten je Funktion: [linear, quadratisch]
  let C = 0, arg = null;
  for (const g of glieder) {
    const k = ohneKl(g.k);
    const vz = g.s * g.seite;
    if (!enthaelt(k, pred)) {
      if (mitVariable(k)) return trigNaeherung(baum, v, schritte, opt);
      C += vz * wertZahl(k, { __grad: grad });
      continue;
    }
    // koeff · kern
    let kern = k, koeff = 1;
    if (k.t === 'mul') {
      const t = k.a.filter((x) => enthaelt(x, pred));
      if (t.length !== 1 || k.a.some((x) => x !== t[0] && mitVariable(x))) return trigNaeherung(baum, v, schritte, opt);
      kern = ohneKl(t[0]);
      for (const x of k.a) if (x !== t[0]) koeff *= wertZahl(x);
    } else if (k.t === 'neg') { kern = ohneKl(k.a); koeff = -1; }
    else if (k.t === 'div' && !mitVariable(k.n)) { kern = ohneKl(k.z); koeff = 1 / wertZahl(k.n); }
    if (!pred(kern)) return trigNaeherung(baum, v, schritte, opt);
    const f = kern.t === 'pow' ? kern.a : kern;
    if (arg && tex(ohneKl(arg)) !== tex(ohneKl(f.a))) return trigNaeherung(baum, v, schritte, opt);
    arg = f.a;
    (K[f.n] ||= [0, 0])[kern.t === 'pow' ? 1 : 0] += vz * koeff;
  }
  for (const n of Object.keys(K)) if (Math.abs(K[n][0]) < 1e-12 && Math.abs(K[n][1]) < 1e-12) delete K[n];
  const argT = tex(ohneKl(arg));
  const winkelName = (n) => `\\${n}\\left(${argT}\\right)`;
  // Sinus und Kosinus gemischt
  if (K.sin && K.cos && !K.tan) {
    const tausche = !K.sin[0] ? ['sin', 'cos'] : !K.cos[0] ? ['cos', 'sin'] : null;
    if (tausche && K[tausche[0]][1]) {
      const [weg, bleibt] = tausche, q = K[weg][1];
      K[bleibt][1] -= q; C += q; delete K[weg];
      schritte.push({ titel: 'Trigonometrischer Pythagoras', zeilen: [`Aus \\(\\sin^2 + \\cos^2 = 1\\) folgt \\(\\${weg}^2\\left(${argT}\\right) = 1 - \\${bleibt}^2\\left(${argT}\\right)\\). Danach kommt nur noch eine Winkelfunktion vor.`] });
      if (!K[bleibt][0] && !K[bleibt][1]) delete K[bleibt];
    } else if (!K.sin[1] && !K.cos[1] && Math.abs(C) < 1e-12) {
      const t = -K.cos[0] / K.sin[0];
      schritte.push({ titel: 'Durch den Kosinus teilen', zeilen: [`Ist \\(${winkelName('cos')} = 0\\), dann ist der Sinus nicht 0. Also darf man durch \\(${winkelName('cos')}\\) teilen. Dabei ist \\(\\frac{\\sin}{\\cos} = \\tan\\).`], tex: `${winkelName('tan')} = ${wertTex(t)}` });
      delete K.sin; delete K.cos; K.tan = [1, 0]; C = -t;
    } else return trigNaeherung(baum, v, schritte, opt);
  }
  const namen = Object.keys(K);
  if (!namen.length) {
    const wahr = Math.abs(C) < 1e-9;
    schritte.push({ titel: 'Die Variable fällt weg', zeilen: [wahr ? 'Es bleibt eine wahre Aussage. Jede Zahl ist eine Lösung.' : 'Es bleibt eine falsche Aussage. Keine Zahl ist eine Lösung.'] });
    return { schritte, typ: 'trigonometrisch', merk: 'trig', variable: v, loesungen: [], art: wahr ? 'unendlich' : 'keine', text: wahr ? 'Allgemeingültig' : 'Keine Lösung', tex: wahr ? '\\mathbb{L} = \\mathbb{R}' : '\\mathbb{L} = \\{\\,\\}' };
  }
  if (namen.length > 1) return trigNaeherung(baum, v, schritte, opt);
  const fn = namen[0];
  const [A1, A2] = K[fn];
  const fT = (inner) => `\\${fn}\\left(${inner}\\right)`;
  // Werte für f(u)
  let werte;
  if (!A2) {
    const r = -C / A1;
    schritte.push({ titel: `${fn} allein stellen`, zeilen: ['Alle anderen Glieder auf die andere Seite bringen und durch den Faktor teilen.'], tex: `${fT(argT)} = ${wertTex(r)}` });
    werte = [r];
  } else {
    const zahlVon = (x) => { for (let n = 1; n <= 24; n++) if (Math.abs(x * n - Math.round(x * n)) < 1e-10) return new Bruch(Math.round(x * n), n); return Bruch.ausDezimal(Number(x.toFixed(9))); };
    const Q = new MPoly([{ c: zahlVon(A2), e: { z: 2 } }, { c: zahlVon(A1), e: { z: 1 } }, { c: zahlVon(C), e: {} }]);
    schritte.push({ titel: 'Substitution', zeilen: [`Setze \\(z = ${fT(argT)}\\). Es entsteht eine quadratische Gleichung.`], tex: `${polyTex(Q)} = 0` });
    const r = polynomGleichung({ t: 'gl', l: ausPoly(Q), r: zahl(0) }, { ohneKopf: true, methode: opt.methode });
    schritte.push(...r.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
    werte = (r.loesungen || []).map((l) => l.wert);
    schritte.push({ titel: 'Rücksubstitution', tex: werte.length ? werte.map((w) => `${fT(argT)} = ${wertTex(w)}`).join(' \\quad\\text{oder}\\quad ') : '\\text{keine Lösung}' });
  }
  // Argument u = b·x + c, wobei b auch ein Vielfaches von π sein darf
  const ap = alsPoly(ohneKl(arg));
  const mitV = ap ? ap.terme.filter((t) => t.e[v]) : [];
  const piB = mitV.length === 1 && mitV[0].e.π === 1 && mitV[0].e[v] === 1 && Object.keys(mitV[0].e).length === 2;
  if (!ap || mitV.length !== 1 || mitV[0].e[v] !== 1 || (!piB && Object.keys(mitV[0].e).length !== 1) || (piB && grad)) return trigNaeherung(baum, v, schritte, opt);
  const b = mitV[0].c;
  const bW = piB ? b.wert * Math.PI : b.wert;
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
  const xVon = (uw) => (grad ? ((uw * 180) / Math.PI - cW) / bW : (uw - cW) / bW);
  const ende = grad ? 360 : 2 * Math.PI;
  for (const u of winkel) {
    const xq = exaktX(u) ? (grad ? null : u.q.sub(cq || new Bruch(0)).div(b)) : null;
    const xGrad = grad && u.q && Number.isInteger(cW) && !rest.variablen().includes('π') ? u.q.mul(180).sub(new Bruch(cW)).div(b) : null;
    const perX = grad ? PER.mul(180).div(b.abs()) : PER.div(b.abs());
    const perTex = piB ? perX.tex() : grad ? `${dezTex(perX.wert, 2)}^\\circ` : winkelTex(perX, null, false);
    const startPi = piB && xq ? xq.tex() : null;
    allg.push(`${v} = ${startPi ?? (grad ? (xGrad ? `${dezTex(xGrad.wert, 2)}^\\circ` : `${dezTex(xVon(u.w), 2)}^\\circ`) : !piB && xq ? winkelTex(xq, null, false) : dezTex(xVon(u.w), 4))} + k \\cdot ${perTex}`);
    const cR = grad ? (cW * Math.PI) / 180 : cW;
    const uMin = Math.min(cR, cR + bW * 2 * Math.PI), uMax = Math.max(cR, cR + bW * 2 * Math.PI);
    const kMin = Math.floor((uMin - u.w) / perW) - 1, kMax = Math.min(Math.ceil((uMax - u.w) / perW) + 1, kMin + 400);
    for (let k = kMin; k <= kMax; k++) {
      const uw = u.w + k * perW;
      const x = xVon(uw);
      if (x < -1e-9 || x >= ende - 1e-9) continue;
      let t;
      if (grad) { const d = x; t = fast(d, Math.round(d)) ? `${Math.round(d)}^\\circ` : `${dezTex(d, 2)}^\\circ`; if (!fast(d, Math.round(d))) t = `\\approx ${t}`; }
      else if (xq) { const q = xq.add(PER.div(b).mul(k)); t = piB ? q.tex() : winkelTex(q, null, false); }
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
  if (allg && opt.sammeln) opt.sammeln.push(...allg);
  if (opt.bereich === 'alle' && allg) {
    allg = [...new Set(allg)];
    return { schritte, kandidaten: sortiert, typ: 'trigonometrisch', merk: 'trig', variable: v, loesungen: [], art: allg.length ? 'unendlich' : 'keine', text: 'Alle Lösungen', tex: allg.length ? `\\begin{gathered}${allg.join('\\\\[6pt]')}\\\\[6pt] k \\in \\mathbb{Z}\\end{gathered}` : '\\mathbb{L} = \\{\\,\\}' };
  }
  if (sortiert.length) schritte.push({ titel: 'Lösungen im Intervall', zeilen: [`Alle Lösungen mit \\(${v} \\in ${iv}\\) heraussuchen (k = 0, 1, …).`], tex: sortiert.map((x, i) => `${v}_{${i + 1}} ${x.tex.startsWith('\\approx') ? '' : '='} ${x.tex}`).join(',\\quad ') });
  return {
    schritte, typ: 'trigonometrisch', merk: 'trig', variable: v, loesungen: sortiert, kandidaten: sortiert,
    art: sortiert.length ? 'eindeutig' : 'keine',
    text: sortiert.length ? `Lösungen in ${grad ? '[0°; 360°[' : '[0; 2π['}` : 'Keine Lösung',
    tex: sortiert.length ? `\\mathbb{L} = \\{${sortiert.map((x) => x.tex).join(';\\ ')}\\}` : '\\mathbb{L} = \\{\\,\\}',
  };
}

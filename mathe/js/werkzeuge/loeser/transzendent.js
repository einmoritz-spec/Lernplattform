// Wurzel-, Betrags-, Exponential- und Logarithmusgleichungen – mit Näherungsverfahren als Rückfall

import { Bruch } from '../../core/bruch.js';
import { MPoly, alsPoly, ausPoly, tex, polyTex, zahl, einsetzen, echteVariablen, enthaelt, mitVariable, wertZahl, EingabeFehler } from '../../core/symbolik.js';
import { nullstellenNumerisch } from '../../core/loesen.js';
import { dezTex } from '../gemeinsam.js';
import { polynomGleichung, loeseGleichung, GRUNDMENGEN } from './gleichung.js';
import { ordinal } from './polygleichung.js';
import { trigGl, IST_TRIG } from './trig.js';

// ---------- Erkennen ----------
const istFn = (n) => (k) => k.t === 'fn' && n.includes(k.n) && mitVariable(k.a);
const IST = {
  wurzel: istFn(['sqrt']),
  betrag: istFn(['abs']),
  log: istFn(['ln', 'lg', 'log']),
  exp: (k) => k.t === 'pow' && !mitVariable(k.a) && mitVariable(k.b),
  trig: (k) => IST_TRIG(k),
};
export const istTranszendent = (baum) => Object.values(IST).some((p) => enthaelt(baum, p)) || enthaelt(baum, (k) => k.t === 'pow' && mitVariable(k.b));

// ---------- Hilfen ----------
const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);
const summanden = (k) => { k = ohneKl(k); return k.t === 'add' ? k.a : [{ s: 1, k }]; };
const summe = (liste) => (!liste.length ? zahl(0) : liste.length === 1 && liste[0].s === 1 ? liste[0].k : { t: 'add', a: liste.map((x) => ({ s: x.s, k: x.k.t === 'add' ? { t: 'kl', a: x.k } : x.k })) });
const kl = (k) => (k.t === 'add' ? { t: 'kl', a: k } : k);
const gl = (l, r) => `${tex(l)} = ${tex(r)}`;
const fast = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const klar = (t) => t.replace(/\\left|\\right/g, '').replace(/\^\{(\d+)\}/g, '^$1').replace(/\\cdot/g, '·').replace(/\\/g, '');
const zahlTex = (w) => (fast(w, Math.round(w * 1e4) / 1e4) ? dezTex(w, 4) : `\\approx ${dezTex(w, 4)}`);
const gleichTex = (w) => (fast(w, Math.round(w * 1e4) / 1e4) ? `= ${dezTex(w, 4)}` : `\\approx ${dezTex(w, 4)}`);

// Summand → { koeff: MPoly, kern } (kern erfüllt pred) oder null
function zerlegeSummand(k, pred) {
  k = ohneKl(k);
  if (pred(k)) return { koeff: MPoly.zahl(new Bruch(1)), kern: k };
  if (k.t === 'neg') { const r = zerlegeSummand(k.a, pred); return r && { ...r, koeff: r.koeff.neg() }; }
  if (k.t === 'mul') {
    const treffer = k.a.filter((x) => enthaelt(x, pred));
    if (treffer.length !== 1 || !pred(ohneKl(treffer[0]))) return null;
    let koeff = MPoly.zahl(new Bruch(1));
    for (const x of k.a) if (x !== treffer[0]) { const p = alsPoly(x); if (!p) return null; koeff = koeff.mul(p); }
    return { koeff, kern: ohneKl(treffer[0]) };
  }
  return null;
}

// Gleichung als: Σ koeff·kern (links) = rest; liefert Kern-Glieder je Seite und den Rest
function sortiere(L, R, pred) {
  const sl = summanden(L), sr = summanden(R);
  const teile = (liste, seite) => liste.map((x) => ({ ...x, seite, z: enthaelt(x.k, pred) ? zerlegeSummand(x.k, pred) : null }));
  const alle = [...teile(sl, 'l'), ...teile(sr, 'r')];
  if (alle.some((x) => enthaelt(x.k, pred) && !x.z)) return null;
  return { alle, kern: alle.filter((x) => x.z), sonst: alle.filter((x) => !x.z) };
}
// Rest (alles ohne Kern) auf die rechte Seite: Polynom oder null
function restPoly(sonst) {
  let p = new MPoly();
  for (const x of sonst) { const q = alsPoly(x.k); if (!q) return null; const sg = x.seite === 'r' ? x.s : -x.s; p = sg > 0 ? p.add(q) : p.sub(q); }
  return p;
}

const BASIS = (k) => (k.t === 'v' && k.n === 'e' ? 'e' : k.t === 'z' ? k.b : alsPoly(k)?.konstant ? alsPoly(k).wert : null);
const logTex = (basis, arg) => (basis === 'e' ? `\\ln\\left(${arg}\\right)` : basis.eq?.(10) ? `\\lg\\left(${arg}\\right)` : `\\log_{${basis.tex()}}\\left(${arg}\\right)`);
const basisWert = (b) => (b === 'e' ? Math.E : b.wert);
const basisTex = (b) => (b === 'e' ? '\\mathrm{e}' : b.vz < 0 || !b.ganz ? `\\left(${b.tex()}\\right)` : b.tex());

// rationales m mit b^m = r
function potenzVon(b, r) {
  if (b === 'e') return r.eq(1) ? new Bruch(0) : null;
  if (b.null || b.eq(1) || b.vz < 0 || r.vz <= 0) return null;
  for (let q = 1; q <= 6; q++) {
    let rq; try { rq = r.pow(q); } catch { continue; }
    if (!Number.isSafeInteger(rq.z) || !Number.isSafeInteger(rq.n)) continue;
    for (let p = -40; p <= 40; p++) {
      const m = Math.abs(p);
      if (m * Math.log2(Math.max(b.z, b.n, 2)) > 50) continue;
      let bp = b.pow(m);
      if (p < 0) bp = new Bruch(1).div(bp);
      if (bp.eq(rq)) return new Bruch(p, q);
    }
  }
  return null;
}

// f(x) = wert lösen; wert = { b: Bruch | null, w: Zahl, t: TeX }
function loeseNach(f, wert, v, schritte, methode) {
  if (wert.b) {
    const r = polynomGleichung({ t: 'gl', l: f, r: zahl(wert.b) }, { ohneKopf: true, methode });
    schritte.push(...r.schritte.filter((s) => s.titel !== 'Grundmenge prüfen'));
    return r.allgemein ? null : r.loesungen || [];
  }
  const p = alsPoly(f);
  if (!p) throw new EingabeFehler('Diese Gleichung kann der Löser nicht nach der Variablen auflösen.');
  const g = p.grad(v);
  if (g === 1) {
    const a = p.koef(v, 1), c = p.koef(v, 0);
    let zt = wert.t;
    if (!c.null) zt = `${zt} ${c.vz > 0 ? '-' : '+'} ${c.abs().tex()}`;
    const t = a.eq(1) ? zt : a.eq(-1) ? (c.null ? `-${zt}` : `-\\left(${zt}\\right)`) : `\\frac{${zt}}{${a.tex()}}`;
    const x = (wert.w - c.wert) / a.wert;
    if (!c.null || !a.eq(1)) schritte.push({ titel: `Nach ${v} auflösen`, zeilen: [`Wie bei einer linearen Gleichung: Zahl abziehen, durch den Faktor teilen.`], tex: `${v} = ${t} \\approx ${dezTex(x, 4)}` });
    return [{ z: null, wert: x, tex: t, naeh: dezTex(x, 4) }];
  }
  // höherer Grad mit Kommazahl: näherungsweise
  const fn = (x) => p.auswerten({ [v]: x }) - wert.w;
  const ns = nullstellenNumerisch(fn, -1000, 1000, 400000);
  schritte.push({ titel: 'Näherungsweise lösen', zeilen: ['Die rechte Seite ist keine rationale Zahl – die Lösungen werden näherungsweise bestimmt.'], tex: ns.length ? ns.map((x, i) => `${v}_{${i + 1}} \\approx ${dezTex(x, 4)}`).join(',\\quad ') : '\\text{keine Lösung}' });
  return ns.map((x) => ({ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` }));
}

// ---------- Abschluss mit Probe ----------
function fertig(schritte, kand, v, baum, { typ, merk, grund = 'R', probePflicht = false, bedingung = null }) {
  const env = (x) => ({ [v]: x });
  const pruefe = (x) => { try { const l = wertZahl(baum.l, env(x)), r = wertZahl(baum.r, env(x)); return { l, r, ok: Number.isFinite(l) && Number.isFinite(r) && fast(l, r) }; } catch { return { l: NaN, r: NaN, ok: false }; } };
  kand = kand.filter((x, i, a) => a.findIndex((y) => fast(y.wert, x.wert)) === i).sort((a, b) => a.wert - b.wert);
  const probe = kand.map((k) => {
    const p = pruefe(k.wert);
    const exakt = k.z && k.z.rational;
    const wTex = (seite, w) => (Number.isFinite(w) ? `${exakt ? `${tex(einsetzen(seite, v, zahl(k.z.r)))} ` : ''}${gleichTex(w)}` : '\\text{nicht definiert}');
    return { kand: k, ok: p.ok, wertTex: `${k.tex}${k.naeh && !k.tex.includes('approx') ? ` \\approx ${k.naeh}` : ''}`, links: wTex(baum.l, p.l), rechts: wTex(baum.r, p.r) };
  });
  const raus = probe.filter((p) => !p.ok);
  if (probePflicht && kand.length) {
    schritte.push({ titel: 'Probe', zeilen: [bedingung || 'Jeden gefundenen Wert in die ursprüngliche Gleichung einsetzen.', ...probe.map((p) => `\\(${v} = ${p.kand.tex}\\): ${p.ok ? 'stimmt ✓' : 'stimmt nicht – keine Lösung (Scheinlösung)'}`)] });
  } else if (raus.length) {
    schritte.push({ titel: 'Probe', zeilen: raus.map((p) => `\\(${v} = ${p.kand.tex}\\) erfüllt die Gleichung nicht und fällt weg.`) });
  }
  let drin = probe.filter((p) => p.ok).map((p) => p.kand);
  if (grund !== 'R') {
    const ok = (k) => (grund === 'Q' ? k.z?.rational : k.z?.rational && k.z.r.ganz && (grund === 'Z' || k.wert >= 0));
    const vorher = drin.length;
    drin = drin.filter(ok);
    if (drin.length < vorher) schritte.push({ titel: 'Grundmenge prüfen', zeilen: [`Nur Lösungen aus \\(${GRUNDMENGEN[grund]}\\) zählen.`] });
  }
  return {
    schritte, typ, merk, variable: v, loesungen: drin,
    art: drin.length ? 'eindeutig' : 'keine',
    text: drin.length === 0 ? 'Keine Lösung' : drin.length === 1 ? 'Eine Lösung' : `${drin.length} Lösungen`,
    tex: drin.length ? `\\mathbb{L} = \\{${drin.map((k) => k.tex).join(';\\ ')}\\}` : '\\mathbb{L} = \\{\\,\\}',
    probe: probe.filter((p) => p.ok).map((p) => ({ wertTex: p.wertTex, links: p.links, rechts: p.rechts, ok: true })),
  };
}

// ---------- Einstieg ----------
export function loeseTranszendent(baum, opt = {}) {
  const vars = echteVariablen(baum);
  if (vars.length !== 1) throw new EingabeFehler('Bitte nur eine Variable verwenden.');
  const v = vars[0];
  const arten = Object.keys(IST).filter((k) => enthaelt(baum, IST[k]));
  const schritte = [{ titel: 'Gleichung', tex: gl(baum.l, baum.r) }];
  try {
    if (arten.length === 1) {
      if (arten[0] === 'wurzel') return wurzelGl(baum, v, schritte, opt);
      if (arten[0] === 'betrag') return betragGl(baum, v, schritte, opt);
      if (arten[0] === 'exp') return expGl(baum, v, schritte, opt);
      if (arten[0] === 'log') return logGl(baum, v, schritte, opt);
      if (arten[0] === 'trig') return trigGl(baum, v, schritte, opt);
    }
    throw new NichtUmformbar();
  } catch (e) {
    if (!(e instanceof NichtUmformbar)) throw e;
    return naeherung(baum, v, [schritte[0]], opt);
  }
}
class NichtUmformbar extends Error {}

// ---------- Näherung ----------
function naeherung(baum, v, schritte, opt) {
  const f = (x) => { const l = wertZahl(baum.l, { [v]: x }), r = wertZahl(baum.r, { [v]: x }); return l - r; };
  let ns = nullstellenNumerisch(f, -100, 100, 200000);
  // Berührstellen: kleine |f| ohne Vorzeichenwechsel
  for (let x = -100; x <= 100; x += 0.01) {
    const a = Math.abs(f(x - 0.01)), b = Math.abs(f(x)), c = Math.abs(f(x + 0.01));
    if (b < a && b < c && b < 1e-3) {
      let lo = x - 0.01, hi = x + 0.01;
      for (let i = 0; i < 80; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) hi = m2; else lo = m1; }
      const m = (lo + hi) / 2;
      if (Math.abs(f(m)) < 1e-9 && !ns.some((y) => Math.abs(y - m) < 1e-6)) ns.push(m);
    }
  }
  ns = ns.filter((x) => Number.isFinite(f(x))).sort((a, b) => a - b);
  schritte.push({ titel: 'Näherungsweise lösen', zeilen: ['Diese Gleichung lässt sich mit Umformungen nicht nach der Variablen auflösen.', 'Mit dem Halbierungsverfahren werden Stellen gesucht, an denen beide Seiten gleich sind (zwischen −100 und 100).'], tex: ns.length ? ns.map((x, i) => `${v}_{${i + 1}} \\approx ${dezTex(x, 4)}`).join(',\\quad ') : '\\text{keine Lösung gefunden}' });
  return fertig(schritte, ns.map((x) => ({ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` })), v, baum, { typ: 'naeherung', merk: 'naeherung' });
}

// ---------- Wurzelgleichungen ----------
function wurzelGl(baum, v, schritte, opt) {
  const kand = wurzelRek(baum.l, baum.r, v, schritte, opt, 0);
  return fertig(schritte, kand, v, baum, { typ: 'wurzelgleichung', merk: 'wurzelgl', grund: opt.grund, probePflicht: true, bedingung: 'Quadrieren ist keine Äquivalenzumformung – dabei können Scheinlösungen entstehen. Deshalb jeden Wert in die ursprüngliche Gleichung einsetzen:' });
}

function wurzelRek(L, R, v, schritte, opt, tiefe) {
  if (tiefe > 3) throw new NichtUmformbar();
  const s = sortiere(L, R, IST.wurzel);
  if (!s || !s.kern.length) {
    const r = polynomGleichung({ t: 'gl', l: L, r: R }, { ohneKopf: true, methode: opt.methode });
    schritte.push(...r.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
    return r.loesungen || [];
  }
  // eine Wurzel isolieren (bevorzugt links), höchstens eine zweite darf auf der anderen Seite stehen
  const wahl = s.kern.find((x) => x.seite === 'l') || s.kern[0];
  const andere = s.kern.filter((x) => x !== wahl);
  if (andere.some((x) => x.seite === wahl.seite) || andere.length > 1) throw new NichtUmformbar();
  const flip = wahl.seite === 'r';
  const sg = (x) => ((x.seite === wahl.seite) ? -x.s : x.s);
  // Rest: Polynom + evtl. eine Wurzel
  let P = new MPoly();
  for (const x of s.sonst) { const q = alsPoly(x.k); if (!q) throw new NichtUmformbar(); P = sg(x) > 0 ? P.add(q) : P.sub(q); }
  const kWahl = wahl.z.koeff.skal(new Bruch(wahl.s));
  const links = kWahl.konstant && kWahl.wert.eq(1) ? wahl.z.kern : kWahl.konstant && kWahl.wert.eq(-1) ? { t: 'add', a: [{ s: -1, k: wahl.z.kern }] } : { t: 'mul', a: [kl(ausPoly(kWahl)), wahl.z.kern] };
  let rechtsTex, rechtsQuadrat, zeile;
  if (!andere.length) {
    const rk = ausPoly(P);
    rechtsTex = tex(rk);
    rechtsQuadrat = P.terme.length > 1 ? { t: 'pow', a: kl(rk), b: zahl(2) } : P.terme.length ? { t: 'pow', a: rk.t === 'add' ? kl(rk) : rk, b: zahl(2) } : zahl(0);
    if (P.terme.length === 1 && rk.t === 'add') rechtsQuadrat = { t: 'pow', a: { t: 'kl', a: rk }, b: zahl(2) };
  } else {
    const o = andere[0];
    const c = o.z.koeff.skal(new Bruch(sg(o)));
    if (!c.konstant) throw new NichtUmformbar();
    const cw = c.wert, B = ohneKl(o.z.kern.a);
    const wTex = `${cw.eq(1) ? '' : cw.eq(-1) ? '-' : cw.tex()}${tex(o.z.kern)}`;
    rechtsTex = P.null ? wTex : `${polyTex(P)} ${wTex.startsWith('-') ? '- ' + wTex.slice(1) : '+ ' + wTex}`;
    // (P + c√B)² = P² + 2cP√B + c²B
    const teile = [];
    if (!P.null) teile.push({ s: 1, k: P.terme.length > 1 ? { t: 'pow', a: kl(ausPoly(P)), b: zahl(2) } : ausPoly(P.mul(P)) });
    if (!P.null) teile.push({ s: 1, k: P.konstant ? { t: 'mul', a: [zahl(cw.mul(2).mul(P.wert)), o.z.kern] } : { t: 'mul', a: [zahl(cw.mul(2)), kl(ausPoly(P)), o.z.kern] } });
    teile.push({ s: 1, k: cw.mul(cw).eq(1) ? kl(B) : { t: 'mul', a: [zahl(cw.mul(cw)), kl(B)] } });
    rechtsQuadrat = summe(teile);
    zeile = 'Rechts mit der binomischen Formel quadrieren: \\((a+b)^2 = a^2 + 2ab + b^2\\), dabei ist \\((\\sqrt{B})^2 = B\\).';
  }
  const istAllein = s.kern.length === 1 && s.sonst.every((x) => x.seite !== wahl.seite) && !flip && wahl.s === 1;
  if (!istAllein) schritte.push({ titel: 'Wurzel allein stellen', zeilen: ['Die Wurzel kommt allein auf eine Seite, alles andere auf die andere.'], tex: `${tex(links)} = ${rechtsTex}` });
  const A = ohneKl(wahl.z.kern.a);
  const L2 = kWahl.konstant && kWahl.wert.abs().eq(1) ? A : { t: 'mul', a: [{ t: 'pow', a: kl(ausPoly(kWahl)), b: zahl(2) }, kl(A)] };
  schritte.push({ titel: 'Quadrieren', op: '(\\ldots)^2', zeilen: [`Beide Seiten quadrieren, damit die Wurzel verschwindet: \\((\\sqrt{A})^2 = A\\).`, ...(zeile ? [zeile] : []), 'Achtung: Quadrieren kann Scheinlösungen erzeugen – am Ende ist die Probe Pflicht.'], tex: gl(L2, rechtsQuadrat) });
  return wurzelRek(L2, rechtsQuadrat, v, schritte, opt, tiefe + 1);
}

// ---------- Betragsgleichungen ----------
function betragGl(baum, v, schritte, opt) {
  const s = sortiere(baum.l, baum.r, IST.betrag);
  if (!s) throw new NichtUmformbar();
  const kand = [];
  const loese = (l, r, titel) => {
    schritte.push({ titel, tex: gl(l, r) });
    const res = polynomGleichung({ t: 'gl', l, r }, { ohneKopf: true, methode: opt.methode });
    schritte.push(...res.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
    if (res.allgemein) return { alle: true };
    return res.loesungen || [];
  };
  const alleFall = (r) => r && r.alle === true;
  // |A| = |B|
  if (s.kern.length === 2 && !s.sonst.length && s.kern[0].seite !== s.kern[1].seite && s.kern.every((x) => x.z.koeff.konstant && x.z.koeff.wert.eq(1) && x.s === 1)) {
    const A = ohneKl(s.kern.find((x) => x.seite === 'l').z.kern.a), B = ohneKl(s.kern.find((x) => x.seite === 'r').z.kern.a);
    schritte.push({ titel: 'Betrag auf beiden Seiten', zeilen: ['Zwei Beträge sind gleich, wenn die Inhalte gleich oder entgegengesetzt sind.'], tex: `${tex(A)} = ${tex(B)} \\quad\\text{oder}\\quad ${tex(A)} = -\\left(${tex(B)}\\right)` });
    const c1 = loese(A, B, '1. Fall'), c2 = loese(A, { t: 'add', a: [{ s: -1, k: kl(B) }] }, '2. Fall');
    if (alleFall(c1) || alleFall(c2)) {
      schritte.push({ titel: 'Allgemeingültig', zeilen: ['Ein Fall gilt für jede Zahl – beide Beträge sind immer gleich.'] });
      return { schritte, typ: 'betragsgleichung', merk: 'betrag', variable: v, loesungen: [], art: 'unendlich', text: 'Allgemeingültig', tex: '\\mathbb{L} = \\mathbb{R}' };
    }
    kand.push(...c1, ...c2);
    return fertig(schritte, kand, v, baum, { typ: 'betragsgleichung', merk: 'betrag', grund: opt.grund });
  }
  if (s.kern.length !== 1) throw new NichtUmformbar();
  const b = s.kern[0];
  const k = b.z.koeff.skal(new Bruch(b.seite === 'l' ? b.s : -b.s));
  if (!k.konstant) throw new NichtUmformbar();
  let P = restPoly(s.sonst);
  if (!P) throw new NichtUmformbar();
  if (b.seite === 'r') P = P.neg();
  // jetzt: k·|A| = P  (P auf der rechten Seite, Vorzeichen angepasst)
  const kw = b.seite === 'r' ? k.wert.neg() : k.wert;
  const rest = P.skal(new Bruch(1).div(kw));
  const A = ohneKl(b.z.kern.a);
  const allein = `\\left|${tex(A)}\\right| = ${polyTex(rest)}`;
  if (s.sonst.some((x) => x.seite === b.seite) || !kw.eq(1) || b.seite === 'r' || b.s < 0) schritte.push({ titel: 'Betrag allein stellen', op: kw.eq(1) ? undefined : `: ${kw.vz < 0 || !kw.ganz ? `\\left(${kw.tex()}\\right)` : kw.tex()}`, zeilen: ['Den Betrag allein auf eine Seite bringen.'], tex: allein });
  if (rest.konstant && rest.wert.vz < 0) {
    schritte.push({ titel: 'Betrag ist nie negativ', zeilen: ['Ein Betrag ist immer ≥ 0. Rechts steht eine negative Zahl – es gibt keine Lösung.'], tex: `${allein} < 0` });
    return fertig(schritte, [], v, baum, { typ: 'betragsgleichung', merk: 'betrag' });
  }
  const Ap = alsPoly(A);
  const R0 = ausPoly(rest);
  schritte.push({ titel: 'Fallunterscheidung', zeilen: ['Ist der Inhalt ≥ 0, bleibt er so. Ist er < 0, dreht der Betrag das Vorzeichen um.'], tex: `\\left|${tex(A)}\\right| = \\begin{cases} ${tex(A)} & \\text{für } ${tex(A)} \\ge 0 \\\\ -\\left(${tex(A)}\\right) & \\text{für } ${tex(A)} < 0 \\end{cases}` });
  const f1 = loese(A, R0, `1. Fall: ${klar(tex(A))} ≥ 0`);
  const f2 = loese({ t: 'add', a: [{ s: -1, k: kl(A) }] }, R0, `2. Fall: ${klar(tex(A))} < 0`);
  if (alleFall(f1) || alleFall(f2)) {
    // ein Fall gilt für alle x, die seine Bedingung erfüllen → Intervall
    if (!Ap || Ap.grad(v) !== 1) throw new NichtUmformbar();
    const a = Ap.koef(v, 1), g = Ap.koef(v, 0).neg().div(a);
    const intervall = (fall, zu = false) => {
      const rechtsOffen = (fall === 1) === (a.vz > 0); // x ≥ g bzw. x > g
      const geschl = fall === 1 || zu;
      return rechtsOffen ? { lo: g.wert, tex: `\\left${geschl ? '[' : ']'}${g.tex()};\\,\\infty\\right[`, drin: (x) => (geschl ? x >= g.wert - 1e-12 : x > g.wert) } : { hi: g.wert, tex: `\\left]-\\infty;\\,${g.tex()}\\right${geschl ? ']' : '['}`, drin: (x) => (geschl ? x <= g.wert + 1e-12 : x < g.wert) };
    };
    let iv = intervall(alleFall(f1) ? 1 : 2);
    const andere = (alleFall(f1) ? f2 : f1);
    let punkte = (alleFall(andere) ? [] : andere).filter((x) => (alleFall(f1) ? Ap.auswerten({ [v]: x.wert }) < 1e-12 : Ap.auswerten({ [v]: x.wert }) >= -1e-12)).filter((x) => !iv.drin(x.wert));
    if (punkte.some((x) => Math.abs(x.wert - g.wert) < 1e-12)) { iv = intervall(alleFall(f1) ? 1 : 2, true); punkte = punkte.filter((x) => Math.abs(x.wert - g.wert) >= 1e-12); }
    schritte.push({ titel: 'Bedingungen beachten', zeilen: [`Im ${alleFall(f1) ? '1.' : '2.'} Fall gilt die Gleichung für jede Zahl, die die Bedingung des Falls erfüllt.`] });
    const texL = `\\mathbb{L} = ${iv.tex}${punkte.length ? ` \\cup \\{${punkte.map((x) => x.tex).join(';\\ ')}\\}` : ''}`;
    return { schritte, typ: 'betragsgleichung', merk: 'betrag', variable: v, loesungen: [], art: 'unendlich', text: 'Unendlich viele Lösungen', tex: texL, intervall: iv };
  }
  const gut1 = f1.filter((x) => Ap.auswerten({ [v]: x.wert }) >= -1e-12), gut2 = f2.filter((x) => Ap.auswerten({ [v]: x.wert }) < 1e-12);
  const zeilen = [
    ...f1.map((x) => `Fall 1: \\(${v} = ${x.tex}\\) – Inhalt \\(${zahlTex(Ap.auswerten({ [v]: x.wert }))} ${Ap.auswerten({ [v]: x.wert }) >= -1e-12 ? '\\ge 0' : '< 0'}\\) → ${Ap.auswerten({ [v]: x.wert }) >= -1e-12 ? 'passt' : 'passt nicht'}`),
    ...f2.map((x) => `Fall 2: \\(${v} = ${x.tex}\\) – Inhalt \\(${zahlTex(Ap.auswerten({ [v]: x.wert }))} ${Ap.auswerten({ [v]: x.wert }) < 1e-12 ? '< 0' : '\\ge 0'}\\) → ${Ap.auswerten({ [v]: x.wert }) < 1e-12 ? 'passt' : 'passt nicht'}`),
  ];
  if (f1.length || f2.length) schritte.push({ titel: 'Bedingungen prüfen', zeilen: ['Jede Lösung muss zu ihrem Fall passen.', ...zeilen] });
  return fertig(schritte, [...gut1, ...gut2], v, baum, { typ: 'betragsgleichung', merk: 'betrag', grund: opt.grund });
}

// ---------- Exponentialgleichungen ----------
function expGl(baum, v, schritte, opt) {
  const L = baum.l, R = baum.r;
  // Produkt = 0 mit e-Funktion
  const nullSeite = (k) => ohneKl(k).t === 'z' && ohneKl(k).b.null;
  const prod = nullSeite(R) ? ohneKl(L) : nullSeite(L) ? ohneKl(R) : null;
  if (prod && (prod.t === 'mul' || (prod.t === 'add' && prod.a.length === 1 && ohneKl(prod.a[0].k).t === 'mul'))) {
    const m = prod.t === 'mul' ? prod : ohneKl(prod.a[0].k);
    const exp = m.a.filter((x) => IST.exp(ohneKl(x))), poly = m.a.filter((x) => !IST.exp(ohneKl(x)));
    if (exp.length && poly.every((x) => alsPoly(x)) && poly.some((x) => mitVariable(x))) {
      schritte.push({ titel: 'Satz vom Nullprodukt', zeilen: [`\\(${exp.map((x) => tex(x)).join(', ')}\\) ist immer größer als 0 und kann nie 0 werden. Also muss der andere Faktor 0 sein.`], tex: `${tex(summe(poly.length === 1 ? [{ s: 1, k: ohneKl(poly[0]) }] : [{ s: 1, k: { t: 'mul', a: poly } }]))} = 0` });
      const r = polynomGleichung({ t: 'gl', l: poly.length === 1 ? ohneKl(poly[0]) : { t: 'mul', a: poly }, r: zahl(0) }, { ohneKopf: true, methode: opt.methode });
      schritte.push(...r.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
      return fertig(schritte, r.loesungen || [], v, baum, { typ: 'exponentialgleichung', merk: 'exponential', grund: opt.grund });
    }
  }
  const s = sortiere(L, R, IST.exp);
  if (!s) throw new NichtUmformbar();
  const P = restPoly(s.sonst);
  // a) genau ein Potenzglied: k·b^f = r
  if (s.kern.length === 1 && P && P.konstant) {
    const e = s.kern[0];
    const k = e.z.koeff.skal(new Bruch(e.seite === 'l' ? e.s : -e.s));
    if (!k.konstant) throw new NichtUmformbar();
    const r = P.wert.div(k.wert);
    const b = BASIS(e.z.kern.a), f = ohneKl(e.z.kern.b);
    if (!b) throw new NichtUmformbar();
    const pot = `${basisTex(b)}^{${tex(f)}}`;
    if (s.sonst.some((x) => x.seite === e.seite) || !k.wert.eq(1) || e.seite === 'r') schritte.push({ titel: 'Potenz allein stellen', op: k.wert.eq(1) ? undefined : `: ${k.wert.vz < 0 || !k.wert.ganz ? `\\left(${k.wert.tex()}\\right)` : k.wert.tex()}`, zeilen: ['Die Potenz mit der Variablen allein auf eine Seite bringen.'], tex: `${pot} = ${r.tex()}` });
    return expEinfach(b, f, r, v, baum, schritte, opt);
  }
  // b) b1^f = b2^g
  if (s.kern.length === 2 && !s.sonst.length && s.kern[0].seite !== s.kern[1].seite && s.kern.every((x) => x.z.koeff.konstant && x.z.koeff.wert.eq(1) && x.s === 1)) {
    const l = s.kern.find((x) => x.seite === 'l').z.kern, r = s.kern.find((x) => x.seite === 'r').z.kern;
    const b1 = BASIS(l.a), b2 = BASIS(r.a), f = ohneKl(l.b), g = ohneKl(r.b);
    if (!b1 || !b2) throw new NichtUmformbar();
    // gemeinsame Basis suchen
    let c = null, p1, p2;
    if (b1 === 'e' && b2 === 'e') { c = 'e'; p1 = p2 = new Bruch(1); }
    else if (b1 !== 'e' && b2 !== 'e') {
      for (let cc = 2; cc <= 50 && !c; cc++) { const a1 = potenzVon(new Bruch(cc), b1), a2 = potenzVon(new Bruch(cc), b2); if (a1 && a2 && a1.ganz && a2.ganz) { c = new Bruch(cc); p1 = a1; p2 = a2; } }
    }
    if (c) {
      const fl = p1.eq(1) ? f : { t: 'mul', a: [zahl(p1), kl(f)] }, gr = p2.eq(1) ? g : { t: 'mul', a: [zahl(p2), kl(g)] };
      if (!(p1.eq(1) && p2.eq(1))) schritte.push({ titel: 'Gleiche Basis herstellen', zeilen: [`Beide Basen als Potenz von \\(${basisTex(c)}\\) schreiben: ${!p1.eq(1) ? `\\(${b1.tex()} = ${basisTex(c)}^{${p1.tex()}}\\)` : ''} ${!p2.eq(1) ? `\\(${b2.tex()} = ${basisTex(c)}^{${p2.tex()}}\\)` : ''}`.trim()], tex: `${basisTex(c)}^{${tex(fl)}} = ${basisTex(c)}^{${tex(gr)}}` });
      schritte.push({ titel: 'Exponenten vergleichen', zeilen: ['Gleiche Basis – dann müssen die Exponenten gleich sein.'], tex: gl(fl, gr) });
      const res = polynomGleichung({ t: 'gl', l: fl, r: gr }, { ohneKopf: true, methode: opt.methode });
      schritte.push(...res.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
      if (res.allgemein) return { schritte, typ: 'exponentialgleichung', merk: 'exponential', variable: v, loesungen: [], art: 'unendlich', text: 'Allgemeingültig', tex: '\\mathbb{L} = \\mathbb{R}' };
      return fertig(schritte, res.loesungen || [], v, baum, { typ: 'exponentialgleichung', merk: 'exponential', grund: opt.grund });
    }
    // logarithmieren: f·ln b1 = g·ln b2
    const fp = alsPoly(f), gp = alsPoly(g);
    if (!fp || !gp || fp.grad(v) > 1 || gp.grad(v) > 1) throw new NichtUmformbar();
    const l1 = Math.log(basisWert(b1)), l2 = Math.log(basisWert(b2));
    const ln1 = b1 === 'e' ? '1' : `\\ln(${b1.tex()})`, ln2 = b2 === 'e' ? '1' : `\\ln(${b2.tex()})`;
    schritte.push({ titel: 'Logarithmieren', zeilen: ['Beide Seiten logarithmieren und das Gesetz \\(\\ln(b^f) = f \\cdot \\ln(b)\\) anwenden.'], tex: `${kl(f) === f && f.t !== 'add' ? tex(f) : `\\left(${tex(f)}\\right)`} \\cdot ${ln1} = ${g.t !== 'add' ? tex(g) : `\\left(${tex(g)}\\right)`} \\cdot ${ln2}` });
    const a = fp.koef(v, 1).wert * l1 - gp.koef(v, 1).wert * l2, bb = gp.koef(v, 0).wert * l2 - fp.koef(v, 0).wert * l1;
    if (Math.abs(a) < 1e-14) throw new NichtUmformbar();
    const x = bb / a;
    schritte.push({ titel: `Nach ${v} auflösen`, zeilen: [`Alle Glieder mit \\(${v}\\) nach links, ausklammern, durch den Faktor teilen.`], tex: `${v} \\approx ${dezTex(x, 4)}` });
    return fertig(schritte, [{ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` }], v, baum, { typ: 'exponentialgleichung', merk: 'exponential' });
  }
  // c) Substitution: a·c^(2m x) + b·c^(m x) + d = 0 (Basen notfalls angleichen)
  const bs = s.kern.map((x) => BASIS(x.z.kern.a));
  if (P && P.konstant && bs.every(Boolean) && s.kern.every((x) => x.z.koeff.konstant)) {
    let b = null, ps;
    if (bs.every((x) => x === 'e')) { b = 'e'; ps = bs.map(() => new Bruch(1)); }
    else if (bs.every((x) => x !== 'e')) {
      for (let cc = 2; cc <= 50 && !b; cc++) { const a2 = bs.map((x) => potenzVon(new Bruch(cc), x)); if (a2.every((x) => x && x.ganz && x.vz > 0)) { b = new Bruch(cc); ps = a2; } }
    }
    const exps = b ? s.kern.map((x, i) => { const e = alsPoly(x.z.kern.b); return e && e.skal(ps[i]); }) : [];
    if (b && exps.every((e) => e && e.grad(v) === 1 && e.koef(v, 0).null)) {
      const ms = exps.map((e) => e.koef(v, 1));
      const m = ms.reduce((a2, c2) => (c2.wert < a2.wert ? c2 : a2));
      if (ms.every((x) => x.eq(m) || x.eq(m.mul(2))) && ms.some((x) => !x.eq(m))) {
        const umgeschrieben = s.kern.map((x, i) => (ps[i].eq(1) ? null : `\\(${tex(x.z.kern)} = \\left(${basisTex(b)}^{${ps[i].tex()}}\\right)^{${tex(ohneKl(x.z.kern.b))}} = ${basisTex(b)}^{${polyTex(exps[i])}}\\)`)).filter(Boolean);
        if (umgeschrieben.length) schritte.push({ titel: 'Gleiche Basis herstellen', zeilen: [`Alle Potenzen mit der Basis \\(${basisTex(b)}\\) schreiben:`, ...umgeschrieben] });
        let A = new Bruch(0), Bk = new Bruch(0);
        s.kern.forEach((x, i) => { const c = x.z.koeff.wert.mul(x.seite === 'l' ? x.s : -x.s); if (ms[i].eq(m)) Bk = Bk.add(c); else A = A.add(c); });
        const C = P.wert.neg();
        const zPot = `${basisTex(b)}^{${m.eq(1) ? '' : m.tex()}${v}}`;
        const Q = new MPoly([{ c: A, e: { z: 2 } }, { c: Bk, e: { z: 1 } }, { c: C, e: {} }]);
        schritte.push({ titel: 'Substitution', zeilen: [`Setze \\(z = ${zPot}\\). Dann ist \\(${basisTex(b)}^{${m.mul(2).eq(1) ? '' : m.mul(2).tex()}${v}} = z^2\\).`], tex: `${polyTex(Q)} = 0` });
        const r = polynomGleichung({ t: 'gl', l: ausPoly(Q), r: zahl(0) }, { ohneKopf: true, methode: opt.methode });
        schritte.push(...r.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
        const kand = [];
        const fx = m.eq(1) ? { t: 'v', n: v } : { t: 'mono', c: m, e: { [v]: 1 } };
        for (const zl of r.loesungen || []) {
          if (zl.wert <= 0) { schritte.push({ titel: 'Rücksubstitution', zeilen: [`\\(${zPot} = ${zl.tex}\\) hat keine Lösung, weil eine Potenz immer positiv ist.`] }); continue; }
          schritte.push({ titel: 'Rücksubstitution', tex: `${zPot} = ${zl.tex}` });
          const rr = zl.z && zl.z.rational ? zl.z.r : null;
          if (rr) kand.push(...expEinfach(b, fx, rr, v, null, schritte, opt, true));
          else { const x = Math.log(zl.wert) / Math.log(basisWert(b)) / m.wert; schritte.push({ titel: 'Logarithmieren', tex: `${v} \\approx ${dezTex(x, 4)}` }); kand.push({ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` }); }
        }
        return fertig(schritte, kand, v, baum, { typ: 'exponentialgleichung', merk: 'exponential', grund: opt.grund });
      }
    }
  }
  throw new NichtUmformbar();
}

// b^f = r lösen; nurKandidaten → Lösungen zurückgeben statt fertigzustellen
function expEinfach(b, f, r, v, baum, schritte, opt, nurKandidaten = false) {
  const pot = `${basisTex(b)}^{${tex(f)}}`;
  let kand;
  if (r.vz <= 0) {
    schritte.push({ titel: 'Potenz ist immer positiv', zeilen: [`\\(${basisTex(b)}^{\\ldots}\\) ist für jede Zahl größer als 0 – die Gleichung hat keine Lösung.`], tex: `${pot} = ${r.tex()} \\le 0` });
    kand = [];
  } else {
    const m = potenzVon(b, r);
    if (m) {
      schritte.push({ titel: 'Gleiche Basis', zeilen: [`\\(${r.tex()}\\) als Potenz von \\(${basisTex(b)}\\) schreiben, dann die Exponenten vergleichen.`], tex: `${pot} = ${basisTex(b)}^{${m.tex()}} \\;\\Rightarrow\\; ${tex(f)} = ${m.tex()}` });
      kand = loeseNach(f, { b: m, w: m.wert, t: m.tex() }, v, schritte, opt.methode) || [];
    } else {
      const w = Math.log(r.wert) / Math.log(basisWert(b));
      const lt = logTex(b, r.tex());
      schritte.push({ titel: 'Logarithmieren', zeilen: [`Die Umkehrung von \\(${basisTex(b)}^{\\ldots}\\) ist der Logarithmus ${b === 'e' ? '\\(\\ln\\)' : `zur Basis \\(${b.tex()}\\)`}.`, ...(b !== 'e' && !b.eq?.(10) ? [`Im Taschenrechner: \\(${lt} = \\frac{\\ln(${r.tex()})}{\\ln(${b.tex()})}\\)`] : [])], tex: `${tex(f)} = ${lt} \\approx ${dezTex(w, 4)}` });
      kand = loeseNach(f, { b: null, w, t: lt }, v, schritte, opt.methode);
    }
  }
  if (nurKandidaten) return kand;
  return fertig(schritte, kand, v, baum, { typ: 'exponentialgleichung', merk: 'exponential', grund: opt.grund });
}

// ---------- Logarithmusgleichungen ----------
const IST_LOG_ALLE = (k) => k.t === 'fn' && ['ln', 'lg', 'log'].includes(k.n);
function logGl(baum, v, schritte, opt) {
  const s = sortiere(baum.l, baum.r, IST_LOG_ALLE);
  if (!s) throw new NichtUmformbar();
  const basisVon = (k) => (k.n === 'ln' ? 'e' : k.n === 'lg' || !k.basis ? new Bruch(10) : BASIS(k.basis));
  const basen = s.kern.map((x) => basisVon(x.z.kern));
  if (basen.some((b) => !b)) throw new NichtUmformbar();
  const b0 = basen[0];
  if (basen.some((b) => (b === 'e') !== (b0 === 'e') || (b !== 'e' && !b.eq(b0)))) throw new NichtUmformbar();
  if (!s.kern.every((x) => x.z.koeff.konstant && x.z.koeff.wert.ganz)) throw new NichtUmformbar();
  const argumente = s.kern.map((x) => ohneKl(x.z.kern.a)).filter(mitVariable);
  // Definitionsmenge (bei linearen Argumenten als Intervall)
  let unten = -Infinity, oben = Infinity, alleLinear = true;
  const dz = argumente.map((a) => {
    const p = alsPoly(a);
    if (p && p.grad(v) === 1) {
      const k1 = p.koef(v, 1), k0 = p.koef(v, 0), g = k0.neg().div(k1);
      if (k1.vz > 0) { if (g.wert > unten) unten = g.wert; return k0.null && k1.eq(1) ? `\\(${v} > 0\\)` : `\\(${tex(a)} > 0 \\;\\Leftrightarrow\\; ${v} > ${g.tex()}\\)`; }
      if (g.wert < oben) oben = g.wert; return `\\(${tex(a)} > 0 \\;\\Leftrightarrow\\; ${v} < ${g.tex()}\\)`;
    }
    alleLinear = false;
    return `\\(${tex(a)} > 0\\)`;
  });
  const gr = (x) => { const b = Bruch.ausDezimal(Number(x.toFixed(9))); return b.tex(); };
  const dTex = alleLinear ? (unten >= oben ? '\\mathbb{D} = \\{\\,\\}' : `\\mathbb{D} = \\left]${unten === -Infinity ? '-\\infty' : gr(unten)};\\,${oben === Infinity ? '\\infty' : gr(oben)}\\right[`) : undefined;
  schritte.push({ titel: 'Definitionsmenge', zeilen: ['Ein Logarithmus ist nur für positive Zahlen definiert:', ...dz], tex: dTex });
  const P = restPoly(s.sonst);
  if (!P || !P.konstant) throw new NichtUmformbar();
  const lt = (arg) => logTex(b0, arg);
  const prod = (l) => (l.length === 1 ? l[0] : { t: 'mul', a: l });
  const zusammen = (glieder) => {
    const zaehler = [], nenner = [];
    glieder.forEach((g) => {
      if (g.k.null) return;
      const n = Math.abs(g.k.z);
      const basis = g.A.t === 'add' ? { t: 'kl', a: g.A } : g.A;
      const tt = n === 1 ? basis : { t: 'pow', a: g.A.t === 'add' || g.A.t === 'mul' ? { t: 'kl', a: g.A } : g.A, b: zahl(n) };
      (g.k.vz > 0 ? zaehler : nenner).push(tt);
    });
    if (!zaehler.length) return { t: 'div', z: zahl(1), n: prod(nenner) };
    return nenner.length ? { t: 'div', z: ohneKl(prod(zaehler)), n: ohneKl(prod(nenner)) } : ohneKl(prod(zaehler));
  };
  const glied = (x, vz = 1) => ({ k: x.z.koeff.wert.mul(x.s * vz), A: ohneKl(x.z.kern.a) });
  const links = s.kern.filter((x) => x.seite === 'l'), rechts = s.kern.filter((x) => x.seite === 'r');
  let kand;
  const loeseQ = (Q, wert) => {
    if (wert.b) {
      const r = loeseGleichung({ t: 'gl', l: Q, r: zahl(wert.b) }, { methode: opt.methode });
      schritte.push(...r.schritte.filter((x) => x.titel !== 'Gleichung' && x.titel !== 'Grundmenge prüfen' && x.titel !== 'Mit der Definitionsmenge vergleichen'));
      return r.loesungen || [];
    }
    return loeseNach(Q, wert, v, schritte, opt.methode);
  };
  if (links.length && rechts.length && P.null) {
    // log(A…) = log(B…)  →  A… = B…
    const QL = zusammen(links.map((x) => glied(x))), QR = zusammen(rechts.map((x) => glied(x)));
    const einfach = links.length === 1 && rechts.length === 1 && links[0].z.koeff.wert.eq(1) && rechts[0].z.koeff.wert.eq(1);
    if (!einfach) schritte.push({ titel: 'Logarithmengesetze', zeilen: ['\\(\\log(a) + \\log(b) = \\log(a \\cdot b)\\), \\(\\log(a) - \\log(b) = \\log\\left(\\frac{a}{b}\\right)\\), \\(k \\cdot \\log(a) = \\log(a^k)\\).', 'So steht auf jeder Seite nur noch ein Logarithmus.'], tex: `${lt(tex(QL))} = ${lt(tex(QR))}` });
    schritte.push({ titel: 'Logarithmen vergleichen', zeilen: ['Gleiche Logarithmen haben gleiche Argumente.'], tex: gl(QL, QR) });
    const r = loeseGleichung({ t: 'gl', l: QL, r: QR }, { methode: opt.methode });
    schritte.push(...r.schritte.filter((x) => x.titel !== 'Gleichung' && x.titel !== 'Grundmenge prüfen' && x.titel !== 'Mit der Definitionsmenge vergleichen'));
    kand = r.loesungen || [];
  } else {
    // Σ k·log(A) = c (alle Logarithmen nach links)
    const c = P.wert;
    const Q = zusammen(s.kern.map((x) => glied(x, x.seite === 'l' ? 1 : -1)));
    const ohneZahlLinks = !s.sonst.some((x) => x.seite === 'l');
    if (s.kern.length > 1 || !s.kern[0].z.koeff.wert.eq(1) || !ohneZahlLinks || s.kern[0].seite === 'r') {
      schritte.push({ titel: s.kern.length > 1 || !s.kern[0].z.koeff.wert.abs().eq(1) ? 'Logarithmengesetze' : 'Logarithmus allein stellen', zeilen: ['\\(\\log(a) + \\log(b) = \\log(a \\cdot b)\\), \\(\\log(a) - \\log(b) = \\log\\left(\\frac{a}{b}\\right)\\), \\(k \\cdot \\log(a) = \\log(a^k)\\).', 'Alle Zahlen kommen auf die andere Seite, links bleibt ein einziger Logarithmus.'], tex: `${lt(tex(Q))} = ${c.tex()}` });
    }
    let wert;
    if (b0 !== 'e' && c.ganz && Math.abs(c.z) <= 12) { const p = b0.pow(Math.abs(c.z)); wert = { b: c.z < 0 ? new Bruch(1).div(p) : p }; }
    else if (b0 === 'e' && c.null) wert = { b: new Bruch(1) };
    else wert = { b: null, w: basisWert(b0) ** c.wert, t: c.eq(1) ? basisTex(b0) : `${basisTex(b0)}^{${c.tex()}}` };
    schritte.push({ titel: 'Entlogarithmieren', zeilen: [`\\(${lt('a')} = c\\) bedeutet \\(a = ${basisTex(b0)}^{c}\\).`], tex: `${tex(Q)} = ${basisTex(b0)}^{${c.tex()}}${wert.b ? ` = ${wert.b.tex()}` : ` \\approx ${dezTex(wert.w, 4)}`}` });
    kand = loeseQ(Q, wert);
  }
  const ok = (x) => argumente.every((a) => wertZahl(a, { [v]: x.wert }) > 1e-12);
  if (kand.length) schritte.push({ titel: 'Definitionsmenge prüfen', zeilen: kand.map((x) => `\\(${v} = ${x.tex}\\): ${ok(x) ? 'alle Argumente positiv ✓' : 'ein Argument wäre ≤ 0 – keine Lösung'}`) });
  return fertig(schritte, kand.filter(ok), v, baum, { typ: 'logarithmusgleichung', merk: 'logarithmus', grund: opt.grund });
}

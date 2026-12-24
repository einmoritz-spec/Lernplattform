// Wurzel-, Betrags-, Exponential-, Potenz- und Logarithmusgleichungen – mit Näherungsverfahren als Rückfall

import { Bruch } from '../../core/bruch.js';
import { Zahl } from '../../core/zahl.js';
import { MPoly, alsPoly, ausPoly, tex, polyTex, zahl, einsetzen, echteVariablen, enthaelt, mitVariable, wertZahl, EingabeFehler } from '../../core/symbolik.js';
import { nullstellenNumerisch } from '../../core/loesen.js';
import { dezTex } from '../gemeinsam.js';
import { polynomGleichung, loeseGleichung, GRUNDMENGEN } from './gleichung.js';
import { ordinal } from './polygleichung.js';
import { trigGl, IST_TRIG, NichtPeriodisch } from './trig.js';


// ---------- Erkennen ----------
const istFn = (n) => (k) => k.t === 'fn' && n.includes(k.n) && mitVariable(k.a);
const natGanz = (b) => { try { const e = alsPoly(b); return !!e && e.konstant && e.wert.ganz && e.wert.z >= 0; } catch { return false; } };
const IST = {
  wurzel: istFn(['sqrt']),
  betrag: istFn(['abs']),
  log: istFn(['ln', 'lg', 'log']),
  exp: (k) => k.t === 'pow' && !mitVariable(k.a) && mitVariable(k.b),
  potenz: (k) => k.t === 'pow' && mitVariable(k.a) && !mitVariable(k.b) && !natGanz(k.b),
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
const klar = (t) => t.replace(/\\mathrm\{e\}/g, 'e').replace(/\^\{([^{}]*)\}/g, '^$1').replace(/\\left|\\right/g, '').replace(/\^\{(\d+)\}/g, '^$1').replace(/\\cdot/g, '·').replace(/\\/g, '');
const zahlTex = (w) => (fast(w, Math.round(w * 1e4) / 1e4) ? dezTex(w, 4) : `\\approx ${dezTex(w, 4)}`);
const gleichTex = (w) => (fast(w, Math.round(w * 1e4) / 1e4) ? `= ${dezTex(w, 4)}` : `\\approx ${dezTex(w, 4)}`);
const bTex = (b) => tex(zahl(b));
const kVon = (b) => ({ b, w: b.wert, t: bTex(b) });
class NichtUmformbar extends Error {}

// Summand → { koeff: MPoly, kern } (kern erfüllt pred) oder null
function zerlegeSummand(k, pred) {
  k = ohneKl(k);
  if (pred(k)) return { koeff: MPoly.zahl(new Bruch(1)), kern: k };
  if (k.t === 'neg') { const r = zerlegeSummand(k.a, pred); return r && { ...r, koeff: r.koeff.neg() }; }
  if (k.t === 'div' && !mitVariable(k.n)) {
    const n = alsPoly(k.n);
    if (!n || !n.konstant || n.null) return null;
    const r = zerlegeSummand(k.z, pred);
    return r && { ...r, koeff: r.koeff.skal(new Bruch(1).div(n.wert)) };
  }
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
// Rest ohne Variable (auch √2, e⁴ …) als Konstante { b: Bruch | null, w, t }
function restKonst(sonst) {
  if (sonst.some((x) => mitVariable(x.k))) return null;
  const P = restPoly(sonst);
  if (P && P.konstant) return kVon(P.wert);
  const knoten = summe(sonst.map((x) => ({ s: x.seite === 'r' ? x.s : -x.s, k: x.k })));
  const w = wertZahl(knoten);
  return Number.isFinite(w) ? { b: null, w, t: tex(knoten) } : null;
}
// p/q mit kleinem Nenner, falls x (fast) genau so groß ist
function rationalNah(x) {
  if (!Number.isFinite(x)) return null;
  for (let q = 1; q <= 12; q++) { const p = Math.round(x * q); if (Math.abs(p / q - x) < 1e-10 * Math.max(1, Math.abs(x))) return new Bruch(p, q); }
  return null;
}

const BASIS = (k) => { k = ohneKl(k); if (k.t === 'v' && k.n === 'e') return 'e'; if (k.t === 'z') return k.b; try { const p = alsPoly(k); return p?.konstant ? p.wert : null; } catch { return null; } };
const basisTex = (b) => (b === 'e' ? '\\mathrm{e}' : b.vz < 0 || !b.ganz ? `\\left(${bTex(b)}\\right)` : bTex(b));
const logTex = (basis, arg) => (basis === 'e' ? `\\ln\\left(${arg}\\right)` : basis.eq?.(10) ? `\\lg\\left(${arg}\\right)` : `\\log_{${bTex(basis)}}\\left(${arg}\\right)`);
const basisWert = (b) => (b === 'e' ? Math.E : b.wert);
const gleicheBasis = (a, b) => (a === 'e' ? b === 'e' : b !== 'e' && a.eq(b));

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
// b^(p/q) exakt als Bruch, falls möglich
function bruchHoch(b, e) {
  if (e.ganz) return e.z >= 0 ? b.pow(e.z) : new Bruch(1).div(b.pow(-e.z));
  if (b.vz < 0) return null;
  const wurzel = (n) => { const r = Math.round(n ** (1 / e.n)); for (const k of [r - 1, r, r + 1]) if (k >= 0 && k ** e.n === n) return k; return null; };
  const z = wurzel(b.z), n = wurzel(b.n);
  if (z === null || n === null) return null;
  const w = new Bruch(z, n);
  if (Math.abs(e.z) * Math.log2(Math.max(z, n, 2)) > 50) return null;
  return e.z >= 0 ? w.pow(e.z) : new Bruch(1).div(w.pow(-e.z));
}

// Faktor F vor einem TeX-Ausdruck: 1/3 → \frac{t}{3}, −2 → −2t
function faktorTex(F, t) {
  const sg = F.vz < 0 ? '-' : '', A = F.abs();
  const vor = A.z === 1 ? '' : `${A.z} \\,`;
  return A.ganz ? `${sg}${vor}${t}` : `${sg}\\frac{${vor}${t}}{${A.n}}`;
}

// echte Nullstelle? (nicht nur winzige Funktionswerte, z. B. bei e^x für sehr kleine x)
function echteNullstelle(fn, x) {
  const y = Math.abs(fn(x));
  if (!Number.isFinite(y)) return false;
  const n = Math.max(0, ...[1e-3, 1e-2, 1e-1].flatMap((d) => [Math.abs(fn(x - d)), Math.abs(fn(x + d))]).filter(Number.isFinite));
  return n > 1e-7 && y <= 1e-6 * n;
}
// Näherungswert oder – wenn er genau passt – exakte rationale Zahl
function kandidat(fn, x) {
  const r = rationalNah(Math.round(x * 1e6) / 1e6);
  if (r && Math.abs(fn(r.wert)) < 1e-12) return { z: new Zahl(r), wert: r.wert, tex: bTex(r) };
  return { z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` };
}

// Teilgleichung l = r lösen (Polynom-, Bruch- oder wieder transzendente Gleichung)
function loeseTeil(l, r, v, opt, schritte) {
  const g = { t: 'gl', l, r };
  let res;
  if (istTranszendent(g)) {
    res = loeseTranszendent(g, { ...opt, grund: 'R', intern: true, tiefe: (opt.tiefe || 0) + 1 });
    schritte.push(...res.schritte.filter((x) => !['Gleichung', 'Grundmenge prüfen', 'Probe'].includes(x.titel)));
  } else {
    res = loeseGleichung(g, { methode: opt.methode, grund: 'R' });
    schritte.push(...res.schritte.filter((x) => !['Gleichung', 'Grundmenge prüfen'].includes(x.titel)));
  }
  if (res.art === 'unendlich' || res.allgemein) return { alle: true, loesungen: [] };
  return { loesungen: res.loesungen || [] };
}

// f(x) = wert lösen; wert = { b: Bruch | null, w: Zahl, t: TeX, kehr?: TeX des Kehrwerts }
function loeseNach(f, wert, v, schritte, opt) {
  if (wert.b) {
    const r = loeseTeil(f, zahl(wert.b), v, opt, schritte);
    return r.alle ? null : r.loesungen;
  }
  const p = alsPoly(f);
  if (p && p.grad(v) === 1) {
    const a = p.koef(v, 1), c = p.koef(v, 0);
    let t;
    if (c.null) {
      let F = new Bruch(1).div(a), haupt = wert.t;
      if (F.vz < 0 && wert.kehr) { F = F.neg(); haupt = wert.kehr; }
      t = faktorTex(F, haupt);
    } else {
      const zaehler = `${wert.t} ${c.vz > 0 ? '-' : '+'} ${bTex(c.abs())}`;
      t = a.eq(1) ? zaehler : a.eq(-1) ? `${bTex(c)} - ${wert.t}` : `\\frac{${zaehler}}{${bTex(a)}}`;
    }
    const x = (wert.w - c.wert) / a.wert;
    if (!c.null || !a.eq(1)) schritte.push({ titel: `Nach ${v} auflösen`, zeilen: ['Wie bei einer linearen Gleichung: Zahl abziehen, durch den Faktor teilen.'], tex: `${v} = ${t} \\approx ${dezTex(x, 4)}` });
    return [{ z: null, wert: x, tex: t, naeh: dezTex(x, 4) }];
  }
  // sonst näherungsweise
  const fn = (x) => wertZahl(f, { [v]: x }) - wert.w;
  const ns = nullstellenNumerisch(fn, -1000, 1000, 400000).filter((x) => echteNullstelle(fn, x));
  schritte.push({ titel: 'Näherungsweise lösen', zeilen: [`\\(${tex(f)} = ${wert.t}\\) wird näherungsweise gelöst.`], tex: ns.length ? ns.map((x, i) => `${v}_{${i + 1}} \\approx ${dezTex(x, 4)}`).join(',\\quad ') : '\\text{keine Lösung}' });
  return ns.map((x) => ({ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` }));
}


// ---------- Abschluss mit Probe ----------
function fertig(schritte, kand, v, baum, { typ, merk, grund = 'R', probePflicht = false, bedingung = null, grad = false }) {
  const env = (x) => ({ [v]: x, __grad: grad });
  baum = baum.original || baum;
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
  const schritte = [{ titel: 'Gleichung', tex: gl(baum.l, baum.r) }];
  const vor = vorbereiten(baum);
  const B = { ...vor.baum, original: baum.original || baum };
  const arten = Object.keys(IST).filter((k) => enthaelt(B, IST[k]));
  if ((opt.tiefe || 0) > 6) throw new NichtUmformbar();
  if (!arten.length && !istTranszendent(B)) {
    // nach dem Umformen bleibt eine gewöhnliche Gleichung (z. B. (√x)² = 9 → x = 9)
    const sch = [...schritte, ...vor.schritte];
    const r = loeseTeil(B.l, B.r, v, opt, sch);
    if (r.alle) return naeherung(baum.original || baum, v, [schritte[0]], opt);
    return fertig(sch, r.loesungen, v, B, { typ: enthaelt(baum, IST.wurzel) ? 'wurzelgleichung' : 'potenzgleichung', merk: enthaelt(baum, IST.wurzel) ? 'wurzelgl' : 'potenzgl', grund: opt.grund, probePflicht: true, bedingung: 'Die Umformung gilt nur, wo alle Wurzeln definiert sind. Deshalb jeden Wert in die ursprüngliche Gleichung einsetzen:' });
  }
  const HANDLER = { wurzel: wurzelGl, betrag: betragGl, exp: expGl, log: logGl, potenz: potenzGl, trig: trigGl };
  // bei gemischten Gleichungen nacheinander probieren, was außen steht
  const reihe = arten.length === 1 ? arten : arten.includes('trig') ? [] : ['wurzel', 'potenz', 'exp', 'log', 'betrag'].filter((a) => arten.includes(a));
  for (const art of reihe) {
    try {
      return HANDLER[art](B, v, [...schritte, ...vor.schritte], opt);
    } catch (e) {
      if (e instanceof NichtUmformbar || e instanceof NichtPeriodisch) continue;
      if (e instanceof EingabeFehler && art !== 'trig' && !/Division durch 0|zu groß/.test(e.message)) continue;
      throw e;
    }
  }
  return naeherung(baum.original || baum, v, [schritte[0]], opt);
}

// ---------- Vorbereiten: Potenz- und Wurzelgesetze, Nenner beseitigen ----------
function vorbereiten(baum) {
  const schritte = [];
  const zeilen = new Set();
  const istZahlExp = (k, pred) => { try { const e = alsPoly(k); return !!e && e.konstant && pred(e.wert); } catch { return false; } };
  const umbau = (k) => {
    switch (k.t) {
      case 'add': return { ...k, a: k.a.map((x) => ({ s: x.s, k: umbau(x.k) })) };
      case 'kl': case 'neg': return { ...k, a: umbau(k.a) };
      case 'div': return { ...k, z: umbau(k.z), n: umbau(k.n) };
      case 'fn': return { ...k, a: umbau(k.a) };
      case 'pow': {
        const a = umbau(k.a), b = umbau(k.b);
        // a^(1/2) = √a
        if (!k.wurzel && mitVariable(a) && istZahlExp(b, (w) => w.eq(new Bruch(1, 2)))) {
          zeilen.add('\\(a^{\\frac{1}{2}} = \\sqrt{a}\\)');
          return { t: 'fn', n: 'sqrt', a: ohneKl(a) };
        }
        // (√A)^n
        const ia = ohneKl(a);
        if (ia.t === 'fn' && ia.n === 'sqrt' && mitVariable(ia.a) && istZahlExp(b, (w) => w.ganz && w.z >= 2)) {
          const n = alsPoly(b).wert.z, A = kl(ia.a);
          zeilen.add('\\(\\left(\\sqrt{a}\\right)^2 = a\\)');
          const gerade = n % 2 === 0;
          const teil = n >= 4 || (!gerade && n >= 3) ? (Math.floor(n / 2) === 1 ? A : { t: 'pow', a: A, b: zahl(Math.floor(n / 2)) }) : A;
          return gerade ? teil : { t: 'mul', a: [teil, ia] };
        }
        return { ...k, a, b };
      }
      case 'mul': {
        let a = k.a.map(umbau);
        // √A · √B = √(A·B)
        const wz = a.filter((x) => ohneKl(x).t === 'fn' && ohneKl(x).n === 'sqrt' && mitVariable(ohneKl(x).a));
        if (wz.length >= 2) {
          zeilen.add('\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\)');
          const neu = { t: 'fn', n: 'sqrt', a: { t: 'mul', a: wz.map((x) => kl(ohneKl(x).a)) } };
          a = [...a.filter((x) => !wz.includes(x)), neu];
        }
        // b^f · b^g = b^(f+g),  a^f · b^f = (a·b)^f
        const ex = a.filter((x) => IST.exp(ohneKl(x)) && BASIS(ohneKl(x).a));
        if (ex.length >= 2) {
          const rest = a.filter((x) => !ex.includes(x));
          const gruppen = [];
          for (const x of ex.map(ohneKl)) {
            const b = BASIS(x.a);
            const g = gruppen.find((y) => gleicheBasis(y.b, b));
            if (g) g.e.push(x.b); else gruppen.push({ b, e: [x.b], knoten: x.a });
          }
          if (gruppen.some((g) => g.e.length > 1)) zeilen.add('\\(a^m \\cdot a^n = a^{m+n}\\)');
          let pot = gruppen.map((g) => {
            if (g.e.length === 1) return { b: g.b, knoten: g.knoten, e: g.e[0] };
            const ps = g.e.map((e) => alsPoly(e));
            const e = ps.every(Boolean) ? ausPoly(ps.reduce((s, p) => s.add(p))) : { t: 'add', a: g.e.map((x) => ({ s: 1, k: kl(x) })) };
            return { b: g.b, knoten: g.knoten, e };
          });
          // gleiche Exponenten zusammenfassen (nur Zahlbasen)
          if (pot.length >= 2 && pot.every((x) => x.b !== 'e') && pot.every((x) => tex(x.e) === tex(pot[0].e))) {
            zeilen.add('\\(a^n \\cdot b^n = (a \\cdot b)^n\\)');
            const b = pot.reduce((p, x) => p.mul(x.b), new Bruch(1));
            pot = [{ b, knoten: zahl(b), e: pot[0].e }];
          }
          a = [...rest, ...pot.map((x) => ({ t: 'pow', a: x.knoten, b: x.e }))];
        }
        return a.length === 1 ? a[0] : { ...k, a };
      }
    }
    return k;
  };
  let L = umbau(baum.l), R = umbau(baum.r);
  if (zeilen.size) schritte.push({ titel: 'Umformen', zeilen: [`Potenz- und Wurzelgesetze anwenden: ${[...zeilen].join(', ')}.`], tex: gl(L, R) });
  // Nenner mit der Variablen (z. B. 1/√x, 2/e^x): mit den Nennern multiplizieren
  const nennerVon = (k) => { k = ohneKl(k); if (k.t === 'div' && mitVariable(k.n)) return k; if (k.t === 'neg') return nennerVon(k.a); return null; };
  const alle = [...summanden(L), ...summanden(R)];
  const nenner = [];
  for (const x of alle) { const d = nennerVon(x.k); if (d && !nenner.some((n) => tex(n) === tex(d.n))) nenner.push(d.n); }
  if (nenner.length && nenner.length <= 2 && nenner.some((n) => istTranszendent(n))) {
    const mal = (x) => {
      const d = nennerVon(x.k);
      const neg = ohneKl(x.k).t === 'neg';
      const andere = nenner.filter((n) => !d || tex(n) !== tex(d.n)).map(kl);
      const kern = d ? kl(d.z) : kl(x.k);
      const f = [...(ohneKl(kern).t === 'z' && ohneKl(kern).b.eq(1) && andere.length ? [] : [kern]), ...andere];
      const prod = f.length === 1 ? f[0] : { t: 'mul', a: f };
      return { s: neg && d ? -x.s : x.s, k: prod };
    };
    const neu = (k) => summe(summanden(k).map(mal));
    const ein = { t: 'gl', l: neu(L), r: neu(R) };
    const produkt = nenner.length === 1 ? nenner[0] : { t: 'mul', a: nenner.map(kl) };
    const z = vorbereiten(ein);
    L = z.baum.l; R = z.baum.r;
    schritte.push({ titel: 'Mit dem Nenner multiplizieren', op: `\\cdot ${tex(kl(produkt))}`, zeilen: ['Beide Seiten mit dem Nenner multiplizieren, dann steht die Variable nicht mehr im Nenner. Ein Nenner darf nie 0 sein – das prüft am Ende die Probe.'], tex: gl(ein.l, ein.r) });
    if (z.schritte.length) schritte.push(...z.schritte);
  }
  return { baum: { t: 'gl', l: L, r: R }, schritte };
}

// ---------- Näherung ----------
// ganze Bereiche, in denen beide Seiten gleich sind (z. B. √(x²) = x für x ≥ 0)
function gleicheBereiche(baum, v, grad) {
  const seite = (k, x) => wertZahl(k, { [v]: x, __grad: grad });
  const art = (x) => { const l = seite(baum.l, x), r = seite(baum.r, x); if (!Number.isFinite(l) || !Number.isFinite(r)) return 0; const d = Math.abs(l - r); return d <= 1e-12 * (Math.abs(l) + Math.abs(r)) ? 2 : d < 1e-9 ? 1 : -1; };
  const N = 20000, X = (i) => (i - N / 2) / 100;
  const a = Array.from({ length: N + 1 }, (_, i) => art(X(i)));
  const definiert = a.filter((w) => w !== 0).length;
  if (!definiert) return null;
  const immer = a.every((w) => w === 0 || w > 0);
  // bei Exponentialtermen täuschen sehr kleine Werte Gleichheit vor: nur echte Identitäten zählen
  if (!immer && enthaelt(baum, IST.exp)) return null;
  const nah = (x) => { const q = rationalNah(Math.round(x * 1e6) / 1e6); return q && Math.abs(q.wert - x) < 2e-6 ? { w: q.wert, t: bTex(q) } : { w: x, t: dezTex(x, 4) }; };
  const bereiche = [];
  for (let i = 0; i <= N; i++) {
    if (a[i] !== 2) continue;
    let j = i;
    for (;;) {
      if (j < N && a[j + 1] === 2) { j++; continue; }
      let k = j + 1; while (k <= N && k <= j + 4 && a[k] === 1) k++;
      if (k <= N && k > j + 1 && a[k] === 2) { j = k; continue; }
      break;
    }
    if (j - i >= 20) {
      const rand = (innen, aussen) => {
        for (let k = 0; k < 60; k++) { const m = (innen + aussen) / 2; if (art(m) > 0) innen = m; else aussen = m; }
        const g = nah(innen);
        return { ...g, zu: art(g.w) > 0 };
      };
      bereiche.push({ lo: i === 0 ? null : rand(X(i), X(i - 1)), hi: j === N ? null : rand(X(j), X(j + 1)) });
    }
    i = j;
  }
  return bereiche;
}
const bereichTex = (b) => `${b.lo ? `\\left${b.lo.zu ? '[' : ']'}${b.lo.t}` : '\\left]-\\infty'};\\,${b.hi ? `${b.hi.t}\\right${b.hi.zu ? ']' : '['}` : '\\infty\\right['}`;

function naeherung(baum, v, schritte, opt) {
  const grad = opt.winkel === 'grad';
  const f = (x) => { const l = wertZahl(baum.l, { [v]: x, __grad: grad }), r = wertZahl(baum.r, { [v]: x, __grad: grad }); return l - r; };
  const bereiche = gleicheBereiche(baum, v, grad);
  const drinnen = (x) => (bereiche || []).some((b) => (!b.lo || x >= b.lo.w - 1e-6) && (!b.hi || x <= b.hi.w + 1e-6));
  let ns = nullstellenNumerisch(f, -100, 100, 200000).filter((x) => !drinnen(x) && echteNullstelle(f, x));
  // Berührstellen: kleine |f| ohne Vorzeichenwechsel
  for (let x = -100; x <= 100; x += 0.01) {
    const a = Math.abs(f(x - 0.01)), b = Math.abs(f(x)), c = Math.abs(f(x + 0.01));
    if (b < a && b < c && b < 1e-3 && !drinnen(x)) {
      let lo = x - 0.01, hi = x + 0.01;
      for (let i = 0; i < 80; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) hi = m2; else lo = m1; }
      const m = (lo + hi) / 2;
      if (Math.abs(f(m)) < 1e-9 && echteNullstelle(f, m) && !ns.some((y) => Math.abs(y - m) < 1e-6)) ns.push(m);
    }
  }
  ns = ns.filter((x) => Number.isFinite(f(x))).sort((a, b) => a - b);
  if (ns.length > 12) ns = [];
  const kand = ns.map((x) => kandidat(f, x));
  if (bereiche?.length) {
    const teile = bereiche.map(bereichTex);
    const alles = bereiche.length === 1 && !bereiche[0].lo && !bereiche[0].hi;
    const t = `\\mathbb{L} = ${alles ? '\\mathbb{R}' : teile.join(' \\cup ')}${kand.length ? ` \\cup \\{${kand.map((k) => k.tex).join(';\\ ')}\\}` : ''}`;
    schritte.push({ titel: 'Gleich in einem ganzen Bereich', zeilen: ['Hier stimmt die Gleichung nicht nur an einzelnen Stellen, sondern für alle Zahlen eines Bereichs. Das liegt zum Beispiel an Regeln wie \\(\\sqrt{a^2} = |a|\\).'], tex: t });
    return { schritte, typ: 'naeherung', merk: 'naeherung', variable: v, loesungen: [], art: 'unendlich', text: alles ? 'Allgemeingültig' : 'Unendlich viele Lösungen', tex: t, bereiche };
  }
  schritte.push({ titel: 'Näherungsweise lösen', zeilen: ['Diese Gleichung lässt sich mit Umformungen nicht nach der Variablen auflösen.', 'Mit dem Halbierungsverfahren werden Stellen gesucht, an denen beide Seiten gleich sind (zwischen −100 und 100).'], tex: kand.length ? kand.map((k, i) => `${v}_{${i + 1}} ${k.z ? `= ${k.tex}` : k.tex}`).join(',\\quad ') : '\\text{keine Lösung gefunden}' });
  return fertig(schritte, kand, v, baum, { typ: 'naeherung', merk: 'naeherung', grund: opt.grund, grad });
}

// ---------- Zahlen wie √2 in einer sonst gewöhnlichen Gleichung ----------
export function loeseMitZahlen(baum, v, opt) {
  const f = (x) => wertZahl(baum.l, { [v]: x }) - wertZahl(baum.r, { [v]: x });
  const c = f(0), a = (f(1) - f(-1)) / 2, q = (f(1) + f(-1)) / 2 - c;
  const passt = [2.5, -3.7, 7].every((x) => fast(f(x), q * x * x + a * x + c));
  const schritte = [{ titel: 'Gleichung', tex: gl(baum.l, baum.r) }];
  if (!passt || (Math.abs(q) < 1e-12 && Math.abs(a) < 1e-12)) return naeherung(baum, v, schritte, opt);
  const runde = (x) => (Math.abs(x) < 1e-12 ? 0 : x);
  const zeile = 'Zahlen wie \\(\\sqrt{2}\\) behandelt man wie jede andere Zahl. Hier wird mit ihren gerundeten Werten weitergerechnet.';
  let ns;
  if (Math.abs(q) < 1e-12) {
    const x = runde(-c / a);
    schritte.push({ titel: `Nach ${v} auflösen`, zeilen: [zeile, 'Alle Zahlen auf die andere Seite bringen, dann durch den Faktor vor der Variablen teilen.'], tex: `${dezTex(a, 4)} \\cdot ${v} \\approx ${dezTex(runde(-c), 4)} \\;\\Rightarrow\\; ${v} \\approx ${dezTex(x, 4)}` });
    ns = [x];
  } else {
    const p = a / q, r = c / q, D = (p * p) / 4 - r;
    schritte.push({ titel: 'Normalform', zeilen: [zeile], tex: `${v}^2 ${p < -1e-12 ? '-' : '+'} ${dezTex(Math.abs(p), 4)}${v} ${r < 0 ? '-' : '+'} ${dezTex(Math.abs(r), 4)} \\approx 0` });
    ns = D < -1e-12 ? [] : D < 1e-12 ? [-p / 2] : [-p / 2 - Math.sqrt(D), -p / 2 + Math.sqrt(D)];
    ns = ns.map(runde);
    schritte.push({ titel: 'pq-Formel', zeilen: ns.length ? [] : ['Unter der Wurzel steht eine negative Zahl. Es gibt keine Lösung.'], tex: ns.length ? ns.map((x, i) => `${v}_{${i + 1}} \\approx ${dezTex(x, 4)}`).join(',\\quad ') : `D = ${dezTex(D, 4)} < 0` });
  }
  return fertig(schritte, ns.map((x) => kandidat(f, x)), v, baum, { typ: Math.abs(q) < 1e-12 ? 'linear' : 'quadratisch', merk: Math.abs(q) < 1e-12 ? 'linear' : 'quadratisch', grund: opt.grund });
}

// ---------- Wurzelgleichungen ----------
function wurzelGl(baum, v, schritte, opt) {
  const kand = wurzelRek(baum.l, baum.r, v, schritte, opt, 0);
  if (kand.alle) return wurzelAlle(baum, v, schritte);
  return fertig(schritte, kand, v, baum, { typ: 'wurzelgleichung', merk: 'wurzelgl', grund: opt.grund, probePflicht: true, bedingung: 'Quadrieren ist keine Äquivalenzumformung – dabei können Scheinlösungen entstehen. Deshalb jeden Wert in die ursprüngliche Gleichung einsetzen:' });
}
// Gleichung gilt für alle x, für die die Wurzeln definiert sind
function wurzelAlle(baum, v, schritte) {
  const radikanden = [];
  const sammle = (k) => { if (k.t === 'fn' && k.n === 'sqrt' && mitVariable(k.a)) radikanden.push(k.a); [k.a, k.b, k.z, k.n, k.l, k.r].filter((x) => x && typeof x === 'object' && x.t).forEach(sammle); if (k.t === 'add') k.a.forEach((x) => sammle(x.k)); if (k.t === 'mul') k.a.forEach(sammle); };
  sammle(baum.original || baum);
  let unten = -Infinity, oben = Infinity, ut = '', ot = '';
  for (const a of radikanden) {
    const p = alsPoly(a);
    if (!p || p.grad(v) !== 1) throw new NichtUmformbar();
    const g = p.koef(v, 0).neg().div(p.koef(v, 1));
    if (p.koef(v, 1).vz > 0) { if (g.wert > unten) { unten = g.wert; ut = bTex(g); } } else if (g.wert < oben) { oben = g.wert; ot = bTex(g); }
  }
  const t = unten > oben ? '\\mathbb{L} = \\{\\,\\}' : `\\mathbb{L} = \\left${unten === -Infinity ? ']-\\infty' : `[${ut}`};\\,${oben === Infinity ? '\\infty\\right[' : `${ot}\\right]`}`;
  schritte.push({ titel: 'Für alle zulässigen Werte erfüllt', zeilen: ['Die Gleichung stimmt immer, sobald alle Wurzeln definiert sind – also wenn jeder Radikand \\(\\ge 0\\) ist.'], tex: t });
  return { schritte, typ: 'wurzelgleichung', merk: 'wurzelgl', variable: v, loesungen: [], art: 'unendlich', text: 'Unendlich viele Lösungen', tex: t };
}

function wurzelRek(L, R, v, schritte, opt, tiefe) {
  if (tiefe > 4) throw new NichtUmformbar();
  const s = sortiere(L, R, IST.wurzel);
  if (!s) throw new NichtUmformbar();
  if (!s.kern.length) {
    const r = loeseTeil(L, R, v, opt, schritte);
    return r.alle ? { alle: true } : r.loesungen;
  }
  if (s.kern.length > 2) throw new NichtUmformbar();
  // eine Wurzel isolieren (bevorzugt links); eine zweite Wurzel auf derselben Seite kommt auf die andere Seite
  const wahl = s.kern.find((x) => x.seite === 'l') || s.kern[0];
  const andere = s.kern.filter((x) => x !== wahl).map((x) => (x.seite === wahl.seite ? { ...x, seite: x.seite === 'l' ? 'r' : 'l', s: -x.s } : x));
  const flip = wahl.seite === 'r';
  const sg = (x) => ((x.seite === wahl.seite) ? -x.s : x.s);
  // Rest: Polynom + evtl. eine Wurzel
  let P = new MPoly(), konst = null;
  for (const x of s.sonst) { const q = alsPoly(x.k); if (!q) { P = null; break; } P = sg(x) > 0 ? P.add(q) : P.sub(q); }
  if (!P || !P.variablen().every((n) => n === v)) {
    // Rest ohne Variable, aber mit Wurzel o. Ä. (z. B. √(x+2) = √12): Quadrat muss rational sein
    const rk = andere.length ? null : restKonst(s.sonst.map((x) => (flip ? { ...x, seite: x.seite === 'l' ? 'r' : 'l' } : x)));
    const q = rk && rationalNah(rk.w * rk.w);
    if (!rk || !q) throw new NichtUmformbar();
    konst = { ...rk, q };
    P = MPoly.zahl(new Bruch(0));
  }
  const kWahl = wahl.z.koeff.skal(new Bruch(wahl.s));
  const links = kWahl.konstant && kWahl.wert.eq(1) ? wahl.z.kern : kWahl.konstant && kWahl.wert.eq(-1) ? { t: 'add', a: [{ s: -1, k: wahl.z.kern }] } : { t: 'mul', a: [kl(ausPoly(kWahl)), wahl.z.kern] };
  let rechtsTex, rechtsQuadrat, zeile;
  if (konst) {
    rechtsTex = konst.t;
    rechtsQuadrat = zahl(konst.q);
    zeile = `Rechts: \\(\\left(${konst.t}\\right)^2 = ${bTex(konst.q)}\\).`;
    if (konst.w < 0 && kWahl.konstant && kWahl.wert.vz > 0) {
      schritte.push({ titel: 'Wurzel ist nie negativ', zeilen: ['Eine Wurzel ist immer \\(\\ge 0\\). Hier müsste sie negativ sein – es gibt keine Lösung.'] });
      return [];
    }
  } else if (!andere.length) {
    const rk = ausPoly(P);
    rechtsTex = tex(rk);
    rechtsQuadrat = P.terme.length > 1 ? { t: 'pow', a: kl(rk), b: zahl(2) } : P.terme.length ? { t: 'pow', a: rk.t === 'add' ? kl(rk) : rk, b: zahl(2) } : zahl(0);
    if (P.terme.length === 1 && rk.t === 'add') rechtsQuadrat = { t: 'pow', a: { t: 'kl', a: rk }, b: zahl(2) };
    // rechts eine negative Zahl → keine Lösung (Wurzel ist nie negativ)
    if (P.konstant && kWahl.konstant && P.wert.div(kWahl.wert).vz < 0) {
      schritte.push({ titel: 'Wurzel allein stellen', tex: `${tex(links)} = ${rechtsTex}` });
      schritte.push({ titel: 'Wurzel ist nie negativ', zeilen: ['Eine Wurzel ist immer \\(\\ge 0\\). Hier müsste sie negativ sein – es gibt keine Lösung.'] });
      return [];
    }
  } else {
    const o = andere[0];
    const c = o.z.koeff.skal(new Bruch(sg(o)));
    if (!c.konstant) throw new NichtUmformbar();
    const cw = c.wert, B = ohneKl(o.z.kern.a);
    const wTex = `${cw.eq(1) ? '' : cw.eq(-1) ? '-' : bTex(cw)}${tex(o.z.kern)}`;
    rechtsTex = P.null ? wTex : `${polyTex(P)} ${wTex.startsWith('-') ? '- ' + wTex.slice(1) : '+ ' + wTex}`;
    // (P + c√B)² = P² + 2cP√B + c²B
    const teile = [];
    if (!P.null) teile.push({ s: 1, k: P.terme.length > 1 ? { t: 'pow', a: kl(ausPoly(P)), b: zahl(2) } : ausPoly(P.mul(P)) });
    if (!P.null) teile.push({ s: 1, k: P.konstant ? { t: 'mul', a: [zahl(cw.mul(2).mul(P.wert)), o.z.kern] } : { t: 'mul', a: [zahl(cw.mul(2)), kl(ausPoly(P)), o.z.kern] } });
    teile.push({ s: 1, k: cw.mul(cw).eq(1) ? kl(B) : { t: 'mul', a: [zahl(cw.mul(cw)), kl(B)] } });
    rechtsQuadrat = summe(teile);
    zeile = P.null ? 'Rechts: \\((c\\sqrt{B})^2 = c^2 \\cdot B\\).' : 'Rechts mit der binomischen Formel quadrieren: \\((a+b)^2 = a^2 + 2ab + b^2\\), dabei ist \\((\\sqrt{B})^2 = B\\).';
  }
  const istAllein = s.kern.length === 1 && s.sonst.every((x) => x.seite !== wahl.seite) && !flip && wahl.s === 1;
  if (!istAllein) schritte.push({ titel: andere.length ? 'Eine Wurzel allein stellen' : 'Wurzel allein stellen', zeilen: [andere.length ? 'Bei zwei Wurzeln kommt auf jede Seite eine Wurzel – dann wird quadriert.' : 'Die Wurzel kommt allein auf eine Seite, alles andere auf die andere.'], tex: `${tex(links)} = ${rechtsTex}` });
  const A = ohneKl(wahl.z.kern.a);
  const L2 = kWahl.konstant && kWahl.wert.abs().eq(1) ? A : { t: 'mul', a: [{ t: 'pow', a: kl(ausPoly(kWahl)), b: zahl(2) }, kl(A)] };
  schritte.push({ titel: 'Quadrieren', op: '(\\ldots)^2', zeilen: ['Beide Seiten quadrieren, damit die Wurzel verschwindet: \\((\\sqrt{A})^2 = A\\).', ...(zeile ? [zeile] : []), 'Achtung: Quadrieren kann Scheinlösungen erzeugen – am Ende ist die Probe Pflicht.'], tex: gl(L2, rechtsQuadrat) });
  return wurzelRek(L2, rechtsQuadrat, v, schritte, opt, tiefe + 1);
}

// ---------- Potenzgleichungen mit gebrochenem Exponenten / n-te Wurzel ----------
function potenzGl(baum, v, schritte, opt) {
  const s = sortiere(baum.l, baum.r, IST.potenz);
  if (!s || s.kern.length !== 1) throw new NichtUmformbar();
  const e = s.kern[0];
  const k = e.z.koeff.skal(new Bruch(e.seite === 'l' ? e.s : -e.s));
  const rest = restKonst(s.sonst);
  if (!k.konstant || !rest) throw new NichtUmformbar();
  const kern = e.z.kern, A = ohneKl(kern.a), rp = alsPoly(kern.b);
  if (!rp || !rp.konstant || rp.null) throw new NichtUmformbar();
  const r = rp.wert;
  const c = rest.b ? kVon(rest.b.div(k.wert)) : { b: null, w: rest.w / k.wert.wert, t: k.wert.eq(1) ? rest.t : `\\frac{${rest.t}}{${bTex(k.wert)}}` };
  if (s.sonst.some((x) => x.seite === e.seite) || !k.wert.eq(1) || e.seite === 'r') schritte.push({ titel: kern.wurzel ? 'Wurzel allein stellen' : 'Potenz allein stellen', op: k.wert.eq(1) ? undefined : `: ${k.wert.vz < 0 || !k.wert.ganz ? `\\left(${bTex(k.wert)}\\right)` : bTex(k.wert)}`, zeilen: ['Alles andere auf die andere Seite bringen.'], tex: `${tex(kern)} = ${c.t}` });
  const fertigP = (kand) => fertig(schritte, kand, v, baum, { typ: kern.wurzel ? 'wurzelgleichung' : 'potenzgleichung', merk: kern.wurzel ? 'wurzelgl' : 'potenzgl', grund: opt.grund, probePflicht: true, bedingung: 'Potenzieren kann Scheinlösungen erzeugen. Deshalb jeden Wert in die ursprüngliche Gleichung einsetzen:' });
  if (c.w < 0 || (c.w === 0 && r.vz < 0)) {
    schritte.push({ titel: kern.wurzel ? 'Wurzel ist nie negativ' : 'Keine Lösung', zeilen: [kern.wurzel ? 'Eine Wurzel ist immer \\(\\ge 0\\) – sie kann nicht negativ sein.' : 'Eine Potenz mit gebrochenem Exponenten ist nur für Basen \\(\\ge 0\\) erklärt und dann nie negativ' + (r.vz < 0 ? ' (und nie 0)' : '') + '.'] });
    return fertigP([]);
  }
  const inv = new Bruch(1).div(r);
  const exakt = c.b ? bruchHoch(c.b, inv) : null;
  const invTex = inv.ganz ? bTex(inv) : `\\frac{${inv.z}}{${inv.n}}`.replace('{-', '-{');
  const wert = exakt ? kVon(exakt) : { b: null, w: c.w ** inv.wert, t: `${c.b && (c.b.vz < 0 || !c.b.ganz) ? `\\left(${c.t}\\right)` : c.t}^{${invTex}}` };
  schritte.push({
    titel: kern.wurzel ? `Beide Seiten hoch ${kern.wurzel}` : `Beide Seiten hoch ${inv.ganz ? inv.z : `${inv.z}/${inv.n}`}`,
    op: `(\\ldots)^{${invTex}}`,
    zeilen: [kern.wurzel ? `Die ${kern.wurzel}. Wurzel wird durch „hoch ${kern.wurzel}“ rückgängig gemacht: \\(\\left(\\sqrt[${kern.wurzel}]{A}\\right)^{${kern.wurzel}} = A\\).` : `Mit dem Kehrwert des Exponenten potenzieren: \\(\\left(A^{${bTex(r)}}\\right)^{${invTex}} = A^1 = A\\).`],
    tex: `${tex(A)} = ${exakt ? `${c.b && (c.b.vz < 0 || !c.b.ganz) ? `\\left(${c.t}\\right)` : c.t}^{${invTex}} = ${wert.t}` : `${wert.t} \\approx ${dezTex(wert.w, 4)}`}`,
  });
  const kand = loeseNach(A, wert, v, schritte, opt);
  return fertigP(kand || []);
}

// ---------- Exponentialgleichungen ----------
const potTex = (b, eTex) => `${basisTex(b)}^{${eTex}}`;
const koeffTex = (K, rest) => {
  if (K.konstant) { const w = K.wert; return w.eq(1) ? rest : w.eq(-1) ? `-${rest}` : `${bTex(w)} \\cdot ${rest}`; }
  return `${K.terme.length > 1 ? `\\left(${polyTex(K)}\\right)` : polyTex(K)} \\cdot ${rest}`;
};
const summenTex = (glieder) => glieder.map((t, i) => (i === 0 ? t : t.startsWith('-') ? `- ${t.slice(1)}` : `+ ${t}`)).join(' ') || '0';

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
  if (!s || !s.kern.length) throw new NichtUmformbar();
  if (s.kern.some((x) => { const b = BASIS(x.z.kern.a); return b && b !== 'e' && (b.vz <= 0 || b.eq(1)); })) throw new NichtUmformbar();
  const P = restPoly(s.sonst);
  const rest = restKonst(s.sonst);
  if (!P && !rest) throw new NichtUmformbar();
  const kerne = s.kern.map((x) => ({ K: x.z.koeff.skal(new Bruch(x.seite === 'l' ? x.s : -x.s)), kern: x.z.kern, b: BASIS(x.z.kern.a), f: ohneKl(x.z.kern.b), seite: x.seite }));
  const fertigE = (kand) => fertig(schritte, kand, v, baum, { typ: 'exponentialgleichung', merk: 'exponential', grund: opt.grund });

  // a) genau ein Potenzglied: k·b^f = r
  if (kerne.length === 1 && rest && kerne[0].K.konstant) {
    const e = kerne[0], k = e.K.wert;
    if (!e.b) throw new NichtUmformbar();
    const r = rest.b ? kVon(rest.b.div(k)) : { b: null, w: rest.w / k.wert, t: k.eq(1) ? rest.t : `\\frac{${rest.t}}{${bTex(k)}}` };
    const pot = potTex(e.b, tex(e.f));
    if (s.sonst.some((x) => x.seite === e.seite) || !k.eq(1) || e.seite === 'r') schritte.push({ titel: 'Potenz allein stellen', op: k.eq(1) ? undefined : `: ${k.vz < 0 || !k.ganz ? `\\left(${bTex(k)}\\right)` : bTex(k)}`, zeilen: ['Die Potenz mit der Variablen allein auf eine Seite bringen.'], tex: `${pot} = ${r.t}` });
    return fertigE(expEinfach(e.b, e.f, r, v, schritte, opt));
  }

  // b) gemeinsame Basis suchen
  if (kerne.every((x) => x.b) && kerne.every((x) => alsPoly(x.f))) {
    let c = null, ps;
    if (kerne.every((x) => x.b === 'e')) { c = 'e'; ps = kerne.map(() => new Bruch(1)); }
    else if (kerne.every((x) => x.b !== 'e')) {
      if (kerne.every((x) => x.b.eq(kerne[0].b))) { c = kerne[0].b; ps = kerne.map(() => new Bruch(1)); }
      for (let cc = 2; cc <= 50 && !c; cc++) { const a2 = kerne.map((x) => potenzVon(new Bruch(cc), x.b)); if (a2.every((x) => x && x.ganz)) { c = new Bruch(cc); ps = a2; } }
    }
    if (c) {
      const zeilen = [];
      const E = kerne.map((x, i) => {
        const e = alsPoly(x.f).skal(ps[i]);
        if (!ps[i].eq(1)) zeilen.push(`\\(${tex(x.kern)} = \\left(${basisTex(c)}^{${bTex(ps[i])}}\\right)^{${tex(x.f)}} = ${potTex(c, polyTex(e))}\\)`);
        return e;
      });
      if (zeilen.length) {
        schritte.push({ titel: 'Gleiche Basis herstellen', zeilen: [`Alle Potenzen mit der Basis \\(${basisTex(c)}\\) schreiben:`, ...zeilen], tex: `${summenTex(kerne.map((x, i) => koeffTex(x.K, potTex(c, polyTex(E[i])))))} = ${P ? polyTex(P) : rest ? rest.t : '\\ldots'}` });
      }
      // zwei Potenzen, nichts sonst: Exponenten vergleichen
      if (kerne.length === 2 && (P?.null) && kerne.every((x) => x.K.konstant) && kerne[0].K.wert.eq(kerne[1].K.wert.neg())) {
        const [i, j] = kerne[0].seite === 'l' ? [0, 1] : [1, 0];
        const fl = ausPoly(E[i]), gr = ausPoly(E[j]);
        schritte.push({ titel: 'Exponenten vergleichen', zeilen: ['Gleiche Basis – dann müssen die Exponenten gleich sein.'], tex: gl(fl, gr) });
        const res = loeseTeil(fl, gr, v, opt, schritte);
        if (res.alle) return { schritte, typ: 'exponentialgleichung', merk: 'exponential', variable: v, loesungen: [], art: 'unendlich', text: 'Allgemeingültig', tex: '\\mathbb{L} = \\mathbb{R}' };
        return fertigE(res.loesungen);
      }
      // Konstanten im Exponenten abspalten: c^(g+k) = c^k · c^g
      const teile = kerne.map((x, i) => {
        const k = E[i].wert;
        if (kerne.length > 1 && c !== 'e' && k.ganz && !k.null) return { K: x.K.skal(bruchHoch(c, k)), g: E[i].sub(MPoly.zahl(k)), k };
        return { K: x.K, g: E[i], k: null };
      });
      const zer = teile.filter((t) => t.k);
      if (zer.length) {
        schritte.push({ titel: 'Potenzen zerlegen', zeilen: ['Die Zahl im Exponenten abspalten: \\(a^{x+k} = a^k \\cdot a^x\\).', ...zer.map((t) => `\\(${potTex(c, polyTex(t.g.add(MPoly.zahl(t.k))))} = ${t.k.eq(1) ? '' : `${potTex(c, bTex(t.k))} \\cdot ${potTex(c, polyTex(t.g))} = `}${bTex(bruchHoch(c, t.k))} \\cdot ${potTex(c, polyTex(t.g))}\\)`)], tex: `${summenTex(teile.map((t) => koeffTex(t.K, potTex(c, polyTex(t.g)))))} = ${P ? polyTex(P) : rest ? rest.t : '\\ldots'}` });
      }
      // nach Exponent gruppieren
      const gruppen = [];
      for (const t of teile) { const g = gruppen.find((y) => y.g.gleich(t.g)); if (g) g.K = g.K.add(t.K); else gruppen.push({ g: t.g, K: t.K }); }
      const echte = gruppen.filter((g) => !g.K.null);
      if (!echte.length) {
        if (!rest) throw new NichtUmformbar();
        schritte.push({ titel: 'Zusammenfassen', zeilen: ['Die Potenzen heben sich weg.'], tex: `0 = ${rest.t}` });
        if (Math.abs(rest.w) < 1e-12) return { schritte, typ: 'exponentialgleichung', merk: 'exponential', variable: v, loesungen: [], art: 'unendlich', text: 'Allgemeingültig', tex: '\\mathbb{L} = \\mathbb{R}' };
        return fertigE([]);
      }
      // eine Potenz: ausklammern
      if (echte.length === 1) {
        const { g, K } = echte[0];
        const pot = potTex(c, polyTex(g));
        if (gruppen.length < teile.length || !K.konstant) schritte.push({ titel: 'Ausklammern', zeilen: [`\\(${pot}\\) ausklammern bzw. gleiche Potenzen zusammenfassen.`], tex: `${koeffTex(K, pot)} = ${P ? polyTex(P) : rest.t}` });
        if (!K.konstant) {
          if (!P || !P.null) throw new NichtUmformbar();
          schritte.push({ titel: 'Satz vom Nullprodukt', zeilen: [`\\(${pot}\\) ist immer größer als 0 und kann nie 0 werden. Also muss der andere Faktor 0 sein.`], tex: `${polyTex(K)} = 0` });
          const r = loeseTeil(ausPoly(K), zahl(0), v, opt, schritte);
          return fertigE(r.loesungen);
        }
        if (!rest) throw new NichtUmformbar();
        const k = K.wert;
        const r = rest.b ? kVon(rest.b.div(k)) : { b: null, w: rest.w / k.wert, t: `\\frac{${rest.t}}{${bTex(k)}}` };
        if (!k.eq(1)) schritte.push({ titel: 'Potenz allein stellen', op: `: ${k.vz < 0 || !k.ganz ? `\\left(${bTex(k)}\\right)` : bTex(k)}`, tex: `${pot} = ${r.t}` });
        return fertigE(expEinfach(c, ausPoly(g), r, v, schritte, opt));
      }
      // mehrere Potenzen: Substitution z = c^(u·h)
      if (rest && echte.every((g) => g.K.konstant)) {
        const lin = echte.map((y) => y.g);
        const h = lin[0];
        const ms = lin.map((g) => { const q = g.terme.length && h.terme.length ? g.terme[0].c.div(h.terme[0].c) : null; return q && g.gleich(h.skal(q)) ? q : null; });
        if (ms.every(Boolean)) {
          const nenner = ms.reduce((m, q) => kgVZ(m, q.n), 1);
          const zaehler = ms.map((q) => q.mul(nenner).z);
          const t = zaehler.reduce((a2, b2) => ggTZ(a2, b2));
          const u = new Bruch(t, nenner);
          const ns = zaehler.map((z2) => z2 / t);
          const min = Math.min(0, ...ns), max = Math.max(...ns) - min;
          if (max <= 4 && max >= 2) {
            const uh = h.skal(u);
            const zPot = potTex(c, polyTex(uh));
            const terme = echte.map((y, i) => ({ c: y.K.wert, e: { z: ns[i] - min } }));
            if (rest.b) terme.push({ c: rest.b.neg(), e: { z: -min } });
            else throw new NichtUmformbar();
            const Q = new MPoly(terme);
            if (min < 0) schritte.push({ titel: `Mit ${klar(potTex(c, polyTex(uh.skal(new Bruch(-min)))))} multiplizieren`, op: `\\cdot ${potTex(c, polyTex(uh.skal(new Bruch(-min))))}`, zeilen: ['So verschwinden die negativen Exponenten: \\(a^{-x} \\cdot a^{x} = a^0 = 1\\).'], tex: `${summenTex(echte.map((y, i) => (ns[i] - min === 0 ? bTex(y.K.wert) : koeffTex(y.K, potTex(c, polyTex(uh.skal(new Bruch(ns[i] - min))))))))} = ${koeffTex(MPoly.zahl(rest.b), potTex(c, polyTex(uh.skal(new Bruch(-min)))))}` });
            const hoch = (n) => (n === 1 ? potTex(c, polyTex(uh)) : potTex(c, polyTex(uh.skal(new Bruch(n)))));
            schritte.push({ titel: 'Substitution', zeilen: [`Setze \\(z = ${zPot}\\). ${[...new Set(ns.map((n) => n - min).filter((n) => n >= 2))].map((n) => `Dann ist \\(${hoch(n)} = \\left(${zPot}\\right)^{${n}} = z^{${n}}\\)`).join(', ')}.`], tex: `${polyTex(Q)} = 0` });
            const r = polynomGleichung({ t: 'gl', l: ausPoly(Q), r: zahl(0) }, { ohneKopf: true, methode: opt.methode });
            schritte.push(...r.schritte.filter((x) => x.titel !== 'Grundmenge prüfen'));
            const kand = [];
            const fx = ausPoly(uh);
            for (const zl of r.loesungen || []) {
              if (zl.wert <= 0) { schritte.push({ titel: 'Rücksubstitution', zeilen: [`\\(${zPot} = ${zl.tex}\\) hat keine Lösung, weil eine Potenz immer positiv ist.`] }); continue; }
              schritte.push({ titel: 'Rücksubstitution', tex: `${zPot} = ${zl.tex}` });
              const rr = zl.z && zl.z.rational ? kVon(zl.z.r) : { b: null, w: zl.wert, t: zl.tex };
              kand.push(...expEinfach(c, fx, rr, v, schritte, opt));
            }
            return fertigE(kand);
          }
        }
      }
    }
  }

  // c) zwei Potenzen mit verschiedenen Basen: k1·a^f = k2·b^g
  if (kerne.length === 2 && P?.null && kerne.every((x) => x.b && x.K.konstant && alsPoly(x.f)) && kerne[0].seite !== kerne[1].seite) {
    const l = kerne.find((x) => x.seite === 'l'), r = kerne.find((x) => x.seite === 'r');
    const k1 = l.K.wert, k2 = r.K.wert.neg();
    if (k1.vz * k2.vz < 0) { schritte.push({ titel: 'Keine Lösung', zeilen: ['Potenzen sind immer positiv – die beiden Seiten haben verschiedene Vorzeichen.'] }); return fertigE([]); }
    const fp = alsPoly(l.f), gp = alsPoly(r.f);
    if (fp.gleich(gp) && l.b !== 'e' && r.b !== 'e') {
      // durch b^f teilen: (a/b)^f = k2/k1
      const q = l.b.div(r.b), kk = k2.div(k1);
      schritte.push({ titel: 'Gleiche Exponenten zusammenfassen', zeilen: [`Beide Seiten durch \\(${k1.eq(1) ? '' : bTex(k1)}${tex(r.kern)}\\) teilen und \\(\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n\\) nutzen.`], tex: `${potTex(q, tex(l.f))} = ${bTex(kk)}` });
      return fertigE(expEinfach(q, l.f, kVon(kk), v, schritte, opt));
    }
    if (fp.grad(v) > 1 || gp.grad(v) > 1) throw new NichtUmformbar();
    const l1 = Math.log(basisWert(l.b)), l2 = Math.log(basisWert(r.b));
    const ln = (b) => (b === 'e' ? '' : ` \\cdot \\ln(${bTex(b)})`);
    const lk = (k) => (k.eq(1) ? '' : `\\ln(${bTex(k.abs())}) + `);
    const ft = (f) => (f.t === 'add' ? `\\left(${tex(f)}\\right)` : tex(f));
    schritte.push({ titel: 'Logarithmieren', zeilen: ['Beide Seiten logarithmieren und die Gesetze \\(\\ln(a \\cdot b) = \\ln(a) + \\ln(b)\\) und \\(\\ln(b^f) = f \\cdot \\ln(b)\\) anwenden.'], tex: `${lk(k1)}${ft(l.f)}${ln(l.b)} = ${lk(k2)}${ft(r.f)}${ln(r.b)}` });
    const a = fp.koef(v, 1).wert * l1 - gp.koef(v, 1).wert * l2;
    const bb = gp.koef(v, 0).wert * l2 - fp.koef(v, 0).wert * l1 + Math.log(Math.abs(k2.wert)) - Math.log(Math.abs(k1.wert));
    if (Math.abs(a) < 1e-14) throw new NichtUmformbar();
    const x = bb / a;
    schritte.push({ titel: `Nach ${v} auflösen`, zeilen: [`Alle Glieder mit \\(${v}\\) auf eine Seite, \\(${v}\\) ausklammern und durch den Faktor teilen.`], tex: `${v} \\approx ${dezTex(x, 4)}` });
    return fertigE([{ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` }]);
  }
  throw new NichtUmformbar();
}
const ggTZ = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const kgVZ = (a, b) => Math.abs(a * b) / ggTZ(a, b);

// b^f = r lösen → Kandidaten; r = { b: Bruch | null, w, t }
function expEinfach(b, f, r, v, schritte, opt) {
  const pot = potTex(b, tex(f));
  if (r.w <= 0) {
    schritte.push({ titel: 'Potenz ist immer positiv', zeilen: [`\\(${basisTex(b)}^{\\ldots}\\) ist für jede Zahl größer als 0 – die Gleichung hat keine Lösung.`], tex: `${pot} = ${r.t} \\le 0` });
    return [];
  }
  const m = r.b ? potenzVon(b, r.b) : rationalNah(Math.log(r.w) / Math.log(basisWert(b)));
  if (m) {
    schritte.push({ titel: 'Gleiche Basis', zeilen: [`\\(${r.t}\\) als Potenz von \\(${basisTex(b)}\\) schreiben, dann die Exponenten vergleichen.`], tex: `${pot} = ${potTex(b, bTex(m))} \\;\\Rightarrow\\; ${tex(f)} = ${bTex(m)}` });
    return loeseNach(f, kVon(m), v, schritte, opt) || [];
  }
  const w = Math.log(r.w) / Math.log(basisWert(b));
  const lt = logTex(b, r.t);
  const kehr = r.b && !r.b.null ? logTex(b, bTex(new Bruch(1).div(r.b))) : null;
  schritte.push({ titel: 'Logarithmieren', zeilen: [`Die Umkehrung von \\(${basisTex(b)}^{\\ldots}\\) ist der Logarithmus ${b === 'e' ? '\\(\\ln\\)' : `zur Basis \\(${bTex(b)}\\)`}.`, ...(b !== 'e' && !b.eq?.(10) ? [`Im Taschenrechner: \\(${lt} = \\frac{\\ln(${r.t})}{\\ln(${bTex(b)})}\\)`] : [])], tex: `${tex(f)} = ${lt} \\approx ${dezTex(w, 4)}` });
  return loeseNach(f, { b: null, w, t: lt, kehr }, v, schritte, opt) || [];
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
      if (r.art === 'unendlich') throw new NichtUmformbar();
      schritte.push(...r.schritte.filter((x) => x.titel !== 'Gleichung' && x.titel !== 'Grundmenge prüfen' && x.titel !== 'Mit der Definitionsmenge vergleichen'));
      return r.loesungen || [];
    }
    return loeseNach(Q, wert, v, schritte, opt);
  };
  if (links.length && rechts.length && P.null) {
    // log(A…) = log(B…)  →  A… = B…
    const QL = zusammen(links.map((x) => glied(x))), QR = zusammen(rechts.map((x) => glied(x)));
    const einfach = links.length === 1 && rechts.length === 1 && links[0].z.koeff.wert.eq(1) && rechts[0].z.koeff.wert.eq(1);
    if (!einfach) schritte.push({ titel: 'Logarithmengesetze', zeilen: ['\\(\\log(a) + \\log(b) = \\log(a \\cdot b)\\), \\(\\log(a) - \\log(b) = \\log\\left(\\frac{a}{b}\\right)\\), \\(k \\cdot \\log(a) = \\log(a^k)\\).', 'So steht auf jeder Seite nur noch ein Logarithmus.'], tex: `${lt(tex(QL))} = ${lt(tex(QR))}` });
    schritte.push({ titel: 'Logarithmen vergleichen', zeilen: ['Gleiche Logarithmen haben gleiche Argumente.'], tex: gl(QL, QR) });
    const r = loeseGleichung({ t: 'gl', l: QL, r: QR }, { methode: opt.methode });
    if (r.art === 'unendlich') throw new NichtUmformbar();
    schritte.push(...r.schritte.filter((x) => x.titel !== 'Gleichung' && x.titel !== 'Grundmenge prüfen' && x.titel !== 'Mit der Definitionsmenge vergleichen'));
    kand = r.loesungen || [];
  } else {
    // Σ k·log(A) = c (alle Logarithmen nach links)
    let c = P.wert;
    let kerne = s.kern;
    // nur ein Logarithmus mit Faktor: zuerst durch den Faktor teilen
    if (kerne.length === 1 && !kerne[0].z.koeff.wert.abs().eq(1)) {
      const k = kerne[0].z.koeff.wert.mul(kerne[0].s * (kerne[0].seite === 'l' ? 1 : -1));
      const A = ohneKl(kerne[0].z.kern.a);
      c = c.div(k);
      schritte.push({ titel: 'Logarithmus allein stellen', op: `: ${k.vz < 0 ? `\\left(${k.tex()}\\right)` : k.tex()}`, zeilen: ['Alles andere auf die andere Seite bringen und durch den Faktor vor dem Logarithmus teilen.'], tex: `${lt(tex(A))} = ${c.tex()}` });
      kerne = [{ ...kerne[0], s: 1, seite: 'l', z: { ...kerne[0].z, koeff: MPoly.zahl(new Bruch(1)) } }];
    }
    const Q = zusammen(kerne.map((x) => glied(x, x.seite === 'l' ? 1 : -1)));
    const ohneZahlLinks = !s.sonst.some((x) => x.seite === 'l');
    if (kerne === s.kern && (s.kern.length > 1 || !s.kern[0].z.koeff.wert.eq(1) || !ohneZahlLinks || s.kern[0].seite === 'r')) {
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

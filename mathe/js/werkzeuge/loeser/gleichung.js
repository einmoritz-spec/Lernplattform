// Gleichungen lösen: Seiten vereinfachen, dann Äquivalenzumformungen (linear), Polynomverfahren (Grad ≥ 2),
// Satz vom Nullprodukt, Bruchgleichungen (Definitionsmenge, Hauptnenner) und Formeln umstellen

import { Bruch, kgV } from '../../core/bruch.js';
import { Zahl } from '../../core/zahl.js';
import { enthaelt, kinder, MPoly, alsPoly, ausPoly, tex, polyTex, zahl, variablenVon, echteVariablen, nennerMitVariable, alsRational, wertBruch, wertZahl, einsetzen, EingabeFehler } from '../../core/symbolik.js';
import { zerlege, zerlegungTex, ausMPoly, zuMPoly, kgVZerlegung, teileZerlegung } from '../../core/faktor.js';
import { schritt as termSchritt } from './vereinfachen.js';
import { loesePoly, exakt, ordinal } from './polygleichung.js';
import { stelleUm } from './formel.js';
import { istTranszendent, loeseTranszendent, loeseMitZahlen } from './transzendent.js';
import { loeseUngleichung } from './ungleichung.js';

export const GRUNDMENGEN = { N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', R: '\\mathbb{R}' };
const liegtIn = (l, g) => {
  const rational = !!l.z && l.z.rational, ganz = rational && l.z.r.ganz;
  if (g === 'R') return true;
  if (g === 'Q') return rational;
  if (g === 'Z') return ganz;
  return ganz && l.wert >= 0;
};

const gl = (l, r) => `${tex(l)} = ${tex(r)}`;
const klB = (b) => (b.vz < 0 || !b.ganz ? `\\left(${b.tex()}\\right)` : b.tex());
const monoT = (c, v) => (c.eq(1) ? v : c.eq(-1) ? `-${v}` : `${c.tex()}${v}`);
const opTerm = (c, v) => { const t = v ? monoT(c.abs(), v) : c.abs().tex(); return c.vz > 0 ? `- ${t}` : `+ ${t}`; };
const klKnoten = (k) => (k.t === 'add' ? { t: 'kl', a: k } : k);
const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);

// ---------- Einstieg ----------
// x^(-n) → 1/x^n (Variable in der Basis, negativer ganzzahliger Exponent)
function negativeExponenten(k) {
  const neu = (x) => negativeExponenten(x);
  switch (k.t) {
    case 'gl': return { ...k, l: neu(k.l), r: neu(k.r) };
    case 'add': return { ...k, a: k.a.map((x) => ({ s: x.s, k: neu(x.k) })) };
    case 'mul': return { ...k, a: k.a.map(neu) };
    case 'div': return { ...k, z: neu(k.z), n: neu(k.n) };
    case 'kl': case 'neg': case 'fn': return { ...k, a: neu(k.a) };
    case 'pow': {
      const a = neu(k.a);
      let e = null;
      try { e = alsPoly(k.b); } catch { e = null; }
      if (e && e.konstant && k.b.t !== 'z' && e.wert.ganz && e.wert.z >= 0 && !k.wurzel) return { ...k, a, b: zahl(e.wert) };
      if (variablenVon(a).size && e && e.konstant && e.wert.ganz && e.wert.z < 0) {
        const n = -e.wert.z;
        return { t: 'div', z: zahl(1), n: n === 1 ? (a.t === 'kl' ? a.a : a) : { t: 'pow', a: a.t === 'add' ? { t: 'kl', a } : a, b: zahl(n) } };
      }
      return { ...k, a, b: neu(k.b) };
    }
  }
  return k;
}

// Zahlen ohne Variable wie √16, |−2|, lg(100) oder sin(π/6) sofort ausrechnen, wenn ein Bruch herauskommt
const rechenbar = (k) => (k.t === 'fn' || (k.t === 'pow' && (k.wurzel || k.b.t === 'div' || (k.b.t === 'kl' && k.b.a.t === 'div')))) && !echteVariablen(k).length;
const bruchVon = (w) => { for (let n = 1; n <= 1000; n++) { const z = Math.round(w * n); if (Math.abs(z / n - w) <= 1e-13 * Math.max(1, Math.abs(w))) return new Bruch(z, n); } return null; };
export function konstantenAusrechnen(k, grad = false) {
  if (rechenbar(k)) {
    const w = wertZahl(k, { __grad: grad });
    const b = Number.isFinite(w) && Math.abs(w) < 1e9 ? bruchVon(w) : null;
    if (b) return zahl(b);
  }
  if (!kinder(k).length) return k;
  let anders = false;
  const n = (x) => { const y = konstantenAusrechnen(x, grad); if (y !== x) anders = true; return y; };
  let neu = k;
  switch (k.t) {
    case 'add': neu = { ...k, a: k.a.map((x) => ({ s: x.s, k: n(x.k) })) }; break;
    case 'mul': neu = { ...k, a: k.a.map(n) }; break;
    case 'div': neu = { ...k, z: n(k.z), n: n(k.n) }; break;
    case 'pow': neu = { ...k, a: n(k.a), b: n(k.b) }; break;
    case 'neg': case 'kl': case 'fn': neu = { ...k, a: n(k.a) }; break;
    case 'gl': neu = { ...k, l: n(k.l), r: n(k.r) }; break;
  }
  return anders ? neu : k;
}

export function loeseGleichung(baum, opt = {}) {
  const ausgerechnet = konstantenAusrechnen(baum, opt.winkel === 'grad');
  if (ausgerechnet !== baum) {
    const r = loeseGleichung(ausgerechnet, opt);
    const schritt = { titel: 'Zahlen ausrechnen', zeilen: ['Ausdrücke ohne Variable kann man sofort ausrechnen.'], tex: tex(ausgerechnet) };
    if (r.schritte?.[0] && ['Gleichung', 'Ungleichung', 'Formel'].includes(r.schritte[0].titel)) r.schritte.splice(0, 1, { ...r.schritte[0], tex: tex(baum) }, schritt);
    else r.schritte?.unshift({ titel: baum.rel ? 'Ungleichung' : 'Gleichung', tex: tex(baum) }, schritt);
    return r;
  }
  const neg = negativeExponenten(baum);
  if (tex(neg) !== tex(baum)) {
    const r = loeseGleichung(neg, opt);
    const negExp = (x) => { if (x.t !== 'pow' || !variablenVon(x.a).size) return false; try { const e = alsPoly(x.b); return !!e && e.konstant && e.wert.vz < 0; } catch { return false; } };
    if (enthaelt(baum, negExp)) r.schritte?.splice(1, 0, { titel: 'Negative Exponenten als Bruch', zeilen: ['\(a^{-n} = \frac{1}{a^n}\)'], tex: `${tex(neg.l)} = ${tex(neg.r)}` });
    if (r.schritte?.[0]?.titel === 'Gleichung') r.schritte[0].tex = `${tex(baum.l)} ${baum.rel ? '' : '='} ${tex(baum.r)}`;
    return r;
  }
  const vars = echteVariablen(baum);
  const basis = gesuchteBasis(baum, opt);
  if (basis) return basis;
  if (baum.rel) return loeseUngleichung(baum, opt);
  if (istTranszendent(baum)) return loeseTranszendent(baum, opt);
  const mitPi = [...variablenVon(baum)].some((v) => v === 'π' || v === 'e');
  if (vars.length >= 2 || (mitPi && vars.length)) {
    const nach = opt.nach && vars.includes(opt.nach) ? opt.nach : standardZiel(baum);
    return { ...stelleUm(baum, nach), typ: 'formel', merk: 'formel', variable: nach };
  }
  if (vars.length === 1 && enthaelt(baum, (k) => (k.t === 'fn' || (k.t === 'pow' && k.wurzel)) && !echteVariablen(k).length) && (!alsPoly(baum.l) || !alsPoly(baum.r))) return loeseMitZahlen(baum, vars[0], opt);
  if (nennerMitVariable(baum).length) return bruchgleichung(baum, opt);
  return polynomGleichung(baum, opt);
}

// log_x(8) = 3: Gesucht ist die Basis → x^3 = 8 mit x > 0 und x ≠ 1
function gesuchteBasis(baum, opt) {
  if (baum.rel) return null;
  const seiten = [[ohneKl(baum.l), baum.r], [ohneKl(baum.r), baum.l]];
  const treffer = seiten.find(([k, w]) => k.t === 'fn' && k.n === 'log' && k.basis && ohneKl(k.basis).t === 'v' && !echteVariablen(k.a).length && !echteVariablen(w).length);
  if (!treffer) return null;
  const [k, w] = treffer;
  const v = ohneKl(k.basis).n;
  const c = alsPoly(w), a = alsPoly(k.a);
  if (!c?.konstant || !a?.konstant || !c.wert.ganz || c.wert.null || Math.abs(c.wert.z) > 12 || a.wert.vz <= 0) return null;
  const pot = { t: 'pow', a: { t: 'v', n: v }, b: zahl(c.wert.abs()) };
  const rechts = zahl(c.wert.vz < 0 ? new Bruch(1).div(a.wert) : a.wert);
  const r = polynomGleichung({ t: 'gl', l: pot, r: rechts }, { grund: opt.grund, ohneKopf: true });
  const passt = (l) => l.wert > 0 && Math.abs(l.wert - 1) > 1e-12;
  const drin = (r.loesungen || []).filter(passt);
  const schritte = [
    { titel: 'Gleichung', tex: gl(baum.l, baum.r) },
    { titel: 'Als Potenz schreiben', zeilen: [`\\(\\log_{${v}}(a) = c\\) bedeutet \\(${v}^{c} = a\\). Eine Basis ist immer positiv und nie 1.`], tex: gl(pot, rechts) },
    ...r.schritte.filter((s) => s.titel !== 'Grundmenge prüfen'),
  ];
  return { schritte, typ: 'logarithmusgleichung', merk: 'logarithmus', variable: v, loesungen: drin, art: drin.length ? 'eindeutig' : 'keine', text: drin.length ? 'Eine Lösung' : 'Keine Lösung', tex: drin.length ? `\\mathbb{L} = \\{${drin.map((l) => l.tex).join(';\\ ')}\\}` : '\\mathbb{L} = \\{\\,\\}' };
}

export function standardZiel(baum) {
  const vars = echteVariablen(baum);
  const lAllein = ohneKl(baum.l).t === 'v' ? ohneKl(baum.l).n : null;
  const rechts = echteVariablen({ t: 'gl', l: zahl(0), r: baum.r });
  if (vars.includes('x') && lAllein !== 'x') return 'x';
  return rechts.find((v) => v !== lAllein) || vars.find((v) => v !== lAllein) || vars[0];
}

// ---------- Polynomgleichungen ----------
export function polynomGleichung(baum, { grund = 'R', methode = 'passend', ohneKopf = false } = {}) {
  const schritte = [];
  let L = baum.l, R = baum.r;
  if (!ohneKopf) schritte.push({ titel: 'Gleichung', tex: gl(L, R) });
  if (!alsPoly(L) || !alsPoly(R)) throw new EingabeFehler('Diese Gleichung kann der Löser noch nicht lösen.');
  const vars = [...variablenVon(baum)];

  const np = nullprodukt(L, R, methode);
  if (np) {
    schritte.push(...np.schritte);
    return abschluss(schritte, np.loesungen, np.v, baum, grund, { typ: 'nullprodukt', merk: 'nullprodukt' });
  }

  // Bruchterme mit Zahlnenner: zuerst mit dem Hauptnenner multiplizieren
  const brueche = (k) => (k.t === 'add' ? k.a.map((x) => x.k) : [k]).filter((x) => x.t === 'div' && x.n.t === 'z' && x.n.b.ganz && x.n.b.z > 0);
  const alleBr = [...brueche(L), ...brueche(R)];
  if (alleBr.some((x) => variablenVon(x.z).size)) {
    const hn = alleBr.map((x) => x.n.b.z).reduce((m, x) => kgV(m, x), 1);
    const mal = (k) => {
      const glied = (x) => {
        if (x.t === 'div' && x.n.t === 'z' && x.n.b.ganz) {
          const f = new Bruch(hn).div(x.n.b);
          if (x.z.t === 'z') return zahl(x.z.b.mul(f));
          return f.eq(1) ? klKnoten(x.z) : { t: 'mul', a: [zahl(f), klKnoten(x.z)] };
        }
        if (x.t === 'z') return zahl(x.b.mul(hn));
        return { t: 'mul', a: [zahl(hn), x.t === 'add' || x.t === 'neg' ? { t: 'kl', a: x } : x] };
      };
      if (k.t === 'add') return { t: 'add', a: k.a.map((x) => ({ s: x.s, k: glied(x.k) })) };
      const g = glied(k);
      return g.t === 'kl' ? g.a : g;
    };
    L = mal(L); R = mal(R);
    schritte.push({ titel: 'Mit dem Hauptnenner multiplizieren', op: `\\cdot ${hn}`, zeilen: [`Der Hauptnenner ist ${hn}. Jeder Summand wird mit ${hn} multipliziert – dabei kürzen sich die Nenner weg.`], tex: gl(L, R) });
  }

  for (let i = 0; i < 40; i++) {
    const sl = termSchritt(L), sr = termSchritt(R);
    if (!sl && !sr) break;
    let titel, zeilen;
    if (sl && sr) {
      titel = sl.titel === sr.titel ? sl.titel : `${sl.titel} (links), ${sr.titel} (rechts)`;
      zeilen = [...sl.zeilen.map((z) => `Links: ${z}`), ...sr.zeilen.map((z) => `Rechts: ${z}`)];
    } else ({ titel, zeilen } = sl || sr);
    if (sl) L = sl.knoten;
    if (sr) R = sr.knoten;
    schritte.push({ titel: sl && !sr ? `${titel} (links)` : sr && !sl ? `${titel} (rechts)` : titel, zeilen, tex: gl(L, R) });
  }

  const PL = alsPoly(L), PR = alsPoly(R);
  const D = PL.sub(PR);
  const dv = D.variablen();
  if (!dv.length) {
    const wahr = D.null;
    if (vars.length) schritte.push({ titel: 'Die Variable fällt weg', zeilen: [wahr ? 'Übrig bleibt eine wahre Aussage – jede Zahl ist eine Lösung.' : 'Übrig bleibt eine falsche Aussage – keine Zahl erfüllt die Gleichung.'], tex: `${gl(L, R)}\\quad ${wahr ? '\\text{(wahr)}' : '\\text{(falsch)}'}` });
    return {
      schritte, typ: vars.length ? 'linear' : 'aussage', merk: 'linear', art: wahr ? 'unendlich' : 'keine', loesungen: [], allgemein: wahr,
      text: wahr ? (vars.length ? 'Allgemeingültig' : 'Wahre Aussage') : (vars.length ? 'Keine Lösung' : 'Falsche Aussage'),
      tex: vars.length ? (wahr ? `\\mathbb{L} = ${GRUNDMENGEN[grund]}` : '\\mathbb{L} = \\{\\,\\}') : (wahr ? '\\text{wahr}' : '\\text{falsch}'),
    };
  }
  const v = dv[0];
  if (D.grad(v) === 1) return linear(schritte, PL, PR, v, baum, grund);

  const P = ausMPoly(D, v);
  const reinQ = P.grad === 2 && P.koef(1).null && !P.koef(0).null && (methode === 'passend' || methode === 'wurzel');
  if (reinQ) {
    const a = P.koef(2), c = P.koef(0);
    const t0 = `${a.eq(1) ? '' : a.eq(-1) ? '-' : a.tex()}${v}^{2} = ${c.neg().tex()}`;
    if (schritte[schritte.length - 1]?.tex !== t0) schritte.push({ titel: `${v}² allein stellen`, zeilen: [`Reinquadratische Gleichung: Es gibt kein Glied mit \\(${v}\\). Alle Zahlen auf die rechte Seite, \\(${v}^2\\) bleibt links.`], tex: `${a.eq(1) ? '' : a.eq(-1) ? '-' : a.tex()}${v}^{2} = ${c.neg().tex()}` });
    const r = loesePoly(P, 'wurzel', 0, { isoliert: true });
    schritte.push(...r.schritte);
    return abschluss(schritte, r.loesungen, v, baum, grund, { typ: 'quadratisch', merk: 'wurzel' });
  }
  let P2 = P;
  if (!PR.null) {
    const lead = D.koef(v, D.grad(v));
    if (lead.vz < 0 && !PL.null) {
      // nach rechts bringen, damit vor der höchsten Potenz ein Plus steht
      const lTex = polyTex(PL);
      P2 = ausMPoly(D.neg(), v);
      schritte.push({ titel: 'Alles auf eine Seite bringen', op: PL.terme.length > 1 ? `- \\left(${lTex}\\right)` : lTex.startsWith('-') ? `+ ${lTex.slice(1)}` : `- ${lTex}`, zeilen: ['Auf beiden Seiten die linke Seite abziehen – so bleibt vor der höchsten Potenz ein Plus. Links steht dann 0.'], tex: `0 = ${polyTex(D.neg())}` });
    } else {
      const rTex = polyTex(PR);
      schritte.push({ titel: 'Alles auf eine Seite bringen', op: PR.terme.length > 1 ? `- \\left(${rTex}\\right)` : rTex.startsWith('-') ? `+ ${rTex.slice(1)}` : `- ${rTex}`, zeilen: ['Auf beiden Seiten die rechte Seite abziehen und zusammenfassen. Rechts steht dann 0.'], tex: `${polyTex(D)} = 0` });
    }
  }
  const r = loesePoly(P2, methode);
  schritte.push(...r.schritte);
  return abschluss(schritte, r.loesungen, v, baum, grund, { typ: P2.grad === 2 ? 'quadratisch' : 'hoeher', merk: r.merk || 'hoeher' });
}

// ---------- Satz vom Nullprodukt ----------
function nullprodukt(L, R, methode) {
  const null0 = (k) => ohneKl(k).t === 'z' && ohneKl(k).b.null;
  const seite = null0(R) ? ohneKl(L) : null0(L) ? ohneKl(R) : null;
  if (!seite) return null;
  let faktoren = [];
  const sammle = (k) => {
    k = ohneKl(k);
    if (k.t === 'mul') k.a.forEach(sammle);
    else if (k.t === 'neg') sammle(k.a);
    else if (k.t === 'add' && k.a.length === 1) sammle(k.a[0].k);
    else if (k.t === 'pow' && k.b.t === 'z' && k.b.b.ganz && k.b.b.z >= 1) faktoren.push({ k: k.a, hoch: k.b.b.z });
    else faktoren.push({ k, hoch: 1 });
  };
  sammle(seite);
  faktoren = faktoren.map((f) => ({ ...f, p: alsPoly(f.k) }));
  if (faktoren.some((f) => !f.p)) return null;
  const echt = faktoren.filter((f) => !f.p.konstant);
  const vs = [...new Set(echt.flatMap((f) => f.p.variablen()))];
  if (vs.length !== 1) return null;
  if (!(echt.length >= 2 || echt.some((f) => f.hoch >= 2))) return null;
  const v = vs[0];
  const schritte = [{ titel: 'Satz vom Nullprodukt', zeilen: ['Ein Produkt ist genau dann 0, wenn mindestens ein Faktor 0 ist. Jeder Faktor wird einzeln gleich 0 gesetzt – ausmultiplizieren ist nicht nötig.'], tex: echt.map((f) => `${tex(ohneKl(f.k))} = 0`).join(' \\quad\\text{oder}\\quad ') }];
  const loes = [];
  echt.forEach((f, i) => {
    const P = ausMPoly(f.p, v);
    const titel = `${ordinal[i] || `${i + 1}.`} Faktor`;
    if (P.grad === 1) {
      const x = P.koef(0).neg().div(P.koef(1));
      const nurV = P.koef(0).null && P.koef(1).eq(1);
      schritte.push({ titel, tex: nurV ? `${v} = 0` : `${P.tex()} = 0 \\;\\Leftrightarrow\\; ${v} = ${x.tex()}` });
      loes.push(exakt(new Zahl(x)));
      return;
    }
    schritte.push({ titel, tex: `${P.tex()} = 0` });
    const r = loesePoly(P, methode);
    schritte.push(...r.schritte);
    loes.push(...r.loesungen);
  });
  const sortiert = loes.sort((a, b) => a.wert - b.wert).filter((x, i, l) => i === 0 || Math.abs(x.wert - l[i - 1].wert) > 1e-9);
  return { schritte, loesungen: sortiert, v };
}

// ---------- lineare Gleichung ----------
function linear(schritte, PL, PR, v, baum, grund) {
  const glP = () => `${polyTex(PL)} = ${polyTex(PR)}`;
  const hn = [...PL.terme, ...PR.terme].reduce((m, t) => kgV(m, t.c.n), 1);
  if (hn > 1) {
    PL = PL.skal(hn); PR = PR.skal(hn);
    schritte.push({ titel: 'Mit dem Hauptnenner multiplizieren', op: `\\cdot ${hn}`, zeilen: [`Der Hauptnenner aller Brüche ist ${hn}. Beide Seiten mit ${hn} multiplizieren – dann stehen nur noch ganze Zahlen da.`], tex: glP() });
  }
  const hoch = new MPoly(PR.terme.filter((t) => (t.e[v] || 0) >= 2));
  if (!hoch.null) {
    PL = PL.sub(hoch); PR = PR.sub(hoch);
    const ht = polyTex(hoch);
    schritte.push({ titel: 'Gleiche Potenzen abziehen', op: hoch.terme.length > 1 ? `- \\left(${ht}\\right)` : ht.startsWith('-') ? `+ ${ht.slice(1)}` : `- ${ht}`, zeilen: [`\\(${ht}\\) steht auf beiden Seiten und fällt weg.`], tex: glP() });
  }
  let a = PL.koef(v, 1), b = PL.koef(v, 0), c = PR.koef(v, 1), d = PR.koef(v, 0);
  if (a.null && !c.null) {
    [PL, PR] = [PR, PL]; [a, b, c, d] = [c, d, a, b];
    schritte.push({ titel: 'Seiten tauschen', zeilen: ['Die Variable steht nur rechts. Wir tauschen die Seiten, damit sie links steht.'], tex: glP() });
  }
  if (!c.null) {
    const vm = MPoly.variable(v).skal(c);
    PL = PL.sub(vm); PR = PR.sub(vm);
    a = a.sub(c);
    schritte.push({ titel: 'Variable auf eine Seite bringen', op: opTerm(c, v), zeilen: [`Auf beiden Seiten \\(${monoT(c.abs(), v)}\\) ${c.vz > 0 ? 'subtrahieren' : 'addieren'}, damit \\(${v}\\) nur noch links steht.`], tex: glP() });
  }
  if (a.null) {
    const wahr = b.eq(d);
    schritte.push({ titel: 'Die Variable fällt weg', zeilen: [wahr ? 'Es bleibt eine wahre Aussage – jede Zahl ist eine Lösung.' : 'Es bleibt eine falsche Aussage – die Gleichung hat keine Lösung.'], tex: `${b.tex()} = ${d.tex()}\\quad ${wahr ? '\\text{(wahr)}' : '\\text{(falsch)}'}` });
    return { schritte, typ: 'linear', merk: 'linear', art: wahr ? 'unendlich' : 'keine', loesungen: [], allgemein: wahr, text: wahr ? 'Allgemeingültig' : 'Keine Lösung', tex: wahr ? `\\mathbb{L} = ${GRUNDMENGEN[grund]}` : '\\mathbb{L} = \\{\\,\\}', variable: v };
  }
  if (!b.null) {
    PL = PL.sub(MPoly.zahl(b)); PR = PR.sub(MPoly.zahl(b));
    schritte.push({ titel: 'Zahl auf die andere Seite bringen', op: opTerm(b, ''), zeilen: [`Auf beiden Seiten \\(${b.abs().tex()}\\) ${b.vz > 0 ? 'subtrahieren' : 'addieren'}, damit links nur noch der Term mit \\(${v}\\) steht.`], tex: glP() });
    d = d.sub(b);
  }
  if (!a.eq(1)) {
    PL = PL.skal(new Bruch(1).div(a)); PR = PR.skal(new Bruch(1).div(a));
    if (a.eq(-1)) schritte.push({ titel: 'Vorzeichen umdrehen', op: '\\cdot (-1)', zeilen: ['Beide Seiten mit \\(-1\\) multiplizieren.'], tex: glP() });
    else schritte.push({ titel: 'Durch den Faktor vor der Variablen teilen', op: `: ${klB(a)}`, zeilen: [`Beide Seiten durch \\(${a.tex()}\\) teilen. Dann steht \\(${v}\\) allein.`], tex: glP() });
  }
  return abschluss(schritte, [exakt(new Zahl(d.div(a)))], v, baum, grund, { typ: 'linear', merk: 'linear', einzeln: true });
}

// ---------- Bruchgleichungen ----------
function bruchgleichung(baum, { grund = 'R', methode = 'passend' } = {}) {
  const vars = echteVariablen(baum);
  if (vars.length !== 1) throw new EingabeFehler('Bruchgleichungen bitte mit genau einer Variablen.');
  const v = vars[0];
  const schritte = [{ titel: 'Gleichung', tex: gl(baum.l, baum.r) }];
  const { ausgeschlossen, schritt } = definitionsmenge(baum, v);
  schritte.push(schritt);
  const seiten = [baum.l, baum.r].map((s) => (ohneKl(s).t === 'add' ? ohneKl(s).a : [{ s: 1, k: s }]));
  const glieder = seiten.map((liste) => liste.map(({ s, k }) => {
    const r = alsRational(k);
    if (!r) throw new EingabeFehler('Diesen Bruchterm kann der Löser noch nicht verarbeiten.');
    return { s, k, z: r.z, n: r.n, nz: zerlege(ausMPoly(r.n, v)) };
  }));
  const alle = glieder.flat();
  const hn = kgVZerlegung(alle.filter((g) => g.nz.faktoren.length).map((g) => ({ ...g.nz, konst: g.nz.konst.ganz ? g.nz.konst.abs() : new Bruch(1) })), v);
  const hnTex = zerlegungTex(hn);
  const nennerZeilen = alle.filter((g) => g.nz.faktoren.length && polyTex(g.n) !== zerlegungTex(g.nz)).map((g) => `\\(${polyTex(g.n)} = ${zerlegungTex(g.nz)}\\)`);
  schritte.push({ titel: 'Hauptnenner bestimmen', zeilen: ['Alle Nenner faktorisieren. Der Hauptnenner enthält jeden Faktor so oft, wie er höchstens in einem Nenner vorkommt.', ...[...new Set(nennerZeilen)]], tex: `\\text{HN} = ${hnTex}` });
  const faktorKnoten = (z) => {
    const teile = [];
    if (!z.konst.eq(1)) teile.push(zahl(z.konst));
    z.faktoren.forEach((f) => {
      const k = klKnoten(ausPoly(zuMPoly(f.p, v)));
      teile.push(f.mult > 1 ? { t: 'pow', a: k, b: zahl(f.mult) } : k);
    });
    return teile;
  };
  const neueSeite = (liste) => {
    const a = liste.map((g) => {
      const e = teileZerlegung(hn, g.nz);
      const zKn = ausPoly(g.z);
      const teile = faktorKnoten(e);
      if (zKn.t === 'z') { if (!zKn.b.eq(1) || !teile.length) teile.unshift(zKn); }
      else teile.push(teile.length ? klKnoten(zKn) : zKn);
      let k = teile.length === 1 ? teile[0] : { t: 'mul', a: teile, punkt: true };
      if (k.t === 'kl') k = k.a;
      return { s: g.s, k: k.t === 'add' ? { t: 'kl', a: k } : k };
    });
    if (a.length === 1 && a[0].s === 1) return a[0].k.t === 'kl' ? a[0].k.a : a[0].k;
    return { t: 'add', a };
  };
  const L2 = neueSeite(glieder[0]), R2 = neueSeite(glieder[1]);
  schritte.push({ titel: 'Mit dem Hauptnenner multiplizieren', op: /^(\d*)[a-z](\^\{\d+\})?$|^\d+$|^\\left.*\\right\)(\^\{\d+\})?$/.test(hnTex) || /\\right\)\\left\(/.test(hnTex) ? `\\cdot ${hnTex}` : `\\cdot \\left(${hnTex}\\right)`, zeilen: ['Jeder Bruch wird mit dem Hauptnenner multipliziert. Sein eigener Nenner kürzt sich weg, übrig bleibt der Rest des Hauptnenners mal Zähler.'], tex: gl(L2, R2) });
  const inner = polynomGleichung({ t: 'gl', l: L2, r: R2 }, { grund: 'R', methode, ohneKopf: true });
  schritte.push(...inner.schritte.filter((s) => s.titel !== 'Grundmenge prüfen'));
  const D = ausgeschlossen.length ? `\\mathbb{R} \\setminus \\{${ausgeschlossen.map((x) => x.tex).join(';\\ ')}\\}` : '\\mathbb{R}';
  if (inner.allgemein) {
    schritte.push({ titel: 'Definitionsmenge beachten', zeilen: ['Jede Zahl aus der Definitionsmenge ist eine Lösung.'] });
    return { schritte, typ: 'bruchgleichung', merk: 'bruchgleichung', art: 'unendlich', loesungen: [], text: 'Alle Zahlen der Definitionsmenge', tex: `\\mathbb{L} = \\mathbb{D} = ${D}`, variable: v };
  }
  let loes = inner.loesungen || [];
  const raus = loes.filter((l) => ausgeschlossen.some((a) => Math.abs(a.wert - l.wert) < 1e-9));
  if (raus.length) {
    schritte.push({ titel: 'Mit der Definitionsmenge vergleichen', zeilen: raus.map((l) => `\\(${v} = ${l.tex}\\) liegt nicht in \\(\\mathbb{D}\\) – dort wäre ein Nenner 0. Das ist keine Lösung.`), tex: raus.map((l) => `${l.tex} \\notin \\mathbb{D}`).join(',\\quad ') });
    loes = loes.filter((l) => !raus.includes(l));
  } else if (loes.length) {
    schritte.push({ titel: 'Mit der Definitionsmenge vergleichen', zeilen: ['Alle gefundenen Werte liegen in der Definitionsmenge.'], tex: loes.map((l) => `${l.tex} \\in \\mathbb{D}`).join(',\\quad ') });
  }
  return abschluss(schritte, loes, v, baum, grund, { typ: 'bruchgleichung', merk: 'bruchgleichung' });
}

export function definitionsmenge(baum, v) {
  const nenner = nennerMitVariable(baum);
  const ausgeschlossen = [], zeilen = [];
  for (const n of nenner) {
    const r0 = alsPoly(n) ? null : alsRational(n);
    const p = alsPoly(n) || r0?.z;
    if (!p) throw new EingabeFehler('Diesen Nenner kann der Löser noch nicht untersuchen.');
    if (p.konstant) continue;
    const P = ausMPoly(p, v);
    const r = loesePoly(P, 'passend');
    const z = r.loesungen.length ? `\\(${P.tex()} = 0\\) für \\(${r.loesungen.map((l) => `${v} = ${l.tex}`).join('\\) und \\(')}\\)` : `\\(${P.tex()}\\) wird nie 0.`;
    if (!zeilen.includes(z)) zeilen.push(z);
    r.loesungen.forEach((l) => { if (!ausgeschlossen.some((a) => Math.abs(a.wert - l.wert) < 1e-9)) ausgeschlossen.push(l); });
  }
  ausgeschlossen.sort((a, b) => a.wert - b.wert);
  const D = ausgeschlossen.length ? `\\mathbb{D} = \\mathbb{R} \\setminus \\{${ausgeschlossen.map((x) => x.tex).join(';\\ ')}\\}` : '\\mathbb{D} = \\mathbb{R}';
  return { ausgeschlossen, schritt: { titel: 'Definitionsmenge', zeilen: ['Ein Nenner darf nie 0 werden. Diese Werte sind verboten:', ...zeilen], tex: D } };
}

// ---------- Abschluss: Grundmenge, Lösungsmenge, Probe ----------
function abschluss(schritte, loesungen, v, baum, grund, { typ, merk, einzeln = false }) {
  const drin = loesungen.filter((l) => liegtIn(l, grund));
  if (drin.length < loesungen.length) schritte.push({ titel: 'Grundmenge prüfen', zeilen: [`Nur Lösungen aus \\(${GRUNDMENGEN[grund]}\\) zählen.`], tex: loesungen.map((l) => `${l.tex} ${liegtIn(l, grund) ? '\\in' : '\\notin'} ${GRUNDMENGEN[grund]}`).join(',\\quad ') });
  const menge = drin.map((l) => l.tex);
  const probe = drin.filter((l) => l.z && l.z.rational).map((l) => {
    const env = { [v]: l.z.r };
    const wl = wertBruch(baum.l, env), wr = wertBruch(baum.r, env);
    return { wert: l.z.r, links: `${tex(einsetzen(baum.l, v, zahl(l.z.r)))} = ${wl.tex()}`, rechts: `${tex(einsetzen(baum.r, v, zahl(l.z.r)))} = ${wr.tex()}`, ok: wl.eq(wr) };
  });
  const text = !drin.length ? (loesungen.length ? 'Keine Lösung in der Grundmenge' : 'Keine Lösung') : drin.length === 1 ? (einzeln ? 'Lösung' : 'Eine Lösung') : `${drin.length} Lösungen`;
  const texL = drin.length ? `${einzeln && drin.length === 1 ? `${v} = ${menge[0]}\\qquad ` : ''}\\mathbb{L} = \\{${menge.join(';\\ ')}\\}` : '\\mathbb{L} = \\{\\,\\}';
  return { schritte, typ, merk, variable: v, loesungen: drin, art: drin.length ? 'eindeutig' : 'keine', text, tex: texL, probe: probe.length ? probe : null };
}

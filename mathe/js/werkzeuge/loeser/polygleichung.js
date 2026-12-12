// Polynomgleichungen P(v) = 0 Schritt für Schritt:
// linear · Wurzel ziehen · Ausklammern · Faktorisieren (Vieta) · pq · abc · quadratische Ergänzung ·
// Substitution · Nullstelle raten + Polynomdivision · Näherung

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { Zahl } from '../../core/zahl.js';
import { pq, nullstellenNumerisch } from '../../core/loesen.js';
import { rationaleNullstelle, primitiv } from '../../core/faktor.js';
import { loese as quadAlt } from '../quadratisch/index.js';
import { dezTex } from '../gemeinsam.js';

const B = (z, n = 1) => new Bruch(z, n);
export const exakt = (z) => ({ z, wert: z.wert, tex: z.tex() });
const naeherung = (x) => ({ z: null, wert: x, tex: `\\approx ${dezTex(x, 4)}` });
const umbenennen = (t, v) => (v === 'x' ? t : t.replace(/(?<![a-zA-Z\\])x(?![a-zA-Z])/g, v));
const gl0 = (P) => `${P.tex()} = 0`;
const ordinal = ['Erster', 'Zweiter', 'Dritter', 'Vierter', 'Fünfter', 'Sechster'];

export const QUAD = [['passend', 'Passend'], ['pq', 'pq-Formel'], ['abc', 'abc-Formel'], ['qe', 'Quadr. Ergänzung'], ['faktor', 'Faktorisieren']];

// Welche Methode nimmt „Passend“?
export function passendeMethode(P) {
  if (P.grad !== 2) return null;
  if (P.koef(1).null) return 'wurzel';
  if (P.koef(0).null) return 'ausklammern';
  return 'pq';
}

function sammle(liste) {
  const s = [...liste].sort((a, b) => a.wert - b.wert);
  return s.filter((x, i) => i === 0 || Math.abs(x.wert - s[i - 1].wert) > 1e-9);
}

// Hauptfunktion: { schritte, loesungen, merk }
export function loesePoly(P, methode = 'passend', tiefe = 0, { isoliert = false } = {}) {
  const v = P.v;
  const schritte = [];
  const loes = [];
  const kopf = (titel) => { if (tiefe > 0) schritte.push({ titel, tex: gl0(P) }); };
  let merk = null;

  if (P.grad < 1) return { schritte, loesungen: [], merk };

  // ---- linear ----
  if (P.grad === 1) {
    const a = P.koef(1), b = P.koef(0), x = b.neg().div(a);
    schritte.push({ titel: tiefe ? `Lineare Gleichung ${gl0(P).length < 30 ? '' : ''}`.trim() : 'Nach der Variablen auflösen', zeilen: [`\\(${gl0(P)}\\) nach \\(${v}\\) auflösen.`], tex: `${gl0(P)} \\;\\Leftrightarrow\\; ${v} = ${x.tex()}` });
    return { schritte, loesungen: [exakt(new Zahl(x))], merk: 'linear' };
  }

  // ---- quadratisch ----
  if (P.grad === 2) {
    const a = P.koef(2), b = P.koef(1), c = P.koef(0);
    let m = methode === 'passend' ? passendeMethode(P) : methode;
    if (m === 'wurzel' && !b.null) m = 'pq';
    if (m === 'ausklammern' && !c.null) m = 'pq';
    merk = m;
    if (tiefe) kopf(`Quadratische Gleichung`);

    if (m === 'wurzel') {
      const r = c.neg().div(a);
      if (!isoliert) schritte.push({ titel: `${v}² allein stellen`, op: c.null ? undefined : (c.vz > 0 ? `- ${c.tex()}` : `+ ${c.abs().tex()}`), zeilen: ['Reinquadratische Gleichung: Es gibt kein Glied mit \\(' + v + '\\). Zuerst \\(' + v + '^2\\) allein auf eine Seite bringen.'], tex: `${a.eq(1) ? '' : a.eq(-1) ? '-' : a.tex()}${v}^{2} = ${c.neg().tex()}` });
      if (!a.eq(1)) schritte.push({ titel: 'Durch den Faktor teilen', op: `: ${a.vz < 0 || !a.ganz ? `\\left(${a.tex()}\\right)` : a.tex()}`, zeilen: [`Beide Seiten durch \\(${a.tex()}\\) teilen.`], tex: `${v}^{2} = ${r.tex()}` });
      if (r.vz < 0) {
        schritte.push({ titel: 'Wurzel ziehen?', zeilen: ['Ein Quadrat ist nie negativ – die Gleichung hat keine Lösung.'], tex: `${v}^{2} = ${r.tex()} < 0` });
        return { schritte, loesungen: [], merk };
      }
      if (r.null) { schritte.push({ titel: 'Wurzel ziehen', tex: `${v} = 0` }); return { schritte, loesungen: [exakt(new Zahl(0))], merk }; }
      const w = Zahl.wurzel(r);
      schritte.push({ titel: 'Wurzel ziehen', zeilen: ['Beim Wurzelziehen gibt es zwei Lösungen: die positive und die negative Wurzel.'], tex: `${v} = \\pm\\sqrt{${r.tex()}} = \\pm ${w.tex()}` });
      return { schritte, loesungen: sammle([exakt(w.neg()), exakt(w)]), merk };
    }

    if (m === 'ausklammern') {
      const lin = new Polynom([b, a], v);
      schritte.push({ titel: `${v} ausklammern`, zeilen: [`Es gibt keine Zahl ohne \\(${v}\\). Deshalb lässt sich \\(${v}\\) ausklammern.`], tex: `${v}\\left(${lin.tex()}\\right) = 0` });
      const x2 = b.neg().div(a);
      schritte.push({ titel: 'Satz vom Nullprodukt', zeilen: ['Ein Produkt ist genau dann 0, wenn einer der Faktoren 0 ist.'], tex: `${v} = 0 \\quad\\text{oder}\\quad ${lin.tex()} = 0 \\;\\Leftrightarrow\\; ${v} = ${x2.tex()}` });
      return { schritte, loesungen: sammle([exakt(new Zahl(0)), exakt(new Zahl(x2))]), merk };
    }

    if (m === 'faktor') {
      const p = b.div(a), q = c.div(a);
      if (!a.eq(1)) schritte.push({ titel: 'Normalform', op: `: ${a.vz < 0 || !a.ganz ? `\\left(${a.tex()}\\right)` : a.tex()}`, zeilen: [`Durch \\(${a.tex()}\\) teilen, damit vor \\(${v}^2\\) eine 1 steht.`], tex: `${new Polynom([q, p, B(1)], v).tex()} = 0` });
      const r = pq(p, q);
      const rational = r.loesungen.length && r.loesungen.every((z) => z.rational);
      if (rational) {
        const [x1, x2] = r.loesungen.length === 2 ? r.loesungen : [r.loesungen[0], r.loesungen[0]];
        schritte.push({ titel: 'Zwei passende Zahlen suchen', zeilen: [`Satz von Vieta: Gesucht sind zwei Zahlen, deren Produkt \\(q = ${q.tex()}\\) und deren Summe \\(-p = ${p.neg().tex()}\\) ist.`], tex: `${kl(x1.r)} \\cdot ${kl(x2.r)} = ${q.tex()},\\qquad ${kl(x1.r)} + ${kl(x2.r)} = ${p.neg().tex()}` });
        const fak = (x) => `\\left(${new Polynom([x.r.neg(), B(1)], v).tex()}\\right)`;
        schritte.push({ titel: 'Faktorisieren', tex: x1.r.eq(x2.r) ? `${fak(x1)}^{2} = 0` : `${fak(x1)}${fak(x2)} = 0` });
        schritte.push({ titel: 'Satz vom Nullprodukt', zeilen: ['Ein Produkt ist genau dann 0, wenn einer der Faktoren 0 ist.'], tex: x1.r.eq(x2.r) ? `${v} = ${x1.tex()}` : `${v}_1 = ${x1.tex()},\\quad ${v}_2 = ${x2.tex()}` });
        return { schritte, loesungen: sammle(r.loesungen.map(exakt)), merk };
      }
      schritte.push({ titel: 'Keine ganzen Zahlen gefunden', zeilen: ['Es gibt keine rationalen Zahlen mit dieser Summe und diesem Produkt. Weiter mit der pq-Formel.'] });
      m = 'pq'; merk = 'pq';
    }

    // pq / abc / qe aus dem bewährten Rechenweg
    const alt = quadAlt(a, b, c, m);
    const aKl = a.vz < 0 || !a.ganz ? `\\left(${a.tex()}\\right)` : a.tex();
    const opVon = (t) => (/^Normalform/.test(t) && !a.eq(1) ? `: ${aKl}` : undefined);
    alt.schritte.slice(1).forEach((s) => schritte.push({ titel: s.titel, op: opVon(s.titel), zeilen: s.text ? [umbenennen(s.text, v)] : [], tex: s.tex ? umbenennen(s.tex, v) : undefined }));
    const n = P.normiert();
    return { schritte, loesungen: sammle(pq(n.koef(1), n.koef(0)).loesungen.map(exakt)), merk };
  }

  // ---- Grad ≥ 3 ----
  if (tiefe) kopf(`Gleichung ${P.grad}. Grades`);
  // a) Variable ausklammern
  let k = 0;
  while (P.koef(k).null) k++;
  if (k > 0) {
    const rest = new Polynom(P.k.slice(k), v);
    const xk = k === 1 ? v : `${v}^{${k}}`;
    const nullTeil = k === 1 ? `${v} = 0` : `${xk} = 0 \\;\\Rightarrow\\; ${v} = 0`;
    schritte.push({ titel: `${xk.replace(/[{}]/g, '')} ausklammern`, zeilen: [`Jedes Glied enthält \\(${xk}\\) – ausklammern.`], tex: `${xk}\\left(${rest.tex()}\\right) = 0` });
    schritte.push({ titel: 'Satz vom Nullprodukt', zeilen: ['Ein Produkt ist genau dann 0, wenn einer der Faktoren 0 ist.'], tex: `${nullTeil} \\quad\\text{oder}\\quad ${rest.tex()} = 0` });
    loes.push(exakt(new Zahl(0)));
    const r = loesePoly(rest, methode, tiefe + 1);
    schritte.push(...r.schritte);
    return { schritte, loesungen: sammle([...loes, ...r.loesungen]), merk: 'hoeher' };
  }
  // b) biquadratisch → Substitution
  if (P.grad === 4 && P.koef(1).null && P.koef(3).null) {
    const z = 'z';
    const Q = new Polynom([P.koef(0), P.koef(2), P.koef(4)], z);
    schritte.push({ titel: 'Substitution', zeilen: [`Es kommen nur \\(${v}^4\\), \\(${v}^2\\) und eine Zahl vor. Setze \\(z = ${v}^2\\), dann ist \\(${v}^4 = z^2\\).`], tex: `${gl0(Q)}` });
    const r = loesePoly(Q, methode === 'passend' ? 'pq' : methode, tiefe + 1);
    schritte.push(...r.schritte);
    const zeilen = [], tex = [];
    for (const zl of r.loesungen) {
      if (zl.wert < -1e-12) { zeilen.push(`\\(${v}^2 = ${zl.tex}\\) hat keine Lösung (negativ).`); continue; }
      if (Math.abs(zl.wert) < 1e-12) { loes.push(exakt(new Zahl(0))); tex.push(`${v}^2 = 0 \\Rightarrow ${v} = 0`); continue; }
      if (zl.z && zl.z.rational) {
        const w = Zahl.wurzel(zl.z.r);
        loes.push(exakt(w.neg()), exakt(w));
        tex.push(`${v}^2 = ${zl.tex} \\Rightarrow ${v} = \\pm ${w.tex()}`);
      } else {
        const w = Math.sqrt(zl.wert);
        loes.push(naeherung(-w), naeherung(w));
        tex.push(`${v}^2 = ${zl.tex} \\Rightarrow ${v} \\approx \\pm ${dezTex(w, 4)}`);
      }
    }
    schritte.push({ titel: 'Rücksubstitution', zeilen: [`Für jedes \\(z\\) die Gleichung \\(${v}^2 = z\\) lösen.`, ...zeilen], tex: tex.join('\\\\') || '\\text{keine Lösung}' });
    return { schritte, loesungen: sammle(loes), merk: 'hoeher' };
  }
  // c) Nullstelle raten + Polynomdivision
  const r0 = rationaleNullstelle(P);
  if (r0) {
    const { primitiv: q } = primitiv(P);
    const a0 = q.koef(0).z;
    schritte.push({ titel: 'Nullstelle raten', zeilen: [`Ganzzahlige Lösungen sind Teiler von \\(${Math.abs(a0)}\\) (der Zahl ohne \\(${v}\\)${q.leit.eq(1) ? '' : `, bei Brüchen geteilt durch Teiler von ${q.leit.z}`}). Ausprobieren:`], tex: `f(${r0.tex()}) = ${P.wertExakt(r0).tex()} \\;\\checkmark` });
    const { q: Q } = P.teileDurchLinear(r0);
    const lin = new Polynom([r0.neg(), B(1)], v);
    schritte.push({ titel: 'Polynomdivision', zeilen: [`Weil \\(${v} = ${r0.tex()}\\) eine Lösung ist, lässt sich \\((${lin.tex()})\\) abspalten.`], tex: `\\begin{aligned} &\\left(${P.tex()}\\right) : \\left(${lin.tex()}\\right) \\\\ &= ${Q.tex()} \\end{aligned}` });
    schritte.push({ titel: 'Satz vom Nullprodukt', tex: `\\begin{gathered} \\left(${lin.tex()}\\right)\\left(${Q.tex()}\\right) = 0 \\\\ ${v} = ${r0.tex()} \\quad\\text{oder}\\quad ${Q.tex()} = 0 \\end{gathered}` });
    loes.push(exakt(new Zahl(r0)));
    const r = loesePoly(Q, methode, tiefe + 1);
    schritte.push(...r.schritte);
    return { schritte, loesungen: sammle([...loes, ...r.loesungen]), merk: 'hoeher' };
  }
  // d) Näherung
  const ns = nullstellenNumerisch((x) => P.wert(x), -1000, 1000, 200000);
  schritte.push({ titel: 'Näherungsweise lösen', zeilen: ['Es gibt keine rationale Lösung. Mit dem Halbierungsverfahren werden die Lösungen auf 4 Nachkommastellen eingegrenzt.'], tex: ns.length ? ns.map((x, i) => `${v}_{${i + 1}} \\approx ${dezTex(x, 4)}`).join(',\\quad ') : '\\text{keine reelle Lösung}' });
  return { schritte, loesungen: sammle(ns.map(naeherung)), merk: 'hoeher' };
}

const kl = (b) => (b.vz < 0 ? `\\left(${b.tex()}\\right)` : b.tex());
export { ordinal };

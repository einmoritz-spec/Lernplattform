// Formeln nach einer Variablen umstellen (Variable linear oder als reine Potenz, auch mit Nennern)

import { Bruch, ggT, kgV } from '../../core/bruch.js';
import { MPoly, alsPoly, alsRational, ausPoly, polyKnoten, tex, polyTex, nennerMitVariable, EingabeFehler } from '../../core/symbolik.js';
import { Polynom } from '../../core/polynom.js';
import { loesePolynom } from '../../core/loesen.js';

const istEins = (p) => p.konstant && p.wert.eq(1);
const klP = (p) => (p.terme.length > 1 ? `\\left(${polyTex(p)}\\right)` : polyTex(p));
const potTex = (v, n) => (n === 1 ? v : `${v}^{${n}}`);
const vTex = (v) => (v === 'π' ? '\\pi' : v);

// Bruch num/den aufräumen: ganze Koeffizienten, gemeinsame Zahl und gemeinsame Variablenpotenzen kürzen, Nenner positiv
export function bruchNormal(num, den) {
  const alle = [...num.terme, ...den.terme];
  const nenner = alle.reduce((m, t) => kgV(m, t.c.n), 1);
  num = num.skal(nenner); den = den.skal(nenner);
  const g = [...num.terme, ...den.terme].reduce((a, t) => ggT(a, Math.abs(t.c.z)), 0) || 1;
  const vz = den.sortiert()[0].c.vz < 0 ? -1 : 1;
  num = num.skal(new Bruch(vz, g)); den = den.skal(new Bruch(vz, g));
  // gemeinsame Variablenpotenzen
  const vars = [...new Set([...num.variablen(), ...den.variablen()])];
  const min = {};
  for (const v of vars) min[v] = Math.min(...[...num.terme, ...den.terme].map((t) => t.e[v] || 0));
  if (!num.null && Object.values(min).some((x) => x > 0)) {
    const teil = (p) => new MPoly(p.terme.map((t) => { const e = { ...t.e }; for (const v of vars) e[v] = (e[v] || 0) - min[v]; return { c: t.c, e }; }));
    num = teil(num); den = teil(den);
  }
  return { num, den };
}
// positive Glieder zuerst: u − 2a statt −2a + u
const posTex = (p) => { const l = p.sortiert(); const pos = l.filter((t) => t.c.vz > 0), neg = l.filter((t) => t.c.vz < 0); return tex(polyKnoten([...pos, ...neg])); };
const bruchTex = ({ num, den }) => (istEins(den) ? posTex(num) : den.konstant && den.wert.eq(-1) ? posTex(num.neg()) : `\\frac{${posTex(num)}}{${posTex(den)}}`);

export function stelleUm(baum, v) {
  const schritte = [{ titel: 'Formel', zeilen: [`Gesucht ist die Formel für \\(${vTex(v)}\\).`], tex: `${tex(baum.l)} = ${tex(baum.r)}` }];
  let PL, PR;
  if (nennerMitVariable(baum).length) {
    const l = alsRational(baum.l), r = alsRational(baum.r);
    if (!l || !r) throw new EingabeFehler('Diese Formel kann der Löser nicht umstellen.');
    PL = l.z.mul(r.n); PR = r.z.mul(l.n);
    const mal = [l.n, r.n].filter((n) => !n.konstant).map(klP).join(' \\cdot ');
    schritte.push({ titel: 'Mit den Nennern multiplizieren', op: `\\cdot ${mal}`, zeilen: ['Beide Seiten mit den Nennern multiplizieren, damit keine Brüche mit Variablen mehr da sind (Nenner ≠ 0).'], tex: `${polyTex(PL)} = ${polyTex(PR)}` });
  } else {
    PL = alsPoly(baum.l); PR = alsPoly(baum.r);
    if (!PL || !PR) throw new EingabeFehler('Diese Formel kann der Löser nicht umstellen.');
    const hatKlammer = /\\left\(|\\frac/.test(tex(baum.l) + tex(baum.r));
    if (hatKlammer && (tex(baum.l) !== polyTex(PL) || tex(baum.r) !== polyTex(PR))) schritte.push({ titel: 'Ausmultiplizieren', zeilen: ['Klammern auflösen und zusammenfassen.'], tex: `${polyTex(PL)} = ${polyTex(PR)}` });
  }
  const D = PL.sub(PR);
  const mitV = D.terme.filter((t) => (t.e[v] || 0) > 0);
  if (!mitV.length) throw new EingabeFehler(`\\(${vTex(v)}\\) fällt beim Umformen weg – nach \\(${vTex(v)}\\) lässt sich nicht umstellen.`.replace(/\\\(|\\\)/g, ''));
  const potenzen = [...new Set(mitV.map((t) => t.e[v]))];
  if (potenzen.length > 1) {
    if (Math.max(...potenzen) === 2) return quadratischMitParameter(D, v, schritte);
    throw new EingabeFehler(`${v} kommt mit verschiedenen Potenzen vor – das ist eine Gleichung höheren Grades, keine einfache Umstellung.`);
  }
  const n = potenzen[0];
  // Seiten so wählen, dass das Glied mit v möglichst positiv bleibt
  let T = new MPoly(mitV), Rest = new MPoly(D.terme.filter((t) => !(t.e[v] > 0))).neg();
  const linksPL = PL.terme.filter((t) => t.e[v] > 0).length, rechtsPR = PR.terme.filter((t) => t.e[v] > 0).length;
  if (!linksPL && rechtsPR) { T = T.neg(); Rest = Rest.neg(); }
  if (T.sortiert()[0].c.vz < 0 && T.terme.length === 1 && !Rest.null && Rest.terme.every((t) => t.c.vz < 0)) { T = T.neg(); Rest = Rest.neg(); }
  const schonSo = (PL.terme.every((t) => t.e[v] > 0) && PR.terme.every((t) => !(t.e[v] > 0))) || (PR.terme.every((t) => t.e[v] > 0) && PL.terme.every((t) => !(t.e[v] > 0)));
  if (!schonSo) schritte.push({ titel: `${v} auf eine Seite bringen`, zeilen: [`Alle Glieder mit \\(${vTex(v)}\\) auf eine Seite, alle anderen auf die andere Seite.`], tex: `${polyTex(T)} = ${posTex(Rest)}` });
  // Brüche als Faktoren: zuerst mit dem Nenner multiplizieren
  const nenn = [...T.terme, ...Rest.terme].reduce((m, t) => kgV(m, t.c.n), 1);
  if (nenn > 1) {
    T = T.skal(nenn); Rest = Rest.skal(nenn);
    schritte.push({ titel: 'Bruch beseitigen', op: `\\cdot ${nenn}`, zeilen: [`Beide Seiten mit ${nenn} multiplizieren.`], tex: `${polyTex(T)} = ${posTex(Rest)}` });
  }
  // ausklammern
  const A = new MPoly(T.terme.map((t) => { const e = { ...t.e }; delete e[v]; return { c: t.c, e }; }));
  if (T.terme.length > 1) schritte.push({ titel: `${v} ausklammern`, zeilen: [`\\(${potTex(vTex(v), n)}\\) steht in jedem Glied und wird ausgeklammert.`], tex: `${potTex(vTex(v), n)} \\cdot ${klP(A)} = ${posTex(Rest)}` });
  // teilen
  const erg = bruchNormal(Rest, A);
  if (!istEins(A)) {
    const minus = A.konstant && A.wert.eq(-1);
    schritte.push({ titel: minus ? 'Vorzeichen umdrehen' : `Durch den Faktor vor ${v} teilen`, op: minus ? '\\cdot (-1)' : `: ${klP(A)}`, zeilen: A.konstant ? [] : [`Beide Seiten durch \\(${polyTex(A)}\\) teilen (dafür muss \\(${polyTex(A)} \\neq 0\\) sein).`], tex: `${potTex(vTex(v), n)} = ${bruchTex(erg)}` });
  }
  let ergebnis = `${potTex(vTex(v), n)} = ${bruchTex(erg)}`;
  if (n >= 2) {
    const inner = bruchTex(erg);
    const w = n === 2 ? `\\sqrt{${inner}}` : `\\sqrt[${n}]{${inner}}`;
    schritte.push({ titel: 'Wurzel ziehen', zeilen: n % 2 === 0 ? ['Auf beiden Seiten die Wurzel ziehen. Allgemein gibt es auch die negative Wurzel – für Längen, Zeiten oder Massen zählt nur die positive.'] : ['Auf beiden Seiten die Wurzel ziehen.'], tex: `${vTex(v)} = ${w}` });
    ergebnis = `${vTex(v)} = ${w}`;
  }
  return { schritte, art: 'eindeutig', text: `Nach ${v} umgestellt`, tex: ergebnis, loesungen: [], formel: { num: erg.num, den: erg.den, n } };
}

// ---------- quadratische Gleichung mit Parameter ----------
function quadratischMitParameter(D, v, schritte) {
  schritte[0].titel = 'Gleichung';
  schritte[0].zeilen = [`Gesucht ist \\(${v}\\), die anderen Buchstaben sind Parameter.`];
  const koef = (k) => new MPoly(D.terme.filter((t) => (t.e[v] || 0) === k).map((t) => { const e = { ...t.e }; delete e[v]; return { c: t.c, e }; }));
  let a = koef(2), b = koef(1), c = koef(0);
  // führender Koeffizient positiv
  if (a.sortiert()[0].c.vz < 0) { a = a.neg(); b = b.neg(); c = c.neg(); }
  const k = (p) => (p.terme.length > 1 || polyTex(p).startsWith('-') ? `\\left(${posTex(p)}\\right)` : polyTex(p));
  const glied = (p, pot) => { if (p.null) return ''; const t = p.terme.length > 1 ? `\\left(${polyTex(p)}\\right)` : polyTex(p); const x = pot === 2 ? `${v}^{2}` : pot === 1 ? v : ''; return x ? (t === '1' ? x : t === '-1' ? `-${x}` : `${t}${x}`) : t; };
  const teile = [glied(a, 2), glied(b, 1), glied(c, 0)].filter(Boolean);
  const normal = teile.map((t, i) => (i === 0 || t.startsWith('-') ? t : `+ ${t}`)).join(' ').replace(/\+ -/g, '- ');
  schritte.push({ titel: 'Ordnen', zeilen: [`Es kommen \\(${v}^2\\) und \\(${v}\\) vor: eine quadratische Gleichung, deren Koeffizienten Parameter enthalten.`], tex: `${normal} = 0` });
  const Dk = b.mul(b).sub(a.mul(c).skal(new Bruch(4)));
  schritte.push({ titel: 'Diskriminante', zeilen: ['Mit der abc-Formel: \\(D = b^2 - 4ac\\). Die Anzahl der Lösungen hängt vom Vorzeichen von \\(D\\) ab.'], tex: `D = ${k(b)}^2 - 4 \\cdot ${k(a)} \\cdot ${k(c)} = ${posTex(Dk)}` });
  const formel = `${v}_{1,2} = \\frac{${b.null ? '' : polyTex(b.neg())} \\pm \\sqrt{${posTex(Dk)}}}{${a.konstant ? a.skal(new Bruch(2)).wert.tex() : `2${k(a)}`}}`;
  schritte.push({ titel: 'abc-Formel', tex: formel });
  // Fallunterscheidung bei genau einem Parameter
  const ps = [...new Set([...Dk.variablen(), ...a.variablen()])];
  if (ps.length === 1 && Dk.grad(ps[0]) <= 2) {
    const p = ps[0];
    const zeilen = [];
    if (!a.konstant) zeilen.push(`Für \\(${polyTex(a)} = 0\\) ist die Gleichung nicht quadratisch, sondern linear – dieser Fall muss extra betrachtet werden.`);
    if (Dk.konstant) zeilen.push(Dk.wert.vz > 0 ? 'D ist immer positiv: für jeden Parameter zwei Lösungen.' : Dk.wert.null ? 'D ist immer 0: genau eine Lösung.' : 'D ist immer negativ: keine Lösung.');
    else {
      const P = new Polynom(Array.from({ length: Dk.grad(p) + 1 }, (_, i) => Dk.koef(p, i)), p);
      const nst = loesePolynom(P).loesungen.sort((x, y) => x.wert - y.wert);
      const g = [-Infinity, ...nst.map((z) => z.wert), Infinity];
      const T = nst.map((z) => z.tex());
      const bereich = (i) => (g[i] === -Infinity && g[i + 1] === Infinity ? `für alle \\(${p}\\)` : g[i] === -Infinity ? `\\(${p} < ${T[i]}\\)` : g[i + 1] === Infinity ? `\\(${p} > ${T[i - 1]}\\)` : `\\(${T[i - 1]} < ${p} < ${T[i]}\\)`);
      for (let i = 0; i < g.length - 1; i++) {
        const t = g[i] === -Infinity ? (g[i + 1] === Infinity ? 0 : g[i + 1] - 1) : g[i + 1] === Infinity ? g[i] + 1 : (g[i] + g[i + 1]) / 2;
        const w = Dk.auswerten({ [p]: t });
        zeilen.push(`${bereich(i)}: \\(D ${w > 0 ? '> 0' : '< 0'}\\) → ${w > 0 ? 'zwei Lösungen' : 'keine Lösung'}`);
        if (i < nst.length) zeilen.push(`\\(${p} = ${T[i]}\\): \\(D = 0\\) → genau eine Lösung`);
      }
    }
    schritte.push({ titel: 'Fallunterscheidung', zeilen: [`Wie viele Lösungen es gibt, hängt von \\(${p}\\) ab:`, ...zeilen] });
  }
  return { schritte, art: 'eindeutig', text: `Lösungen in Abhängigkeit vom Parameter`, tex: formel, loesungen: [], formel: null, parameter: true };
}

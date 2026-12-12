// Bruchterme vereinfachen: Definitionsmenge, faktorisieren, Hauptnenner, erweitern, zusammenfassen, kürzen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { alsRational, polyTex, tex, echteVariablen, EingabeFehler } from '../../core/symbolik.js';
import { zerlege, zerlegungTex, ausMPoly, kgVZerlegung, teileZerlegung, ggTZerlegung, ausmultiplizieren } from '../../core/faktor.js';
import { definitionsmenge } from './gleichung.js';

const ohneKl = (k) => (k.t === 'kl' ? ohneKl(k.a) : k);
const fTex = (z) => zerlegungTex(z);
const istEins = (z) => !z.faktoren.length && z.konst.eq(1);
const bruchTex = (z, n) => (istEins(n) ? fTex(z) : `\\frac{${fTex(z)}}{${fTex(n)}}`);
const polyBruch = (Z, N) => (N.grad === 0 && N.koef(0).eq(1) ? Z.tex() : `\\frac{${Z.tex()}}{${N.tex()}}`);

// Konstanten in Zähler/Nenner ganzzahlig verteilen: c = a/b → a·Z / b·N
function konstVerteilen(z, n) {
  const c = z.konst.div(n.konst);
  return { z: { konst: new Bruch(c.z), faktoren: z.faktoren }, n: { konst: new Bruch(c.n), faktoren: n.faktoren } };
}

function kuerzen(Z, N, v, schritte) {
  // Z, N: Polynome → faktorisiert, gemeinsam kürzen
  let z = zerlege(Z), n = zerlege(N);
  const vorher = bruchTex(z, n);
  const g = ggTZerlegung(z, n);
  const zk = teileZerlegung(z, g), nk = teileZerlegung(n, g);
  const neu = konstVerteilen({ ...zk, konst: z.konst }, { ...nk, konst: n.konst });
  const faktorisiert = Z.tex() !== fTex(z) || N.tex() !== fTex(n);
  const c = z.konst.div(n.konst);
  const zahlKuerzbar = !n.konst.eq(1) && !new Bruch(c.n).eq(n.konst.abs()) && n.konst.ganz;
  if (g.faktoren.length || zahlKuerzbar) {
    if (faktorisiert) schritte.push({ titel: 'Zähler und Nenner faktorisieren', zeilen: ['Ausklammern, binomische Formeln rückwärts oder Nullstellen nutzen, damit man gemeinsame Faktoren sieht.'], tex: vorher });
    const was = [...g.faktoren.map((f) => `\\(${f.p.grad === 1 && f.p.koef(0).null && f.p.koef(1).eq(1) ? v : `(${f.p.tex()})`}${f.mult > 1 ? `^{${f.mult}}` : ''}\\)`)];
    schritte.push({ titel: 'Kürzen', zeilen: [was.length ? `Gemeinsame Faktoren kürzen: ${was.join(', ')}.` : 'Gemeinsame Zahl kürzen.', 'Kürzen darf man nur Faktoren, niemals einzelne Summanden.'], tex: bruchTex(neu.z, neu.n) });
    return neu;
  }
  return konstVerteilen(z, n);
}

export function vereinfacheBruchterm(baum) {
  const vars = echteVariablen(baum);
  if (vars.length > 1) throw new EingabeFehler('Bruchterme kann der Löser bisher nur mit einer Variablen vereinfachen.');
  const v = vars[0] || 'x';
  const schritte = [{ titel: 'Term', tex: tex(baum) }];
  const { schritt } = definitionsmenge(baum, v);
  schritte.push(schritt);

  const k = ohneKl(baum);
  const glieder = k.t === 'add' ? k.a : [{ s: 1, k }];
  const daten = glieder.map(({ s, k: x }) => {
    const r = alsRational(x);
    if (!r) throw new EingabeFehler('Diesen Bruchterm kann der Löser noch nicht vereinfachen.');
    return { s, x, Z: ausMPoly(r.z, v).mal(s), N: ausMPoly(r.n, v) };
  });

  let Z, N;
  if (daten.length === 1) {
    ({ Z, N } = daten[0]);
    const einBruch = k.t === 'div' && !(ohneKl(k.z).t === 'div' || ohneKl(k.n).t === 'div');
    if (!einBruch) schritte.push({ titel: 'Zu einem Bruch zusammenfassen', zeilen: ['Brüche multiplizieren: Zähler mal Zähler, Nenner mal Nenner. Durch einen Bruch teilen heißt mit dem Kehrwert multiplizieren.'], tex: polyBruch(Z, N) });
  } else {
    // Hauptnenner
    const nz = daten.map((d) => zerlege(d.N));
    const hn = kgVZerlegung(nz.map((z) => ({ ...z, konst: z.konst.ganz ? z.konst.abs() : new Bruch(1) })), v);
    const zeilen = daten.filter((d) => d.N.grad >= 1 && d.N.tex() !== fTex(zerlege(d.N))).map((d) => `\\(${d.N.tex()} = ${fTex(zerlege(d.N))}\\)`);
    schritte.push({ titel: 'Hauptnenner bestimmen', zeilen: ['Alle Nenner faktorisieren. Der Hauptnenner enthält jeden Faktor so oft, wie er höchstens vorkommt.', ...[...new Set(zeilen)]], tex: `\\text{HN} = ${fTex(hn)}` });
    // erweitern
    const erw = daten.map((d, i) => {
      const e = teileZerlegung(hn, nz[i]);
      const zPos = d.Z.mal(d.s);
      const zT = zPos.tex(), mehr = zPos.k.filter((c) => !c.null).length > 1;
      const ef = e.faktoren.length === 1 && e.konst.eq(1) && e.faktoren[0].mult === 1 && e.faktoren[0].p.k.filter((c) => !c.null).length > 1 ? `\\left(${fTex(e)}\\right)` : fTex(e);
      const zf = mehr ? `\\left(${zT}\\right)` : zT;
      let t;
      if (istEins(e)) t = zT;
      else if (zPos.grad === 0 && zPos.koef(0).eq(1)) t = fTex(e);
      else t = `${zf}${ef.startsWith('\\left') ? '' : ' \\cdot '}${ef}`;
      return { e, d, tex: t };
    });
    const hnT = fTex(hn);
    schritte.push({ titel: 'Erweitern', zeilen: ['Jeden Bruch mit dem fehlenden Teil des Hauptnenners erweitern.'], tex: erw.map((x, i) => { const t = `\\frac{${x.tex}}{${hnT}}`; return i === 0 ? (x.d.s < 0 ? `-${t}` : t) : `${x.d.s < 0 ? '-' : '+'} ${t}`; }).join(' ') });
    // Zähler ausrechnen
    const teile = erw.map((x) => x.d.Z.mal(ausmultiplizieren(x.e, v)));
    Z = teile.reduce((a, b) => a.add(b), new Polynom([new Bruch(0)], v));
    N = ausmultiplizieren(hn, v);
    const mitte = teile.map((p, i) => {
      const s0 = daten[i].s, pos = p.mal(s0), eins = pos.k.filter((c) => !c.null).length <= 1;
      const t = eins ? pos.tex() : `\\left(${pos.tex()}\\right)`;
      if (i === 0) return s0 < 0 ? `-${t}` : pos.tex();
      return `${s0 < 0 ? '-' : '+'} ${t}`;
    }).join(' ');
    schritte.push({ titel: 'Auf einen Bruchstrich', zeilen: ['Zähler ausmultiplizieren und auf einen gemeinsamen Bruchstrich schreiben.'], tex: `\\frac{${mitte}}{${hnT}}` });
    schritte.push({ titel: 'Zähler zusammenfassen', tex: `\\frac{${Z.tex()}}{${hnT}}` });
  }
  if (Z.grad < 0 || (Z.k.length === 1 && Z.k[0].null)) {
    return { schritte, art: 'eindeutig', text: 'Vereinfacht', tex: '0', D: schritt.tex, zP: new Polynom([new Bruch(0)], v), nP: new Polynom([new Bruch(1)], v) };
  }
  const r = kuerzen(Z, N, v, schritte);
  const nP = ausmultiplizieren(r.n, v), zP = ausmultiplizieren(r.z, v);
  const end = istEins(r.n) ? zP.tex() : `\\frac{${fTex(r.z)}}{${fTex(r.n)}}`;
  const ausm = istEins(r.n) ? '' : `\\frac{${zP.tex()}}{${nP.tex()}}`;
  const ergebnis = ausm && ausm !== end ? `${end} = ${ausm}` : end;
  return { schritte, art: 'eindeutig', text: 'Vereinfacht', tex: ergebnis, D: schritt.tex, zP, nP };
}

// Trainer: Flächen mit Integralen berechnen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, T, zahlWert, termGleich, stammGleich, mengeTex, pruefeMenge } from '../gemeinsam.js';

export const titel = 'Flächen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ausWurzeln = (k, r) => r.reduce((p, z) => p.mal(new Polynom([-z, 1])), new Polynom([k]));
const stamm = (p) => new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
const integral = (p, a, b) => { const F = stamm(p); return F.wertExakt(b).sub(F.wertExakt(a)); };
const dez = (b) => String(+b.wert.toFixed(2)).replace('.', '{,}');
const wertTex = (b) => (b.n === 1 ? T(b) : `${T(b)} \\approx ${dez(b)}`);
const nahe = (e, soll) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - soll) <= Math.max(0.011, Math.abs(soll) * 1e-4); };

const B = (z, n = 1) => new Bruch(z, n);
const P = (...k) => new Polynom(k);
const klammer = (z) => (z < 0 ? `(${z})` : String(z));
const rundeHinweis = (b) => (b.n === 1 ? '' : ' (Bruch oder zwei Nachkommastellen)');
const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);

// ---------- Schritte ----------

function schritt({ id, titel, frage, feld, label, soll, falsch = [], sonst, tipps, loesung, zusammen }) {
  return {
    id, titel, frage, _antwort: { [feld]: soll.text().replace(/−/g, '-') },
    eingabe: { art: 'felder', felder: [{ name: feld, label }] },
    pruefe: (w) => {
      if (nahe(w[feld], soll.wert)) return { ok: true };
      for (const [v, h] of falsch) if (Math.abs(v - soll.wert) > 0.011 && nahe(w[feld], v)) return { ok: false, hinweis: h };
      return { ok: false, hinweis: sonst };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => zusammen || loesung,
  };
}

function termS({ id, titel, frage, feld, label, muster, passt, falsch = [], sonst, tipps, loesung }) {
  return {
    id, titel, frage, _antwort: { [feld]: muster },
    eingabe: { art: 'felder', felder: [{ name: feld, label, breit: true }] },
    pruefe: (w) => {
      const e = String(w[feld] ?? '');
      if (passt(e)) return { ok: true };
      for (const [f, h] of falsch) if (f(e)) return { ok: false, hinweis: h };
      return { ok: false, hinweis: sonst };
    },
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

function nsSchritt({ L, f, g, zwischen, frage, tipps }) {
  return {
    id: 'ns', titel: zwischen ? 'Schnittstellen' : 'Nullstellen',
    frage: frage || (zwischen ? 'Wo schneiden sich die Graphen? Setze \\(f(x) = g(x)\\).' : 'Bestimme die Nullstellen. Sie begrenzen die Fläche.'),
    _antwort: { keine: false, werte: L.map((z) => z.text().replace(/−/g, '-')) },
    eingabe: { art: 'menge', variable: 'x' },
    pruefe: (w) => pruefeMenge(w, L, (ws) => {
      const v = (ws || []).map(zahlWert);
      if (v.length && v.every(Number.isFinite) && L.some((z) => z.wert !== 0) && v.length === L.length
        && L.every((z) => v.some((u) => Math.abs(u + z.wert) < 1e-6)) && !L.every((z) => v.some((u) => Math.abs(u - z.wert) < 1e-6))) return 'Die Vorzeichen sind vertauscht. Aus \\(x - x_0 = 0\\) folgt \\(x = x_0\\).';
      if (zwischen && v.length && L.length > 1 && v.every((u) => Math.abs(u) < 1e-9)) return 'Bring beide Funktionsterme auf eine Seite: \\(f(x) - g(x) = 0\\). Fasse dann zusammen.';
      return null;
    }),
    tipps, loesung: mengeTex(L), loesungWert: true, zusammenfassung: () => mengeTex(L),
  };
}

function diffSchritt(f, g, d) {
  const [g0, g1, g2] = [g.koef(0), g.koef(1), g.koef(2)];
  const gl = (p) => (e) => termGleich(e, p.toString());
  return termS({
    id: 'd', titel: 'Differenzfunktion', frage: 'Bilde die Differenzfunktion.', feld: 'd', label: 'd(x) = f(x) - g(x) =', muster: d.toString(),
    passt: (e) => termGleich(e, d.toString()) || termGleich(e, d.mal(-1).toString()),
    falsch: [
      [gl(f.add(g)), 'Hier wird abgezogen, nicht addiert.'],
      [gl(f.add(new Polynom([g0, g1.neg(), g2.neg()]))), 'Das Minus gilt für die ganze Klammer, auch für die Zahl ohne \\(x\\).'],
      [gl(f.add(new Polynom([g0.neg(), g1, g2]))), 'Das Minus gilt für die ganze Klammer, auch für die Glieder mit \\(x\\).'],
    ],
    sonst: 'Setze Klammern: \\(f(x) - (g(x))\\) und fasse dann zusammen.',
    tipps: [`\\(${f.tex()} - (${g.tex()})\\)`, 'Ein Minus vor der Klammer dreht alle Vorzeichen in der Klammer um. Fasse danach gleiche Potenzen zusammen.'],
    loesung: `\\(d(x) = ${d.tex()}\\)`,
  });
}

function stammSchritt(d, dName, zwischen) {
  const F = stamm(d), N = dName === 'd' ? 'D' : 'F';
  return termS({
    id: 'F', titel: 'Stammfunktion', frage: `Bilde eine Stammfunktion von \\(${dName}\\).`, feld: 'F', label: `${N}(x) =`, muster: `${F.toString()}+C`,
    passt: (e) => stammGleich(e, F.toString()) || (zwischen && stammGleich(e, F.mal(-1).toString())),
    falsch: [
      [(e) => termGleich(e, d.ableitung().toString()), 'Das ist die Ableitung.'],
      [(e) => !d.koef(0).null && stammGleich(e, new Polynom([d.koef(0), 0, ...F.k.slice(2)]).toString()), 'Auch die Zahl ohne \\(x\\) wird aufgeleitet: Aus \\(c\\) wird \\(c \\cdot x\\).'],
      [(e) => stammGleich(e, new Polynom([0, ...d.k]).toString()), 'Du hast den Exponenten erhöht, aber nicht durch den neuen Exponenten geteilt.'],
    ],
    sonst: '\\(x^n \\to \\frac{1}{n+1}x^{n+1}\\)',
    tipps: ['Erhöhe den Exponenten um 1 und teile durch den neuen Exponenten.', `Gehe Summand für Summand vor: \\(a x^n \\to \\frac{a}{n+1}x^{n+1}\\). Eine Zahl \\(c\\) ohne \\(x\\) wird zu \\(c \\cdot x\\).`],
    loesung: `\\(${N}(x) = ${F.tex()}\\)`,
  });
}

function intSchritt({ id, titel, d, dName, a, b, f, zwischen, frage }) {
  const F = stamm(d), I = integral(d, a, b), N = dName === 'd' ? 'D' : 'F';
  const Fa = F.wert(a), Fb = F.wert(b);
  const s = schritt({
    id, titel, frage: (frage || `Berechne \\(\\displaystyle\\int_{${a}}^{${b}} ${dName}(x)\\,dx\\).`) + rundeHinweis(I), feld: 'I', label: 'I =', soll: I,
    falsch: [
      [-I.wert, 'Vorzeichen: obere Grenze minus untere Grenze.'],
      [Fb, 'Du hast nur die obere Grenze eingesetzt. Ziehe den Wert an der unteren Grenze ab.'],
      [-Fa, 'Du hast nur die untere Grenze eingesetzt. Es gilt \\(F(b) - F(a)\\).'],
      [Fb + Fa, 'Die Werte an den Grenzen werden subtrahiert, nicht addiert.'],
      [d.wert(b) - d.wert(a), `Die Grenzen gehören in die Stammfunktion \\(${N}\\), nicht in \\(${dName}\\) selbst.`],
      ...(zwischen ? [[integral(f, a, b).wert, 'Integriert wird die Differenz \\(d = f - g\\), nicht \\(f\\) allein.']] : []),
    ],
    sonst: `\\(${N}(${b}) - ${N}(${klammer(a)})\\)`,
    tipps: [`\\(\\left[${N}(x)\\right]_{${a}}^{${b}} = ${N}(${b}) - ${N}(${a})\\)`, `Berechne \\(${N}(${b})\\) und \\(${N}(${a})\\) einzeln${a < 0 || b < 0 ? ' (negative Zahlen in Klammern einsetzen)' : ''} und ziehe dann ab.`],
    loesung: `\\(\\left[${F.tex()}\\right]_{${a}}^{${b}} = ${wertTex(I)}\\)`, zusammen: `\\(\\int_{${a}}^{${b}} = ${wertTex(I)}\\)`,
  });
  if (zwischen) { const p = s.pruefe; s.pruefe = (w) => (nahe(w.I, -I.wert) ? { ok: true } : p(w)); }
  return s;
}

function flaechenSchritt(teilI, flaeche, extra = [], zwischen = false) {
  const mehr = teilI.length > 1;
  const gesamt = teilI.reduce((s, I) => s.add(I), B(0));
  return schritt({
    id: 'A', titel: 'Flächeninhalt', frage: `Wie groß ist die Fläche?${rundeHinweis(flaeche)}`, feld: 'A', label: 'A =', soll: flaeche,
    falsch: [
      [-flaeche.wert, 'Flächen sind nie negativ. Nimm den Betrag.'],
      ...(mehr ? [[Math.abs(gesamt.wert), zwischen ? 'Die Teilintegrale zählen mit Vorzeichen. Für die Fläche addierst du ihre Beträge.' : 'Teile unter der x-Achse zählen beim Integral negativ. Addiere die Beträge der Teilintegrale.'],
        ...teilI.map((I) => [Math.abs(I.wert), 'Das ist nur eine Teilfläche. Addiere alle Teilstücke.'])] : []),
      ...extra,
    ],
    sonst: mehr ? 'Addiere die Beträge aller Teilintegrale.' : 'Die Fläche ist der Betrag des Integrals.',
    tipps: [mehr ? 'Addiere die Beträge der Teilintegrale.' : 'Nimm den Betrag des Integrals.', mehr ? (zwischen ? 'Verläuft der erste Graph im Teilstück unter dem zweiten, ist das Teilintegral negativ. Nimm von jedem den Betrag und addiere erst dann.' : 'Ein Teilintegral unter der x-Achse ist negativ. Nimm von jedem den Betrag und addiere erst dann.') : 'Ist das Integral negativ, lass das Minuszeichen weg.'],
    loesung: `\\(A = ${mehr ? teilI.map((I) => `${T(I.abs())}`).join(' + ') + ' = ' : ''}${wertTex(flaeche)}\\)`, zusammen: `\\(A = ${wertTex(flaeche)}\\)`,
  });
}

// ---------- Grafik ----------

function bereich(fs, a, b) {
  let lo = 0, hi = 0;
  for (let i = 0; i <= 60; i++) { const x = a + ((b - a) * i) / 60; for (const f of fs) { lo = Math.min(lo, f(x)); hi = Math.max(hi, f(x)); } }
  const w = b - a + 3, h = (hi - lo) * 1.3 + 2;
  const frei = h > 1.6 * w || h < w / 4;
  return { mitte: { x: (a + b) / 2, y: (lo + hi) / 2 }, einheiten: { x: w, y: h, ...(frei ? { frei: true } : {}) } };
}

// ---------- Aufgabe aus Funktion(en) und Grenzen ----------

// f, g: Polynome (g nur bei zwei Graphen); grenzen: aufsteigend; ns: Stellen, die bestimmt werden sollen (oder null)
function bauen({ f, g = null, grenzen, ns = null, text, tex, nsFrage, nsTipps }) {
  const zwischen = !!g, d = zwischen ? f.sub(g) : f, dName = zwischen ? 'd' : 'f';
  const teilI = grenzen.slice(0, -1).map((a, i) => integral(d, a, grenzen[i + 1]));
  const flaeche = teilI.reduce((s, I) => s.add(I.abs()), B(0));
  const L = ns ? ns.map((z) => B(z)) : grenzen.map((z) => B(z));
  const F = stamm(d);
  const einzig = !ns && grenzen.length === 2;
  const schritte = [
    ...(ns ? [nsSchritt({ L, f, g, zwischen, frage: nsFrage, tipps: nsTipps })] : []),
    ...(zwischen ? [diffSchritt(f, g, d)] : []),
    stammSchritt(d, dName, zwischen),
    ...(einzig ? [] : teilI.map((I, i) => intSchritt({ id: `I${i}`, titel: teilI.length > 1 ? `Teilintegral ${i + 1}` : 'Integral', d, dName, a: grenzen[i], b: grenzen[i + 1], f, zwischen }))),
    flaechenSchritt(teilI, flaeche, zwischen ? [[Math.abs(integral(f, grenzen[0], grenzen[grenzen.length - 1]).wert), 'Für die Fläche zwischen zwei Graphen integrierst du die Differenz \\(f - g\\).']] : [], zwischen),
  ];
  if (einzig) {
    const A = schritte[schritte.length - 1];
    A.frage = `Berechne den Flächeninhalt mit den Grenzen \\(${grenzen[0]}\\) und \\(${grenzen[1]}\\).${rundeHinweis(flaeche)}`;
    A.tipps = [`\\(A = F(${grenzen[1]}) - F(${grenzen[0]})\\)`, 'Setze erst die obere, dann die untere Grenze in die Stammfunktion ein und ziehe ab.'];
  }
  const [a, b] = [grenzen[0], grenzen[grenzen.length - 1]];
  const fn = [(x) => f.wert(x), ...(zwischen ? [(x) => g.wert(x)] : [])];
  const schraffur = { flaechen: [{ f: fn[0], g: fn[1], a, b, farbe: FARBEN[0] }] };
  const marken = zwischen ? { punkte: grenzen.map((z) => ({ x: z, y: f.wert(z), farbe: FARBEN[5] })) } : { kreuze: grenzen.map((z) => ({ x: z, y: 0 })) };
  return {
    text, tex, werte: { L, grenzen, d, F, teilI, flaeche, f, g }, schritte,
    grafik: { funktionen: fn.map((h, i) => ({ f: h, farbe: FARBEN[i] })), flaechen: ns ? [] : schraffur.flaechen, ...(ns ? {} : marken), ...bereich(fn, a, b) },
    nachSchritt: (sid) => (sid === 'ns' ? { ...schraffur, ...marken } : null),
  };
}

const xAchse = 'Berechne die Fläche, die der Graph mit der x-Achse einschließt.';
const zweiGraphen = 'Berechne die Fläche, die die Graphen von \\(f\\) und \\(g\\) einschließen.';
const ueber = (a, b) => `Berechne die Fläche zwischen dem Graphen und der x-Achse über dem Intervall \\([${a};\\ ${b}]\\).`;
const fg = (f, g) => `f(x) = ${f.tex()},\\quad g(x) = ${g.tex()}`;
const pqTipps = (f) => ['Löse die quadratische Gleichung.', `Löse \\(${f.tex()} = 0\\)${f.leit.eq(1) ? '' : `. Teile zuerst durch \\(${f.leit.tex()}\\)`}. Dann ausklammern oder pq-Formel.`];
const schnittTipps = (f, g) => ['Löse \\(f(x) - g(x) = 0\\).', `Rechne \\(${f.tex()} - (${g.tex()}) = 0\\), fasse zusammen und teile durch den Faktor vor der höchsten Potenz.`];

// ---------- Aufgabenarten ----------

function xachse(stufe) {
  if (stufe === 'leicht') {
    const f = P(zufall(1, 6), 0, wahl([1, 3]));
    const a = zufall(-2, 1), b = a + zufall(2, 3);
    return bauen({ f, grenzen: [a, b], text: ueber(a, b) + ' Der Graph liegt dort über der x-Achse.', tex: `f(x) = ${f.tex()}` });
  }
  if (stufe === 'mittel') {
    const r1 = zufall(-3, 1), r2 = r1 + wahl([2, 3, 4]);
    const f = ausWurzeln(wahl([B(-1), B(-1, 2), B(-2), B(1), B(1, 2)]), [r1, r2]);
    return bauen({ f, grenzen: [r1, r2], ns: [r1, r2], text: xAchse, tex: `f(x) = ${f.tex()}`, nsTipps: pqTipps(f) });
  }
  if (Math.random() < 0.5) {
    const a = wahl([-4, -3, -2, 2, 3, 4]), k = wahl([B(1), B(-1), B(1, 2), B(-1, 2), B(1, 3), B(3)]);
    const f = ausWurzeln(k, [0, 0, a]);
    const r = a > 0 ? [0, a] : [a, 0];
    return bauen({ f, grenzen: r, ns: r, text: xAchse, tex: `f(x) = ${f.tex()}`,
      nsTipps: ['In jedem Summanden steckt \\(x^2\\).', 'Klammere \\(x^2\\) aus. Ein Produkt ist 0, wenn ein Faktor 0 ist.'] });
  }
  const a = wahl([1, 2, 3]), c = zufall(1, 4), k = wahl([1, -1]);
  const f = P(-a * a, 0, 1).mal(P(c, 0, 1)).mal(k);
  return bauen({ f, grenzen: [-a, a], ns: [-a, a], text: xAchse, tex: `f(x) = ${f.tex()}`,
    nsTipps: ['Nur gerade Exponenten: Ersetze \\(x^2\\) durch \\(z\\).', 'Löse die Gleichung in \\(z\\). Aus einer negativen Lösung für \\(z\\) folgt keine Nullstelle.'] });
}

function mehrere(stufe) {
  if (stufe === 'leicht') {
    const r = zufall(-2, 2), m = wahl([-4, -2, 2, 4]), a = r - zufall(1, 3), b = r + zufall(1, 3);
    const f = P(-m * r, m);
    return bauen({ f, grenzen: [a, r, b], ns: [r], text: ueber(a, b), tex: `f(x) = ${f.tex()}`, nsFrage: 'Wo wechselt \\(f\\) das Vorzeichen? Bestimme die Nullstelle.',
      nsTipps: ['Setze \\(f(x) = 0\\).', `Löse \\(${f.tex()} = 0\\) nach \\(x\\) auf.`] });
  }
  if (stufe === 'mittel') {
    const r1 = zufall(-3, -1), r2 = r1 + wahl([1, 2, 3]), r3 = r2 + wahl([1, 2, 3]);
    const f = ausWurzeln(wahl([B(1), B(-1), B(1, 2), B(-1, 2)]), [r1, r2, r3]);
    return bauen({ f, grenzen: [r1, r2, r3], ns: [r1, r2, r3], text: xAchse, tex: `f(x) = ${f.tex()}`,
      nsTipps: ['Rate eine Nullstelle, dann Polynomdivision.', 'Probiere kleine ganze Zahlen (\\(0, \\pm 1, \\pm 2, \\pm 3\\)). Teile dann durch \\((x - x_1)\\) und löse den Rest.'] });
  }
  const r1 = zufall(-2, 0), r2 = r1 + wahl([2, 3]);
  const f = ausWurzeln(wahl([B(1), B(-1), B(3), B(1, 2)]), [r1, r2]);
  const [a, b] = wahl([[r1 - 1, r2 + 1], [r1 - 1, r2], [r1, r2 + 2], [r1 - 2, r2 - 1], [r1 + 1, r2 + 1]]);
  const innen = [r1, r2].filter((z) => z > a && z < b);
  return bauen({ f, grenzen: [a, ...innen, b], ns: [r1, r2], text: ueber(a, b), tex: `f(x) = ${f.tex()}`,
    nsFrage: 'Bestimme alle Nullstellen von \\(f\\). Nur die im Intervall zerlegen die Fläche.', nsTipps: pqTipps(f) });
}

function zwischen(stufe) {
  if (stufe === 'leicht') {
    let f, g, r;
    if (Math.random() < 0.5) {
      const m = wahl([-4, -3, -2, 2, 3, 4]);
      f = P(0, 0, 1); g = P(0, m); r = m > 0 ? [0, m] : [m, 0];
    } else {
      const c = zufall(1, 3), n = zufall(-3, 2);
      f = P(n, 0, 1); g = P(n + c * c); r = [-c, c];
    }
    return bauen({ f, g, grenzen: r, ns: r, text: zweiGraphen, tex: fg(f, g), nsTipps: ['Setze \\(f(x) = g(x)\\).', 'Bring alles auf eine Seite. Dann klammerst du aus oder ziehst die Wurzel.'] });
  }
  if (stufe === 'mittel') {
    const r1 = zufall(-3, 0), r2 = r1 + wahl([2, 3, 4]);
    const g = P(zufall(-3, 3), wahl([-2, -1, 1, 2]));
    const f = ausWurzeln(wahl([1, -1]), [r1, r2]).add(g);
    return bauen({ f, g, grenzen: [r1, r2], ns: [r1, r2], text: zweiGraphen, tex: fg(f, g), nsTipps: schnittTipps(f, g) });
  }
  if (Math.random() < 0.5) {
    const r1 = zufall(-3, 0), r2 = r1 + wahl([2, 3, 4]);
    const g = P(zufall(-2, 4), nichtNull(-2, 2), -1);
    const f = ausWurzeln(2, [r1, r2]).add(g);
    return bauen({ f, g, grenzen: [r1, r2], ns: [r1, r2], text: zweiGraphen, tex: fg(f, g), nsTipps: schnittTipps(f, g) });
  }
  const r2 = zufall(-1, 1), r1 = r2 - wahl([1, 2]), r3 = r2 + wahl([1, 2, 3]);
  const g = P(zufall(-2, 2), wahl([-2, -1, 1, 2]));
  const f = ausWurzeln(wahl([1, -1]), [r1, r2, r3]).add(g);
  return bauen({ f, g, grenzen: [r1, r2, r3], ns: [r1, r2, r3], text: zweiGraphen + ' Es entstehen zwei Flächenstücke.', tex: fg(f, g),
    nsTipps: ['Löse \\(f(x) - g(x) = 0\\).', 'Die Differenz ist vom Grad 3. Rate eine Lösung und mache eine Polynomdivision.'] });
}

// Fläche zwischen Parabel und Tangente(n)
function tangenteAufgabe(stufe) {
  const a = stufe === 'leicht' ? wahl([1, 3]) : wahl([1, 2, -1, 3, -3]);
  const f = stufe === 'leicht' ? P(zufall(1, 5), 0, a) : P(nichtNull(-4, 4), nichtNull(-4, 4), a);
  const tang = (x0) => { const m = f.ableitung().wertExakt(x0); return P(f.wertExakt(x0).sub(m.mul(x0)), m); };
  const tSchritt = (id, x0, name) => {
    const t = tang(x0);
    return termS({ id, titel: `Tangente bei x = ${x0}`, frage: `Bestimme die Gleichung der Tangente \\(${name}\\) an der Stelle \\(x = ${x0}\\).`, feld: 't', label: `${name}(x) =`, muster: t.toString(),
      passt: (e) => termGleich(e.replace(/^\s*[ty]\d?\s*(\(x\))?\s*=/, ''), t.toString()),
      falsch: [[(e) => termGleich(e, f.ableitung().toString()), 'Das ist die Ableitung. Die Tangente ist eine Gerade durch den Berührpunkt.']],
      sonst: 'Prüfe Steigung \\(m = f\'(x_0)\\) und den Punkt \\((x_0 \\mid f(x_0))\\).',
      tipps: [`\\(${name}(x) = f'(x_0) \\cdot (x - x_0) + f(x_0)\\)`, `Berechne \\(f(${x0})\\) und \\(f'(${x0})\\).`], loesung: `\\(${name}(x) = ${t.tex()}\\)` });
  };
  if (stufe !== 'schwer') {
    const x0 = stufe === 'leicht' ? zufall(1, 4) : wahl([-3, -2, 1, 2, 3]);
    const g = tang(x0), d = f.sub(g), [u, o] = x0 > 0 ? [0, x0] : [x0, 0];
    const I = integral(d, u, o), flaeche = I.abs(), F = stamm(d);
    const schritte = [
      ...(stufe === 'mittel' ? [tSchritt('t', x0, 't')] : []),
      diffSchritt(f, g, d), stammSchritt(d, 'd', true), flaechenSchritt([I], flaeche, [[Math.abs(integral(f, u, o).wert), 'Zieh die Tangente ab: Integriert wird \\(f - t\\).']]),
    ];
    const dS = schritte[schritte.length - 3];
    dS.eingabe.felder[0].label = 'd(x) = f(x) - t(x) =';
    schritte[schritte.length - 1].frage = `Wie groß ist die Fläche zwischen \\(x = ${u}\\) und \\(x = ${o}\\)?${rundeHinweis(flaeche)}`;
    schritte[schritte.length - 1].tipps = ['Integriere \\(d\\) zwischen der y-Achse und der Berührstelle.', `\\(A = \\left|D(${o}) - D(${u})\\right|\\)`];
    const fn = [(x) => f.wert(x), (x) => g.wert(x)];
    const zeigt = { funktionen: fn.map((h, i) => ({ f: h, farbe: FARBEN[i] })), flaechen: [{ f: fn[0], g: fn[1], a: u, b: o, farbe: FARBEN[0] }], punkte: [{ x: x0, y: f.wert(x0), farbe: FARBEN[5] }] };
    return {
      text: stufe === 'leicht' ? `\\(t\\) ist die Tangente an den Graphen von \\(f\\) an der Stelle \\(x = ${x0}\\). Berechne die Fläche, die der Graph, die Tangente und die y-Achse einschließen.`
        : `Berechne die Fläche, die der Graph von \\(f\\), seine Tangente an der Stelle \\(x = ${x0}\\) und die y-Achse einschließen.`,
      tex: stufe === 'leicht' ? `f(x) = ${f.tex()},\\quad t(x) = ${g.tex()}` : `f(x) = ${f.tex()}`,
      werte: { L: [B(u), B(o)], d, F, teilI: [I], flaeche, f, g }, schritte,
      grafik: { ...(stufe === 'leicht' ? zeigt : { funktionen: [zeigt.funktionen[0]] }), ...bereich(fn, u, o) },
      nachSchritt: (sid) => (sid === 't' ? zeigt : null),
    };
  }
  const p = zufall(-3, 0), q = p + wahl([2, 4]), s = (p + q) / 2;
  const t1 = tang(p), t2 = tang(q);
  const I1 = integral(f.sub(t1), p, s), I2 = integral(f.sub(t2), s, q), flaeche = I1.add(I2).abs();
  const fn = [(x) => f.wert(x), (x) => t1.wert(x), (x) => t2.wert(x)];
  const st1 = tSchritt('t1', p, 't_1'), st2 = tSchritt('t2', q, 't_2');
  const teil = (id, nr, I, t, u, o) => schritt({ id, titel: `Teilintegral ${nr}`, frage: `Berechne \\(\\displaystyle\\int_{${u}}^{${o}} \\big(f(x) - t_${nr}(x)\\big)\\,dx\\).${rundeHinweis(I)}`, feld: 'I', label: 'I =', soll: I,
    falsch: [[-I.wert, 'Vorzeichen: Rechne \\(f - t\\), obere Grenze minus untere Grenze.'], [integral(f, u, o).wert, 'Zieh die Tangente ab.']], sonst: 'Bilde zuerst die Differenz \\(f - t\\), dann die Stammfunktion.',
    tipps: ['Vereinfache zuerst \\(f(x) - t(x)\\). Es entsteht ein Vielfaches eines Binoms.', `\\(f(x) - t_${nr}(x) = ${f.sub(t).tex()}\\)`], loesung: `\\(${wertTex(I)}\\)` });
  return {
    text: `Die Tangenten an den Graphen von \\(f\\) an den Stellen \\(x = ${p}\\) und \\(x = ${q}\\) schließen mit dem Graphen eine Fläche ein. Berechne ihren Inhalt.`,
    tex: `f(x) = ${f.tex()}`,
    werte: { L: [B(p), B(q)], flaeche, f, teilI: [I1, I2], tangenten: [t1, t2], schnitt: s },
    schritte: [st1, st2,
      schritt({ id: 's', titel: 'Schnittstelle', frage: 'An welcher Stelle schneiden sich die beiden Tangenten?', feld: 'x', label: 'x_S =', soll: B(s), sonst: 'Setze \\(t_1(x) = t_2(x)\\).', tipps: ['Setze die Tangententerme gleich.', `\\(${t1.tex()} = ${t2.tex()}\\)`], loesung: `\\(x_S = ${s}\\)` }),
      teil('I0', 1, I1, t1, p, s), teil('I1', 2, I2, t2, s, q), flaechenSchritt([I1, I2], flaeche, [], true)],
    grafik: { funktionen: [{ f: fn[0], farbe: FARBEN[0] }], ...bereich(fn, p, q) },
    nachSchritt: (sid) => (sid === 't2' ? { funktionen: fn.map((h, i) => ({ f: h, farbe: FARBEN[i] })), flaechen: [{ f: fn[0], g: fn[1], a: p, b: s, farbe: FARBEN[0] }, { f: fn[0], g: fn[2], a: s, b: q, farbe: FARBEN[0] }] } : null),
  };
}

// Gesucht ist eine Grenze oder ein Parameter
function parameterAufgabe(stufe) {
  // v: Name, soll: gesuchter Wert, I: Inhalt in Abhängigkeit von v
  let v, soll, ITerm, ITex, A, text, tex, fn, a0 = 0, b0, gn = null, tipps1, tipps2, frage1, rund = false;
  if (stufe === 'leicht') {
    v = 'b'; soll = zufall(2, 6);
    const [k, n] = wahl([[2, 1], [4, 1], [6, 1], [3, 2], [6, 2]]);
    const c = k / (n + 1);
    A = B(c * soll ** (n + 1));
    ITerm = `${c}*b^${n + 1}`; ITex = `${c === 1 ? '' : c}b^{${n + 1}}`;
    tex = `f(x) = ${k}${n === 1 ? 'x' : 'x^{2}'}`;
    text = `Für welche obere Grenze \\(b > 0\\) gilt \\(\\displaystyle\\int_0^{b} f(x)\\,dx = ${A.z}\\)?`;
    frage1 = 'Berechne das Integral von \\(0\\) bis \\(b\\). Das Ergebnis enthält \\(b\\).';
    tipps1 = ['Bilde eine Stammfunktion und setze \\(b\\) als obere Grenze ein.', `\\(F(x) = ${c === 1 ? '' : c}x^{${n + 1}}\\)`];
    fn = [(x) => k * x ** n]; b0 = soll;
  } else if (stufe === 'mittel') {
    const variante = wahl(['nullstellen', 'faktor', 'breite']);
    if (variante === 'nullstellen') {
      v = 'a'; soll = wahl([1, 2, 3, 4, 6]);
      A = B(4 * soll ** 3, 3); ITerm = '(4/3)*a^3'; ITex = '\\frac{4}{3}a^{3}';
      tex = 'f_a(x) = a^{2} - x^{2},\\quad a > 0';
      text = `Der Graph von \\(f_a\\) schließt mit der x-Achse eine Fläche ein. Für welches \\(a\\) hat sie den Inhalt \\(${T(A)}\\)?`;
      tipps1 = ['Die Nullstellen sind \\(-a\\) und \\(a\\). Das sind die Grenzen.', '\\(F(x) = a^2x - \\frac{1}{3}x^3\\). Rechne \\(F(a) - F(-a)\\).'];
      fn = [(x) => soll * soll - x * x]; a0 = -soll; b0 = soll;
    } else if (variante === 'faktor') {
      const c = wahl([2, 3, 4, 6]); v = 'k'; soll = wahl([2, 3, 4, 6, 1]);
      A = B(soll * c ** 3, 6); const q = B(c ** 3, 6); ITerm = `(${q.text()})*k`; ITex = `${T(q)}k`;
      tex = `f_k(x) = k \\cdot x \\cdot (${c} - x),\\quad k > 0`;
      text = `Der Graph von \\(f_k\\) schließt mit der x-Achse eine Fläche ein. Für welches \\(k\\) hat sie den Inhalt \\(${T(A)}\\)?`;
      tipps1 = [`Die Nullstellen sind \\(0\\) und \\(${c}\\).`, `Ziehe \\(k\\) vor das Integral: \\(k \\cdot \\int_0^{${c}} (${c}x - x^2)\\,dx\\).`];
      fn = [(x) => soll * x * (c - x)]; b0 = c;
    } else {
      const k = wahl([1, 2, 3, 6]); v = 'c'; soll = wahl([2, 3, 4, 6]);
      A = B(k * soll ** 3, 6); const q = B(k, 6); ITerm = `(${q.text()})*c^3`; ITex = `${T(q)}c^{3}`;
      tex = `f_c(x) = ${k === 1 ? '' : k + ' \\cdot '}x \\cdot (c - x),\\quad c > 0`;
      text = `Der Graph von \\(f_c\\) schließt mit der x-Achse eine Fläche ein. Für welches \\(c\\) hat sie den Inhalt \\(${T(A)}\\)?`;
      tipps1 = ['Die Nullstellen sind \\(0\\) und \\(c\\). Das sind die Grenzen.', `\\(F(x) = ${k === 1 ? '' : k + ' \\cdot '}\\left(\\frac{c}{2}x^2 - \\frac{1}{3}x^3\\right)\\). Rechne \\(F(c) - F(0)\\).`];
      fn = [(x) => k * x * (soll - x)]; b0 = soll;
    }
    frage1 = `Gib den Flächeninhalt in Abhängigkeit von \\(${v}\\) an.`;
  } else {
    const variante = wahl(['gerade', 'waagerecht', 'obere', 'halbieren']);
    if (variante === 'gerade') {
      v = 'a'; soll = wahl([2, 3, 4, 6]);
      A = B(soll ** 3, 6); ITerm = 'a^3/6'; ITex = '\\frac{1}{6}a^{3}';
      tex = 'f(x) = x^{2},\\quad g_a(x) = a \\cdot x,\\quad a > 0';
      text = `Die Graphen von \\(f\\) und \\(g_a\\) schließen eine Fläche ein. Für welches \\(a\\) hat sie den Inhalt \\(${T(A)}\\)?`;
      tipps1 = ['Die Schnittstellen sind \\(0\\) und \\(a\\).', 'Oben liegt die Gerade: Integriere \\(ax - x^2\\) von \\(0\\) bis \\(a\\).'];
      fn = [(x) => x * x]; gn = (x) => soll * x; b0 = soll;
    } else if (variante === 'waagerecht') {
      v = 'c'; soll = wahl([1, 2, 3, 6]);
      A = B(4 * soll ** 3, 3); ITerm = '(4/3)*c^3'; ITex = '\\frac{4}{3}c^{3}';
      tex = 'f(x) = x^{2},\\quad g_c(x) = c^{2},\\quad c > 0';
      text = `Die Gerade \\(y = c^2\\) schließt mit der Parabel eine Fläche ein. Für welches \\(c\\) hat sie den Inhalt \\(${T(A)}\\)?`;
      tipps1 = ['Die Schnittstellen sind \\(-c\\) und \\(c\\).', 'Integriere \\(c^2 - x^2\\) von \\(-c\\) bis \\(c\\).'];
      fn = [(x) => x * x]; gn = () => soll * soll; a0 = -soll; b0 = soll;
    } else if (variante === 'obere') {
      v = 'b'; soll = zufall(3, 6);
      const n = wahl([1, 2, 3, 5]);
      A = B(soll * soll + n * soll - 1 - n); ITerm = `b^2+${n}*b-${1 + n}`; ITex = `b^{2} + ${n === 1 ? '' : n}b - ${1 + n}`;
      tex = `f(x) = 2x + ${n}`;
      text = `Für welche obere Grenze \\(b > 1\\) gilt \\(\\displaystyle\\int_1^{b} f(x)\\,dx = ${A.z}\\)?`;
      tipps1 = [`\\(F(x) = x^2 + ${n === 1 ? '' : n}x\\)`, 'Rechne \\(F(b) - F(1)\\). Die untere Grenze ist hier nicht 0.'];
      fn = [(x) => 2 * x + n]; a0 = 1; b0 = soll;
    } else {
      v = 'c'; const k = zufall(2, 8), m = wahl([2, 4, 6]);
      soll = k / Math.SQRT2; rund = true;
      A = B((m / 2) * k * k, 2); ITerm = `${m / 2}*c^2`; ITex = `${m / 2 === 1 ? '' : m / 2}c^{2}`;
      tex = `f(x) = ${m}x`;
      text = `Der Graph von \\(f\\) schließt mit der x-Achse über \\([0;\\ ${k}]\\) eine Fläche ein. Die senkrechte Gerade \\(x = c\\) soll sie in zwei gleich große Teile zerlegen.`;
      tipps1 = ['Der linke Teil ist das Integral von \\(0\\) bis \\(c\\).', `\\(F(x) = ${m / 2 === 1 ? '' : m / 2}x^2\\)`];
      tipps2 = ['Der linke Teil ist halb so groß wie die ganze Fläche.', `Die ganze Fläche ist \\(\\int_0^{${k}} ${m}x\\,dx = ${(m / 2) * k * k}\\). Setze den linken Teil gleich der Hälfte.`];
      fn = [(x) => m * x]; b0 = k;
    }
    frage1 = variante === 'halbieren' ? 'Gib den Inhalt des linken Teils in Abhängigkeit von \\(c\\) an.' : variante === 'obere' ? 'Berechne das Integral von \\(1\\) bis \\(b\\). Das Ergebnis enthält \\(b\\).' : `Gib den Flächeninhalt in Abhängigkeit von \\(${v}\\) an.`;
  }
  const passt = (soll2) => (e) => termGleich(e, soll2, [v]);
  const s1 = termS({ id: 'Av', titel: `Ansatz mit ${v}`, frage: frage1, feld: 'F', label: '', muster: ITerm, passt: passt(ITerm),
    falsch: [[passt(`2*(${ITerm})`), 'Doppelt so groß wie richtig. Prüfe den Faktor der Stammfunktion und die Grenzen.'], [passt(`(${ITerm})/2`), 'Nur halb so groß wie richtig. Prüfe, ob du beide Grenzen eingesetzt hast.'], [passt(`-(${ITerm})`), 'Ein Flächeninhalt ist positiv. Prüfe die Reihenfolge: obere minus untere Grenze.']],
    sonst: 'Bilde die Stammfunktion und setze beide Grenzen ein.', tipps: tipps1, loesung: `\\(${ITex}\\)` });
  const s2 = schritt({ id: v, titel: `${v} bestimmen`, frage: rund ? 'Wie groß ist \\(c\\)? Runde auf zwei Nachkommastellen.' : `Wie groß ist \\(${v}\\)?`, feld: 'w', label: `${v} ${rund ? '\\approx' : '='}`, soll: rund ? { wert: +soll.toFixed(2), text: () => soll.toFixed(2), n: 100 } : B(soll),
    falsch: rund ? [[b0 / 2, 'Bei der Hälfte der Strecke ist noch nicht die halbe Fläche erreicht. Die Funktion wächst.']] : [[-soll, `Gesucht ist die positive Lösung.`]],
    sonst: rund ? 'Setze den linken Teil gleich der halben Fläche.' : `Setze den Term aus Schritt 1 gleich \\(${T(A)}\\) und löse nach \\(${v}\\) auf.`,
    tipps: tipps2 || [`Setze \\(${ITex} = ${T(A)}\\).`, stufe === 'schwer' && v === 'b' ? 'Bring alles auf eine Seite und löse die quadratische Gleichung. Nur die Lösung \\(> 1\\) zählt.' : 'Löse die Gleichung nach der gesuchten Größe auf.'],
    loesung: rund ? `\\(${ITex} = ${T(A)} \\Rightarrow c \\approx ${String(soll.toFixed(2)).replace('.', '{,}')}\\)` : `\\(${ITex} = ${T(A)} \\Rightarrow ${v} = ${soll}\\)` });
  return {
    text, tex, werte: { A, soll, v, fn: fn[0], gn, a: a0, b: b0 }, schritte: [s1, s2],
    grafik: null,
    nachSchritt: null,
  };
}

export const arten = [
  { id: 'xachse', titel: 'Fläche mit der x-Achse' },
  { id: 'mehrere', titel: 'Mehrere Teilflächen' },
  { id: 'zwischen', titel: 'Fläche zwischen zwei Graphen' },
  { id: 'tangente', titel: 'Fläche mit Tangente' },
  { id: 'parameter', titel: 'Grenze oder Parameter gesucht' },
];
const BAU = { xachse, mehrere, zwischen, tangente: tangenteAufgabe, parameter: parameterAufgabe };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!BAU[art]) {
    // ohne Art (Klassenarbeit): die klassischen Aufgaben, gelegentlich Tangente oder Parameter
    art = stufe === 'leicht' ? wahl(['xachse', 'xachse', 'mehrere']) : stufe === 'mittel' ? wahl(['xachse', 'mehrere', 'mehrere', 'zwischen', 'zwischen', 'parameter'])
      : wahl(['mehrere', 'zwischen', 'zwischen', 'tangente', 'parameter']);
  }
  const v = BAU[art](stufe);
  const fertig = [];
  return {
    text: v.text, tex: v.tex, grafik: v.grafik, werte: v.werte,
    ...(v.nachSchritt ? { nachSchritt: v.nachSchritt } : { nachSchritt: () => null }),
    naechster() {
      const s = v.schritte.find((x) => !fertig.includes(x.id));
      if (!s) return null;
      fertig.push(s.id);
      return s;
    },
  };
}

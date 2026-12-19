// Trainer: Flächen mit Integralen berechnen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, T, zahlWert, termGleich, stammGleich, mengeTex, pruefeMenge } from '../gemeinsam.js';

export const titel = 'Flächen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ausWurzeln = (k, r) => r.reduce((p, z) => p.mal(new Polynom([-z, 1])), new Polynom([k]));
const stamm = (p) => new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
const integral = (p, a, b) => { const F = stamm(p); return F.wertExakt(b).sub(F.wertExakt(a)); };
const dez = (b) => String(+b.wert.toFixed(2)).replace('.', '{,}');
const wertTex = (b) => (b.n === 1 ? T(b) : `${T(b)} \\approx ${dez(b)}`);
const nahe = (e, soll) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - soll) <= Math.max(0.011, Math.abs(soll) * 1e-4); };

function erzeuge(stufe) {
  if (stufe === 'leicht') {
    const r1 = zufall(-3, 1), r2 = r1 + wahl([2, 3, 4]);
    const k = wahl([new Bruch(-1), new Bruch(-1, 2), new Bruch(-2), new Bruch(1), new Bruch(1, 2)]);
    return { f: ausWurzeln(k, [r1, r2]), r: [r1, r2] };
  }
  if (stufe === 'mittel') {
    const r1 = zufall(-3, -1), r2 = r1 + wahl([1, 2, 3]), r3 = r2 + wahl([1, 2, 3]);
    const k = wahl([new Bruch(1), new Bruch(-1), new Bruch(1, 2), new Bruch(-1, 2)]);
    return { f: ausWurzeln(k, [r1, r2, r3]), r: [r1, r2, r3] };
  }
  // Fläche zwischen Parabel und Gerade
  const r1 = zufall(-3, 0), r2 = r1 + wahl([2, 3, 4]);
  const k = wahl([1, -1]);
  const g = new Polynom([zufall(-3, 3), wahl([-2, -1, 1, 2])]);
  const d = ausWurzeln(k, [r1, r2]);
  return { f: d.add(g), g, d, r: [r1, r2] };
}

export const arten = [
  { id: 'xachse', titel: 'Fläche mit der x-Achse' },
  { id: 'mehrere', titel: 'Mehrere Teilflächen' },
  { id: 'zwischen', titel: 'Fläche zwischen zwei Graphen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['xachse', 'mehrere', 'zwischen']);
  if (art) stufe = { xachse: 'leicht', mehrere: 'mittel', zwischen: 'schwer' }[art] || stufe;
  const A = erzeuge(stufe), { f, r } = A;
  const fertig = [];
  const L = r.map((z) => new Bruch(z));
  const zwischen = stufe === 'schwer';
  const d = zwischen ? A.d : f;
  const teilI = r.slice(0, -1).map((a, i) => integral(d, a, r[i + 1]));
  const flaeche = teilI.reduce((s, I) => s.add(I.abs()), new Bruch(0));
  const gesamtI = integral(d, r[0], r[r.length - 1]);
  const F = stamm(d);
  const dName = zwischen ? 'd' : 'f';

  const S = {
    ns: () => ({
      id: 'ns', titel: zwischen ? 'Schnittstellen' : 'Nullstellen',
      frage: zwischen ? 'Wo schneiden sich die Graphen? Setze \\(f(x) = g(x)\\).' : 'Bestimme die Nullstellen – sie sind die Grenzen der Fläche.',
      eingabe: { art: 'menge', variable: 'x' },
      pruefe: (w) => pruefeMenge(w, L, (ws) => {
        const v = (ws || []).map(zahlWert);
        if (v.length && v.every(Number.isFinite) && L.some((z) => z.wert !== 0) && v.length === L.length
          && L.every((z) => v.some((u) => Math.abs(u + z.wert) < 1e-6)) && !L.every((z) => v.some((u) => Math.abs(u - z.wert) < 1e-6))) return 'Die Vorzeichen sind vertauscht. Prüfe bei der pq-Formel bzw. beim Auflösen: \\(-\\frac{p}{2}\\) und \\(x - x_0 = 0 \\Rightarrow x = x_0\\).';
        if (zwischen && v.length && v.every((u) => Math.abs(u) < 1e-9)) return 'Bring beide Funktionsterme auf eine Seite: \\(f(x) - g(x) = 0\\), und fasse zusammen.';
        return null;
      }),
      tipps: zwischen ? ['\\(f(x) - g(x) = 0\\) mit der pq-Formel lösen.', `Rechne \\(${f.tex()} - (${A.g.tex()}) = 0\\), fasse zusammen und teile durch den Faktor vor \\(x^2\\), falls er nicht 1 ist. Dann pq-Formel.`]
        : stufe === 'leicht' ? ['Quadratische Gleichung: pq-Formel.', `Löse \\(${f.tex()} = 0\\)${f.leit.eq(1) ? '' : ` – teile zuerst durch \\(${f.leit.tex()}\\), damit vor \\(x^2\\) eine 1 steht`}. Dann \\(p\\) und \\(q\\) ablesen.`]
          : ['Nullstelle raten, dann Polynomdivision.', 'Probiere kleine ganze Zahlen (\\(\\pm 1, \\pm 2, \\pm 3 \\dots\\)) in \\(f(x)\\) ein. Mit einer Nullstelle \\(x_1\\) teilst du durch \\((x - x_1)\\); den Rest löst du mit der pq-Formel.'],
      loesung: mengeTex(L), loesungWert: true, zusammenfassung: () => mengeTex(L),
    }),
    d: () => ({
      id: 'd', titel: 'Differenzfunktion',
      frage: 'Bilde die Differenzfunktion.',
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd(x) = f(x) - g(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.d, d.toString()) || termGleich(w.d, d.mal(-1).toString())) return { ok: true };
        if (termGleich(w.d, f.add(A.g).toString())) return { ok: false, hinweis: 'Minus – die ganze Gerade abziehen.' };
        const [g0, g1] = [A.g.koef(0), A.g.koef(1)];
        if (termGleich(w.d, f.add(new Polynom([g0, g1.neg()])).toString())) return { ok: false, hinweis: 'Das Minus gilt für die ganze Klammer: Auch das Absolutglied von \\(g\\) wird abgezogen (Vorzeichen drehen sich um).' };
        if (termGleich(w.d, f.add(new Polynom([0, g1.neg()])).toString())) return { ok: false, hinweis: 'Es fehlt noch das Absolutglied von \\(g\\): Es muss auch abgezogen werden.' };
        if (termGleich(w.d, f.add(new Polynom([g0.neg()])).toString())) return { ok: false, hinweis: 'Es fehlt noch der \\(x\\)-Term von \\(g\\): Er muss auch abgezogen werden.' };
        return { ok: false, hinweis: 'Klammern setzen: \\(f(x) - (mx + n)\\).' };
      },
      tipps: [`\\(${f.tex()} - (${A.g.tex()})\\)`, 'Ein Minus vor der Klammer dreht beide Vorzeichen in der Klammer um. Danach gleiche Potenzen von \\(x\\) zusammenfassen.'],
      loesung: `\\(d(x) = ${d.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(d(x) = ${d.tex()}\\)`,
    }),
    F: () => ({
      id: 'F', titel: 'Stammfunktion',
      frage: `Bilde eine Stammfunktion von \\(${dName}\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'F', label: `${dName === 'd' ? 'D' : 'F'}(x) =`, breit: true }] },
      pruefe: (w) => {
        if (stammGleich(w.F, F.toString()) || (zwischen && stammGleich(w.F, F.mal(-1).toString()))) return { ok: true };
        if (termGleich(w.F, d.ableitung().toString())) return { ok: false, hinweis: 'Das ist die Ableitung.' };
        if (!d.koef(0).null && stammGleich(w.F, new Polynom([d.koef(0), 0, ...F.k.slice(2)]).toString())) return { ok: false, hinweis: 'Auch das Absolutglied wird aufgeleitet: Aus einer Zahl \\(c\\) wird \\(c \\cdot x\\).' };
        if (stammGleich(w.F, new Polynom([0, ...d.k]).toString())) return { ok: false, hinweis: 'Du hast den Exponenten erhöht, aber nicht durch den neuen Exponenten geteilt.' };
        return { ok: false, hinweis: '\\(x^n \\to \\frac{1}{n+1}x^{n+1}\\)' };
      },
      tipps: ['Exponent um 1 erhöhen, durch den neuen Exponenten teilen.', `Gehe Summand für Summand vor (der höchste Exponent ist \\(x^{${d.grad}}\\)): \\(a x^n \\to \\frac{a}{n+1}x^{n+1}\\). Eine Zahl \\(c\\) ohne \\(x\\) wird zu \\(c \\cdot x\\).`],
      loesung: `\\(${dName === 'd' ? 'D' : 'F'}(x) = ${F.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(${dName === 'd' ? 'D' : 'F'}(x) = ${F.tex()}\\)`,
    }),
    ...Object.fromEntries(teilI.map((I, i) => [`I${i}`, () => ({
      id: `I${i}`, titel: teilI.length > 1 ? `Teilintegral ${i + 1}` : 'Integral',
      frage: `Berechne \\(\\displaystyle\\int_{${r[i]}}^{${r[i + 1]}} ${dName}(x)\\,dx\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'I', label: 'I =' }] },
      pruefe: (w) => {
        if (nahe(w.I, I.wert) || (zwischen && nahe(w.I, -I.wert))) return { ok: true };
        if (nahe(w.I, -I.wert)) return { ok: false, hinweis: 'Vorzeichen: obere Grenze minus untere Grenze.' };
        const Fa = F.wert(r[i]), Fb = F.wert(r[i + 1]);
        const fehler = [
          [Fb, 'Du hast nur die obere Grenze eingesetzt. Es gilt \\(F(b) - F(a)\\): Die untere Grenze muss abgezogen werden.'],
          [-Fa, 'Du hast nur die untere Grenze eingesetzt. Es gilt \\(F(b) - F(a)\\).'],
          [Fb + Fa, 'Die Werte an den Grenzen werden subtrahiert, nicht addiert: \\(F(b) - F(a)\\).'],
          [d.wert(r[i + 1]) - d.wert(r[i]), `Die Grenzen gehören in die Stammfunktion \\(${dName === 'd' ? 'D' : 'F'}\\), nicht in \\(${dName}\\) selbst.`],
          ...(zwischen ? [[integral(f, r[i], r[i + 1]).wert, 'Integriert wird die Differenzfunktion \\(d = f - g\\), nicht \\(f\\) allein.']] : []),
        ];
        for (const [v, h] of fehler) if (Math.abs(v - I.wert) > 0.011 && !(zwischen && Math.abs(v + I.wert) <= 0.011) && nahe(w.I, v)) return { ok: false, hinweis: h };
        return { ok: false, hinweis: `\\(F(${r[i + 1]}) - F(${r[i] < 0 ? `(${r[i]})` : r[i]})\\)` };
      },
      tipps: [`\\(\\left[F(x)\\right]_{${r[i]}}^{${r[i + 1]}} = F(${r[i + 1]}) - F(${r[i]})\\)`, `Berechne \\(F(${r[i + 1]})\\) und \\(F(${r[i]})\\) einzeln${r[i] < 0 || r[i + 1] < 0 ? ' (negative Zahlen in Klammern einsetzen)' : ''} und ziehe dann ab: obere Grenze minus untere Grenze.`],
      loesung: `\\(${wertTex(I)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\int_{${r[i]}}^{${r[i + 1]}} = ${wertTex(I)}\\)`,
    })])),
    A: () => ({
      id: 'A', titel: 'Flächeninhalt',
      frage: 'Wie groß ist die Fläche?',
      eingabe: { art: 'felder', felder: [{ name: 'A', label: 'A =' }] },
      pruefe: (w) => {
        if (nahe(w.A, flaeche.wert)) return { ok: true };
        if (nahe(w.A, -flaeche.wert)) return { ok: false, hinweis: 'Flächen sind nie negativ – nimm den Betrag.' };
        if (teilI.length > 1 && nahe(w.A, Math.abs(gesamtI.wert))) return { ok: false, hinweis: 'Teile unter der x-Achse zählen beim Integral negativ. Addiere die Beträge der Teilintegrale.' };
        if (teilI.length > 1 && teilI.some((I) => nahe(w.A, I.abs().wert))) return { ok: false, hinweis: 'Das ist nur eine Teilfläche. Die gesuchte Fläche besteht aus allen Teilstücken zwischen den Nullstellen.' };
        if (zwischen && nahe(w.A, Math.abs(integral(f, r[0], r[r.length - 1]).wert))) return { ok: false, hinweis: 'Für die Fläche zwischen zwei Graphen integrierst du die Differenz \\(f - g\\), nicht \\(f\\) allein.' };
        return { ok: false, hinweis: teilI.length > 1 ? '\\(A = |I_1| + |I_2|\\)' : '\\(A = |I|\\)' };
      },
      tipps: [teilI.length > 1 ? 'Beträge der Teilintegrale addieren.' : 'Betrag des Integrals.', teilI.length > 1 ? 'Ein Teilintegral unter der x-Achse ist negativ. Nimm von jedem Teilintegral den Betrag und addiere erst dann.' : 'Ist das Integral negativ, liegt die Fläche unter der x-Achse. Lass das Minuszeichen weg: Flächeninhalte sind positiv.'],
      loesung: `\\(A = ${wertTex(flaeche)}\\)`, loesungWert: true, zusammenfassung: () => `\\(A = ${wertTex(flaeche)}\\)`,
    }),
  };

  const reihe = ['ns', ...(zwischen ? ['d'] : []), 'F', ...teilI.map((_, i) => `I${i}`), 'A'];
  const ys = []; for (let x = r[0]; x <= r[r.length - 1]; x += 0.1) ys.push(f.wert(x));
  const mitteY = (Math.min(0, ...ys) + Math.max(0, ...ys)) / 2;

  return {
    text: zwischen ? 'Berechne die Fläche, die die Graphen von \\(f\\) und \\(g\\) einschließen.' : 'Berechne die Fläche, die der Graph mit der x-Achse einschließt.',
    tex: zwischen ? `f(x) = ${f.tex()},\\quad g(x) = ${A.g.tex()}` : `f(x) = ${f.tex()}`,
    werte: { L, d, F, teilI, flaeche, f, g: A.g },
    grafik: {
      funktionen: [{ f: (x) => f.wert(x), farbe: FARBEN[0] }, ...(zwischen ? [{ f: (x) => A.g.wert(x), farbe: FARBEN[1] }] : [])],
      flaechen: [], // die Fläche (und damit die Grenzen) erst nach dem Schritt „ns“ zeigen
      mitte: { x: (r[0] + r[r.length - 1]) / 2, y: mitteY }, einheiten: { x: 12, y: 12 },
    },
    nachSchritt: (sid) => (sid === 'ns' ? { flaechen: [{ f: (x) => f.wert(x), g: zwischen ? (x) => A.g.wert(x) : undefined, a: r[0], b: r[r.length - 1], farbe: FARBEN[0] }], kreuze: zwischen ? [] : L.map((z) => ({ x: z.wert, y: 0 })), punkte: zwischen ? L.map((z) => ({ x: z.wert, y: f.wert(z.wert), farbe: FARBEN[5] })) : [] } : null),
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

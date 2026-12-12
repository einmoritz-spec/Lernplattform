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

export function neueAufgabe(stufe) {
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
      pruefe: (w) => pruefeMenge(w, L),
      tipps: zwischen ? ['\\(f(x) - g(x) = 0\\) mit der pq-Formel lösen.'] : [stufe === 'leicht' ? 'Quadratische Gleichung: pq-Formel.' : 'Nullstelle raten, dann Polynomdivision.'],
      loesung: mengeTex(L), loesungWert: true, zusammenfassung: () => mengeTex(L),
    }),
    d: () => ({
      id: 'd', titel: 'Differenzfunktion',
      frage: 'Bilde die Differenzfunktion.',
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd(x) = f(x) - g(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.d, d.toString()) || termGleich(w.d, d.mal(-1).toString())) return { ok: true };
        if (termGleich(w.d, f.add(A.g).toString())) return { ok: false, hinweis: 'Minus – die ganze Gerade abziehen.' };
        return { ok: false, hinweis: 'Klammern setzen: \\(f(x) - (mx + n)\\).' };
      },
      tipps: [`\\(${f.tex()} - (${A.g.tex()})\\)`],
      loesung: `\\(d(x) = ${d.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(d(x) = ${d.tex()}\\)`,
    }),
    F: () => ({
      id: 'F', titel: 'Stammfunktion',
      frage: `Bilde eine Stammfunktion von \\(${dName}\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'F', label: `${dName === 'd' ? 'D' : 'F'}(x) =`, breit: true }] },
      pruefe: (w) => {
        if (stammGleich(w.F, F.toString()) || (zwischen && stammGleich(w.F, F.mal(-1).toString()))) return { ok: true };
        if (termGleich(w.F, d.ableitung().toString())) return { ok: false, hinweis: 'Das ist die Ableitung.' };
        return { ok: false, hinweis: '\\(x^n \\to \\frac{1}{n+1}x^{n+1}\\)' };
      },
      tipps: ['Exponent um 1 erhöhen, durch den neuen Exponenten teilen.'],
      loesung: `\\(${dName === 'd' ? 'D' : 'F'}(x) = ${F.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(${dName === 'd' ? 'D' : 'F'}(x) = ${F.tex()}\\)`,
    }),
    ...Object.fromEntries(teilI.map((I, i) => [`I${i}`, () => ({
      id: `I${i}`, titel: teilI.length > 1 ? `Teilintegral ${i + 1}` : 'Integral',
      frage: `Berechne \\(\\displaystyle\\int_{${r[i]}}^{${r[i + 1]}} ${dName}(x)\\,dx\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'I', label: 'I =' }] },
      pruefe: (w) => {
        if (nahe(w.I, I.wert) || (zwischen && nahe(w.I, -I.wert))) return { ok: true };
        if (nahe(w.I, -I.wert)) return { ok: false, hinweis: 'Vorzeichen: obere Grenze minus untere Grenze.' };
        return { ok: false, hinweis: `\\(F(${r[i + 1]}) - F(${r[i] < 0 ? `(${r[i]})` : r[i]})\\)` };
      },
      tipps: [`\\(\\left[F(x)\\right]_{${r[i]}}^{${r[i + 1]}} = F(${r[i + 1]}) - F(${r[i]})\\)`],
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
        return { ok: false, hinweis: teilI.length > 1 ? '\\(A = |I_1| + |I_2|\\)' : '\\(A = |I|\\)' };
      },
      tipps: [teilI.length > 1 ? 'Beträge der Teilintegrale addieren.' : 'Betrag des Integrals.'],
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
      flaechen: [{ f: (x) => f.wert(x), g: zwischen ? (x) => A.g.wert(x) : undefined, a: r[0], b: r[r.length - 1], farbe: FARBEN[0] }],
      mitte: { x: (r[0] + r[r.length - 1]) / 2, y: mitteY }, einheiten: { x: 12, y: 12 },
    },
    nachSchritt: (sid) => (sid === 'ns' ? { kreuze: zwischen ? [] : L.map((z) => ({ x: z.wert, y: 0 })), punkte: zwischen ? L.map((z) => ({ x: z.wert, y: f.wert(z.wert), farbe: FARBEN[5] })) : [] } : null),
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

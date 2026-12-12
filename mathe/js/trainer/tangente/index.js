// Trainer: Tangente und Normale an einen Graphen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, T, zahlGleich, zahlWert, termGleich, alsFn } from '../gemeinsam.js';

export const titel = 'Tangente und Normale';
export const stufen = ['leicht', 'mittel', 'schwer'];

const gerade = (m, n) => new Polynom([n, m]);
const geradeTex = (m, n) => `${gerade(m, n).tex()}`;

function erzeuge(stufe) {
  for (;;) {
    let p;
    if (stufe === 'leicht') p = new Polynom([zufall(-4, 4), zufall(-4, 4), wahl([-2, -1, 1, 2])]);
    else if (stufe === 'mittel') p = new Polynom([zufall(-3, 3), zufall(-4, 4), zufall(-2, 2), wahl([-1, 1])]);
    else p = new Polynom([zufall(-3, 3), zufall(-3, 3), new Bruch(zufall(-3, 3), 2), new Bruch(wahl([-1, 1]), 2)]);
    const x0 = zufall(-2, 2);
    const m = p.ableitung().wertExakt(x0), y0 = p.wertExakt(x0);
    if (m.null || Math.abs(y0.wert) > 9 || Math.abs(m.wert) > 12) continue;
    if (stufe !== 'leicht' && m.abs().eq(1) && Math.random() < 0.7) continue;
    return { p, x0: new Bruch(x0), m, y0 };
  }
}

export function neueAufgabe(stufe) {
  const { p, x0, m, y0 } = erzeuge(stufe);
  const n = y0.sub(m.mul(x0));
  const mN = new Bruch(-1).div(m), nN = y0.sub(mN.mul(x0));
  const fTex = p.tex(), d = p.ableitung();
  const xT = n.neg().div(m); // Nullstelle der Tangente
  const P = `P\\left(${T(x0)} \\mid ${T(y0)}\\right)`;
  const fertig = [];
  const gezeigt = new Set();

  const S = {
    y0: () => ({
      id: 'y0', titel: 'Berührpunkt',
      frage: `Berechne den Punkt auf dem Graphen an der Stelle \\(x_0 = ${T(x0)}\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'y', label: `f(${T(x0)}) =` }] },
      pruefe: (w) => (zahlGleich(w.y, y0.wert) ? { ok: true } : { ok: false, hinweis: `Setze \\(x = ${T(x0)}\\) in \\(f(x)\\) ein. Achte auf Klammern bei negativen Zahlen.` }),
      tipps: [`\\(f(${T(x0)})\\) ausrechnen.`],
      loesung: `\\(f(${T(x0)}) = ${T(y0)} \\Rightarrow ${P}\\)`, loesungWert: true, zusammenfassung: () => `\\(${P}\\)`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitung',
      frage: 'Bilde die Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: "f'(x) =", breit: true }] },
      pruefe: (w) => (termGleich(w.a, d.toString()) ? { ok: true } : { ok: false, hinweis: 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Zahlen ohne \\(x\\) fallen weg.' }),
      tipps: ['Summand für Summand ableiten.'],
      loesung: `\\(f'(x) = ${d.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f'(x) = ${d.tex()}\\)`,
    }),
    m: () => ({
      id: 'm', titel: 'Steigung',
      frage: `Wie groß ist die Steigung der Tangente in \\(${P}\\)?`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.m, m.wert)) return { ok: true };
        if (zahlGleich(w.m, y0.wert)) return { ok: false, hinweis: 'Das ist der Funktionswert. Die Steigung liefert \\(f\'\\).' };
        return { ok: false, hinweis: `\\(m = f'(${T(x0)})\\)` };
      },
      tipps: [`Die Steigung der Tangente ist \\(f'(x_0)\\).`, `\\(m = f'(${T(x0)})\\)`],
      loesung: `\\(m = f'(${T(x0)}) = ${T(m)}\\)`, loesungWert: true, zusammenfassung: () => `\\(m = ${T(m)}\\)`,
    }),
    n: () => ({
      id: 'n', titel: 'y-Achsenabschnitt',
      frage: `Setze \\(${P}\\) und \\(m\\) in \\(y = m \\cdot x + n\\) ein.`,
      eingabe: { art: 'felder', felder: [{ name: 'n', label: 'n =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.n, n.wert)) return { ok: true };
        const v = zahlWert(w.n);
        if (Math.abs(v - y0.add(m.mul(x0)).wert) < 1e-9) return { ok: false, hinweis: 'Vorzeichen: \\(n = y_0 - m \\cdot x_0\\).' };
        if (Math.abs(v - y0.wert) < 1e-9) return { ok: false, hinweis: `Nur wenn \\(x_0 = 0\\) ist, gilt \\(n = y_0\\).` };
        return { ok: false, hinweis: `\\(${T(y0)} = ${T(m)} \\cdot ${x0.wert < 0 ? `(${T(x0)})` : T(x0)} + n\\) nach \\(n\\) auflösen.` };
      },
      tipps: [`\\(${T(y0)} = ${T(m)} \\cdot ${x0.wert < 0 ? `(${T(x0)})` : T(x0)} + n\\)`],
      loesung: `\\(n = ${T(n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n = ${T(n)}\\)`,
    }),
    t: () => ({
      id: 't', titel: 'Tangentengleichung',
      frage: 'Gib die Gleichung der Tangente an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.t, gerade(m, n).toString())) return { ok: true };
        const g = alsFn(w.t);
        if (Math.abs(g(x0.wert) - y0.wert) > 1e-6) return { ok: false, hinweis: 'Die Tangente muss durch den Berührpunkt gehen.' };
        return { ok: false, hinweis: 'Die Steigung passt noch nicht.' };
      },
      tipps: ['\\(t(x) = m \\cdot x + n\\)'],
      loesung: `\\(t(x) = ${geradeTex(m, n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(t(x) = ${geradeTex(m, n)}\\)`,
    }),
    normale: () => ({
      id: 'normale', titel: 'Normale',
      frage: `Die Normale steht in \\(P\\) senkrecht auf der Tangente. Gib ihre Gleichung an.`,
      eingabe: { art: 'felder', felder: [{ name: 'g', label: 'n(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.g, gerade(mN, nN).toString())) return { ok: true };
        const g = alsFn(w.g), s = g(1) - g(0);
        if (Math.abs(g(x0.wert) - y0.wert) > 1e-6) return { ok: false, hinweis: 'Auch die Normale geht durch \\(P\\).' };
        if (Math.abs(s - m.wert) < 1e-6) return { ok: false, hinweis: 'Das ist die Tangente. Senkrecht heißt: \\(m_n = -\\frac{1}{m}\\).' };
        if (Math.abs(s + m.wert) < 1e-6 || Math.abs(s - 1 / m.wert) < 1e-6) return { ok: false, hinweis: 'Fast: \\(m_n = -\\frac{1}{m}\\) – Kehrwert und Vorzeichen.' };
        return { ok: false, hinweis: '\\(m_n = -\\frac{1}{m}\\), dann \\(n\\) wie bei der Tangente.' };
      },
      tipps: [`\\(m_n = -\\frac{1}{${T(m)}} = ${T(mN)}\\)`, 'Danach \\(P\\) einsetzen und \\(n\\) bestimmen.'],
      loesung: `\\(n(x) = ${geradeTex(mN, nN)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n(x) = ${geradeTex(mN, nN)}\\)`,
    }),
    xs: () => ({
      id: 'xs', titel: 'Schnitt mit der x-Achse',
      frage: 'Wo schneidet die Tangente die x-Achse?',
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =' }] },
      pruefe: (w) => (zahlGleich(w.x, xT.wert, 1e-3) ? { ok: true } : { ok: false, hinweis: 'Setze \\(t(x) = 0\\) und löse nach \\(x\\).' }),
      tipps: [`\\(${geradeTex(m, n).replace('y = ', '')} = 0\\)`],
      loesung: `\\(x = ${T(xT)}\\)`, loesungWert: true, zusammenfassung: () => `\\(N\\left(${T(xT)} \\mid 0\\right)\\)`,
    }),
  };

  const reihe = stufe === 'leicht' ? ['y0', 'abl', 'm', 'n', 't'] : stufe === 'mittel' ? ['y0', 'abl', 'm', 'n', 't', 'normale'] : ['y0', 'abl', 'm', 'n', 't', 'normale', 'xs'];

  const bild = () => ({
    funktionen: [
      { f: (x) => p.wert(x), farbe: FARBEN[0] },
      ...(gezeigt.has('t') ? [{ f: (x) => m.wert * x + n.wert, farbe: FARBEN[1], breite: 2.2 }] : []),
      ...(gezeigt.has('normale') ? [{ f: (x) => mN.wert * x + nN.wert, farbe: FARBEN[2], breite: 2.2, gestrichelt: true }] : []),
    ],
    punkte: gezeigt.has('y0') ? [{ x: x0.wert, y: y0.wert, farbe: FARBEN[5], label: 'P' }] : [],
    kreuze: gezeigt.has('xs') ? [{ x: xT.wert, y: 0 }] : [],
  });

  return {
    text: `Bestimme die Tangente an den Graphen von \\(f\\) an der Stelle \\(x_0 = ${T(x0)}\\).`,
    tex: `f(x) = ${fTex}`,
    werte: { p, x0, y0, m, n, mN, nN, xT, d },
    grafik: { ...bild(), mitte: { x: x0.wert, y: y0.wert }, einheiten: { x: 12, y: 10 } },
    nachSchritt: (sid) => { gezeigt.add(sid); return bild(); },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

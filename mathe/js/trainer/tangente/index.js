// Trainer: Tangente und Normale an einen Graphen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, T, zahlGleich, zahlWert, termGleich, alsFn } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

const alsSicher = (e) => { const f = alsFn(e); return (x) => { try { return f(x); } catch { return NaN; } }; };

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

export const arten = [
  { id: 'tangente', titel: 'Tangente aufstellen' },
  { id: 'normale', titel: 'Tangente und Normale' },
  { id: 'schnitt', titel: 'Tangente und Schnitt mit der x-Achse' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['tangente', 'normale', 'schnitt']);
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
      pruefe: (w) => {
        if (zahlGleich(w.y, y0.wert)) return { ok: true };
        if (!m.null && zahlGleich(w.y, m.wert)) return { ok: false, hinweis: 'Das ist die Steigung \\(f\'(x_0)\\). Hier suchst du den Funktionswert \\(f(x_0)\\) – setze in \\(f\\) ein, nicht in \\(f\'\\).' };
        if (x0.wert !== 0 && Math.abs(zahlWert(w.y) - p.wert(-x0.wert)) < 1e-9) return { ok: false, hinweis: `Du hast \\(x = ${T(x0.neg())}\\) eingesetzt. Gegeben ist \\(x_0 = ${T(x0)}\\).` };
        return { ok: false, hinweis: `Setze \\(x = ${T(x0)}\\) in \\(f(x)\\) ein. Achte auf Klammern bei negativen Zahlen: \\((-2)^2 = 4\\), aber \\(-2^2 = -4\\).` };
      },
      tipps: ['Der Berührpunkt liegt auf dem Graphen: \\(y_0 = f(x_0)\\).', `Ersetze in \\(f(x) = ${fTex}\\) jedes \\(x\\) durch ${x0.wert < 0 ? `\\((${T(x0)})\\)` : `\\(${T(x0)}\\)`} und rechne Punkt vor Strich.`],
      loesung: `\\(f(${T(x0)}) = ${T(y0)} \\Rightarrow ${P}\\)`, loesungWert: true, zusammenfassung: () => `\\(${P}\\)`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitung',
      frage: 'Bilde die Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: "f'(x) =", breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.a, d.toString())) return { ok: true };
        if (termGleich(w.a, p.toString())) return { ok: false, hinweis: 'Das ist noch \\(f(x)\\) selbst. Leite jeden Summanden ab.' };
        if (termGleich(w.a, d.ableitung().toString())) return { ok: false, hinweis: 'Das ist schon \\(f\'\'\\). Für die Tangentensteigung brauchst du nur die erste Ableitung.' };
        if (Number.isFinite(zahlWert(w.a)) && /^[-+\d.,\s/()]+$/.test(String(w.a))) return { ok: false, hinweis: 'Das ist eine Zahl. Hier suchst du erst die Funktion \\(f\'(x)\\); den Wert bei \\(x_0\\) setzt du danach ein.' };
        return { ok: false, hinweis: 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Zahlen ohne \\(x\\) fallen weg. Vergiss nicht, den Faktor vor \\(x\\) mit dem Exponenten zu multiplizieren.' };
      },
      tipps: ['Summand für Summand ableiten: \\((x^n)\' = n \\cdot x^{n-1}\\), ein Summand ohne \\(x\\) wird 0.', `Zum Beispiel wird das höchste Glied \\(${p.leit.eq(1) ? '' : p.leit.eq(-1) ? '-' : T(p.leit)}x^{${p.grad}}\\) zu \\(${T(d.leit)}x^{${p.grad - 1}}\\).`],
      loesung: `\\(f'(x) = ${d.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f'(x) = ${d.tex()}\\)`,
    }),
    m: () => ({
      id: 'm', titel: 'Steigung',
      frage: `Wie groß ist die Steigung der Tangente in \\(${P}\\)?`,
      eingabe: { art: 'felder', felder: [{ name: 'm', label: 'm =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.m, m.wert)) return { ok: true };
        if (zahlGleich(w.m, y0.wert)) return { ok: false, hinweis: 'Das ist der Funktionswert. Die Steigung liefert \\(f\'\\).' };
        if (x0.wert !== 0 && Math.abs(zahlWert(w.m) - d.wert(-x0.wert)) < 1e-9) return { ok: false, hinweis: `Du hast \\(x = ${T(x0.neg())}\\) in \\(f'\\) eingesetzt. Gegeben ist \\(x_0 = ${T(x0)}\\).` };
        if (x0.wert !== 0 && zahlGleich(w.m, y0.wert / x0.wert)) return { ok: false, hinweis: 'Das ist \\(\\frac{y_0}{x_0}\\), die Steigung der Geraden durch den Ursprung. Die Tangentensteigung ist \\(f\'(x_0)\\).' };
        if (zahlGleich(w.m, mN.wert)) return { ok: false, hinweis: 'Das ist die Steigung der Normalen (\\(-\\frac{1}{m}\\)). Die Tangente hat die Steigung \\(f\'(x_0)\\).' };
        merke({ art: 'zahl', a: zahlWert(w.m), b: m.wert });
        return { ok: false, hinweis: `Setze \\(x_0 = ${T(x0)}\\) in die Ableitung \\(f'(x)\\) ein, nicht in \\(f\\).` };
      },
      tipps: [`Die Steigung der Tangente ist \\(f'(x_0)\\).`, `Setze \\(x = ${x0.wert < 0 ? `(${T(x0)})` : T(x0)}\\) in \\(f'(x) = ${d.tex()}\\) ein.`],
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
        if (Math.abs(v - (y0.wert - m.wert)) < 1e-9) return { ok: false, hinweis: 'Du hast \\(m\\) abgezogen, aber \\(m \\cdot x_0\\) ist gemeint: \\(n = y_0 - m \\cdot x_0\\).' };
        if (Math.abs(v - m.wert) < 1e-9) return { ok: false, hinweis: '\\(m\\) ist die Steigung, \\(n\\) der Achsenabschnitt – das ist etwas anderes.' };
        merke({ art: 'zahl', a: v, b: n.wert });
        return { ok: false, hinweis: `\\(${T(y0)} = ${T(m)} \\cdot ${x0.wert < 0 ? `(${T(x0)})` : T(x0)} + n\\) nach \\(n\\) auflösen.` };
      },
      tipps: ['Die Tangente geht durch den Berührpunkt: Setze seine Koordinaten für \\(x\\) und \\(y\\) in \\(y = m \\cdot x + n\\) ein und löse nach \\(n\\) auf.', `\\(${T(y0)} = ${T(m)} \\cdot ${x0.wert < 0 ? `(${T(x0)})` : T(x0)} + n\\)`],
      loesung: `\\(n = ${T(n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n = ${T(n)}\\)`,
    }),
    t: () => ({
      id: 't', titel: 'Tangentengleichung',
      frage: 'Gib die Gleichung der Tangente an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.t, gerade(m, n).toString())) return { ok: true };
        const g = alsSicher(w.t), s = g(1) - g(0);
        if (!Number.isFinite(s)) return { ok: false, hinweis: 'Gib die Gleichung als Term mit \\(x\\) an, z. B. \\(m \\cdot x + n\\) mit deinen Zahlen für \\(m\\) und \\(n\\).' };
        if (Math.abs(g(2) - g(1) - s) > 1e-6) return { ok: false, hinweis: 'Eine Tangente ist eine Gerade: \\(t(x) = m \\cdot x + n\\) ohne höhere Potenzen von \\(x\\).' };
        const durchP = Math.abs(g(x0.wert) - y0.wert) < 1e-6, stOk = Math.abs(s - m.wert) < 1e-6;
        if (stOk && !durchP) return { ok: false, hinweis: 'Die Steigung stimmt, aber die Gerade geht nicht durch den Berührpunkt: Prüfe \\(n\\).' };
        if (durchP && Math.abs(s - mN.wert) < 1e-6) return { ok: false, hinweis: 'Das ist die Normale (senkrecht zur Tangente). Die Tangente hat die Steigung \\(f\'(x_0)\\).' };
        if (durchP) return { ok: false, hinweis: 'Die Gerade geht durch den Berührpunkt, aber die Steigung ist nicht \\(m = f\'(x_0)\\).' };
        return { ok: false, hinweis: 'Die Tangente muss durch den Berührpunkt gehen und die Steigung \\(m = f\'(x_0)\\) haben.' };
      },
      tipps: ['\\(t(x) = m \\cdot x + n\\)', 'Setze das \\(m\\) aus dem Steigungsschritt und das \\(n\\) aus dem letzten Schritt ein. Beachte das Vorzeichen von \\(n\\): \\(+\\,(-3)\\) schreibt man \\(-3\\).'],
      loesung: `\\(t(x) = ${geradeTex(m, n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(t(x) = ${geradeTex(m, n)}\\)`,
    }),
    normale: () => ({
      id: 'normale', titel: 'Normale',
      frage: `Die Normale steht in \\(P\\) senkrecht auf der Tangente. Gib ihre Gleichung an.`,
      eingabe: { art: 'felder', felder: [{ name: 'g', label: 'n(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.g, gerade(mN, nN).toString())) return { ok: true };
        const g = alsSicher(w.g), s = g(1) - g(0);
        if (Math.abs(g(x0.wert) - y0.wert) > 1e-6) return { ok: false, hinweis: 'Auch die Normale geht durch \\(P\\).' };
        if (Math.abs(s - m.wert) < 1e-6) return { ok: false, hinweis: 'Das ist die Tangente. Senkrecht heißt: \\(m_n = -\\frac{1}{m}\\).' };
        if (Math.abs(s + m.wert) < 1e-6 || Math.abs(s - 1 / m.wert) < 1e-6) return { ok: false, hinweis: 'Fast: \\(m_n = -\\frac{1}{m}\\) – Kehrwert und Vorzeichen.' };
        return { ok: false, hinweis: '\\(m_n = -\\frac{1}{m}\\), dann \\(n\\) wie bei der Tangente.' };
      },
      tipps: ['Die Normale steht senkrecht auf der Tangente: \\(m_t \\cdot m_n = -1\\). Sie geht ebenfalls durch \\(P\\).', `\\(m_n = -\\frac{1}{${m.wert < 0 ? `(${T(m)})` : T(m)}}\\)`, 'Danach \\(P\\) einsetzen und \\(n\\) bestimmen.'],
      loesung: `\\(n(x) = ${geradeTex(mN, nN)}\\)`, loesungWert: true, zusammenfassung: () => `\\(n(x) = ${geradeTex(mN, nN)}\\)`,
    }),
    xs: () => ({
      id: 'xs', titel: 'Schnitt mit der x-Achse',
      frage: 'Wo schneidet die Tangente die x-Achse?',
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.x, xT.wert, 1e-3)) return { ok: true };
        if (zahlGleich(w.x, n.wert)) return { ok: false, hinweis: 'Das ist der \\(y\\)-Achsenabschnitt \\(n\\) (Schnitt mit der \\(y\\)-Achse). Für die \\(x\\)-Achse setzt du \\(y = 0\\).' };
        if (zahlGleich(w.x, x0.wert)) return { ok: false, hinweis: 'Das ist die Berührstelle \\(x_0\\). Gesucht ist die Stelle, an der die Tangente die \\(x\\)-Achse schneidet: \\(t(x) = 0\\).' };
        if (Math.abs(zahlWert(w.x) - (-n.wert * m.wert)) < 1e-3) return { ok: false, hinweis: 'Du hast mit \\(m\\) multipliziert statt geteilt: \\(m \\cdot x + n = 0\\) ergibt \\(x = -\\frac{n}{m}\\).' };
        merke({ art: 'zahl', a: zahlWert(w.x), b: xT.wert });
        return { ok: false, hinweis: 'Setze \\(t(x) = 0\\) und löse nach \\(x\\).' };
      },
      tipps: ['Auf der \\(x\\)-Achse ist \\(y = 0\\): Setze \\(t(x) = 0\\) und löse nach \\(x\\).', `\\(${geradeTex(m, n).replace('y = ', '')} = 0\\)`],
      loesung: `\\(x = ${T(xT)}\\)`, loesungWert: true, zusammenfassung: () => `\\(N\\left(${T(xT)} \\mid 0\\right)\\)`,
    }),
  };

  const reihe = art === 'tangente' ? ['y0', 'abl', 'm', 'n', 't'] : art === 'normale' ? ['y0', 'abl', 'm', 'n', 't', 'normale'] : art === 'schnitt' ? ['y0', 'abl', 'm', 'n', 't', 'xs']
    : stufe === 'leicht' ? ['y0', 'abl', 'm', 'n', 't'] : stufe === 'mittel' ? ['y0', 'abl', 'm', 'n', 't', 'normale'] : ['y0', 'abl', 'm', 'n', 't', 'normale', 'xs'];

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

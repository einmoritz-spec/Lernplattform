// Trainer: Extremwertaufgaben (Optimierung mit Zielfunktion)

import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, termGleich, dezTex } from '../gemeinsam.js';

export const titel = 'Extremwertaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const zahl = (v) => dezTex(v, 2);

function vorlage(stufe) {
  if (stufe === 'leicht') {
    if (Math.random() < 0.5) {
      const L = zufall(4, 20) * 10;
      return {
        text: `Mit ${L} m Zaun soll an einer langen Mauer ein rechteckiges Gehege abgegrenzt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?`,
        neben: { frage: 'Die beiden Seiten senkrecht zur Mauer sind \\(x\\) lang. Wie lang ist die Seite \\(y\\) parallel zur Mauer?', label: 'y =', term: `${L}-2x`, tipp: `\\(2x + y = ${L}\\)` },
        ziel: new Polynom([0, L, -2]), name: 'A', einheit: 'm²', xEinheit: 'm', zielText: 'Fläche \\(A = x \\cdot y\\)',
        grenzen: [0, L / 2],
      };
    }
    const c = zufall(3, 9), m = wahl([1, 2, 3]);
    return {
      text: `Unter der Geraden \\(g(x) = ${m === 1 ? '-' : `-${m}`}x + ${c}\\) liegt im 1. Quadranten ein Rechteck mit einer Ecke im Ursprung und der gegenüberliegenden Ecke auf \\(g\\). Wie groß ist sein Flächeninhalt höchstens?`,
      neben: { frage: 'Die Ecke auf der Geraden hat die x-Koordinate \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: `${c}-${m}x`, tipp: 'Die Höhe ist \\(g(x)\\).' },
      ziel: new Polynom([0, c, -m]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Fläche \\(A = x \\cdot h\\)',
      grenzen: [0, c / m], gerade: (x) => c - m * x,
    };
  }
  if (stufe === 'mittel') {
    const k = wahl([3, 4, 5, 6, 7, 8, 9, 10, 12]);
    return {
      text: `Unter dem Graphen von \\(f(x) = -x^2 + ${k}\\) liegt ein Rechteck, das symmetrisch zur y-Achse ist und mit einer Seite auf der x-Achse steht. Wie groß ist seine Fläche höchstens?`,
      neben: { frage: 'Die rechte obere Ecke liegt bei \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: `${k}-x^2`, tipp: 'Die Höhe ist \\(f(x)\\).' },
      ziel: new Polynom([0, 2 * k, 0, -2]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Breite \\(2x\\), Fläche \\(A = 2x \\cdot h\\)',
      grenzen: [0, Math.sqrt(k)], parabel: k,
    };
  }
  const [a, b] = wahl([[16, 10], [8, 5], [24, 15], [12, 12], [18, 18], [32, 20], [20, 14], [30, 20], [21, 16], [40, 25], [10, 10], [15, 8]]);
  return {
    text: `Aus einem rechteckigen Karton (${a} cm × ${b} cm) wird eine oben offene Schachtel gefaltet. Dazu schneidet man an den Ecken Quadrate mit der Seitenlänge \\(x\\) aus. Wie groß wird das Volumen höchstens?`,
    neben: { frage: 'Wie lang und breit ist der Boden der Schachtel?', felder: [['l =', `${a}-2x`], ['b =', `${b}-2x`]], tipp: 'Von jeder Seite gehen zwei Quadrate ab.' },
    ziel: new Polynom([0, a * b, -2 * (a + b), 4]), name: 'V', einheit: 'cm³', xEinheit: 'cm', zielText: 'Volumen \\(V = l \\cdot b \\cdot x\\)',
    grenzen: [0, Math.min(a, b) / 2],
  };
}

export function neueAufgabe(stufe) {
  const V = vorlage(stufe), { ziel, name } = V;
  const abl = ziel.ableitung(), abl2 = abl.ableitung();
  // Extremstelle im Definitionsbereich
  const kand = [];
  const [u, o] = V.grenzen;
  for (let i = 0; i < 4000; i++) {
    const x = u + ((o - u) * (i + 0.5)) / 4000, y = u + ((o - u) * (i + 1.5)) / 4000;
    if (Math.sign(abl.wert(x)) !== Math.sign(abl.wert(y))) {
      let lo = x, hi = y;
      for (let j = 0; j < 80; j++) { const m = (lo + hi) / 2; if (Math.sign(abl.wert(m)) === Math.sign(abl.wert(lo))) lo = m; else hi = m; }
      kand.push((lo + hi) / 2);
    }
  }
  const xE = kand.find((x) => abl2.wert(x) < 0);
  const wert = ziel.wert(xE);
  const fertig = [];

  const S = {
    neben: () => ({
      id: 'neben', titel: 'Nebenbedingung',
      frage: V.neben.frage,
      eingabe: { art: 'felder', felder: (V.neben.felder || [[V.neben.label, V.neben.term]]).map(([label], i) => ({ name: `n${i}`, label, breit: true })) },
      pruefe: (w) => {
        const soll = V.neben.felder || [[V.neben.label, V.neben.term]];
        const falsch = soll.filter(([, t], i) => !termGleich(w[`n${i}`] || '', t));
        return falsch.length ? { ok: false, hinweis: 'Drücke die Größe mit \\(x\\) aus.' } : { ok: true };
      },
      tipps: [V.neben.tipp],
      loesung: `\\(${(V.neben.felder || [[V.neben.label, V.neben.term]]).map(([l, t]) => `${l.replace('=', '')} = ${t.replace(/(\d)x/g, '$1x')}`).join(',\\quad ')}\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(${(V.neben.felder || [[V.neben.label, V.neben.term]]).map(([l, t]) => `${l.replace('=', '')} = ${t}`).join(',\\quad ')}\\)`,
    }),
    ziel: () => ({
      id: 'ziel', titel: 'Zielfunktion',
      frage: `${V.zielText}. Stelle die Zielfunktion auf.`,
      eingabe: { art: 'felder', felder: [{ name: 'z', label: `${name}(x) =`, breit: true }] },
      pruefe: (w) => (termGleich(w.z, ziel.toString()) ? { ok: true } : { ok: false, hinweis: 'Setze die Nebenbedingung in die Formel ein und multipliziere aus.' }),
      tipps: ['Nebenbedingung einsetzen – dann hängt alles nur noch von \\(x\\) ab.'],
      loesung: `\\(${name}(x) = ${ziel.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(${name}(x) = ${ziel.tex()}\\)`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: 'Bilde die erste und zweite Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: `${name}'(x) =`, breit: true }, { name: 'a2', label: `${name}''(x) =`, breit: true }] },
      pruefe: (w) => {
        if (!termGleich(w.a1, abl.toString())) return { ok: false, hinweis: `\\(${name}'\\) stimmt noch nicht.` };
        if (!termGleich(w.a2, abl2.toString())) return { ok: false, hinweis: `\\(${name}''\\) stimmt noch nicht.` };
        return { ok: true };
      },
      tipps: ['Potenzregel für jeden Summanden.'],
      loesung: `\\(${name}'(x) = ${abl.tex()},\\quad ${name}''(x) = ${abl2.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}'(x) = ${abl.tex()},\\quad ${name}''(x) = ${abl2.tex()}\\)`,
    }),
    x: () => ({
      id: 'x', titel: 'Extremstelle',
      frage: `Löse \\(${name}'(x) = 0\\). Welche Lösung ist sinnvoll?`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =' }] },
      pruefe: (w) => {
        const v = zahlWert(w.x);
        if (Math.abs(v - xE) <= 0.011) return { ok: true };
        if (kand.some((k) => Math.abs(v - k) <= 0.011)) return { ok: false, hinweis: `Dort ist \\(${name}''(x) > 0\\) – ein Minimum.` };
        if (Math.abs(abl.wert(v)) < 1e-6 || Math.abs(abl.wert(-v)) < 1e-6) return { ok: false, hinweis: 'Diese Lösung liegt nicht im sinnvollen Bereich (Längen sind positiv, die Figur muss möglich sein).' };
        return { ok: false, hinweis: `Setze \\(${abl.tex()} = 0\\).` };
      },
      tipps: [abl.grad === 1 ? 'Lineare Gleichung nach \\(x\\) auflösen.' : 'Quadratische Gleichung – pq-Formel oder nach \\(x^2\\) auflösen.', `Probe mit \\(${name}''\\): negativ heißt Maximum.`],
      loesung: `\\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)}\\ \\text{${V.xEinheit}}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)},\\ ${name}''(${zahl(xE)}) ${abl2.wert(xE) < 0 ? '<' : '>'} 0\\)`,
    }),
    wert: () => ({
      id: 'wert', titel: 'Antwort',
      frage: `Wie groß ist ${name === 'V' ? 'das Volumen' : 'die Fläche'} höchstens (in ${V.einheit})?`,
      eingabe: { art: 'felder', felder: [{ name: 'w', label: `${name}_{\\max} \\approx` }] },
      pruefe: (w) => {
        const v = zahlWert(w.w);
        if (Math.abs(v - wert) <= Math.max(0.011, wert * 1e-4)) return { ok: true };
        if (Math.abs(v - xE) < 0.02) return { ok: false, hinweis: `Das ist \\(x\\). Setze es in \\(${name}(x)\\) ein.` };
        return { ok: false, hinweis: `Berechne \\(${name}(${zahl(xE)})\\).` };
      },
      tipps: [`\\(${name}(${zahl(xE)})\\) ausrechnen.`],
      loesung: `\\(${name}_{\\max} \\approx ${zahl(wert)}\\ \\text{${V.einheit}}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}_{\\max} \\approx ${zahl(wert)}\\ \\text{${V.einheit}}\\)`,
    }),
  };

  const reihe = ['neben', 'ziel', 'abl', 'x', 'wert'];
  const gezeigt = new Set();
  // Grafik: Zielfunktion im sinnvollen Bereich, bei geometrischen Aufgaben die Figur
  // Grafik nur bei Aufgaben im Koordinatensystem: Kurve und Rechteck (erst Beispiel, dann Optimum)
  const geo = V.parabel || V.gerade;
  const h = (x) => (V.parabel ? V.parabel - x * x : V.gerade(x));
  const bild = () => {
    const x = gezeigt.has('x') ? xE : o * 0.3;
    return {
      funktionen: [{ f: h, farbe: FARBEN[0] }],
      flaechen: [{ f: () => h(x), a: V.parabel ? -x : 0, b: x, farbe: gezeigt.has('x') ? FARBEN[1] : FARBEN[5] }],
      punkte: [{ x, y: h(x), farbe: gezeigt.has('x') ? FARBEN[1] : FARBEN[5] }],
    };
  };
  const hoehe = geo ? h(0) : 0;

  return {
    text: V.text, tex: null,
    werte: { V, ziel, abl, abl2, xE, wert },
    grafik: geo ? { ...bild(), mitte: { x: V.parabel ? 0 : o / 2, y: hoehe / 2 }, einheiten: { x: (V.parabel ? 2 * o : o) * 1.5, y: hoehe * 1.35 } } : null,
    nachSchritt: (sid) => { gezeigt.add(sid); return geo ? bild() : null; },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

// Trainer: Extremwertaufgaben (Optimierung mit Zielfunktion)

import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, termGleich, dezTex, alsFn } from '../gemeinsam.js';

export const titel = 'Extremwertaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const zahl = (v) => dezTex(v, 2);
const ABL_REGEL = 'Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), Faktoren bleiben stehen, eine Zahl ohne \\(x\\) fällt weg. Die zweite Ableitung ist die Ableitung der ersten.';
const glied = (b, e) => `${e > 0 && b.eq(1) ? '' : e > 0 && b.eq(-1) ? '-' : b.tex()}${e === 0 ? '' : e === 1 ? 'x' : `x^{${e}}`}`;
const alsSicher = (e) => { const f = alsFn(e); return (x) => { try { return f(x); } catch { return NaN; } }; };
const gleichFn = (e, term) => { const f = alsSicher(e), g = alsSicher(term); return [1, 2, 3.5].every((x) => Number.isFinite(f(x)) && Math.abs(f(x) - g(x)) < 1e-9); };

function vorlage(stufe) {
  if (stufe === 'leicht') {
    if (wahl([0, 1]) === 0) {
      const ort = wahl([['ein rechteckiges Gehege', 'Mit', 'Zaun', 'langen Mauer', 4, 25], ['eine rechteckige Weide', 'Mit', 'Weidezaun', 'langen Mauer', 10, 20], ['ein rechteckiges Beet', 'Mit', 'Rasenkante', 'Hauswand', 2, 9], ['eine rechteckige Pferdekoppel', 'Mit', 'Weidezaun', 'langen Hecke', 8, 30], ['einen rechteckigen Hundeplatz', 'Mit', 'Zaun', 'langen Hecke', 4, 20], ['einen rechteckigen Auslauf für Hühner', 'Mit', 'Maschendraht', 'Scheunenwand', 3, 10]]);
      const L = zufall(ort[4], ort[5]) * 10;
      return {
        text: `${ort[1]} ${L} m ${ort[2]} soll an einer ${ort[3]} ${ort[0]} abgegrenzt werden. Die ${ort[3].replace('langen ', '')} bildet eine Seite. Wie groß wird die Fläche höchstens?`,
        neben: { frage: `Die beiden Seiten senkrecht zur ${ort[3].replace('langen ', '')} sind \\(x\\) lang. Wie lang ist die Seite \\(y\\) parallel dazu?`, label: 'y =', term: `${L}-2x`, tipp: `\\(2x + y = ${L}\\)` },
        ziel: new Polynom([0, L, -2]), name: 'A', einheit: 'm²', xEinheit: 'm', zielText: 'Fläche \\(A = x \\cdot y\\)',
        grenzen: [0, L / 2],
        nebenFalsch: [[
          [`${L}-x`, 'Es gibt zwei Seiten der Länge \\(x\\): Vom Zaun gehen \\(2x\\) ab, nicht nur \\(x\\).'],
          [`(${L}-x)/2`, 'Die Mauer ersetzt nur eine Seite: Der Zaun besteht aus \\(2x + y\\), nicht aus dem ganzen Umfang.'],
          [`${L}/2-x`, 'Die Mauer ersetzt nur eine Seite: Der Zaun besteht aus \\(2x + y\\), nicht aus dem ganzen Umfang \\(2x + 2y\\).'],
        ]],
        zielFalsch: [
          [`x*(${L}-x)`, `Für \\(y\\) gilt \\(y = ${L} - 2x\\) – zwei Seiten der Länge \\(x\\).`],
          [`${L}-2x`, 'Das ist nur die Seite \\(y\\). Die Fläche ist \\(x \\cdot y\\).'],
          [`2*x*(${L}-2x)`, 'Die Fläche eines Rechtecks ist \\(x \\cdot y\\) – ohne Faktor 2.'],
        ],
        ansatz: `A(x) = x \\cdot (${L} - 2x)`,
      };
    }
    const c = zufall(3, 15), m = wahl([1, 2, 3, 4]), mt = m === 1 ? '' : m;
    return {
      text: `Unter der Geraden \\(g(x) = -${mt}x + ${c}\\) liegt im 1. Quadranten ein Rechteck mit einer Ecke im Ursprung und der gegenüberliegenden Ecke auf \\(g\\). Wie groß ist sein Flächeninhalt höchstens?`,
      neben: { frage: 'Die Ecke auf der Geraden hat die x-Koordinate \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: `${c}-${m}x`, tipp: 'Die Höhe ist \\(g(x)\\).' },
      ziel: new Polynom([0, c, -m]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Fläche \\(A = x \\cdot h\\)',
      grenzen: [0, c / m], gerade: (x) => c - m * x,
      nebenFalsch: [[
        [`${c}-x`, 'Die Höhe ist \\(g(x)\\): Der Faktor vor \\(x\\) in \\(g\\) gehört dazu.'],
        [`${c}+${m}x`, 'Vorzeichen: \\(g\\) fällt, die Höhe nimmt mit wachsendem \\(x\\) ab.'],
        [`${m}x-${c}`, `Vorzeichen: Die Höhe ist \\(g(x) = -${mt}x + ${c}\\).`],
      ]],
      zielFalsch: [
        [`${c}-${m}x`, 'Das ist nur die Höhe \\(h\\). Die Fläche ist Breite mal Höhe: \\(x \\cdot h\\).'],
        [`x*(${c}-x)`, 'Die Höhe ist \\(g(x)\\) – der Faktor vor \\(x\\) in \\(g\\) gehört dazu.'],
        [`x*(${c}+${m}x)`, `Vorzeichen: \\(g\\) fällt, die Höhe ist \\(${c} - ${mt}x\\).`],
      ],
      ansatz: `A(x) = x \\cdot (${c} - ${mt}x)`,
    };
  }
  if (stufe === 'mittel') {
    const k = zufall(3, 16), a = wahl([1, 1, 2, 3]), at = a === 1 ? '' : a, sym = wahl([true, false]);
    const fx = `-${at}x^2 + ${k}`, hx = `${k}-${at}x^2`;
    const nebenFalsch = [
      [`${k}-${a}x`, `In \\(f(x) = ${fx}\\) wird \\(x\\) quadriert.`],
      [`x^2-${k}`, `Vorzeichen: Die Höhe ist \\(f(x) = ${fx}\\), nicht \\(${at}x^2 - ${k}\\).`],
      [`${k}+${at}x^2`.replace('+x^2', '+1x^2'), 'Vorzeichen: Vor \\(x^2\\) in \\(f\\) steht ein Minus.'],
      ...(a !== 1 ? [[`${k}-x^2`, `Der Faktor \\(${a}\\) vor \\(x^2\\) in \\(f\\) gehört dazu.`]] : []),
    ];
    if (sym) {
      return {
        text: `Unter dem Graphen von \\(f(x) = ${fx}\\) liegt ein Rechteck, das symmetrisch zur y-Achse ist und mit einer Seite auf der x-Achse steht. Wie groß ist seine Fläche höchstens?`,
        neben: { frage: 'Die rechte obere Ecke liegt bei \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: hx, tipp: 'Die Höhe ist \\(f(x)\\).' },
        ziel: new Polynom([0, 2 * k, 0, -2 * a]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Breite \\(2x\\), Fläche \\(A = 2x \\cdot h\\)',
        grenzen: [0, Math.sqrt(k / a)], parabel: { a, k, sym: true },
        nebenFalsch: [nebenFalsch],
        zielFalsch: [
          [`x*(${hx})`, 'Das Rechteck ist symmetrisch zur \\(y\\)-Achse: Die Breite ist \\(2x\\), nicht \\(x\\).'],
          [`2*(${hx})`, 'Die Breite ist \\(2x\\) und nicht die Zahl 2: Fläche \\(= 2x \\cdot h\\).'],
          [`2*x*(${k}-${a}x)`, `Die Höhe ist \\(f(x) = ${hx}\\) – \\(x\\) wird quadriert.`],
          [hx, 'Das ist nur die Höhe. Fläche \\(= 2x \\cdot h\\).'],
        ],
        ansatz: `A(x) = 2x \\cdot (${k} - ${at}x^2)`,
      };
    }
    return {
      text: `Unter dem Graphen von \\(f(x) = ${fx}\\) liegt im 1. Quadranten ein Rechteck mit einer Ecke im Ursprung und der gegenüberliegenden Ecke auf dem Graphen. Wie groß ist seine Fläche höchstens?`,
      neben: { frage: 'Die Ecke auf dem Graphen hat die x-Koordinate \\(x\\). Wie hoch ist das Rechteck?', label: 'h =', term: hx, tipp: 'Die Höhe ist \\(f(x)\\).' },
      ziel: new Polynom([0, k, 0, -a]), name: 'A', einheit: 'FE', xEinheit: 'LE', zielText: 'Breite \\(x\\), Fläche \\(A = x \\cdot h\\)',
      grenzen: [0, Math.sqrt(k / a)], parabel: { a, k, sym: false },
      nebenFalsch: [nebenFalsch],
      zielFalsch: [
        [`2*x*(${hx})`, 'Das Rechteck reicht nur von der \\(y\\)-Achse bis zu \\(x\\): Die Breite ist \\(x\\), nicht \\(2x\\).'],
        [`x*(${k}-${a}x)`, `Die Höhe ist \\(f(x) = ${hx}\\) – \\(x\\) wird quadriert.`],
        [hx, 'Das ist nur die Höhe. Fläche \\(= x \\cdot h\\).'],
        [`${k}*x`, 'Die Höhe ist nicht konstant, sondern \\(f(x)\\).'],
      ],
      ansatz: `A(x) = x \\cdot (${k} - ${at}x^2)`,
    };
  }
  const a = zufall(10, 25) * 2, b = zufall(6, a / 2) * 2;
  const [stoff, form, verb] = wahl([['Karton', 'Schachtel', 'gefaltet'], ['Stück Pappe', 'Schachtel', 'gefaltet'], ['Blech', 'Wanne', 'gebogen'], ['Blechstück', 'Kiste', 'gebogen']]);
  return {
    text: `Aus einem rechteckigen ${stoff} (${a} cm × ${b} cm) wird eine oben offene ${form} ${verb}. Dazu schneidet man an den Ecken Quadrate mit der Seitenlänge \\(x\\) aus. Wie groß wird das Volumen höchstens?`,
    neben: { frage: `Wie lang und breit ist der Boden der ${form}?`, felder: [['l =', `${a}-2x`], ['b =', `${b}-2x`]], tipp: 'Von jeder Seite gehen zwei Quadrate ab.' },
    ziel: new Polynom([0, a * b, -2 * (a + b), 4]), name: 'V', einheit: 'cm³', xEinheit: 'cm', zielText: 'Volumen \\(V = l \\cdot b \\cdot x\\)',
    grenzen: [0, Math.min(a, b) / 2],
    nebenFalsch: [a, b].map((A) => [
      [`${A}-x`, 'Von jeder Seite gehen zwei Quadrate ab: Es sind \\(2x\\), nicht nur \\(x\\).'],
      [`${A}+2x`, 'Vorzeichen: Die Quadrate werden herausgeschnitten, der Boden wird kürzer.'],
      [`${A}-4x`, 'Jede Kantenlänge verliert nur zwei Quadrate (an beiden Enden): \\(2x\\), nicht \\(4x\\).'],
    ]),
    zielFalsch: [
      [`(${a}-2x)*(${b}-2x)`, 'Das ist nur die Grundfläche. Das Volumen ist Grundfläche mal Höhe, und die Höhe ist \\(x\\).'],
      [`(${a}-x)*(${b}-x)*x`, `Von jeder Seite gehen zwei Quadrate ab: \\(l = ${a} - 2x\\) und \\(b = ${b} - 2x\\).`],
      [`${a}*${b}*x`, 'Der Boden ist kleiner als der Karton – die Ecken fehlen.'],
    ],
    ansatz: `V(x) = (${a} - 2x)(${b} - 2x) \\cdot x`,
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
    neben: () => {
      const NEBEN_REGEL = 'Die Nebenbedingung verbindet die Größen der Figur. Drücke die gesuchte Größe nur mit \\(x\\) aus.';
      return {
      id: 'neben', titel: 'Nebenbedingung',
      frage: V.neben.frage,
      eingabe: { art: 'felder', felder: (V.neben.felder || [[V.neben.label, V.neben.term]]).map(([label], i) => ({ name: `n${i}`, label, breit: true })) },
      pruefe: (w) => {
        const soll = V.neben.felder || [[V.neben.label, V.neben.term]];
        const falsch = soll.filter(([, t], i) => !termGleich(w[`n${i}`] || '', t));
        if (!falsch.length) return { ok: true };
        for (let i = 0; i < soll.length; i++) {
          if (termGleich(w[`n${i}`] || '', soll[i][1])) continue;
          const t = (V.nebenFalsch?.[i] || []).find(([f]) => gleichFn(w[`n${i}`] || '', f));
          if (t) return { ok: false, hinweis: t[1] };
        }
        return { ok: false, hinweis: NEBEN_REGEL };
      },
      tipps: [NEBEN_REGEL, V.neben.tipp],
      loesung: `\\(${(V.neben.felder || [[V.neben.label, V.neben.term]]).map(([l, t]) => `${l.replace('=', '')} = ${t.replace(/(\d)x/g, '$1x')}`).join(',\\quad ')}\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(${(V.neben.felder || [[V.neben.label, V.neben.term]]).map(([l, t]) => `${l.replace('=', '')} = ${t}`).join(',\\quad ')}\\)`,
      };
    },
    ziel: () => {
      const ZIEL_REGEL = 'Setze die Nebenbedingung in die Formel für die Zielgröße ein, dann hängt alles nur noch von \\(x\\) ab. Danach ausmultiplizieren.';
      return {
      id: 'ziel', titel: 'Zielfunktion',
      frage: `${V.zielText}. Stelle die Zielfunktion auf.`,
      eingabe: { art: 'felder', felder: [{ name: 'z', label: `${name}(x) =`, breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.z, ziel.toString())) return { ok: true };
        const t = (V.zielFalsch || []).find(([f]) => !termGleich(f, ziel.toString()) && gleichFn(w.z, f));
        if (t) return { ok: false, hinweis: t[1] };
        return { ok: false, hinweis: ZIEL_REGEL };
      },
      tipps: [ZIEL_REGEL, `Ansatz: \\(${V.ansatz}\\). Multipliziere aus und ordne nach Potenzen von \\(x\\).`],
      loesung: `\\(${name}(x) = ${ziel.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(${name}(x) = ${ziel.tex()}\\)`,
      };
    },
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: 'Bilde die erste und zweite Ableitung.',
      eingabe: { art: 'felder', felder: [{ name: 'a1', label: `${name}'(x) =`, breit: true }, { name: 'a2', label: `${name}''(x) =`, breit: true }] },
      pruefe: (w) => {
        if (!termGleich(w.a1, abl.toString())) {
          if (termGleich(w.a1, ziel.toString())) return { ok: false, hinweis: `Das ist noch \\(${name}(x)\\) selbst. Leite jeden Summanden ab.` };
          if (termGleich(w.a1, abl2.toString())) return { ok: false, hinweis: `Das ist schon \\(${name}''\\). Für \\(${name}'\\) wird nur einmal abgeleitet.` };
          return { ok: false, hinweis: ABL_REGEL };
        }
        if (!termGleich(w.a2, abl2.toString())) {
          if (termGleich(w.a2, abl.toString())) return { ok: false, hinweis: `Das ist noch \\(${name}'\\). \\(${name}''\\) ist die Ableitung von \\(${name}'\\).` };
          return { ok: false, hinweis: ABL_REGEL };
        }
        return { ok: true };
      },
      tipps: [ABL_REGEL, `Zum Beispiel wird das höchste Glied \\(${glied(ziel.leit, ziel.grad)}\\) zu \\(${glied(abl.leit, abl.grad)}\\).`],
      loesung: `\\(${name}'(x) = ${abl.tex()},\\quad ${name}''(x) = ${abl2.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}'(x) = ${abl.tex()},\\quad ${name}''(x) = ${abl2.tex()}\\)`,
    }),
    x: () => {
      const X_REGEL = `Setze \\(${name}'(x) = 0\\) und löse nach \\(x\\) auf – ${abl.grad === 1 ? 'eine lineare Gleichung' : 'quadratische Gleichung: pq-Formel oder nach \\(x^2\\) auflösen'}.`;
      return {
      id: 'x', titel: 'Extremstelle',
      frage: `Löse \\(${name}'(x) = 0\\). Welche Lösung ist sinnvoll?`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: 'x =' }] },
      pruefe: (w) => {
        const v = zahlWert(w.x);
        if (Math.abs(v - xE) <= 0.011) return { ok: true };
        if (kand.some((k) => Math.abs(v - k) <= 0.011)) return { ok: false, hinweis: `Dort ist \\(${name}''(x) > 0\\) – ein Minimum.` };
        if (Math.abs(abl.wert(v)) < 1e-6) return { ok: false, hinweis: `Diese Lösung liegt nicht im sinnvollen Bereich: Länge und Breite der Figur müssen positiv sein (\\(0 < x < ${zahl(o)}\\)).` };
        if (Math.abs(abl.wert(-v)) < 1e-6) return { ok: false, hinweis: 'Das Vorzeichen stimmt nicht – und negative Längen gibt es nicht. Nur die positive Lösung ist sinnvoll.' };
        if (Math.abs(v - wert) <= Math.max(0.011, wert * 1e-4)) return { ok: false, hinweis: `Das ist schon der größte Wert von \\(${name}\\). Hier suchst du die Stelle \\(x\\), an der er angenommen wird.` };
        if (Math.abs(v - o) < 0.011) return { ok: false, hinweis: 'Das ist der Rand des Bereichs (dort ist die Fläche bzw. das Volumen 0), nicht das Maximum.' };
        return { ok: false, hinweis: X_REGEL };
      },
      tipps: [X_REGEL, `\\(${name}'(x) = ${abl.tex()} = 0\\)`, `Probe mit \\(${name}''\\): negativ heißt Maximum. Außerdem muss \\(x\\) zwischen \\(0\\) und \\(${zahl(o)}\\) liegen.`],
      loesung: `\\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)}\\ \\text{${V.xEinheit}}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(x ${Number.isInteger(+xE.toFixed(9)) ? '=' : '\\approx'} ${zahl(xE)},\\ ${name}''(${zahl(xE)}) ${abl2.wert(xE) < 0 ? '<' : '>'} 0\\)`,
      };
    },
    wert: () => {
      const WERT_REGEL = `Setze die Extremstelle in die Zielfunktion \\(${name}\\) ein (nicht in \\(${name}'\\) und nicht in die Nebenbedingung).`;
      return {
      id: 'wert', titel: 'Antwort',
      frage: `Wie groß ist ${name === 'V' ? 'das Volumen' : 'die Fläche'} höchstens (in ${V.einheit})?`,
      eingabe: { art: 'felder', felder: [{ name: 'w', label: `${name}_{\\max} \\approx` }] },
      pruefe: (w) => {
        const v = zahlWert(w.w);
        if (Math.abs(v - wert) <= Math.max(0.011, wert * 1e-4)) return { ok: true };
        if (Math.abs(v - xE) < 0.02) return { ok: false, hinweis: `Das ist \\(x\\). Setze es in \\(${name}(x)\\) ein.` };
        const mini = kand.find((k) => Math.abs(abl2.wert(k)) > 0 && abl2.wert(k) > 0);
        if (mini !== undefined && Math.abs(v - ziel.wert(mini)) <= Math.max(0.011, Math.abs(ziel.wert(mini)) * 1e-4)) return { ok: false, hinweis: 'Das ist der Wert beim Minimum. Gesucht ist der Wert an der Stelle mit \\(' + name + '\'\'(x) < 0\\).' };
        if (Math.abs(v - abl.wert(xE)) < 0.011 && Math.abs(wert) > 0.011) return { ok: false, hinweis: `Das ist \\(${name}'(x) = 0\\) an der Extremstelle. Setze \\(x\\) in \\(${name}\\) ein, nicht in die Ableitung.` };
        return { ok: false, hinweis: WERT_REGEL };
      },
      tipps: [WERT_REGEL, `\\(${name}(x) = ${ziel.tex()}\\): Setze \\(x \\approx ${zahl(xE)}\\) ein und rechne Potenzen vor Punkt vor Strich.`],
      loesung: `\\(${name}_{\\max} \\approx ${zahl(wert)}\\ \\text{${V.einheit}}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${name}_{\\max} \\approx ${zahl(wert)}\\ \\text{${V.einheit}}\\)`,
      };
    },
  };

  const reihe = ['neben', 'ziel', 'abl', 'x', 'wert'];
  const gezeigt = new Set();
  // Grafik: Zielfunktion im sinnvollen Bereich, bei geometrischen Aufgaben die Figur
  // Grafik nur bei Aufgaben im Koordinatensystem: Kurve und Rechteck (erst Beispiel, dann Optimum)
  const geo = V.parabel || V.gerade;
  const h = (x) => (V.parabel ? V.parabel.k - V.parabel.a * x * x : V.gerade(x));
  const bild = () => {
    const x = gezeigt.has('x') ? xE : o * 0.3;
    return {
      funktionen: [{ f: h, farbe: FARBEN[0] }],
      flaechen: [{ f: () => h(x), a: V.parabel?.sym ? -x : 0, b: x, farbe: gezeigt.has('x') ? FARBEN[1] : FARBEN[5] }],
      punkte: [{ x, y: h(x), farbe: gezeigt.has('x') ? FARBEN[1] : FARBEN[5] }],
    };
  };
  const hoehe = geo ? h(0) : 0;

  return {
    text: V.text, tex: null,
    werte: { V, ziel, abl, abl2, xE, wert },
    grafik: geo ? { ...bild(), mitte: { x: V.parabel?.sym ? 0 : o / 2, y: hoehe / 2 }, einheiten: { x: (V.parabel?.sym ? 2 * o : o) * 1.5, y: hoehe * 1.35 } } : null,
    nachSchritt: (sid) => { gezeigt.add(sid); return geo ? bild() : null; },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

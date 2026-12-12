// Trainer: Steckbriefaufgaben (Funktion aus Eigenschaften bestimmen)

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen, T, zahlGleich, termGleich } from '../gemeinsam.js';

export const titel = 'Steckbriefaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const VARS = ['a', 'b', 'c', 'd'];
const klammer = (z) => (z < 0 ? `(${z})` : `${z}`);

// Gleichung f^(k)(x0) = w als Koeffizienten in a, b, c, d (Grad g)
function zeile(g, k, x0) {
  // Funktion: a x^g + b x^(g-1) + … ; Variable i gehört zu x^(g-i)
  return VARS.slice(0, g + 1).map((_, i) => {
    const e = g - i;
    if (e < k) return 0;
    let f = 1; for (let j = 0; j < k; j++) f *= e - j;
    return f * x0 ** (e - k);
  });
}
const zeileTex = (z) => {
  const teile = [];
  z.forEach((c, i) => {
    if (!c) return;
    const v = VARS[i], a = Math.abs(c);
    teile.push({ neg: c < 0, s: (a === 1 ? '' : a) + v });
  });
  if (!teile.length) return '0';
  return teile.map((t, i) => (i ? (t.neg ? ' - ' : ' + ') : t.neg ? '-' : '') + t.s).join('');
};
const zeileText = (z) => z.map((c, i) => `${c}*${VARS[i]}`).join('+');

function erzeuge(stufe) {
  if (stufe === 'leicht') {
    // Parabel mit Scheitelpunkt und weiterem Punkt
    for (;;) {
      const a = wahl([-2, -1, 1, 2]), xs = zufall(-3, 3), ys = zufall(-4, 4);
      const p = new Polynom([a * xs * xs + ys, -2 * a * xs, a]);
      const xp = wahl([-3, -2, -1, 0, 1, 2, 3].filter((x) => x !== xs));
      const yp = p.wert(xp);
      if (Math.abs(yp) > 12) continue;
      return {
        g: 2, p,
        text: `Der Graph einer quadratischen Funktion hat den Scheitelpunkt \\(S\\left(${xs} \\mid ${ys}\\right)\\) und geht durch \\(P\\left(${xp} \\mid ${yp}\\right)\\).`,
        bed: [
          { k: 0, x: xs, w: ys, satz: `\\(S\\) liegt auf dem Graphen` },
          { k: 1, x: xs, w: 0, satz: `Im Scheitelpunkt ist die Steigung 0` },
          { k: 0, x: xp, w: yp, satz: `\\(P\\) liegt auf dem Graphen` },
        ],
        punkte: [{ x: xs, y: ys, label: 'S' }, { x: xp, y: yp, label: 'P' }],
      };
    }
  }
  for (;;) {
    // kubisch mit ganzzahliger Wende- und Extremstelle
    const a = wahl([-1, 1]), xw = zufall(-2, 2);
    const b = -3 * a * xw;
    const xe = wahl([-3, -2, -1, 0, 1, 2, 3].filter((x) => x !== xw));
    const c = -(3 * a * xe * xe + 2 * b * xe);
    const d = zufall(-4, 4);
    const p = new Polynom([d, c, b, a]);
    const ye = p.wert(xe), yw = p.wert(xw);
    if (Math.abs(ye) > 14 || Math.abs(yw) > 14) continue;
    const art = p.ableitung().ableitung().wert(xe) < 0 ? 'Hochpunkt' : 'Tiefpunkt';
    if (stufe === 'mittel') {
      return {
        g: 3, p,
        text: `Der Graph einer ganzrationalen Funktion 3. Grades hat den ${art} \\(E\\left(${xe} \\mid ${ye}\\right)\\), eine Wendestelle bei \\(x = ${xw}\\) und schneidet die y-Achse bei \\(y = ${d}\\).`,
        bed: [
          { k: 0, x: 0, w: d, satz: 'Schnitt mit der y-Achse' },
          { k: 0, x: xe, w: ye, satz: '\\(E\\) liegt auf dem Graphen' },
          { k: 1, x: xe, w: 0, satz: 'In \\(E\\) ist die Steigung 0' },
          { k: 2, x: xw, w: 0, satz: 'An der Wendestelle ist \\(f\'\'(x) = 0\\)' },
        ],
        punkte: [{ x: xe, y: ye, label: 'E' }, { x: 0, y: d }],
      };
    }
    // schwer: Wendepunkt mit Tangentensteigung, Punkt, Extremstelle
    const mw = p.ableitung().wert(xw);
    const xp = wahl([-3, -2, -1, 1, 2, 3].filter((x) => x !== xw && x !== xe));
    const yp = p.wert(xp);
    if (Math.abs(yp) > 14 || mw === 0) continue;
    return {
      g: 3, p,
      text: `Eine ganzrationale Funktion 3. Grades hat im Wendepunkt \\(W\\left(${xw} \\mid ${yw}\\right)\\) die Steigung \\(${mw}\\). Außerdem geht ihr Graph durch \\(P\\left(${xp} \\mid ${yp}\\right)\\).`,
      bed: mischen([
        { k: 0, x: xw, w: yw, satz: '\\(W\\) liegt auf dem Graphen' },
        { k: 1, x: xw, w: mw, satz: `Steigung in \\(W\\) ist \\(${mw}\\)` },
        { k: 2, x: xw, w: 0, satz: '\\(W\\) ist Wendepunkt' },
        { k: 0, x: xp, w: yp, satz: '\\(P\\) liegt auf dem Graphen' },
      ]),
      punkte: [{ x: xw, y: yw, label: 'W' }, { x: xp, y: yp, label: 'P' }],
    };
  }
}

const ANSAETZE = {
  2: 'f(x) = ax^2 + bx + c',
  3: 'f(x) = ax^3 + bx^2 + cx + d',
  4: 'f(x) = ax^4 + bx^3 + cx^2 + dx + e',
};
const ABL = {
  2: ["f'(x) = 2ax + b"],
  3: ["f'(x) = 3ax^2 + 2bx + c", "f''(x) = 6ax + 2b"],
};

export function neueAufgabe(stufe) {
  const A = erzeuge(stufe), { g, p } = A;
  const vars = VARS.slice(0, g + 1);
  const koef = vars.map((_, i) => p.koef(g - i));
  const fertig = [];
  const fName = (k) => (k === 0 ? 'f' : k === 1 ? "f'" : "f''");
  const gezeigt = new Set();

  const S = {
    grad: () => ({
      id: 'grad', titel: 'Ansatz',
      frage: 'Welcher Ansatz passt?',
      eingabe: { art: 'auswahl', optionen: Object.entries(ANSAETZE).map(([id, t]) => ({ id, text: `\\(${t}\\)` })) },
      pruefe: (w) => (+w === g ? { ok: true, wert: w } : { ok: false, hinweis: g === 2 ? 'Quadratische Funktion heißt Grad 2.' : 'Im Text steht der Grad: 3.' }),
      tipps: ['Der Grad steht im Aufgabentext.'],
      loesung: `\\(${ANSAETZE[g]}\\)`, loesungWert: String(g), zusammenfassung: () => `\\(${ANSAETZE[g]}\\)`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: `Bilde die Ableitung${g === 3 ? 'en' : ''} des Ansatzes.`,
      eingabe: { art: 'felder', felder: (g === 2 ? [["f'(x) =", 'a1']] : [["f'(x) =", 'a1'], ["f''(x) =", 'a2']]).map(([label, name]) => ({ name, label, breit: true })) },
      pruefe: (w) => {
        const v = ['x', ...vars];
        const s1 = g === 2 ? '2*a*x+b' : '3*a*x^2+2*b*x+c';
        if (!termGleich(w.a1, s1, v)) return { ok: false, hinweis: "\\(f'\\) stimmt noch nicht. \\(a, b, c\\) sind feste Zahlen." };
        if (g === 3 && !termGleich(w.a2, '6*a*x+2*b', v)) return { ok: false, hinweis: "\\(f''\\) stimmt noch nicht – leite \\(f'\\) noch einmal ab." };
        return { ok: true };
      },
      tipps: ['Die Buchstaben \\(a, b, c\\) behandelst du wie Zahlen.'],
      loesung: `\\(${ABL[g].join(',\\quad ')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${ABL[g].join(',\\quad ')}\\)`,
    }),
    ...Object.fromEntries(A.bed.map((b, i) => [`b${i}`, () => {
      const z = zeile(g, b.k, b.x);
      return {
        id: `b${i}`, titel: `Bedingung ${i + 1}`,
        frage: `${b.satz}: \\(${fName(b.k)}(${b.x}) = ${b.w}\\). Setze in den Ansatz ein.`,
        eingabe: { art: 'felder', felder: [{ name: 'l', nach: `= ${b.w}`, breit: true, platzhalter: 'Term mit a, b, c …' }] },
        pruefe: (w) => {
          if (termGleich(w.l, zeileText(z), vars)) return { ok: true };
          const andere = [0, 1, 2].filter((k) => k !== b.k).find((k) => termGleich(w.l, zeileText(zeile(g, k, b.x)), vars));
          if (andere !== undefined) return { ok: false, hinweis: `Hier gehört \\(${fName(b.k)}\\) hin, nicht \\(${fName(andere)}\\).` };
          return { ok: false, hinweis: `Setze \\(x = ${b.x}\\) in \\(${fName(b.k)}(x)\\) ein.` };
        },
        tipps: [`\\(${fName(b.k)}(${b.x})\\): überall \\(x = ${klammer(b.x)}\\) einsetzen.`],
        loesung: `\\(${zeileTex(z)} = ${b.w}\\)`, loesungWert: true, zusammenfassung: () => `\\(${zeileTex(z)} = ${b.w}\\)`,
      };
    }])),
    lgs: () => ({
      id: 'lgs', titel: 'Gleichungssystem lösen',
      frage: 'Löse das Gleichungssystem.',
      eingabe: { art: 'felder', felder: vars.map((v) => ({ name: v, label: `${v} =` })) },
      pruefe: (w) => {
        const falsch = vars.filter((v, i) => !zahlGleich(w[v], koef[i].wert));
        if (!falsch.length) return { ok: true };
        return { ok: false, hinweis: `\\(${falsch.join(', ')}\\) ${falsch.length === 1 ? 'stimmt' : 'stimmen'} noch nicht. Tipp: Mit der einfachsten Gleichung anfangen und einsetzen.` };
      },
      tipps: [
        A.bed.some((b) => b.k === 0 && b.x === 0) ? `Aus \\(f(0)\\) kennst du \\(${vars[g]}\\) sofort.` : 'Löse eine Gleichung nach einer Variablen auf und setze sie in die anderen ein.',
        g === 3 ? "Die Bedingung mit \\(f''\\) enthält nur \\(a\\) und \\(b\\)." : "Die Bedingung mit \\(f'\\) enthält nur \\(a\\) und \\(b\\).",
      ],
      loesung: `\\(${vars.map((v, i) => `${v} = ${T(koef[i])}`).join(',\\ ')}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${vars.map((v, i) => `${v} = ${T(koef[i])}`).join(',\\ ')}\\)`,
    }),
    term: () => ({
      id: 'term', titel: 'Funktionsterm',
      frage: 'Gib die gesuchte Funktion an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 'f(x) =', breit: true }] },
      pruefe: (w) => (termGleich(w.t, p.toString()) ? { ok: true } : { ok: false, hinweis: 'Setze \\(a, b, c\\) … in den Ansatz ein.' }),
      tipps: ['Koeffizienten in den Ansatz einsetzen.'],
      loesung: `\\(f(x) = ${p.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f(x) = ${p.tex()}\\)`,
    }),
  };

  const reihe = ['grad', 'abl', ...A.bed.map((_, i) => `b${i}`), 'lgs', 'term'];
  const bild = () => ({
    funktionen: gezeigt.has('term') ? [{ f: (x) => p.wert(x), farbe: FARBEN[0] }] : [],
    punkte: A.punkte.map((q) => ({ ...q, farbe: FARBEN[5] })),
  });
  const xs = A.punkte.map((q) => q.x), ys = A.punkte.map((q) => q.y);

  return {
    text: A.text, tex: null, werte: { g, p, koef, bed: A.bed, vars },
    grafik: { ...bild(), mitte: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 }, einheiten: { x: 12, y: 12 } },
    nachSchritt: (sid) => { gezeigt.add(sid); return bild(); },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

export { zeile, zeileText };

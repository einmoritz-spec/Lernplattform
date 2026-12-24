// Trainer: Steckbriefaufgaben (Funktion aus Eigenschaften bestimmen)

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen, T, zahlGleich, zahlWert, termGleich } from '../gemeinsam.js';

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

const gerade = (m, n) => new Polynom([n, m]).tex();
const artName = (p, x) => (p.ableitung().ableitung().wert(x) < 0 ? 'Hochpunkt' : 'Tiefpunkt');

function dreiPunkte(stufe) {
  for (;;) {
    const a = wahl(stufe === 'leicht' ? [-1, 1] : [-2, -1, -0.5, 0.5, 1, 2]), b = zufall(-4, 4), c = zufall(-5, 5);
    const p = new Polynom([c, b, a]);
    // leicht: ein Punkt liegt auf der y-Achse (c sofort ablesbar)
    const xs = (stufe === 'leicht' ? [0, ...mischen([-2, -1, 1, 2]).slice(0, 2)] : mischen([-3, -2, -1, 0, 1, 2, 3]).slice(0, stufe === 'schwer' ? 2 : 3)).sort((u, v) => u - v);
    const ys = xs.map((x) => p.wert(x));
    if (ys.some((y) => Math.abs(y) > 12 || !Number.isInteger(y))) continue;
    const N = ['A', 'B', 'C'];
    const punkt = (i) => `\\(${N[i]}\\left(${xs[i]} \\mid ${ys[i]}\\right)\\)`;
    const bed = xs.map((x, i) => ({ k: 0, x, w: ys[i], satz: `\\(${N[i]}\\) liegt auf dem Graphen` }));
    const punkte = xs.map((x, i) => ({ x, y: ys[i], label: N[i] }));
    if (stufe === 'schwer') {
      const i = wahl([0, 1]), m = p.ableitung().wert(xs[i]);
      if (!Number.isInteger(m) || Math.abs(m) > 12) continue;
      bed.push({ k: 1, x: xs[i], w: m, satz: `Im Punkt \\(${N[i]}\\) ist die Steigung \\(${m}\\)` });
      return { g: 2, p, text: `Der Graph einer quadratischen Funktion geht durch ${punkt(0)} und ${punkt(1)}. Im Punkt \\(${N[i]}\\) hat er die Steigung \\(${m}\\).`, bed, punkte };
    }
    return { g: 2, p, text: `Der Graph einer quadratischen Funktion geht durch die Punkte ${punkt(0)}, ${punkt(1)} und ${punkt(2)}.`, bed, punkte };
  }
}

function scheitel(stufe) {
  for (;;) {
    const a = wahl([-2, -1, 1, 2]), xs = zufall(-3, 3), ys = zufall(-4, 4);
    const p = new Polynom([a * xs * xs + ys, -2 * a * xs, a]);
    const xp = stufe === 'leicht' ? 0 : wahl([-3, -2, -1, 0, 1, 2, 3].filter((x) => x !== xs));
    if (xp === xs) continue;
    const yp = p.wert(xp);
    if (Math.abs(yp) > 12) continue;
    if (stufe === 'schwer') {
      const m = p.ableitung().wert(xp);
      if (Math.abs(m) > 12) continue;
      return {
        g: 2, p,
        text: `Eine Parabel hat ihren Scheitelpunkt an der Stelle \\(x = ${xs}\\). Sie geht durch \\(P\\left(${xp} \\mid ${yp}\\right)\\) und hat dort die Steigung \\(${m}\\).`,
        bed: mischen([
          { k: 1, x: xs, w: 0, satz: 'Im Scheitelpunkt ist die Steigung 0' },
          { k: 0, x: xp, w: yp, satz: '\\(P\\) liegt auf dem Graphen' },
          { k: 1, x: xp, w: m, satz: `Steigung in \\(P\\) ist \\(${m}\\)` },
        ]),
        punkte: [{ x: xp, y: yp, label: 'P' }],
      };
    }
    return {
      g: 2, p,
      text: stufe === 'leicht'
        ? `Der Graph einer quadratischen Funktion hat den Scheitelpunkt \\(S\\left(${xs} \\mid ${ys}\\right)\\) und schneidet die y-Achse bei \\(y = ${yp}\\).`
        : `Der Graph einer quadratischen Funktion hat den Scheitelpunkt \\(S\\left(${xs} \\mid ${ys}\\right)\\) und geht durch \\(P\\left(${xp} \\mid ${yp}\\right)\\).`,
      bed: [
        { k: 0, x: xs, w: ys, satz: '\\(S\\) liegt auf dem Graphen' },
        { k: 1, x: xs, w: 0, satz: 'Im Scheitelpunkt ist die Steigung 0' },
        { k: 0, x: xp, w: yp, satz: stufe === 'leicht' ? 'Schnitt mit der y-Achse' : '\\(P\\) liegt auf dem Graphen' },
      ],
      punkte: [{ x: xs, y: ys, label: 'S' }, { x: xp, y: yp, label: stufe === 'leicht' ? '' : 'P' }],
    };
  }
}

function extrem(stufe) {
  for (;;) {
    if (stufe === 'leicht') {
      const a = wahl([-1, -0.5, 0.5, 1]), xw = wahl([-2, -1, 1, 2]);
      const p = new Polynom([0, 0, -3 * a * xw, a]);
      const yw = p.wert(xw);
      if (!Number.isInteger(yw) || Math.abs(yw) > 16) continue;
      return {
        g: 3, p,
        text: `Der Graph einer ganzrationalen Funktion 3. Grades hat im Ursprung einen ${artName(p, 0)} und den Wendepunkt \\(W\\left(${xw} \\mid ${yw}\\right)\\).`,
        bed: [
          { k: 0, x: 0, w: 0, satz: 'Der Ursprung liegt auf dem Graphen' },
          { k: 1, x: 0, w: 0, satz: 'Im Ursprung ist die Steigung 0' },
          { k: 2, x: xw, w: 0, satz: '\\(W\\) ist Wendepunkt' },
          { k: 0, x: xw, w: yw, satz: '\\(W\\) liegt auf dem Graphen' },
        ],
        punkte: [{ x: 0, y: 0, label: 'O' }, { x: xw, y: yw, label: 'W' }],
      };
    }
    const a = wahl([-1, 1]), xw = zufall(-2, 2);
    const b = -3 * a * xw;
    const xe = wahl([-3, -2, -1, 0, 1, 2, 3].filter((x) => x !== xw && !(stufe === 'mittel' && x === 0)));
    // bei 2·xe = 3·xw wäre f(xe) = f(0): dann legen y-Achsenabschnitt und E die Funktion nicht fest
    if (stufe === 'mittel' && 2 * xe === 3 * xw) continue;
    const c = -(3 * a * xe * xe + 2 * b * xe);
    const d = zufall(-4, 4);
    const p = new Polynom([d, c, b, a]);
    const ye = p.wert(xe), yw = p.wert(xw);
    if (Math.abs(ye) > 14 || Math.abs(yw) > 14) continue;
    const E = [
      { k: 0, x: xe, w: ye, satz: '\\(E\\) liegt auf dem Graphen' },
      { k: 1, x: xe, w: 0, satz: 'In \\(E\\) ist die Steigung 0' },
    ];
    if (stufe === 'mittel') {
      return {
        g: 3, p,
        text: `Der Graph einer ganzrationalen Funktion 3. Grades hat den ${artName(p, xe)} \\(E\\left(${xe} \\mid ${ye}\\right)\\), eine Wendestelle bei \\(x = ${xw}\\) und schneidet die y-Achse bei \\(y = ${d}\\).`,
        bed: [{ k: 0, x: 0, w: d, satz: 'Schnitt mit der y-Achse' }, ...E, { k: 2, x: xw, w: 0, satz: 'An der Wendestelle ist \\(f\'\'(x) = 0\\)' }],
        punkte: [{ x: xe, y: ye, label: 'E' }, { x: 0, y: d }],
      };
    }
    return {
      g: 3, p,
      text: `Der Graph einer ganzrationalen Funktion 3. Grades hat den ${artName(p, xe)} \\(E\\left(${xe} \\mid ${ye}\\right)\\) und den Wendepunkt \\(W\\left(${xw} \\mid ${yw}\\right)\\).`,
      bed: mischen([...E, { k: 0, x: xw, w: yw, satz: '\\(W\\) liegt auf dem Graphen' }, { k: 2, x: xw, w: 0, satz: '\\(W\\) ist Wendepunkt' }]),
      punkte: [{ x: xe, y: ye, label: 'E' }, { x: xw, y: yw, label: 'W' }],
    };
  }
}

function wende(stufe) {
  for (;;) {
    const a = wahl(stufe === 'leicht' ? [-2, -1, 1, 2] : [-1, 1]), xw = stufe === 'leicht' ? 0 : zufall(-2, 2);
    const mw = wahl([-4, -3, -2, -1, 1, 2, 3, 4]), yw = zufall(-4, 4);
    // f(x) = a(x − xw)³ + mw(x − xw) + yw
    const p = new Polynom([yw - a * xw ** 3 - mw * xw, 3 * a * xw * xw + mw, -3 * a * xw, a]);
    const xp = wahl([-3, -2, -1, 1, 2, 3].filter((x) => x !== xw));
    const yp = p.wert(xp);
    if (Math.abs(yp) > 14) continue;
    const P = { k: 0, x: xp, w: yp, satz: '\\(P\\) liegt auf dem Graphen' };
    const flach = { k: 2, x: xw, w: 0, satz: '\\(W\\) ist Wendepunkt' };
    if (stufe === 'schwer') {
      const n = yw - mw * xw;
      if (xw === 0 || Math.abs(n) > 12) continue;
      return {
        g: 3, p,
        text: `Eine ganzrationale Funktion 3. Grades hat einen Wendepunkt \\(W\\) an der Stelle \\(x = ${xw}\\). Die Wendetangente hat die Gleichung \\(y = ${gerade(mw, n)}\\). Außerdem geht der Graph durch \\(P\\left(${xp} \\mid ${yp}\\right)\\).`,
        bed: mischen([
          { k: 0, x: xw, w: yw, satz: '\\(W\\) liegt auf der Wendetangente, ihr y-Wert dort ist auch \\(f(x)\\)' },
          { k: 1, x: xw, w: mw, satz: 'Die Tangente gibt die Steigung in \\(W\\) an' },
          flach, P,
        ]),
        punkte: [{ x: xp, y: yp, label: 'P' }],
      };
    }
    return {
      g: 3, p,
      text: `Eine ganzrationale Funktion 3. Grades hat im Wendepunkt \\(W\\left(${xw} \\mid ${yw}\\right)\\) die Steigung \\(${mw}\\). Außerdem geht ihr Graph durch \\(P\\left(${xp} \\mid ${yp}\\right)\\).`,
      bed: mischen([
        { k: 0, x: xw, w: yw, satz: '\\(W\\) liegt auf dem Graphen' },
        { k: 1, x: xw, w: mw, satz: `Steigung in \\(W\\) ist \\(${mw}\\)` },
        flach, P,
      ]),
      punkte: [{ x: xw, y: yw, label: 'W' }, { x: xp, y: yp, label: 'P' }],
    };
  }
}

const BAUER = { dreipunkte: dreiPunkte, scheitel, extrem, wende };
function erzeuge(stufe, art) {
  if (art) return BAUER[art](stufe || 'mittel');
  if (stufe === 'leicht') return scheitel(wahl(['leicht', 'mittel']));
  if (stufe === 'schwer') return wahl([() => extrem('schwer'), () => wende('mittel'), () => wende('schwer')])();
  return extrem('mittel');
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

const TERM_REGEL = 'Setze die Zahlen für \\(a, b, c, \\ldots\\) aus dem Gleichungssystem in den Ansatz ein.';
const ABL_REGEL = 'Die Buchstaben \\(a, b, c\\) behandelst du wie Zahlen: Potenzregel \\((x^n)\' = n \\cdot x^{n-1}\\), Faktoren bleiben stehen, eine Zahl ohne \\(x\\) fällt weg.';

export const arten = [
  { id: 'dreipunkte', titel: 'Parabel durch drei Punkte' },
  { id: 'scheitel', titel: 'Parabel mit Scheitelpunkt' },
  { id: 'extrem', titel: '3. Grades: Extrem- und Wendestelle' },
  { id: 'wende', titel: '3. Grades: Wendepunkt mit Steigung' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['dreipunkte', 'scheitel', 'extrem', 'wende']);
  const A = erzeuge(stufe, art), { g, p } = A;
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
      pruefe: (w) => {
        if (+w === g) return { ok: true, wert: w };
        if (+w > g) return { ok: false, hinweis: `Der Text nennt ${g === 2 ? 'eine quadratische Funktion (Grad 2)' : 'Grad 3'}. Ein höherer Grad hätte mehr Unbekannte, als der Text Bedingungen liefert.` };
        return { ok: false, hinweis: g === 2 ? 'Quadratische Funktion heißt Grad 2: \\(ax^2 + bx + c\\).' : 'Im Text steht „3. Grades“: Der Ansatz braucht ein \\(x^3\\) – das niedrigere Polynom hat zu wenige Unbekannte.' };
      },
      tipps: ['Der Grad steht im Aufgabentext.', `Der Text liefert ${A.bed.length} Informationen, also brauchst du ${A.bed.length} Unbekannte. Welcher Ansatz hat so viele Koeffizienten?`],
      loesung: `\\(${ANSAETZE[g]}\\)`, loesungWert: String(g), zusammenfassung: () => `\\(${ANSAETZE[g]}\\)`,
    }),
    abl: () => ({
      id: 'abl', titel: 'Ableitungen',
      frage: `Bilde die Ableitung${g === 3 ? 'en' : ''} des Ansatzes.`,
      eingabe: { art: 'felder', felder: (g === 2 ? [["f'(x) =", 'a1']] : [["f'(x) =", 'a1'], ["f''(x) =", 'a2']]).map(([label, name]) => ({ name, label, breit: true })) },
      pruefe: (w) => {
        const v = ['x', ...vars];
        const s1 = g === 2 ? '2*a*x+b' : '3*a*x^2+2*b*x+c';
        if (!termGleich(w.a1, s1, v)) {
          const fall = g === 2
            ? [['2*x+1', 'Die Buchstaben \\(a, b\\) bleiben als Faktoren stehen: \\((ax^2)\' = 2ax\\).'], ['2*a*x+b+c', 'Eine Zahl ohne \\(x\\) (hier \\(c\\)) wird beim Ableiten zu 0.'], ['2*a*x', 'Aus \\(bx\\) wird \\(b\\), nicht 0.'], ['a*x^2+b*x+c', 'Das ist noch der Ansatz \\(f(x)\\). Leite jeden Summanden ab.']]
            : [['3*x^2+2*x+1', 'Die Buchstaben \\(a, b, c\\) bleiben als Faktoren stehen: \\((ax^3)\' = 3ax^2\\).'], ['3*a*x^2+2*b*x+c+d', 'Eine Zahl ohne \\(x\\) (hier \\(d\\)) wird beim Ableiten zu 0.'], ['3*a*x^2+2*b*x', 'Aus \\(cx\\) wird \\(c\\), nicht 0.'], ['3*a*x^2+2*b*x+c*x', 'Aus \\(cx\\) wird \\(c\\) – das \\(x\\) fällt weg.'], ['a*x^3+b*x^2+c*x+d', 'Das ist noch der Ansatz \\(f(x)\\). Leite jeden Summanden ab.']];
          const t = fall.find(([f]) => termGleich(w.a1, f, v));
          return { ok: false, hinweis: t ? t[1] : ABL_REGEL };
        }
        if (g === 3 && !termGleich(w.a2, '6*a*x+2*b', v)) {
          const fall = [['3*a*x^2+2*b*x+c', "Das ist noch \\(f'\\). \\(f''\\) ist die Ableitung von \\(f'\\)."], ['6*a*x+2*b+c', 'Das \\(c\\) in \\(f\'\\) ist eine Zahl ohne \\(x\\) und fällt beim Ableiten weg.'], ['6*a+2*b', 'Aus \\(3ax^2\\) wird \\(6ax\\) – das \\(x\\) bleibt, der Exponent sinkt nur um 1.'], ['6*a', 'Aus \\(2bx\\) wird \\(2b\\), nicht 0.']];
          const t = fall.find(([f]) => termGleich(w.a2, f, v));
          return { ok: false, hinweis: t ? t[1] : "\\(f''\\) stimmt noch nicht – leite \\(f'\\) noch einmal ab." };
        }
        return { ok: true };
      },
      tipps: [ABL_REGEL, g === 2 ? 'Zum Beispiel wird \\(ax^2\\) zu \\(2ax\\) (\\(a\\) bleibt stehen).' : 'Zum Beispiel wird \\(ax^3\\) zu \\(3ax^2\\) (\\(a\\) bleibt stehen). \\(f\'\'\\) ist die Ableitung von \\(f\'\\).'],
      loesung: `\\(${ABL[g].join(',\\quad ')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${ABL[g].join(',\\quad ')}\\)`,
    }),
    ...Object.fromEntries(A.bed.map((b, i) => [`b${i}`, () => {
      const z = zeile(g, b.k, b.x);
      const BED_REGEL = `Setze \\(x = ${klammer(b.x)}\\) in \\(${fName(b.k)}(x)\\) ein. Die Buchstaben \\(a, b, c, \\ldots\\) bleiben stehen, alles andere rechnest du aus.`;
      return {
        id: `b${i}`, titel: `Bedingung ${i + 1}`,
        frage: `${b.satz}: \\(${fName(b.k)}(${b.x}) = ${b.w}\\). Setze in den Ansatz ein.`,
        eingabe: { art: 'felder', felder: [{ name: 'l', nach: `= ${b.w}`, breit: true, platzhalter: 'Term mit a, b, c …' }] },
        pruefe: (w) => {
          if (termGleich(w.l, zeileText(z), vars)) return { ok: true };
          const andere = [0, 1, 2].filter((k) => k !== b.k).find((k) => termGleich(w.l, zeileText(zeile(g, k, b.x)), vars));
          if (andere !== undefined) return { ok: false, hinweis: `Hier gehört \\(${fName(b.k)}\\) hin, nicht \\(${fName(andere)}\\).` };
          if (b.w !== b.x && b.w !== 0 && termGleich(w.l, zeileText(zeile(g, b.k, b.w)), vars)) return { ok: false, hinweis: `Du hast den Funktionswert \\(${b.w}\\) für \\(x\\) eingesetzt. Für \\(x\\) kommt die Stelle \\(${b.x}\\) hinein, der Wert steht rechts vom \\(=\\).` };
          if (b.x < 0 && termGleich(w.l, zeileText(zeile(g, b.k, -b.x)), vars)) return { ok: false, hinweis: `Bei negativen Zahlen Klammern setzen: \\(${klammer(b.x)}^2\\) ist positiv, \\(${klammer(b.x)}^3\\) negativ.` };
          return { ok: false, hinweis: BED_REGEL };
        },
        tipps: [BED_REGEL, `\\(${b.k === 0 ? ANSAETZE[g] : ABL[g][b.k - 1]}\\): Setze überall \\(x = ${klammer(b.x)}\\) ein und rechne die Potenzen aus.`],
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
        const ist = vars.map((v) => zahlWert(w[v]));
        const vz = falsch.filter((v) => { const i = vars.indexOf(v); return Number.isFinite(ist[i]) && koef[i].wert !== 0 && Math.abs(ist[i] + koef[i].wert) < 1e-6; });
        const nichtErfuellt = ist.every(Number.isFinite) ? A.bed.map((b, j) => ({ j, ok: Math.abs(zeile(g, b.k, b.x).reduce((sum, c, i) => sum + c * ist[i], 0) - b.w) < 1e-6 })).filter((e) => !e.ok).map((e) => e.j + 1) : [];
        const kopf = `\\(${falsch.join(', ')}\\) ${falsch.length === 1 ? 'stimmt' : 'stimmen'} noch nicht.`;
        if (vz.length === falsch.length) return { ok: false, hinweis: `${kopf} Es ist jeweils nur das Vorzeichen falsch – achte beim Umformen auf Plus und Minus.` };
        if (nichtErfuellt.length) return { ok: false, hinweis: `${kopf} Probe: Deine Werte erfüllen ${nichtErfuellt.length === 1 ? 'Bedingung' : 'die Bedingungen'} ${nichtErfuellt.length > 1 ? `${nichtErfuellt.slice(0, -1).join(', ')} und ${nichtErfuellt[nichtErfuellt.length - 1]}` : nichtErfuellt[0]} nicht – setze sie ein.` };
        return { ok: false, hinweis: `${kopf} Fange mit der einfachsten Gleichung an und setze das Ergebnis in die anderen ein.` };
      },
      tipps: [
        A.bed.some((b) => b.k === 0 && b.x === 0) ? `Aus \\(f(0)\\) kennst du \\(${vars[g]}\\) sofort.` : 'Löse eine Gleichung nach einer Variablen auf und setze sie in die anderen ein.',
        !A.bed.some((b) => b.k > 0) ? 'Zieh zwei Gleichungen voneinander ab – dann fällt \\(c\\) weg.' : g === 3 ? "Die Bedingung mit \\(f''\\) enthält nur \\(a\\) und \\(b\\)." : "Die Bedingung mit \\(f'\\) enthält nur \\(a\\) und \\(b\\).",
        'Mach am Ende die Probe: Setze \\(a, b, \\ldots\\) in alle Gleichungen ein.',
      ],
      loesung: `\\(${vars.map((v, i) => `${v} = ${T(koef[i])}`).join(',\\ ')}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${vars.map((v, i) => `${v} = ${T(koef[i])}`).join(',\\ ')}\\)`,
    }),
    term: () => ({
      id: 'term', titel: 'Funktionsterm',
      frage: 'Gib die gesuchte Funktion an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 'f(x) =', breit: true }] },
      pruefe: (w) => {
        if (termGleich(w.t, p.toString())) return { ok: true };
        if (/[a-d]/.test(String(w.t).replace(/\\s/g, ''))) return { ok: false, hinweis: `Setze die Zahlen für \\(${vars.join(', ')}\\) ein – im Funktionsterm soll nur noch \\(x\\) stehen.` };
        if (termGleich(w.t, new Polynom(koef).toString())) return { ok: false, hinweis: `Die Reihenfolge ist umgekehrt: \\(${vars[0]}\\) gehört zur höchsten Potenz \\(x^${g}\\), \\(${vars[g]}\\) ist die Zahl ohne \\(x\\).` };
        return { ok: false, hinweis: TERM_REGEL };
      },
      tipps: [TERM_REGEL, `\\(${ANSAETZE[g]}\\): \\(${vars[0]}\\) gehört zu \\(x^${g}\\), \\(${vars[g]}\\) ist die Zahl ohne \\(x\\). Ist ein Wert 0, fällt der Summand weg; ist er 1 oder −1, schreibst du nur \\(x^n\\) bzw. \\(-x^n\\).`],
      loesung: `\\(f(x) = ${p.tex()}\\)`, loesungWert: true, zusammenfassung: () => `\\(f(x) = ${p.tex()}\\)`,
    }),
  };

  const reihe = ['grad', ...(A.bed.some((b) => b.k > 0) ? ['abl'] : []), ...A.bed.map((_, i) => `b${i}`), 'lgs', 'term'];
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

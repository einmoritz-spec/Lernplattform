// Klassenarbeit: Lineare Gleichungssysteme (Klasse 10)

import { zahl, auswahl, aufgabe, kurzAufgabe, wahl, zufall, nz, gl, zeilen, zt, mischen, reihen, wahrfalsch, beispiel } from '../gemeinsam.js';

// ---------- Hilfen ----------
const det2 = (a, b, c, d) => a * d - b * c;
function det3(m) {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}
// 2×2-System mit ganzzahliger Lösung
function system2(maxKoef = 5) {
  for (;;) {
    const x = nz(-5, 8), y = nz(-5, 8), a1 = nz(-maxKoef, maxKoef), b1 = nz(-maxKoef, maxKoef), a2 = nz(-maxKoef, maxKoef), b2 = nz(-maxKoef, maxKoef);
    if (det2(a1, b1, a2, b2) === 0 || Math.abs(a1) === Math.abs(a2) || Math.abs(b1) === Math.abs(b2)) continue;
    return { x, y, k: [[a1, b1, a1 * x + b1 * y], [a2, b2, a2 * x + b2 * y]] };
  }
}

// ---------- Rechnen ----------
function loese2x2() {
  const s = system2();
  return aufgabe({
    text: 'Löse das Gleichungssystem.',
    tex: zeilen(gl(s.k[0].slice(0, 2), ['x', 'y'], s.k[0][2]), gl(s.k[1].slice(0, 2), ['x', 'y'], s.k[1][2])),
    teile: [zahl('Gib die Lösung an.', [{ label: 'x =', soll: s.x }, { label: 'y =', soll: s.y }], {
      p: 3, afb: 1, tipps: ['Additions- oder Einsetzungsverfahren.'],
      loesung: `\\(x = ${s.x},\\ y = ${s.y}\\)`,
    })],
  });
}

function loese3x3() {
  for (;;) {
    const m = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => nz(-3, 3)));
    if (!det3(m) || m.some((z) => z.filter((v) => Math.abs(v) === 1).length === 0)) continue;
    const x = zufall(-4, 5), y = zufall(-4, 5), z = zufall(-4, 5);
    const r = m.map((q) => q[0] * x + q[1] * y + q[2] * z);
    return aufgabe({
      text: 'Löse das Gleichungssystem mit dem Gauß-Verfahren.',
      tex: zeilen(...m.map((q, i) => gl(q, ['x', 'y', 'z'], r[i]))),
      teile: [zahl('Gib die Lösung an.', [{ label: 'x =', soll: x }, { label: 'y =', soll: y }, { label: 'z =', soll: z }], {
        p: 4, afb: 2, tipps: ['Zuerst \\(x\\) aus zwei Gleichungen eliminieren.'], loesung: `\\(x = ${x},\\ y = ${y},\\ z = ${z}\\)`,
      })],
    });
  }
}

function loesbarkeit() {
  const b = wahl([2, 3, 4]), m = wahl([2, 3]), c1 = nz(-4, 8);
  const kKrit = m * b;
  const c2falsch = m * c1 + wahl([-3, -2, 2, 3, 5]);
  const kAnders = kKrit + wahl([-2, -1, 1, 2]);
  return aufgabe({
    text: 'Gegeben ist das Gleichungssystem mit dem Parameter \\(k\\).',
    tex: zeilen(`x + ${b}y = ${c1}`, `${m}x + ky = c`),
    teile: [
      zahl(`Für \\(c = ${c2falsch}\\): Bestimme \\(k\\) so, dass das System keine Lösung hat.`, [{ label: 'k =', soll: kKrit }], {
        p: 2, afb: 2, tipps: ['Die Geraden müssen parallel, aber verschieden sein.'], loesung: `\\(k = ${m} \\cdot ${b} = ${kKrit}\\)`,
      }),
      auswahl(`Wie viele Lösungen hat das System für \\(k = ${kAnders}\\) und \\(c = ${c2falsch}\\)?`, ['genau eine Lösung', 'keine Lösung', 'unendlich viele Lösungen'], 0, {
        p: 1, afb: 2, loesung: `Für \\(k \\ne ${kKrit}\\) sind die Geraden nicht parallel: genau eine Lösung.`,
      }),
      zahl(`Für \\(k = ${kKrit}\\): Bestimme \\(c\\) so, dass es unendlich viele Lösungen gibt.`, [{ label: 'c =', soll: m * c1 }], {
        p: 2, afb: 3, tipps: ['Die zweite Gleichung muss ein Vielfaches der ersten sein.'], loesung: `\\(c = ${m} \\cdot ${c1} = ${m * c1}\\)`,
      }),
    ],
  });
}

// ---------- Lange Textaufgaben ----------
function kino() {
  let e, k, e1, k1, e2, k2;
  let A, B; // A = B würde zwei Auswahloptionen gleich machen
  do {
    e1 = wahl([1, 2]); k1 = wahl([2, 3]); e2 = wahl([2, 3]); k2 = wahl([1, 2]);
    e = wahl([8, 9, 10, 11, 12]); k = wahl([5, 6, 7]);
    A = e1 * e + k1 * k; B = e2 * e + k2 * k;
  } while (!det2(e1, k1, e2, k2) || e1 === e2 || A === B);
  const t = (a, v) => `${a === 1 ? '' : a}${v}`;
  const g = (a, b, r) => `\\(${t(a, 'x')} + ${t(b, 'y')} = ${r}\\)`;
  const nK = wahl([20, 24, 25]), s = wahl([2, 3, 4, 5]), F = 2 * e + 2 * k - s;
  const m = wahl([2, 3, 4, 5]), rest = wahl(Array.from({ length: k - 1 }, (_, i) => i + 1)), G = 2 * e + m * k + rest, nMin = m + 1;
  const proz = (k / e) * 100;
  return aufgabe({
    text: `Im Kino kostet der Eintritt für Erwachsene \\(x\\) € und für Kinder \\(y\\) € (jeweils pro Person). Eine Familie mit ${e1} Erwachsenen und ${k1} Kindern zahlt zusammen ${A} €, eine zweite Familie mit ${e2} Erwachsenen und ${k2} ${k2 === 1 ? 'Kind' : 'Kindern'} zahlt ${B} €.`,
    teile: [
      auswahl('Welches Gleichungssystem beschreibt die Situation?', [
        `${g(e1, k1, A)} und ${g(e2, k2, B)}`,
        `${g(k1, e1, A)} und ${g(k2, e2, B)}`,
        `${g(e1, k1, B)} und ${g(e2, k2, A)}`,
        `\\(x + y = ${A}\\) und \\(x + y = ${B}\\)`,
      ], 0, { p: 2, afb: 1, loesung: `${g(e1, k1, A)} und ${g(e2, k2, B)}` }),
      zahl('Berechne die beiden Eintrittspreise.', [{ label: 'x =', soll: e, nach: '\\text{ €}' }, { label: 'y =', soll: k, nach: '\\text{ €}' }], {
        p: 3, afb: 2, tipps: ['Additions- oder Einsetzungsverfahren.'], loesung: `\\(x = ${e}\\text{ €},\\ y = ${k}\\text{ €}\\)`,
      }),
      zahl(`Eine Schulklasse besucht das Kino: ${nK} Kinder und 2 Lehrkräfte (Erwachsene). Wie viel muss die Klasse insgesamt zahlen?`, [{ label: 'Z =', soll: 2 * e + nK * k, nach: '\\text{ €}' }], {
        p: 2, afb: 2, loesung: `\\(Z = 2 \\cdot ${e} + ${nK} \\cdot ${k} = ${2 * e + nK * k}\\text{ €}\\)`,
      }),
      zahl('Wie viel Prozent des Erwachsenenpreises kostet ein Kind? (auf eine Nachkommastelle gerundet)', [{ label: 'p =', soll: proz, nach: '\\,\\%' }], {
        p: 2, afb: 2, tol: 0.06, tipps: ['\\(p = \\frac{y}{x}\\)'], loesung: `\\(\\frac{${k}}{${e}} \\approx ${zt(proz, 1)}\\,\\%\\)`,
      }),
      zahl(`Die Familienkarte (2 Erwachsene, 2 Kinder) kostet ${F} €. Wie viel spart man gegenüber den Einzelpreisen?`, [{ label: 'E =', soll: s, nach: '\\text{ €}' }], {
        p: 2, afb: 2, loesung: `\\(2 \\cdot ${e} + 2 \\cdot ${k} - ${F} = ${s}\\text{ €}\\)`,
      }),
      zahl(`Eine Gruppenkarte gilt für 2 Erwachsene und beliebig viele Kinder und kostet ${G} €. Ab wie vielen Kindern ist sie günstiger als die Einzelpreise?`, [{ label: 'n =', soll: nMin, nach: '\\text{ Kinder}' }], {
        p: 3, afb: 3, tipps: [`Ungleichung: \\(2 \\cdot ${e} + n \\cdot ${k} > ${G}\\)`], loesung: `\\(${2 * e} + ${k}n > ${G} \\Rightarrow n > ${zt((G - 2 * e) / k)} \\Rightarrow n = ${nMin}\\)`,
      }),
    ],
  });
}

function muesli() {
  for (;;) {
    const N = wahl([1, 2, 3]), r = wahl([2, 3]), F = wahl([2, 3, 4, 5]), H = r * N;
    const ph = wahl([2, 3]), pf = wahl([6, 8, 10]), pn = wahl([12, 14, 16]);
    if ((r + 1) * pf - (ph * r + pn) === 0) continue;
    const T = H + F + N, C = ph * H + pf * F + pn * N;
    const preisKg = C / T, gramm = (N / T) * 2500, proz = ((0.25 * pn * N) / C) * 100;
    return aufgabe({
      text: `Ein Hofladen mischt Müsli aus Haferflocken (\\(H\\) kg zu ${ph} €/kg), Trockenfrüchten (\\(F\\) kg zu ${pf} €/kg) und Nüssen (\\(N\\) kg zu ${pn} €/kg). Die Mischung wiegt insgesamt ${T} kg und kostet im Einkauf ${C} €. Es ist ${r}-mal so viel Haferflocken wie Nüsse enthalten.`,
      teile: [
        auswahl('Welche Gleichung beschreibt den letzten Satz?', [`\\(H = ${r}N\\)`, `\\(N = ${r}H\\)`, `\\(H + N = ${r}\\)`, `\\(H = N + ${r}\\)`], 0, { p: 1, afb: 1, loesung: `\\(H = ${r}N\\)` }),
        zahl('Stelle die Gleichungen für Gesamtmasse und Gesamtpreis auf und berechne die drei Mengen.', [{ label: 'H =', soll: H, nach: '\\text{ kg}' }, { label: 'F =', soll: F, nach: '\\text{ kg}' }, { label: 'N =', soll: N, nach: '\\text{ kg}' }], {
          p: 4, afb: 2, tipps: [`I: \\(H + F + N = ${T}\\), II: \\(${ph}H + ${pf}F + ${pn}N = ${C}\\), III: \\(H = ${r}N\\)`],
          loesung: `\\(H = ${H}\\text{ kg},\\ F = ${F}\\text{ kg},\\ N = ${N}\\text{ kg}\\)`,
        }),
        zahl('Wie viel kostet 1 kg der Mischung im Einkauf? (zwei Nachkommastellen)', [{ label: 'p \\approx', soll: preisKg, nach: '\\text{ €/kg}' }], {
          p: 2, afb: 2, loesung: `\\(${C} : ${T} \\approx ${zt(preisKg)}\\text{ €/kg}\\)`,
        }),
        zahl('Eine Kundin kauft 2,5 kg der Mischung. Wie viel Gramm Nüsse sind darin? (auf ganze Gramm gerundet)', [{ label: 'm \\approx', soll: gramm, nach: '\\text{ g}' }], {
          tol: 0.51, p: 2, afb: 2, tipps: ['Anteil der Nüsse an der Gesamtmasse.'], loesung: `\\(\\frac{${N}}{${T}} \\cdot 2500\\text{ g} \\approx ${Math.round(gramm)}\\text{ g}\\)`,
        }),
        auswahl('Tom rechnet bei einer ähnlichen Mischung \\(N = -1\\) aus. Was bedeutet das?', [
          'Rechnung oder Angaben stimmen nicht, denn eine Menge kann nicht negativ sein.', 'Nüsse sind teurer als Haferflocken.', 'Die Gleichung III wäre dann nicht erfüllt.', 'Die Mengen müssen ganze Zahlen sein.',
        ], 0, { p: 2, afb: 3, loesung: 'Eine Menge in kg kann nicht negativ sein. Also passt das Ergebnis nicht zur Situation.' }),
        zahl(`Der Preis für Nüsse steigt um 25 %. Um wie viel Prozent steigt dadurch der Einkaufspreis der Mischung? (auf eine Nachkommastelle gerundet)`, [{ label: 'p \\approx', soll: proz, nach: '\\,\\%' }], {
          tol: 0.06, p: 3, afb: 3, tipps: ['Nur der Nussanteil wird teurer.'], loesung: `\\(\\frac{0{,}25 \\cdot ${pn} \\cdot ${N}}{${C}} \\approx ${zt(proz, 1)}\\,\\%\\)`,
        }),
      ],
    });
  }
}

// ---------- Kurzaufgaben (Teil A) ----------
export const kurz = [
  () => {
    const s = system2(4), ja = Math.random() < 0.5, [x, y] = ja ? [s.x, s.y] : [s.x + wahl([-1, 1]), s.y];
    return auswahl(`Ist \\((${x}\\mid ${y})\\) Lösung des Systems \\(${gl(s.k[0].slice(0, 2), ['x', 'y'], s.k[0][2])}\\) und \\(${gl(s.k[1].slice(0, 2), ['x', 'y'], s.k[1][2])}\\)?`,
      ['ja', 'nein'], ja ? 0 : 1, { mischen: false, loesung: ja ? 'Beide Gleichungen sind erfüllt.' : 'Mindestens eine Gleichung ist nicht erfüllt.' });
  },
  () => {
    const a = nz(-4, 5), b = nz(2, 5), x = zufall(-3, 4), y = zufall(-3, 4);
    return zahl(`Setze \\(x = ${x}\\) in \\(${gl([a, b], ['x', 'y'], a * x + b * y)}\\) ein. Wie groß ist \\(y\\)?`, [{ label: 'y =', soll: y }], { loesung: `\\(y = ${y}\\)` });
  },
  () => {
    const m = wahl([-2, -1, 2, 3]), b1 = zufall(-4, 4), typ = wahl(['parallel', 'identisch', 'schnitt']);
    const b2 = typ === 'identisch' ? b1 : typ === 'parallel' ? b1 + wahl([-3, 2, 4]) : b1 + wahl([-2, 3]);
    const m2 = typ === 'schnitt' ? m + wahl([-1, 1, 2]) : m;
    const t = gerade;
    const i = typ === 'schnitt' ? 0 : typ === 'parallel' ? 1 : 2;
    return auswahl(`Wie viele Lösungen hat das System \\(${t(m, b1)}\\) und \\(${t(m2, b2)}\\)?`, ['genau eine', 'keine', 'unendlich viele'], i, { mischen: false, loesung: ['Verschiedene Steigungen: ein Schnittpunkt.', 'Gleiche Steigung, verschiedene Achsenabschnitte: parallel.', 'Gleiche Geraden: unendlich viele Lösungen.'][i] });
  },
  () => {
    const a = nz(1, 4), f = nz(-3, 3);
    return zahl(`Gleichung I: \\(${a === 1 ? '' : a}x + 2y = 7\\). Gleichung II: \\(${-a * f === 1 ? '' : -a * f === -1 ? '-' : -a * f}x + y = 1\\). Mit welcher Zahl muss man Gleichung I multiplizieren, damit beim Addieren \\(x\\) wegfällt?`, [{ label: 'Faktor', soll: f }], { loesung: `\\(${a} \\cdot ${f < 0 ? `(${f})` : f} = ${a * f}\\), also Faktor \\(${f}\\)` });
  },
  () => {
    const x = zufall(1, 6), y = zufall(1, 6), s = 2 * x + 3 * y, t = 3 * x - 3 * y;
    return zahl(`I: \\(2x + 3y = ${s}\\) und II: \\(3x - 3y = ${t}\\). Addiere beide Gleichungen: \\(5x = {?}\\)`, [{ label: '5x =', soll: s + t }], { loesung: `\\(${s} + ${t < 0 ? `(${t})` : t} = ${s + t}\\)` });
  },
  () => {
    const x = zufall(1, 5), b = nz(-3, 4), a = wahl([2, 3]), c = wahl([2, 3, 4]);
    const y = a * x + b, r = c * x + y;
    return zahl(`I: \\(y = ${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\), II: \\(${c}x + y = ${r}\\). Setze I in II ein und berechne \\(x\\).`, [{ label: 'x =', soll: x }], { loesung: `\\(${c}x + ${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${r} \\Rightarrow x = ${x}\\)` });
  },
  () => {
    const a = zufall(6, 14), b = zufall(2, 5), s = a + b, d = a - b;
    return zahl(`Zwei Zahlen haben die Summe ${s} und die Differenz ${d}. Wie heißt die größere Zahl?`, [{ label: 'x =', soll: a }], { loesung: `\\(x + y = ${s},\\ x - y = ${d} \\Rightarrow x = ${a}\\)` });
  },
  () => {
    const x = zufall(-3, 5), m1 = nz(-2, 3);
    let m2;
    do { m2 = m1 + nz(-3, 3); } while (m2 === 0);
    const b1 = zufall(-4, 4), b2 = b1 + (m1 - m2) * x;
    return zahl(`Die Geraden \\(${gerade(m1, b1)}\\) und \\(${gerade(m2, b2)}\\) schneiden sich. Wie lautet die \\(x\\)-Koordinate des Schnittpunkts?`, [{ label: 'x =', soll: x }], { loesung: `Gleichsetzen: \\(${gerade(m1, b1).slice(4)} = ${gerade(m2, b2).slice(4)}\\), also \\(x = ${x}\\).` });
  },
  () => {
    const h = wahl([2, 3]), s = wahl([1, 2]), n1 = zufall(3, 6), n2 = wahl([2, 3, 4, 5].filter((v) => v !== n1)), A = h * n1 + s * n2;
    return auswahl(`${n1} Hefte (je \\(x\\) €) und ${n2} Stifte (je \\(y\\) €) kosten zusammen ${A} €. Welche Gleichung passt?`, [`\\(${n1}x + ${n2}y = ${A}\\)`, `\\(${n2}x + ${n1}y = ${A}\\)`, `\\(x + y = ${A}\\)`, `\\(${n1}x \\cdot ${n2}y = ${A}\\)`], 0, { loesung: `\\(${n1}x + ${n2}y = ${A}\\)` });
  },
  () => {
    const k = wahl([2, 3, 4]), x = zufall(1, 5), y = zufall(1, 5);
    return zahl(`Ein System hat die Lösung \\((${x}\\mid ${y})\\). Beide Gleichungen werden mit ${k} multipliziert. Wie groß ist \\(x + y\\) in der Lösung des neuen Systems?`, [{ label: 'x + y =', soll: x + y }], { loesung: 'Äquivalenzumformung: die Lösung bleibt gleich.' });
  },
];


// ---------- Weitere Aufgabentypen ----------
function gerade(m, b) {
  const x = m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '-' : m}x`;
  if (!x) return `y = ${b}`;
  return `y = ${x}${b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}`}`;
}

function lgsWahrfalsch() {
  const s = system2(4), falsch = Math.random() < 0.5;
  const px = falsch ? s.x + wahl([-1, 1, 2]) : s.x;
  const pool = [
    { text: `Das Paar \\((${px}\\mid ${s.y})\\) löst das System \\(${gl(s.k[0].slice(0, 2), ['x', 'y'], s.k[0][2])}\\), \\(${gl(s.k[1].slice(0, 2), ['x', 'y'], s.k[1][2])}\\).`, wahr: !falsch, grund: falsch ? 'Einsetzen in eine Gleichung scheitert.' : 'Beide Gleichungen sind erfüllt.', pflicht: true },
    { text: 'Multipliziert man eine Gleichung mit einer Zahl ungleich 0, ändert sich die Lösungsmenge nicht.', wahr: true },
    { text: 'Zwei parallele, verschiedene Geraden haben unendlich viele gemeinsame Punkte.', wahr: false, grund: 'Sie haben keinen gemeinsamen Punkt.' },
    { text: 'Ein System aus zwei Gleichungen mit zwei Variablen hat höchstens eine Lösung.', wahr: false, grund: 'Es kann auch keine oder unendlich viele geben.' },
    { text: 'Schneiden sich die zugehörigen Geraden in genau einem Punkt, gibt es genau eine Lösung.', wahr: true },
    { text: 'Jedes System aus drei Gleichungen mit drei Variablen hat genau eine Lösung.', wahr: false, grund: 'Es kann auch unlösbar sein.' },
    { text: 'Das System \\(x + y = 3\\) und \\(x + y = 5\\) hat keine Lösung.', wahr: true },
    { text: 'Beim Additionsverfahren darf man beide Gleichungen addieren, ohne die Lösung zu verändern.', wahr: true },
  ];
  const rest = mischen(pool.slice(1)).slice(0, 3);
  const a = mischen([pool[0], ...rest]);
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', a, { afb: 2 })] });
}

function lgsFehler() {
  for (;;) {
    const x = zufall(1, 6), y = zufall(-4, 5), a1 = wahl([2, 3, 4]), a2 = wahl([1, 2, 3, 5]);
    if (a1 + a2 === 0) continue;
    const c1 = a1 * x + y, c2 = a2 * x - y, S = a1 + a2, fz = wahl([1, 2, 3]);
    let zeile = fz, k = nz(-3, 3);
    let z1 = c1 + c2, x1 = x, y1 = y;
    if (zeile === 1) { z1 = c1 + c2 + S * k; x1 = x + k; y1 = c1 - a1 * x1; }
    if (zeile === 2) { x1 = x + k; y1 = c1 - a1 * x1; }
    if (zeile === 3) { y1 = y + k; }
    return aufgabe({
      text: 'Lena löst das Gleichungssystem mit dem Additionsverfahren. In ihrer Rechnung steckt genau ein Fehler.',
      tex: [zeilen(gl([a1, 1], ['x', 'y'], c1), gl([a2, -1], ['x', 'y'], c2)),
        `\\text{I + II: } ${S}x = ${z1}`, `x = ${x1}`, `\\text{I: } ${a1} \\cdot ${x1 < 0 ? `(${x1})` : x1} + y = ${c1} \\Rightarrow y = ${y1}`],
      teile: [
        auswahl('In welcher Zeile steckt der erste Fehler?', ['In der Zeile „I + II“', 'In der Zeile „x = …“', 'In der Zeile mit „y = …“'], zeile - 1, { mischen: false, p: 1, afb: 2, loesung: ['Die Summe der rechten Seiten stimmt nicht.', 'Die Division ist falsch.', 'Beim Einsetzen ist ein Fehler passiert.'][zeile - 1] }),
        zahl('Wie lautet die richtige Lösung?', [{ label: 'x =', soll: x }, { label: 'y =', soll: y }], { p: 2, afb: 2, loesung: `\\(x = ${x},\\ y = ${y}\\)` }),
      ],
    });
  }
}

function lgsZuordnen() {
  const mk = (typ) => {
    const m = wahl([-2, -1, 2, 3]), b = zufall(-4, 4);
    if (typ === 'eine') return [gerade(m, b), gerade(m + wahl([-1, 1, 2]), b + wahl([-2, 1, 3]))];
    if (typ === 'keine') return [gerade(m, b), gerade(m, b + wahl([-3, 2, 4]))];
    return [gerade(m, b), gerade(m, b)];
  };
  const typen = mischen(['eine', 'keine', 'unendlich']);
  const sys = typen.map(mk);
  const opt = [{ id: 'e', text: 'genau eine Lösung' }, { id: 'k', text: 'keine Lösung' }, { id: 'u', text: 'unendlich viele' }];
  const kurzId = { eine: 'e', keine: 'k', unendlich: 'u' };
  return aufgabe({
    text: 'Ordne jedem Gleichungssystem die Anzahl der Lösungen zu.',
    teile: [reihen('Wie viele Lösungen hat das System?', sys.map((g, i) => ({ label: `System ${i + 1}: \\(${g[0]}\\) und \\(${g[1]}\\)`, soll: kurzId[typen[i]] })), opt, { afb: 2, loesung: typen.map((t, i) => `System ${i + 1}: ${{ eine: 'genau eine', keine: 'keine', unendlich: 'unendlich viele' }[t]}`).join('<br>') })],
  });
}

function lgsBegruenden() {
  const m = wahl([2, 3]), a = wahl([1, 2]), b = wahl([2, 3]), c1 = zufall(2, 9), c2 = m * c1 + wahl([-3, -2, 2, 3]);
  return aufgabe({
    text: 'Gegeben ist das Gleichungssystem',
    tex: zeilen(gl([a, b], ['x', 'y'], c1), gl([m * a, m * b], ['x', 'y'], c2)),
    teile: [auswahl('Welche Begründung erklärt, warum das System keine Lösung hat?', [
      `Die linke Seite von II ist das ${m}-fache der linken Seite von I, die rechte Seite aber nicht – ein Widerspruch.`,
      'Die Koeffizienten von \\(x\\) und \\(y\\) sind verschieden.',
      `In II steht die größere Zahl auf der rechten Seite.`,
      'Ein System mit zwei Gleichungen hat nie eine Lösung.',
    ], 0, { p: 2, afb: 3, loesung: `II − ${m}·I ergibt \\(0 = ${c2 - m * c1}\\) – das ist falsch.` })],
  });
}

function lgsBeispiel() {
  const x = zufall(-3, 5), y = zufall(-3, 5), a = nz(1, 4), b = nz(1, 4), c = a * x + b * y;
  let a2 = nz(-3, 3), b2 = nz(-3, 3);
  while (det2(a, b, a2, b2) === 0) { a2 = nz(-3, 3); b2 = nz(-3, 3); }
  return aufgabe({
    text: `Gegeben ist die Gleichung I: \\(${gl([a, b], ['x', 'y'], c)}\\). Gib eine zweite Gleichung \\(a_2x + b_2y = c_2\\) an, sodass das System genau die Lösung \\((${x}\\mid ${y})\\) hat.`,
    teile: [beispiel('Gib \\(a_2\\), \\(b_2\\) und \\(c_2\\) an.', [{ label: 'a_2 =', soll: a2 }, { label: 'b_2 =', soll: b2 }, { label: 'c_2 =', soll: a2 * x + b2 * y }],
      (v) => (det2(a, b, v[0], v[1]) === 0 ? 'Die Gleichung darf nicht zu I parallel sein.' : v[0] * x + v[1] * y === v[2] || 'Der Punkt muss die Gleichung erfüllen.'),
      { p: 3, afb: 3, tipps: ['Setze \\(x\\) und \\(y\\) ein, um \\(c_2\\) zu bestimmen.'], loesung: `z. B. \\(${gl([a2, b2], ['x', 'y'], a2 * x + b2 * y)}\\)` })],
  });
}

function lgsBewerten() {
  const s = system2(4), ok = Math.random() < 0.5;
  const [x, y] = ok ? [s.x, s.y] : [s.x, s.y + wahl([-2, -1, 1, 2])];
  const lhs2 = s.k[1][0] * x + s.k[1][1] * y;
  return aufgabe({
    text: `Tim behauptet, die Lösung des Systems \\(${gl(s.k[0].slice(0, 2), ['x', 'y'], s.k[0][2])}\\), \\(${gl(s.k[1].slice(0, 2), ['x', 'y'], s.k[1][2])}\\) sei \\((${x}\\mid ${y})\\).`,
    teile: [
      zahl('Setze Tims Paar in Gleichung II ein. Welchen Wert hat die linke Seite?', [{ label: '', soll: lhs2 }], { p: 1, afb: 2, loesung: `\\(${lhs2}\\)` }),
      auswahl('Stimmt Tims Behauptung?', ['ja', 'nein'], ok ? 0 : 1, { mischen: false, p: 2, afb: 3, loesung: ok ? 'Beide Gleichungen sind erfüllt.' : `Gleichung II ergibt ${lhs2} statt ${s.k[1][2]}.` }),
    ],
  });
}

export const bausteine = [
  { id: 'lgs:2x2', typ: 'rechnen', afb: 1, min: 6, pt: 3, erzeuge: loese2x2 },
  { id: 'lgs:3x3', typ: 'rechnen', afb: 2, min: 10, pt: 4, erzeuge: loese3x3 },
  { id: 'lgs:loesbarkeit', typ: 'komplex', afb: [2, 2, 3], min: 10, pt: 5, erzeuge: loesbarkeit },
  { id: 'lgs:text-trainer', typ: 'rechnen', afb: 2, min: 8, quelle: { trainer: 'text-lgs', stufe: 'mittel', punkte: { t0: 4 } }, trainer: 'text-lgs' },
  { id: 'lgs:wahrfalsch', typ: 'wahrfalsch', afb: 2, min: 4, pt: 4, erzeuge: lgsWahrfalsch },
  { id: 'lgs:zuordnen', typ: 'zuordnen', afb: 2, min: 4, pt: 3, erzeuge: lgsZuordnen },
  { id: 'lgs:fehler', typ: 'fehler', afb: [2, 2], min: 7, pt: 3, erzeuge: lgsFehler },
  { id: 'lgs:begruenden', typ: 'begruenden', afb: 3, min: 4, pt: 2, erzeuge: lgsBegruenden },
  { id: 'lgs:beispiel', typ: 'beispiel', afb: 3, min: 6, pt: 3, erzeuge: lgsBeispiel },
  { id: 'lgs:bewerten', typ: 'bewerten', afb: [2, 3], min: 5, pt: 3, erzeuge: lgsBewerten },
  { id: 'lgs:kino', typ: 'text', afb: [1, 2, 2, 2, 2, 3], min: 20, pt: 14, erzeuge: kino },
  { id: 'lgs:muesli', typ: 'text', afb: [1, 2, 2, 2, 3, 3], min: 22, pt: 14, erzeuge: muesli },
];
for (const b of bausteine) b.teil ??= ["lgs:text-trainer", "lgs:kino", "lgs:muesli"].includes(b.id) ? 'text-lgs' : 'lgs';
kurz.forEach((f) => { f.teil = 'lgs'; });
export const trainer = ['lgs', 'text-lgs'];
export { kurzAufgabe };

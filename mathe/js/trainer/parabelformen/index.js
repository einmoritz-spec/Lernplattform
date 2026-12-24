// Trainer: Formen der Parabelgleichung, Parabel durch drei Punkte, Extremwertaufgaben
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Parabeln: Formen, drei Punkte, Extremwerte';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'nullstellen', titel: 'Aus Nullstellen: Normalform und Scheitel' },
  { id: 'dreipunkte', titel: 'Parabel durch drei Punkte' },
  { id: 'extremwert', titel: 'Größte Fläche (Sachaufgabe)' },
];
const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const zt = (v) => String(+(+v).toFixed(4)).replace('.', '{,}');
const vor = (a) => (a === 1 ? '' : a === -1 ? '-' : zt(a));
const produkt = (a, r1, r2) => `${vor(a)}${r1 === 0 ? 'x' : ''}${r1 !== 0 ? linf(r1) : ''}${linf(r2)}`;
const normal = (a, b, c) => `${vor(a)}x^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : zt(Math.abs(b))}x` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${zt(Math.abs(c))}` : ''}`;

function paar(lo, hi) {
  const r1 = nichtNull(lo, hi); let r2; do r2 = zufall(lo, hi); while (r2 === r1);
  return [Math.min(r1, r2), Math.max(r1, r2)];
}

function nullstellen(stufe) {
  if (stufe !== 'schwer') {
    const a = stufe === 'leicht' ? wahl([1, 1, -1]) : wahl([2, -1, -2, 3, 0.5]);
    const [r1, r2] = paar(-6, 6);
    const b = -a * (r1 + r2), c = a * r1 * r2, f = (x) => a * (x - r1) * (x - r2), xs = (r1 + r2) / 2;
    const ansicht = { funktionen: [], punkte: [], mitte: { x: xs, y: 0 }, einheiten: { x: 16, y: 16 } };
    const nst = [{ x: r1, y: 0, farbe: FARBEN[1], r: 5 }, { x: r2, y: 0, farbe: FARBEN[1], r: 5 }], kurve = { f, farbe: FARBEN[0] };
    return folge({ text: 'Die Parabel ist in Produktform gegeben.', tex: `f(x) = ${produkt(a, r1, r2)}`, grafik: ansicht, schritte: [
      zs({ id: 'n', titel: 'Nullstellen ablesen', frage: 'Wo schneidet die Parabel die x-Achse? (\\(x_1 < x_2\\))', felder: [{ label: 'x_1 =', soll: r1 }, { label: 'x_2 =', soll: r2 }], tipps: ['Ein Produkt ist 0, wenn ein Faktor 0 ist.', 'Setze jede Klammer einzeln gleich 0.'], loesung: `\\(x_1 = ${r1}\\), \\(x_2 = ${r2}\\)`, falsch: [{ werte: [-r2, -r1], hinweis: 'Die Vorzeichen drehen sich: \\(x - 3 = 0\\) gibt \\(x = 3\\).' }] }),
      zs({ id: 'nf', titel: 'Normalform', frage: 'Multipliziere aus: \\(f(x) = ax^2 + bx + c\\).', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: ['Erst die Klammern ausmultiplizieren.', ...(a === 1 ? [] : [`Dann jedes Glied mit \\(${zt(a)}\\) malnehmen.`])], loesung: `\\(f(x) = ${normal(a, b, c)}\\)` }),
      zs({ id: 's', titel: 'Scheitelpunkt', frage: 'Der Scheitel liegt genau zwischen den Nullstellen. Wo?', felder: [{ label: 'x_S =', soll: xs }, { label: 'y_S =', soll: f(xs) }], tipps: ['\\(x_S = \\frac{x_1 + x_2}{2}\\)', 'Dann \\(y_S = f(x_S)\\) berechnen.'], loesung: `\\(S(${zt(xs)} \\mid ${zt(f(xs))})\\)` }),
    ], grafikNach: (sid) => (sid === 'n' ? { funktionen: [], punkte: nst } : sid === 'nf' ? { funktionen: [kurve], punkte: nst } : sid === 's' ? { funktionen: [kurve], punkte: [...nst, { x: xs, y: f(xs), farbe: '#0f172a', r: 5 }] } : null) });
  }
  // schwer: rückwärts aus Nullstellen und Punkt
  const a = wahl([2, -1, -2, 3, 0.5, -0.5]), [r1, r2] = paar(-5, 5);
  let px; do px = zufall(-4, 4); while (px === r1 || px === r2);
  const f = (x) => a * (x - r1) * (x - r2), xs = (r1 + r2) / 2;
  return folge({ text: 'Eine Parabel hat die Nullstellen \\(x_1\\) und \\(x_2\\) und geht durch den Punkt \\(P\\).', tex: [`x_1 = ${r1},\\quad x_2 = ${r2}`, `P(${px} \\mid ${zt(f(px))})`], schritte: [
    zs({ id: 'a', titel: 'Streckfaktor', frage: 'Setze in \\(f(x) = a(x - x_1)(x - x_2)\\) ein und bestimme \\(a\\).', felder: [{ label: 'a =', soll: a }], tipps: ['Setze zuerst die Nullstellen in die Produktform ein.', `Dann \\(P\\) einsetzen und nach \\(a\\) auflösen.`], loesung: `\\(${zt(f(px))} = a \\cdot (${(px - r1)}) \\cdot (${px - r2}) \\Rightarrow a = ${zt(a)}\\)` }),
    zs({ id: 'nf', titel: 'Normalform', frage: 'Multipliziere aus: \\(f(x) = ax^2 + bx + c\\).', felder: [{ label: 'b =', soll: -a * (r1 + r2) }, { label: 'c =', soll: a * r1 * r2 }], tipps: ['Erst die Klammern, dann mal \\(a\\).'], loesung: `\\(f(x) = ${normal(a, -a * (r1 + r2), a * r1 * r2)}\\)` }),
    zs({ id: 's', titel: 'Scheitelpunkt', frage: 'Gib den Scheitelpunkt an.', felder: [{ label: 'x_S =', soll: xs }, { label: 'y_S =', soll: f(xs) }], tipps: ['Er liegt in der Mitte zwischen den Nullstellen.'], loesung: `\\(S(${zt(xs)} \\mid ${zt(f(xs))})\\)` }),
  ] });
}

function dreipunkte(stufe) {
  const a = stufe === 'leicht' ? wahl([1, -1, 2]) : nichtNull(-3, 3), b = zufall(-5, 5), c = zufall(-6, 6), f = (x) => a * x * x + b * x + c;
  const xs = stufe === 'leicht' ? wahl([[0, 1, -1], [0, 1, 2]]) : stufe === 'mittel' ? wahl([[-1, 0, 1], [0, 1, -2], [0, 2, -1], [0, 2, 3]]) : wahl([[1, 2, 3], [-1, 1, 2], [-2, -1, 1], [1, 2, 4]]);
  const P = xs.map((x) => `(${x} \\mid ${f(x)})`), ys = xs.map(f), lo = Math.min(...ys), hi = Math.max(...ys);
  const ansicht = { mitte: { x: 0.5, y: (lo + hi) / 2 }, einheiten: { x: 12, y: Math.max(12, (hi - lo) * 1.6 + 4) } };
  const punkte = xs.map((x) => ({ x, y: f(x), farbe: FARBEN[1], r: 5 }));
  const eq = (x) => `a \\cdot ${x < 0 ? `(${x})` : x}^2 + b \\cdot ${x < 0 ? `(${x})` : x} + c = ${f(x)}`;
  const nachher = (sid) => (sid === 'ab' ? { funktionen: [{ f, farbe: FARBEN[0] }], punkte, ...ansicht } : null);
  let schritte;
  if (stufe === 'leicht') {
    // a ist vorgegeben: nur noch b und c
    schritte = [
      zs({ id: 'c', titel: 'Punkt mit x = 0', frage: 'Was liefert der Punkt mit \\(x = 0\\)?', felder: [{ label: 'c =', soll: c }], tipps: ['\\(f(0) = c\\)'], loesung: `\\(c = ${c}\\)` }),
      zs({ id: 'ab', titel: 'Fehlendes b', frage: `Setze \\(P(${xs[1]} \\mid ${f(xs[1])})\\) ein. Wie groß ist \\(b\\)?`, felder: [{ label: 'b =', soll: b }], tipps: [`\\(${f(xs[1])} = ${vor(a) || ''}${a === 1 || a === -1 ? '1' : ''} \\cdot ${xs[1]}^2 + b \\cdot ${xs[1]} ${c < 0 ? '-' : '+'} ${Math.abs(c)}\\)`], loesung: `\\(f(x) = ${normal(a, b, c)}\\)` }),
    ];
  } else if (stufe === 'mittel') {
    schritte = [
      zs({ id: 'c', titel: 'Punkt mit x = 0', frage: 'Was liefert der Punkt mit \\(x = 0\\)?', felder: [{ label: 'c =', soll: c }], tipps: ['\\(f(0) = c\\)'], loesung: `\\(c = ${c}\\)` }),
      zs({ id: 'ab', titel: 'Gleichungssystem', frage: 'Setze die anderen zwei Punkte ein und löse nach \\(a\\) und \\(b\\).', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }], tipps: [`Zum Beispiel: \\(${eq(xs.find((x) => x !== 0)).replace(' + c = ', ` ${c < 0 ? '-' : '+'} ${Math.abs(c)} = `)}\\)`, 'Zwei Gleichungen, zwei Unbekannte: addieren oder einsetzen.'], loesung: `\\(f(x) = ${normal(a, b, c)}\\)` }),
    ];
  } else {
    schritte = [
      zs({ id: 'd', titel: 'c eliminieren', frage: `Ziehe die Gleichung zum ersten Punkt von der zum zweiten ab. Es entsteht \\(k \\cdot a + m \\cdot b = n\\). Bestimme \\(k\\), \\(m\\), \\(n\\).`, felder: [{ label: 'k =', soll: xs[1] ** 2 - xs[0] ** 2 }, { label: 'm =', soll: xs[1] - xs[0] }, { label: 'n =', soll: f(xs[1]) - f(xs[0]) }], tipps: ['Stelle zu jedem Punkt eine Gleichung auf.', `I: \\(${eq(xs[0])}\\), II: \\(${eq(xs[1])}\\)`], loesung: `\\(${xs[1] ** 2 - xs[0] ** 2}a + ${xs[1] - xs[0]}b = ${f(xs[1]) - f(xs[0])}\\)`.replace(/(?<![\d])1([ab])/g, '$1').replace(/\+ -/g, '- ').replace(/(?<![\d])0a \+ /, '') }),
      zs({ id: 'ab', titel: 'Alle Koeffizienten', frage: 'Löse das Gleichungssystem vollständig.', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: ['Bilde auch die Differenz aus dritter und zweiter Gleichung.', 'Dann hast du zwei Gleichungen für \\(a\\) und \\(b\\). \\(c\\) folgt durch Einsetzen.'], loesung: `\\(f(x) = ${normal(a, b, c)}\\)` }),
    ];
  }
  return folge({
    text: stufe === 'leicht' ? `Bestimme die Parabel \\(f(x) = ${vor(a)}x^2 + bx + c\\) durch die Punkte.` : 'Bestimme die Parabel \\(f(x) = ax^2 + bx + c\\) durch die drei Punkte.',
    tex: (stufe === 'leicht' ? P.slice(0, 2) : P).join(',\\ '),
    grafik: { funktionen: [], punkte: stufe === 'leicht' ? punkte.slice(0, 2) : punkte, ...ansicht }, schritte, grafikNach: nachher });
}

function extremwert(stufe) {
  let text, tex, a, b, tipp1, ns, fmax = 'A_{max}', fl = '\\text{ m}^2', einh = '\\text{ m}', frageX = 'Bei welcher Länge \\(x\\) ist die Fläche am größten?', frageA = 'Wie groß ist die größte Fläche?', t1 = 'Fläche als Parabel', t3 = 'Größte Fläche', N = 'A', xEinh = '\\text{ m}';
  const V = stufe === 'leicht' ? wahl(['umfang', 'summe']) : stufe === 'mittel' ? wahl(['wand', 'wand', 'ecke']) : wahl(['zwei', 'preis', 'preis']);
  if (V === 'wand') {
    const [was, lo, hi] = wahl([['Ein rechteckiges Beet an einer Hauswand wird', 3, 8], ['Ein Kaninchengehege an einer Gartenmauer wird', 3, 8], ['Ein Hühnerauslauf an einer Garagenwand wird', 3, 8]]), L = 4 * zufall(lo, hi);
    text = `${was} an drei Seiten mit \\(${L}\\) m Zaun umrandet. \\(x\\) ist die Länge der beiden Seiten senkrecht zur Wand. Wie groß wird die Fläche höchstens?`; tex = `A(x) = x\\,(${L} - 2x)`; a = -2; b = L; tipp1 = `Die Seite parallel zur Wand ist \\(${L} - 2x\\) lang.`; ns = L / 2;
  } else if (V === 'ecke') {
    const [was, lo, hi] = wahl([['Ein Sandkasten', 3, 4], ['Ein Kompostplatz', 3, 5], ['Ein Holzlager', 4, 9]]), L = 2 * zufall(lo, hi);
    text = `${was} wird in eine Mauerecke gebaut. Zwei Seiten sind Mauer, für die beiden anderen stehen zusammen \\(${L}\\) m Bretter zur Verfügung. Eine Brettseite ist \\(x\\) lang. Wie groß kann die Fläche werden?`; tex = `A(x) = x\\,(${L} - x)`; a = -1; b = L; tipp1 = `Ist eine Brettseite \\(x\\) lang, bleibt für die andere \\(${L} - x\\).`; ns = L;
  } else if (V === 'umfang') {
    const U = 4 * zufall(4, 20), was = wahl(['Ein rechteckiges Beet', 'Ein rechteckiger Sandkasten', 'Eine rechteckige Weide']);
    text = `${was} hat einen Umfang von \\(${U}\\) m. \\(x\\) ist eine Seitenlänge. Wie groß kann die Fläche höchstens werden?`; tex = `A(x) = x\\,(${U / 2} - x)`; a = -1; b = U / 2; tipp1 = `Die andere Seite ist der halbe Umfang minus \\(x\\).`; ns = U / 2;
  } else if (V === 'zwei') {
    const L = 6 * zufall(4, 14), was = wahl(['Zwei gleich große Gehege', 'Zwei gleich große Beete', 'Zwei gleich große Koppeln']);
    text = `${was} liegen nebeneinander an einer Hauswand. Insgesamt stehen \\(${L}\\) m Zaun für die drei Querzäune (Länge \\(x\\)) und die lange Seite zur Verfügung. Wie groß wird die Gesamtfläche höchstens?`; tex = `A(x) = x\\,(${L} - 3x)`; a = -3; b = L; tipp1 = `Die lange Seite parallel zur Wand ist \\(${L} - 3x\\).`; ns = L / 3;
  } else if (V === 'summe') {
    const S = 2 * zufall(4, 20);
    text = `Zwei Zahlen haben die Summe \\(${S}\\). \\(x\\) ist eine davon. Wie groß kann ihr Produkt höchstens werden?`; tex = `P(x) = x\\,(${S} - x)`; a = -1; b = S; tipp1 = `Die zweite Zahl ist \\(${S} - x\\).`; ns = S; einh = ''; xEinh = ''; fl = ''; fmax = 'P_{max}'; t1 = 'Produkt als Parabel'; t3 = 'Größtes Produkt'; frageX = 'Bei welchem Wert von \\(x\\) ist das Produkt am größten?'; frageA = 'Wie groß ist das größte Produkt?'; N = 'P';
  } else {
    const [wo, wer, karte] = wahl([['Ein Kino', 'Besucher', 'Karte'], ['Ein Freibad', 'Gäste', 'Eintrittskarte'], ['Ein Theater', 'Zuschauer', 'Karte']]);
    const p = wahl([8, 10, 12]), n = wahl([200, 300, 400]), j = wahl([20, 25, 40, 50]);
    // Preis p + x, Besucher n − j·x
    a = -j; b = n - j * p; const c0 = n * p;
    const xs0 = b / (-2 * a), E = (x) => (p + x) * (n - j * x);
    return folge({ text: `${wo} verkauft bei \\(${p}\\) € pro ${karte} täglich \\(${n}\\) Karten. Jede Preiserhöhung um 1 € kostet \\(${j}\\) ${wer}. \\(x\\) ist die Preisänderung in Euro (negativ bedeutet billiger).`, tex: null, schritte: [
      zs({ id: 'nf', titel: 'Einnahmen als Parabel', frage: `Stelle \\(E(x) = (${p} + x) \\cdot (${n} - ${j}x)\\) in der Form \\(ax^2 + bx + c\\) dar.`, felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }, { label: 'c =', soll: c0 }], tipps: ['Preis mal Anzahl der Karten.', 'Multipliziere jede Zahl der ersten Klammer mit jeder der zweiten.'], loesung: `\\(E(x) = ${normal(a, b, c0)}\\)` }),
      zs({ id: 'x', titel: 'Bester Preis', frage: 'Bei welchem Preis sind die Einnahmen am größten?', felder: [{ label: '\\text{Preis} =', soll: p + xs0, nach: '\\text{ €}' }], tipps: ['Bestimme zuerst die Scheitelstelle \\(x_S = -\\frac{b}{2a}\\).', 'Der Preis ist dann \\(' + p + ' + x_S\\).'], loesung: `\\(x_S = ${zt(xs0)}\\), Preis \\(${p} + x_S = ${zt(p + xs0)}\\) €`, falsch: [{ werte: [xs0], hinweis: 'Das ist die Preisänderung. Gefragt ist der neue Preis.' }] }),
      zs({ id: 'A', titel: 'Größte Einnahmen', frage: 'Wie hoch sind die Einnahmen dann?', felder: [{ label: 'E_{max} =', soll: E(xs0), nach: '\\text{ €}' }], tipps: ['Setze \\(x_S\\) in \\(E\\) ein.'], loesung: `\\(E(${zt(xs0)}) = ${zt(E(xs0))}\\) €` }),
    ] });
  }
  const xS = b / (-2 * a), Amax = a * xS * xS + b * xS;
  return folge({ text, tex, schritte: [
    zs({ id: 'nf', titel: t1, frage: `Multipliziere aus: \\(${N}(x) = ax^2 + bx\\).`, felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }], tipps: [tipp1, 'Multipliziere \\(x\\) in die Klammer.'], loesung: `\\(${N}(x) = ${normal(a, b, 0)}\\)` }),
    zs({ id: 'x', titel: 'Scheitelstelle', frage: frageX, felder: [{ label: 'x =', soll: xS, nach: einh }], tipps: [`Der Scheitel liegt genau zwischen den Nullstellen \\(0\\) und \\(${zt(ns)}\\).`], loesung: `\\(x_S = ${zt(xS)}${xEinh}\\)` }),
    zs({ id: 'A', titel: t3, frage: frageA, felder: [{ label: `${fmax} =`, soll: Amax, nach: fl }], tipps: ['Setze die Scheitelstelle in den Term ein.'], loesung: `\\(${fmax} = ${zt(xS)} \\cdot ${zt(b + a * xS)} = ${zt(Amax)}${fl}\\)` }),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'nullstellen', mittel: 'dreipunkte', schwer: 'extremwert' }[stufe];
  return { nullstellen, dreipunkte, extremwert }[art](stufe);
}

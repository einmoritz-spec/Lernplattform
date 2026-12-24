// Trainer: Vektorprodukt – Berechnung, Probe, Flächen und Spatvolumen

import * as H from '../vektoren/hilfe.js';
const { wahl, zufall, nichtNull, vt, P, z, kk, add, sub, mal, dot, kreuz, laenge, zahl, vektor, aufgabe, rechnung, quadrate, wurzelTex, oPunkt, oVektor, BLAU, ROT, GRUEN, LILA, ORANGE } = H;

export const titel = 'Vektorprodukt';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'kreuz', titel: 'Vektorprodukt berechnen' },
  { id: 'parallelogramm', titel: 'Parallelogramm' },
  { id: 'spat', titel: 'Spatvolumen' },
];

const ab = (a, b) => [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`];
const kurz = (n) => mal(3.5 / laenge(n), n);
const paar = (pruef = () => true, g = 4) => {
  for (;;) {
    const a = H.zvek(-3, g), b = H.zvek(-3, g), n = kreuz(a, b);
    if (!H.nullv(n) && n.every((x) => Math.abs(x) <= 20) && pruef(a, b, n)) return { a, b, n };
  }
};

function nSchritt(a, b, n, na = '\\vec{a}', nb = '\\vec{b}') {
  const zeile = (i, j) => `${kk(a[i])} \\cdot ${kk(b[j])} - ${kk(a[j])} \\cdot ${kk(b[i])}`;
  return vektor({
    id: 'n', titel: 'Vektorprodukt', frage: `Berechne \\(\\vec{n} = ${na} \\times ${nb}\\).`, name: 'n', soll: n,
    tipps: ['\\(\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2b_3 - a_3b_2 \\\\ a_3b_1 - a_1b_3 \\\\ a_1b_2 - a_2b_1 \\end{pmatrix}\\)', `Erste Koordinate: \\(n_1 = ${zeile(1, 2)}\\). Die weiteren folgen zyklisch (2, 3, 1).`],
    loesung: `\\(\\vec{n} = \\begin{pmatrix} ${zeile(1, 2)} \\\\ ${zeile(2, 0)} \\\\ ${zeile(0, 1)} \\end{pmatrix} = ${vt(n)}\\)`,
    falsch: [{ werte: mal(-1, n), hinweis: 'Die Reihenfolge ist vertauscht, dadurch dreht sich das Vorzeichen.' },
      { werte: [n[0], -n[1] + 0, n[2]], hinweis: 'Die mittlere Koordinate hat das falsche Vorzeichen: \\(n_2 = a_3b_1 - a_1b_3\\).' },
      { werte: a.map((x, i) => x * b[i] + 0), hinweis: 'Das ist das koordinatenweise Produkt. Das Vektorprodukt wird über Kreuz gebildet.' }],
  });
}

function fAufgabe(stufe) {
  if (stufe === 'leicht') {
    const { a, b, n } = paar((x, y) => x.filter((v) => !v).length >= 1 && y.filter((v) => !v).length >= 1);
    return aufgabe({ text: 'Gegeben sind zwei Vektoren.', tex: ab(a, b), schritte: [nSchritt(a, b, n),
      H.schritt({ id: 'p', titel: 'Probe', frage: 'Prüfe mit dem Skalarprodukt, dass \\(\\vec{n}\\) senkrecht auf beiden Vektoren steht.', felder: [{ label: '\\vec{a} \\cdot \\vec{n} =', soll: 0 }, { label: '\\vec{b} \\cdot \\vec{n} =', soll: 0 }],
        tipps: ['\\(\\vec{a} \\cdot \\vec{n} = a_1n_1 + a_2n_2 + a_3n_3\\)', `\\(${rechnung(a, n)}\\), dann genauso mit \\(\\vec{b}\\).`], loesung: `\\(\\vec{a} \\cdot \\vec{n} = ${rechnung(a, n)} = 0\\), ebenso \\(\\vec{b} \\cdot \\vec{n} = 0\\)` })],
      objekte: [oVektor(a, 'a'), oVektor(b, 'b', ROT), oVektor(kurz(n), 'n', ORANGE, [0, 0, 0], 'n')] });
  }
  if (stufe === 'mittel') {
    const { a, b, n } = paar((x, y) => x.every(Boolean) && y.filter(Boolean).length >= 2);
    const c = add(a, b);
    return aufgabe({ text: 'Berechne die Vektorprodukte.', tex: ab(a, b), schritte: [nSchritt(a, b, n),
      vektor({ id: 'm', titel: 'Vertauscht und verdoppelt', frage: 'Berechne \\(\\vec{m} = \\vec{b} \\times (2\\vec{a})\\). Nutze dein Ergebnis für \\(\\vec{n}\\).', name: 'm', soll: mal(-2, n),
        tipps: ['Was passiert beim Vertauschen der Reihenfolge? Was beim Verdoppeln eines Faktors?', '\\(\\vec{b} \\times (2\\vec{a}) = -2 \\cdot (\\vec{a} \\times \\vec{b})\\)'], loesung: `\\(\\vec{m} = -2\\vec{n} = ${vt(mal(-2, n))}\\)`, falsch: [{ werte: mal(2, n), hinweis: 'Beim Vertauschen der Faktoren wechselt das Vorzeichen.' }] })],
      objekte: [oVektor(a, 'a'), oVektor(b, 'b', ROT), oVektor(kurz(n), 'n', ORANGE, [0, 0, 0], 'n')], werte: { a, b, c } });
  }
  // schwer: rückwärts – fehlende Koordinate
  const { a, b, n } = paar((x, y, m) => x[0] !== 0 && x[1] !== 0 && m[2] !== 0);
  const t = b[1];
  return aufgabe({ text: 'Bestimme \\(t\\) so, dass die dritte Koordinate des Vektorprodukts stimmt. Berechne dann das ganze Vektorprodukt.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt([b[0], 't', b[2]])}`, `\\vec{a} \\times \\vec{b} = ${vt(['n_1', 'n_2', z(n[2])])}`],
    schritte: [zahl({ id: 't', titel: 'Parameter', frage: 'Welchen Wert hat \\(t\\)?', label: 't =', soll: t, tipps: ['\\(n_3 = a_1 b_2 - a_2 b_1\\)', `\\(${kk(a[0])} \\cdot t - ${kk(a[1])} \\cdot ${kk(b[0])} = ${n[2]}\\)`], loesung: `\\(${kk(a[0])} \\cdot t - ${kk(a[1] * b[0])} = ${n[2]} \\Rightarrow t = ${t}\\)` }),
      nSchritt(a, b, n)] });
}

// Paare, deren Vektorprodukt eine ganzzahlige Länge hat
const GANZ = [[[4, -3, 0], [0, 0, 2]], [[3, 4, 0], [0, 0, 1]], [[2, 0, 0], [0, 3, 4]], [[1, 0, 0], [2, 3, 4]], [[2, 1, 2], [1, 2, -2]], [[1, 2, 2], [2, 1, -2]], [[0, 1, 0], [6, 0, 8]], [[2, 2, 1], [-2, 1, 2]], [[1, 0, 2], [0, 1, 2]], [[3, 0, 4], [0, 2, 0]]];

function parallelogramm(stufe) {
  const flaeche = (n, id, frage, faktor, symbol, glatt) => {
    const q = dot(n, n), l = Math.sqrt(q) * faktor;
    return zahl({ id, titel: faktor === 1 ? 'Parallelogramm' : 'Dreieck', frage: `${frage}${glatt ? '' : ' Runde auf zwei Nachkommastellen.'}`, label: `${symbol} ${glatt ? '=' : '\\approx'}`, soll: l,
      tipps: [faktor === 1 ? '\\(A = |\\vec{n}|\\): die Länge des Vektorprodukts.' : 'Das Dreieck ist halb so groß wie das Parallelogramm.', `\\(${faktor === 1 ? '' : '\\frac{1}{2} \\cdot '}\\sqrt{${quadrate(n)}}\\)`],
      loesung: `\\(${symbol} = ${faktor === 1 ? '' : '\\frac{1}{2} \\cdot '}\\sqrt{${q}} ${Number.isInteger(l) ? '=' : '\\approx'} ${z(l, 2)}\\)`,
      falsch: [{ werte: [q * faktor], hinweis: 'Noch die Wurzel ziehen.' }, { werte: [l / faktor * (faktor === 1 ? 0.5 : 1)], hinweis: faktor === 1 ? 'Das ist das Dreieck. Gefragt ist das Parallelogramm.' : 'Das ist das Parallelogramm. Das Dreieck ist halb so groß.' }] });
  };
  if (stufe === 'leicht') {
    let [a, b] = wahl(GANZ);
    const f = wahl([1, 2]), s = wahl([1, -1]); a = mal(f, a); b = mal(s, b);
    const n = kreuz(a, b);
    return aufgabe({ text: 'Die Vektoren spannen ein Parallelogramm auf.', tex: ab(a, b), schritte: [nSchritt(a, b, n), flaeche(n, 'P', 'Wie groß ist sein Flächeninhalt?', 1, 'A_P', true)],
      objekte: [oVektor(a, 'a'), oVektor(b, 'b', ROT), oVektor(kurz(n), 'n', ORANGE, [0, 0, 0], 'n')] });
  }
  if (stufe === 'mittel') {
    const { a, b, n } = paar();
    return aufgabe({ text: 'Die Vektoren spannen ein Parallelogramm auf.', tex: ab(a, b), schritte: [nSchritt(a, b, n), flaeche(n, 'P', 'Wie groß ist der Flächeninhalt des Parallelogramms?', 1, 'A_P'), flaeche(n, 'D', 'Wie groß ist das Dreieck, das die beiden Vektoren aufspannen?', 0.5, 'A_D')],
      objekte: [{ art: 'dreieck', ecken: [[0, 0, 0], a, b], farbe: LILA, nach: 'D' }, oVektor(a, 'a'), oVektor(b, 'b', ROT), oVektor(kurz(n), 'n', ORANGE, [0, 0, 0], 'n')] });
  }
  const { a, b, n } = paar((x, y) => laenge(x) >= 2 && laenge(y) >= 2, 3);
  const A = H.zvek(-3, 3), B = add(A, a), C = add(A, b), h = laenge(n) / laenge(a);
  return aufgabe({ text: 'Gegeben ist das Dreieck \\(ABC\\). Bestimme Flächeninhalt und Höhe mit dem Vektorprodukt.', tex: [P('A', A), P('B', B), P('C', C)],
    schritte: [
      H.schritt({ id: 'ab', titel: 'Seitenvektoren', frage: 'Berechne \\(\\overrightarrow{AB}\\) und \\(\\overrightarrow{AC}\\).', felder: [...a.map((x, i) => ({ label: `AB_${i + 1} =`, soll: x })), ...b.map((x, i) => ({ label: `AC_${i + 1} =`, soll: x }))], tipps: ['Spitze minus Fuß.', '\\(\\overrightarrow{AB} = B - A\\), \\(\\overrightarrow{AC} = C - A\\)'], loesung: `\\(\\overrightarrow{AB} = ${vt(a)},\\ \\overrightarrow{AC} = ${vt(b)}\\)` }),
      nSchritt(a, b, n, '\\overrightarrow{AB}', '\\overrightarrow{AC}'), flaeche(n, 'D', 'Wie groß ist der Flächeninhalt des Dreiecks?', 0.5, 'A_D'),
      zahl({ id: 'h', titel: 'Höhe', frage: 'Wie lang ist die Höhe \\(h_c\\) auf \\(\\overline{AB}\\)? Runde auf zwei Nachkommastellen.', label: 'h_c \\approx', soll: h, tipps: ['\\(A_D = \\frac{1}{2} \\cdot |\\overrightarrow{AB}| \\cdot h_c\\)', `\\(h_c = \\frac{|\\vec{n}|}{|\\overrightarrow{AB}|} = \\frac{\\sqrt{${dot(n, n)}}}{\\sqrt{${dot(a, a)}}}\\)`], loesung: `\\(h_c = \\frac{2 A_D}{|\\overrightarrow{AB}|} \\approx ${z(h, 2)}\\)` })],
    objekte: [oPunkt(A, 'A'), oPunkt(B, 'B'), oPunkt(C, 'C'), { art: 'dreieck', ecken: [A, B, C], farbe: LILA }] });
}

function spat(stufe) {
  const leicht = stufe === 'leicht';
  let a, b, c, n, s;
  do {
    if (leicht) { a = [zufall(1, 5), 0, 0]; b = [zufall(-3, 3), zufall(1, 5), 0]; c = [zufall(-3, 3), zufall(-3, 3), nichtNull(-4, 5)]; n = kreuz(a, b); }
    else ({ a, b, n } = paar());
    if (!leicht) c = H.zvek(-3, 4);
    s = dot(n, c);
  } while (s === 0 || Math.abs(s) > (leicht ? 100 : 60));
  const V = Math.abs(s);
  const sS = (id = 's') => zahl({ id, titel: 'Spatprodukt', frage: 'Berechne das Spatprodukt \\(\\vec{n} \\cdot \\vec{c}\\).', label: '\\vec{n} \\cdot \\vec{c} =', soll: s, tipps: ['Das ist ein Skalarprodukt: Das Ergebnis ist eine Zahl und darf negativ sein.', `\\(${rechnung(n, c)}\\)`], loesung: `\\(${rechnung(n, c)} = ${s}\\)` });
  const vol = (pyr) => {
    const soll = pyr ? V / 6 : V;
    return zahl({ id: 'V', titel: 'Volumen', frage: `${pyr ? 'Wie groß ist das Volumen der dreiseitigen Pyramide?' : 'Wie groß ist das Volumen des Spats?'}${Number.isInteger(soll) ? '' : ' Gib den Bruch an oder runde auf zwei Nachkommastellen.'}`, label: `V ${Number.isInteger(soll) ? '=' : '\\approx'}`, soll,
      tipps: [pyr ? '\\(V = \\frac{1}{6}|(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|\\)' : '\\(V = |(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|\\)', pyr ? `Betrag von \\(${s}\\), dann durch 6 teilen.` : 'Nimm den Betrag des Spatprodukts: Ein Volumen ist nie negativ.'],
      loesung: pyr ? `\\(V = \\frac{1}{6} \\cdot ${V} = ${H.bruch(V, 6)}${Number.isInteger(soll) ? '' : ` \\approx ${z(soll, 2)}`}\\)` : `\\(V = |${s}| = ${V}\\)`,
      falsch: pyr ? [{ werte: [V], hinweis: 'Das ist der ganze Spat. Die dreiseitige Pyramide hat ein Sechstel davon.' }, { werte: [V / 3], hinweis: 'Für die dreiseitige Pyramide ist es ein Sechstel, nicht ein Drittel.' }]
        : [{ werte: [s], hinweis: 'Ein Volumen ist nie negativ.' }, { werte: [V / 6], hinweis: 'Das wäre die dreiseitige Pyramide. Gefragt ist der Spat.' }] });
  };
  const obj = [oVektor(a, 'a'), oVektor(b, 'b', ROT), oVektor(c, 'c', GRUEN), oVektor(kurz(n), 'n', ORANGE, [0, 0, 0], 'n')];
  if (stufe !== 'schwer') {
    return aufgabe({ text: 'Die Vektoren \\(\\vec{a}\\), \\(\\vec{b}\\), \\(\\vec{c}\\) spannen einen Spat auf.', tex: [...ab(a, b), `\\vec{c} = ${vt(c)}`], schritte: [nSchritt(a, b, n), sS(), vol(false)], objekte: obj });
  }
  const A = H.zvek(-2, 2), B = add(A, a), C = add(A, b), D = add(A, c);
  return aufgabe({ text: 'Berechne das Volumen der Pyramide mit den Ecken \\(A, B, C, D\\).', tex: [P('A', A), P('B', B), P('C', C), P('D', D)],
    schritte: [
      H.schritt({ id: 'abc', titel: 'Kantenvektoren', frage: 'Berechne \\(\\vec{a} = \\overrightarrow{AB}\\), \\(\\vec{b} = \\overrightarrow{AC}\\) und \\(\\vec{c} = \\overrightarrow{AD}\\).', felder: [a, b, c].flatMap((v, j) => v.map((x, i) => ({ label: `${'abc'[j]}_${i + 1} =`, soll: x }))), tipps: ['Alle drei Vektoren starten in \\(A\\).', 'Spitze minus Fuß: \\(B - A\\), \\(C - A\\), \\(D - A\\).'], loesung: `\\(\\vec{a} = ${vt(a)},\\ \\vec{b} = ${vt(b)},\\ \\vec{c} = ${vt(c)}\\)` }),
      nSchritt(a, b, n), sS(), vol(true)],
    objekte: [oPunkt(A, 'A'), oPunkt(B, 'B'), oPunkt(C, 'C'), oPunkt(D, 'D'), { art: 'dreieck', ecken: [A, B, C], farbe: LILA }, { art: 'dreieck', ecken: [A, B, D], farbe: LILA }, { art: 'dreieck', ecken: [A, C, D], farbe: LILA }, { art: 'dreieck', ecken: [B, C, D], farbe: LILA }] });
}

const BAU = { kreuz: fAufgabe, parallelogramm, spat };
export function neueAufgabe(stufe, art) {
  const [a, s] = H.waehle(stufe, art, arten, ['kreuz', 'parallelogramm', 'spat']);
  return BAU[a](s);
}

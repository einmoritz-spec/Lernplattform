// Prüfungsteil 2: drei Pflichtaufgaben (12 + 6 + 6 BE) und Wahlaufgaben (je 8 BE), mit Taschenrechner und Tafelwerk.
// Alle Aufgaben sind eigene Aufgaben nach dem Muster der Abschlussprüfungen 2023 und 2024.
import * as S from '../trainer/koerper-skizzen.js';
import { Z, A, F, R, wahl, zufall, mischen, nichtNull, z, t, ein, gz, gt, eur, eurz, DEG, koordinaten, saeulen, tabelle, aufgabe } from './teile.js';

const rd = (v, n = 2) => +v.toFixed(n);
const pl = (b, v = '') => (b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${v && Math.abs(b) === 1 ? '' : z(Math.abs(b))}${v}`);
const R1 = ' Runde auf eine Nachkommastelle.', R2 = ' Runde auf zwei Nachkommastellen.';
const { svg, zug, linie, rechts, bogen, hilfe, text: wort } = S;

// ---------- Aufgabe 1: fünf kleine Aufgaben aus verschiedenen Gebieten ----------
export const STUECKE = {
  prozent: [ // 2 BE
    () => { const p = wahl([12, 15, 18, 22, 35]), g = wahl([249, 380, 525, 640, 899]); return [Z(2, 1, 'prozent', `Ein Fahrrad kostete bisher ${g} €. Der Preis wird um ${p} % gesenkt. Berechne den neuen Preis.`, [['=', g * (1 - p / 100), ein('€')]], `\\(${g} \\cdot ${z(1 - p / 100)} = ${eurz(g * (1 - p / 100))}\\) €`)]; },
    () => { const n = wahl([[84, 120], [135, 180], [221, 260], [153, 340]]); return [Z(2, 1, 'prozent', `Von ${n[1]} Jugendlichen einer Schule nehmen ${n[0]} an einer Arbeitsgemeinschaft teil. Wie viel Prozent sind das?`, [['p =', (100 * n[0]) / n[1], '\\,\\%']], `\\(\\frac{${n[0]}}{${n[1]}} = ${z(n[0] / n[1])} = ${z((100 * n[0]) / n[1])}\\,\\%\\)`)]; },
    () => { const p = wahl([4, 5, 8, 12]), g = wahl([250, 350, 450, 1200]), e = g * (1 + p / 100); return [Z(2, 2, 'prozent', `Nach einer Preiserhöhung um ${p} % kostet ein Fernseher ${eur(e)} €. Wie viel kostete er vorher?`, [['G =', g, ein('€')]], `\\(${eurz(e)} : ${z(1 + p / 100)} = ${g}\\) €`)]; },
    () => { const k = wahl([1200, 2500, 4000]), p = wahl([1.5, 2, 2.5, 3]), k2 = k * (1 + p / 100) ** 2; return [Z(2, 2, 'text-prozent', `Ein Guthaben von ${gt(k)} € wird zwei Jahre lang mit ${t(p)} % pro Jahr verzinst. Die Zinsen bleiben auf dem Konto. Wie hoch ist das Guthaben danach?${R2}`, [['K =', k2, ein('€')]], `\\(${gz(k)} \\cdot ${z(1 + p / 100, 3)}^2 \\approx ${eurz(k2)}\\) €`, { tol: 0.011 })]; },
  ],
  wachstum: [ // 3 BE
    () => { const a = wahl([3, 5, 20, 50]), x = zufall(4, 7), y = a * 2 ** x; return [Z(1, 1, 'wachstum', `Eine Bakterienkultur wächst nach der Gleichung \\(y = ${a} \\cdot 2^x\\) (x in Stunden, y in Tausend). Wie viele Tausend Bakterien sind es nach ${x} Stunden?`, [['y =', y]], `\\(${a} \\cdot 2^{${x}} = ${y}\\)`),
      Z(1, 2, 'wachstum', `Nach wie vielen Stunden sind es ${a * 2 ** 3} Tausend?`, [['x =', 3]], `\\(2^x = 8\\), also \\(x = 3\\)`),
      F(1, 2, 'wachstum', 'Welche Art von Wachstum liegt vor?', ['lineares Wachstum', 'exponentielles Wachstum'], 1, 'Exponentiell, denn die Anzahl verdoppelt sich in jeder Stunde.')]; },
    () => { const v = wahl([200, 400, 800]), q = wahl([[1.1, 10], [1.2, 20], [1.05, 5]]); const w = (n) => v * q[0] ** n; return [Z(2, 1, 'tabellenkalkulation', `Eine Tabellenkalkulation berechnet einen Bestand. In B3 steht die Formel <code>=B2*${t(q[0])}</code>, sie wird bis B4 nach unten gezogen. Welche Werte erscheinen in B3 und B4?${tabelle([['', 'A', 'B'], ['1', 'Jahr', 'Bestand'], ['2', '0', v], ['3', '1', ''], ['4', '2', '']])}`, [['B3 =', w(1)], ['B4 =', w(2)]], `\\(${v} \\cdot ${z(q[0])} = ${z(w(1))}\\); \\(${z(w(1))} \\cdot ${z(q[0])} = ${z(w(2))}\\)`),
      Z(1, 2, 'prozent', 'Um wie viel Prozent wächst der Bestand jedes Jahr?', [['p =', q[1], '\\,\\%']], `Mal \\(${z(q[0])}\\) bedeutet plus \\(${q[1]}\\,\\%\\).`)]; },
    () => { const a = wahl([12000, 18000, 24000]), p = wahl([15, 20, 25]), q = 1 - p / 100; return [Z(2, 2, 'wachstum', `Ein Auto kostet neu ${gt(a)} €. Jedes Jahr verliert es ${p} % des Werts, den es zu Beginn des Jahres hatte. Wie viel ist es nach 3 Jahren wert? Runde auf ganze Euro.`, [['=', a * q ** 3, ein('€')]], `\\(${gz(a)} \\cdot ${z(q)}^3 \\approx ${gz(a * q ** 3)}\\) €`, { tol: 1 }),
      A(1, 2, 'wachstum', 'Welche Gleichung beschreibt den Wert \\(y\\) nach \\(x\\) Jahren?', [`\\(y = ${gz(a)} \\cdot ${z(q)}^x\\)`, `\\(y = ${gz(a)} \\cdot ${z(p / 100)}^x\\)`, `\\(y = ${gz(a)} - ${p}x\\)`, `\\(y = ${gz(a)} \\cdot ${z(1 + p / 100)}^x\\)`])]; },
  ],
  zufall: [ // 2 BE
    () => { const r = zufall(3, 6), b = zufall(2, 5), n = r + b, P = (r * (r - 1)) / (n * (n - 1)); return [Z(2, 2, 'baumdiagramm', `In einem Beutel liegen ${r} rote und ${b} blaue Kugeln. Es werden zwei Kugeln nacheinander ohne Zurücklegen gezogen. Wie wahrscheinlich sind zwei rote Kugeln? Gib einen Bruch an oder runde auf drei Nachkommastellen.`, [['P =', P]], `\\(\\frac{${r}}{${n}} \\cdot \\frac{${r - 1}}{${n - 1}} = \\frac{${r * (r - 1)}}{${n * (n - 1)}} \\approx ${z(P, 3)}\\)`, { tol: 0.0012 })]; },
    () => { const n = wahl([8, 10, 12]), g = zufall(2, 4), P = 2 * (g / n) * (1 - g / n); return [Z(2, 2, 'baumdiagramm', `Ein Glücksrad hat ${n} gleich große Felder, ${g} davon sind Gewinnfelder. Es wird zweimal gedreht. Wie wahrscheinlich ist genau ein Gewinn? Gib einen Bruch an oder runde auf drei Nachkommastellen.`, [['P =', P]], `\\(2 \\cdot \\frac{${g}}{${n}} \\cdot \\frac{${n - g}}{${n}} \\approx ${z(P, 3)}\\)`, { tol: 0.0012 })]; },
    () => { const p = wahl([60, 70, 80, 90]), q = 1 - p / 100; return [Z(2, 2, 'baumdiagramm', `Mia trifft beim Elfmeter mit einer Wahrscheinlichkeit von ${p} %. Sie schießt zweimal. Wie wahrscheinlich trifft sie mindestens einmal? Gib das Ergebnis in Prozent an.`, [['P =', 100 * (1 - q * q), '\\,\\%']], `\\(1 - ${z(q)}^2 = ${z(1 - q * q)} = ${z(100 * (1 - q * q))}\\,\\%\\)`)]; },
  ],
  daten: [ // 2 BE
    () => { const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr']; let l; do l = tage.map(() => 10 * zufall(3, 19)); while (l.reduce((a, b) => a + b) % 5 || new Set(l).size < 4); const s = l.reduce((a, b) => a + b); return [Z(1, 1, 'diagramme', `Das Diagramm zeigt, wie viele Gäste ein Schwimmbad an fünf Tagen hatte. Wie viele Gäste waren es im Durchschnitt pro Tag?${saeulen(l, tage, { max: 200, schritt: 40, einheit: 'Gäste', label: `Säulendiagramm Gäste: ${tage.map((n, i) => `${n} ${l[i]}`).join(', ')}` })}`, [['\\bar{x} =', s / 5]], `\\(${s} : 5 = ${s / 5}\\)`, { tol: 2.1 }),
      Z(1, 1, 'abweichung', 'Wie groß ist die Spannweite?', [['w =', Math.max(...l) - Math.min(...l)]], `\\(${Math.max(...l)} - ${Math.min(...l)} = ${Math.max(...l) - Math.min(...l)}\\)`, { tol: 5 })]; },
    () => { let h; do h = [zufall(1, 4), zufall(4, 8), zufall(5, 9), zufall(2, 6), zufall(0, 3)]; while (h.reduce((a, b) => a + b) % 5); const n = h.reduce((a, b) => a + b), s = h.reduce((a, b, i) => a + b * (i + 1), 0); return [Z(2, 2, 'abweichung', `Notenspiegel einer Mathearbeit. Berechne den Notendurchschnitt.${R2}${tabelle([['Note', 1, 2, 3, 4, 5], ['Anzahl', ...h]])}`, [['\\bar{x} =', s / n]], `\\(${s} : ${n} \\approx ${z(s / n)}\\)`)]; },
    () => { const m = zufall(150, 170), l = [m - 9, m - 4, m, m + 5, m + 8]; return [Z(1, 1, 'abweichung', `Fünf Jugendliche sind \\(${mischen(l).join(';\\ ')}\\) cm groß. Berechne das arithmetische Mittel.`, [['\\bar{x} =', m, ein('cm')]], `\\(${5 * m} : 5 = ${m}\\) cm`),
      Z(1, 2, 'abweichung', 'Wie groß ist die mittlere absolute Abweichung vom Mittelwert?', [['d =', 5.2, ein('cm')]], '\\((9 + 4 + 0 + 5 + 8) : 5 = 5{,}2\\) cm')]; },
  ],
  geometrie: [ // 3 BE
    () => { const d = nichtNull(-3, 3), k = wahl([1, 4]), e2 = -k; return [Z(1, 1, 'normalparabeln', `Gegeben ist die Funktion \\(y = (x${pl(-d)})^2${pl(e2)}\\). Gib den Scheitelpunkt an.`, [['x_S =', d], ['y_S =', e2]], `\\(S(${d} \\mid ${e2})\\)`),
      Z(2, 2, 'normalparabeln', 'Berechne die Nullstellen. Gib zuerst den kleineren Wert an.', [['x_1 =', d - Math.sqrt(k)], ['x_2 =', d + Math.sqrt(k)]], `\\((x${pl(-d)})^2 = ${k}\\), also \\(x_1 = ${d - Math.sqrt(k)}\\), \\(x_2 = ${d + Math.sqrt(k)}\\)`)]; },
    () => { const M = wahl([200, 250, 500]), a = wahl([4, 5, 6]), b = wahl([3, 3.5, 4.5]), A0 = (a * M) / 100, B0 = (b * M) / 100; return [Z(1, 1, 'massstab', `Ein rechteckiger Raum ist im Plan (Maßstab \\(1 : ${M}\\)) ${t(a)} cm lang und ${t(b)} cm breit. Wie lang und wie breit ist er in Wirklichkeit?`, [['a =', A0, ein('m')], ['b =', B0, ein('m')]], `\\(a = ${z(A0)}\\) m, \\(b = ${z(B0)}\\) m`),
      Z(2, 2, 'flaechen56', `Der Boden wird gefliest. 1 m² kostet 32 €. Berechne die Kosten.`, [['=', A0 * B0 * 32, ein('€')]], `\\(${z(A0)} \\cdot ${z(B0)} \\cdot 32 = ${eurz(A0 * B0 * 32)}\\) €`, { tol: 0.6 })]; },
    () => { const a = wahl([6, 8, 10, 12]), h = wahl([5, 7, 9, 11]), V = (a * a * h) / 3; return [Z(1, 1, 'koerper', `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Berechne das Volumen.`, [['V =', V, '\\text{ cm}^3']], `\\(\\frac{1}{3} \\cdot ${a}^2 \\cdot ${h} ${Number.isInteger(V) ? '=' : '\\approx'} ${z(V)}\\,\\text{cm}^3\\)`, { tol: 0.06 }),
      Z(2, 2, 'koerperdarstellung', 'Die Pyramide soll im Schrägbild gezeichnet werden (45°, nach hinten halb so lang). Wie lang zeichnest du die vordere Grundkante \\(a\\), eine Kante \\(b\\) nach hinten und die Höhe \\(h\\)?', [['a =', a, ein('cm')], ['b =', a / 2, ein('cm')], ['h =', h, ein('cm')]], `vorn ${a} cm, nach hinten ${a / 2} cm, Höhe ${h} cm`)]; },
    () => { const r = wahl([3, 4, 5, 6]), h = wahl([10, 12, 15]), V = Math.PI * r * r * h; return [Z(1, 1, 'koerper78', `Eine zylinderförmige Dose hat den Radius ${r} cm und die Höhe ${h} cm. Berechne das Volumen.${R1}`, [['V =', V, '\\text{ cm}^3']], `\\(\\pi \\cdot ${r}^2 \\cdot ${h} \\approx ${z(V, 1)}\\,\\text{cm}^3\\)`, { tol: V * 0.001 }),
      Z(2, 2, 'koerper78', `Wie viel Blech wird mindestens für die geschlossene Dose gebraucht?${R1}`, [['O =', 2 * Math.PI * r * (r + h), '\\text{ cm}^2']], `\\(2\\pi \\cdot ${r}^2 + 2\\pi \\cdot ${r} \\cdot ${h} \\approx ${z(2 * Math.PI * r * (r + h), 1)}\\,\\text{cm}^2\\)`, { tol: 2 * Math.PI * r * (r + h) * 0.001 })]; },
  ],
};
export const aufgabe1 = () => aufgabe('Bearbeite die Teilaufgaben. Sie gehören nicht zusammen.', ['prozent', 'wachstum', 'zufall', 'daten', 'geometrie'].flatMap((k) => wahl(STUECKE[k])()));

// ---------- Pflichtaufgaben mit 6 BE ----------
function quadratisch() {
  let a, b; do { a = nichtNull(-4, 2); b = nichtNull(-1, 5); } while (b - a < 2 || (a + b) % 2 || b - a > 6 || a + b === 0);
  const p = -(a + b), q = a * b, xs = (a + b) / 2, ys = xs * xs + p * xs + q, x0 = b + 1, y0 = x0 * x0 + p * x0 + q;
  const falsch = Math.random() < 0.5 ? 1 : 0;
  return aufgabe(`Gegeben ist die Funktion mit der Gleichung \\(y = x^2${pl(p, 'x')}${pl(q)}\\).`, [
    Z(2, 1, 'normalparabeln', 'Berechne die Nullstellen. Gib zuerst den kleineren Wert an.', [['x_1 =', a], ['x_2 =', b]], `\\(x_{1,2} = ${z(xs)} \\pm \\sqrt{${z(-ys)}}\\), also \\(x_1 = ${a}\\), \\(x_2 = ${b}\\)`),
    Z(2, 2, 'normalparabeln', 'Bestimme den Scheitelpunkt.', [['x_S =', xs], ['y_S =', ys]], `\\(x_S = -\\frac{p}{2} = ${xs}\\), \\(y_S = ${ys}\\), also \\(S(${xs} \\mid ${ys})\\)`),
    F(1, 2, 'normalparabeln', `Liegt der Punkt \\(P(${x0} \\mid ${y0 + falsch})\\) auf dem Graphen?`, ['ja', 'nein'], falsch, `Für \\(x = ${x0}\\) ist \\(y = ${y0}\\), also ${falsch ? 'nein' : 'ja'}.`),
    F(1, 2, 'normalparabeln', `Für welche \\(x\\) steigt der Graph?`, [`\\(x > ${xs}\\)`, `\\(x < ${xs}\\)`, `\\(x > 0\\)`, 'für alle \\(x\\)'].filter((v, i, l) => l.indexOf(v) === i), 0, `Rechts vom Scheitelpunkt, also für \\(x > ${xs}\\).`),
  ]);
}
function trapez() {
  const c = wahl([4, 5, 6]), h = wahl([4, 5, 6]), al = wahl([48, 52, 58, 63]), x = h / Math.tan(al * DEG), a = rd(c + x + 0, 1), x1 = a - c, alpha = Math.atan(h / x1) / DEG, b = Math.hypot(h, x1);
  const bild = svg([zug([[0, 0], [a, 0], [c, h], [0, h]], { zu: true, fuell: '#dbeafe' }), rechts([0, 0], [a, 0], [0, h]), rechts([0, h], [c, h], [0, 0]), bogen([a, 0], [c, h], [0, 0], 'β'), hilfe([c, 0], [c, h]), wort([a / 2, 0], `${t(a)} cm`, { dy: 14 }), wort([c / 2, h], `${c} cm`, { dy: -9 }), wort([0, h / 2], `${h} cm`, { dx: -6, anker: 'end' }), wort([(a + c) / 2, h / 2], 'b', { dx: 9, anker: 'start' })], { label: `Rechtwinkliges Trapez mit den parallelen Seiten ${t(a)} cm und ${c} cm und der Höhe ${h} cm`, breite: 250, hoehe: 180 });
  const u = a + b + c + h;
  return aufgabe(`Das Bild zeigt ein rechtwinkliges Trapez (nicht maßstäblich).${bild}`, [
    Z(1, 1, 'vierecke', 'Berechne den Flächeninhalt.', [['A =', ((a + c) * h) / 2, '\\text{ cm}^2']], `\\(\\frac{${z(a)} + ${c}}{2} \\cdot ${h} = ${z(((a + c) * h) / 2)}\\,\\text{cm}^2\\)`, { tol: 0.06 }),
    Z(2, 2, 'pythagoras', `Berechne die Länge der Seite \\(b\\).${R1}`, [['b \\approx', b, ein('cm')]], `\\(b = \\sqrt{${h}^2 + ${z(x1)}^2} \\approx ${z(b, 1)}\\) cm`, { tol: 0.06 }),
    Z(2, 2, 'trigonometrie', `Berechne die Größe des Winkels \\(\\beta\\).${R1}`, [['\\beta \\approx', alpha, '^\\circ']], `\\(\\tan\\beta = \\frac{${h}}{${z(x1)}}\\), also \\(\\beta \\approx ${z(alpha, 1)}^\\circ\\)`, { tol: 0.6 }),
    Z(1, 1, 'vierecke', `Berechne den Umfang.${R1}`, [['u \\approx', u, ein('cm')]], `\\(${z(a)} + ${z(b, 1)} + ${c} + ${h} \\approx ${z(u, 1)}\\) cm`, { tol: 0.11 }),
  ]);
}
function schatten() {
  const st = wahl([1.5, 1.6, 1.8, 2]), h = zufall(8, 20), al = zufall(32, 58), s1 = rd(st / Math.tan(al * DEG), 1), s2 = rd((h / st) * s1, 1), H = (s2 / s1) * st, w = Math.atan(st / s1) / DEG, L = Math.hypot(st, s1);
  const bild = svg([linie([-1, 0], [12, 0]), linie([0, 0], [0, 5.4], { breite: 3 }), linie([0, 5.4], [10, 0], { farbe: '#d97706', strich: true }), linie([6.3, 0], [6.3, 2], { breite: 3 }), rechts([0, 0], [10, 0], [0, 5]), rechts([6.3, 0], [10, 0], [6.3, 2]), bogen([10, 0], [0, 5.4], [0, 0], 'α'), wort([0, 2.7], 'h', { dx: -7, anker: 'end' }), wort([6.3, 1], `${t(st)} m`, { dx: -5, anker: 'end' }), wort([8.1, 0], `${t(s1)} m`, { dy: 14 }), linie([0, -1.5], [10, -1.5], { farbe: '#64748b', breite: 1 }), wort([5, -1.5], `${t(s2)} m`, { dy: 13 })], { label: `Baum und Person werfen Schatten, die am selben Punkt enden: Person ${t(st)} m mit Schatten ${t(s1)} m, Baum mit Schatten ${t(s2)} m`, breite: 290, hoehe: 200 });
  return aufgabe(`Eine ${t(st)} m große Person steht so, dass ihr Schatten genau dort endet, wo auch der Schatten eines Baums endet (Skizze nicht maßstäblich).${bild}`, [
    A(1, 2, 'aehnliche-dreiecke', 'Warum sind die beiden Dreiecke zueinander ähnlich?', ['Sie stimmen in zwei Winkeln überein.', 'Sie haben gleich lange Seiten.', 'Sie haben denselben Flächeninhalt.'], 'Beide haben einen rechten Winkel und den gemeinsamen Winkel \\(\\alpha\\).'),
    Z(2, 2, 'aehnliche-dreiecke', `Berechne die Höhe \\(h\\) des Baums.${R1}`, [['h \\approx', H, ein('m')]], `\\(h = ${z(st)} \\cdot \\frac{${z(s2)}}{${z(s1)}} \\approx ${z(H, 1)}\\) m`, { tol: 0.06 }),
    Z(2, 2, 'trigonometrie', `Unter welchem Winkel \\(\\alpha\\) treffen die Sonnenstrahlen auf den Boden?${R1}`, [['\\alpha \\approx', w, '^\\circ']], `\\(\\tan\\alpha = \\frac{${z(st)}}{${z(s1)}}\\), also \\(\\alpha \\approx ${z(w, 1)}^\\circ\\)`, { tol: 0.6 }),
    Z(1, 1, 'pythagoras', `Wie weit ist es vom Kopf der Person bis zum Ende ihres Schattens?${R1}`, [['s \\approx', L, ein('m')]], `\\(\\sqrt{${z(st)}^2 + ${z(s1)}^2} \\approx ${z(L, 1)}\\) m`, { tol: 0.06 }),
  ]);
}
function gluecksrad() {
  const n = wahl([10, 12, 20]), r = wahl(n === 10 ? [2, 3, 4] : n === 12 ? [3, 4, 5] : [4, 6, 7]), b = n - r, p = r / n, q = b / n, m = wahl([200, 300, 500]);
  const g1 = 2 * p * q, zw = p * p;
  return aufgabe(`Auf dem Schulfest gibt es ein Glücksrad mit ${n} gleich großen Feldern. ${r} Felder sind rot, die anderen sind blau. Für ein Spiel wird das Rad zweimal gedreht. Man gewinnt, wenn beide Male Rot erscheint.`, [
    Z(1, 1, 'laplace', 'Wie wahrscheinlich ist Rot bei einer Drehung?', [['P =', p]], `\\(\\frac{${r}}{${n}} \\approx ${z(p, 3)}\\)`, { tol: 0.0012 }),
    Z(2, 1, 'baumdiagramm', 'Wie wahrscheinlich ist ein Gewinn? Runde auf drei Nachkommastellen oder gib einen Bruch an.', [['P =', zw]], `\\(\\frac{${r}}{${n}} \\cdot \\frac{${r}}{${n}} \\approx ${z(zw, 3)}\\)`, { tol: 0.0012 }),
    Z(2, 2, 'baumdiagramm', 'Wie wahrscheinlich erscheint genau einmal Rot?', [['P =', g1]], `\\(2 \\cdot \\frac{${r}}{${n}} \\cdot \\frac{${b}}{${n}} \\approx ${z(g1, 3)}\\)`, { tol: 0.0012 }),
    Z(1, 2, 'haeufigkeiten', `Es werden ${m} Spiele gespielt. Mit wie vielen Gewinnen kann man ungefähr rechnen? Runde auf eine ganze Zahl.`, [['\\text{Gewinne} \\approx', Math.round(m * zw)]], `\\(${m} \\cdot ${z(zw, 3)} \\approx ${Math.round(m * zw)}\\)`, { tol: 1.01 }),
  ]);
}
function koordinatenDreieck() {
  const [B, C] = wahl([[[4, 0], [4, 3]], [[3, 0], [3, 4]], [[4, 0], [4, 4]], [[5, 0], [5, 3]]]), dx = zufall(-5, -1), dy = zufall(-4, 0);
  const a = [dx, dy], b = [B[0] + dx, dy], c = [C[0] + dx, C[1] + dy], k = B[0], h = C[1], s = Math.hypot(k, h), al = Math.atan(h / k) / DEG;
  const P = (n, v) => `\\(${n}(${v[0]} \\mid ${v[1]})\\)`;
  return aufgabe(`Das Dreieck ABC liegt im Koordinatensystem (1 Einheit entspricht 1 cm).${koordinaten({ x0: -6, x1: 6, y0: -5, y1: 5, vieleck: [a, b, c], punkte: [[...a, 'A'], [...b, 'B'], [...c, 'C']], label: `Dreieck mit A(${a}), B(${b}), C(${c})` })}`, [
    Z(1, 1, 'koordinaten', 'Gib die Koordinaten von \\(C\\) an.', [['x =', c[0]], ['y =', c[1]]], P('C', c)),
    Z(1, 1, 'dreiecke', 'Berechne den Flächeninhalt des Dreiecks.', [['A =', (k * h) / 2, '\\text{ cm}^2']], `\\(\\frac{${k} \\cdot ${h}}{2} = ${z((k * h) / 2)}\\,\\text{cm}^2\\)`),
    Z(1, 1, 'pythagoras', `Berechne die Länge der Seite \\(\\overline{AC}\\).${R1}`, [['\\overline{AC} \\approx', s, ein('cm')]], `\\(\\sqrt{${k}^2 + ${h}^2} ${Number.isInteger(s) ? '=' : '\\approx'} ${z(s, 1)}\\) cm`, { tol: 0.06 }),
    Z(1, 2, 'trigonometrie', `Berechne den Winkel \\(\\alpha\\) bei \\(A\\).${R1}`, [['\\alpha \\approx', al, '^\\circ']], `\\(\\tan\\alpha = \\frac{${h}}{${k}}\\), also \\(\\alpha \\approx ${z(al, 1)}^\\circ\\)`, { tol: 0.15 }),
    Z(1, 2, 'geradengleichung', 'Die Punkte \\(A\\) und \\(C\\) liegen auf einer Geraden \\(y = mx + n\\). Berechne den Anstieg \\(m\\).', [['m =', h / k]], `\\(m = \\frac{${h}}{${k}} ${z(h / k) === String(h / k).replace('.', '{,}') ? '=' : '\\approx'} ${z(h / k)}\\)`),
    A(1, 2, 'kreiswinkel', 'Welcher Punkt ist der Mittelpunkt des Umkreises?', ['der Mittelpunkt der Seite \\(\\overline{AC}\\)', 'der Punkt \\(B\\)', 'der Mittelpunkt der Seite \\(\\overline{AB}\\)'], 'Nach dem Satz des Thales liegt \\(B\\) auf dem Kreis über \\(\\overline{AC}\\), weil dort ein rechter Winkel ist.'),
  ]);
}
function kerze() {
  const r = wahl([3, 4, 5]), h1 = wahl([8, 10, 12]), h2 = wahl([4, 5, 6]), Vz = Math.PI * r * r * h1, Vk = (Math.PI * r * r * h2) / 3, V = Vz + Vk, dichte = 0.9, s = Math.hypot(r, h2);
  return aufgabe(`Eine Kerze besteht aus einem Zylinder mit aufgesetztem Kegel. Der Radius ist ${r} cm, der Zylinder ist ${h1} cm hoch, der Kegel ${h2} cm.${S.turm({ r, h: h1, hk: h2, tr: `${r} cm`, th: `${h1} cm`, thk: `${h2} cm`, label: `Zylinder mit aufgesetztem Kegel, Radius ${r} cm, Höhen ${h1} cm und ${h2} cm` })}`, [
    Z(3, 2, 'koerper', `Berechne das Volumen der Kerze.${R1}`, [['V \\approx', V, '\\text{ cm}^3']], `Zylinder: \\(${z(Vz, 1)}\\), Kegel: \\(${z(Vk, 1)}\\), zusammen \\(${z(V, 1)}\\,\\text{cm}^3\\)`, { tol: V * 0.002 }),
    Z(1, 1, 'koerper', '1 cm³ Wachs wiegt 0,9 g. Wie schwer ist die Kerze? Runde auf ganze Gramm.', [['m \\approx', V * dichte, ein('g')]], `\\(${z(V, 1)} \\cdot 0{,}9 \\approx ${z(V * dichte, 0)}\\) g`, { tol: 1.6 }),
    Z(1, 2, 'koerper', `Wie lang ist die Mantellinie \\(s\\) des Kegels?${R1}`, [['s \\approx', s, ein('cm')]], `\\(s = \\sqrt{${r}^2 + ${h2}^2} \\approx ${z(s, 1)}\\) cm`, { tol: 0.06 }),
    Z(1, 2, 'koerper', 'Wie groß ist die Mantelfläche des Kegels? Runde auf ganze Quadratzentimeter.', [['M \\approx', Math.PI * r * s, '\\text{ cm}^2']], `\\(M = \\pi \\cdot r \\cdot s \\approx ${z(Math.PI * r * s, 0)}\\,\\text{cm}^2\\)`, { tol: 1.3 }),
  ]);
}
function lgsKino() {
  const e = wahl([8, 9, 10]), k = wahl([5, 6]), x = zufall(20, 60), y = zufall(15, 50), n = x + y, s = e * x + k * y;
  return aufgabe(`Für eine Theateraufführung wurden ${n} Karten verkauft. Karten für Erwachsene kosten ${e} €, für Jugendliche ${k} €. Insgesamt wurden ${s} € eingenommen. \\(x\\) ist die Anzahl der Erwachsenen, \\(y\\) die Anzahl der Jugendlichen.`, [
    A(2, 2, 'text-lgs2', 'Welches Gleichungssystem passt?', [`\\(x + y = ${n}\\) und \\(${e}x + ${k}y = ${s}\\)`, `\\(x + y = ${s}\\) und \\(${e}x + ${k}y = ${n}\\)`, `\\(x + y = ${n}\\) und \\(${k}x + ${e}y = ${s}\\)`, `\\(x - y = ${n}\\) und \\(${e}x + ${k}y = ${s}\\)`], `Anzahl: \\(x + y = ${n}\\), Einnahmen: \\(${e}x + ${k}y = ${s}\\)`),
    Z(3, 2, 'einsetzungsverfahren', 'Löse das Gleichungssystem.', [['x =', x], ['y =', y]], `\\(y = ${n} - x\\) einsetzen: \\(${e}x + ${k}(${n} - x) = ${s} \\Rightarrow ${e - k}x = ${s - k * n}\\), also \\(x = ${x}\\), \\(y = ${y}\\)`),
    Z(1, 1, 'prozent', 'Wie viel Prozent der Karten gingen an Jugendliche? Runde auf ganze Prozent.', [['p \\approx', (100 * y) / n, '\\,\\%']], `\\(\\frac{${y}}{${n}} \\approx ${z((100 * y) / n, 0)}\\,\\%\\)`, { tol: 0.51 }),
  ]);
}

// ---------- Wahlaufgaben mit 8 BE ----------
function tarife() {
  const g1 = wahl([10, 12, 15]), p1 = wahl([0.2, 0.25, 0.3]), p2 = p1 + wahl([0.1, 0.2, 0.15]), S0 = wahl([20, 40, 60, 80]), g2 = rd(g1 + (p1 - p2) * S0, 2);
  if (g2 < 0 || (g1 - g2) / (p2 - p1) !== S0 && Math.abs((g1 - g2) / (p2 - p1) - S0) > 1e-6) return tarife();
  const x = S0 * 2 + 10, k1 = g1 + p1 * x, k2 = g2 + p2 * x, B = 40, xb = Math.floor((B - g1) / p1 + 1e-9);
  return aufgabe(`Zwei Verleiher vermieten E-Roller. Verleih A nimmt ${eur(g1)} € Grundgebühr und ${eur(p1)} € je gefahrenen Kilometer. Verleih B nimmt ${eur(g2)} € Grundgebühr und ${eur(p2)} € je Kilometer.`, [
    A(1, 1, 'text-lineare-funktionen', 'Welche Gleichung beschreibt die Kosten \\(y\\) bei Verleih A für \\(x\\) Kilometer?', [`\\(y = ${z(p1)}x + ${z(g1)}\\)`, `\\(y = ${z(g1)}x + ${z(p1)}\\)`, `\\(y = ${z(g1 + p1)}x\\)`], 'Preis je Kilometer mal \\(x\\) plus Grundgebühr'),
    Z(2, 1, 'text-lineare-funktionen', `Berechne die Kosten bei beiden Verleihern für ${x} km.`, [['A:', k1, ein('€')], ['B:', k2, ein('€')]], `A: \\(${eurz(k1)}\\) €, B: \\(${eurz(k2)}\\) €`),
    Z(3, 2, 'einsetzungsverfahren', 'Bei welcher Strecke kosten beide gleich viel, und wie hoch sind dann die Kosten?', [['x =', S0, ein('km')], ['y =', g1 + p1 * S0, ein('€')]], `\\(${z(p1)}x + ${z(g1)} = ${z(p2)}x + ${z(g2)}\\), also \\(x = ${S0}\\), \\(y = ${eurz(g1 + p1 * S0)}\\)`),
    F(1, 2, 'text-lineare-funktionen', `Jana will ${S0 + 25} km fahren. Welcher Verleih ist günstiger?`, ['Verleih A', 'Verleih B'], 0, `Ab ${S0} km ist A günstiger, weil der Preis je Kilometer kleiner ist.`),
    Z(1, 2, 'text-lineare-funktionen', `Wie viele ganze Kilometer kann man bei Verleih A für höchstens ${B} € fahren?`, [['x =', xb, ein('km')]], `\\((${B} - ${z(g1)}) : ${z(p1)} \\approx ${z((B - g1) / p1)}\\), also ${xb} km`),
  ]);
}
function gartenhaus() {
  const b = wahl([3, 4, 5]), l = b + wahl([1, 2]), h = wahl([2, 2.2, 2.5]), d = wahl([1.2, 1.5, 1.8]), s = Math.hypot(b / 2, d), al = Math.atan(d / (b / 2)) / DEG, G = b * h + (b * d) / 2, V = G * l, D = 2 * s * l, r = rd(s, 2);
  const T = l * 0.5 * 0.7, bild = svg([zug([[0, 0], [b, 0], [b, h], [b / 2, h + d], [0, h]], { zu: true, fuell: '#dbeafe' }), zug([[b, 0], [b + T, T], [b + T, h + T], [b, h]], { zu: true, fuell: '#eff6ff' }), zug([[b, h], [b + T, h + T], [b / 2 + T, h + d + T], [b / 2, h + d]], { zu: true, fuell: '#bfdbfe' }), hilfe([0, h], [b, h]), hilfe([b / 2, h], [b / 2, h + d]), wort([b / 2, 0], `${t(b)} m`, { dy: 14 }), wort([0, h / 2], `${t(h)} m`, { dx: -6, anker: 'end' }), wort([b + T / 2, T / 2], `${t(l)} m`, { dx: 9, dy: 9, anker: 'start' }), wort([b / 2, h + d / 3], `${t(d)} m`, { dx: 5, anker: 'start', groesse: 12 }), wort([b * 0.22, h + d * 0.55], 's', { dx: -5, dy: -4, anker: 'end' })], { label: `Gartenhaus als Prisma: Breite ${t(b)} m, Länge ${t(l)} m, Wandhöhe ${t(h)} m, Dachhöhe ${t(d)} m`, breite: 290, hoehe: 200 });
  return aufgabe(`Ein Gartenhaus hat die Form eines Prismas (Skizze nicht maßstäblich).${bild}`, [
    Z(2, 1, 'flaechen56', 'Berechne den Flächeninhalt der Vorderseite.', [['A =', G, '\\text{ m}^2']], `Rechteck \\(${z(b * h)}\\), Dreieck \\(${z((b * d) / 2)}\\), zusammen \\(${z(G)}\\,\\text{m}^2\\)`, { tol: 0.06 }),
    Z(1, 1, 'koerper78', `Berechne das Volumen des Gartenhauses.${R1}`, [['V =', V, '\\text{ m}^3']], `\\(${z(G)} \\cdot ${l} = ${z(V)}\\,\\text{m}^3\\)`, { tol: 0.11 }),
    Z(2, 2, 'text-pythagoras', `Berechne die Länge \\(s\\) der Dachschräge.${R2}`, [['s \\approx', s, ein('m')]], `\\(s = \\sqrt{${z(b / 2)}^2 + ${z(d)}^2} \\approx ${z(s)}\\) m`, { tol: 0.011 }),
    Z(1, 2, 'text-trigonometrie', `Welchen Neigungswinkel hat das Dach?${R1}`, [['\\alpha \\approx', al, '^\\circ']], `\\(\\tan\\alpha = \\frac{${z(d)}}{${z(b / 2)}}\\), also \\(\\alpha \\approx ${z(al, 1)}^\\circ\\)`, { tol: 0.3 }),
    Z(2, 2, 'prozent', `Das ganze Dach (beide Seiten) wird mit Dachpappe belegt. Für Verschnitt werden 10 % mehr gekauft. Wie viele Quadratmeter sind das?${R1}`, [['=', D * 1.1, '\\text{ m}^2']], `\\(2 \\cdot ${z(r)} \\cdot ${l} \\cdot 1{,}1 \\approx ${z(D * 1.1, 1)}\\,\\text{m}^2\\)`, { tol: 0.16 }),
  ]);
}
function strom() {
  const anteile = wahl([[40, 25, 20, 15], [35, 30, 20, 15], [45, 20, 25, 10], [30, 35, 20, 15]]), n = wahl([3200, 3600, 4000, 2800]), p = wahl([0.3, 0.32, 0.35]), sp = wahl([10, 15, 20]), namen = ['Küche', 'Technik', 'Licht', 'Sonstiges'];
  const ko = n * p, neu = n * (1 - sp / 100), w = anteile[1] * 3.6;
  return aufgabe(`Eine Familie verbraucht im Jahr ${gt(n)} kWh Strom. Das Diagramm zeigt, wofür (Angaben erfunden).${saeulen(anteile, namen, { max: 50, schritt: 10, einheit: 'Prozent', label: `Stromverbrauch in Prozent: ${namen.map((x, i) => `${x} ${anteile[i]}`).join(', ')}` })}`, [
    Z(1, 1, 'prozent', 'Wie viele Kilowattstunden entfallen auf die Küche?', [['=', (n * anteile[0]) / 100, ein('kWh')]], `\\(${gz(n)} \\cdot ${z(anteile[0] / 100)} = ${gz((n * anteile[0]) / 100)}\\) kWh`),
    Z(1, 1, 'dezimal', `Eine Kilowattstunde kostet ${eur(p)} €. Wie viel kostet der Strom im Jahr?`, [['=', ko, ein('€')]], `\\(${gz(n)} \\cdot ${eurz(p)} = ${z(ko)}\\) €`),
    Z(2, 2, 'kreisdiagramm', 'Die Angaben sollen als Kreisdiagramm gezeichnet werden. Wie groß ist der Winkel für „Technik“?', [['=', w, '^\\circ']], `\\(360^\\circ \\cdot ${z(anteile[1] / 100)} = ${z(w)}^\\circ\\)`),
    Z(2, 2, 'prozent', `Mit sparsameren Geräten sinkt der Verbrauch um ${sp} %. Wie hoch sind dann die Stromkosten im Jahr?`, [['=', neu * p, ein('€')]], `\\(${z(ko)} \\cdot ${z(1 - sp / 100)} = ${eurz(neu * p)}\\) €`, { tol: 0.06 }),
    Z(1, 2, 'text-lineare-funktionen', `Die neuen Geräte kosten 840 €. Nach wie vielen Jahren haben sie sich gelohnt? Runde auf ganze Jahre auf.`, [['=', Math.ceil(840 / (ko - neu * p) - 1e-9), ein('Jahre')]], `Ersparnis im Jahr \\(${eurz(ko - neu * p)}\\) €, \\(840 : ${eurz(ko - neu * p)} \\approx ${z(840 / (ko - neu * p), 1)}\\), also ${Math.ceil(840 / (ko - neu * p) - 1e-9)} Jahre`),
    A(1, 3, 'diagramme', 'Welches Diagramm zeigt am besten, wie sich der Verbrauch über zehn Jahre verändert?', ['Liniendiagramm', 'Kreisdiagramm', 'Strichliste'], 'Ein Liniendiagramm zeigt eine Entwicklung über die Zeit.'),
  ]);
}
function rechteck() {
  const b = zufall(6, 14), d = wahl([4, 6, 8]), a = b + d, A0 = a * b, w = wahl([1, 1.5, 2]), pfl = (a + 2 * w) * (b + 2 * w) - A0, di = Math.hypot(a, b);
  return aufgabe(`Ein rechteckiges Beet ist ${d} m länger als breit. Sein Flächeninhalt beträgt ${A0} m². \\(x\\) ist die Breite in Metern.`, [
    A(2, 2, 'quadratische-gleichungen', 'Welche Gleichung passt?', [`\\(x^2 + ${d}x - ${A0} = 0\\)`, `\\(x^2 - ${d}x - ${A0} = 0\\)`, `\\(x^2 + ${d}x + ${A0} = 0\\)`, `\\(2x + ${d} = ${A0}\\)`], `\\(x \\cdot (x + ${d}) = ${A0}\\), umgestellt \\(x^2 + ${d}x - ${A0} = 0\\)`),
    Z(3, 2, 'quadratische-gleichungen', 'Löse die Gleichung. Wie groß sind die Breite \\(b\\) und die Länge \\(l\\) des Beets?', [['b =', b, ein('m')], ['l =', a, ein('m')]], `\\(x_{1,2} = -${d / 2} \\pm \\sqrt{${(d * d) / 4 + A0}}\\), also \\(x_1 = ${b}\\) (und \\(x_2 = ${-a}\\), entfällt). Länge \\(${a}\\) m`),
    Z(1, 1, 'pythagoras', `Wie lang ist die Diagonale des Beets?${R1}`, [['e \\approx', di, ein('m')]], `\\(\\sqrt{${a}^2 + ${b}^2} \\approx ${z(di, 1)}\\) m`, { tol: 0.06 }),
    Z(2, 3, 'flaechen56', `Rund um das Beet wird ein ${t(w)} m breiter Weg gepflastert. Wie groß ist die Fläche des Wegs?`, [['A =', pfl, '\\text{ m}^2']], `\\(${z(a + 2 * w)} \\cdot ${z(b + 2 * w)} - ${A0} = ${z(pfl)}\\,\\text{m}^2\\)`),
  ]);
}
function pyramide() {
  const a = wahl([24, 30, 36, 40]), h = wahl([16, 18, 20, 24]), hs = Math.hypot(a / 2, h), V = (a * a * h) / 3, M = 2 * a * hs, al = Math.atan(h / (a / 2)) / DEG;
  return aufgabe(`Ein Museum hat die Form einer quadratischen Pyramide aus Glas. Die Grundkante ist ${a} m lang, die Höhe beträgt ${h} m.${S.pyramide({ a, h, ta: `${a} m`, th: `${h} m`, label: `Quadratische Pyramide, Grundkante ${a} m, Höhe ${h} m` })}`, [
    Z(2, 1, 'koerper', 'Berechne das Volumen.', [['V =', V, '\\text{ m}^3']], `\\(\\frac{1}{3} \\cdot ${a}^2 \\cdot ${h} = ${gz(V)}\\,\\text{m}^3\\)`, { tol: 0.6 }),
    Z(2, 2, 'text-pythagoras', `Berechne die Höhe \\(h_s\\) einer Seitenfläche.${R1}`, [['h_s \\approx', hs, ein('m')]], `\\(h_s = \\sqrt{${h}^2 + ${a / 2}^2} \\approx ${z(hs, 1)}\\) m`, { tol: 0.06 }),
    Z(2, 2, 'koerper', 'Wie viele Quadratmeter Glas hat die Außenfläche (ohne Boden)? Runde auf ganze Quadratmeter.', [['M \\approx', M, '\\text{ m}^2']], `\\(4 \\cdot \\frac{${a} \\cdot ${z(hs, 1)}}{2} \\approx ${gz(M)}\\,\\text{m}^2\\)`, { tol: a * 0.13 }),
    Z(1, 2, 'text-trigonometrie', `Unter welchem Winkel sind die Seitenflächen gegen den Boden geneigt?${R1}`, [['\\alpha \\approx', al, '^\\circ']], `\\(\\tan\\alpha = \\frac{${h}}{${a / 2}}\\), also \\(\\alpha \\approx ${z(al, 1)}^\\circ\\)`, { tol: 0.15 }),
    Z(1, 2, 'massstab', 'Ein Modell wird im Maßstab \\(1 : 200\\) gebaut. Wie lang ist dort die Grundkante?', [['=', a / 2, ein('cm')]], `\\(${a}\\) m \\(= ${a * 100}\\) cm, \\(${a * 100} : 200 = ${a / 2}\\) cm`),
  ]);
}
function eautos() {
  const a = wahl([400, 500, 800]), p = wahl([20, 25, 30]), q = 1 + p / 100, d = wahl([100, 120, 150]), l = (n) => a + d * n, e = (n) => a * q ** n;
  let v = 1; while (e(v) <= 2 * a) v++;
  return aufgabe(`In einer Stadt sind ${a} E-Autos zugelassen. Zwei Prognosen beschreiben die Zukunft (Zahlen erfunden). Prognose A: Jedes Jahr kommen ${d} Autos dazu. Prognose B: Die Anzahl wächst jedes Jahr um ${p} %.`, [
    R(1, 2, 'wachstum', 'Welche Art von Wachstum beschreiben die Prognosen?', [['Prognose A', 'l'], ['Prognose B', 'e']], [{ id: 'l', text: 'linear' }, { id: 'e', text: 'exponentiell' }], 'A ist linear, B ist exponentiell.'),
    Z(2, 1, 'wachstum', 'Wie viele E-Autos sind es nach 3 Jahren nach beiden Prognosen? Runde auf ganze Autos.', [['A:', l(3)], ['B:', e(3)]], `A: \\(${a} + 3 \\cdot ${d} = ${l(3)}\\), B: \\(${a} \\cdot ${z(q)}^3 \\approx ${z(e(3), 0)}\\)`, { tol: 0.6 }),
    A(2, 2, 'wachstum', 'Welche Gleichungen passen (\\(x\\) in Jahren)?', [`A: \\(y = ${d}x + ${a}\\), B: \\(y = ${a} \\cdot ${z(q)}^x\\)`, `A: \\(y = ${a}x + ${d}\\), B: \\(y = ${a} \\cdot ${z(p / 100)}^x\\)`, `A: \\(y = ${a} \\cdot ${d}^x\\), B: \\(y = ${z(q)}x + ${a}\\)`]),
    Z(2, 2, 'wachstum', 'Nach wie vielen Jahren hat sich die Anzahl nach Prognose B zum ersten Mal mehr als verdoppelt? Probiere aus.', [['x =', v]], `\\(${z(q)}^{${v}} \\approx ${z(q ** v)} > 2\\)`),
    Z(1, 2, 'text-prozent', 'Um wie viel Prozent ist die Anzahl nach Prognose A nach 4 Jahren insgesamt gestiegen?', [['p =', (400 * d) / a, '\\,\\%']], `\\(\\frac{4 \\cdot ${d}}{${a}} = ${z((400 * d) / a)}\\,\\%\\)`),
  ]);
}
function vermessung() {
  const b = wahl([80, 95, 110, 120]), c = wahl([70, 90, 105, 130]), al = wahl([52, 58, 64, 71]);
  if (b === c) return vermessung();
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(al * DEG)), A0 = 0.5 * b * c * Math.sin(al * DEG), be = Math.asin((b * Math.sin(al * DEG)) / a) / DEG, beta = b * b > a * a + c * c ? 180 - be : be, pr = wahl([45, 60, 75]);
  const C = [b * Math.cos(al * DEG), b * Math.sin(al * DEG)];
  const bild = svg([zug([[0, 0], [c, 0], C], { zu: true, fuell: '#dcfce7' }), bogen([0, 0], [c, 0], C, `${al}°`), wort([0, 0], 'A', { dy: 14, dx: -6 }), wort([c, 0], 'B', { dy: 14, dx: 6 }), wort(C, 'C', { dy: -9 }), wort([c / 2, 0], `${c} m`, { dy: 14 }), wort([C[0] / 2, C[1] / 2], `${b} m`, { dx: -8, anker: 'end' }), wort([(c + C[0]) / 2, C[1] / 2], 'a', { dx: 8, anker: 'start' })], { label: `Dreieckiges Grundstück ABC mit AB = ${c} m, AC = ${b} m und dem Winkel ${al}° bei A`, breite: 250, hoehe: 190 });
  return aufgabe(`Ein dreieckiges Grundstück wurde vermessen.${bild}`, [
    Z(3, 2, 'trigonometrie', `Berechne die Länge der Seite \\(a\\).${R1}`, [['a \\approx', a, ein('m')]], `Kosinussatz: \\(a = \\sqrt{${b}^2 + ${c}^2 - 2 \\cdot ${b} \\cdot ${c} \\cdot \\cos ${al}^\\circ} \\approx ${z(a, 1)}\\) m`, { tol: 0.11 }),
    Z(2, 2, 'trigonometrie', `Berechne die Größe des Winkels bei \\(B\\).${R1}`, [['\\beta \\approx', beta, '^\\circ']], `Sinussatz: \\(\\sin\\beta = \\frac{${b} \\cdot \\sin ${al}^\\circ}{${z(a, 1)}}\\), also \\(\\beta \\approx ${z(beta, 1)}^\\circ\\)`, { tol: 0.3 }),
    Z(2, 1, 'trigonometrie', 'Berechne den Flächeninhalt. Runde auf ganze Quadratmeter.', [['A \\approx', A0, '\\text{ m}^2']], `\\(\\frac{1}{2} \\cdot ${b} \\cdot ${c} \\cdot \\sin ${al}^\\circ \\approx ${gz(A0)}\\,\\text{m}^2\\)`, { tol: 2 }),
    Z(1, 1, 'dezimal', `Ein Quadratmeter kostet ${pr} €. Wie teuer ist das Grundstück? Runde auf Tausend Euro.`, [['\\approx', Math.round((A0 * pr) / 1000) * 1000, ein('€')]], `\\(${gz(A0)} \\cdot ${pr} \\approx ${gz(Math.round((A0 * pr) / 1000) * 1000)}\\) €`, { tol: 500 }),
  ]);
}
export const PFLICHT = [
  ['quadratisch', 'Quadratische Funktion', quadratisch], ['trapez', 'Trapez und Winkel', trapez], ['schatten', 'Ähnlichkeit: Schatten', schatten],
  ['gluecksrad', 'Glücksrad', gluecksrad], ['dreieck', 'Dreieck im Koordinatensystem', koordinatenDreieck], ['kerze', 'Zusammengesetzter Körper', kerze], ['lgs', 'Gleichungssystem', lgsKino],
];
export const WAHL = [
  ['tarife', 'Tarife vergleichen', tarife], ['gartenhaus', 'Gartenhaus', gartenhaus], ['strom', 'Stromverbrauch', strom], ['rechteck', 'Rechteckiges Beet', rechteck],
  ['pyramide', 'Glaspyramide', pyramide], ['eautos', 'E-Autos', eautos], ['vermessung', 'Grundstück vermessen', vermessung],
];

// Textaufgaben: Gleichungssysteme mit zwei Variablen aufstellen und lösen (Klasse 7/8)

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const sys = (g) => `\\(\\begin{aligned} ${g[0]} \\\\ ${g[1]} \\end{aligned}\\)`;
const z = (v) => dezTex(v, 2);
const kgv = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : x); return (a * b) / g(a, b); };

// Bausteine: Ansatz wählen, System lösen, optionale Zusatzfrage
function aufgabe({ text, richtig, falsch, namen, werte, einheiten = [], loesWeg, zusatz }) {
  const schritte = [
    auswahlSchritt({ id: 'ans', titel: 'Ansatz', frage: 'Welches Gleichungssystem beschreibt die Situation?', optionen: mischen([{ id: 'r', text: sys(richtig) }, ...falsch.map((f, i) => ({ id: `f${i}`, text: sys(f.g) }))]), soll: 'r',
      tipps: [`Lege fest: ${namen.map((n, i) => `\\(${n}\\) = ${einheiten[i]?.wort || ''}`).join(', ')}. Jede Information im Text liefert eine Gleichung.`], loesung: sys(richtig), hinweise: Object.fromEntries(falsch.map((f, i) => [`f${i}`, f.hinweis])) }),
    zahlSchritt({ id: 'l', titel: 'Lösen', frage: 'Löse das Gleichungssystem.', felder: namen.map((n, i) => ({ label: `${n} =`, soll: werte[i], nach: einheiten[i]?.tex || '' })), tipps: [loesWeg[0], ...(loesWeg[1] ? [loesWeg[1]] : [])], loesung: `\\(${namen.map((n, i) => `${n} = ${z(werte[i])}`).join(',\\ ')}\\)` }),
  ];
  if (zusatz) schritte.push(zusatz);
  return folge({ text, schritte });
}

function tiere() {
  const h = zufall(4, 20), k = zufall(3, 15), K = h + k, B = 2 * h + 4 * k;
  return aufgabe({
    text: `Auf einem Hof leben Hühner und Kaninchen. Zusammen haben sie ${K} Köpfe und ${B} Beine. Wie viele Hühner (\\(h\\)) und Kaninchen (\\(k\\)) sind es?`,
    richtig: [`h + k &= ${K}`, `2h + 4k &= ${B}`],
    falsch: [{ g: [`h + k &= ${B}`, `2h + 4k &= ${K}`], hinweis: 'Köpfe und Beine vertauscht.' }, { g: [`h + k &= ${K}`, `4h + 2k &= ${B}`], hinweis: 'Hühner haben 2 Beine, Kaninchen 4.' }],
    namen: ['h', 'k'], werte: [h, k], einheiten: [{ wort: 'Anzahl der Hühner' }, { wort: 'Anzahl der Kaninchen' }],
    loesWeg: [`I nach \\(h\\) umstellen: \\(h = ${K} - k\\), in II einsetzen.`, `\\(2(${K} - k) + 4k = ${B} \\Rightarrow 2k = ${B - 2 * K}\\)`],
    zusatz: zahlSchritt({ id: 'z', titel: 'Beine der Kaninchen', frage: 'Wie viele Beine haben die Kaninchen zusammen?', felder: [{ label: '\\text{Beine} =', soll: 4 * k }], tipps: ['Jedes Kaninchen hat 4 Beine.'], loesung: `\\(4 \\cdot ${k} = ${4 * k}\\)` }),
  });
}

function zahlen() {
  const x = zufall(12, 60), y = zufall(2, x - 3), s = x + y, d = x - y;
  return aufgabe({
    text: `Die Summe zweier Zahlen ist ${s}, ihre Differenz ist ${d}. Bestimme die größere Zahl \\(x\\) und die kleinere Zahl \\(y\\).`,
    richtig: [`x + y &= ${s}`, `x - y &= ${d}`],
    falsch: [{ g: [`x + y &= ${d}`, `x - y &= ${s}`], hinweis: 'Summe und Differenz vertauscht.' }, { g: [`x \\cdot y &= ${s}`, `x - y &= ${d}`], hinweis: 'Summe heißt addieren, nicht multiplizieren.' }],
    namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: 'größere Zahl' }, { wort: 'kleinere Zahl' }],
    loesWeg: ['Additionsverfahren: Addiere beide Gleichungen – \\(y\\) fällt weg.', `\\(2x = ${s + d}\\)`],
  });
}

function eintritt() {
  const pe = wahl([8, 9, 10, 12]), pk = wahl([4, 5, 6]), e = zufall(5, 40), k = zufall(5, 40);
  const n = e + k, G = pe * e + pk * k;
  return aufgabe({
    text: `Ein Zoo verkauft an einem Vormittag ${n} Eintrittskarten und nimmt ${G} € ein. Erwachsene zahlen ${pe} €, Kinder ${pk} €. Wie viele Erwachsene (\\(e\\)) und Kinder (\\(k\\)) waren es?`,
    richtig: [`e + k &= ${n}`, `${pe}e + ${pk}k &= ${G}`],
    falsch: [{ g: [`e + k &= ${G}`, `${pe}e + ${pk}k &= ${n}`], hinweis: 'Anzahl der Karten und Einnahmen vertauscht.' }, { g: [`e + k &= ${n}`, `${pk}e + ${pe}k &= ${G}`], hinweis: 'Die Preise gehören zur jeweils richtigen Gruppe.' }],
    namen: ['e', 'k'], werte: [e, k], einheiten: [{ wort: 'Anzahl der Erwachsenen' }, { wort: 'Anzahl der Kinder' }],
    loesWeg: [`Einsetzen: \\(e = ${n} - k\\) in II.`, `\\(${pe}(${n} - k) + ${pk}k = ${G} \\Rightarrow ${pe - pk}k = ${pe * n - G}\\)`],
  });
}

function tarif() {
  let g1, p1, g2, p2, x;
  do { p1 = wahl([40, 45, 50, 55, 60]); p2 = p1 - wahl([5, 10, 15]); x = zufall(2, 8); g1 = wahl([20, 25, 30, 35, 40]); g2 = g1 + (p1 - p2) * x; } while (g2 > 150);
  const y = g1 + p1 * x, x2 = x + zufall(2, 4);
  return aufgabe({
    text: `Handwerker A berechnet ${g1} € Anfahrt und ${p1} € pro Stunde, Handwerker B ${g2} € Anfahrt und ${p2} € pro Stunde. Nach wie vielen Stunden (\\(x\\)) kosten beide gleich viel, und wie viel ist das (\\(y\\))?`,
    richtig: [`y &= ${p1}x + ${g1}`, `y &= ${p2}x + ${g2}`],
    falsch: [{ g: [`y &= ${g1}x + ${p1}`, `y &= ${g2}x + ${p2}`], hinweis: 'Die Anfahrt fällt einmal an, der Stundenpreis wird mit \\(x\\) multipliziert.' }, { g: [`y &= ${p1}x + ${g2}`, `y &= ${p2}x + ${g1}`], hinweis: 'Anfahrt und Stundenpreis gehören zum selben Handwerker.' }],
    namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: 'Stunden', tex: '\\text{ h}' }, { wort: 'Kosten', tex: '\\text{ €}' }],
    loesWeg: ['Gleichsetzungsverfahren: Beide Gleichungen sind nach \\(y\\) aufgelöst.', `\\(${p1}x + ${g1} = ${p2}x + ${g2} \\Rightarrow ${p1 - p2}x = ${g2 - g1}\\)`],
    zusatz: auswahlSchritt({ id: 'z', titel: 'Vergleich', frage: `Welcher Handwerker ist bei ${x2} Stunden günstiger?`, optionen: [{ id: 'A', text: 'Handwerker A' }, { id: 'B', text: 'Handwerker B' }], soll: 'B', tipps: ['Nach dem Schnittpunkt ist der mit dem kleineren Stundenpreis günstiger.'], loesung: `B: \\(${p2} \\cdot ${x2} + ${g2} = ${p2 * x2 + g2}\\) €, A: \\(${p1 * x2 + g1}\\) €` }),
  });
}

function muenzen() {
  const x = zufall(3, 20), y = zufall(3, 20), n = x + y, S = 2 * x + 0.5 * y;
  return aufgabe({
    text: `In einer Spardose liegen nur 2-€-Münzen und 50-Cent-Münzen, zusammen ${n} Stück im Wert von ${z(S).replace('{,}', ',')} €. Wie viele 2-€-Münzen (\\(x\\)) und 50-Cent-Münzen (\\(y\\)) sind es?`,
    richtig: [`x + y &= ${n}`, `2x + 0{,}5y &= ${z(S)}`],
    falsch: [{ g: [`x + y &= ${n}`, `2x + 50y &= ${z(S)}`], hinweis: 'Einheiten angleichen: 50 Cent sind 0,5 €.' }, { g: [`x + y &= ${z(S)}`, `2x + 0{,}5y &= ${n}`], hinweis: 'Anzahl und Wert vertauscht.' }],
    namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: 'Anzahl 2-€-Münzen' }, { wort: 'Anzahl 50-Cent-Münzen' }],
    loesWeg: [`Einsetzen: \\(y = ${n} - x\\).`, `\\(2x + 0{,}5(${n} - x) = ${z(S)} \\Rightarrow 1{,}5x = ${z(S - 0.5 * n)}\\)`],
  });
}

function rechteck() {
  const b = zufall(3, 15), d = zufall(1, 6), f = wahl([2, 3]), l = f * b + d, U = 2 * (l + b);
  return aufgabe({
    text: `Ein Rechteck hat den Umfang ${U} cm. Die Länge \\(l\\) ist um ${d} cm größer als das ${f === 2 ? 'Doppelte' : 'Dreifache'} der Breite \\(b\\).`,
    richtig: [`2l + 2b &= ${U}`, `l &= ${f}b + ${d}`],
    falsch: [{ g: [`l + b &= ${U}`, `l &= ${f}b + ${d}`], hinweis: 'Der Umfang enthält jede Seite zweimal.' }, { g: [`2l + 2b &= ${U}`, `b &= ${f}l + ${d}`], hinweis: 'Die Länge ist die größere Seite: \\(l = \\ldots b + \\ldots\\).' }],
    namen: ['l', 'b'], werte: [l, b], einheiten: [{ wort: 'Länge', tex: '\\text{ cm}' }, { wort: 'Breite', tex: '\\text{ cm}' }],
    loesWeg: ['Einsetzungsverfahren: II in I einsetzen.', `\\(2(${f}b + ${d}) + 2b = ${U} \\Rightarrow ${2 * f + 2}b = ${U - 2 * d}\\)`],
    zusatz: zahlSchritt({ id: 'z', titel: 'Flächeninhalt', frage: 'Wie groß ist der Flächeninhalt des Rechtecks?', felder: [{ label: 'A =', soll: l * b, nach: '\\text{ cm}^2' }], tipps: ['\\(A = l \\cdot b\\)'], loesung: `\\(A = ${l} \\cdot ${b} = ${l * b}\\text{ cm}^2\\)` }),
  });
}

function boot() {
  let v, w, d1, d2;
  do { v = zufall(8, 20); w = zufall(1, 5); d1 = v - w; d2 = v + w; } while (kgv(d1, d2) > 120);
  const s = kgv(d1, d2) * (kgv(d1, d2) < 40 ? 2 : 1), t1 = s / d2, t2 = s / d1;
  return aufgabe({
    text: `Ein Boot fährt ${s} km flussabwärts in ${t1} h und dieselbe Strecke flussaufwärts in ${t2} h. Bestimme die Geschwindigkeit des Bootes im ruhenden Wasser (\\(v\\)) und der Strömung (\\(w\\)) in km/h.`,
    richtig: [`(v + w) \\cdot ${t1} &= ${s}`, `(v - w) \\cdot ${t2} &= ${s}`],
    falsch: [{ g: [`(v - w) \\cdot ${t1} &= ${s}`, `(v + w) \\cdot ${t2} &= ${s}`], hinweis: 'Flussabwärts hilft die Strömung: \\(v + w\\). Flussabwärts geht es schneller.' }, { g: [`(v + w) \\cdot ${t1} &= ${s}`, `(v + w) \\cdot ${t2} &= ${s}`], hinweis: 'Flussaufwärts bremst die Strömung: \\(v - w\\).' }],
    namen: ['v', 'w'], werte: [v, w], einheiten: [{ wort: 'Bootsgeschwindigkeit', tex: '\\,\\tfrac{\\text{km}}{\\text{h}}' }, { wort: 'Strömungsgeschwindigkeit', tex: '\\,\\tfrac{\\text{km}}{\\text{h}}' }],
    loesWeg: ['Beide Gleichungen durch die Zeit teilen, dann addieren.', `\\(v + w = ${d2},\\ v - w = ${d1}\\)`],
  });
}

function mischung() {
  const [p1, p2, p] = wahl([[20, 50, 30], [10, 40, 20], [20, 60, 30], [30, 70, 40], [10, 50, 30]]);
  const m = ((p2 - p1) / 10) * wahl([2, 3, 4, 5]), x = (m * (p2 - p)) / (p2 - p1), y = m - x;
  return aufgabe({
    text: `Aus einem Saft mit ${p1} % Fruchtanteil und einem Saft mit ${p2} % Fruchtanteil sollen ${m} Liter Saft mit ${p} % Fruchtanteil gemischt werden. Wie viele Liter braucht man von jeder Sorte (\\(x\\): ${p1} %, \\(y\\): ${p2} %)?`,
    richtig: [`x + y &= ${m}`, `${z(p1 / 100)}x + ${z(p2 / 100)}y &= ${z((p * m) / 100)}`],
    falsch: [{ g: [`x + y &= ${m}`, `${z(p1 / 100)}x + ${z(p2 / 100)}y &= ${z(p / 100)}`], hinweis: 'Rechts steht die Menge Frucht in der ganzen Mischung: \\(' + z(p / 100) + ' \\cdot ' + m + '\\).' }, { g: [`x + y &= ${z((p * m) / 100)}`, `${z(p1 / 100)}x + ${z(p2 / 100)}y &= ${m}`], hinweis: 'Die Litermengen ergeben zusammen die ganze Mischung.' }],
    namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: `Liter ${p1}-%-Saft`, tex: '\\text{ l}' }, { wort: `Liter ${p2}-%-Saft`, tex: '\\text{ l}' }],
    loesWeg: [`I mit \\(${z(p1 / 100)}\\) multiplizieren und von II abziehen.`, `\\(${z((p2 - p1) / 100)}y = ${z(((p - p1) * m) / 100)}\\)`],
  });
}

const VORRAT = { leicht: [tiere, zahlen, eintritt], mittel: [tarif, muenzen, eintritt, tiere], schwer: [rechteck, boot, mischung, tarif] };
export const arten = [
  { id: 'tiere', titel: 'Tiere und Beine' }, { id: 'zahlen', titel: 'Zahlenrätsel' }, { id: 'eintritt', titel: 'Eintrittspreise' }, { id: 'tarif', titel: 'Tarife vergleichen' },
  { id: 'muenzen', titel: 'Münzen' }, { id: 'rechteck', titel: 'Rechteck' }, { id: 'boot', titel: 'Boot und Strömung' }, { id: 'mischung', titel: 'Mischungen' },
];
const ARTG = { tiere, zahlen, eintritt, tarif, muenzen, rechteck, boot, mischung };
export const neueAufgabe = (stufe, art) => {
  if (art === 'mix') art = wahl(arten).id;
  return (ARTG[art] || wahl(VORRAT[stufe] || VORRAT.mittel))();
};

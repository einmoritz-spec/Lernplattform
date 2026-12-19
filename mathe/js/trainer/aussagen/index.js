// Trainer: Aussagen, Umkehrung und Gegenbeispiele
import { wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Aussagen und Umkehrung';
export const stufen = ['leicht', 'mittel', 'schwer'];
const WF = [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }];
// Aussagen für die Stufe „leicht“: [Text, Wahrheitswert, Begründung bzw. Gegenbeispiel]
const AUSSAGEN = [
  ['Jede durch 6 teilbare Zahl ist durch 3 teilbar.', 'w', 'Wer durch 6 teilbar ist, hat den Faktor 3.'],
  ['Jede durch 3 teilbare Zahl ist durch 6 teilbar.', 'f', 'Gegenbeispiel: 9 ist durch 3, aber nicht durch 6 teilbar.'],
  ['Jedes Quadrat ist ein Rechteck.', 'w', 'Ein Quadrat hat vier rechte Winkel.'],
  ['Jedes Rechteck ist ein Quadrat.', 'f', 'Gegenbeispiel: Rechteck mit den Seiten 2 cm und 3 cm.'],
  ['Die Summe zweier ungerader Zahlen ist gerade.', 'w', 'z. B. \\(3 + 5 = 8\\); allgemein \\((2a+1) + (2b+1) = 2(a+b+1)\\).'],
  ['Das Quadrat jeder Zahl ist positiv.', 'f', 'Gegenbeispiel: \\(0^2 = 0\\).'],
  ['Jede Primzahl ist ungerade.', 'f', 'Gegenbeispiel: 2 ist eine gerade Primzahl.'],
  ['Die Winkelsumme im Dreieck beträgt 180°.', 'w', 'Das gilt in jedem ebenen Dreieck.'],
  ['Jede Zahl, die auf 5 endet, ist durch 5 teilbar.', 'w', 'Zahlen mit der Endziffer 5 sind Vielfache von 5.'],
  ['Jede durch 5 teilbare Zahl endet auf 5.', 'f', 'Gegenbeispiel: 10 ist durch 5 teilbar und endet auf 0.'],
  ['Jede durch 4 teilbare Zahl ist gerade.', 'w', 'Wer durch 4 teilbar ist, hat den Faktor 2.'],
  ['Jede gerade Zahl ist durch 4 teilbar.', 'f', 'Gegenbeispiel: 6 ist gerade, aber nicht durch 4 teilbar.'],
  ['Jedes Quadrat ist eine Raute.', 'w', 'Ein Quadrat hat vier gleich lange Seiten und gegenüberliegende parallele Seiten.'],
  ['Jede Raute ist ein Quadrat.', 'f', 'Gegenbeispiel: eine Raute mit Winkeln von 60° und 120°.'],
  ['Jedes Rechteck ist ein Parallelogramm.', 'w', 'Gegenüberliegende Seiten eines Rechtecks sind parallel.'],
  ['Jedes Parallelogramm ist ein Rechteck.', 'f', 'Gegenbeispiel: ein Parallelogramm mit Winkeln von 60° und 120°.'],
  ['Die Summe zweier gerader Zahlen ist gerade.', 'w', 'Allgemein: \\(2a + 2b = 2(a+b)\\).'],
  ['Die Summe zweier ungerader Zahlen ist ungerade.', 'f', 'Gegenbeispiel: \\(3 + 5 = 8\\) ist gerade.'],
  ['Das Produkt zweier ungerader Zahlen ist ungerade.', 'w', 'Allgemein: \\((2a+1)(2b+1) = 2(2ab + a + b) + 1\\).'],
  ['Die Summe dreier aufeinanderfolgender natürlicher Zahlen ist durch 3 teilbar.', 'w', 'Allgemein: \\(n + (n+1) + (n+2) = 3(n+1)\\).'],
  ['Die Summe zweier Primzahlen ist gerade.', 'f', 'Gegenbeispiel: \\(2 + 3 = 5\\) ist ungerade.'],
  ['Jede Primzahl größer als 2 ist ungerade.', 'w', 'Eine gerade Zahl größer als 2 hat den Teiler 2 und ist damit keine Primzahl.'],
  ['Jede ungerade Zahl ist eine Primzahl.', 'f', 'Gegenbeispiel: 9 ist ungerade, aber \\(9 = 3 \\cdot 3\\).'],
  ['Jede Zahl, die durch 9 teilbar ist, ist auch durch 3 teilbar.', 'w', 'Wer durch 9 teilbar ist, hat den Faktor 3 (denn \\(9 = 3 \\cdot 3\\)).'],
  ['Jede Zahl, die durch 2 und durch 3 teilbar ist, ist durch 6 teilbar.', 'w', '2 und 3 haben keinen gemeinsamen Teiler, daher steckt \\(2 \\cdot 3 = 6\\) in der Zahl.'],
  ['Jede Zahl, die durch 4 und durch 6 teilbar ist, ist durch 24 teilbar.', 'f', 'Gegenbeispiel: 12 ist durch 4 und durch 6 teilbar, aber nicht durch 24.'],
  ['Für alle reellen Zahlen \\(x\\) gilt: \\(x^2 \\ge 0\\).', 'w', 'Ein Quadrat ist nie negativ (auch \\(0^2 = 0\\)).'],
  ['Für alle reellen Zahlen \\(x\\) gilt: \\(x^2 \\ge x\\).', 'f', 'Gegenbeispiel: \\(x = 0{,}5\\): \\(0{,}25 < 0{,}5\\).'],
  ['Für alle reellen Zahlen \\(x\\) gilt: \\(\\sqrt{x^2} = x\\).', 'f', 'Gegenbeispiel: \\(x = -3\\): \\(\\sqrt{9} = 3 \\ne -3\\).'],
  ['Für alle reellen Zahlen \\(a\\) und \\(b\\) gilt: \\((a+b)^2 = a^2 + 2ab + b^2\\).', 'w', 'Das ist die erste binomische Formel.'],
  ['Für alle reellen Zahlen \\(a\\) und \\(b\\) gilt: \\((a+b)^2 = a^2 + b^2\\).', 'f', 'Gegenbeispiel: \\(a = b = 1\\): \\(4 \\ne 2\\).'],
  ['Wenn \\(x > 3\\) ist, dann ist \\(x^2 > 9\\).', 'w', 'Für positive Zahlen wächst das Quadrat mit der Zahl.'],
  ['Wenn \\(x^2 > 9\\) ist, dann ist \\(x > 3\\).', 'f', 'Gegenbeispiel: \\(x = -4\\): \\(x^2 = 16 > 9\\), aber \\(-4 < 3\\).'],
  ['Jedes gleichseitige Dreieck ist gleichschenklig.', 'w', 'Drei gleich lange Seiten enthalten zwei gleich lange Schenkel.'],
  ['Jedes gleichschenklige Dreieck ist gleichseitig.', 'f', 'Gegenbeispiel: Seiten 5 cm, 5 cm und 3 cm.'],
  ['Die Diagonalen eines Rechtecks sind gleich lang.', 'w', 'Beide Diagonalen sind Hypotenusen von kongruenten rechtwinkligen Dreiecken.'],
  ['Die Diagonalen jedes Vierecks stehen senkrecht aufeinander.', 'f', 'Gegenbeispiel: ein Rechteck mit den Seiten 2 cm und 3 cm.'],
  ['Jeder Durchmesser eines Kreises ist eine Sehne.', 'w', 'Er verbindet zwei Punkte der Kreislinie.'],
  ['Jede Sehne eines Kreises ist ein Durchmesser.', 'f', 'Gegenbeispiel: eine Sehne, die nicht durch den Mittelpunkt geht.'],
  ['Zwei Geraden in einer Ebene ohne gemeinsamen Punkt sind parallel.', 'w', 'Genau das bedeutet „parallel“ in der Ebene.'],
  ['Zwei Dreiecke mit denselben drei Winkeln sind kongruent.', 'f', 'Gegenbeispiel: zwei gleichseitige Dreiecke mit verschiedenen Seitenlängen.'],
];

// Sätze für die Stufe „mittel“: Wenn A, dann B – gefragt sind Umkehrung und ihr Wahrheitsgehalt.
// Teilsatz: [Verb, Prädikat]; Satz: Subjekt S, Pronomen P. Formelsätze: f = [A, nicht A, B, nicht B].
// s = Wahrheitswert der Umkehrung, l = Begründung bzw. Gegenbeispiel
const SAETZE = [
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 4 teilbar'], b: ['ist', 'gerade'], s: 'f', l: 'Gegenbeispiel: 6 ist gerade, aber nicht durch 4 teilbar.' },
  { S: 'ein Viereck', P: 'es', a: ['ist', 'ein Quadrat'], b: ['hat', 'vier gleich lange Seiten'], s: 'f', l: 'Gegenbeispiel: eine Raute mit Winkeln von 60° und 120°.' },
  { S: 'ein Dreieck', P: 'es', a: ['hat', 'zwei gleich große Winkel'], b: ['ist', 'gleichschenklig'], s: 'w', l: 'Gleiche Basiswinkel gelten genau im gleichschenkligen Dreieck.' },
  { S: 'ein Viereck', P: 'es', a: ['ist', 'ein Rechteck'], b: ['hat', 'vier rechte Winkel'], s: 'w', l: 'Vier rechte Winkel machen das Viereck zum Rechteck.' },
  { f: ['\\(x = 3\\)', '\\(x \\ne 3\\)', '\\(x^2 = 9\\)', '\\(x^2 \\ne 9\\)'], s: 'f', l: 'Gegenbeispiel: \\(x = -3\\).' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 10 teilbar'], b: ['endet', 'auf 0'], s: 'w', l: 'Beides ist gleichwertig.' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 9 teilbar'], b: ['hat', 'eine durch 3 teilbare Quersumme'], s: 'f', l: 'Gegenbeispiel: 12 hat die Quersumme 3, ist aber nicht durch 9 teilbar.' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 6 teilbar'], b: ['ist', 'durch 3 teilbar'], s: 'f', l: 'Gegenbeispiel: 9 ist durch 3, aber nicht durch 6 teilbar.' },
  { S: 'eine Zahl', P: 'sie', a: ['endet', 'auf 5'], b: ['ist', 'durch 5 teilbar'], s: 'f', l: 'Gegenbeispiel: 10 ist durch 5 teilbar, endet aber auf 0.' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 2 und durch 3 teilbar'], b: ['ist', 'durch 6 teilbar'], s: 'w', l: '2 und 3 haben keinen gemeinsamen Teiler, daher ist die Zahl durch \\(2 \\cdot 3 = 6\\) teilbar.' },
  { S: 'ein Dreieck', P: 'es', a: ['ist', 'gleichseitig'], b: ['hat', 'drei gleich große Winkel'], s: 'w', l: 'Drei gleich große Winkel (je 60°) bedeuten drei gleich lange Seiten.' },
  { S: 'ein Viereck', P: 'es', a: ['ist', 'eine Raute'], b: ['ist', 'ein Parallelogramm'], s: 'f', l: 'Gegenbeispiel: ein Rechteck mit den Seiten 2 cm und 3 cm ist ein Parallelogramm, aber keine Raute.' },
  { S: 'ein Viereck', P: 'es', a: ['ist', 'ein Quadrat'], b: ['ist', 'ein Rechteck'], s: 'f', l: 'Gegenbeispiel: ein Rechteck mit den Seiten 2 cm und 3 cm.' },
  { S: 'ein Viereck', P: 'es', a: ['hat', 'vier rechte Winkel'], b: ['hat', 'gleich lange Diagonalen'], s: 'f', l: 'Gegenbeispiel: ein gleichschenkliges Trapez hat gleich lange Diagonalen, aber keine vier rechten Winkel.' },
  { S: 'ein Dreieck mit den Seiten \\(a\\), \\(b\\) und der längsten Seite \\(c\\)', P: 'es', a: ['ist', 'rechtwinklig'], b: ['erfüllt', 'die Gleichung \\(a^2 + b^2 = c^2\\)'], s: 'w', l: 'Das ist die Umkehrung des Satzes des Pythagoras – sie gilt ebenfalls.' },
  { S: 'ein Dreieck', P: 'es', a: ['ist', 'rechtwinklig'], b: ['hat', 'zwei Winkel, die zusammen 90° ergeben'], s: 'w', l: 'Die Winkelsumme ist 180°: Ergeben zwei Winkel zusammen 90°, bleibt für den dritten genau 90°.' },
  { f: ['\\(x > 2\\)', '\\(x \\le 2\\)', '\\(x^2 > 4\\)', '\\(x^2 \\le 4\\)'], s: 'f', l: 'Gegenbeispiel: \\(x = -3\\): \\(x^2 = 9 > 4\\), aber \\(-3 < 2\\).' },
  { f: ['\\(x = 5\\)', '\\(x \\ne 5\\)', '\\(|x| = 5\\)', '\\(|x| \\ne 5\\)'], s: 'f', l: 'Gegenbeispiel: \\(x = -5\\).' },
  { f: ['\\(x > 0\\)', '\\(x \\le 0\\)', '\\(x^3 > 0\\)', '\\(x^3 \\le 0\\)'], s: 'w', l: 'Eine negative Zahl hat eine negative dritte Potenz, und \\(0^3 = 0\\): Nur positive \\(x\\) haben \\(x^3 > 0\\).' },
  { f: ['\\(x < 0\\)', '\\(x \\ge 0\\)', '\\(x^2 > 0\\)', '\\(x^2 \\le 0\\)'], s: 'f', l: 'Gegenbeispiel: \\(x = 3\\): \\(x^2 = 9 > 0\\), aber \\(3\\) ist nicht negativ.' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 100 teilbar'], b: ['ist', 'durch 4 teilbar'], s: 'f', l: 'Gegenbeispiel: 12 ist durch 4, aber nicht durch 100 teilbar.' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 8 teilbar'], b: ['ist', 'durch 4 teilbar'], s: 'f', l: 'Gegenbeispiel: 12 ist durch 4, aber nicht durch 8 teilbar.' },
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'eine Primzahl größer als 2'], b: ['ist', 'ungerade'], s: 'f', l: 'Gegenbeispiel: 9 ist ungerade, aber keine Primzahl.' },
  { S: 'ein Dreieck', P: 'es', a: ['ist', 'gleichseitig'], b: ['ist', 'gleichschenklig'], s: 'f', l: 'Gegenbeispiel: ein Dreieck mit den Seiten 5 cm, 5 cm und 3 cm.' },
];
const PAARE = [[4, 6], [6, 9], [4, 10], [6, 10], [10, 15], [6, 8], [9, 12], [8, 12], [4, 14], [6, 15], [12, 18], [14, 21], [15, 20], [12, 16], [8, 20], [6, 12], [10, 25], [9, 15]];
const ggT = (a, b) => (b ? ggT(b, a % b) : a);

// Wenn-dann-Sätze: Voraussetzung/Folgerung aus Zeile e; vertauscht = Umkehrung, nicht = Verneinung beider Teile
function wennDann(e, { vertauscht = false, nicht = false } = {}) {
  if (e.f) {
    const [A, nA, B, nB] = e.f;
    const [x, y] = nicht ? (vertauscht ? [nB, nA] : [nA, nB]) : (vertauscht ? [B, A] : [A, B]);
    return `Wenn ${x}, dann ${y}.`;
  }
  const [va, pa] = e.a, [vb, pb] = e.b;
  const sub = ([v, p]) => `${e.S} ${nicht ? 'nicht ' : ''}${p} ${v}`;
  const haupt = ([v, p]) => `${v} ${e.P} ${nicht ? 'nicht ' : ''}${p}`;
  const satz = vertauscht ? `Wenn ${sub([vb, pb])}, dann ${haupt([va, pa])}.` : `Wenn ${sub([va, pa])}, dann ${haupt([vb, pb])}.`;
  return satz.replace(/nicht ein /g, 'kein ').replace(/nicht eine /g, 'keine ');
}

const ja_nein = [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }];

// Gegenbeispiel-Aufgaben für die Stufe „schwer“: alle Behauptungen sind falsch
const GEGEN = [
  // 1) Teilbarkeit durch a und b, aber nicht durch a·b
  () => {
    const [a, b] = wahl(PAARE), kgv = (a * b) / ggT(a, b);
    return { text: `Behauptung: „Wenn eine Zahl durch ${a} und durch ${b} teilbar ist, dann ist sie durch ${a * b} teilbar.“ Widerlege sie mit einem Gegenbeispiel.`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Kleinstes Gegenbeispiel', frage: `Welche kleinste positive Zahl ist durch ${a} und ${b} teilbar?`, felder: [{ label: 'n =', soll: kgv }], tipps: ['Kleinstes gemeinsames Vielfaches.'], loesung: `\\(\\text{kgV}(${a}, ${b}) = ${kgv}\\)` }),
      auswahlSchritt({ id: 'p', titel: 'Prüfen', frage: `Ist ${kgv} durch ${a * b} teilbar?`, optionen: ja_nein, soll: 'n', tipps: [`\\(${kgv} : ${a * b}\\)`], loesung: `\\(${kgv} < ${a * b}\\) – also nicht teilbar. Die Behauptung ist falsch.` }),
    ] };
  },
  // 2) n² durch a teilbar ⇒ n durch a teilbar
  () => {
    const a = wahl([4, 8, 9, 12, 16, 18, 25, 27, 32, 36, 45, 50]);
    let n = 1; while (!((n * n) % a === 0 && n % a !== 0)) n++;
    return { text: `Behauptung: „Wenn \\(n^2\\) durch ${a} teilbar ist, dann ist auch \\(n\\) durch ${a} teilbar.“ Widerlege sie mit einem Gegenbeispiel.`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Kleinstes Gegenbeispiel', frage: `Welche kleinste positive Zahl \\(n\\) hat ein durch ${a} teilbares Quadrat, ist selbst aber nicht durch ${a} teilbar?`, felder: [{ label: 'n =', soll: n }], tipps: ['Probiere \\(n = 2, 3, 4, \\dots\\) der Reihe nach und teile \\(n^2\\) durch ' + a + '.'], loesung: `\\(n = ${n}\\)` }),
      zahlSchritt({ id: 'q', titel: 'Prüfen', frage: `Berechne \\(n^2 : ${a}\\) für dieses \\(n\\).`, felder: [{ label: `${n * n} : ${a} =`, soll: (n * n) / a }], tipps: [`\\(n^2 = ${n * n}\\)`], loesung: `\\(${n}^2 = ${n * n} = ${a} \\cdot ${(n * n) / a}\\), aber \\(${n} < ${a}\\) ist nicht durch ${a} teilbar. Die Behauptung ist falsch.` }),
    ] };
  },
  // 3) Summe durch a teilbar ⇒ beide Summanden durch a teilbar
  () => {
    const a = wahl([3, 4, 5, 6, 7, 8, 9, 10, 12]), x = wahl([1, 2].filter((v) => v < a - 1));
    return { text: `Behauptung: „Wenn die Summe zweier natürlicher Zahlen \\(x\\) und \\(y\\) durch ${a} teilbar ist, dann ist jede der beiden Zahlen durch ${a} teilbar.“ Widerlege sie mit einem Gegenbeispiel mit \\(x = ${x}\\).`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Passendes y', frage: `Welche kleinste positive Zahl \\(y\\) macht \\(x + y\\) durch ${a} teilbar?`, felder: [{ label: 'y =', soll: a - x }], tipps: [`Ergänze \\(${x}\\) bis zum nächsten Vielfachen von ${a}.`], loesung: `\\(y = ${a - x}\\), denn \\(${x} + ${a - x} = ${a}\\)` }),
      auswahlSchritt({ id: 'p', titel: 'Prüfen', frage: `Ist \\(x = ${x}\\) durch ${a} teilbar?`, optionen: ja_nein, soll: 'n', tipps: [`\\(${x} < ${a}\\)`], loesung: `Die Summe ${a} ist durch ${a} teilbar, \\(x = ${x}\\) aber nicht. Die Behauptung ist falsch.` }),
    ] };
  },
  // 4) Produkt durch a teilbar ⇒ ein Faktor durch a teilbar
  () => {
    const [p, q] = wahl([[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [2, 11], [5, 7]]), a = p * q;
    return { text: `Behauptung: „Wenn das Produkt \\(x \\cdot y\\) zweier natürlicher Zahlen durch ${a} teilbar ist, dann ist \\(x\\) oder \\(y\\) durch ${a} teilbar.“ Widerlege sie mit einem Gegenbeispiel mit \\(x = ${p}\\).`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Passendes y', frage: `Welche kleinste Zahl \\(y > 1\\) macht \\(${p} \\cdot y\\) durch ${a} teilbar?`, felder: [{ label: 'y =', soll: q }], tipps: [`\\(${a} = ${p} \\cdot \\dots\\)`], loesung: `\\(y = ${q}\\), denn \\(${p} \\cdot ${q} = ${a}\\)` }),
      auswahlSchritt({ id: 'p', titel: 'Prüfen', frage: `Ist \\(x = ${p}\\) oder \\(y = ${q}\\) durch ${a} teilbar?`, optionen: ja_nein, soll: 'n', tipps: [`Beide Zahlen sind kleiner als ${a}.`], loesung: `Das Produkt ${a} ist durch ${a} teilbar, aber weder ${p} noch ${q}. Die Behauptung ist falsch.` }),
    ] };
  },
  // 5) a² = b² ⇒ a = b
  () => {
    const k = wahl([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]);
    return { text: 'Behauptung: „Wenn \\(a^2 = b^2\\) gilt, dann ist \\(a = b\\).“ Widerlege sie mit einem Gegenbeispiel.', schritte: [
      zahlSchritt({ id: 'g', titel: 'Gegenbeispiel', frage: `Es sei \\(a = ${k}\\). Welche andere Zahl \\(b\\) erfüllt \\(a^2 = b^2\\)?`, felder: [{ label: 'b =', soll: -k }], tipps: ['Welche zweite Zahl hat dasselbe Quadrat?'], loesung: `\\(b = -${k}\\)` }),
      zahlSchritt({ id: 'q', titel: 'Prüfen', frage: 'Wie groß ist das gemeinsame Quadrat?', felder: [{ label: 'a^2 = b^2 =', soll: k * k }], tipps: [`\\(${k}^2\\)`], loesung: `\\(${k}^2 = (-${k})^2 = ${k * k}\\), aber \\(${k} \\ne -${k}\\). Die Behauptung ist falsch.` }),
    ] };
  },
  // 6) (a+b)² = a² + b²
  () => {
    const [a, b] = wahl([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [2, 4], [3, 5], [1, 6], [4, 5], [2, 6], [3, 6], [5, 6]]);
    return { text: 'Behauptung: „Für alle Zahlen \\(a\\) und \\(b\\) gilt \\((a+b)^2 = a^2 + b^2\\).“ Widerlege sie mit einem Gegenbeispiel.', schritte: [
      zahlSchritt({ id: 'l', titel: 'Linke Seite', frage: `Berechne beide Seiten für \\(a = ${a}\\) und \\(b = ${b}\\).`, felder: [{ label: '(a+b)^2 =', soll: (a + b) ** 2 }, { label: 'a^2 + b^2 =', soll: a * a + b * b }], tipps: [`\\((${a} + ${b})^2\\) und \\(${a}^2 + ${b}^2\\)`], loesung: `\\((${a}+${b})^2 = ${(a + b) ** 2}\\) und \\(${a}^2 + ${b}^2 = ${a * a + b * b}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Unterschied', frage: 'Um wie viel unterscheiden sich beide Seiten?', felder: [{ label: 'Unterschied =', soll: 2 * a * b }], tipps: ['Es fehlt der gemischte Term der binomischen Formel.'], loesung: `\\(${(a + b) ** 2} - ${a * a + b * b} = ${2 * a * b} = 2ab\\). Die Behauptung ist falsch.` }),
    ] };
  },
  // 7) √(a² + b²) = a + b
  () => {
    const [a, b, c] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [20, 21, 29], [12, 16, 20], [7, 24, 25], [15, 20, 25], [12, 35, 37], [9, 40, 41], [10, 24, 26]]);
    return { text: 'Behauptung: „Für alle positiven Zahlen \\(a\\) und \\(b\\) gilt \\(\\sqrt{a^2 + b^2} = a + b\\).“ Widerlege sie mit einem Gegenbeispiel.', schritte: [
      zahlSchritt({ id: 'l', titel: 'Linke Seite', frage: `Berechne \\(\\sqrt{a^2 + b^2}\\) für \\(a = ${a}\\) und \\(b = ${b}\\).`, felder: [{ label: '\\sqrt{a^2+b^2} =', soll: c }], tipps: ['Rechne zuerst \\(a^2 + b^2\\) unter der Wurzel aus.'], loesung: `\\(\\sqrt{${a * a + b * b}} = ${c}\\)` }),
      zahlSchritt({ id: 'r', titel: 'Rechte Seite', frage: 'Berechne \\(a + b\\).', felder: [{ label: 'a + b =', soll: a + b }], tipps: [`\\(${a} + ${b}\\)`], loesung: `\\(${a} + ${b} = ${a + b} \\ne ${c}\\). Die Behauptung ist falsch.` }),
    ] };
  },
];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    let auswahl = mischen(AUSSAGEN).slice(0, 3);
    // nicht alle drei gleich: sonst rät man nach Muster
    if (auswahl.every((x) => x[1] === auswahl[0][1])) {
      const andere = mischen(AUSSAGEN.filter((x) => x[1] !== auswahl[0][1]))[0];
      auswahl = [auswahl[0], auswahl[1], andere];
    }
    return folge({ text: 'Entscheide, ob die Aussagen wahr oder falsch sind.', schritte: auswahl.map(([t, s, l], i) => auswahlSchritt({ id: `a${i}`, titel: `Aussage ${i + 1}`, frage: t, optionen: WF, soll: s, tipps: ['Eine Aussage ist falsch, sobald es ein Gegenbeispiel gibt.'], loesung: l })) });
  }
  if (stufe === 'mittel') {
    const e = wahl(SAETZE);
    const orig = wennDann(e), richtig = wennDann(e, { vertauscht: true });
    const optionen = mischen([richtig, orig, wennDann(e, { nicht: true })]).map((t) => ({ id: t, text: t }));
    return folge({ text: `Gegeben ist die Aussage: ${orig}`, schritte: [
      auswahlSchritt({ id: 'u', titel: 'Umkehrung', frage: 'Wie lautet die Umkehrung?', optionen, soll: richtig, tipps: ['Bei der Umkehrung tauschen Voraussetzung und Folgerung die Plätze.'], loesung: richtig }),
      auswahlSchritt({ id: 'w', titel: 'Wahrheitsgehalt', frage: 'Ist die Umkehrung wahr?', optionen: WF, soll: e.s, tipps: ['Suche ein Gegenbeispiel.'], loesung: e.l }),
    ] });
  }
  const g = wahl(GEGEN)();
  return folge({ text: g.text.includes('Widerlege') ? g.text : `${g.text} Widerlege sie mit einem Gegenbeispiel.`, schritte: g.schritte });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'wahrfalsch', titel: 'Wahr oder falsch?' },
  { id: 'umkehrung', titel: 'Umkehrung' },
  { id: 'gegenbeispiel', titel: 'Gegenbeispiel finden' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { wahrfalsch: 'leicht', umkehrung: 'mittel', gegenbeispiel: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

// Trainer: Aussagen, Umkehrung und Gegenbeispiele
import { wahl, mischen, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Aussagen und Umkehrung';
export const stufen = ['leicht', 'mittel', 'schwer'];
const WF = [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }];
// Aussagen zu „Wahr oder falsch?“: [Text, Wahrheitswert, Begründung bzw. Gegenbeispiel]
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
  { S: 'eine Zahl', P: 'sie', a: ['ist', 'durch 10 teilbar'], b: ['endet', 'auf 0'], s: 'w', l: 'Endet eine Zahl auf 0, ist sie ein Vielfaches von 10.' },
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
  // Relativsatz („zwei Winkel, die …“): das Verb steht davor, nicht dahinter
  const sub = ([v, p]) => {
    const [kern, rel] = p.split(', die ');
    return `${e.S} ${nicht ? 'nicht ' : ''}${kern} ${v}${rel ? `, die ${rel},` : ''}`;
  };
  const haupt = ([v, p]) => `${v} ${e.P} ${nicht ? 'nicht ' : ''}${p}`;
  const satz = vertauscht ? `Wenn ${sub([vb, pb])}, dann ${haupt([va, pa])}.` : `Wenn ${sub([va, pa])}, dann ${haupt([vb, pb])}.`;
  return satz.replace(/,\./g, '.').replace(/,,/g, ',').replace(/nicht ein /g, 'kein ').replace(/nicht eine /g, 'keine ');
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

// ---------- Wahr oder falsch: drei Schwierigkeiten ----------
const MEHR = [
  ['Jede durch 10 teilbare Zahl ist auch durch 5 teilbar.', 'w', 'Wegen \\(10 = 2 \\cdot 5\\) steckt die 5 in jedem Vielfachen von 10.'],
  ['Jedes Dreieck hat mindestens zwei spitze Winkel.', 'w', 'Zwei Winkel ab 90° wären zusammen schon mindestens 180°.'],
  ['Ein Dreieck kann zwei rechte Winkel haben.', 'f', 'Zwei rechte Winkel sind schon 180°, für den dritten bliebe nichts übrig.'],
  ['Das Produkt zweier negativer Zahlen ist negativ.', 'f', 'Gegenbeispiel: \\((-2) \\cdot (-3) = 6\\).'],
  ['Wenn man eine Zahl durch eine Zahl zwischen 0 und 1 teilt, wird das Ergebnis immer größer als die Zahl.', 'f', 'Gegenbeispiel: \\(-4 : 0{,}5 = -8\\) ist kleiner als \\(-4\\). Auch bei 0 stimmt es nicht.'],
  ['Jedes Viereck mit vier gleich langen Seiten ist ein Parallelogramm.', 'w', 'Es ist eine Raute, und jede Raute ist ein Parallelogramm.'],
  ['Für alle reellen Zahlen \\(a\\) und \\(b\\) gilt: \\(|a + b| = |a| + |b|\\).', 'f', 'Gegenbeispiel: \\(a = 2\\), \\(b = -2\\): \\(0 \\ne 4\\).'],
  ['Für jede natürliche Zahl \\(n\\) ist \\(n^2 + n\\) gerade.', 'w', '\\(n^2 + n = n(n+1)\\): Von zwei Nachbarzahlen ist eine gerade.'],
  ['Für jede natürliche Zahl \\(n\\) ist \\(n^2 + n + 11\\) eine Primzahl.', 'f', 'Gegenbeispiel: \\(n = 10\\): \\(121 = 11 \\cdot 11\\).'],
  ['Zwei Rechtecke mit gleichem Flächeninhalt haben auch den gleichen Umfang.', 'f', 'Gegenbeispiel: \\(4 \\times 4\\) hat Umfang 16, \\(2 \\times 8\\) hat Umfang 20.'],
  ['Die Summe aus einer Zahl und ihrem Quadrat ist nie negativ.', 'f', 'Gegenbeispiel: \\(x = -0{,}5\\): \\(-0{,}5 + 0{,}25 < 0\\).'],
];
const ALLE_AUSSAGEN = [...AUSSAGEN, ...MEHR];
const hat = (t, ...teile) => teile.some((x) => t.includes(x));
const SCHWER = ALLE_AUSSAGEN.filter(([t]) => hat(t, 'reellen', 'x^2', 'natürliche Zahl \\(n', 'gleichem Flächeninhalt', 'ihrem Quadrat', 'zwischen 0 und 1'));
const MITTEL = ALLE_AUSSAGEN.filter((x) => !SCHWER.includes(x) && hat(x[0], 'Raute', 'Parallelogramm', 'Summe', 'Produkt', 'und durch', 'Diagonalen', 'Sehne', 'Primzahl', 'spitze', 'Dreiecke', 'Geraden'));
const LEICHT = ALLE_AUSSAGEN.filter((x) => !SCHWER.includes(x) && !MITTEL.includes(x));

function wahrFalsch(stufe) {
  const pool = { leicht: LEICHT, mittel: MITTEL, schwer: SCHWER }[stufe], n = stufe === 'leicht' ? 3 : 4;
  let auswahl = mischen(pool).slice(0, n);
  // nicht alle gleich: sonst rät man nach Muster
  if (auswahl.every((x) => x[1] === auswahl[0][1])) auswahl[n - 1] = wahl(pool.filter((x) => x[1] !== auswahl[0][1]));
  const tipp = stufe === 'schwer' ? 'Teste auch negative Zahlen, die 0 und Zahlen zwischen 0 und 1.' : 'Eine Aussage ist falsch, sobald es ein einziges Gegenbeispiel gibt.';
  return folge({ text: 'Entscheide, ob die Aussagen wahr oder falsch sind.', schritte: auswahl.map(([t, s, l], i) => auswahlSchritt({ id: `a${i}`, titel: `Aussage ${i + 1}`, frage: t, optionen: WF, soll: s, tipps: [tipp], loesung: l })) });
}

// ---------- Umkehrung ----------
function umkehrung(stufe) {
  // leicht: nur Sätze in Worten, sonst alle
  const e = wahl(stufe === 'leicht' ? SAETZE.filter((x) => !x.f && !x.S.includes('\\(')) : SAETZE);
  const orig = wennDann(e), richtig = wennDann(e, { vertauscht: true });
  const falschNicht = wennDann(e, { nicht: true });
  const optionen = mischen([richtig, orig, falschNicht]).map((t) => ({ id: t, text: t }));
  const schritte = [
    auswahlSchritt({ id: 'u', titel: 'Umkehrung', frage: 'Wie lautet die Umkehrung?', optionen, soll: richtig, tipps: ['Bei der Umkehrung tauschen Voraussetzung und Folgerung die Plätze.'], loesung: richtig }),
    auswahlSchritt({ id: 'w', titel: 'Wahrheitsgehalt', frage: 'Ist die Umkehrung wahr?', optionen: WF, soll: e.s, tipps: ['Lies die Umkehrung genau. Gilt sie wirklich immer?', 'Suche ein Gegenbeispiel.'], loesung: e.l }),
  ];
  if (stufe === 'mittel') schritte.push(auswahlSchritt({ id: 'g', titel: 'Genau dann, wenn', frage: 'Darf man aus Satz und Umkehrung einen „Genau dann, wenn“-Satz bilden?', optionen: ja_nein, soll: e.s === 'w' ? 'j' : 'n', tipps: ['„Genau dann, wenn“ bedeutet: Beide Richtungen gelten.'], loesung: e.s === 'w' ? 'Ja. Der Satz und seine Umkehrung sind beide wahr.' : 'Nein. Der Satz ist wahr, die Umkehrung aber nicht.' }));
  if (stufe === 'schwer') {
    const kontra = wennDann(e, { vertauscht: true, nicht: true });
    schritte.push(
      auswahlSchritt({ id: 'k', titel: 'Vertauschen und verneinen', frage: 'Welcher Satz entsteht, wenn du Voraussetzung und Folgerung vertauschst und beide verneinst?', optionen: mischen([kontra, falschNicht, richtig]).map((t) => ({ id: t, text: t })), soll: kontra, tipps: ['Zuerst die Umkehrung bilden.', 'Dann in beiden Teilsätzen „nicht“ oder „kein“ einsetzen.'], loesung: kontra }),
      auswahlSchritt({ id: 'kw', titel: 'Gilt dieser Satz?', frage: 'Ist dieser neue Satz wahr?', optionen: WF, soll: 'w', tipps: ['Der Ausgangssatz ist wahr. Stell dir vor, die Folgerung trifft nicht zu. Kann dann die Voraussetzung stimmen?'], loesung: 'Wahr. Würde die Voraussetzung gelten, dann auch die Folgerung. Fehlt die Folgerung, kann also die Voraussetzung nicht gelten.' }),
    );
  }
  return folge({ text: `Gegeben ist die wahre Aussage: ${orig}`, schritte });
}

// ---------- Gegenbeispiel: leicht wird aus Vorschlägen gewählt ----------
const de = (v) => String(v).replace('.', '{,}');
function auswahlBeispiel(behauptung, richtig, andere, tipp, pruefen, warum) {
  const optionen = mischen([richtig, ...andere]).map((v) => ({ id: String(v), text: `\\(${de(v)}\\)` }));
  return folge({ text: `Behauptung: „${behauptung}“ Die Behauptung ist falsch.`, schritte: [
    auswahlSchritt({ id: 'g', titel: 'Gegenbeispiel wählen', frage: 'Welche Zahl ist ein Gegenbeispiel?', optionen, soll: String(richtig), tipps: ['Ein Gegenbeispiel erfüllt die Voraussetzung, aber nicht die Folgerung.', tipp], loesung: warum }),
    pruefen,
  ] });
}
const LEICHT_GEGEN = [
  () => {
    const a = zufall(2, 12), k = wahl([5, 7, 9, 11]), m = zufall(1, 5), r = a * k;
    return auswahlBeispiel(`Jede durch ${a} teilbare Zahl ist auch durch ${2 * a} teilbar.`, r, [2 * a * m, 2 * a * (m + 2), r + 1], `Prüfe zuerst: Welche Zahlen sind durch ${a} teilbar?`,
      zahlSchritt({ id: 'r', titel: 'Prüfen', frage: `Welcher Rest bleibt, wenn du ${r} durch ${2 * a} teilst?`, felder: [{ label: 'Rest =', soll: a }], tipps: [`Wie oft passt ${2 * a} ganz in ${r}?`], loesung: `\\(${r} = ${(k - 1) / 2} \\cdot ${2 * a} + ${a}\\), Rest ${a}` }),
      `${r} ist durch ${a} teilbar, aber nicht durch ${2 * a}.`);
  },
  () => {
    const n = zufall(2, 12);
    return auswahlBeispiel('Das Doppelte einer Zahl ist immer größer als die Zahl selbst.', -n, [zufall(1, 9), zufall(10, 20), 0.5], 'Probiere auch negative Zahlen aus.',
      zahlSchritt({ id: 'r', titel: 'Prüfen', frage: `Wie groß ist das Doppelte von \\(${-n}\\)?`, felder: [{ label: '2x =', soll: -2 * n }], tipps: ['Mal 2 rechnen, das Vorzeichen bleibt.'], loesung: `\\(2 \\cdot (${-n}) = ${-2 * n}\\), und \\(${-2 * n} < ${-n}\\)` }),
      `\\(${-2 * n}\\) ist kleiner als \\(${-n}\\).`);
  },
  () => {
    const x = zufall(2, 9) / 10;
    return auswahlBeispiel('Das Quadrat einer Zahl ist immer mindestens so groß wie die Zahl selbst.', x, [zufall(2, 6), -zufall(2, 6), 1], 'Probiere Zahlen zwischen 0 und 1.',
      zahlSchritt({ id: 'r', titel: 'Prüfen', frage: `Berechne \\(${de(x)}^2\\).`, felder: [{ label: 'x^2 =', soll: +(x * x).toFixed(2) }], tol: 0.001, tipps: [`\\(${de(x)} \\cdot ${de(x)}\\)`], loesung: `\\(${de(x)}^2 = ${de(+(x * x).toFixed(2))}\\), und das ist kleiner als \\(${de(x)}\\)` }),
      `\\(${de(x)}^2\\) ist kleiner als \\(${de(x)}\\).`);
  },
];
function gegenbeispiel(stufe) {
  if (stufe === 'leicht') return wahl(LEICHT_GEGEN)();
  const g = wahl((stufe === 'mittel' ? [0, 4, 5] : [1, 2, 3, 6]).map((i) => GEGEN[i]))();
  return folge({ text: g.text, schritte: g.schritte });
}

export const arten = [
  { id: 'wahrfalsch', titel: 'Wahr oder falsch?' },
  { id: 'umkehrung', titel: 'Umkehrung' },
  { id: 'gegenbeispiel', titel: 'Gegenbeispiel finden' },
];
const POOLS = { wahrfalsch: wahrFalsch, umkehrung, gegenbeispiel };
export function neueAufgabe(stufe, art) {
  if (!art || art === 'mix') art = wahl(arten).id;
  return POOLS[art](stufe);
}

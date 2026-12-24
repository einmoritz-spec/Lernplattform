// Trainer: Laplace-Wahrscheinlichkeiten – Würfel, Urnen, Skatblatt, Augensummen

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { teilAufgabe } from '../potenzen/gemeinsam.js';
import { T, bl, W_HINWEIS } from '../diagramme/teile.js';

export const titel = 'Laplace';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Wahrscheinlichkeit z/n
const teil = (titel2, frage, z, n, tipp, falsch = [], zusatz = '') => T({ titel: titel2, frage, soll: z / n, tipps: [tipp, '\\(P = \\dfrac{\\text{Anzahl der günstigen Ergebnisse}}{\\text{Anzahl der möglichen Ergebnisse}}\\)'], loesung: `${zusatz}P = ${bl(z, n)}`, falsch: falsch.filter((f) => Math.abs(f.wert - z / n) > 0.002) });
const anzahl = (titel2, frage, soll, tipps, loesung) => T({ titel: titel2, frage, tex: '\\text{Anzahl}', soll, typ: 'anzahl', tipps, loesung });
const bis = (n) => Array.from({ length: n }, (_, i) => i + 1);
const PAARE = bis(6).flatMap((a) => bis(6).map((b) => [a, b]));
const paare = (f) => PAARE.filter(([a, b]) => f(a, b));
const paarListe = (l) => l.map(([a, b]) => `(${a}|${b})`).join(',\\ ');

const EINFACH = {
  leicht: [
    () => { const [t, z] = wahl([['eine gerade Zahl', 3], ['eine Zahl größer als 4', 2], ['eine Primzahl', 3], ['höchstens eine 2', 2], ['eine Sechs', 1], ['eine Zahl kleiner als 6', 5]]); return teil('Würfel', `Ein Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, z, 6, 'Es gibt 6 gleich wahrscheinliche Ergebnisse.'); },
    () => { const r = zufall(2, 8), b = zufall(2, 8), g = zufall(1, 6); const [f, k] = wahl([['rot', r], ['blau', b], ['grün', g]]); return teil('Urne', `In einer Urne liegen ${r} rote, ${b} blaue und ${g} grüne Kugeln. Eine wird blind gezogen. Wie wahrscheinlich ist ${f}?`, k, r + b + g, 'Jede Kugel ist ein mögliches Ergebnis.', [{ wert: 1 / 3, hinweis: 'Zähle nicht die Farben, sondern die Kugeln.' }]); },
    () => { const n = wahl([8, 10, 12, 20]), k = zufall(1, n - 1); return teil('Glücksrad', `Ein Glücksrad hat ${n} gleich große Felder, ${k} davon sind Gewinnfelder. Wie groß ist die Gewinnwahrscheinlichkeit?`, k, n, 'Gewinnfelder durch alle Felder.'); },
    () => { const n = wahl([20, 25, 40, 50]), k = zufall(2, 9); return teil('Lostopf', `In einem Lostopf sind ${n} Lose, davon ${k} Gewinne. Du ziehst als Erste. Wie wahrscheinlich ist ein Gewinn?`, k, n, 'Gewinne durch alle Lose.', [{ wert: k / (n - k), hinweis: 'Im Nenner stehen alle Lose, nicht nur die Nieten.' }]); },
  ],
  mittel: [
    () => { const n = wahl([20, 30, 50]), t = wahl([3, 4, 7]), k = Math.floor(n / t); return teil('Zahlenlos', `Aus den Zahlen 1 bis ${n} wird eine zufällig gezogen. Wie wahrscheinlich ist eine durch ${t} teilbare Zahl?`, k, n, `Zähle die Vielfachen von ${t} bis ${n}.`); },
    () => { const r = zufall(2, 6), b = zufall(2, 6), g = zufall(2, 6), w = zufall(2, 6); return teil('Zwei Farben', `In einer Kiste liegen ${r} rote, ${b} blaue, ${g} grüne und ${w} weiße Bälle. Wie wahrscheinlich ist ein roter oder ein blauer Ball?`, r + b, r + b + g + w, 'Günstig sind alle roten und alle blauen Bälle.'); },
    () => { const [wort, b] = wahl([['MISSISSIPPI', 'S'], ['MATHEMATIK', 'A'], ['ANANAS', 'A'], ['RHABARBER', 'R'], ['KAKADU', 'K']]); const k = [...wort].filter((c) => c === b).length; return teil('Buchstabenkarten', `Jeder Buchstabe des Wortes ${wort} steht auf einer eigenen Karte. Eine Karte wird gezogen. Wie wahrscheinlich ist ein ${b}?`, k, wort.length, 'Gleiche Buchstaben zählen einzeln, es sind verschiedene Karten.'); },
    () => { const n = wahl([30, 40, 60]); const q = Math.floor(Math.sqrt(n)); return teil('Quadratzahlen', `Ein fairer Zufallsgenerator liefert eine ganze Zahl von 1 bis ${n}. Wie wahrscheinlich ist eine Quadratzahl?`, q, n, 'Quadratzahlen: 1, 4, 9, 16, …'); },
  ],
  schwer: [
    () => { const [z, n] = wahl([[2, 5], [3, 8], [1, 4], [3, 7], [2, 9]]), m = zufall(2, 6); return anzahl('Rückwärts', `In einer Urne liegen ${z * m} rote Kugeln und sonst nur blaue. Die Wahrscheinlichkeit für Rot ist \\(\\frac{${z}}{${n}}\\). Wie viele Kugeln sind es insgesamt?`, n * m, [`${z * m} Kugeln sind ${z} Teile von ${n} gleich großen Teilen.`, 'Berechne zuerst einen Teil.'], `${z * m} : ${z} = ${m},\\quad ${m} \\cdot ${n} = ${n * m}`); },
    () => { const r = zufall(2, 5), b = r + zufall(3, 8); return anzahl('Kugeln dazulegen', `In einem Beutel sind ${r} rote und ${b} blaue Kugeln. Wie viele rote Kugeln muss man dazulegen, damit Rot die Wahrscheinlichkeit \\(\\frac{2}{3}\\) hat?`, 2 * b - r, ['Bei \\(\\frac{2}{3}\\) Rot gibt es doppelt so viele rote wie blaue Kugeln.', `Es bleiben ${b} blaue Kugeln.`], `2 \\cdot ${b} - ${r} = ${2 * b - r}`); },
    () => { const r = zufall(3, 7), b = zufall(3, 7), x = zufall(1, r - 1); return teil('Nach dem Entnehmen', `In einer Urne sind ${r} rote und ${b} blaue Kugeln. ${x === 1 ? 'Eine rote Kugel wird' : `${x} rote Kugeln werden`} herausgenommen. Wie groß ist jetzt die Wahrscheinlichkeit für Rot?`, r - x, r + b - x, 'Sowohl die roten Kugeln als auch alle Kugeln werden weniger.', [{ wert: (r - x) / (r + b), hinweis: 'Auch die Gesamtzahl hat sich verkleinert.' }]); },
    () => { const n = wahl([60, 90, 100]), a = 6, k = Math.floor(n / 2) + Math.floor(n / 3) - Math.floor(n / a); return teil('Zwei Teiler', `Aus den Zahlen 1 bis ${n} wird eine gezogen. Wie wahrscheinlich ist eine Zahl, die durch 2 oder durch 3 teilbar ist?`, k, n, 'Zahlen, die durch 6 teilbar sind, darfst du nur einmal zählen.', [{ wert: (Math.floor(n / 2) + Math.floor(n / 3)) / n, hinweis: 'Die Vielfachen von 6 hast du doppelt gezählt.' }]); },
  ],
};

const GEGEN = {
  leicht: [
    () => { const [t, z] = wahl([['keine Sechs', 5], ['keine gerade Zahl', 3], ['keine 1 und keine 2', 4], ['keine Zahl größer als 4', 4]]); return teil('Würfel', `Ein Würfel wird geworfen. Wie wahrscheinlich ist ${t}?`, z, 6, 'Zähle die Augenzahlen, die noch erlaubt sind.'); },
    () => { const r = zufall(2, 6), b = zufall(2, 6); return teil('Nicht rot', `In einer Tüte sind ${r} rote und ${b} gelbe Gummibärchen. Wie wahrscheinlich ist es, kein rotes zu ziehen?`, b, r + b, 'Gegenereignis zu „rot“.'); },
    () => { const p = 5 * zufall(1, 17); return T({ titel: 'Wetterbericht', frage: `Ein Wetterbericht gibt die Regenwahrscheinlichkeit mit ${p} % an. Wie wahrscheinlich bleibt es trocken?`, soll: 1 - p / 100, tipps: ['Beide Wahrscheinlichkeiten ergeben zusammen 100 %.'], loesung: `P = 100\\,\\% - ${p}\\,\\% = ${100 - p}\\,\\%` }); },
    () => { const n = wahl([50, 100, 200]), k = zufall(3, 19); return teil('Losbude', `Von ${n} Losen sind ${k} Gewinne. Wie groß ist die Wahrscheinlichkeit für eine Niete?`, n - k, n, 'Niete ist das Gegenereignis von Gewinn.'); },
  ],
  mittel: [
    () => { const n = wahl([20, 24, 40]), t = wahl([3, 5, 6]), k = Math.floor(n / t); return teil('Nicht teilbar', `Aus den Zahlen 1 bis ${n} wird eine gezogen. Wie wahrscheinlich ist eine Zahl, die nicht durch ${t} teilbar ist?`, n - k, n, `Zähle zuerst die Vielfachen von ${t}.`, [{ wert: k / n, hinweis: 'Das ist die Wahrscheinlichkeit für „teilbar“. Gefragt ist das Gegenteil.' }]); },
    () => { const [t, k] = wahl([['kein Ass', 4], ['kein Herz', 8], ['keine Bildkarte (Bube, Dame, König)', 12]]); return teil('Skatblatt', `Aus einem Skatblatt (32 Karten) wird eine Karte gezogen. Wie wahrscheinlich ist es, dass es ${t} ist?`, 32 - k, 32, 'Berechne zuerst, wie viele Karten nicht erlaubt sind.'); },
    () => teil('Münzen', 'Zwei Münzen werden geworfen. Wie wahrscheinlich ist mindestens einmal „Kopf“?', 3, 4, 'Gegenereignis: zweimal „Zahl“.', [{ wert: 1 / 2, hinweis: 'Schreibe alle vier Ergebnisse auf.' }]),
    () => { const s = wahl([3, 4, 5]), l = paare((a, b) => a + b <= s).length; return teil('Augensumme', `Zwei Würfel werden geworfen. Wie wahrscheinlich ist eine Augensumme größer als ${s}?`, 36 - l, 36, `Zähle zuerst die Paare mit Augensumme höchstens ${s}.`); },
  ],
  schwer: [
    () => teil('Mindestens eine Sechs', 'Zwei Würfel werden geworfen. Wie wahrscheinlich ist mindestens eine Sechs?', 11, 36, 'Gegenereignis: Keiner der beiden Würfel zeigt eine Sechs.', [{ wert: 1 / 3, hinweis: 'Der Fall mit zwei Sechsen wird so doppelt gezählt. Nutze das Gegenereignis.' }], '1 - \\frac{25}{36} = \\frac{11}{36},\\quad '),
    () => { const n = wahl([3, 4, 5]); return teil('Mehrere Münzen', `${n} Münzen werden geworfen. Wie wahrscheinlich ist mindestens einmal „Zahl“?`, 2 ** n - 1, 2 ** n, 'Gegenereignis: alle Münzen zeigen „Kopf“.', [{ wert: n / 2 ** n, hinweis: 'Es zählen alle Ergebnisse mit einer oder mehr „Zahl“.' }], `1 - \\frac{1}{${2 ** n}},\\quad `); },
    () => teil('Gerades Produkt', 'Zwei Würfel werden geworfen. Wie wahrscheinlich ist es, dass das Produkt der Augenzahlen gerade ist?', 27, 36, 'Das Produkt ist nur ungerade, wenn beide Zahlen ungerade sind.', [], '1 - \\frac{9}{36},\\quad '),
    () => { const n = wahl([4, 5, 8]), k = zufall(1, n - 2); return anzahl('Rückwärts', `Die Wahrscheinlichkeit für „kein Gewinn“ ist \\(\\frac{${n - k}}{${n}}\\). Ein Glücksrad hat ${n * 3} gleich große Felder. Wie viele davon sind Gewinnfelder?`, 3 * k, ['Bestimme zuerst die Wahrscheinlichkeit für einen Gewinn.', `\\(1 - \\frac{${n - k}}{${n}}\\)`], `\\left(1 - \\frac{${n - k}}{${n}}\\right) \\cdot ${n * 3} = ${3 * k}`); },
  ],
};

// Skatblatt als Übersicht
function blatt() {
  const werte = ['7', '8', '9', '10', 'B', 'D', 'K', 'A'], farben = [['♣', '#0f172a', 'Kreuz'], ['♠', '#0f172a', 'Pik'], ['♥', '#dc2626', 'Herz'], ['♦', '#dc2626', 'Karo']];
  let s = '';
  farben.forEach(([z, f, name], i) => {
    s += `<text x="4" y="${24 + i * 34}" font-size="12" fill="#334155">${name}</text>`;
    werte.forEach((w, j) => { s += `<rect x="${48 + j * 38}" y="${6 + i * 34}" width="33" height="28" rx="4" fill="#fff" stroke="#94a3b8"/><text x="${64.5 + j * 38}" y="${25 + i * 34}" font-size="13" text-anchor="middle" fill="${f}">${z}${w}</text>`; });
  });
  return `<svg viewBox="0 0 356 144" width="100%" role="img" aria-label="Alle 32 Karten eines Skatblatts: vier Farben mit je 7, 8, 9, 10, Bube, Dame, König, Ass" style="display:block;max-width:460px;margin:10px auto 0;background:#fff;border-radius:8px;font-family:Inter,system-ui,sans-serif">${s}</svg>`;
}
const karte = (t, z, tipp, falsch) => teil('Skatblatt', `Wie wahrscheinlich ist ${t}?`, z, 32, tipp, falsch);
const KARTEN = {
  leicht: [
    () => { const f = wahl(['Herz', 'Kreuz', 'Pik', 'Karo']); return karte(`eine ${f}-Karte`, 8, 'Jede Farbe hat 8 Karten.'); },
    () => { const [t, z] = wahl([['ein Ass', 4], ['ein König', 4], ['eine Sieben', 4], ['ein Bube', 4]]); return karte(t, z, 'Jeder Wert kommt in jeder der vier Farben einmal vor.'); },
    () => karte('eine rote Karte (Herz oder Karo)', 16, 'Herz und Karo sind rot.'),
    () => { const f = wahl(['Herz', 'Kreuz', 'Pik', 'Karo']), w = wahl(['Ass', 'Dame', 'König']); return karte(`genau die Karte ${f}-${w}`, 1, 'Diese Karte gibt es nur einmal.'); },
  ],
  mittel: [
    () => karte('eine Dame oder ein König', 8, 'Zähle beide Werte in allen vier Farben.'),
    () => karte('eine Bildkarte (Bube, Dame oder König)', 12, 'Drei Werte in vier Farben.'),
    () => { const f = wahl(['Herz', 'Pik']), [w, t] = wahl([['Ass', 'ein Ass'], ['König', 'ein König']]); return karte(`eine ${f}-Karte oder ${t}`, 11, `Eine Karte ist beides: ${f}-${w}. Zähle sie nur einmal.`, [{ wert: 12 / 32, hinweis: 'Eine Karte hast du doppelt gezählt.' }]); },
    () => karte('eine rote Bildkarte', 6, 'Bildkarten (Bube, Dame, König) in Herz und Karo.'),
  ],
  schwer: [
    () => karte('weder Herz noch Ass', 21, 'Zähle zuerst „Herz oder Ass“ und nutze das Gegenereignis.', [{ wert: 20 / 32, hinweis: 'Das Herz-Ass darfst du nur einmal abziehen.' }]),
    () => { const w = wahl(['Ass', 'König', 'Dame']); return teil('Zweite Karte', `Die erste gezogene Karte war ${w === 'Dame' ? 'eine Dame' : `ein ${w}`}. Sie wird nicht zurückgelegt. Wie wahrscheinlich ist bei der zweiten Karte wieder ${w === 'Dame' ? 'eine' : 'ein'} ${w}?`, 3, 31, 'Wie viele passende Karten und wie viele Karten sind noch im Stapel?', [{ wert: 4 / 32, hinweis: 'Eine Karte fehlt schon.' }, { wert: 3 / 32, hinweis: 'Auch die Gesamtzahl der Karten ist um eins kleiner.' }]); },
    () => { const k = zufall(2, 6); return teil('Ohne Herz', `Vom Skatblatt wurden ${k} Herz-Karten entfernt. Wie wahrscheinlich ist jetzt eine Herz-Karte?`, 8 - k, 32 - k, 'Es fehlen Karten bei Herz und beim Gesamtstapel.'); },
    () => { const [t, z] = wahl([['ein schwarzer Bube oder ein rotes Ass', 4], ['eine Zahlenkarte (7, 8, 9, 10) in Schwarz', 8], ['eine Karte, die keine Bildkarte und kein Ass ist', 16]]); return karte(t, z, 'Gehe die Farben einzeln durch.'); },
  ],
};

function tabelle(gefuellt) {
  let s = '<rect x="0" y="0" width="238" height="238" fill="#fff"/><text x="17" y="22" font-size="12" text-anchor="middle" fill="#64748b">+</text>';
  bis(6).forEach((i) => {
    s += `<text x="${17 + i * 34}" y="22" font-size="13" font-weight="700" text-anchor="middle">${i}</text><text x="17" y="${22 + i * 34}" font-size="13" font-weight="700" text-anchor="middle">${i}</text>`;
    bis(6).forEach((j) => { s += `<rect x="${i * 34}" y="${j * 34}" width="34" height="34" fill="none" stroke="#cbd5e1"/>`; if (gefuellt) s += `<text x="${17 + i * 34}" y="${22 + j * 34}" font-size="13" text-anchor="middle" fill="#334155">${i + j}</text>`; });
  });
  return `<svg viewBox="-1 -1 240 240" width="100%" role="img" aria-label="Tabelle aller Augensummen zweier Würfel" style="display:block;max-width:300px;margin:10px auto 0;border-radius:8px;font-family:Inter,system-ui,sans-serif">${s}</svg>`;
}
const summeTeil = (s) => { const l = paare((a, b) => a + b === s); return teil('Augensumme', `Wie wahrscheinlich ist die Augensumme ${s}?`, l.length, 36, 'Wie viele der 36 Paare haben diese Summe?', [{ wert: 1 / 11, hinweis: 'Die 11 Augensummen sind nicht gleich wahrscheinlich. Zähle die Paare.' }], `\\text{${l.length} passende Paare: }`); };
const bedingung = (frage, f, tipp) => { const l = paare(f); return teil('Zwei Würfel', `Wie wahrscheinlich ${frage}?`, l.length, 36, tipp, [], `\\text{${l.length} passende Paare: }`); };
const AUGEN = {
  leicht: [
    () => summeTeil(wahl([2, 3, 4])), () => summeTeil(wahl([5, 6, 7])), () => summeTeil(wahl([8, 9, 10, 11, 12])),
    () => { const s = zufall(4, 10); return anzahl('Paare zählen', `Wie viele Paare (erster Würfel, zweiter Würfel) haben die Augensumme ${s}?`, paare((a, b) => a + b === s).length, ['(2|3) und (3|2) sind zwei verschiedene Paare.'], `${paarListe(paare((a, b) => a + b === s))},\\ \\text{also } ${paare((a, b) => a + b === s).length}`); },
  ],
  mittel: [
    () => summeTeil(zufall(4, 10)),
    () => { const s = wahl([9, 10, 11]); return bedingung(`ist eine Augensumme von mindestens ${s}`, (a, b) => a + b >= s, '„Mindestens“ heißt: diese Summe oder eine größere.'); },
    () => { const s = wahl([4, 5, 6]); return bedingung(`ist eine Augensumme kleiner als ${s}`, (a, b) => a + b < s, `Die Summe ${s} selbst zählt nicht mit.`); },
    () => bedingung('ist eine gerade Augensumme', (a, b) => (a + b) % 2 === 0, 'Zähle in jeder Zeile die passenden Felder.'),
  ],
  schwer: [
    () => { const t = wahl([3, 4, 5]); return bedingung(`ist eine durch ${t} teilbare Augensumme`, (a, b) => (a + b) % t === 0, `Welche Summen sind durch ${t} teilbar? Addiere deren Anzahlen.`); },
    () => { const d = wahl([1, 2, 3]); return bedingung(`unterscheiden sich die beiden Augenzahlen genau um ${d}`, (a, b) => Math.abs(a - b) === d, 'Zähle beide Reihenfolgen.'); },
    () => { const p = wahl([4, 6, 12]); return bedingung(`ist das Produkt der Augenzahlen gleich ${p}`, (a, b) => a * b === p, 'Suche alle Zerlegungen in zwei Faktoren von 1 bis 6.'); },
    () => bedingung('ist die Augensumme eine Primzahl', (a, b) => [2, 3, 5, 7, 11].includes(a + b), 'Primzahlen von 2 bis 12: 2, 3, 5, 7, 11.'),
    () => T({ titel: 'Vergleich', frage: 'Um wie viel ist die Augensumme 7 wahrscheinlicher als die Augensumme 4? Gib den Unterschied der Wahrscheinlichkeiten an.', tex: '\\text{Unterschied}', soll: 3 / 36, tipps: ['Berechne beide Wahrscheinlichkeiten.', 'Ziehe sie voneinander ab.'], loesung: '\\frac{6}{36} - \\frac{3}{36} = \\frac{3}{36} = \\frac{1}{12}' }),
  ],
};

const MEHR = {
  leicht: [
    () => { const [t, z] = wahl([['zweimal „Kopf“', 1], ['genau einmal „Kopf“', 2], ['zweimal dasselbe', 2]]); return teil('Zwei Münzen', `Eine Münze wird zweimal geworfen. Wie wahrscheinlich ist ${t}?`, z, 4, 'Schreibe alle vier Ergebnisse auf: KK, KZ, ZK, ZZ.', t.startsWith('genau') ? [{ wert: 1 / 3, hinweis: 'KZ und ZK sind zwei verschiedene Ergebnisse.' }] : []); },
    () => teil('Pasch', 'Zwei Würfel werden geworfen. Wie wahrscheinlich ist ein Pasch (beide gleich)?', 6, 36, 'Wie viele der 36 Paare haben zweimal dieselbe Zahl?'),
    () => { const a = zufall(1, 6), b = zufall(1, 6); return teil('Bestimmtes Paar', `Ein Würfel wird zweimal geworfen. Wie wahrscheinlich ist zuerst eine ${a}, dann eine ${b}?`, 1, 36, 'Es gibt 36 gleich wahrscheinliche Paare.'); },
    () => { const k = wahl([2, 3, 4]); return anzahl('Ergebnisse zählen', `${k} Münzen werden nacheinander geworfen. Wie viele verschiedene Ergebnisfolgen gibt es?`, 2 ** k, ['Jeder Wurf hat 2 Möglichkeiten.'], `${Array(k).fill(2).join(' \\cdot ')} = ${2 ** k}`); },
  ],
  mittel: [
    () => { const k = wahl([1, 2]); return teil('Drei Münzen', `Drei Münzen werden geworfen. Wie wahrscheinlich ist genau ${k}-mal „Kopf“?`, 3, 8, 'Schreibe alle 8 Ergebnisse auf (KKK, KKZ, …).'); },
    () => bedingung('zeigt genau einer von zwei Würfeln eine Sechs', (a, b) => (a === 6) !== (b === 6), 'Die Sechs kann beim ersten oder beim zweiten Würfel liegen.'),
    () => bedingung('ist beim Würfeln mit zwei Würfeln die erste Zahl größer als die zweite', (a, b) => a > b, 'Von den 36 Paaren sind 6 gleich. Der Rest teilt sich gerecht auf.'),
    () => { const m = zufall(4, 6), h = zufall(2, 4); return teil('Kombinieren', `Im Schrank liegen ${h} Hosen und ${m} Shirts. Genau eine Hose und ein Shirt sind blau. Du greifst blind eine Hose und ein Shirt. Wie wahrscheinlich ist beides blau?`, 1, h * m, 'Wie viele Kombinationen aus Hose und Shirt gibt es?'); },
  ],
  schwer: [
    () => teil('Drei Würfel', 'Drei Würfel werden geworfen. Wie wahrscheinlich sind drei verschiedene Augenzahlen?', 120, 216, 'Für den zweiten Würfel bleiben 5 passende Zahlen, für den dritten 4.', [], '\\frac{6 \\cdot 5 \\cdot 4}{6^3},\\quad '),
    () => teil('Drei Würfel', 'Drei Würfel werden geworfen. Wie wahrscheinlich sind drei gleiche Augenzahlen?', 6, 216, 'Wie viele der 216 Ergebnisse haben dreimal dieselbe Zahl?', [{ wert: 1 / 216, hinweis: 'Es gibt sechs solche Ergebnisse: 111 bis 666.' }]),
    () => { const n = wahl([3, 4]); return teil('Genau zweimal', `${n} Münzen werden geworfen. Wie wahrscheinlich ist genau zweimal „Zahl“?`, n === 3 ? 3 : 6, 2 ** n, 'Auf welche Plätze kann sich die „Zahl“ verteilen?'); },
    () => bedingung('ist bei zwei Würfeln mindestens eine Augenzahl größer als 4', (a, b) => a > 4 || b > 4, 'Gegenereignis: beide Würfel zeigen höchstens 4.'),
  ],
};

const ARTEN = {
  einfach: { vorrat: EINFACH },
  gegenereignis: { vorrat: GEGEN },
  mehrstufig: { vorrat: MEHR },
  karten: { vorrat: KARTEN, text: () => `Aus einem gut gemischten Skatblatt wird eine Karte gezogen.${blatt()}` },
  augensumme: { vorrat: AUGEN, text: (stufe) => `Zwei Würfel werden geworfen. Es gibt 36 gleich wahrscheinliche Paare.${stufe === 'leicht' ? tabelle(true) : stufe === 'mittel' ? tabelle(false) : ''}` },
};

export const arten = [
  { id: 'einfach', titel: 'Einfache Laplace-Versuche' },
  { id: 'gegenereignis', titel: 'Gegenereignis' },
  { id: 'mehrstufig', titel: 'Mehrere Würfe' },
  { id: 'karten', titel: 'Kartenspiel' },
  { id: 'augensumme', titel: 'Augensumme zweier Würfel' },
];
export function neueAufgabe(stufe, art) {
  const a = ARTEN[art] || ARTEN[wahl(arten).id];
  const gen = mischen(a.vorrat[stufe] || a.vorrat.mittel);
  const teile = [];
  for (const g of gen) { const t = g(); if (teile.length < 3 && !teile.some((x) => x.frage === t.frage)) teile.push(t); }
  return teilAufgabe(a.text ? `${a.text(stufe)}<span style="display:block;margin-top:6px">${W_HINWEIS}</span>` : `Berechne die Wahrscheinlichkeit. ${W_HINWEIS}`, teile);
}

// Textaufgaben zu mehrstufigen Zufallsversuchen: Elfmeter, Quiz, Ampeln, Mindestens-Aufgaben

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge } from '../funktionsklassen/gemeinsam.js';
import { S, nz, dk, gl, bruch, W_HINWEIS } from '../diagramme/teile.js';
import { stufenBaum, baum } from '../diagramme/bild.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const NAMEN = ['Amira', 'Bela', 'Charlotte', 'Dario', 'Enna', 'Felix', 'Greta', 'Hamid', 'Ida', 'Kerem', 'Lotta', 'Mats'];
const W = (id, titel2, frage, soll, tipps, loesung, falsch = []) => S({ id, titel: titel2, frage, felder: [{ label: 'P =', soll, typ: 'w' }], tipps, loesung: `\\(${loesung}\\)`, falsch: falsch.filter((f) => Math.abs(f.wert - soll) > 0.002) });
const stufe2 = (k, p) => [[k[0], dk(p)], [k[1], dk(1 - p)]];

// ---------- Elfmeter und Freiwürfe ----------
const SPORT = [
  { wo: 'Beim Elfmeter', tut: 'schießt', was: 'Elfmeter', tor: 'trifft', k: ['T', 'F'] },
  { wo: 'Beim Basketball', tut: 'wirft', was: 'Freiwürfe', tor: 'trifft', k: ['T', 'F'] },
  { wo: 'Beim Handball', tut: 'wirft', was: 'Siebenmeter', tor: 'trifft', k: ['T', 'F'] },
];
function elfmeter(stufe) {
  const s = wahl(SPORT), [a, b] = mischen(NAMEN);
  if (stufe === 'leicht') {
    const p = zufall(6, 9) / 10;
    return folge({ text: `${s.wo} ${s.tor} ${a} mit der Wahrscheinlichkeit ${dk(p * 100)} %. ${a} ${s.tut} zwei ${s.was}. ${W_HINWEIS}${stufenBaum([stufe2(s.k, p), stufe2(s.k, p)])}`, schritte: [
      W('beide', 'Zwei Treffer', 'Wie wahrscheinlich sind zwei Treffer?', p * p, ['Entlang des Pfades multiplizieren.'], `${nz(p)} \\cdot ${nz(p)} = ${nz(p * p)}`, [{ wert: 2 * p, hinweis: 'Wahrscheinlichkeiten entlang eines Pfades werden multipliziert.' }]),
      W('keiner', 'Kein Treffer', 'Wie wahrscheinlich ist kein Treffer?', (1 - p) ** 2, ['Wie groß ist die Wahrscheinlichkeit für einen Fehlschuss?'], `${nz(1 - p)} \\cdot ${nz(1 - p)} = ${nz((1 - p) ** 2)}`),
    ] });
  }
  if (stufe === 'mittel') {
    const p = zufall(6, 9) / 10, q = 1 - p;
    return folge({ text: `${s.wo} ${s.tor} ${a} mit der Wahrscheinlichkeit ${dk(p * 100)} %. ${a} ${s.tut} dreimal, die Versuche sind unabhängig. ${W_HINWEIS}`, schritte: [
      W('alle', 'Dreimal Treffer', 'Wie wahrscheinlich sind drei Treffer?', p ** 3, ['Ein einziger Pfad.'], `${nz(p)}^3 = ${nz(p ** 3)}`),
      W('zwei', 'Genau zwei Treffer', 'Wie wahrscheinlich sind genau zwei Treffer?', 3 * p * p * q, ['Der Fehlschuss kann an drei Stellen liegen.', 'Berechne einen Pfad und zähle, wie viele es gibt.'], `3 \\cdot ${nz(p)}^2 \\cdot ${nz(q)} = ${nz(3 * p * p * q)}`, [{ wert: p * p * q, hinweis: 'Es gibt drei solche Pfade.' }]),
      W('mind', 'Mindestens ein Fehlschuss', 'Wie wahrscheinlich ist mindestens ein Fehlschuss?', 1 - p ** 3, ['Das Gegenteil davon ist „drei Treffer“.'], `1 - ${nz(p ** 3)} = ${nz(1 - p ** 3)}`),
    ] });
  }
  if (Math.random() < 0.5) {
    const p = zufall(5, 9) / 10;
    return folge({ text: `${a} weiß aus langer Erfahrung: Die Wahrscheinlichkeit, bei zwei ${s.wo === 'Beim Elfmeter' ? 'Elfmetern' : 'Würfen'} zweimal zu treffen, ist ${dk(p * p * 100)} %. Jeder Versuch gelingt mit derselben Wahrscheinlichkeit.`, schritte: [
      S({ id: 'p', titel: 'Rückwärts', frage: 'Wie groß ist die Trefferwahrscheinlichkeit für einen einzelnen Versuch? Gib sie in Prozent an.', felder: [{ label: 'p =', soll: 100 * p, typ: 'p', nach: '\\%' }], tipps: ['\\(p \\cdot p\\) ist die gegebene Wahrscheinlichkeit.', 'Ziehe die Wurzel.'], loesung: `\\(p = \\sqrt{${nz(p * p)}} = ${nz(p)}\\), also ${dk(p * 100)} %`, falsch: [{ wert: 50 * p * p, hinweis: 'Nicht halbieren: Die Wahrscheinlichkeit wird mit sich selbst multipliziert.' }] }),
      W('eins', 'Genau einmal', 'Wie wahrscheinlich ist bei zwei Versuchen genau ein Treffer?', 2 * p * (1 - p), ['Zwei Pfade: erst Treffer, dann daneben, oder umgekehrt.'], `2 \\cdot ${nz(p)} \\cdot ${nz(1 - p)} = ${nz(2 * p * (1 - p))}`),
    ] });
  }
  const p = zufall(7, 9) / 10, q = zufall(5, 6) / 10;
  return folge({ text: `${s.wo} ${s.tor} ${a} mit ${dk(p * 100)} % und ${b} mit ${dk(q * 100)} %. Beide ${s.tut === 'schießt' ? 'schießen' : 'werfen'} zweimal. ${W_HINWEIS}`, schritte: [
    W('a', `Zwei Treffer von ${a}`, `Wie wahrscheinlich trifft ${a} zweimal?`, p * p, ['Ein Pfad mit zwei Treffern.'], `${nz(p)}^2 = ${nz(p * p)}`),
    W('alle', 'Vier Treffer', 'Wie wahrscheinlich gehen alle vier Versuche hinein?', p * p * q * q, ['Alle vier Äste multiplizieren.'], `${nz(p)}^2 \\cdot ${nz(q)}^2 = ${nz(p * p * q * q)}`),
    W('mind', 'Mindestens ein Fehlversuch', 'Wie wahrscheinlich geht mindestens ein Versuch daneben?', 1 - p * p * q * q, ['Gegenereignis zu „alle vier hinein“.'], `1 - ${nz(p * p * q * q)} = ${nz(1 - p * p * q * q)}`),
  ] });
}

// ---------- Quiz ----------
function quiz(stufe) {
  const a = wahl(NAMEN);
  if (stufe === 'leicht') {
    const m = wahl([2, 4, 5]), p = 1 / m;
    return folge({ text: `Ein Quiz hat zwei Fragen mit je ${m} Antworten, nur eine ist richtig. ${a} rät bei beiden. ${W_HINWEIS}${stufenBaum([[['r', `1/${m}`], ['f', `${m - 1}/${m}`]], [['r', `1/${m}`], ['f', `${m - 1}/${m}`]]])}`, schritte: [
      W('beide', 'Beide richtig', `Wie wahrscheinlich hat ${a} beide Fragen richtig?`, p * p, ['Entlang des Pfades multiplizieren.'], `\\frac{1}{${m}} \\cdot \\frac{1}{${m}} = \\frac{1}{${m * m}}`, [{ wert: 2 * p, hinweis: 'Zwei richtige Antworten sind unwahrscheinlicher als eine.' }]),
      W('keine', 'Beide falsch', 'Wie wahrscheinlich sind beide falsch?', (1 - p) ** 2, ['Mit welcher Wahrscheinlichkeit rät man falsch?'], `\\frac{${m - 1}}{${m}} \\cdot \\frac{${m - 1}}{${m}} = \\frac{${(m - 1) ** 2}}{${m * m}}`),
    ] });
  }
  if (stufe === 'mittel') {
    const m = wahl([3, 4]), n = m * m * m, f = m - 1;
    return folge({ text: `Ein Test hat drei Fragen mit je ${m} Antworten, nur eine ist richtig. ${a} rät bei allen. ${W_HINWEIS}`, schritte: [
      W('alle', 'Alles richtig', 'Wie wahrscheinlich sind alle drei richtig?', 1 / n, ['Ein Pfad mit drei richtigen Antworten.'], `\\left(\\frac{1}{${m}}\\right)^3 = \\frac{1}{${n}}`),
      W('genau', 'Genau zwei richtig', 'Wie wahrscheinlich sind genau zwei Antworten richtig?', (3 * f) / n, ['Die falsche Antwort kann an drei Stellen sein.'], `3 \\cdot \\left(\\frac{1}{${m}}\\right)^2 \\cdot \\frac{${f}}{${m}} = ${bruch(3 * f, n)}`, [{ wert: f / n, hinweis: 'Es gibt drei passende Pfade.' }]),
      W('mind', 'Mindestens eine richtig', 'Wie wahrscheinlich ist mindestens eine Antwort richtig?', 1 - f ** 3 / n, ['Gegenereignis: alle falsch.'], `1 - \\left(\\frac{${f}}{${m}}\\right)^3 = ${bruch(n - f ** 3, n)}`, [{ wert: 3 / m, hinweis: 'Addieren geht hier nicht. Nutze das Gegenereignis.' }]),
    ] });
  }
  // unterschiedliche Fragen
  const [x, y, z] = mischen([2, 3, 4, 5]).slice(0, 3);
  const N = x * y * z, zwei = (x - 1) + (y - 1) + (z - 1);
  return folge({ text: `Drei Quizfragen haben ${x}, ${y} und ${z} Antwortmöglichkeiten, jeweils ist genau eine richtig. ${a} rät. Wer mindestens zwei Fragen richtig beantwortet, gewinnt. ${W_HINWEIS}`, schritte: [
    W('alle', 'Alle richtig', 'Wie wahrscheinlich sind alle drei richtig?', 1 / N, ['Die drei Wahrscheinlichkeiten multiplizieren.'], `\\frac{1}{${x}} \\cdot \\frac{1}{${y}} \\cdot \\frac{1}{${z}} = \\frac{1}{${N}}`),
    W('zwei', 'Genau zwei', 'Wie wahrscheinlich sind genau zwei Antworten richtig?', zwei / N, ['Es gibt drei Pfade, jeder mit einer anderen falschen Frage.', 'Die Pfade sind verschieden wahrscheinlich. Berechne jeden einzeln.'], `\\frac{${x - 1}}{${N}} + \\frac{${y - 1}}{${N}} + \\frac{${z - 1}}{${N}} = ${bruch(zwei, N)}`),
    W('gewinn', 'Gewinnen', `Mit welcher Wahrscheinlichkeit gewinnt ${a}?`, (zwei + 1) / N, ['„Mindestens zwei“ heißt: genau zwei oder alle drei.'], `${bruch(zwei, N)} + \\frac{1}{${N}} = ${bruch(zwei + 1, N)}`, [{ wert: zwei / N, hinweis: 'Auch drei richtige Antworten gewinnen.' }]),
  ] });
}

// ---------- Ampeln ----------
function ampeln(stufe) {
  const a = wahl(NAMEN);
  if (stufe === 'schwer') {
    const g = zufall(5, 7) / 10, nachG = zufall(7, 9) / 10, nachR = zufall(2, 4) / 10, ges = g * nachG + (1 - g) * nachR;
    const bild = baum([{ name: 'grün', p: dk(g), kinder: [{ name: 'grün', p: dk(nachG) }, { name: 'rot', p: '?' }] }, { name: 'rot', p: '?', kinder: [{ name: 'grün', p: dk(nachR) }, { name: 'rot', p: '?' }] }]);
    return folge({ text: `Auf ${a.endsWith('s') ? `${a}’` : `${a}s`} Schulweg sind zwei Ampeln aufeinander abgestimmt. Die erste ist mit ${dk(g * 100)} % grün. Danach ist die zweite mit ${dk(nachG * 100)} % grün, nach Rot an der ersten nur mit ${dk(nachR * 100)} %. ${W_HINWEIS}${bild}`, schritte: [
      W('gg', 'Grüne Welle', 'Wie wahrscheinlich sind beide Ampeln grün?', g * nachG, ['Oberster Pfad.'], `${nz(g)} \\cdot ${nz(nachG)} = ${nz(g * nachG)}`),
      W('zweite', 'Zweite Ampel grün', 'Wie wahrscheinlich ist die zweite Ampel grün?', ges, ['Zwei Pfade enden auf Grün.', 'Die erste Ampel kann grün oder rot gewesen sein.'], `${nz(g)} \\cdot ${nz(nachG)} + ${nz(1 - g)} \\cdot ${nz(nachR)} = ${nz(ges)}`, [{ wert: (nachG + nachR) / 2, hinweis: 'Die beiden Fälle sind nicht gleich häufig.' }]),
      W('einmal', 'Genau einmal Rot', 'Wie wahrscheinlich muss man genau einmal warten?', g * (1 - nachG) + (1 - g) * nachR, ['Grün dann Rot oder Rot dann Grün.'], `${nz(g)} \\cdot ${nz(1 - nachG)} + ${nz(1 - g)} \\cdot ${nz(nachR)} = ${nz(g * (1 - nachG) + (1 - g) * nachR)}`),
    ] });
  }
  if (stufe === 'leicht') {
    const p = zufall(3, 8) / 10; let q; do q = zufall(3, 8) / 10; while (q === p);
    return folge({ text: `${a} kommt auf dem Weg an zwei Ampeln vorbei, die unabhängig voneinander schalten. Die erste ist mit ${dk(p * 100)} % grün, die zweite mit ${dk(q * 100)} %. ${W_HINWEIS}${stufenBaum([stufe2(['grün', 'rot'], p), stufe2(['grün', 'rot'], q)])}`, schritte: [
      W('gg', 'Zweimal Grün', 'Wie wahrscheinlich sind beide grün?', p * q, ['Entlang des Pfades multiplizieren.'], `${nz(p)} \\cdot ${nz(q)} = ${nz(p * q)}`),
      W('rr', 'Zweimal Rot', 'Wie wahrscheinlich sind beide rot?', (1 - p) * (1 - q), ['Nimm die Äste für Rot.'], `${nz(1 - p)} \\cdot ${nz(1 - q)} = ${nz((1 - p) * (1 - q))}`),
    ] });
  }
  const p = [zufall(3, 8) / 10, zufall(3, 8) / 10, zufall(3, 8) / 10];
  const [x, y, z] = p, nie = x * y * z, einmal = (1 - x) * y * z + x * (1 - y) * z + x * y * (1 - z);
  return folge({ text: `${a} fährt mit dem Rad über drei unabhängige Ampeln. Sie sind mit ${dk(x * 100)} %, ${dk(y * 100)} % und ${dk(z * 100)} % grün. ${W_HINWEIS}`, schritte: [
    W('nie', 'Nie warten', `Wie wahrscheinlich muss ${a} an keiner Ampel warten?`, nie, ['Alle drei sind grün.'], `${nz(x)} \\cdot ${nz(y)} \\cdot ${nz(z)} = ${nz(nie)}`),
    W('einmal', 'Genau einmal warten', 'Wie wahrscheinlich ist genau eine der drei Ampeln rot?', einmal, ['Die rote Ampel kann die erste, zweite oder dritte sein.'], `${nz(1 - x)} \\cdot ${nz(y)} \\cdot ${nz(z)} + ${nz(x)} \\cdot ${nz(1 - y)} \\cdot ${nz(z)} + ${nz(x)} \\cdot ${nz(y)} \\cdot ${nz(1 - z)} = ${nz(einmal)}`),
    W('mind', 'Mindestens einmal warten', `Wie wahrscheinlich muss ${a} mindestens einmal warten?`, 1 - nie, ['Gegenereignis zu „nie warten“.'], `1 - ${nz(nie)} = ${nz(1 - nie)}`, [{ wert: 3 - x - y - z, hinweis: 'Die Wahrscheinlichkeiten für Rot darf man nicht addieren.' }]),
  ] });
}

// ---------- Mindestens-Aufgaben ----------
const LAGE = [
  { s: (p) => `Ein Rauchmelder wird in einem Haus mehrfach eingebaut. Jeder Melder schlägt bei Rauch mit ${p} % Wahrscheinlichkeit an, unabhängig von den anderen.`, ein: 'mindestens ein Melder anschlägt', viele: 'Melder' },
  { s: (p) => `Beim Schulfest gewinnt jedes Los mit ${p} % Wahrscheinlichkeit. Es gibt so viele Lose, dass sich das nicht ändert.`, ein: 'mindestens ein Gewinn dabei ist', viele: 'Lose' },
  { s: (p) => `Ein Glitzersticker steckt mit ${p} % Wahrscheinlichkeit in einer Sammeltüte.`, ein: 'mindestens ein Glitzersticker dabei ist', viele: 'Tüten' },
  { s: (p) => `Eine Funkverbindung überträgt eine Nachricht mit ${p} % Wahrscheinlichkeit. Sie wird mehrfach gesendet, jeder Versuch ist unabhängig.`, ein: 'die Nachricht mindestens einmal ankommt', viele: 'Versuche' },
];
function mindestens(stufe) {
  const l = wahl(LAGE);
  if (stufe === 'leicht') {
    const p = zufall(2, 9) / 10, q = 1 - p;
    return folge({ text: `${l.s(dk(p * 100))} Es geht um zwei ${l.viele}. ${W_HINWEIS}`, schritte: [
      W('nie', 'Kein einziges Mal', 'Wie wahrscheinlich klappt es kein einziges Mal?', q * q, ['Zweimal hintereinander nicht.'], `${nz(q)} \\cdot ${nz(q)} = ${nz(q * q)}`),
      W('mind', 'Mindestens einmal', `Wie wahrscheinlich ist es, dass ${l.ein}?`, 1 - q * q, ['Gegenereignis.'], `1 - ${nz(q * q)} = ${nz(1 - q * q)}`, [{ wert: 2 * p, hinweis: 'Addieren geht nicht. Nutze das Gegenereignis.' }]),
    ] });
  }
  if (stufe === 'mittel') {
    const p = 5 * zufall(4, 12), n = wahl([3, 4, 5]), q = 1 - p / 100;
    return folge({ text: `${l.s(p)} Betrachtet werden ${n} ${l.viele}. ${W_HINWEIS}`, schritte: [
      W('nie', 'Kein einziges Mal', 'Wie wahrscheinlich klappt es kein einziges Mal?', q ** n, [`${n}-mal hintereinander nicht.`], `${nz(q)}^{${n}} ${gl(q ** n, 4)}`),
      W('mind', 'Mindestens einmal', `Wie wahrscheinlich ist es, dass ${l.ein}?`, 1 - q ** n, ['Gegenereignis.', '\\(1 - P(\\text{nie})\\)'], `1 - ${nz(q)}^{${n}} ${gl(1 - q ** n, 4)}`),
    ] });
  }
  let p, ziel, n;
  do { p = wahl([10, 20, 25, 30, 40, 50, 60]); ziel = wahl([90, 95, 99]); n = Math.ceil(Math.log(1 - ziel / 100) / Math.log(1 - p / 100)); } while (n > 45 || Math.abs(1 - (1 - p / 100) ** n - ziel / 100) < 0.002);
  const q = 1 - p / 100;
  return folge({ text: l.s(p), schritte: [
    S({ id: 'n', titel: 'Wie viele?', frage: `Wie viele ${l.viele} braucht man mindestens, damit mit mindestens ${ziel} % Wahrscheinlichkeit ${l.ein}?`, felder: [{ label: 'n =', soll: n, typ: 'anzahl' }], tipps: [`Rechne über das Gegenereignis: \\(1 - ${nz(q)}^n \\ge ${nz(ziel / 100)}\\).`, `Gesucht ist das erste \\(n\\) mit \\(${nz(q)}^n \\le ${nz(1 - ziel / 100)}\\). Probiere oder logarithmiere.`], loesung: `\\(${nz(q)}^{${n - 1}} ${gl(q ** (n - 1), 4)} > ${nz(1 - ziel / 100)}\\) und \\(${nz(q)}^{${n}} ${gl(q ** n, 4)} \\le ${nz(1 - ziel / 100)}\\), also \\(n = ${n}\\)`, falsch: [{ wert: n - 1, hinweis: 'Mit dieser Anzahl wird die Grenze noch nicht ganz erreicht.' }] }),
    W('kontrolle', 'Probe', `Wie groß ist die Wahrscheinlichkeit mit ${n} ${l.viele === 'Lose' ? 'Losen' : l.viele === 'Tüten' ? 'Tüten' : l.viele === 'Versuche' ? 'Versuchen' : 'Meldern'} genau? Runde auf drei Nachkommastellen.`, 1 - q ** n, ['\\(1 - P(\\text{nie})\\)'], `1 - ${nz(q)}^{${n}} ${gl(1 - q ** n, 4)}`),
  ] });
}

const TYPEN = { elfmeter, quiz, ampeln, mindestens };
export const arten = [
  { id: 'elfmeter', titel: 'Elfmeter und Freiwürfe' },
  { id: 'quiz', titel: 'Quiz und Raten' },
  { id: 'ampeln', titel: 'Ampeln' },
  { id: 'mindestens', titel: 'Mindestens einmal' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}

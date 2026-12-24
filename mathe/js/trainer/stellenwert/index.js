// Trainer: Stellenwerte, Zehnerzahlen und Runden
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { d, wahl, zufall, mischen, tabelleHtml, exaktSchritt } from '../bruchrechnen/teile.js';

export const titel = 'Stellenwerte und Runden';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'wert', titel: 'Wert einer Ziffer' },
  { id: 'komma', titel: 'Kommaverschiebung' },
  { id: 'runden', titel: 'Runden' },
];

const schritt = exaktSchritt;
const r = (v) => +v.toFixed(8);
const NAMEN = { '-3': 'Tausendstel', '-2': 'Hundertstel', '-1': 'Zehntel', 0: 'Einer', 1: 'Zehner', 2: 'Hunderter', 3: 'Tausender', 4: 'Zehntausender' };
const KURZ = { '-3': 't', '-2': 'h', '-1': 'z', 0: 'E', 1: 'Z', 2: 'H', 3: 'T' };
const ziffern = (n) => mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n);

// Zahl aus Ziffern mit höchstem Stellenwert hoch
function unterstrichen(z, hoch, i) {
  return z.map((v, k) => `${k === hoch + 1 ? '{,}' : ''}${k === i ? `\\underline{${v}}` : v}`).join('');
}
const wertVon = (z, hoch) => r(z.reduce((s, v, k) => s + v * 10 ** (hoch - k), 0));

const ziffernWert = (vor, nach) => {
  const z = ziffern(vor + nach), hoch = vor - 1, i = zufall(0, z.length - 1), p = hoch - i, wert = r(z[i] * 10 ** p);
  return folge({ text: 'Welchen Wert hat die unterstrichene Ziffer?', tex: unterstrichen(z, hoch, i), schritte: [
    schritt({ id: 'w', titel: 'Wert der Ziffer', frage: 'Gib den Wert als Zahl an.', felder: [{ label: '\\text{Wert} =', soll: wert }], tipps: ['Bestimme die Stelle: links vom Komma Einer, Zehner, Hunderter, rechts davon Zehntel, Hundertstel.', `Die Ziffer steht an der Stelle der ${NAMEN[p]}.`], loesung: `\\(${z[i]}\\) ${NAMEN[p]} \\(= ${d(wert)}\\)` }),
    schritt({ id: 's', titel: 'Zehnmal so groß', frage: `Wie groß ist das Zehnfache dieses Werts?`, felder: [{ label: `10 \\cdot ${d(wert)} =`, soll: r(wert * 10) }], tipps: ['Beim Malnehmen mit 10 rückt jede Ziffer eine Stelle nach links.'], loesung: `\\(10 \\cdot ${d(wert)} = ${d(wert * 10)}\\)` }),
  ] });
};

// Zahl aus Stellenwerten zusammensetzen; uebertrag: Anzahlen über 9
const ausStellen = (uebertrag) => {
  const stellen = mischen(uebertrag ? [1, 0, -1, -2, -3] : [2, 1, 0, -1, -2, -3]).slice(0, 3).sort((a, b) => b - a);
  const anz = stellen.map(() => (uebertrag ? zufall(11, 45) : zufall(1, 9)));
  const soll = r(stellen.reduce((s, p, i) => s + anz[i] * 10 ** p, 0));
  const text = stellen.map((p, i) => `${anz[i]} ${NAMEN[p]}`).join(' + ');
  const grob = r(stellen.reduce((s, p, i) => (p >= 0 ? s + anz[i] * 10 ** p : s), 0));
  return folge({ text: `Setze die Zahl zusammen: ${text}.`, schritte: [
    schritt({ id: 'a', titel: 'Erster Teil', frage: `Wie viel sind \\(${anz[0]}\\) ${NAMEN[stellen[0]]} als Zahl?`, felder: [{ label: '=', soll: r(anz[0] * 10 ** stellen[0]) }], tipps: [`Ein ${NAMEN[stellen[0]]} ist \\(${d(10 ** stellen[0])}\\).`], loesung: `\\(${anz[0]} \\cdot ${d(10 ** stellen[0])} = ${d(anz[0] * 10 ** stellen[0])}\\)` }),
    schritt({ id: 'z', titel: 'Ganze Zahl', frage: 'Wie heißt die ganze Zahl mit Komma?', felder: [{ label: '=', soll }], tipps: ['Wandle jeden Teil in eine Dezimalzahl um und addiere.', uebertrag ? 'Mehr als 9 an einer Stelle: Ein Teil davon rückt eine Stelle nach links.' : 'Fehlende Stellen bekommen eine 0.'], loesung: `\\(${stellen.map((p, i) => d(anz[i] * 10 ** p)).join(' + ')} = ${d(soll)}\\)`, falsch: grob !== soll && !uebertrag ? [{ werte: [Number(anz.join(''))], hinweis: 'Achte auf das Komma und auf leere Stellen.' }] : [] }),
  ] });
};
const wievielfach = () => {
  const a = zufall(2, 9), p = wahl([[1, -1], [2, 0], [1, -2], [0, -2], [2, -1]]);
  const andere = mischen([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== a)).slice(0, 5);
  const stellen = [2, 1, 0, -1, -2];
  const z = stellen.map((s, i) => (p.includes(s) ? a : andere[i]));
  const faktor = 10 ** (p[0] - p[1]);
  return folge({ text: `In der Zahl kommt die Ziffer ${a} zweimal vor.`, tex: z.map((v, k) => `${k === 3 ? '{,}' : ''}${v}`).join(''), schritte: [
    schritt({ id: 'w', titel: 'Beide Werte', frage: `Welchen Wert hat die linke, welchen die rechte ${a}?`, felder: [{ label: '\\text{links} =', soll: r(a * 10 ** p[0]) }, { label: '\\text{rechts} =', soll: r(a * 10 ** p[1]) }], tipps: ['Bestimme für jede der beiden Ziffern die Stelle.'], loesung: `\\(${d(a * 10 ** p[0])}\\) und \\(${d(a * 10 ** p[1])}\\)` }),
    schritt({ id: 'f', titel: 'Wie viel mal so groß', frage: 'Wie viel mal so groß ist der linke Wert wie der rechte?', felder: [{ label: '\\text{Faktor} =', soll: faktor }], tipps: ['Jede Stelle weiter links ist 10-mal so viel wert.', `Die Ziffern sind \\(${p[0] - p[1]}\\) Stellen voneinander entfernt.`], loesung: `\\(${d(a * 10 ** p[0])} : ${d(a * 10 ** p[1])} = ${d(faktor)}\\)` }),
  ] });
};

// ---------- Komma ----------
const verschiebe = (zahlen, ks) => {
  const z = wahl(zahlen), k = wahl(ks), mal = Math.random() < 0.5, f = 10 ** k, e = r(mal ? z * f : z / f);
  return folge({ text: `Berechne \\(${d(z)} ${mal ? '\\cdot' : ':'} ${d(f)}\\).`, schritte: [
    schritt({ id: 's', titel: 'Stellen', frage: `Um wie viele Stellen wandert das Komma nach ${mal ? 'rechts' : 'links'}?`, felder: [{ label: '\\text{Stellen} =', soll: k }], tipps: ['Zähle die Nullen.'], loesung: `\\(${d(f)}\\) hat ${k} Null${k > 1 ? 'en' : ''}.` }),
    schritt({ id: 'e', titel: 'Ergebnis', frage: 'Wie lautet das Ergebnis?', felder: [{ label: '\\text{Ergebnis} =', soll: e }], tipps: [`Beim ${mal ? 'Multiplizieren wird die Zahl größer' : 'Dividieren wird die Zahl kleiner'}.`, 'Reichen die Ziffern nicht, füllst du mit Nullen auf.'], loesung: `\\(${d(z)} ${mal ? '\\cdot' : ':'} ${d(f)} = ${d(e)}\\)` }),
  ] });
};
const faktorGesucht = () => {
  const z = wahl([4.5, 0.73, 12.8, 0.065, 3.4, 27.9]), k = zufall(1, 3), mal = Math.random() < 0.5 || z < 1;
  const f = 10 ** k, e = r(mal ? z * f : z / f);
  const y = wahl([5.2, 36, 0.8, 74.5]), a = wahl([10, 100]), b = wahl([1000, 100, 10].filter((x) => x !== a)), e2 = r((y * a) / b);
  return folge({ text: 'Finde die fehlenden Zahlen.', schritte: [
    schritt({ id: 'f', titel: 'Gesuchte Zahl', frage: `\\(${d(z)} ${mal ? '\\cdot' : ':'} \\square = ${d(e)}\\). Welche Zahl gehört in das Kästchen?`, felder: [{ label: '\\square =', soll: f }], tipps: ['Um wie viele Stellen ist das Komma gewandert?', 'Die gesuchte Zahl ist 10, 100 oder 1000.'], loesung: `\\(\\square = ${d(f)}\\)` }),
    schritt({ id: 'k', titel: 'Kette', frage: `Berechne \\(${d(y)} \\cdot ${a} : ${d(b)}\\).`, felder: [{ label: '=', soll: e2 }], tipps: ['Rechne von links nach rechts.', `\\(${d(y)} \\cdot ${a} = ${d(y * a)}\\)`], loesung: `\\(${d(y * a)} : ${d(b)} = ${d(e2)}\\)` }),
  ] });
};

// ---------- Runden ----------
const runden = (v, p) => {
  // v als ganze Zahl in Zehntausendsteln rechnen, damit nichts durch Fließkommazahlen kippt
  const N = Math.round(v * 10000), D = 10 ** (4 + p);
  return r((Math.floor((N + D / 2) / D) * D) / 10000);
};
const rundAufgabe = (v, p, vorher = '') => {
  const erg = runden(v, p), N = Math.round(v * 10000), ziffer = Math.floor(N / 10 ** (3 + p)) % 10;
  const tex = p < 0 ? erg.toFixed(-p).replace('.', '{,}') : d(erg);
  return folge({ text: `${vorher}Runde \\(${d(v)}\\) auf ${NAMEN[p]}.`, schritte: [
    schritt({ id: 'g', titel: 'Entscheidende Ziffer', frage: 'Welche Ziffer entscheidet über Auf- oder Abrunden?', felder: [{ label: '\\text{Ziffer} =', soll: ziffer }], tipps: ['Die Ziffer direkt rechts neben der Rundungsstelle.'], loesung: `Es ist die ${ziffer}.` }),
    schritt({ id: 'r', titel: 'Gerundet', frage: 'Wie lautet die gerundete Zahl?', felder: [{ label: '\\approx', soll: erg }], tipps: ['0 bis 4: abrunden. 5 bis 9: aufrunden.'], loesung: `\\(${d(v)} \\approx ${tex}\\)` }),
  ] });
};
const nachbarn = () => {
  const p = wahl([0, -1, 1, 2]), basis = zufall(3, 9) * 10 + zufall(1, 8), x = r(basis * 10 ** p);
  const halb = r(5 * 10 ** (p - 1)), schritt1 = r(10 ** (p - 1));
  const klein = r(x - halb), gross = r(x + halb - schritt1);
  return folge({ text: `Eine Zahl wurde auf ${NAMEN[p]} gerundet und ergibt \\(${d(x)}\\). Die ungerundete Zahl hat ${p - 1 < 0 ? `${1 - p} Nachkommastelle${1 - p > 1 ? 'n' : ''}` : p - 1 === 0 ? 'keine Nachkommastellen' : `als letzte Stelle die ${NAMEN[p - 1]} (dahinter nur Nullen)`}.`, schritte: [
    schritt({ id: 'k', titel: 'Kleinste Zahl', frage: 'Welche ist die kleinste Zahl, die dazu passt?', felder: [{ label: '\\text{kleinste} =', soll: klein }], tipps: ['Ab einer 5 hinter der Rundungsstelle wird aufgerundet.', 'Gehe von der gerundeten Zahl eine halbe Stelle nach unten.'], loesung: `\\(${d(klein)} \\approx ${d(x)}\\)` }),
    schritt({ id: 'g', titel: 'Größte Zahl', frage: 'Und welche ist die größte?', felder: [{ label: '\\text{größte} =', soll: gross }], tipps: ['Bei einer 5 würde schon zur nächsten Zahl aufgerundet.', 'Die entscheidende Ziffer ist höchstens 4.'], loesung: `\\(${d(gross)} \\approx ${d(x)}\\)` }),
  ] });
};

const BAU = {
  wert: {
    leicht: () => ziffernWert(3, 2),
    mittel: () => (Math.random() < 0.5 ? ziffernWert(4, 3) : ausStellen(false)),
    schwer: () => (Math.random() < 0.5 ? ausStellen(true) : wievielfach()),
  },
  komma: {
    leicht: () => verschiebe([4.5, 12.3, 3.8, 56.2, 7.25, 0.9, 6.4, 25.7, 81.6, 2.05], [1, 2]),
    mittel: () => verschiebe([4.5, 12.3, 0.7, 3.8, 56.2, 0.9, 7.5, 0.4, 305, 18], [2, 3]),
    schwer: faktorGesucht,
  },
  runden: {
    leicht: () => { const p = wahl([1, 2, 3]); let v; do v = zufall(1234, 98765); while (v % 10 ** p === 0); return rundAufgabe(v, p); },
    mittel: () => rundAufgabe(zufall(10001, 999999) / 10000, wahl([0, -1, -2])),
    schwer: () => (Math.random() < 0.5 ? nachbarn() : rundAufgabe(r(zufall(2, 49) + wahl([0.9962, 0.9951, 0.9977, 0.9983])), -2, 'Achtung beim Übertrag. ')),
  },
};

export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(arten).id;
  return BAU[art][stufe]();
}

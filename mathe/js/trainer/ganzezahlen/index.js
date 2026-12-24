// Trainer: Negative Zahlen – Zahlengerade, Vorzeichenregeln, Sachaufgaben

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Negative Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const m = (v) => String(v).replace('-', '−');
const k = (v) => (v < 0 ? `(${v})` : String(v));
const zs = (id, titel, frage, soll, tipps, loesung, label = '=', nach = '', falsch = []) => zahlSchritt({ id, titel, frage, felder: [{ label, soll, nach }], tipps, loesung, falsch: falsch.filter((f) => f.werte[0] !== soll) });

// Zahlengerade mit 21 Teilstrichen; ein Teilstrich ist s wert
function gerade(punkte, s = 1) {
  const L = (p, q, f, br = 2) => ({ punkte: [p, q], farbe: f, fuellen: false, breite: br });
  const ticks = [], texte = [], jeder = s === 1 ? 2 : 5;
  for (let i = -10; i <= 10; i++) { ticks.push(L([i, -0.25], [i, 0.25], '#64748b', i % jeder === 0 ? 2.4 : 1.4)); if (i % jeder === 0) texte.push({ x: i, y: -0.9, text: m(i * s), farbe: '#475569' }); }
  const pt = Object.entries(punkte);
  return { raster: false, funktionen: [], polygone: [L([-10.6, 0], [10.6, 0], '#0f172a', 2), ...ticks], texte: [...texte, ...pt.map(([n, x], i) => ({ x: x / s, y: 0.95, text: n, farbe: FARBEN[i % 3] }))], punkte: pt.map(([, x], i) => ({ x: x / s, y: 0, farbe: FARBEN[i % 3], r: 6 })), mitte: { x: 0, y: 0 }, einheiten: { x: 24, y: 9 } };
}
const paar = (s) => { let a, b; do { a = zufall(-9, 9); b = zufall(-9, 9); } while (Math.abs(a - b) < 3 || (a > 0 && b > 0)); return [a * s, b * s]; };
const ablesen = (a, b, s) => zahlSchritt({ id: 'a', titel: 'Ablesen', frage: 'Welche Zahlen gehören zu \\(A\\) und \\(B\\)?', felder: [{ label: 'A =', soll: a }, { label: 'B =', soll: b }], tipps: [s === 1 ? 'Links von 0 stehen die negativen Zahlen.' : `Zwischen zwei beschrifteten Strichen liegen 5 Schritte. Ein Schritt ist also \\(${s}\\) wert.`, 'Zähle die Schritte von der 0 aus.'], loesung: `\\(A = ${a},\\ B = ${b}\\)` });

// ---------- Zahlengerade ----------
const GERADE = {
  leicht: () => {
    const [a, b] = paar(1);
    return folge({ text: 'Lies die Punkte \\(A\\) und \\(B\\) auf der Zahlengeraden ab.', tex: null, grafik: gerade({ A: a, B: b }), schritte: [
      ablesen(a, b, 1),
      auswahlSchritt({ id: 'g', titel: 'Vergleichen', frage: 'Welche Zahl ist größer?', optionen: [{ id: 'A', text: `A (${m(a)})` }, { id: 'B', text: `B (${m(b)})` }], soll: a > b ? 'A' : 'B', tipps: ['Die Zahl weiter rechts ist die größere.'], loesung: `${a > b ? 'A' : 'B'} liegt weiter rechts.` }),
    ] });
  },
  mittel: () => {
    const s = wahl([5, 10]), [a, b] = paar(s);
    return folge({ text: 'Achte auf die Einteilung der Zahlengeraden.', tex: null, grafik: gerade({ A: a, B: b }, s), schritte: [
      ablesen(a, b, s),
      zs('d', 'Abstand', 'Wie weit liegen \\(A\\) und \\(B\\) auseinander?', Math.abs(a - b), ['Rechne die Schritte von einem Punkt bis zum anderen.', 'Liegen sie auf verschiedenen Seiten der 0, addiere die beiden Abstände zur 0.'], `\\(${Math.max(a, b)} - ${k(Math.min(a, b))} = ${Math.abs(a - b)}\\)`, '\\text{Abstand} ='),
    ] });
  },
  schwer: () => {
    let a, b; do { a = zufall(-60, 40); b = a + 2 * zufall(5, 30); } while (b === -a || a === 0 || b === 0);
    const mitte = (a + b) / 2, c = zufall(7, 25);
    return folge({ text: `Gegeben sind die Zahlen \\(${a}\\) und \\(${b}\\). Stell dir die Zahlengerade vor oder zeichne sie.`, tex: null, schritte: [
      zs('m', 'Mitte', 'Welche Zahl liegt genau in der Mitte zwischen den beiden?', mitte, ['Wie weit liegen die beiden Zahlen auseinander?', 'Gehe von der kleineren Zahl den halben Abstand nach rechts.'], `Abstand \\(${b - a}\\), also \\(${a} + ${(b - a) / 2} = ${mitte}\\)`),
      zs('g', 'Gegenzahl', `Wie weit ist die Zahl \\(${a}\\) von ihrer Gegenzahl entfernt?`, 2 * Math.abs(a), ['Die Gegenzahl liegt gleich weit von 0 entfernt, nur auf der anderen Seite.'], `Die Gegenzahl ist \\(${-a}\\), der Abstand \\(2 \\cdot ${Math.abs(a)} = ${2 * Math.abs(a)}\\)`, '\\text{Abstand} ='),
      zs('l', 'Weitergehen', `Welche Zahl liegt \\(${c}\\) Schritte links von \\(${mitte}\\)?`, mitte - c, ['Nach links wird die Zahl kleiner.'], `\\(${mitte} - ${c} = ${mitte - c}\\)`),
    ] });
  },
};

// ---------- Addieren und Subtrahieren ----------
const rechne = (id, tex, soll, tipps, weg, falsch = []) => zs(id, `Rechnung ${id}`, `Berechne \\(${tex}\\).`, soll, tipps, `\\(${tex} = ${weg}\\)`, '=', '', falsch.map((v) => ({ werte: [v], hinweis: 'Prüfe die Vorzeichen.' })));
const aufg = (schritte) => folge({ text: 'Rechne.', tex: null, schritte: schritte.map((s, i) => Object.assign(s, { titel: `Teilaufgabe ${'abcd'[i]}` })) });
const GEGEN = 'Aus Minus und Minus wird Plus: \\(a - (-b) = a + b\\).';
const PLUSMINUS = 'Plus eine negative Zahl ist dasselbe wie Minus: \\(a + (-b) = a - b\\).';
const ADD = {
  leicht: () => {
    const a = zufall(-9, -1), b = zufall(2, 14), c = zufall(1, 9), d = c + zufall(1, 9);
    return aufg([
      rechne('a', `${a} + ${b}`, a + b, ['Starte bei der negativen Zahl und gehe nach rechts.'], `${a + b}`, [a - b, -(a + b)]),
      rechne('b', `${c} - ${d}`, c - d, ['Gehe von der ersten Zahl nach links, auch über die 0 hinaus.'], `${c - d}`, [d - c]),
      rechne('c', `${a} - ${c}`, a - c, ['Du gehst von einer negativen Zahl noch weiter nach links.'], `${a - c}`, [a + c, c - a]),
    ]);
  },
  mittel: () => {
    const a = zufall(3, 25), b = zufall(3, 25), c = zufall(5, 30), d = zufall(5, 30), e = zufall(2, 15), f = e + zufall(3, 20);
    return aufg([
      rechne('a', `(-${a}) + (-${b})`, -a - b, [PLUSMINUS], `-${a} - ${b} = ${-a - b}`, [a + b, b - a]),
      rechne('b', `${c} - (+${d})`, c - d, ['Minus eine positive Zahl: Du gehst nach links.'], `${c} - ${d} = ${c - d}`, [c + d]),
      rechne('c', `(-${e}) - (-${f})`, f - e, [GEGEN], `-${e} + ${f} = ${f - e}`, [-e - f, e - f]),
    ]);
  },
  schwer: () => {
    const a = zufall(8, 40), b = zufall(8, 40), c = zufall(3, 25), d = zufall(3, 25), x = nichtNull(-20, 20), y = zufall(4, 25), u = zufall(5, 20), v = zufall(21, 40);
    const summe = -a + b - c - d;
    return aufg([
      rechne('a', `-${a} - (-${b}) + (-${c}) - ${d}`, summe, ['Löse zuerst alle Doppelzeichen auf.', 'Fasse dann die positiven und die negativen Zahlen getrennt zusammen.'], `-${a} + ${b} - ${c} - ${d} = ${b} - ${a + c + d} = ${summe}`),
      zs('b', 'Kästchen', `Welche Zahl gehört ins Kästchen? \\(\\square + (-${y}) = ${x - y}\\)`, x, [PLUSMINUS, 'Nutze die Umkehraufgabe.'], `\\(\\square = ${x - y} + ${y} = ${x}\\)`, '\\square ='),
      zs('c', 'Kästchen', `Welche Zahl gehört ins Kästchen? \\(${u} - \\square = ${v}\\)`, u - v, ['Das Ergebnis ist größer als die erste Zahl. Was für eine Zahl wird dann abgezogen?'], `\\(\\square = ${u} - ${v} = ${u - v}\\), denn \\(${u} - (${u - v}) = ${v}\\)`, '\\square =', '', [{ werte: [v - u], hinweis: 'Setze ein: Abziehen einer positiven Zahl macht kleiner. Prüfe das Vorzeichen.' }]),
    ]);
  },
};

// ---------- Multiplizieren und Dividieren ----------
const VZ = 'Gleiche Vorzeichen: Ergebnis positiv. Verschiedene Vorzeichen: Ergebnis negativ.';
const vz2 = () => wahl([[-1, 1], [1, -1], [-1, -1]]);
const mal = (p, q) => `${p < 0 ? `(${p})` : p} \\cdot ${q < 0 ? `(${q})` : q}`;
const MUL = {
  leicht: () => {
    const [s, t] = vz2(), a = zufall(2, 9) * s, b = zufall(2, 9) * t, [u, w] = vz2(), q = zufall(2, 9) * u, d = zufall(2, 9) * w;
    return aufg([
      rechne('a', mal(a, b), a * b, [VZ], `${a * b}`, [-a * b]),
      rechne('b', `${k(q * d)} : ${k(d)}`, q, [VZ], `${q}`, [-q]),
    ]);
  },
  mittel: () => {
    const a = zufall(2, 6), b = zufall(2, 6), c = zufall(2, 5), d = zufall(2, 9), e = zufall(2, 9), f = zufall(3, 30), q = zufall(2, 9);
    return aufg([
      rechne('a', `(-${a}) \\cdot (-${b}) \\cdot (-${c})`, -a * b * c, ['Zähle die Minuszeichen: Bei ungerader Anzahl ist das Ergebnis negativ.'], `${-a * b * c}`, [a * b * c]),
      rechne('b', `${f} + (-${d}) \\cdot ${e}`, f - d * e, ['Punkt vor Strich.', VZ], `${f} + (-${d * e}) = ${f - d * e}`, [(f - d) * e]),
      rechne('c', `(-${q * d}) : (-${d}) - ${f}`, q - f, ['Erst die Division, dann die Subtraktion.', VZ], `${q} - ${f} = ${q - f}`, [-q - f]),
    ]);
  },
  schwer: () => {
    const a = zufall(2, 5), n = wahl([2, 3, 4]), b = zufall(2, 9), c = zufall(2, 9), x = zufall(3, 12) * wahl([-1, 1]), f = zufall(3, 9);
    return aufg([
      rechne('a', `(-${a})^{${n}}`, (-a) ** n, [`Schreibe die Potenz als Produkt: ${n}-mal der Faktor \\((-${a})\\).`], `${Array(n).fill(`(-${a})`).join(' \\cdot ')} = ${(-a) ** n}`, [-((-a) ** n)]),
      rechne('b', `-${b}^2 + (-${c})^2`, c * c - b * b, ['Bei \\(-a^2\\) wird nur \\(a\\) quadriert, das Minus bleibt davor.', 'Bei \\((-a)^2\\) wird die negative Zahl quadriert.'], `-${b * b} + ${c * c} = ${c * c - b * b}`, [c * c + b * b]),
      zs('c', 'Kästchen', `Welche Zahl gehört ins Kästchen? \\((-${f}) \\cdot \\square = ${-f * x}\\)`, x, ['Nutze die Umkehraufgabe: teilen.', VZ], `\\(\\square = ${k(-f * x)} : (-${f}) = ${x}\\)`, '\\square =', '', [{ werte: [-x], hinweis: 'Prüfe das Vorzeichen durch Einsetzen.' }]),
    ]);
  },
};

// ---------- Sachaufgaben ----------
const NAMEN = ['Mira', 'Ben', 'Selin', 'Paul', 'Nele', 'Yusuf'];
const grad = '^\\circ\\text{C}', euro = '\\text{ €}', meter = '\\text{ m}';
const SACH = {
  leicht: [
    () => {
      const t = zufall(-9, -1), up = zufall(Math.abs(t) + 1, 15), down = zufall(4, 14);
      return folge({ text: `Am Morgen zeigt das Thermometer ${m(t)} °C.`, schritte: [
        zs('a', 'Am Mittag', `Bis zum Mittag wird es ${up} Grad wärmer. Welche Temperatur zeigt das Thermometer dann?`, t + up, ['Wärmer heißt: auf der Skala nach oben.'], `\\(${t} + ${up} = ${t + up}\\), also ${m(t + up)} °C`, '=', grad),
        zs('b', 'In der Nacht', `Vom Morgenwert ${m(t)} °C aus wird es in der nächsten Nacht noch ${down} Grad kälter. Wie kalt ist es dann?`, t - down, ['Kälter heißt: auf der Skala nach unten.'], `\\(${t} - ${down} = ${t - down}\\), also ${m(t - down)} °C`, '=', grad),
      ] });
    },
    () => {
      const start = zufall(2, 6), runter = zufall(start + 1, start + 3), hoch = zufall(3, 9);
      const unten = start - runter;
      return folge({ text: `${wahl(NAMEN)} fährt im Parkhaus mit dem Aufzug. Stockwerk 0 ist das Erdgeschoss, darunter liegen die Stockwerke −1, −2 und so weiter.`, schritte: [
        zs('a', 'Nach unten', `Der Aufzug startet im Stockwerk ${start} und fährt ${runter} Stockwerke nach unten. Wo kommt er an?`, unten, ['Zähle vom Start aus nach unten, die 0 zählt als Stockwerk mit.'], `\\(${start} - ${runter} = ${unten}\\)`, '\\text{Stockwerk} ='),
        zs('b', 'Nach oben', `Von dort fährt er ${hoch} Stockwerke nach oben. Wo ist er jetzt?`, unten + hoch, ['Nach oben heißt addieren.'], `\\(${unten} + ${hoch} = ${unten + hoch}\\)`, '\\text{Stockwerk} ='),
      ] });
    },
  ],
  mittel: [
    () => {
      const s = zufall(2, 12) * 5, ab = s + zufall(2, 12) * 5, ein = zufall(2, 9) * 5, ziel = zufall(2, 8) * 10;
      const n1 = s - ab, n2 = n1 + ein, name = wahl(NAMEN);
      return folge({ text: `Auf dem Konto von ${name}s Familie sind ${s} € Guthaben.`, schritte: [
        zs('a', 'Abbuchung', `Es werden ${ab} € abgebucht. Wie lautet der neue Kontostand? Schulden schreibst du mit Minus.`, n1, ['Ziehe den Betrag vom Guthaben ab. Das Ergebnis darf negativ werden.'], `\\(${s} - ${ab} = ${n1}\\), also ${m(n1)} €`, '=', euro),
        zs('b', 'Einzahlung', `Danach werden ${ein} € eingezahlt. Wie lautet der Kontostand jetzt?`, n2, ['Eine Einzahlung wird addiert.'], `\\(${n1} + ${ein} = ${n2}\\), also ${m(n2)} €`, '=', euro),
        zs('c', 'Ausgleichen', `Wie viel muss noch eingezahlt werden, damit ${ziel} € Guthaben auf dem Konto sind?`, ziel - n2, ['Bestimme den Unterschied: Ziel minus Kontostand.'], `\\(${ziel} - ${k(n2)} = ${ziel - n2}\\), also ${ziel - n2} €`, '=', euro),
      ] });
    },
    () => {
      const orte = mischen(['Oslo', 'Rom', 'Moskau', 'Madrid']);
      const a = zufall(-18, -6), b = zufall(3, 16), c = zufall(a + 2, b - 2);
      const diff = b - a;
      return folge({ text: `An einem Wintertag wurden gemessen: ${orte[0]} ${m(a)} °C, ${orte[1]} ${m(b)} °C, ${orte[2]} ${m(c)} °C.`, schritte: [
        zs('a', 'Unterschied', `Wie groß ist der Temperaturunterschied zwischen ${orte[0]} und ${orte[1]}?`, diff, ['Höhere Temperatur minus niedrigere Temperatur.'], `\\(${b} - (${a}) = ${diff}\\), also ${diff} Grad`, '\\text{Unterschied} =', '\\text{ Grad}', [{ werte: [b + a], hinweis: 'Von −x bis +y sind es x Grad bis zur 0 und dann noch y Grad.' }]),
        zs('b', 'Änderung', `In der Nacht fällt die Temperatur in ${orte[1]} auf den Wert, der in ${orte[2]} gemessen wurde. Wie groß ist die Änderung? Gib sie mit Vorzeichen an.`, c - b, ['Änderung = Endwert minus Anfangswert.', 'Sinkt die Temperatur, ist die Änderung negativ.'], `\\(${c} - ${b} = ${c - b}\\)`, '\\text{Änderung} =', grad),
      ] });
    },
  ],
  schwer: [
    () => {
      const berg = zufall(16, 29) * 100, see = -zufall(8, 40) * 10, tauch = zufall(3, 12) * 10, hoch = zufall(2, 8) * 100;
      return folge({ text: `Höhen gibt man im Vergleich zum Meeresspiegel (0 m) an. Ein Berggipfel liegt ${berg} m hoch. Der tiefste Punkt einer Senke liegt bei ${m(see)} m.`, schritte: [
        zs('a', 'Höhenunterschied', 'Wie groß ist der Höhenunterschied zwischen Gipfel und Senke?', berg - see, ['Ein Punkt liegt über, einer unter dem Meeresspiegel. Addiere beide Abstände zu 0.'], `\\(${berg} - (${see}) = ${berg - see}\\) m`, '=', meter, [{ werte: [berg + see], hinweis: 'Die Senke liegt unter null. Der Unterschied ist größer als die Höhe des Gipfels.' }]),
        zs('b', 'Aufstieg', `Eine Wanderin startet am tiefsten Punkt und steigt ${hoch} m auf. In welcher Höhe ist sie dann?`, see + hoch, ['Aufsteigen heißt addieren.'], `\\(${see} + ${hoch} = ${see + hoch}\\) m`, '=', meter),
        zs('c', 'Tauchen', `Ein U-Boot ist ${tauch} m tiefer als ${m(see)} m. Wie tief ist es unter dem Gipfel?`, berg - (see - tauch), ['Bestimme zuerst die Höhe des U-Boots.', 'Dann Gipfelhöhe minus U-Boot-Höhe.'], `\\(${see} - ${tauch} = ${see - tauch},\\quad ${berg} - (${see - tauch}) = ${berg - see + tauch}\\) m`, '=', meter),
      ] });
    },
    () => {
      const start = zufall(-8, 6), d = [zufall(2, 9), -zufall(4, 12), nichtNull(-6, 6)];
      const ende = start + d[0] + d[1] + d[2];
      const t = (v, sie = '') => (v > 0 ? `steigt${sie} um ${v} Grad` : `sinkt${sie} um ${-v} Grad`);
      return folge({ text: `Die Temperatur in einer Wetterstation ${t(d[0])}, dann ${t(d[1], ' sie')} und am Ende ${t(d[2], ' sie')}. Zum Schluss zeigt das Thermometer ${m(ende)} °C.`, schritte: [
        zs('a', 'Gesamtänderung', 'Wie groß ist die Änderung insgesamt? Gib sie mit Vorzeichen an.', ende - start, ['Zähle Anstiege positiv und Abnahmen negativ.'], `\\(${d[0]} + (${d[1]}) + (${d[2]}) = ${ende - start}\\)`, '\\text{Änderung} =', grad),
        zs('b', 'Anfang', 'Wie warm war es am Anfang?', start, ['Rechne rückwärts: Endwert minus Gesamtänderung.'], `\\(${ende} - (${ende - start}) = ${start}\\), also ${m(start)} °C`, '=', grad),
      ] });
    },
  ],
};

const ART = { zahlengerade: GERADE, addieren: ADD, multiplizieren: MUL };
export const arten = [
  { id: 'zahlengerade', titel: 'Zahlengerade' },
  { id: 'addieren', titel: 'Addieren und Subtrahieren' },
  { id: 'multiplizieren', titel: 'Malnehmen und Teilen' },
  { id: 'sach', titel: 'Sachaufgaben: Temperatur, Konto, Höhen' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  if (art === 'sach') return wahl(SACH[stufe] || SACH.mittel)();
  return (ART[art][stufe] || ART[art].mittel)();
}

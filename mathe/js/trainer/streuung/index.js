// Trainer: Häufigkeitsverteilungen – Mittelwert, Varianz, Standardabweichung (Klasse 9)

import { zufall, wahl } from '../gemeinsam.js';
import { auswahlSchritt as A0, folge } from '../funktionsklassen/gemeinsam.js';
import { S, nz, gl } from '../diagramme/teile.js';

export const titel = 'Streuung und Standardabweichung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KONTEXT = [
  { was: 'Punkte in einem Test', ein: 'Punkte', a: 4, b: 20 },
  { was: 'Körpergrößen (in cm) in einer Basketballmannschaft', ein: 'cm', a: 165, b: 200 },
  { was: 'Mittagstemperaturen (in °C) an mehreren Tagen', ein: '°C', a: 8, b: 24 },
  { was: 'Weiten beim Weitsprung (in dm)', ein: 'dm', a: 28, b: 52 },
  { was: 'Fahrzeiten zur Schule (in Minuten)', ein: 'min', a: 8, b: 35 },
];
const summe = (l) => l.reduce((a, b) => a + b, 0);
const mittel = (l) => summe(l) / l.length;
const varianz = (l) => { const m = mittel(l); return summe(l.map((x) => (x - m) ** 2)) / l.length; };
const sd = (l) => Math.sqrt(varianz(l));
const R = (label, soll, tol = 0.006, nach = '') => ({ label, soll, typ: 'r', tol, nach });
const einheit = (k) => (k.ein === '°C' ? '°\\text{C}' : `\\text{${k.ein}}`);
const liste = (d) => d.join(';\\allowbreak\\ ');
function reihe(n, a, b, ok) { let d; do d = Array.from({ length: n }, () => zufall(a, b)); while (!ok(d)); return d; }

const mSchritt = (d, glatt) => S({ id: 'm', titel: 'Mittelwert', frage: glatt ? 'Berechne das arithmetische Mittel.' : 'Berechne das arithmetische Mittel. Runde auf zwei Nachkommastellen.', felder: [R(glatt ? '\\bar x =' : '\\bar x \\approx', mittel(d))], tipps: ['Alle Werte addieren, durch die Anzahl teilen.'], loesung: `\\(\\bar x = \\dfrac{${summe(d)}}{${d.length}} ${gl(mittel(d), 2)}\\)` });
const quadrate = (d, m) => d.slice(0, 3).map((x) => `(${x} - ${nz(m, 2)})^2`).join(' + ') + ' + \\ldots';
const vSchritt = (d) => { const m = mittel(d), v = varianz(d), n = d.length; return S({ id: 'v', titel: 'Varianz', frage: 'Berechne die Varianz \\(s^2\\) (Teiler \\(n\\)). Runde auf zwei Nachkommastellen.', felder: [R('s^2 \\approx', v, 0.012)],
  tipps: ['Bilde für jeden Wert die Abweichung vom Mittelwert und quadriere sie.', 'Addiere die Quadrate und teile durch \\(n\\).'],
  loesung: `\\(s^2 = \\tfrac{1}{${n}}\\left(${quadrate(d, m)}\\right) ${gl(v, 2)}\\)`, falsch: [{ wert: v * n / (n - 1), hinweis: 'Hier wird durch \\(n\\) geteilt, nicht durch \\(n - 1\\).' }, { wert: v * n, hinweis: 'Du hast die Summe der Quadrate noch nicht durch \\(n\\) geteilt.' }] }); };
const sSchritt = (d, k) => { const v = varianz(d), s = Math.sqrt(v); return S({ id: 's', titel: 'Standardabweichung', frage: 'Berechne die Standardabweichung \\(s\\). Runde auf zwei Nachkommastellen.', felder: [R('s \\approx', s, 0.006, einheit(k))], tipps: ['Ziehe die Wurzel aus der Varianz.'], loesung: `\\(s = \\sqrt{s^2} ${gl(s, 2)}\\)`, falsch: [{ wert: v, hinweis: 'Das ist die Varianz. Es fehlt noch die Wurzel.' }] }); };

function berechnen(stufe) {
  const k = wahl(KONTEXT);
  if (stufe === 'schwer') {
    // Häufigkeitstabelle
    const werte = [1, 2, 3, 4, 5, 6];
    const h = reihe(6, 1, 7, (x) => summe(x) >= 20);
    const d = werte.flatMap((w, i) => Array(h[i]).fill(w)), n = d.length, m = mittel(d), v = varianz(d);
    const was = wahl([['Note', 'einer Klassenarbeit'], ['Augenzahl', 'beim wiederholten Würfeln']]);
    return folge({ text: `Die Häufigkeitstabelle zeigt die ${was[0]}n ${was[1]}.`, tex: `\\begin{array}{l|cccccc} \\text{${was[0]}} & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline \\text{Anzahl} & ${h.join(' & ')} \\end{array}`, schritte: [
      S({ id: 'n', titel: 'Anzahl', frage: 'Wie viele Werte sind es insgesamt?', felder: [{ label: 'n =', soll: n, typ: 'anzahl' }], tipps: ['Addiere die Anzahlen.'], loesung: `\\(n = ${h.join(' + ')} = ${n}\\)` }),
      S({ id: 'm', titel: 'Mittelwert', frage: 'Berechne den Mittelwert. Runde auf zwei Nachkommastellen.', felder: [R('\\bar x \\approx', m)], tipps: ['Jeder Wert zählt so oft, wie er vorkommt.', 'Wert mal Anzahl, alles addieren, durch \\(n\\).'], loesung: `\\(\\bar x = \\dfrac{${werte.map((w, i) => `${w} \\cdot ${h[i]}`).join(' + ')}}{${n}} ${gl(m, 2)}\\)`, falsch: [{ wert: 3.5, hinweis: 'Berücksichtige die Anzahlen.' }] }),
      S({ id: 'v', titel: 'Varianz', frage: 'Berechne die Varianz \\(s^2\\). Runde auf zwei Nachkommastellen.', felder: [R('s^2 \\approx', v, 0.012)], tipps: ['Jedes Abweichungsquadrat mit seiner Anzahl multiplizieren.', 'Summe durch \\(n\\) teilen.'], loesung: `\\(s^2 = \\tfrac{1}{${n}}\\left(${h[0]} \\cdot (1 - ${nz(m, 2)})^2 + ${h[1]} \\cdot (2 - ${nz(m, 2)})^2 + \\ldots\\right) ${gl(v, 2)}\\)` }),
      S({ id: 's', titel: 'Standardabweichung', frage: 'Berechne die Standardabweichung. Runde auf zwei Nachkommastellen.', felder: [R('s \\approx', Math.sqrt(v))], tipps: ['Wurzel aus der Varianz.'], loesung: `\\(s = \\sqrt{s^2} ${gl(Math.sqrt(v), 2)}\\)` }),
    ] });
  }
  const n = stufe === 'leicht' ? 5 : wahl([6, 7, 8]);
  const d = reihe(n, k.a, k.b, (x) => new Set(x).size >= 3 && (stufe === 'leicht' ? summe(x) % n === 0 : summe(x) % n !== 0));
  const m = mittel(d);
  const sch = [mSchritt(d, stufe === 'leicht')];
  if (stufe === 'mittel') sch.push(S({ id: 'sp', titel: 'Spannweite', frage: 'Bestimme die Spannweite.', felder: [{ label: 'w =', soll: Math.max(...d) - Math.min(...d) }], tipps: ['Größter minus kleinster Wert.'], loesung: `\\(w = ${Math.max(...d)} - ${Math.min(...d)} = ${Math.max(...d) - Math.min(...d)}\\)` }));
  else sch.push(S({ id: 'q', titel: 'Abweichungsquadrate', frage: `Wie groß ist die Summe der quadrierten Abweichungen vom Mittelwert?`, felder: [{ label: '\\sum (x_i - \\bar x)^2 =', soll: summe(d.map((x) => (x - m) ** 2)) }], tipps: ['Abweichung = Wert minus Mittelwert.', 'Jede Abweichung quadrieren, dann addieren.'], loesung: `\\(${d.map((x) => `(${x - m})^2`).join(' + ')} = ${summe(d.map((x) => (x - m) ** 2))}\\)` }));
  sch.push(vSchritt(d), sSchritt(d, k));
  return folge({ text: `Gegeben sind die ${k.was}:`, tex: liste(d), schritte: sch });
}

function umgebung(stufe) {
  const k = wahl(KONTEXT), n = stufe === 'schwer' ? 10 : 8;
  let d, m, s, drin, zwei;
  do {
    d = reihe(n, k.a, k.b, (x) => new Set(x).size >= 4 && (stufe !== 'leicht' || summe(x) % x.length === 0));
    m = mittel(d); s = sd(d);
    drin = d.filter((x) => Math.abs(x - m) <= s).length; zwei = d.filter((x) => Math.abs(x - m) <= 2 * s).length;
    // kein Wert knapp an der Intervallgrenze
  } while (d.some((x) => Math.abs(Math.abs(x - m) - s) < 0.03 || Math.abs(Math.abs(x - m) - 2 * s) < 0.03));
  const intervall = `\\([\\bar x - s;\\ \\bar x + s]\\)`;
  const zaehl = (titel2, id, faktor, anz) => S({ id, titel: titel2, frage: `Wie viele Werte liegen im Intervall \\([\\bar x - ${faktor === 1 ? '' : faktor}s;\\ \\bar x + ${faktor === 1 ? '' : faktor}s]\\)?`, felder: [{ label: '\\text{Anzahl} =', soll: anz, typ: 'anzahl' }], tipps: ['Berechne zuerst die beiden Intervallgrenzen.', `Untere Grenze ungefähr \\(${nz(m - faktor * s, 2)}\\).`], loesung: `Intervall \\([${nz(m - faktor * s, 2)};\\ ${nz(m + faktor * s, 2)}]\\): ${anz} von ${n} Werten` });
  const anteil = (anz) => S({ id: 'p', titel: 'Anteil', frage: 'Wie viel Prozent der Werte sind das?', felder: [{ label: 'p =', soll: (100 * anz) / n, typ: 'p', nach: '\\%' }], tipps: ['Anzahl durch Gesamtzahl.'], loesung: `\\(\\frac{${anz}}{${n}} = ${nz((100 * anz) / n)}\\,\\%\\)` });
  const sortiert = [...d].sort((a, b) => a - b);
  if (stufe === 'leicht') return folge({ text: `Für die ${k.was} wurden \\(\\bar x = ${nz(m, 2)}\\) und \\(s \\approx ${nz(s, 2)}\\) berechnet. Die Werte:`, tex: liste(sortiert), schritte: [
    S({ id: 'g', titel: 'Grenzen', frage: `Bestimme die Grenzen des Intervalls ${intervall}. Runde auf zwei Nachkommastellen.`, felder: [R('\\text{unten:}', m - +s.toFixed(2), 0.012), R('\\text{oben:}', m + +s.toFixed(2), 0.012)], tipps: ['Einmal \\(s\\) abziehen, einmal addieren.'], loesung: `\\(${nz(m, 2)} - ${nz(s, 2)} = ${nz(m - +s.toFixed(2), 2)},\\quad ${nz(m, 2)} + ${nz(s, 2)} = ${nz(m + +s.toFixed(2), 2)}\\)` }),
    zaehl('Zählen', 'um', 1, drin), anteil(drin),
  ] });
  const sch = [mSchritt(d, false), sSchritt(d, k), zaehl('Werte in der s-Umgebung', 'um', 1, drin)];
  if (stufe === 'schwer') sch.push(zaehl('Doppelte Umgebung', 'um2', 2, zwei), anteil(zwei));
  return folge({ text: `Gegeben sind die ${k.was}:`, tex: liste(d), schritte: sch });
}

// Zwei Datenreihen mit gleichem Mittelwert: Welche streut stärker?
function vergleich(stufe) {
  const n = stufe === 'leicht' ? 5 : 6, m = zufall(10, 20);
  const eine = (w) => { const d = Array.from({ length: n - 1 }, () => m + zufall(-w, w)); d.push(m * n - summe(d)); return d; };
  let a, b;
  do { a = eine(2); b = eine(stufe === 'schwer' ? 4 : 6); } while (Math.abs(a[n - 1] - m) > 4 || Math.abs(b[n - 1] - m) > 9 || Math.min(...b) < 0 || Math.abs(sd(a) - sd(b)) < (stufe === 'schwer' ? 0.5 : 1.2)
    || (stufe === 'leicht' && (Math.max(...a) - Math.min(...a) - (Math.max(...b) - Math.min(...b))) * (sd(a) - sd(b)) <= 0));
  const [eins, zwei] = Math.random() < 0.5 ? [a, b] : [b, a];
  const s1 = sd(eins), s2 = sd(zwei), soll = s1 > s2 ? 'A' : 'B';
  const sp = (d) => Math.max(...d) - Math.min(...d);
  const mw = S({ id: 'm', titel: 'Mittelwerte', frage: 'Berechne beide Mittelwerte.', felder: [{ label: '\\bar x_A =', soll: m }, { label: '\\bar x_B =', soll: m }], tipps: ['Summe durch Anzahl, für jede Klasse einzeln.'], loesung: `\\(\\bar x_A = \\bar x_B = ${m}\\)` });
  const wer = A0({ id: 'wer', titel: 'Einschätzen', frage: 'Die Mittelwerte sind gleich. Welche Klasse hat die stärker streuenden Ergebnisse?', optionen: [{ id: 'A', text: 'Klasse A' }, { id: 'B', text: 'Klasse B' }], soll, tipps: ['Schau, wie weit die Werte vom Mittelwert entfernt liegen.'], loesung: `Klasse ${soll}: Ihre Werte liegen weiter vom Mittelwert entfernt.` });
  const sds = S({ id: 's', titel: 'Standardabweichungen', frage: 'Bestätige das mit den Standardabweichungen. Runde auf zwei Nachkommastellen.', felder: [R('s_A \\approx', s1), R('s_B \\approx', s2)], tipps: ['\\(s = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar x)^2}\\)'], loesung: `\\(s_A ${gl(s1, 2)},\\quad s_B ${gl(s2, 2)}\\)` });
  const text = 'Zwei Klassen schreiben denselben Test. Die Punktzahlen:';
  const tex = [`\\text{Klasse A: } ${liste(eins)}`, `\\text{Klasse B: } ${liste(zwei)}`];
  if (stufe === 'leicht') return folge({ text, tex, schritte: [
    mw,
    S({ id: 'sp', titel: 'Spannweiten', frage: 'Bestimme beide Spannweiten.', felder: [{ label: 'w_A =', soll: sp(eins) }, { label: 'w_B =', soll: sp(zwei) }], tipps: ['Größter minus kleinster Wert.'], loesung: `\\(w_A = ${sp(eins)},\\quad w_B = ${sp(zwei)}\\)` }),
    wer,
  ] });
  if (stufe === 'mittel') return folge({ text, tex, schritte: [mw, wer, sds] });
  const c = zufall(2, 5), f = wahl([2, 3]);
  return folge({ text, tex, schritte: [
    wer, sds,
    S({ id: 'plus', titel: 'Bonuspunkte', frage: `In Klasse A bekommt jede Person ${c} Punkte dazu. Wie groß sind jetzt Mittelwert und Standardabweichung? Runde auf zwei Nachkommastellen.`, felder: [{ label: '\\bar x =', soll: m + c }, R('s \\approx', s1)], tipps: ['Alle Werte verschieben sich gleich weit.', 'Ändern sich dabei die Abstände zum Mittelwert?'], loesung: `\\(\\bar x = ${m} + ${c} = ${m + c}\\), \\(s ${gl(s1, 2)}\\) bleibt gleich.`, falsch: [{ werte: [m + c, s1 + c], hinweis: 'Die Abstände zum Mittelwert bleiben gleich, also auch \\(s\\).' }] }),
    S({ id: 'mal', titel: 'Andere Punkteskala', frage: `Nun werden stattdessen alle ursprünglichen Punkte aus Klasse A mit ${f} multipliziert. Wie groß sind Mittelwert und Standardabweichung? Runde auf zwei Nachkommastellen.`, felder: [{ label: '\\bar x =', soll: m * f }, R('s \\approx', f * s1, 0.016)], tipps: ['Die Abstände zum Mittelwert werden mitgestreckt.'], loesung: `\\(\\bar x = ${m * f},\\quad s ${gl(f * s1, 2)}\\)` }),
  ] });
}

export const arten = [
  { id: 'berechnen', titel: 'Mittelwert, Varianz, Standardabweichung' },
  { id: 'umgebung', titel: 'Werte in der s-Umgebung' },
  { id: 'vergleich', titel: 'Streuung zweier Reihen vergleichen' },
];
const TYPEN = { berechnen, umgebung, vergleich };
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}

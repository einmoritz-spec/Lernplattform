// Trainer: Hypothesentest (einseitig, Binomialverteilung)
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { kum, bin } from '../binomial/index.js';

export const titel = 'Hypothesentest';
export const stufen = ['leicht', 'mittel', 'schwer'];
const z = (v) => String(v).replace('.', '{,}');
const p4 = (v) => z(+v.toFixed(4));
const SZ = [
  { kurz: 'Ausschuss', text: 'Ein Hersteller behauptet, dass höchstens', e: 'defekte Teile', g: 'defekten Teile', ziel: 'rechts' },
  { kurz: 'Keimfähigkeit', text: 'Ein Saatguthändler behauptet, dass mindestens', e: 'keimende Samen', g: 'keimenden Samen', ziel: 'links' },
  { kurz: 'Treffer', text: 'Eine Spielerin behauptet, dass sie mindestens', e: 'Treffer', g: 'Treffer', ziel: 'links' },
  { kurz: 'Wähler', text: 'Eine Partei glaubt, dass höchstens', e: 'Unentschlossene', g: 'Unentschlossenen', ziel: 'rechts' },
];
// kleinstes k mit P(X ≥ k) ≤ α (rechtsseitig) bzw. größtes k mit P(X ≤ k) ≤ α (linksseitig)
const grenzeRechts = (n, p, a) => { for (let k = 0; k <= n + 1; k++) if (1 - kum(n, p, k - 1) <= a) return k; return n + 1; };
const grenzeLinks = (n, p, a) => { let g = -1; for (let k = 0; k <= n; k++) if (kum(n, p, k) <= a) g = k; return g; };

// typische Fehlwerte, die der richtigen Lösung nicht entsprechen dürfen
const ohne = (soll, liste, tol = 0.002) => liste.filter((f) => Math.abs(f.werte[0] - soll) > tol);

export const arten = [
  { id: 'entscheidung', titel: 'Entscheidung und Fehler 1. Art' },
  { id: 'ablehnung', titel: 'Ablehnungsbereich bestimmen' },
  { id: 'fehler2', titel: 'Mit Fehler 2. Art' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { entscheidung: 'leicht', ablehnung: 'mittel', fehler2: 'schwer' }, stufe));
  const s = wahl(SZ), rechts = s.ziel === 'rechts';
  const n = wahl([20, 25, 50, 100]), p = rechts ? wahl([0.1, 0.2, 0.25, 0.3]) : wahl([0.7, 0.75, 0.8, 0.9]), a = 0.05;
  const k = rechts ? grenzeRechts(n, p, a) : grenzeLinks(n, p, a);
  const fehler1 = rechts ? 1 - kum(n, p, k - 1) : kum(n, p, k);
  const H0 = rechts ? `p \\le ${z(p)}` : `p \\ge ${z(p)}`;
  const A = rechts ? `\\{${k};\\ \\ldots;\\ ${n}\\}` : `\\{0;\\ \\ldots;\\ ${k}\\}`;
  const intro = `${s.text} ${Math.round(p * 100)} % ${s.e} sind. Das wird mit einer Stichprobe vom Umfang \\(n = ${n}\\) auf dem Signifikanzniveau \\(\\alpha = 5\\,\\%\\) getestet. \\(X\\) ist die Anzahl der ${s.g}.`;
  const h0Schritt = auswahlSchritt({ id: 'h', titel: 'Nullhypothese', frage: 'Welche Nullhypothese wird getestet (die Behauptung)?', optionen: [{ id: 'r', text: `\\(H_0: p \\le ${z(p)}\\)` }, { id: 'l', text: `\\(H_0: p \\ge ${z(p)}\\)` }, { id: 'g', text: `\\(H_0: p \\ne ${z(p)}\\)` }], soll: rechts ? 'r' : 'l', hinweise: { g: 'Das Zeichen \\(\\ne\\) gehört zum zweiseitigen Test. Hier wird nur in eine Richtung behauptet („höchstens“ bzw. „mindestens“).', [rechts ? 'l' : 'r']: rechts ? 'Die Behauptung lautet „höchstens“: Das ist \\(\\le\\), nicht \\(\\ge\\).' : 'Die Behauptung lautet „mindestens“: Das ist \\(\\ge\\), nicht \\(\\le\\).' }, tipps: ['Die Behauptung wird zur Nullhypothese.', '„Höchstens“ bedeutet \\(\\le\\), „mindestens“ bedeutet \\(\\ge\\). Lies im Text, welches Wort die Behauptung enthält.'], loesung: `\\(H_0: ${H0}\\) – ${rechts ? 'rechtsseitiger' : 'linksseitiger'} Test, abgelehnt wird bei ${rechts ? 'großen' : 'kleinen'} Werten von \\(X\\).` });
  if (stufe === 'leicht') {
    const x = rechts ? k + wahl([-2, -1, 0, 1, 2]) : k + wahl([-2, -1, 0, 1, 2]), abl = rechts ? x >= k : x <= k;
    return folge({ text: `${intro} Der Ablehnungsbereich ist \\(\\bar{A} = ${A}\\).`, schritte: [
      h0Schritt,
      auswahlSchritt({ id: 'e', titel: 'Entscheidung', frage: `In der Stichprobe findet man \\(${x}\\) ${s.e}. Wie wird entschieden?`, optionen: [{ id: 'a', text: '\\(H_0\\) wird abgelehnt' }, { id: 'b', text: '\\(H_0\\) wird nicht abgelehnt' }], soll: abl ? 'a' : 'b', hinweise: abl ? { b: `\\(${x}\\) liegt im Ablehnungsbereich \\(\\bar{A} = ${A}\\) (die Grenze \\(${k}\\) gehört dazu). Dann wird \\(H_0\\) abgelehnt.` } : { a: `\\(${x}\\) liegt nicht im Ablehnungsbereich \\(\\bar{A} = ${A}\\). Dann wird \\(H_0\\) nicht abgelehnt – wer ablehnen will, braucht einen Wert im Ablehnungsbereich.` }, tipps: ['Liegt der Wert im Ablehnungsbereich?', `Prüfe, ob \\(${x}\\) in \\(\\bar{A} = ${A}\\) liegt. Die Grenze \\(${k}\\) gehört selbst zum Ablehnungsbereich.`], loesung: abl ? `\\(${x} \\in \\bar{A}\\) – \\(H_0\\) wird abgelehnt.` : `\\(${x} \\notin \\bar{A}\\) – \\(H_0\\) kann nicht abgelehnt werden.` }),
      auswahlSchritt({ id: 'f', titel: 'Fehler 1. Art', frage: 'Was ist ein Fehler 1. Art?', optionen: [{ id: '1', text: '\\(H_0\\) wird abgelehnt, obwohl sie wahr ist.' }, { id: '2', text: '\\(H_0\\) wird beibehalten, obwohl sie falsch ist.' }], soll: '1', hinweise: { 2: 'Das ist der Fehler 2. Art: \\(H_0\\) wird beibehalten, obwohl sie falsch ist. Fehler 1. Art ist das voreilige Ablehnen.' }, tipps: ['Seine Wahrscheinlichkeit ist höchstens \\(\\alpha\\).', 'Frage dich: Welche Entscheidung ist falsch, wenn \\(H_0\\) in Wahrheit gilt? Das Ablehnen – das ist der Fehler 1. Art.'], loesung: 'Fehler 1. Art: Ablehnen einer wahren Nullhypothese.' }),
    ] });
  }
  const sch = [h0Schritt,
    zahlSchritt({ id: 'k', titel: 'Ablehnungsbereich', frage: rechts ? `Bestimme das kleinste \\(k\\) mit \\(P(X \\ge k) \\le 0{,}05\\) (Ablehnungsbereich \\(\\{k;\\ \\ldots;\\ ${n}\\}\\)).` : 'Bestimme das größte \\(k\\) mit \\(P(X \\le k) \\le 0{,}05\\) (Ablehnungsbereich \\(\\{0;\\ \\ldots;\\ k\\}\\)).', felder: [{ label: 'k =', soll: k }], falsch: [{ werte: [rechts ? k - 1 : k + 1], hinweis: rechts ? `Für \\(k = ${k - 1}\\) ist \\(P(X \\ge ${k - 1})\\) noch größer als 0,05. Der Ablehnungsbereich beginnt erst bei einem größeren Wert.` : `Für \\(k = ${k + 1}\\) ist \\(P(X \\le ${k + 1})\\) schon größer als 0,05 – das ist zu weit.` }, { werte: [rechts ? k + 1 : k - 1], hinweis: rechts ? `Für \\(k = ${k + 1}\\) gilt die Bedingung zwar, aber gesucht ist das kleinste \\(k\\) – der Ablehnungsbereich ist so zu groß gewählt wie möglich.` : `Für \\(k = ${k - 1}\\) gilt die Bedingung zwar, aber gesucht ist das größte \\(k\\).` }, { werte: [+fehler1.toFixed(4)], hinweis: 'Das ist eine Wahrscheinlichkeit. Gesucht ist die Grenze \\(k\\) des Ablehnungsbereichs (eine Anzahl).' }, { werte: [Math.round(n * p)], hinweis: 'Das ist der Erwartungswert. Die Grenze liegt weiter außen: ab dort ist die Wahrscheinlichkeit höchstens 0,05.' }].filter((f) => f.werte[0] !== k), tipps: ['Mit dem Taschenrechner (kumulierte Binomialverteilung) Werte ausprobieren.', rechts ? '\\(P(X \\ge k) = 1 - P(X \\le k - 1)\\)' : 'Gehe so weit, wie \\(P(X \\le k)\\) noch höchstens 0,05 ist.'],
      loesung: rechts ? `\\(P(X \\ge ${k}) \\approx ${p4(1 - kum(n, p, k - 1))} \\le 0{,}05\\), aber \\(P(X \\ge ${k - 1}) \\approx ${p4(1 - kum(n, p, k - 2))} > 0{,}05\\). \\(\\bar{A} = ${A}\\)` : `\\(P(X \\le ${k}) \\approx ${p4(kum(n, p, k))} \\le 0{,}05\\), aber \\(P(X \\le ${k + 1}) \\approx ${p4(kum(n, p, k + 1))} > 0{,}05\\). \\(\\bar{A} = ${A}\\)` }),
    zahlSchritt({ id: 'a', titel: 'Fehler 1. Art', frage: 'Wie groß ist die Wahrscheinlichkeit für einen Fehler 1. Art (4 Nachkommastellen)?', felder: [{ label: '\\alpha^* =', soll: +fehler1.toFixed(4) }], tol: 0.00051, falsch: ohne(fehler1, [{ werte: [0.05], hinweis: 'Das ist das Signifikanzniveau, also nur die Obergrenze. Gefragt ist die tatsächliche Wahrscheinlichkeit des Ablehnungsbereichs; sie liegt höchstens bei 0,05.' }, { werte: [1 - fehler1], hinweis: 'Das ist die Wahrscheinlichkeit des Annahmebereichs. Der Fehler 1. Art ist die Wahrscheinlichkeit des Ablehnungsbereichs.' }, { werte: [rechts ? 1 - kum(n, p, k) : kum(n, p, k - 1)], hinweis: `Die Grenze \\(${k}\\) gehört noch zum Ablehnungsbereich.` }, { werte: [rechts ? 1 - kum(n, p, k - 2) : kum(n, p, k + 1)], hinweis: `Der Ablehnungsbereich beginnt bzw. endet genau bei \\(${k}\\).` }, { werte: [bin(n, p, k)], hinweis: 'Das ist nur \\(P(X = k)\\). Der Ablehnungsbereich enthält mehrere Werte, ihre Wahrscheinlichkeiten werden addiert.' }]), tipps: ['Wahrscheinlichkeit des Ablehnungsbereichs, berechnet mit \\(p\\) aus \\(H_0\\).', rechts ? `\\(P(X \\ge ${k}) = 1 - P(X \\le ${k - 1})\\) mit \\(n = ${n}\\), \\(p = ${z(p)}\\)` : `\\(P(X \\le ${k})\\) mit \\(n = ${n}\\), \\(p = ${z(p)}\\)`], loesung: `\\(${rechts ? `P(X \\ge ${k})` : `P(X \\le ${k})`} \\approx ${p4(fehler1)}\\)` }),
  ];
  if (stufe === 'schwer') {
    const p1 = +(rechts ? p + 0.15 : p - 0.15).toFixed(2), beta = rechts ? kum(n, p1, k - 1) : 1 - kum(n, p1, k);
    sch.push(zahlSchritt({ id: 'b', titel: 'Fehler 2. Art', frage: `In Wahrheit ist \\(p = ${z(p1)}\\). Wie wahrscheinlich ist es, dass \\(H_0\\) trotzdem nicht abgelehnt wird (4 Nachkommastellen)?`, felder: [{ label: '\\beta =', soll: +beta.toFixed(4) }], tol: 0.00051, falsch: ohne(beta, [{ werte: [1 - beta], hinweis: 'Das ist die Wahrscheinlichkeit, dass \\(H_0\\) abgelehnt wird (Güte des Tests). Der Fehler 2. Art ist das Nichtablehnen.' }, { werte: [rechts ? kum(n, p, k - 1) : 1 - kum(n, p, k)], hinweis: 'Hier wurde mit dem \\(p\\) aus \\(H_0\\) gerechnet. Für den Fehler 2. Art gilt das wahre \\(p\\) aus der Aufgabe.' }, { werte: [+fehler1.toFixed(4)], hinweis: 'Das ist der Fehler 1. Art (mit dem \\(p\\) aus \\(H_0\\)). Für den Fehler 2. Art das wahre \\(p\\) verwenden und den Annahmebereich betrachten.' }, { werte: [rechts ? kum(n, p1, k) : 1 - kum(n, p1, k - 1)], hinweis: `Die Grenze liegt falsch: Der Annahmebereich ${rechts ? `endet bei \\(${k - 1}\\)` : `beginnt bei \\(${k + 1}\\)`}.` }]), tipps: ['Fehler 2. Art: Annahmebereich mit dem wahren \\(p\\) berechnen.', rechts ? `\\(P(X \\le ${k - 1})\\) mit \\(p = ${z(p1)}\\)` : `\\(P(X \\ge ${k + 1}) = 1 - P(X \\le ${k})\\) mit \\(p = ${z(p1)}\\)`], loesung: `\\(\\beta \\approx ${p4(beta)}\\)` }));
  }
  return folge({ text: intro, schritte: sch });
}

// Trainer: Gebrochenrationale Funktionen – Definitionslücke, Nullstelle, Asymptoten, hebbare Lücke
import { zufall, wahl, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Gebrochenrationale Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const lin = (a, b) => `${fak(a)}x${b === 0 ? '' : vz(b)}`;

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    let a, b;
    do { a = nichtNull(-5, 5); b = nichtNull(-5, 5); } while (a === b);
    return folge({ text: 'Untersuche die Funktion.', tex: `f(x) = \\frac{x ${vz(-a)}}{x ${vz(-b)}}`, schritte: [
      zahlSchritt({ id: 'l', titel: 'Definitionslücke', frage: 'Für welches \\(x\\) ist die Funktion nicht definiert?', felder: [{ label: 'x =', soll: b }], tipps: ['Nenner gleich 0 setzen.', `\\(x ${vz(-b)} = 0\\) nach \\(x\\) auflösen.`], falsch: [{ werte: [a], hinweis: 'Das ist die Nullstelle des Zählers. Nicht definiert ist \\(f\\), wo der Nenner 0 wird.' }], loesung: `\\(x ${vz(-b)} = 0 \\Rightarrow x = ${b}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Nullstelle', frage: 'Wo liegt die Nullstelle?', felder: [{ label: 'x =', soll: a }], tipps: ['Zähler gleich 0 setzen (und prüfen, dass der Nenner dort nicht 0 ist).', `\\(x ${vz(-a)} = 0\\) nach \\(x\\) auflösen.`], falsch: [{ werte: [b], hinweis: 'Dort wird der Nenner 0 – das ist die Definitionslücke. Eine Nullstelle hat der Zähler.' }], loesung: `\\(x ${vz(-a)} = 0 \\Rightarrow x = ${a}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // f(x) = (a x + c) / (x - b): Pol bei b, waagrechte Asymptote y = a
    let a, b, c;
    do { a = nichtNull(-4, 4); b = nichtNull(-4, 4); c = nichtNull(-6, 6); } while (a * b + c === 0);
    return folge({ text: 'Bestimme Pol, waagrechte Asymptote und den Schnittpunkt mit der y-Achse.', tex: `f(x) = \\frac{${lin(a, c)}}{x ${vz(-b)}}`, schritte: [
      zahlSchritt({ id: 'p', titel: 'Senkrechte Asymptote', frage: 'Bei welchem \\(x\\) liegt die senkrechte Asymptote \\(x = x_p\\)?', felder: [{ label: 'x_p =', soll: b }], tipps: ['Nennernullstelle (Zähler dort ungleich 0).', `\\(x ${vz(-b)} = 0\\)`], falsch: [{ werte: [-b], hinweis: `Vorzeichen: \\(x ${vz(-b)} = 0\\) ergibt \\(x = ${b}\\).` }], loesung: `\\(x_p = ${b}\\); Zähler dort: \\(${a * b + c} \\neq 0\\)` }),
      zahlSchritt({ id: 'h', titel: 'Waagrechte Asymptote', frage: 'Gegen welchen Wert \\(y_a\\) strebt \\(f(x)\\) für \\(x \\to \\pm\\infty\\)?', felder: [{ label: 'y_a =', soll: a }], tipps: ['Zähler- und Nennergrad sind gleich: Quotient der Koeffizienten vor \\(x\\).', `Vor \\(x\\) steht oben \\(${a}\\), unten \\(1\\).`], falsch: [{ werte: [0], hinweis: 'Die Asymptote \\(y = 0\\) gibt es nur, wenn der Nennergrad größer ist. Hier sind beide Grade gleich.' }, ...(b !== a ? [{ werte: [b], hinweis: `\\(x = ${b}\\) ist die senkrechte Asymptote. Gesucht ist die waagrechte.` }] : [])], loesung: `\\(y_a = \\frac{${a}}{1} = ${a}\\)` }),
      zahlSchritt({ id: 'y', titel: 'y-Achsenabschnitt', frage: 'Berechne \\(f(0)\\).', felder: [{ label: 'f(0) =', soll: c / -b }], tipps: ['\\(x = 0\\) einsetzen.', `\\(f(0) = \\frac{${a} \\cdot 0 ${vz(c)}}{0 ${vz(-b)}}\\)`], loesung: `\\(f(0) = \\frac{${c}}{${-b}} = ${+(c / -b).toFixed(3)}\\)` }),
    ] });
  }
  // (x^2 - a^2)/(x - a) = x + a, hebbare Lücke bei a
  const a = nichtNull(-5, 5);
  return folge({ text: 'Untersuche die Definitionslücke.', tex: `f(x) = \\frac{x^2 - ${a * a}}{x ${vz(-a)}}`, schritte: [
    zahlSchritt({ id: 'l', titel: 'Definitionslücke', frage: 'Wo ist \\(f\\) nicht definiert?', felder: [{ label: 'x =', soll: a }], tipps: ['Nenner gleich 0.', `\\(x ${vz(-a)} = 0\\)`], falsch: [{ werte: [-a], hinweis: `Vorzeichen: \\(x ${vz(-a)} = 0\\) ergibt \\(x = ${a}\\).` }], loesung: `\\(x ${vz(-a)} = 0 \\Rightarrow x = ${a}\\)` }),
    auswahlSchritt({ id: 'a', titel: 'Art der Lücke', frage: 'Was liegt bei dieser Stelle vor?', optionen: [{ id: 'h', text: 'hebbare Lücke (Loch im Graphen)' }, { id: 'p', text: 'Polstelle mit senkrechter Asymptote' }], soll: 'h', tipps: ['Zähler mit der 3. binomischen Formel zerlegen und kürzen.', `\\(x^2 - ${a * a} = (x - ${Math.abs(a)})(x + ${Math.abs(a)})\\) – kommt der Nenner darin vor?`], hinweise: { p: 'Prüfe den Zähler an der Stelle: Er wird dort auch 0. Dann lässt sich der Faktor kürzen – es bleibt nur ein Loch.' }, loesung: `\\(x^2 - ${a * a} = (x ${vz(-a)})(x ${vz(a)})\\) – der Faktor \\((x ${vz(-a)})\\) kürzt sich weg.` }),
    zahlSchritt({ id: 'h', titel: 'Höhe des Lochs', frage: `Die gekürzte Funktion ist \\(x ${vz(a)}\\). Welchen \\(y\\)-Wert hätte sie bei \\(x = ${a}\\)?`, felder: [{ label: 'y =', soll: 2 * a }], tipps: ['Gekürzten Term an der Stelle auswerten.', `\\(${a} ${vz(a)}\\)`], falsch: [{ werte: [0], hinweis: 'In \\(f\\) eingesetzt kommt \\(\\frac{0}{0}\\) heraus – nimm den gekürzten Term.' }], loesung: `\\(${a} ${vz(a)} = ${2 * a}\\) – das Loch liegt bei \\((${a}\\mid ${2 * a})\\).` }),
  ] });
}

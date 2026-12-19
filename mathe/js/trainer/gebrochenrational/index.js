// Trainer: Gebrochenrationale Funktionen – Definitionslücke, Nullstelle, Asymptoten, hebbare Lücke
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';
import { polyTex } from '../poly.js';

export const titel = 'Gebrochenrationale Funktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const lin = (a, b) => `${fak(a)}x${b === 0 ? '' : vz(b)}`;

export const arten = [
  { id: 'asymptoten', titel: 'Lücke, Nullstelle, Asymptoten' },
  { id: 'luecke', titel: 'Hebbare Lücke' },
  { id: 'schraeg', titel: 'Schräge Asymptote' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { asymptoten: 'leicht', luecke: 'mittel', schraeg: 'schwer' }, stufe));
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
  // schwer: Zähler k·x² + bx + c, Nenner x − a – entweder hebbare Lücke (Zähler hat den Faktor x − a) oder Polstelle mit schräger Asymptote
  const a = nichtNull(-5, 5), k = wahl([1, 1, 1, 2, -1, 3]);
  const hebbar = wahl([true, true, false]);
  let s, b, c;
  if (hebbar) { do s = nichtNull(-6, 6); while (s === a); b = -k * (a + s); c = k * a * s; }
  else { do { b = nichtNull(-6, 6); c = nichtNull(-8, 8); } while (k * a * a + b * a + c === 0); }
  const zaehler = polyTex([k, b, c]), nenner = `x${vz(-a)}`, za = k * a * a + b * a + c;
  const tex = `f(x) = \\frac{${zaehler}}{${nenner}}`;
  const luecke = zahlSchritt({ id: 'l', titel: 'Definitionslücke', frage: 'Wo ist \\(f\\) nicht definiert?', felder: [{ label: 'x =', soll: a }], tipps: ['Nenner gleich 0.', `\\(${nenner} = 0\\)`], falsch: [{ werte: [-a], hinweis: `Vorzeichen: \\(${nenner} = 0\\) ergibt \\(x = ${a}\\).` }], loesung: `\\(${nenner} = 0 \\Rightarrow x = ${a}\\)` });
  const tippArt = ['Prüfe, ob der Zähler an der Lücke auch 0 wird: Setze die Lücke in den Zähler ein.', `Berechne \\(${zaehler.replace(/x/g, `(${a})`)}\\). Ist der Wert 0, enthält der Zähler den Faktor \\((${nenner})\\) und du kannst kürzen.`];
  if (hebbar) {
    const g = `${fak(k)}x${vz(-k * s)}`;
    return folge({ text: 'Untersuche die Definitionslücke.', tex, schritte: [
      luecke,
      auswahlSchritt({ id: 'a', titel: 'Art der Lücke', frage: 'Was liegt bei dieser Stelle vor?', optionen: [{ id: 'h', text: 'hebbare Lücke (Loch im Graphen)' }, { id: 'p', text: 'Polstelle mit senkrechter Asymptote' }], soll: 'h', tipps: tippArt, hinweise: { p: 'Prüfe den Zähler an der Stelle: Er wird dort auch 0. Dann lässt sich der Faktor kürzen – es bleibt nur ein Loch.' }, loesung: `Der Zähler ist bei \\(x = ${a}\\) gleich 0: \\(${zaehler} = ${fak(k)}(${nenner})(x${vz(-s)})\\) – der Faktor \\((${nenner})\\) kürzt sich weg.` }),
      zahlSchritt({ id: 'h', titel: 'Höhe des Lochs', frage: `Die gekürzte Funktion ist \\(g(x) = ${g}\\). Welchen \\(y\\)-Wert hätte sie bei \\(x = ${a}\\)?`, felder: [{ label: 'y =', soll: k * (a - s) }], tipps: ['Gekürzten Term an der Stelle auswerten.', `Setze \\(x = ${a}\\) in \\(${g}\\) ein.`], falsch: [{ werte: [0], hinweis: 'In \\(f\\) eingesetzt kommt \\(\\frac{0}{0}\\) heraus – nimm den gekürzten Term.' }], loesung: `\\(${k * a}${vz(-k * s)} = ${k * (a - s)}\\) – das Loch liegt bei \\((${a}\\mid ${k * (a - s)})\\).` }),
    ] });
  }
  const n = b + k * a;
  const nT = `${fak(k)}x${n ? vz(n) : ''}`;
  return folge({ text: 'Untersuche die Definitionslücke und das Verhalten für große \\(|x|\\).', tex, schritte: [
    luecke,
    auswahlSchritt({ id: 'a', titel: 'Art der Lücke', frage: 'Was liegt bei dieser Stelle vor?', optionen: [{ id: 'h', text: 'hebbare Lücke (Loch im Graphen)' }, { id: 'p', text: 'Polstelle mit senkrechter Asymptote' }], soll: 'p', tipps: tippArt, hinweise: { h: `Setze die Stelle in den Zähler ein: Er ergibt \\(${za}\\), nicht 0. Dann lässt sich nichts kürzen, es bleibt eine Polstelle.` }, loesung: `Der Zähler ist bei \\(x = ${a}\\) gleich \\(${za} \\neq 0\\) – also eine Polstelle.` }),
    zahlSchritt({ id: 's', titel: 'Schräge Asymptote', frage: 'Der Zählergrad ist um 1 größer als der Nennergrad: Der Graph nähert sich einer Geraden \\(y = mx + n\\). Bestimme \\(m\\) und \\(n\\) (Polynomdivision).', felder: [{ label: 'm =', soll: k }, { label: 'n =', soll: n }], tipps: ['Teile den Zähler durch den Nenner; der Rest geht für große \\(|x|\\) gegen 0.', `Der erste Term des Ergebnisses ist \\(${fak(k)}x\\). Multipliziere ihn mit \\((${nenner})\\), ziehe das vom Zähler ab und teile den Rest durch \\(x\\).`], falsch: [{ werte: [k, b], hinweis: 'Nach dem ersten Divisionsschritt bleibt noch ein Rest mit \\(x\\) – auch der wird durch den Nenner geteilt und liefert einen weiteren Beitrag zu \\(n\\).' }, ...(n !== b - k * a ? [{ werte: [k, b - k * a], hinweis: `Prüfe das Vorzeichen: Beim Abziehen von \\(${fak(k)}x \\cdot (${nenner})\\) ändert sich das Vorzeichen des zweiten Summanden.` }] : [])], loesung: `\\((${zaehler}) : (${nenner}) = ${nT} + \\text{Rest}\\), also \\(y = ${nT}\\)` }),
  ] });
}

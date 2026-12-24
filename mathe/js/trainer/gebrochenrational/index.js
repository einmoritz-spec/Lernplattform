// Trainer: Gebrochenrationale Funktionen – Definitionslücke, Nullstelle, Asymptoten, hebbare Lücke
import { zufall, wahl, nichtNull } from '../gemeinsam.js';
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
// ---------- Lücke, Nullstelle, Asymptoten ----------
function asymptotenLeicht() {
    let a, b;
    do { a = nichtNull(-5, 5); b = nichtNull(-5, 5); } while (a === b);
    return folge({ text: 'Untersuche die Funktion.', tex: `f(x) = \\frac{x ${vz(-a)}}{x ${vz(-b)}}`, schritte: [
      zahlSchritt({ id: 'l', titel: 'Definitionslücke', frage: 'Für welches \\(x\\) ist die Funktion nicht definiert?', felder: [{ label: 'x =', soll: b }], tipps: ['Nenner gleich 0 setzen.', `\\(x ${vz(-b)} = 0\\) nach \\(x\\) auflösen.`], falsch: [{ werte: [a], hinweis: 'Das ist die Nullstelle des Zählers. Nicht definiert ist \\(f\\), wo der Nenner 0 wird.' }], loesung: `\\(x ${vz(-b)} = 0 \\Rightarrow x = ${b}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Nullstelle', frage: 'Wo liegt die Nullstelle?', felder: [{ label: 'x =', soll: a }], tipps: ['Zähler gleich 0 setzen (und prüfen, dass der Nenner dort nicht 0 ist).', `\\(x ${vz(-a)} = 0\\) nach \\(x\\) auflösen.`], falsch: [{ werte: [b], hinweis: 'Dort wird der Nenner 0 – das ist die Definitionslücke. Eine Nullstelle hat der Zähler.' }], loesung: `\\(x ${vz(-a)} = 0 \\Rightarrow x = ${a}\\)` }),
    ] });
}

function asymptotenMittel() {
    // f(x) = (a x + c) / (x - b): Pol bei b, waagrechte Asymptote y = a
    let a, b, c;
    do { a = nichtNull(-4, 4); b = nichtNull(-4, 4); c = nichtNull(-6, 6); } while (a * b + c === 0);
    return folge({ text: 'Bestimme Pol, waagrechte Asymptote und den Schnittpunkt mit der y-Achse.', tex: `f(x) = \\frac{${lin(a, c)}}{x ${vz(-b)}}`, schritte: [
      zahlSchritt({ id: 'p', titel: 'Senkrechte Asymptote', frage: 'Bei welchem \\(x\\) liegt die senkrechte Asymptote \\(x = x_p\\)?', felder: [{ label: 'x_p =', soll: b }], tipps: ['Nennernullstelle (Zähler dort ungleich 0).', `\\(x ${vz(-b)} = 0\\)`], falsch: [{ werte: [-b], hinweis: `Vorzeichen: \\(x ${vz(-b)} = 0\\) ergibt \\(x = ${b}\\).` }], loesung: `\\(x_p = ${b}\\); Zähler dort: \\(${a * b + c} \\neq 0\\)` }),
      zahlSchritt({ id: 'h', titel: 'Waagrechte Asymptote', frage: 'Gegen welchen Wert \\(y_a\\) strebt \\(f(x)\\) für \\(x \\to \\pm\\infty\\)?', felder: [{ label: 'y_a =', soll: a }], tipps: ['Zähler- und Nennergrad sind gleich: Quotient der Koeffizienten vor \\(x\\).', `Vor \\(x\\) steht oben \\(${a}\\), unten \\(1\\).`], falsch: [{ werte: [0], hinweis: 'Die Asymptote \\(y = 0\\) gibt es nur, wenn der Nennergrad größer ist. Hier sind beide Grade gleich.' }, ...(b !== a ? [{ werte: [b], hinweis: `\\(x = ${b}\\) ist die senkrechte Asymptote. Gesucht ist die waagrechte.` }] : [])], loesung: `\\(y_a = \\frac{${a}}{1} = ${a}\\)` }),
      zahlSchritt({ id: 'y', titel: 'y-Achsenabschnitt', frage: Number.isInteger((c / -b) * 100) ? 'Berechne \\(f(0)\\).' : 'Berechne \\(f(0)\\) (als Bruch oder auf zwei Nachkommastellen).', felder: [{ label: 'f(0) =', soll: c / -b }], tol: 0.006, tipps: ['\\(x = 0\\) einsetzen.', `\\(f(0) = \\frac{${a === 1 ? '' : a === -1 ? '-' : `${a} \\cdot `}0 ${vz(c)}}{0 ${vz(-b)}}\\)`], loesung: `\\(f(0) = \\frac{${c}}{${-b}} ${Number.isInteger((c / -b) * 1000) ? '=' : '\\approx'} ${String(+(c / -b).toFixed(3)).replace('.', '{,}')}\\)` }),
    ] });
}

// schwer: zwei Nennernullstellen, der Nenner steht ausmultipliziert da
function asymptotenSchwer() {
  let p, q, n;
  do { p = nichtNull(-5, 5); q = nichtNull(-5, 5); n = nichtNull(-6, 6); } while (p >= q || n === p || n === q);
  const m = wahl([1, 1, 2, -1]), grad2 = Math.random() < 0.5; // grad2: Zählergrad 2 → waagrechte Asymptote y = m
  let n2 = 0;
  if (grad2) do n2 = nichtNull(-6, 6); while (n2 === p || n2 === q || n2 === n);
  const nenner = polyTex([1, -(p + q), p * q]), zaehler = grad2 ? polyTex([m, -m * (n + n2), m * n * n2]) : polyTex([m, -m * n]);
  const ya = grad2 ? m : 0;
  return folge({ text: 'Untersuche die Funktion. Zerlege dazu den Nenner in Linearfaktoren.', tex: `f(x) = \\frac{${zaehler}}{${nenner}}`, schritte: [
    zahlSchritt({ id: 'l', titel: 'Definitionslücken', frage: 'Wo ist \\(f\\) nicht definiert? Gib beide Stellen an, die kleinere zuerst.', felder: [{ label: 'x_1 =', soll: p }, { label: 'x_2 =', soll: q }],
      tipps: ['Setze den Nenner gleich 0.', 'Nutze die p-q-Formel oder den Satz von Vieta.'], falsch: [{ werte: [-q, -p], hinweis: 'Vorzeichen prüfen: Setze deine Werte in den Nenner ein.' }], loesung: `\\(${nenner} = (x${vz(-p)})(x${vz(-q)}) = 0 \\Rightarrow x_1 = ${p},\\ x_2 = ${q}\\)` }),
    zahlSchritt({ id: 'n', titel: 'Nullstellen', frage: grad2 ? 'Gib beide Nullstellen an, die kleinere zuerst.' : 'Wo liegt die Nullstelle?', felder: grad2 ? [{ label: 'x_1 =', soll: Math.min(n, n2) }, { label: 'x_2 =', soll: Math.max(n, n2) }] : [{ label: 'x =', soll: n }],
      tipps: ['Zähler gleich 0 setzen. Prüfe, dass der Nenner dort nicht 0 ist.', grad2 ? `${m === 1 ? 'Nutze' : `Teile zuerst durch \\(${m}\\). Nutze dann`} die p-q-Formel oder den Satz von Vieta.` : 'Löse die lineare Gleichung im Zähler.'], loesung: `\\(${zaehler} = 0 \\Rightarrow x = ${grad2 ? `${Math.min(n, n2)}\\) oder \\(x = ${Math.max(n, n2)}` : n}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Waagrechte Asymptote', frage: 'Gegen welchen Wert strebt \\(f(x)\\) für \\(x \\to \\pm\\infty\\)?', felder: [{ label: 'y_a =', soll: ya }],
      tipps: ['Vergleiche den Grad von Zähler und Nenner.', grad2 ? 'Gleicher Grad: Quotient der Zahlen vor \\(x^2\\).' : 'Ist der Nennergrad größer, wird der Bruch für große \\(x\\) winzig.'], falsch: [{ werte: [grad2 ? 0 : m], hinweis: grad2 ? 'Die Asymptote \\(y = 0\\) gibt es nur, wenn der Nennergrad größer ist.' : 'Hier ist der Nennergrad größer als der Zählergrad.' }], loesung: grad2 ? `Gleicher Grad: \\(y_a = \\frac{${m}}{1} = ${m}\\)` : 'Nennergrad größer als Zählergrad: \\(y_a = 0\\)' }),
  ] });
}

// ---------- Hebbare Lücke: faktorisiert (leicht) und beide Polynome ausmultipliziert (schwer) ----------
function lueckeLeicht() {
  let a, b;
  do { a = nichtNull(-5, 5); b = nichtNull(-5, 5); } while (a === b);
  return folge({ text: 'Untersuche die Definitionslücke.', tex: `f(x) = \\frac{(x${vz(-a)})(x${vz(-b)})}{x${vz(-a)}}`, schritte: [
    zahlSchritt({ id: 'l', titel: 'Definitionslücke', frage: 'Wo ist \\(f\\) nicht definiert?', felder: [{ label: 'x =', soll: a }], tipps: ['Nenner gleich 0 setzen.', `\\(x${vz(-a)} = 0\\)`], falsch: [{ werte: [-a], hinweis: 'Vorzeichen: Setze deine Zahl in den Nenner ein. Kommt 0 heraus?' }], loesung: `\\(x = ${a}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Höhe des Lochs', frage: `Kürze den Bruch. Welchen \\(y\\)-Wert hätte die gekürzte Funktion bei \\(x = ${a}\\)?`, felder: [{ label: 'y =', soll: a - b }], tipps: ['Der Faktor, der oben und unten steht, lässt sich kürzen.', `Übrig bleibt \\(g(x) = x${vz(-b)}\\). Setze \\(x = ${a}\\) ein.`], falsch: [{ werte: [0], hinweis: 'In \\(f\\) eingesetzt kommt \\(\\frac{0}{0}\\) heraus. Nimm den gekürzten Term.' }], loesung: `\\(g(${a}) = ${a}${vz(-b)} = ${a - b}\\), Loch bei \\((${a} \\mid ${a - b})\\)` }),
  ] });
}
function lueckeSchwer() {
  let a, b, c;
  do { a = nichtNull(-4, 4); b = nichtNull(-5, 5); c = nichtNull(-4, 4); } while (a === b || a === c || b === c);
  const k = wahl([1, 2, -1, 3]);
  const zaehler = polyTex([k, -k * (a + b), k * a * b]), nenner = polyTex([1, -(a + c), a * c]);
  const yl = (k * (a - b)) / (a - c), glatt = Number.isInteger(yl * 100);
  const yT = String(+yl.toFixed(3)).replace('.', '{,}');
  return folge({ text: 'Zerlege Zähler und Nenner in Linearfaktoren und untersuche die Funktion.', tex: `f(x) = \\frac{${zaehler}}{${nenner}}`, schritte: [
    zahlSchritt({ id: 'l', titel: 'Hebbare Lücke', frage: 'An welcher Stelle hat der Graph ein Loch?', felder: [{ label: 'x =', soll: a }], tipps: ['Gesucht ist die Stelle, an der Zähler und Nenner beide 0 sind.', 'Bestimme zuerst die Nullstellen des Nenners und prüfe sie im Zähler.'], falsch: [{ werte: [c], hinweis: 'Dort wird nur der Nenner 0, der Zähler nicht: Das ist eine Polstelle.' }], loesung: `\\(f(x) = \\dfrac{${k === 1 ? '' : k === -1 ? '-' : k}(x${vz(-a)})(x${vz(-b)})}{(x${vz(-a)})(x${vz(-c)})}\\), Loch bei \\(x = ${a}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Höhe des Lochs', frage: `Welchen \\(y\\)-Wert hat das Loch${glatt ? '' : ' (Bruch oder zwei Nachkommastellen)'}?`, felder: [{ label: 'y =', soll: yl }], tol: 0.006, tipps: ['Kürze den gemeinsamen Faktor.', `Setze dann \\(x = ${a}\\) in den gekürzten Bruch ein.`], loesung: `\\(\\dfrac{${k * (a - b)}}{${a - c}} ${glatt ? '=' : '\\approx'} ${yT}\\)` }),
    zahlSchritt({ id: 'p', titel: 'Polstelle', frage: 'Wo liegt die senkrechte Asymptote?', felder: [{ label: 'x =', soll: c }], tipps: ['Welcher Faktor bleibt nach dem Kürzen im Nenner?', 'Setze diesen Faktor gleich 0.'], loesung: `\\(x = ${c}\\)` }),
    zahlSchritt({ id: 'w', titel: 'Waagrechte Asymptote', frage: 'Gegen welchen Wert strebt \\(f(x)\\) für \\(x \\to \\pm\\infty\\)?', felder: [{ label: 'y_a =', soll: k }], tipps: ['Zähler und Nenner haben denselben Grad.', 'Teile die Zahlen vor \\(x^2\\).'], falsch: [{ werte: [0], hinweis: '\\(y = 0\\) gilt nur, wenn der Nennergrad größer ist.' }], loesung: `\\(y_a = ${k}\\)` }),
  ] });
}

// ---------- Schräge Asymptote, leicht: Term ist schon zerlegt ----------
function schraegLeicht() {
  const m = wahl([1, 2, 3, -1, -2, 0.5]), n = nichtNull(-4, 4), a = nichtNull(-4, 4), r = wahl([1, 2, 3, 4, -1, -2]);
  const mT = m === 1 ? 'x' : m === -1 ? '-x' : m === 0.5 ? '\\tfrac{1}{2}x' : `${m}x`;
  return folge({ text: 'Lies am Term ab, was der Graph für große \\(|x|\\) und an der Lücke macht.', tex: `f(x) = ${mT}${vz(n)} ${r > 0 ? '+' : '-'} \\frac{${Math.abs(r)}}{x${vz(-a)}}`, schritte: [
    zahlSchritt({ id: 'l', titel: 'Senkrechte Asymptote', frage: 'Wo liegt die senkrechte Asymptote?', felder: [{ label: 'x =', soll: a }], tipps: ['Der Nenner darf nicht 0 sein.', `\\(x${vz(-a)} = 0\\)`], falsch: [{ werte: [-a], hinweis: 'Vorzeichen: Setze deine Zahl in den Nenner ein.' }], loesung: `\\(x = ${a}\\)` }),
    zahlSchritt({ id: 's', titel: 'Schräge Asymptote', frage: 'Der Graph nähert sich einer Geraden \\(y = mx + n\\). Gib \\(m\\) und \\(n\\) an.', felder: [{ label: 'm =', soll: m }, { label: 'n =', soll: n }], tipps: ['Was wird aus dem Bruch, wenn \\(x\\) riesig wird?', 'Der Bruch geht gegen 0. Lies ab, was übrig bleibt.'], falsch: [{ werte: [n, m], hinweis: '\\(m\\) ist die Zahl vor \\(x\\), \\(n\\) die Zahl ohne \\(x\\).' }], loesung: `Der Bruch geht gegen 0: \\(y = ${mT}${vz(n)}\\)` }),
  ] });
}

// Zähler k·x² + bx + c, Nenner x − a: hebbare Lücke oder Polstelle mit schräger Asymptote
function quadratisch(stufe, schraeg) {
  // schwer: Zähler k·x² + bx + c, Nenner x − a – entweder hebbare Lücke (Zähler hat den Faktor x − a) oder Polstelle mit schräger Asymptote
  const a = nichtNull(-5, 5), k = schraeg && stufe === 'mittel' ? 1 : wahl(schraeg ? [2, -1, 3, -2] : [1, 1, 2, -1]);
  const hebbar = !schraeg;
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

const BAU = {
  asymptoten: { leicht: asymptotenLeicht, mittel: asymptotenMittel, schwer: asymptotenSchwer },
  luecke: { leicht: lueckeLeicht, mittel: () => quadratisch('mittel', false), schwer: lueckeSchwer },
  schraeg: { leicht: schraegLeicht, mittel: () => quadratisch('mittel', true), schwer: () => quadratisch('schwer', true) },
};
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art][stufe]();
}

// Textaufgaben: quadratische Funktionen (Wurf, Rechteck, Brücke, Gewinn)

import { zahlSchritt as Z, termSchritt as T, stellen, wahl, zufall, zt, kontextGrafik, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

function wurf() {
  const v = wahl([10, 15, 20]), h0 = wahl([1.5, 2, 1.8]);
  const h = (t) => -5 * t * t + v * t + h0, ts = v / 10, tl = (v + Math.sqrt(v * v + 20 * h0)) / 10;
  return { text: `Ein Ball wird senkrecht nach oben geworfen. Seine Höhe in m nach \\(t\\) Sekunden ist \\(h(t) = -5t^2 + ${v}t + ${zt(h0)}\\).`,
    teile: [
      Z({ titel: 'Abwurfhöhe', frage: 'In welcher Höhe wird der Ball abgeworfen?', felder: [{ label: 'h(0) =', soll: h0, nach: '\\text{ m}' }], tipps: ['\\(t = 0\\) einsetzen.'], loesung: `\\(h(0) = ${zt(h0)}\\text{ m}\\)` }),
      Z({ titel: 'Höchster Punkt', frage: 'Wann und in welcher Höhe erreicht der Ball den höchsten Punkt?', felder: [{ label: 't =', soll: ts, nach: '\\text{ s}' }, { label: 'h =', soll: h(ts), nach: '\\text{ m}' }],
        tipps: ['Scheitelpunkt: \\(t_S = -\\frac{b}{2a}\\)'], loesung: `\\(t_S = \\dfrac{${v}}{10} = ${zt(ts)}\\text{ s},\\ h(t_S) = ${zt(h(ts))}\\text{ m}\\)` }),
      Z({ titel: 'Landung', frage: 'Wann trifft der Ball auf den Boden? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: tl, nach: '\\text{ s}' }], tipps: ['\\(h(t) = 0\\) mit der Lösungsformel; nur die positive Lösung zählt.'], loesung: `\\(t \\approx ${zt(tl)}\\text{ s}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [h], x: [0, tl], y: [0, h(ts)] }) };
}

function rechteck() {
  const U = wahl([20, 24, 40, 60, 80]), mauer = Math.random() < 0.5;
  // mit Mauer: Zaun nur auf drei Seiten: 2x + y = U
  const A = mauer ? (x) => x * (U - 2 * x) : (x) => x * (U / 2 - x);
  const xs = mauer ? U / 4 : U / 4, y = mauer ? U / 2 : U / 4;
  return { text: mauer ? `Mit ${U} m Zaun soll an einer Hauswand eine rechteckige Fläche eingezäunt werden (die Wand ersetzt eine Seite). \\(x\\) ist die Länge der beiden Seiten senkrecht zur Wand.`
    : `Ein rechteckiges Beet soll mit ${U} m Kantensteinen umrandet werden. \\(x\\) ist eine Seitenlänge.`,
    teile: [
      T({ titel: 'Flächenfunktion', frage: 'Gib den Flächeninhalt \\(A(x)\\) an.', label: 'A(x) =', f: A, xs: stellen(0.5, U / 2 - 0.5), plain: mauer ? `x*(${U}-2*x)` : `x*(${U / 2}-x)`,
        tipps: [mauer ? `Die dritte Seite ist \\(${U} - 2x\\).` : `Die zweite Seite ist \\(\\frac{${U}}{2} - x\\).`], loesung: `\\(A(x) = x\\left(${mauer ? `${U} - 2x` : `${U / 2} - x`}\\right)\\)` }),
      Z({ titel: 'Größte Fläche', frage: 'Für welches \\(x\\) wird die Fläche maximal, und wie groß ist sie dann?', felder: [{ label: 'x =', soll: xs, nach: '\\text{ m}' }, { label: 'A =', soll: A(xs), nach: '\\text{ m}^2' }],
        tipps: ['Scheitelpunkt der nach unten geöffneten Parabel; Nullstellen liegen symmetrisch dazu.'], loesung: `\\(x = ${zt(xs)}\\text{ m},\\ A_{\\max} = ${zt(A(xs))}\\text{ m}^2\\) (andere Seite ${zt(y)} m)` }),
    ], grafik: kontextGrafik({ funktionen: [A], x: [0, mauer ? U / 2 : U / 2], y: [0, A(xs)] }) };
}

function bruecke() {
  const w = wahl([40, 60, 80, 100]), H = wahl([10, 12, 15, 20]), x1 = w / 4;
  const a = -H / (w / 2) ** 2, f = (x) => a * x * x + H;
  return { text: `Ein parabelförmiger Brückenbogen ist am Boden ${w} m breit und in der Mitte ${H} m hoch. Lege den Ursprung in die Mitte am Boden.`,
    teile: [
      Z({ titel: 'Streckfaktor', frage: 'Bestimme \\(a\\) in \\(f(x) = a x^2 + ' + H + '\\).', felder: [{ label: 'a =', soll: a }], tol: 0.0006, tipps: [`Der Bogen geht durch \\((${w / 2} \\mid 0)\\).`], loesung: `\\(0 = a \\cdot ${w / 2}^2 + ${H} \\Rightarrow a = -\\dfrac{${H}}{${(w / 2) ** 2}} = ${zt(a, 4)}\\)` }),
      Z({ titel: 'Höhe', frage: `Wie hoch ist der Bogen ${x1} m von der Mitte entfernt?`, felder: [{ label: `f(${x1}) =`, soll: f(x1), nach: '\\text{ m}' }], tipps: ['Einsetzen.'], loesung: `\\(f(${x1}) = ${zt(f(x1))}\\text{ m}\\)` }),
      Z({ titel: 'Durchfahrtsbreite', frage: `Wie breit ist die Durchfahrt in ${zt(H / 2).replace('{,}', ',')} m Höhe? (zwei Nachkommastellen)`, felder: [{ label: 'b \\approx', soll: 2 * Math.sqrt((H / 2 - H) / a), nach: '\\text{ m}' }],
        tipps: [`\\(f(x) = ${zt(H / 2)}\\) lösen, die Breite ist \\(2x\\).`], loesung: `\\(x = \\pm ${zt(Math.sqrt((H / 2 - H) / a))} \\Rightarrow b \\approx ${zt(2 * Math.sqrt((H / 2 - H) / a))}\\text{ m}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [(x) => (Math.abs(x) <= w / 2 ? f(x) : NaN)], x: [-w / 2, w / 2], y: [0, H] }) };
}

function gewinn() {
  const p = wahl([40, 50, 60]), k = wahl([0.5, 1, 2]), fix = Math.round((p * p) / (4 * k) * wahl([0.3, 0.45, 0.6]) / 10) * 10;
  const G = (x) => -k * x * x + p * x - fix, xs = p / (2 * k);
  const d = p * p - 4 * k * fix, x1 = (p - Math.sqrt(d)) / (2 * k);
  return { text: `Ein Betrieb macht beim Verkauf von \\(x\\) Stück den Gewinn \\(G(x) = -${zt(k)}x^2 + ${p}x - ${fix}\\) (in €).`,
    teile: [
      Z({ titel: 'Gewinnschwelle', frage: 'Ab welcher Stückzahl macht der Betrieb Gewinn? (zwei Nachkommastellen)', felder: [{ label: 'x \\approx', soll: x1 }], tipps: ['Kleinere Nullstelle von \\(G\\).'], loesung: `\\(x \\approx ${zt(x1)}\\), also ab ${Math.ceil(x1)} Stück` }),
      Z({ titel: 'Maximaler Gewinn', frage: 'Bei welcher Stückzahl ist der Gewinn am größten, und wie groß ist er?', felder: [{ label: 'x =', soll: xs }, { label: 'G =', soll: G(xs), nach: '\\text{ €}' }], tipps: ['Scheitelpunkt: \\(x_S = -\\frac{b}{2a}\\)'], loesung: `\\(x_S = ${zt(xs)},\\ G_{\\max} = ${zt(G(xs))}\\text{ €}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [G], x: [0, p / k], y: [-fix, G(xs)] }) };
}

const VORLAGEN = { leicht: [wurf, rechteck], mittel: [wurf, rechteck, bruecke, gewinn], schwer: [bruecke, gewinn, wurf] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

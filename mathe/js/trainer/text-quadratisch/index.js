// Textaufgaben: quadratische Funktionen (Wurf, Rechteck, Brücke, Gewinn)

import { zahlSchritt as Z, termSchritt as T, stellen, wahl, zufall, zt, zk, kontextGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

function wurf() {
  const K = wahl([
    { was: 'Ein Ball wird senkrecht nach oben geworfen', satz: 'Seine Höhe in m nach \\(t\\) Sekunden ist', start: 'Der Ball wird abgeworfen', hoch: 'Der Ball erreicht den höchsten Punkt', ziel: 'Der Ball trifft auf den Boden', vs: [8, 10, 12, 14, 15, 16, 18, 20], hs: [1.5, 1.8, 2, 2.2], ueber: 'dem Boden' },
    { was: 'Ein Stein wird von einer Brücke senkrecht nach oben geworfen', satz: 'Seine Höhe in m über dem Wasser nach \\(t\\) Sekunden ist', start: 'Der Stein wird abgeworfen', hoch: 'Der Stein erreicht den höchsten Punkt', ziel: 'Der Stein trifft auf das Wasser', vs: [5, 10, 15], hs: [10, 15, 20, 25], ueber: 'dem Wasser' },
    { was: 'Ein Pfeil wird senkrecht nach oben geschossen', satz: 'Seine Höhe in m nach \\(t\\) Sekunden ist', start: 'Der Pfeil wird abgeschossen', hoch: 'Der Pfeil erreicht den höchsten Punkt', ziel: 'Der Pfeil trifft auf den Boden', vs: [20, 25, 30], hs: [1.5, 1.6, 1.8], ueber: 'dem Boden' },
    { was: 'Ein Springbrunnen schleudert einen Wasserstrahl senkrecht nach oben', satz: 'Für die Höhe eines Wassertropfens über dem Beckenrand (in m) nach \\(t\\) Sekunden gilt', start: 'Der Tropfen verlässt die Düse', hoch: 'Der Tropfen erreicht den höchsten Punkt', ziel: 'Der Tropfen fällt auf Höhe des Beckenrands zurück', vs: [6, 8, 10], hs: [0.5, 0.8, 1], ueber: 'dem Beckenrand' },
  ]);
  const v = wahl(K.vs), h0 = wahl(K.hs);
  const h = (t) => -5 * t * t + v * t + h0, ts = v / 10, tl = (v + Math.sqrt(v * v + 20 * h0)) / 10;
  return { text: `${K.was}. ${K.satz} \\(h(t) = -5t^2 + ${v}t + ${zt(h0)}\\).`,
    teile: [
      Z({ titel: 'Starthöhe', frage: `${K.start}. In welcher Höhe über ${K.ueber} geschieht das?`, felder: [{ label: 'h(0) =', soll: h0, nach: '\\text{ m}' }], tipps: ['\\(t = 0\\) einsetzen.'], loesung: `\\(h(0) = ${zt(h0)}\\text{ m}\\)` }),
      Z({ titel: 'Höchster Punkt', frage: `${K.hoch}. Wann und in welcher Höhe?`, felder: [{ label: 't =', soll: ts, nach: '\\text{ s}' }, { label: 'h =', soll: h(ts), nach: '\\text{ m}' }],
        tipps: ['Scheitelpunkt: \\(t_S = -\\frac{b}{2a}\\)'], loesung: `\\(t_S = \\dfrac{${v}}{10} = ${zt(ts)}\\text{ s},\\ h(t_S) = ${zt(h(ts))}\\text{ m}\\)` }),
      Z({ titel: 'Aufprall', frage: `${K.ziel}. Nach wie vielen Sekunden? (zwei Nachkommastellen)`, felder: [{ label: 't \\approx', soll: tl, nach: '\\text{ s}' }], tipps: ['\\(h(t) = 0\\) mit der Lösungsformel; nur die positive Lösung zählt.'], loesung: `\\(t \\approx ${zt(tl)}\\text{ s}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [h], x: [0, tl], y: [0, h(ts)] }) };
}

function rechteck() {
  const U = wahl([20, 24, 28, 32, 40, 48, 60, 80]), mauer = wahl([true, false]);
  // mit Mauer: Zaun nur auf drei Seiten: 2x + y = U
  const A = mauer ? (x) => x * (U - 2 * x) : (x) => x * (U / 2 - x);
  const xs = U / 4, y = mauer ? U / 2 : U / 4;
  const mt = wahl([['Mit', 'Zaun soll an einer Hauswand eine rechteckige Fläche eingezäunt werden (die Wand ersetzt eine Seite)', 'Länge der beiden Seiten senkrecht zur Wand'], ['Für einen Hühnerauslauf stehen', 'Maschendraht zur Verfügung. Er wird an einer Garagenwand rechteckig aufgestellt (die Wand ersetzt eine Seite)', 'Länge der beiden Seiten senkrecht zur Wand'], ['Eine Kaninchenwiese wird mit', 'Weidezaun an einer Scheunenwand rechteckig abgesteckt (die Wand ersetzt eine Seite)', 'Länge der beiden Seiten senkrecht zur Wand']]);
  const ohne = wahl([['Ein rechteckiges Beet soll mit', 'Kantensteinen umrandet werden', 'eine Seitenlänge'], ['Ein rechteckiger Sandkasten soll mit', 'Holzbrettern eingefasst werden', 'eine Seitenlänge'], ['Eine rechteckige Terrasse soll mit', 'Randsteinen umfasst werden', 'eine Seitenlänge'], ['Ein rechteckiges Gehege wird mit', 'Zaun umschlossen', 'eine Seitenlänge']]);
  return { text: mauer ? `${mt[0]} ${U} m ${mt[1]}. \\(x\\) ist die ${mt[2]}.`
    : `${ohne[0]} ${U} m ${ohne[1]}. \\(x\\) ist ${ohne[2]}.`,
    teile: [
      T({ titel: 'Flächenfunktion', frage: 'Gib den Flächeninhalt \\(A(x)\\) an.', label: 'A(x) =', f: A, xs: stellen(0.5, U / 2 - 0.5), plain: mauer ? `x*(${U}-2*x)` : `x*(${U / 2}-x)`,
        tipps: [mauer ? `Die dritte Seite ist \\(${U} - 2x\\).` : `Die zweite Seite ist \\(\\frac{${U}}{2} - x\\).`], loesung: `\\(A(x) = x\\left(${mauer ? `${U} - 2x` : `${U / 2} - x`}\\right)\\)` }),
      Z({ titel: 'Größte Fläche', frage: 'Für welches \\(x\\) wird die Fläche maximal, und wie groß ist sie dann?', felder: [{ label: 'x =', soll: xs, nach: '\\text{ m}' }, { label: 'A =', soll: A(xs), nach: '\\text{ m}^2' }],
        tipps: ['Scheitelpunkt der nach unten geöffneten Parabel; Nullstellen liegen symmetrisch dazu.'], loesung: `\\(x = ${zt(xs)}\\text{ m},\\ A_{\\max} = ${zt(A(xs))}\\text{ m}^2\\) (andere Seite ${zt(y)} m)` }),
    ], grafik: kontextGrafik({ funktionen: [A], x: [0, U / 2], y: [0, A(xs)] }) };
}

function bruecke() {
  const K = wahl([
    { name: 'Ein parabelförmiger Brückenbogen', paare: [[40, 10], [40, 20], [60, 18], [60, 9], [80, 16], [80, 20], [100, 25], [100, 20]], wo: 'am Boden', hoch: 'in der Mitte', bogen: 'Der Bogen', obj: 'der Bogen' },
    { name: 'Ein parabelförmiger Tunnelquerschnitt', paare: [[8, 4], [8, 6], [8, 8], [10, 5], [12, 9], [16, 8]], wo: 'am Boden', hoch: 'in der Mitte', bogen: 'Der Tunnel', obj: 'der Tunnel' },
    { name: 'Ein parabelförmiges Hallendach', paare: [[20, 8], [20, 10], [24, 9], [30, 9], [40, 10], [40, 16], [50, 10]], wo: 'am Boden', hoch: 'in der Mitte', bogen: 'Das Dach', obj: 'das Dach' },
  ]);
  const [w, H] = wahl(K.paare), x1 = w / 4;
  const a = -H / (w / 2) ** 2, f = (x) => a * x * x + H;
  const hh = H / 2, bb = 2 * Math.sqrt((hh - H) / a);
  return { text: `${K.name} ist ${K.wo} ${w} m breit und ${K.hoch} ${H} m hoch. Lege den Ursprung in die Mitte am Boden.`,
    teile: [
      Z({ titel: 'Streckfaktor', frage: 'Bestimme \\(a\\) in \\(f(x) = a x^2 + ' + H + '\\).', felder: [{ label: 'a =', soll: a }], tol: 0.0006, tipps: [`${K.bogen} geht durch \\((${zt(w / 2)} \\mid 0)\\).`], loesung: `\\(0 = a \\cdot ${zt(w / 2)}^2 + ${H} \\Rightarrow a = -\\dfrac{${H}}{${zt((w / 2) ** 2)}} = ${zt(a, 4)}\\)` }),
      Z({ titel: 'Höhe', frage: `Wie hoch ist ${K.obj} ${zk(x1)} m von der Mitte entfernt?`, felder: [{ label: `f(${zt(x1)}) =`, soll: f(x1), nach: '\\text{ m}' }], tipps: ['Einsetzen.'], loesung: `\\(f(${zt(x1)}) = ${zt(f(x1))}\\text{ m}\\)` }),
      Z({ titel: 'Breite in halber Höhe', frage: `Wie breit ist ${K.obj} in ${zk(hh)} m Höhe? (zwei Nachkommastellen)`, felder: [{ label: 'b \\approx', soll: bb, nach: '\\text{ m}' }],
        tipps: [`\\(f(x) = ${zt(hh)}\\) lösen, die Breite ist \\(2x\\).`], loesung: `\\(x = \\pm ${zt(bb / 2)} \\Rightarrow b \\approx ${zt(bb)}\\text{ m}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [(x) => (Math.abs(x) <= w / 2 ? f(x) : NaN)], x: [-w / 2, w / 2], y: [0, H] }) };
}

function gewinn() {
  const E = wahl([['Ein Betrieb', 'Stück'], ['Eine Bäckerei', 'Brote'], ['Ein Verein', 'Eintrittskarten'], ['Eine Töpferei', 'Tassen'], ['Eine Schreinerei', 'Regale']]);
  const p = wahl([30, 40, 50, 60, 80]), k = wahl([0.5, 1, 2]), fix = Math.max(10, Math.round((p * p) / (4 * k) * wahl([0.3, 0.45, 0.6]) / 10) * 10);
  const G = (x) => -k * x * x + p * x - fix, xs = p / (2 * k);
  const d = p * p - 4 * k * fix, x1 = (p - Math.sqrt(d)) / (2 * k);
  return { text: `${E[0]} macht beim Verkauf von \\(x\\) ${E[1]} den Gewinn \\(G(x) = -${zt(k)}x^2 + ${p}x - ${fix}\\) (in €).`,
    teile: [
      Z({ titel: 'Gewinnschwelle', frage: 'Ab welcher Menge wird Gewinn gemacht? (zwei Nachkommastellen)', felder: [{ label: 'x \\approx', soll: x1 }], tipps: ['Kleinere Nullstelle von \\(G\\).'], loesung: `\\(x \\approx ${zt(x1)}\\), also ab ${Math.ceil(x1)} ${E[1]}` }),
      Z({ titel: 'Maximaler Gewinn', frage: 'Bei welcher Menge ist der Gewinn am größten, und wie groß ist er?', felder: [{ label: 'x =', soll: xs }, { label: 'G =', soll: G(xs), nach: '\\text{ €}' }], tipps: ['Scheitelpunkt: \\(x_S = -\\frac{b}{2a}\\)'], loesung: `\\(x_S = ${zt(xs)},\\ G_{\\max} = ${zt(G(xs))}\\text{ €}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [G], x: [0, p / k], y: [-fix, G(xs)] }) };
}

const VORLAGEN = { leicht: [wurf, rechteck], mittel: [wurf, rechteck, bruecke, gewinn], schwer: [bruecke, gewinn, wurf] };
const KARTE = artenAusKarte([{ id: 'wurf', titel: 'Wurfparabel', g: wurf }, { id: 'flaeche', titel: 'Flächen optimieren', g: rechteck }, { id: 'bruecke', titel: 'Brückenbogen', g: bruecke }, { id: 'gewinn', titel: 'Gewinn', g: gewinn }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

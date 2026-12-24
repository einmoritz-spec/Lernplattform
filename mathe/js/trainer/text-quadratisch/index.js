// Textaufgaben: quadratische Funktionen (Wurf, Rechteck, Brücke, Gewinn)

import { zahlSchritt as Z, auswahlSchritt as A, termSchritt as T, stellen, wahl, zufall, zt, zk, kontextGrafik, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const WUERFE = [
  { was: 'Ein Ball wird senkrecht nach oben geworfen', satz: 'Seine Höhe in m nach \\(t\\) Sekunden ist', start: 'Der Ball wird abgeworfen', hoch: 'Der Ball erreicht den höchsten Punkt', ziel: 'Der Ball trifft auf den Boden', vs: [10, 15, 20], hs: [1.5, 1.8, 2, 2.2], ueber: 'dem Boden' },
  { was: 'Ein Stein wird von einer Brücke senkrecht nach oben geworfen', satz: 'Seine Höhe in m über dem Wasser nach \\(t\\) Sekunden ist', start: 'Der Stein wird abgeworfen', hoch: 'Der Stein erreicht den höchsten Punkt', ziel: 'Der Stein trifft auf das Wasser', vs: [5, 10, 15], hs: [10, 15, 20, 25], ueber: 'dem Wasser' },
  { was: 'Ein Pfeil wird senkrecht nach oben geschossen', satz: 'Seine Höhe in m nach \\(t\\) Sekunden ist', start: 'Der Pfeil wird abgeschossen', hoch: 'Der Pfeil erreicht den höchsten Punkt', ziel: 'Der Pfeil trifft auf den Boden', vs: [20, 30, 40], hs: [1.5, 1.6, 1.8], ueber: 'dem Boden' },
  { was: 'Ein Springbrunnen schleudert Wasser senkrecht nach oben', satz: 'Für die Höhe eines Tropfens über dem Beckenrand (in m) nach \\(t\\) Sekunden gilt', start: 'Der Tropfen verlässt die Düse', hoch: 'Der Tropfen erreicht den höchsten Punkt', ziel: 'Der Tropfen fällt auf Höhe des Beckenrands zurück', vs: [10, 15], hs: [0.5, 0.8, 1], ueber: 'dem Beckenrand' },
];
function wurf(stufe) {
  const K = wahl(WUERFE), v = wahl(K.vs), h0 = wahl(K.hs);
  const h = (t) => -5 * t * t + v * t + h0, ts = v / 10, tl = (v + Math.sqrt(v * v + 20 * h0)) / 10;
  const text = `${K.was}. ${K.satz} \\(h(t) = -5t^2 + ${v}t + ${zt(h0)}\\).`;
  const grafik = kontextGrafik({ funktionen: [h], x: [0, tl], y: [0, h(ts)] });
  const start = Z({ titel: 'Starthöhe', frage: `${K.start}. In welcher Höhe über ${K.ueber} geschieht das?`, felder: [{ label: 'h(0) =', soll: h0, nach: '\\text{ m}' }], tipps: ['Zu Beginn ist \\(t = 0\\).'], loesung: `\\(h(0) = ${zt(h0)}\\text{ m}\\)` });
  const hoch = Z({ titel: 'Höchster Punkt', frage: `${K.hoch}. Wann und in welcher Höhe?`, felder: [{ label: 't =', soll: ts, nach: '\\text{ s}' }, { label: 'h =', soll: h(ts), nach: '\\text{ m}' }], tipps: ['Gesucht ist der Scheitelpunkt.', '\\(t_S = -\\frac{b}{2a}\\), dann einsetzen.'], loesung: `\\(t_S = \\dfrac{${v}}{10} = ${zt(ts)}\\text{ s},\\ h(t_S) = ${zt(h(ts))}\\text{ m}\\)` });
  const auf = Z({ titel: 'Aufprall', frage: `${K.ziel}. Nach wie vielen Sekunden? (zwei Nachkommastellen, falls nötig)`, felder: [{ label: Number.isInteger(tl) ? 't =' : 't \\approx', soll: tl, nach: '\\text{ s}' }], tipps: ['Setze \\(h(t) = 0\\).', 'Nur die positive Lösung passt zur Situation.'], loesung: `\\(-5t^2 + ${v}t + ${zt(h0)} = 0 \\Rightarrow t ${Number.isInteger(tl) ? '=' : '\\approx'} ${zt(tl)}\\text{ s}\\)` });
  if (stufe === 'leicht') {
    const t1 = wahl([0.5, 1].filter((t) => t < tl));
    return { text, teile: [start, Z({ titel: 'Höhe zu einer Zeit', frage: `Wie hoch über ${K.ueber} ist es nach ${zk(t1)} ${t1 === 1 ? 'Sekunde' : 'Sekunden'}?`, felder: [{ label: `h(${zt(t1)}) =`, soll: h(t1), nach: '\\text{ m}' }], tipps: ['Setze die Zeit für \\(t\\) ein. Quadriere zuerst.'], loesung: `\\(h(${zt(t1)}) = -5 \\cdot ${zt(t1)}^2 + ${v} \\cdot ${zt(t1)} + ${zt(h0)} = ${zt(h(t1))}\\text{ m}\\)` }), hoch], grafik };
  }
  if (stufe === 'mittel') return { text, teile: [start, hoch, auf], grafik };
  // schwer: Zeitraum oberhalb einer Höhe (glatte Zeitpunkte)
  const d = wahl([0.2, 0.4, 0.5].filter((x) => x < ts)), t1 = +(ts - d).toFixed(2), t2 = +(ts + d).toFixed(2), H = +h(t1).toFixed(2);
  return { text, teile: [hoch,
    Z({ titel: 'Bestimmte Höhe', frage: `Zu welchen zwei Zeitpunkten ist die Höhe \\(${zt(H)}\\) m? (\\(t_1 < t_2\\))`, felder: [{ label: 't_1 =', soll: t1, nach: '\\text{ s}' }, { label: 't_2 =', soll: t2, nach: '\\text{ s}' }], tipps: [`Setze \\(h(t) = ${zt(H)}\\) und bringe alles auf eine Seite.`, 'Teile durch \\(-5\\) und wende die pq-Formel an.'], loesung: `\\(-5t^2 + ${v}t + ${zt(h0)} = ${zt(H)} \\Rightarrow t_1 = ${zt(t1)},\\ t_2 = ${zt(t2)}\\)` }),
    Z({ titel: 'Dauer', frage: `Wie lange ist die Höhe mindestens \\(${zt(H)}\\) m?`, felder: [{ label: '\\Delta t =', soll: t2 - t1, nach: '\\text{ s}' }], tipps: ['Zwischen den beiden Zeitpunkten liegt die Kurve oberhalb.'], loesung: `\\(${zt(t2)} - ${zt(t1)} = ${zt(t2 - t1)}\\text{ s}\\)` }),
    auf], grafik };
}

const MIT_WAND = [['Mit', 'Zaun soll an einer Hauswand eine rechteckige Fläche eingezäunt werden (die Wand ersetzt eine Seite).'], ['Für einen Hühnerauslauf stehen', 'Maschendraht zur Verfügung. Er wird an einer Garagenwand rechteckig aufgestellt (die Wand ersetzt eine Seite).'], ['Eine Kaninchenwiese wird mit', 'Weidezaun an einer Scheunenwand rechteckig abgesteckt (die Wand ersetzt eine Seite).']];
const OHNE_WAND = [['Ein rechteckiges Beet soll mit', 'Kantensteinen umrandet werden.'], ['Ein rechteckiger Sandkasten soll mit', 'Holzbrettern eingefasst werden.'], ['Ein rechteckiges Gehege wird mit', 'Zaun umschlossen.']];
function rechteck(stufe) {
  const U = wahl([20, 24, 28, 32, 40, 48, 60, 80]), mauer = stufe === 'leicht' ? false : wahl([true, false]);
  const A = mauer ? (x) => x * (U - 2 * x) : (x) => x * (U / 2 - x);
  const xs = U / 4, andere = mauer ? U / 2 : U / 4;
  const kopf = wahl(mauer ? MIT_WAND : OHNE_WAND);
  const text = `${kopf[0]} ${U} m ${kopf[1]} \\(x\\) ist ${mauer ? 'die Länge der beiden Seiten senkrecht zur Wand' : 'eine Seitenlänge'}.`;
  const grafik = kontextGrafik({ funktionen: [A], x: [0, U / 2], y: [0, A(xs)] });
  const fn = T({ titel: 'Flächenfunktion', frage: 'Gib den Flächeninhalt \\(A(x)\\) an.', label: 'A(x) =', f: A, xs: stellen(0.5, U / 2 - 0.5), plain: mauer ? `x*(${U}-2*x)` : `x*(${U / 2}-x)`,
    tipps: [mauer ? 'Wie lang ist die dritte Zaunseite, wenn zwei Seiten \\(x\\) lang sind?' : 'Zwei Seiten sind \\(x\\) lang. Wie lang ist jede der anderen?', 'Fläche = Länge mal Breite.'], loesung: `\\(A(x) = x\\left(${mauer ? `${U} - 2x` : `${U / 2} - x`}\\right)\\)` });
  const max = Z({ titel: 'Größte Fläche', frage: 'Für welches \\(x\\) wird die Fläche maximal, und wie groß ist sie dann?', felder: [{ label: 'x =', soll: xs, nach: '\\text{ m}' }, { label: 'A =', soll: A(xs), nach: '\\text{ m}^2' }],
    tipps: ['Die Parabel ist nach unten geöffnet, gesucht ist der Scheitelpunkt.', 'Er liegt in der Mitte zwischen den beiden Nullstellen.'], loesung: `\\(x = ${zt(xs)}\\text{ m},\\ A_{\\max} = ${zt(A(xs))}\\text{ m}^2\\) (andere Seite ${zt(andere)} m)` });
  if (stufe === 'leicht') {
    const x1 = zufall(2, U / 4 - 1);
    return { text, teile: [fn, Z({ titel: 'Ein Beispiel', frage: `Wie groß ist die Fläche für \\(x = ${x1}\\) m?`, felder: [{ label: `A(${x1}) =`, soll: A(x1), nach: '\\text{ m}^2' }], tipps: ['Setze in \\(A(x)\\) ein.'], loesung: `\\(A(${x1}) = ${x1} \\cdot ${U / 2 - x1} = ${A(x1)}\\text{ m}^2\\)` }), max], grafik };
  }
  if (stufe === 'mittel') return { text, teile: [fn, max], grafik };
  const d = zufall(1, Math.max(1, Math.floor(U / 4) - 1)), x1 = xs - d, x2 = xs + d, F = A(x1);
  return { text, teile: [fn, max,
    Z({ titel: 'Vorgegebene Fläche', frage: `Für welche \\(x\\) ist die Fläche genau \\(${F}\\) m² groß? (\\(x_1 < x_2\\))`, felder: [{ label: 'x_1 =', soll: x1, nach: '\\text{ m}' }, { label: 'x_2 =', soll: x2, nach: '\\text{ m}' }], tipps: [`Setze \\(A(x) = ${F}\\).`, 'Bringe auf Normalform und wende die pq-Formel an.'], loesung: `\\(x_1 = ${zt(x1)},\\ x_2 = ${zt(x2)}\\)` })], grafik };
}

const BOEGEN = [
  { name: 'Ein parabelförmiger Brückenbogen', paare: [[40, 10], [40, 20], [60, 18], [60, 9], [80, 16], [80, 20], [100, 25], [100, 20]], bogen: 'Der Bogen', obj: 'der Bogen', fahr: 'Ein Schiff', teil: 'über dem Wasser', boden: 'auf Höhe des Wassers' },
  { name: 'Ein parabelförmiger Tunnelquerschnitt', paare: [[8, 6], [8, 8], [10, 5], [12, 9], [16, 8]], bogen: 'Der Tunnel', obj: 'der Tunnel', fahr: 'Ein Lastwagen', teil: 'über der Fahrbahn', boden: 'am Boden' },
  { name: 'Ein parabelförmiges Hallentor', paare: [[8, 6], [8, 8], [10, 5], [12, 9]], bogen: 'Das Tor', obj: 'das Tor', fahr: 'Ein Transporter', teil: 'über dem Boden', boden: 'am Boden' },
];
const ggT = (a, b) => (b ? ggT(b, a % b) : a);
function bruecke(stufe) {
  const K = wahl(BOEGEN), [w, H] = wahl(K.paare), x1 = w / 4;
  const a = -H / (w / 2) ** 2, f = (x) => a * x * x + H, hh = H / 2, bb = 2 * Math.sqrt((hh - H) / a);
  const text = `${K.name} ist ${K.boden} ${w} m breit und in der Mitte ${H} m hoch. Der Ursprung liegt in der Mitte ${K.boden}.`;
  const grafik = kontextGrafik({ funktionen: [(x) => (Math.abs(x) <= w / 2 ? f(x) : NaN)], x: [-w / 2, w / 2], y: [0, H] });
  const streck = Z({ titel: 'Streckfaktor', frage: `Bestimme \\(a\\) in \\(f(x) = a x^2 + ${H}\\).`, felder: [{ label: 'a =', soll: a }], tol: 1e-7, tipps: [`Die Parabel geht durch den Punkt \\((${zt(w / 2)} \\mid 0)\\).`, 'Setze ein und löse nach \\(a\\) auf. Ein Bruch ist erlaubt.'], loesung: `\\(0 = a \\cdot ${zt(w / 2)}^2 + ${H} \\Rightarrow a = -\\dfrac{${H}}{${zt((w / 2) ** 2)}}\\)` });
  const hoehe = Z({ titel: 'Höhe', frage: `Wie hoch ist ${K.obj} ${zk(x1)} m von der Mitte entfernt?`, felder: [{ label: `f(${zt(x1)}) =`, soll: f(x1), nach: '\\text{ m}' }], tipps: ['Setze den Abstand von der Mitte für \\(x\\) ein.'], loesung: `\\(f(${zt(x1)}) = ${zt(f(x1))}\\text{ m}\\)` });
  const breite = Z({ titel: 'Breite in halber Höhe', frage: `Wie breit ist ${K.obj} in ${zk(hh)} m Höhe? (zwei Nachkommastellen)`, felder: [{ label: 'b \\approx', soll: bb, nach: '\\text{ m}' }], tipps: [`Löse \\(f(x) = ${zt(hh)}\\).`, 'Die Breite reicht von \\(-x\\) bis \\(x\\).'], loesung: `\\(x = \\pm ${zt(bb / 2)} \\Rightarrow b \\approx ${zt(bb)}\\text{ m}\\)` });
  if (stufe === 'leicht') {
    const term = `${zt(a, 6)}x^2 + ${H}`;
    return { text: `${K.name} wird durch \\(f(x) = -\\frac{${H / ggT(H, (w / 2) ** 2)}}{${(w / 2) ** 2 / ggT(H, (w / 2) ** 2)}}x^2 + ${H}\\) beschrieben (\\(x\\) und \\(f(x)\\) in m, Ursprung in der Mitte ${K.boden}).`, teile: [
      Z({ titel: 'Höhe in der Mitte', frage: `Wie hoch ist ${K.obj} in der Mitte?`, felder: [{ label: 'f(0) =', soll: H, nach: '\\text{ m}' }], tipps: ['In der Mitte ist \\(x = 0\\).'], loesung: `\\(f(0) = ${H}\\text{ m}\\)` }),
      hoehe,
      Z({ titel: 'Gesamtbreite', frage: `Wie breit ist ${K.obj} ${K.boden}?`, felder: [{ label: 'b =', soll: w, nach: '\\text{ m}' }], tipps: ['Dort ist \\(f(x) = 0\\).', 'Die Breite ist der Abstand der beiden Nullstellen.'], loesung: `\\(x = \\pm ${zt(w / 2)}\\), also \\(b = ${w}\\text{ m}\\)` })], grafik };
  }
  if (stufe === 'mittel') return { text, teile: [streck, hoehe, breite], grafik };
  // schwer: passt ein Fahrzeug hindurch (Mittellinie)?
  const bf = Math.min(w / 2, K.bogen === 'Der Bogen' ? wahl([8, 10, 12]) : wahl([2, 2.5, 3])), rand = f(bf / 2), passt = Math.random() < 0.5;
  const hf = +(passt ? Math.floor((rand - 0.2) * 10) / 10 : Math.ceil((rand + 0.2) * 10) / 10).toFixed(1);
  return { text: `${text} ${K.fahr} mit ${zk(bf)} m Breite und ${zk(hf)} m Höhe ${K.teil} fährt genau in der Mitte hindurch.`, teile: [streck,
    Z({ titel: 'Höhe am Rand des Fahrzeugs', frage: 'Wie hoch ist der Bogen genau über den Außenkanten? (zwei Nachkommastellen, falls nötig)', felder: [{ label: 'h =', soll: rand, nach: '\\text{ m}' }], tipps: ['Die Außenkanten liegen eine halbe Fahrzeugbreite von der Mitte entfernt.'], loesung: `\\(f(${zt(bf / 2)}) ${Number.isInteger(+(rand * 100).toFixed(6)) ? '=' : '\\approx'} ${zt(rand)}\\text{ m}\\)` }),
    A({ titel: 'Passt es?', frage: 'Passt das Fahrzeug hindurch?', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: passt ? 'ja' : 'nein', tipps: ['Vergleiche die Fahrzeughöhe mit der Bogenhöhe an den Außenkanten.'], loesung: passt ? `\\(${zt(hf)} < ${zt(rand)}\\): Ja.` : `\\(${zt(hf)} > ${zt(rand)}\\): Nein.` })], grafik };
}

const BETRIEBE = [['Ein Betrieb', 'Stück'], ['Eine Bäckerei', 'Broten'], ['Ein Verein', 'Eintrittskarten'], ['Eine Töpferei', 'Tassen'], ['Eine Schreinerei', 'Regalen']];
function gewinn(stufe) {
  const E = wahl(BETRIEBE), k = wahl([0.5, 1, 2]);
  // Gewinnschwellen bei glatten (schwer, leicht) oder krummen Werten (mittel)
  let p, fix, x1, x2;
  if (stufe === 'mittel') {
    p = wahl([30, 40, 50, 60, 80]); fix = Math.max(10, Math.round((p * p) / (4 * k) * wahl([0.3, 0.45, 0.6]) / 10) * 10);
  } else {
    x1 = 2 * zufall(2, 8); x2 = x1 + 2 * zufall(5, 20); p = k * (x1 + x2); fix = k * x1 * x2;
  }
  const G = (x) => -k * x * x + p * x - fix, xs = p / (2 * k), d = p * p - 4 * k * fix;
  if (x1 === undefined) { x1 = (p - Math.sqrt(d)) / (2 * k); x2 = (p + Math.sqrt(d)) / (2 * k); }
  const gt = `G(x) = ${k === 1 ? '-' : `-${zt(k)}`}x^2 + ${zt(p)}x - ${zt(fix)}`;
  const text = `${E[0]} macht beim Verkauf von \\(x\\) ${E[1]} den Gewinn \\(${gt}\\) (in €).`;
  const grafik = kontextGrafik({ funktionen: [G], x: [0, p / k], y: [-fix, G(xs)] });
  const max = Z({ titel: 'Maximaler Gewinn', frage: 'Bei welcher Menge ist der Gewinn am größten, und wie groß ist er?', felder: [{ label: 'x =', soll: xs }, { label: 'G =', soll: G(xs), nach: '\\text{ €}' }], tipps: ['Gesucht ist der Scheitelpunkt.', '\\(x_S = -\\frac{b}{2a}\\), dann einsetzen.'], loesung: `\\(x_S = ${zt(xs)},\\ G_{\\max} = ${zt(G(xs))}\\text{ €}\\)` });
  if (stufe === 'leicht') {
    const xa = x1 + 2;
    return { text, teile: [
      Z({ titel: 'Gewinn berechnen', frage: `Wie groß ist der Gewinn bei ${zt(xa)} ${E[1]}?`, felder: [{ label: `G(${zt(xa)}) =`, soll: G(xa), nach: '\\text{ €}' }], tipps: ['Setze die Menge für \\(x\\) ein.'], loesung: `\\(G(${zt(xa)}) = ${zt(G(xa))}\\text{ €}\\)` }),
      Z({ titel: 'Ohne Verkauf', frage: `Welchen Gewinn hat man bei \\(x = 0\\) ${E[1]}? (Ein Verlust ist negativ.)`, felder: [{ label: 'G(0) =', soll: -fix, nach: '\\text{ €}' }], tipps: ['Dann fallen nur die festen Kosten an.'], loesung: `\\(G(0) = -${zt(fix)}\\text{ €}\\)` }),
      max], grafik };
  }
  if (stufe === 'mittel') {
    return { text, teile: [
      Z({ titel: 'Gewinnschwelle', frage: `Ab wie vielen ${E[1]} wird Gewinn gemacht? (ganze Zahl)`, felder: [{ label: 'x =', soll: Math.floor(x1 + 1e-9) + 1 }], tol: 0, tipps: ['Die Gewinnschwelle ist die kleinere Nullstelle von \\(G\\).', 'Gewinn wird erst oberhalb dieser Stelle gemacht. Runde auf die nächste ganze Zahl auf.'], loesung: `\\(G(x) = 0\\) bei \\(x \\approx ${zt(x1)}\\), also ab ${Math.floor(x1 + 1e-9) + 1} ${E[1]}` }), max], grafik };
  }
  return { text, teile: [
    Z({ titel: 'Gewinnzone', frage: 'Zwischen welchen Mengen \\(x_1 < x_2\\) wird Gewinn gemacht?', felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: ['Bestimme die Nullstellen von \\(G\\).', 'Teile zuerst durch den Faktor vor \\(x^2\\).'], loesung: `\\(${gt.replace('G(x) = ', '')} = 0 \\Rightarrow x_1 = ${x1},\\ x_2 = ${x2}\\)` }),
    max,
    Z({ titel: 'Höhere Fixkosten', frage: 'Um wie viel Euro dürften die festen Kosten höchstens steigen, damit gerade noch kein Verlust entsteht?', felder: [{ label: '\\Delta =', soll: G(xs), nach: '\\text{ €}' }], tipps: ['Die Parabel darf nach unten rutschen, bis der Scheitel die \\(x\\)-Achse berührt.'], loesung: `Um den maximalen Gewinn: \\(${zt(G(xs))}\\) €` })], grafik };
}

const VORLAGEN = { leicht: [() => wurf('leicht'), () => rechteck('leicht'), () => bruecke('leicht'), () => gewinn('leicht')], mittel: [() => wurf('mittel'), () => rechteck('mittel'), () => bruecke('mittel'), () => gewinn('mittel')], schwer: [() => bruecke('schwer'), () => gewinn('schwer'), () => wurf('schwer'), () => rechteck('schwer')] };
const KARTE = artenAusKarte([{ id: 'wurf', titel: 'Wurfparabel', g: wurf }, { id: 'flaeche', titel: 'Flächen optimieren', g: rechteck }, { id: 'bruecke', titel: 'Brückenbogen', g: bruecke }, { id: 'gewinn', titel: 'Gewinn', g: gewinn }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

// Textaufgaben: Gleichungen und Ungleichungen aufstellen und lösen (Kl. 7/8)

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { mischen } from '../gemeinsam.js';
import { zahl as z, text as t, euro } from '../terme/helfer.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ein = (titel, frage, label, soll, tipps, loesung, nach = '') => Z({ titel, frage, felder: [{ label, soll, nach }], tipps, loesung });
// Ansatz wählen: richtig + typische falsche Gleichungen mit Hinweis
const ansatz = (frage, richtig, falsch, tipps) => A({ id: 'ans', titel: 'Ansatz', frage, optionen: mischen([{ id: 'r', text: `\\(${richtig}\\)` }, ...falsch.map((f, i) => ({ id: `f${i}`, text: `\\(${f[0]}\\)` }))]), soll: 'r', tipps, loesung: `\\(${richtig}\\)`, hinweise: Object.fromEntries(falsch.map((f, i) => [`f${i}`, f[1]])) });
const namen = () => mischen(['Aylin', 'Ben', 'Clara', 'Deniz', 'Emil', 'Farah', 'Jonas', 'Lina', 'Mateo', 'Nora', 'Kiano', 'Sofia']);
const kx = (k) => `${k === 1 ? '' : k === -1 ? '-' : k}x`;
const EUR = '\\text{ €}', CM = '\\text{ cm}', J = '\\text{ Jahre}';
const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);

// ---------- Zahlenrätsel ----------
function raetsel(s) {
  if (s === 'leicht') {
    const x = zufall(3, 20), k = zufall(2, 6), d = zufall(3, 30), r = k * x + d;
    return { text: `Wenn du eine Zahl mit ${k} multiplizierst und dann ${d} addierst, erhältst du ${r}.`, teile: [
      ansatz('Welche Gleichung passt? (\\(x\\) ist die gesuchte Zahl.)', `${k}x + ${d} = ${r}`, [[`${k}(x + ${d}) = ${r}`, 'Erst wird multipliziert, dann addiert.'], [`x + ${k} + ${d} = ${r}`, '„Mit … multiplizieren“ heißt mal, nicht plus.']], ['Übersetze Schritt für Schritt: erst mal, dann plus.']),
      ein('Zahl', 'Wie heißt die Zahl?', 'x =', x, ['Kehre die Rechenschritte um.', `\\(${k}x = ${r - d}\\)`], `\\(${k}x = ${r - d} \\Rightarrow x = ${x}\\)`),
    ] };
  }
  if (s === 'mittel') {
    const x = zufall(4, 25), k = zufall(3, 7), m = zufall(2, k - 1), d = zufall(2, 20), e = (k - m) * x - d;
    return { text: `Das ${k}-Fache einer Zahl, vermindert um ${d}, ist genauso groß wie das ${m}-Fache der Zahl ${e < 0 ? 'vermindert' : 'vermehrt'} um ${Math.abs(e)}.`, teile: [
      ansatz('Welche Gleichung passt?', `${k}x - ${d} = ${m}x ${vz(e)}`, [[`${k}(x - ${d}) = ${m}(x ${vz(e)})`, 'Erst wird vervielfacht, dann vermindert. Es steht keine Klammer.'], [`${d} - ${k}x = ${m}x ${vz(e)}`, '„Vermindert um“ heißt: davon abziehen.']], ['„Das … -Fache“ ist eine Multiplikation, „ist genauso groß wie“ ist das Gleichheitszeichen.']),
      ein('Zahl', 'Wie heißt die Zahl?', 'x =', x, ['Sortiere: \\(x\\) auf eine Seite, Zahlen auf die andere.', `\\(${k - m === 1 ? '' : k - m}x = ${e + d}\\)`], k - m === 1 ? `\\(x = ${e + d} = ${x}\\)`.replace(` = ${e + d} = ${x}`, ` = ${x}`) : `\\(${k - m}x = ${e + d} \\Rightarrow x = ${x}\\)`),
    ] };
  }
  const n = zufall(8, 60), was = wahl(['gerade', 'ungerade', 'natürliche']);
  const erste = was === 'gerade' ? 2 * Math.ceil(n / 2) : was === 'ungerade' ? 2 * Math.floor(n / 2) + 1 : n, d = was === 'natürliche' ? 1 : 2, S = 3 * erste + 3 * d;
  return { text: `Die Summe dreier aufeinanderfolgender ${was === 'natürliche' ? 'natürlicher' : `${was}r`} Zahlen ist ${S}.`, teile: [
    ansatz('Welche Gleichung passt? (\\(x\\) ist die kleinste der drei Zahlen.)', `x + (x + ${d}) + (x + ${2 * d}) = ${S}`, [[`x + (x + ${d === 1 ? 2 : 1}) + (x + ${d === 1 ? 4 : 2}) = ${S}`, `Wie groß ist der Abstand zwischen zwei aufeinanderfolgenden ${was}n Zahlen?`], [`x \\cdot (x + ${d}) \\cdot (x + ${2 * d}) = ${S}`, 'Summe heißt addieren.']], [`Schreibe alle drei Zahlen mit \\(x\\). Der Abstand ist jeweils ${d}.`]),
    ein('Kleinste Zahl', 'Wie heißt die kleinste der drei Zahlen?', 'x =', erste, ['Fasse zusammen.', `\\(3x + ${3 * d} = ${S}\\)`], `\\(3x + ${3 * d} = ${S} \\Rightarrow x = ${erste}\\)`),
    ein('Größte Zahl', 'Wie heißt die größte der drei Zahlen?', 'y =', erste + 2 * d, [`Sie ist um ${2 * d} größer als die kleinste.`], `\\(${erste} + ${2 * d} = ${erste + 2 * d}\\)`),
  ] };
}
function zahlenmauer(s) {
  const [a] = namen(), x = zufall(3, 30), k = wahl([2, 3, 4]), d = zufall(4, 25);
  if (s === 'leicht') {
    const r = x + d;
    return { text: `${a} denkt sich eine Zahl, addiert ${d} und erhält ${r}.`, teile: [
      ansatz('Welche Gleichung passt?', `x + ${d} = ${r}`, [[`x - ${d} = ${r}`, 'Es wird addiert.'], [`${d}x = ${r}`, 'Addieren ist nicht multiplizieren.']], ['Die gedachte Zahl ist \\(x\\).']),
      ein('Zahl', 'Welche Zahl war es?', 'x =', x, ['Rechne rückwärts.'], `\\(x = ${r} - ${d} = ${x}\\)`),
    ] };
  }
  const summe = x + (k * x) + (x + d);
  if (s === 'mittel') return { text: `Von drei Zahlen ist die zweite ${k}-mal so groß wie die erste. Die dritte ist um ${d} größer als die erste. Zusammen ergeben sie ${summe}.`, teile: [
    ansatz('Welche Gleichung passt? (\\(x\\) ist die erste Zahl.)', `x + ${k}x + (x + ${d}) = ${summe}`, [[`x + (x + ${k}) + ${d}x = ${summe}`, '„Mal so groß“ ist eine Multiplikation, „um … größer“ eine Addition.'], [`x + ${k}x + ${d} = ${summe}`, 'Die dritte Zahl ist \\(x + ' + d + '\\). Die erste Zahl steckt darin noch einmal.']], ['Schreibe jede der drei Zahlen mit \\(x\\).']),
    ein('Erste Zahl', 'Wie heißt die erste Zahl?', 'x =', x, ['Fasse zusammen.', `\\(${k + 2}x + ${d} = ${summe}\\)`], `\\(${k + 2}x = ${summe - d} \\Rightarrow x = ${x}\\)`),
    ein('Zweite Zahl', 'Wie heißt die zweite Zahl?', 'y =', k * x, [`\\(y = ${k}x\\)`], `\\(${k} \\cdot ${x} = ${k * x}\\)`),
  ] };
  const y = zufall(5, 20), m = zufall(2, 4), ges = y + zufall(10, 40), rest = ges - y, c = m * y - rest;
  return { text: `Zwei Zahlen ergeben zusammen ${ges}. Das ${m}-Fache der kleineren ist um ${Math.abs(c)} ${c >= 0 ? 'größer' : 'kleiner'} als die andere.`, teile: [
    ansatz(`Welche Gleichung passt? (\\(x\\) ist die Zahl, die ${m}-fach genommen wird.)`, `${m}x = (${ges} - x) ${vz(c)}`, [[`${m}x ${vz(c)} = ${ges} - x`, 'Prüfe, welche Seite größer ist.'], [`${m}x = (x - ${ges}) ${vz(c)}`, `Die andere Zahl ist \\(${ges} - x\\).`]], [`Ist eine Zahl \\(x\\), dann ist die andere \\(${ges} - x\\).`]),
    ein('Erste Zahl', `Wie heißt die Zahl \\(x\\)?`, 'x =', y, ['Löse die Gleichung.', `\\(${m + 1}x = ${ges + c}\\)`], `\\(${m + 1}x = ${ges + c} \\Rightarrow x = ${y}\\)`),
    ein('Andere Zahl', 'Wie heißt die andere Zahl?', 'y =', rest, [`\\(${ges} - x\\)`], `\\(${ges} - ${y} = ${rest}\\)`),
  ] };
}

// ---------- Alter ----------
function geschwister(s) {
  const [a, b] = namen(), x = zufall(5, 12), d = zufall(2, 6);
  if (s === 'schwer') {
    const n = zufall(3, 6), j = zufall(2, 6), jetzt = j + zufall(1, 4), x0 = jetzt, mutter = 3 * (x0 + n) - n;
    return { text: `${a} ist ${x0} Jahre alt, die Mutter ist ${mutter} Jahre alt.`, teile: [
      ansatz('In wie vielen Jahren \\(t\\) ist die Mutter genau dreimal so alt wie das Kind? Welche Gleichung passt?', `${mutter} + t = 3 \\cdot (${x0} + t)`, [[`${mutter} = 3 \\cdot (${x0} + t)`, 'Auch die Mutter wird älter.'], [`${mutter} + t = 3 \\cdot ${x0} + t`, 'Das ganze Alter des Kindes in \\(t\\) Jahren wird verdreifacht: Klammer!']], ['In \\(t\\) Jahren sind beide um \\(t\\) Jahre älter.']),
      ein('Jahre', 'Berechne \\(t\\).', 't =', n, ['Multipliziere die Klammer aus.', `\\(${mutter} + t = ${3 * x0} + 3t\\)`], `\\(${mutter - 3 * x0} = 2t \\Rightarrow t = ${n}\\)`, J),
    ] };
  }
  const summe = 2 * x + d;
  return { text: `${a} ist ${d} Jahre älter als ${b}. Zusammen sind sie ${summe} Jahre alt.`, teile: [
    ...(s === 'mittel' ? [ansatz(`Welche Gleichung passt? (\\(x\\) ist das Alter von ${b}.)`, `x + (x + ${d}) = ${summe}`, [[`x + ${d} = ${summe}`, 'Es werden beide Alter addiert.'], [`x + (x - ${d}) = ${summe}`, `${a} ist älter.`]], [`Wie alt ist ${a}, wenn ${b} \\(x\\) Jahre alt ist?`])] : []),
    ein(`Alter von ${b}`, `Wie alt ist ${b}?`, 'x =', x, ['Stelle zuerst beide Alter mit \\(x\\) dar.', `\\(2x + ${d} = ${summe}\\)`], `\\(2x = ${summe - d} \\Rightarrow x = ${x}\\)`, J),
    ein(`Alter von ${a}`, `Wie alt ist ${a}?`, 'y =', x + d, [`${b} plus ${d} Jahre.`], `\\(${x} + ${d} = ${x + d}\\)`, J),
  ] };
}
function familie(s) {
  const [k] = namen(), x = zufall(8, 14);
  const klein = (t) => t.charAt(0).toLowerCase() + t.slice(1); // nur der Artikel wird klein
  const wer = wahl([['Der Vater', 'des Vaters'], ['Die Tante', 'der Tante'], ['Der Onkel', 'des Onkels']]);
  if (s === 'leicht') {
    const f = wahl([3, 4]);
    return { text: `${wer[0]} ist ${f}-mal so alt wie ${k}. Zusammen sind sie ${(f + 1) * x} Jahre alt.`, teile: [
      ein(`Alter von ${k}`, `Wie alt ist ${k}?`, 'x =', x, [`\\(x + ${f}x = ${(f + 1) * x}\\)`], `\\(${f + 1}x = ${(f + 1) * x} \\Rightarrow x = ${x}\\)`, J),
      ein('Alter der anderen Person', `Wie alt ist die andere Person?`, 'y =', f * x, [`${f}-mal so alt.`], `\\(${f} \\cdot ${x} = ${f * x}\\)`, J),
    ] };
  }
  const n = s === 'mittel' ? zufall(4, 10) : -zufall(3, 5), f = s === 'mittel' ? 2 : 6;
  const alt = f * (x + n) - n;
  const wann = n > 0 ? `In ${n} Jahren wird ${klein(wer[0])} doppelt so alt sein wie ${k} dann.` : `Vor ${-n} Jahren war ${klein(wer[0])} ${f}-mal so alt wie ${k} damals.`;
  return { text: `Heute ist ${klein(wer[0])} ${alt - x} Jahre älter als ${k}. ${wann}`, teile: [
    ansatz(`Welche Gleichung passt? (\\(x\\) ist das heutige Alter von ${k}.)`, `x + ${alt - x} ${vz(n)} = ${f} \\cdot (x ${vz(n)})`, [[`x + ${alt - x} = ${f} \\cdot (x ${vz(n)})`, 'Die Zeit vergeht für beide.'], [`x + ${alt - x} ${vz(n)} = ${f}x ${vz(n)}`, 'Das ganze Alter des Kindes zu diesem Zeitpunkt wird vervielfacht: Klammer!']], ['Schreibe beide Alter zum genannten Zeitpunkt auf.']),
    ein(`Alter von ${k}`, `Wie alt ist ${k} heute?`, 'x =', x, ['Klammer ausmultiplizieren, dann sortieren.'], `\\(x + ${alt - x + n} = ${f}x ${vz(f * n)} \\Rightarrow x = ${x}\\)`, J),
    ein('Alter heute', `Wie alt ist ${klein(wer[0])} heute?`, 'y =', alt, [`\\(x + ${alt - x}\\)`], `\\(${x} + ${alt - x} = ${alt}\\)`, J),
  ] };
}

// ---------- Geometrie ----------
function rechteck(s) {
  const b = zufall(3, 15), d = zufall(2, 9);
  if (s === 'leicht') {
    const l = b + d, U = 2 * (l + b);
    return { text: `Ein Rechteck ist ${l} cm lang. Sein Umfang beträgt ${U} cm.`, teile: [
      ansatz('Welche Gleichung liefert die Breite \\(b\\)?', `2 \\cdot ${l} + 2b = ${U}`, [[`${l} + b = ${U}`, 'Im Umfang kommt jede Seite zweimal vor.'], [`${l} \\cdot b = ${U}`, 'Das wäre der Flächeninhalt.']], ['Umfang = Summe aller vier Seiten.']),
      ein('Breite', 'Wie breit ist das Rechteck?', 'b =', b, [`\\(2b = ${U} - ${2 * l}\\)`], `\\(2b = ${U - 2 * l} \\Rightarrow b = ${b}\\)`, CM),
    ] };
  }
  const f = s === 'mittel' ? 1 : wahl([2, 3]), l = f * b + d, U = 2 * (l + b);
  return { text: `Ein Rechteck ist ${f === 1 ? `${d} cm länger als breit` : `${d} cm länger als das ${f === 2 ? 'Doppelte' : 'Dreifache'} seiner Breite`}. Der Umfang beträgt ${U} cm.`, teile: [
    ansatz('Welche Gleichung passt? (\\(b\\) ist die Breite in cm.)', `2b + 2 \\cdot (${f === 1 ? '' : f}b + ${d}) = ${U}`, [[`b + (${f === 1 ? '' : f}b + ${d}) = ${U}`, 'Im Umfang kommt jede Seite zweimal vor.'], [`2b + 2 \\cdot ${f === 1 ? '' : f}b + ${d} = ${U}`, 'Die ganze Länge wird verdoppelt: Klammer!']], ['Schreibe die Länge mit \\(b\\).']),
    ein('Breite', 'Wie breit ist das Rechteck?', 'b =', b, ['Klammer ausmultiplizieren und zusammenfassen.', `\\(${2 * f + 2}b + ${2 * d} = ${U}\\)`], `\\(${2 * f + 2}b = ${U - 2 * d} \\Rightarrow b = ${b}\\)`, CM),
    ein('Flächeninhalt', 'Wie groß ist der Flächeninhalt?', 'A =', l * b, ['Länge mal Breite.'], `\\(${l} \\cdot ${b} = ${l * b}\\)`, '\\text{ cm}^2'),
  ] };
}
function dreieck(s) {
  if (s === 'leicht') {
    const basis = zufall(3, 12), schenkel = zufall(basis, basis + 9), U = basis + 2 * schenkel;
    return { text: `Ein gleichschenkliges Dreieck hat den Umfang ${U} cm. Die Basis ist ${basis} cm lang.`, teile: [
      ein('Schenkel', 'Wie lang ist jeder der beiden Schenkel?', 's =', schenkel, ['Die beiden Schenkel sind gleich lang.', `\\(2s + ${basis} = ${U}\\)`], `\\(2s = ${U - basis} \\Rightarrow s = ${schenkel}\\)`, CM),
    ] };
  }
  if (s === 'mittel') {
    const c = zufall(20, 70), d = wahl([10, 15, 20, 25]), a = (180 - c - d) / 2;
    const al = Number.isInteger(a) ? a : null;
    if (al === null) return dreieck(s);
    return { text: `In einem Dreieck ist \\(\\beta\\) um ${d}° größer als \\(\\alpha\\). Der Winkel \\(\\gamma\\) misst ${c}°.`, teile: [
      ansatz('Welche Gleichung passt? (\\(x\\) ist \\(\\alpha\\) in Grad.)', `x + (x + ${d}) + ${c} = 180`, [[`x + (x + ${d}) + ${c} = 360`, 'Die Winkelsumme im Dreieck ist 180°.'], [`x + ${d} + ${c} = 180`, 'Alle drei Winkel müssen vorkommen.']], ['Winkelsumme im Dreieck.']),
      ein('Winkel α', 'Wie groß ist \\(\\alpha\\)?', '\\alpha =', al, [`\\(2x + ${d + c} = 180\\)`], `\\(2x = ${180 - d - c} \\Rightarrow x = ${al}\\)`, '^\\circ'),
      ein('Winkel β', 'Wie groß ist \\(\\beta\\)?', '\\beta =', al + d, [`\\(\\alpha + ${d}^\\circ\\)`], `\\(${al} + ${d} = ${al + d}\\)`, '^\\circ'),
    ] };
  }
  const x = zufall(5, 12), plus = zufall(2, 6), minus = zufall(1, 3), neu = (x + plus) * (x - minus), D = neu - x * x;
  if (D === 0 || plus === minus) return dreieck(s);
  return { text: `Verlängert man eine Seite eines Quadrats um ${plus} cm und verkürzt die andere um ${minus} cm, so entsteht ein Rechteck. Sein Flächeninhalt ist um ${Math.abs(D)} cm² ${D > 0 ? 'größer' : 'kleiner'} als der des Quadrats.`, teile: [
    ansatz('Welche Gleichung passt? (\\(x\\) ist die Quadratseite in cm.)', `(x + ${plus})(x - ${minus}) = x^2 ${vz(D)}`, [[`(x + ${plus})(x - ${minus}) ${vz(D)} = x^2`, 'Welche Fläche ist größer? Dort darf nichts mehr dazukommen.'], [`(x + ${plus}) + (x - ${minus}) = x^2 ${vz(D)}`, 'Flächeninhalt ist Länge mal Breite.']], ['Schreibe beide Flächeninhalte mit \\(x\\).']),
    ein('Seitenlänge', 'Wie lang ist die Seite des Quadrats?', 'x =', x, ['Multipliziere aus. Das \\(x^2\\) fällt auf beiden Seiten weg.', `\\(${kx(plus - minus)} - ${plus * minus} = ${D}\\)`], plus - minus === 1 ? `\\(x = ${x}\\)` : `\\(${kx(plus - minus)} = ${D + plus * minus} \\Rightarrow x = ${x}\\)`, CM),
  ] };
}

// ---------- Bewegung ----------
function treffen(s) {
  const [a, b] = namen(), v1 = wahl([4, 5, 6]), v2 = wahl([12, 14, 15, 18]), T = s === 'leicht' ? wahl([1, 2]) : wahl([0.5, 1.5, 2, 2.5]), W = (v1 + v2) * T;
  if (s === 'schwer') {
    const vor = wahl([0.5, 1]), tr = wahl([1, 1.5, 2]), schnell = v1 * (tr + vor) / tr;
    if (!Number.isInteger(schnell * 2)) return treffen(s);
    return { text: `${a} wandert mit ${v1} km/h los. ${vor === 1 ? 'Eine Stunde' : 'Eine halbe Stunde'} später fährt ${b} auf demselben Weg mit dem Rad hinterher und ist ${t(schnell)} km/h schnell.`, teile: [
      ansatz(`Welche Gleichung passt? (\\(t\\) ist die Fahrzeit von ${b} in Stunden.)`, `${z(schnell)} t = ${v1} (t + ${z(vor)})`, [[`${z(schnell)} t = ${v1} (t - ${z(vor)})`, `${a} ist länger unterwegs, nicht kürzer.`], [`${z(schnell)} t + ${v1} t = ${z(vor)}`, 'Beim Einholen haben beide die gleiche Strecke zurückgelegt.']], ['Beim Einholen sind beide Strecken gleich.', 'Strecke = Geschwindigkeit mal Zeit.']),
      ein('Fahrzeit', `Nach wie vielen Stunden Fahrt holt ${b} ${a} ein?`, 't =', tr, ['Löse die Gleichung.'], `\\(${z(schnell - v1)} t = ${z(v1 * vor)} \\Rightarrow t = ${z(tr)}\\)`, '\\text{ h}'),
      ein('Strecke', 'Wie viele Kilometer sind sie dann vom Start entfernt?', 's =', schnell * tr, ['Strecke = Geschwindigkeit mal Zeit.'], `\\(${z(schnell)} \\cdot ${z(tr)} = ${z(schnell * tr)}\\)`, '\\text{ km}'),
    ] };
  }
  return { text: `${a} und ${b} wohnen ${t(W)} km voneinander entfernt. Sie starten gleichzeitig und gehen bzw. fahren sich entgegen: ${a} zu Fuß mit ${v1} km/h, ${b} mit dem Rad mit ${v2} km/h.`, teile: [
    ...(s === 'mittel' ? [ansatz('Welche Gleichung passt? (\\(t\\) in Stunden)', `${v1}t + ${v2}t = ${z(W)}`, [[`${v2}t - ${v1}t = ${z(W)}`, 'Sie bewegen sich aufeinander zu. Beide Strecken zusammen ergeben den Abstand.'], [`${v1} + ${v2} = ${z(W)} t`, 'Strecke = Geschwindigkeit mal Zeit.']], ['Beide zusammen legen den ganzen Abstand zurück.'])] : []),
    ein('Treffzeit', 'Nach wie vielen Stunden treffen sie sich?', 't =', T, ['Pro Stunde nähern sie sich um die Summe der Geschwindigkeiten.', `\\(${v1 + v2}t = ${z(W)}\\)`], `\\(${v1 + v2}t = ${z(W)} \\Rightarrow t = ${z(T)}\\)`, '\\text{ h}'),
    ein('Treffpunkt', `Wie viele Kilometer hat ${a} dann zurückgelegt?`, 's =', v1 * T, ['Strecke = Geschwindigkeit mal Zeit.'], `\\(${v1} \\cdot ${z(T)} = ${z(v1 * T)}\\)`, '\\text{ km}'),
  ] };
}
function zuege(s) {
  const v1 = wahl([80, 90, 100]), v2 = wahl([110, 120, 140]), T = s === 'leicht' ? wahl([1, 2]) : wahl([1.5, 2.5, 3]);
  if (s === 'schwer') {
    const [hin, rueck, strecke] = wahl([[15, 10, 15], [15, 10, 30], [18, 12, 18], [18, 12, 36], [20, 12, 30], [24, 12, 24], [18, 9, 18], [24, 16, 48]]);
    const ges = strecke / hin + strecke / rueck;
    return { text: `Eine Radtour führt auf demselben Weg hin und zurück. Hin fährt die Gruppe mit ${hin} km/h, zurück bergauf mit ${rueck} km/h. Insgesamt ist sie ${t(ges)} Stunden unterwegs.`, teile: [
      ansatz('Welche Gleichung liefert die einfache Strecke \\(s\\) in km?', `\\frac{s}{${hin}} + \\frac{s}{${rueck}} = ${z(ges)}`, [[`${hin}s + ${rueck}s = ${z(ges)}`, 'Zeit = Strecke geteilt durch Geschwindigkeit.'], [`\\frac{2s}{${(hin + rueck) / 2}} = ${z(ges)}`, 'Mit der mittleren Geschwindigkeit darf man hier nicht rechnen: Die Zeiten sind verschieden lang.']], ['Zeit für den Hinweg plus Zeit für den Rückweg.']),
      ein('Strecke', 'Wie lang ist der Hinweg?', 's =', strecke, ['Multipliziere mit einem gemeinsamen Nenner.'], `\\(s = ${z(strecke)}\\), denn \\(\\frac{${z(strecke)}}{${hin}} + \\frac{${z(strecke)}}{${rueck}} = ${z(ges)}\\)`, '\\text{ km}'),
    ] };
  }
  const W = (v1 + v2) * T;
  return { text: `Zwei Bahnhöfe liegen ${t(W)} km auseinander. Gleichzeitig fahren von dort zwei Züge aufeinander zu: einer mit ${v1} km/h, der andere mit ${v2} km/h (gleichmäßig, ohne Halt).`, teile: [
    ...(s === 'mittel' ? [ein('Annäherung', 'Um wie viele Kilometer kommen sich die Züge in einer Stunde näher?', 'v =', v1 + v2, ['Beide fahren aufeinander zu.'], `\\(${v1} + ${v2} = ${v1 + v2}\\)`, '\\text{ km}')] : []),
    ein('Zeit', 'Nach wie vielen Stunden begegnen sie sich?', 't =', T, [`\\(${v1}t + ${v2}t = ${z(W)}\\)`], `\\(${v1 + v2}t = ${z(W)} \\Rightarrow t = ${z(T)}\\)`, '\\text{ h}'),
    ein('Ort', 'Wie weit ist der langsamere Zug dann gefahren?', 's =', v1 * T, ['Strecke = Geschwindigkeit mal Zeit.'], `\\(${v1} \\cdot ${z(T)} = ${z(v1 * T)}\\)`, '\\text{ km}'),
  ] };
}

// ---------- Ungleichungen im Alltag ----------
const anzahl = (ansatzTeil, n, wort, tipps, weg) => [ansatzTeil, ein('Höchstzahl', `Wie viele ${wort} sind höchstens möglich?`, 'n =', n, tipps, weg)];
function budget(s) {
  const [a] = namen();
  if (s === 'leicht') {
    const p = wahl([3, 4, 6, 7]), B = wahl([25, 30, 40, 50]), n = Math.floor(B / p);
    const was = wahl([['Kinokarten', 'Kinokarte', p + 3], ['Comics', 'Comic', p], ['Eintritte ins Freibad', 'Eintritt', p]]);
    const preis = was[2], m = Math.floor(B / preis);
    return { text: `${a} hat ${B} € gespart. Ein ${was[1] === 'Kinokarte' ? 'Kinobesuch' : was[1]} kostet ${preis} €.`, teile: anzahl(
      ansatz('Welche Ungleichung passt? (\\(n\\) ist die Anzahl.)', `${preis}n \\le ${B}`, [[`${preis}n \\ge ${B}`, 'Mehr als das gesparte Geld kann man nicht ausgeben.'], [`n + ${preis} \\le ${B}`, 'Jedes Stück kostet den Preis: mal.']], ['Alles zusammen darf höchstens so viel kosten, wie da ist.']),
      m, was[0], [`\\(n \\le \\frac{${B}}{${preis}}\\)`, 'Runde auf eine ganze Zahl ab.'], `\\(n \\le ${z(B / preis)}\\), also \\(n = ${m}\\)`) };
  }
  if (s === 'mittel') {
    const start = wahl([35, 40, 55, 60]), woche = wahl([6, 7, 8, 9]), ziel = wahl([150, 180, 220, 260]), n = Math.ceil((ziel - start) / woche);
    return { text: `${a} spart für Kopfhörer, die ${ziel} € kosten. ${start} € sind schon da, jede Woche kommen ${woche} € dazu.`, teile: [
      ansatz('Welche Ungleichung passt? (\\(w\\) sind die Wochen.)', `${start} + ${woche}w \\ge ${ziel}`, [[`${start} + ${woche}w \\le ${ziel}`, 'Das Geld muss mindestens reichen.'], [`${woche} + ${start}w \\ge ${ziel}`, 'Was kommt nur einmal vor, was jede Woche?']], ['Startbetrag plus Wochenbetrag mal Anzahl der Wochen.']),
      ein('Wochen', 'Nach wie vielen Wochen reicht das Geld erstmals?', 'w =', n, [`\\(${woche}w \\ge ${ziel - start}\\)`, 'Hier musst du aufrunden.'], `\\(w \\ge ${z((ziel - start) / woche)}\\), also \\(w = ${n}\\)`),
    ] };
  }
  const bus = wahl([380, 420, 460, 540]), eintritt = wahl([6, 7, 9]), zuschuss = wahl([60, 90, 120]), kinder = zufall(24, 30), max = wahl([22, 24, 25]);
  const je = (bus - zuschuss) / kinder + eintritt, n = Math.ceil((bus - zuschuss) / (max - eintritt));
  return { text: `Eine Klasse plant einen Ausflug. Der Bus kostet ${bus} € für alle zusammen, der Förderverein gibt ${zuschuss} € dazu. Außerdem zahlt jedes Kind ${eintritt} € Eintritt. Pro Kind soll der Ausflug höchstens ${max} € kosten.`, teile: [
    ansatz('Welche Ungleichung passt? (\\(n\\) ist die Zahl der Kinder.)', `\\frac{${bus} - ${zuschuss}}{n} + ${eintritt} \\le ${max}`, [[`\\frac{${bus}}{n} + ${eintritt} - ${zuschuss} \\le ${max}`, 'Der Zuschuss gilt einmal für alle, nicht für jedes Kind.'], [`${bus - zuschuss} + ${eintritt}n \\le ${max}`, 'Rechts steht der Höchstbetrag für alle: Er hängt von \\(n\\) ab.']], ['Was kostet es ein einzelnes Kind?']),
    ein('Mindestzahl', 'Wie viele Kinder müssen mindestens mitfahren?', 'n =', n, ['Ziehe den Eintritt ab und multipliziere mit \\(n\\).', `\\(${bus - zuschuss} \\le ${max - eintritt}n\\)`], `\\(n \\ge ${z((bus - zuschuss) / (max - eintritt))}\\), also \\(n = ${n}\\)`),
    ein('Kosten', `Am Ende fahren ${kinder} Kinder mit. Was zahlt jedes? (auf zwei Nachkommastellen)`, 'K \\approx', +je.toFixed(2), ['Busanteil plus Eintritt.'], `\\(\\frac{${bus - zuschuss}}{${kinder}} + ${eintritt} \\approx ${z(je)}\\)`, EUR),
  ] };
}
function aufzug(s) {
  if (s === 'leicht') {
    const L = wahl([450, 630, 800]), m = wahl([18, 24, 35]), n = Math.floor(L / m);
    return { text: `Ein Lastenaufzug trägt höchstens ${L} kg. Er soll mit Kisten zu je ${m} kg beladen werden.`, teile: anzahl(
      ansatz('Welche Ungleichung passt?', `${m}n \\le ${L}`, [[`${m}n \\ge ${L}`, 'Die Höchstlast darf nicht überschritten werden.'], [`${L}n \\le ${m}`, 'Die Kisten zusammen dürfen höchstens so schwer sein wie die Höchstlast.']], ['Gewicht aller Kisten.']),
      n, 'Kisten', ['Teile und runde ab.'], `\\(n \\le ${z(L / m)}\\), also \\(n = ${n}\\)`) };
  }
  const L = wahl([630, 800, 1000]), fahrer = wahl([68, 75, 82]), m = wahl([23, 27, 32, 45]), wagen = s === 'schwer' ? wahl([38, 55]) : 0, n = Math.floor((L - fahrer - wagen) / m);
  return { text: `Ein Aufzug trägt höchstens ${L} kg. Eine Person mit ${fahrer} kg fährt mit${wagen ? ` und nimmt einen Rollwagen mit, der leer ${wagen} kg wiegt` : ''}. Außerdem werden Pakete zu je ${m} kg eingeladen.`, teile: anzahl(
    ansatz('Welche Ungleichung passt?', `${fahrer}${wagen ? ` + ${wagen}` : ''} + ${m}n \\le ${L}`, [[`${m}n \\le ${L}`, 'Auch die Person wiegt etwas.'], [`${fahrer + wagen}n + ${m} \\le ${L}`, 'Nur die Zahl der Pakete ist unbekannt.']], ['Addiere alles, was im Aufzug steht.']),
    n, 'Pakete', [`\\(${m}n \\le ${L - fahrer - wagen}\\)`, 'Abrunden: Ein halbes Paket gibt es nicht.'], `\\(n \\le ${z((L - fahrer - wagen) / m)}\\), also \\(n = ${n}\\)`) };
}

// ---------- Geld aufteilen ----------
function aufteilen(s) {
  const [a, b, c] = namen(), x = zufall(12, 40), d = zufall(5, 15);
  if (s === 'leicht') {
    const k = wahl([2, 3]);
    return { text: `${a} und ${b} teilen sich ${(k + 1) * x} €. ${a} bekommt ${k === 2 ? 'doppelt' : 'dreimal'} so viel wie ${b}.`, teile: [
      ein(`Anteil ${b}`, `Wie viel bekommt ${b}?`, 'x =', x, [`\\(x + ${k}x = ${(k + 1) * x}\\)`], `\\(${k + 1}x = ${(k + 1) * x} \\Rightarrow x = ${x}\\)`, EUR),
      ein(`Anteil ${a}`, `Wie viel bekommt ${a}?`, 'y =', k * x, [`${k}-mal so viel.`], `\\(${k} \\cdot ${x} = ${k * x}\\)`, EUR),
    ] };
  }
  if (s === 'mittel') {
    const S = 3 * x + 3 * d;
    return { text: `${a}, ${b} und ${c} teilen sich ${euro(S)}. ${b} bekommt ${d} € mehr als ${a}, ${c} bekommt ${d} € mehr als ${b}.`, teile: [
      ansatz(`Welche Gleichung passt? (\\(x\\) ist der Anteil von ${a}.)`, `x + (x + ${d}) + (x + ${2 * d}) = ${S}`, [[`x + (x + ${d}) + (x + ${d}) = ${S}`, `${c} bekommt mehr als ${b}, nicht nur mehr als ${a}.`], [`3x + ${d} = ${S}`, 'Zähle alle Zuschläge.']], ['Schreibe jeden Anteil mit \\(x\\).']),
      ein(`Anteil ${a}`, `Wie viel bekommt ${a}?`, 'x =', x, [`\\(3x + ${3 * d} = ${S}\\)`], `\\(3x = ${S - 3 * d} \\Rightarrow x = ${x}\\)`, EUR),
      ein(`Anteil ${c}`, `Wie viel bekommt ${c}?`, 'y =', x + 2 * d, [`\\(x + ${2 * d}\\)`], `\\(${x} + ${2 * d} = ${x + 2 * d}\\)`, EUR),
    ] };
  }
  const S = x + 2 * x + (2 * x - d);
  return { text: `Drei Kinder verteilen den Erlös eines Flohmarkts von ${S} €. ${b} bekommt doppelt so viel wie ${a}. ${c} bekommt ${d} € weniger als ${b}.`, teile: [
    ansatz(`Welche Gleichung passt? (\\(x\\) ist der Anteil von ${a}.)`, `x + 2x + (2x - ${d}) = ${S}`, [[`x + 2x + (x - ${d}) = ${S}`, `Die ${d} € werden vom Anteil von ${b} abgezogen.`], [`x + 2x + 2(x - ${d}) = ${S}`, `Erst verdoppeln, dann ${d} € abziehen.`]], ['Schreibe jeden Anteil mit \\(x\\).']),
    ein(`Anteil ${a}`, `Wie viel bekommt ${a}?`, 'x =', x, ['Zusammenfassen.', `\\(5x - ${d} = ${S}\\)`], `\\(5x = ${S + d} \\Rightarrow x = ${x}\\)`, EUR),
    ein(`Anteil ${c}`, `Wie viel bekommt ${c}?`, 'y =', 2 * x - d, [`\\(2x - ${d}\\)`], `\\(2 \\cdot ${x} - ${d} = ${2 * x - d}\\)`, EUR),
  ] };
}

const G = { zahlen: [raetsel, zahlenmauer], alter: [geschwister, familie], geometrie: [rechteck, dreieck], bewegung: [treffen, zuege], ungleichung: [budget, aufzug], aufteilen: [aufteilen] };
const KARTE = artenAusKarte([
  { id: 'zahlen', titel: 'Zahlenrätsel', g: G.zahlen },
  { id: 'alter', titel: 'Altersaufgaben', g: G.alter },
  { id: 'geometrie', titel: 'Geometrie: Umfang und Winkel', g: G.geometrie },
  { id: 'bewegung', titel: 'Bewegung und Treffpunkt', g: G.bewegung },
  { id: 'ungleichung', titel: 'Ungleichungen im Alltag', g: G.ungleichung },
  { id: 'aufteilen', titel: 'Geld aufteilen', g: G.aufteilen },
], {});
export const arten = KARTE.arten;
export function neueAufgabe(stufe, art) {
  if (art) return KARTE.neueAufgabe(stufe, art);
  return ausVorlagen({ [stufe]: [() => wahl(Object.values(G).flat())(stufe)] }, stufe);
}

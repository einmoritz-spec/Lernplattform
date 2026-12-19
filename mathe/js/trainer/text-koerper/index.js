// Textaufgaben: Körper im Alltag (Volumen, Oberfläche)

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];
const PI = Math.PI;
const kz = (v) => zt(v).replace('{,}', ',');

function pool() {
  const w = wahl([
    { n: 'quaderförmiges Schwimmbecken', l: [8, 10, 12, 15, 20, 25], b: [4, 5, 6, 8, 10], t: [1.5, 1.8, 2], q: [200, 300, 500, 600], pumpe: 'Eine Pumpe füllt' },
    { n: 'quaderförmiger Gartenteich', l: [3, 4, 5, 6], b: [2, 3, 4], t: [0.8, 1, 1.2, 1.5], q: [50, 100, 150, 200], pumpe: 'Mit dem Gartenschlauch fließen' },
    { n: 'quaderförmiges Planschbecken für den Kindergarten', l: [3, 4, 5], b: [2, 3], t: [0.4, 0.5, 0.6], q: [50, 100, 150], pumpe: 'Der Schlauch liefert' },
  ]);
  const l = wahl(w.l), b = wahl(w.b), t = wahl(w.t), q = wahl(w.q);
  const V = l * b * t;
  return { text: `Ein ${w.n} ist ${l} m lang, ${b} m breit und ${kz(t)} m tief. ${w.pumpe} ${q} Liter pro Minute ein.`,
    teile: [
      Z({ titel: 'Volumen', frage: 'Wie viele Kubikmeter Wasser passen hinein?', felder: [{ label: 'V =', soll: V, nach: '\\text{ m}^3' }], tipps: ['\\(V = l \\cdot b \\cdot t\\)'], loesung: `\\(V = ${l} \\cdot ${b} \\cdot ${zt(t)} = ${zt(V)}\\text{ m}^3\\)` }),
      Z({ titel: 'Füllzeit', frage: 'Wie viele Stunden dauert das Füllen? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: (V * 1000) / q / 60, nach: '\\text{ h}' }], tipps: ['\\(1\\text{ m}^3 = 1000\\text{ l}\\); Minuten in Stunden umrechnen.'], loesung: `\\(t = \\dfrac{${zt(V * 1000)}}{${q}}\\text{ min} \\approx ${zt((V * 1000) / q / 60)}\\text{ h}\\)` }),
    ] };
}

function aquarium() {
  const l = wahl([40, 50, 60, 80, 100, 120]), b = wahl([30, 40, 50]), h = wahl([30, 40, 50]);
  const V = (l * b * h) / 1000, O = l * b + 2 * l * h + 2 * b * h;
  return { text: `Ein Aquarium (ohne Deckel) ist ${l} cm lang, ${b} cm breit und ${h} cm hoch.`,
    teile: [
      Z({ titel: 'Fassungsvermögen', frage: 'Wie viele Liter Wasser passen höchstens hinein?', felder: [{ label: 'V =', soll: V, nach: '\\text{ l}' }], tipps: ['\\(V = l \\cdot b \\cdot h\\). Ein Liter entspricht einem Kubikdezimeter: Rechne die Maße zuerst in dm um (10 cm = 1 dm).'], loesung: `\\(V = ${l} \\cdot ${b} \\cdot ${h}\\text{ cm}^3 = ${zt(l * b * h)}\\text{ cm}^3 = ${zt(V)}\\text{ l}\\)` }),
      Z({ titel: 'Glasfläche', frage: 'Wie viel Glas wird für Boden und vier Seitenwände gebraucht?', felder: [{ label: 'O =', soll: O, nach: '\\text{ cm}^2' }], tipps: ['Boden \\(l \\cdot b\\), dazu zwei Wände \\(l \\cdot h\\) und zwei Wände \\(b \\cdot h\\). Ein Deckel kommt nicht dazu.'], loesung: `\\(O = ${l} \\cdot ${b} + 2 \\cdot ${l} \\cdot ${h} + 2 \\cdot ${b} \\cdot ${h} = ${zt(O)}\\text{ cm}^2\\)` }),
    ] };
}

function dose() {
  const w = wahl([
    { n: 'zylinderförmige Konservendose', d: [6, 7, 8, 10], h: [10, 11, 12, 15], blech: 'Blech' },
    { n: 'zylinderförmige Kakaodose', d: [8, 10, 12], h: [12, 14, 16], blech: 'Blech' },
    { n: 'zylinderförmige Keksdose', d: [14, 16, 18, 20], h: [10, 12, 15], blech: 'Blech' },
    { n: 'zylinderförmige Haferflockenpackung aus Pappe', d: [10, 12, 14], h: [16, 18, 20], blech: 'Pappe' },
  ]);
  const d = wahl(w.d), h = wahl(w.h), r = d / 2;
  const V = PI * r * r * h, O = 2 * PI * r * r + 2 * PI * r * h;
  return { text: `Eine ${w.n} hat einen Durchmesser von ${d} cm und ist ${h} cm hoch.`,
    teile: [
      Z({ titel: 'Volumen', frage: 'Wie viel passt hinein? (in cm³, zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ cm}^3' }], tipps: ['\\(V = \\pi r^2 h\\) mit \\(r = \\frac{d}{2}\\)'], loesung: `\\(V = \\pi \\cdot ${zt(r)}^2 \\cdot ${h} \\approx ${zt(V)}\\text{ cm}^3\\)`, falsch: [{ werte: [PI * d * d * h], hinweis: 'Radius ist der halbe Durchmesser.' }] }),
      Z({ titel: `${w.blech}bedarf`, frage: `Wie viel ${w.blech} braucht man (Oberfläche)? (zwei Nachkommastellen)`, felder: [{ label: 'O \\approx', soll: O, nach: '\\text{ cm}^2' }], tipps: ['Zwei Kreise + Mantel \\(2\\pi r h\\)'], loesung: `\\(O = 2\\pi r^2 + 2\\pi r h \\approx ${zt(O)}\\text{ cm}^2\\)` }),
    ] };
}

function kugel() {
  const w = wahl([
    { n: 'Ein Ball', d: [20, 22, 24, 26, 30] },
    { n: 'Ein Globus', d: [26, 30, 34] },
    { n: 'Ein Gymnastikball', d: [55, 65, 75] },
    { n: 'Eine Orange', d: [7, 8, 9] },
    { n: 'Eine Murmel', d: [2, 3] },
    { n: 'Eine Wassermelone', d: [20, 24, 28] },
  ]);
  const d = wahl(w.d), r = d / 2, V = (4 / 3) * PI * r ** 3;
  return { text: `${w.n} hat einen Durchmesser von ${d} cm und ist als Kugel anzusehen.`,
    teile: [
      Z({ titel: 'Volumen', frage: 'Wie groß ist sein Volumen? (in cm³, zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ cm}^3' }], tipps: ['\\(V = \\frac43 \\pi r^3\\) mit \\(r = \\frac{d}{2}\\)'], loesung: `\\(V = \\tfrac43 \\pi \\cdot ${zt(r)}^3 \\approx ${zt(V)}\\text{ cm}^3\\)`, falsch: [{ werte: [(4 / 3) * PI * d ** 3], hinweis: 'Radius ist der halbe Durchmesser.' }] }),
      Z({ titel: 'Oberfläche', frage: 'Wie groß ist seine Oberfläche? (zwei Nachkommastellen)', felder: [{ label: 'O \\approx', soll: 4 * PI * r * r, nach: '\\text{ cm}^2' }], tipps: ['\\(O = 4\\pi r^2\\)'], loesung: `\\(O = 4\\pi \\cdot ${zt(r)}^2 \\approx ${zt(4 * PI * r * r)}\\text{ cm}^2\\)` }),
    ] };
}

// Kegel mit glatter Mantellinie s: (r, h, s) aus Pythagoras-Tripeln
const KEGEL = [
  { n: 'Ein Partyhut', stoff: 'Pappe', e: 'cm', t: [[4.5, 6, 7.5], [6, 8, 10], [7.5, 10, 12.5]] },
  { n: 'Eine Eistüte', stoff: 'Waffel', e: 'cm', t: [[2.5, 6, 6.5], [3, 7.2, 7.8], [2, 4.8, 5.2]] },
  { n: 'Ein Trichter', stoff: 'Blech', e: 'cm', t: [[7.5, 10, 12.5], [9, 12, 15], [6, 8, 10]] },
  { n: 'Ein Faschingshut', stoff: 'Karton', e: 'cm', t: [[9, 12, 15], [6, 8, 10], [7.5, 10, 12.5]] },
  { n: 'Ein Verkehrshütchen', stoff: 'Kunststoff', e: 'cm', t: [[12, 16, 20], [15, 20, 25], [9, 12, 15]] },
  { n: 'Ein Turmdach', stoff: 'Dachschiefer', e: 'm', t: [[3, 4, 5], [4.5, 6, 7.5], [6, 8, 10]] },
  { n: 'Das Dach eines Rundturms', stoff: 'Kupferblech', e: 'm', t: [[2.4, 3.2, 4], [3, 4, 5], [4, 3, 5]] },
];
const kegelWahl = (nurCm) => { const k = wahl(nurCm ? KEGEL.filter((x) => x.e === 'cm') : KEGEL); return { ...k, wert: wahl(k.t) }; };
function kegelV() {
  const k = kegelWahl(true), [r, h, s] = k.wert;
  const V = (PI * r * r * h) / 3;
  return { text: `${k.n} hat die Form eines Kegels. Der Radius der Grundfläche beträgt ${kz(r)} cm, die Höhe ${kz(h)} cm.`,
    teile: [
      Z({ titel: 'Mantellinie', frage: 'Wie lang ist die Mantellinie \\(s\\)?', felder: [{ label: 's =', soll: s, nach: '\\text{ cm}' }], tipps: ['Radius, Höhe und Mantellinie bilden ein rechtwinkliges Dreieck: \\(s^2 = r^2 + h^2\\).'], loesung: `\\(s = \\sqrt{${zt(r)}^2 + ${zt(h)}^2} = ${zt(s)}\\text{ cm}\\)` }),
      Z({ titel: 'Volumen', frage: 'Wie groß ist das Volumen? (in cm³, zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ cm}^3' }], tipps: ['\\(V = \\frac13 \\pi r^2 h\\)'], loesung: `\\(V = \\tfrac13 \\pi \\cdot ${zt(r)}^2 \\cdot ${zt(h)} \\approx ${zt(V)}\\text{ cm}^3\\)`, falsch: [{ werte: [PI * r * r * h], hinweis: 'Beim Kegel kommt der Faktor \\(\\frac13\\) dazu.' }] }),
    ] };
}
function kegelM() {
  const k = kegelWahl(false), [r, h, s] = k.wert, e = k.e, ee = `\\text{ ${e}}`;
  const M = PI * r * s, V = (PI * r * r * h) / 3;
  return { text: `${k.n} hat die Form eines Kegels mit dem Radius ${kz(r)} ${e} und der Höhe ${kz(h)} ${e}. Der Boden zählt nicht mit.`,
    teile: [
      Z({ titel: 'Volumen', frage: `Wie groß ist das Volumen? (in ${e}³, zwei Nachkommastellen)`, felder: [{ label: 'V \\approx', soll: V, nach: `${ee}^3` }], tipps: ['\\(V = \\frac13 \\pi r^2 h\\)'], loesung: `\\(V = \\tfrac13 \\pi \\cdot ${zt(r)}^2 \\cdot ${zt(h)} \\approx ${zt(V)}${ee}^3\\)`, falsch: [{ werte: [PI * r * r * h], hinweis: 'Beim Kegel kommt der Faktor \\(\\frac13\\) dazu.' }] }),
      Z({ titel: 'Mantelfläche', frage: `Wie viel ${k.stoff} braucht man für den Mantel? (in ${e}², zwei Nachkommastellen)`, felder: [{ label: 'M \\approx', soll: M, nach: `${ee}^2` }], tipps: ['Erst die Mantellinie mit Pythagoras: \\(s = \\sqrt{r^2 + h^2}\\). Dann \\(M = \\pi r s\\).'], loesung: `\\(s = ${zt(s)}${ee},\\ M = \\pi \\cdot ${zt(r)} \\cdot ${zt(s)} \\approx ${zt(M)}${ee}^2\\)`, falsch: [{ werte: [PI * r * h], hinweis: 'Im Mantel steckt die Mantellinie \\(s\\), nicht die Höhe \\(h\\).' }] }),
    ] };
}

// Pyramide mit glatter Seitenhöhe: (halbe Grundkante, Höhe, Seitenhöhe)
const PYR = [[1.5, 2, 2.5], [1.2, 1.6, 2], [1.8, 2.4, 3], [2.4, 1.8, 3], [2, 1.5, 2.5], [1, 2.4, 2.6], [2.1, 2.8, 3.5], [2.4, 3.2, 4], [1.5, 3.6, 3.9], [3, 4, 5]];
function zelt() {
  const [ha, h, hs] = wahl(PYR), a = 2 * ha, M = 2 * a * hs, V = (a * a * h) / 3;
  const art = wahl(['zelt', 'pavillon']);
  if (art === 'pavillon') {
    return { text: `Ein Gartenpavillon hat ein pyramidenförmiges Dach mit quadratischer Grundfläche (Kantenlänge ${kz(a)} m) und der Höhe ${kz(h)} m.`,
      teile: [
        Z({ titel: 'Raum unter dem Dach', frage: 'Wie groß ist der Raum unter dem Dach? (zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ m}^3' }], tipps: ['\\(V = \\frac13 G h\\)'], loesung: `\\(V = \\tfrac13 \\cdot ${zt(a)}^2 \\cdot ${zt(h)} \\approx ${zt(V)}\\text{ m}^3\\)` }),
        Z({ titel: 'Dachfläche', frage: 'Wie groß ist die Dachfläche (vier Dreiecke)? (zwei Nachkommastellen)', felder: [{ label: 'M \\approx', soll: M, nach: '\\text{ m}^2' }], tipps: ['Erst die Höhe einer Dreiecksfläche mit Pythagoras: \\(h_s = \\sqrt{h^2 + (a/2)^2}\\).'], loesung: `\\(h_s = ${zt(hs)}\\text{ m},\\ M = 4 \\cdot \\tfrac12 \\cdot ${zt(a)} \\cdot ${zt(hs)} \\approx ${zt(M)}\\text{ m}^2\\)` }),
      ] };
  }
  return { text: `Ein Zelt hat die Form einer quadratischen Pyramide mit der Grundkante ${kz(a)} m und der Höhe ${kz(h)} m. Der Boden ist nicht aus Zeltstoff.`,
    teile: [
      Z({ titel: 'Luftraum', frage: 'Wie groß ist der Luftraum im Zelt? (zwei Nachkommastellen)', felder: [{ label: 'V \\approx', soll: V, nach: '\\text{ m}^3' }], tipps: ['\\(V = \\frac13 G h\\)'], loesung: `\\(V = \\tfrac13 \\cdot ${zt(a)}^2 \\cdot ${zt(h)} \\approx ${zt(V)}\\text{ m}^3\\)` }),
      Z({ titel: 'Zeltstoff', frage: 'Wie viel Zeltstoff braucht man für die vier Seitenflächen? (zwei Nachkommastellen)', felder: [{ label: 'M \\approx', soll: M, nach: '\\text{ m}^2' }],
        tipps: ['Erst die Höhe einer Seitenfläche mit Pythagoras: \\(h_s = \\sqrt{h^2 + (a/2)^2}\\).'], loesung: `\\(h_s = ${zt(hs)}\\text{ m},\\ M = 4 \\cdot \\tfrac12 \\cdot ${zt(a)} \\cdot ${zt(hs)} \\approx ${zt(M)}\\text{ m}^2\\)` }),
    ] };
}

// Satteldach als Dreiecksprisma: (halbe Breite, Dachhöhe, Sparrenlänge)
const DACH = [[4, 3, 5], [3, 4, 5], [6, 4.5, 7.5], [4.5, 6, 7.5], [3, 4, 5]].filter((x) => x[1] <= 6.5);
function dach() {
  const [hb, h, s] = wahl(DACH), b = 2 * hb, l = wahl([8, 9, 10, 12, 14, 15, 16, 18, 20]);
  const V = 0.5 * b * h * l, D = 2 * l * s;
  return { text: `Ein Haus hat ein Satteldach. Der Dachraum ist ein Prisma mit gleichschenkligem Dreieck als Querschnitt: Das Haus ist ${l} m lang, ${kz(b)} m breit, und das Dach ist ${kz(h)} m hoch.`,
    teile: [
      Z({ titel: 'Dachraum', frage: 'Wie groß ist der Rauminhalt des Dachraums? (zwei Nachkommastellen)', felder: [{ label: 'V =', soll: V, nach: '\\text{ m}^3' }], tipps: ['Grundfläche ist das Dreieck: \\(G = \\frac12 \\cdot b \\cdot h\\); dann \\(V = G \\cdot l\\).'], loesung: `\\(V = \\tfrac12 \\cdot ${zt(b)} \\cdot ${zt(h)} \\cdot ${l} = ${zt(V)}\\text{ m}^3\\)` }),
      Z({ titel: 'Dachfläche', frage: 'Wie groß ist die gesamte Dachfläche (beide Seiten)? (zwei Nachkommastellen)', felder: [{ label: 'D =', soll: D, nach: '\\text{ m}^2' }], tipps: ['Eine Dachseite ist ein Rechteck mit der Länge \\(l\\) und der Sparrenlänge \\(s\\) – mit Pythagoras: \\(s^2 = h^2 + (b/2)^2\\).'], loesung: `\\(s = ${zt(s)}\\text{ m},\\ D = 2 \\cdot ${l} \\cdot ${zt(s)} = ${zt(D)}\\text{ m}^2\\)`, falsch: [{ werte: [2 * l * h], hinweis: 'Die Dachseite ist länger als die Dachhöhe: Du brauchst die Sparrenlänge \\(s\\) (Pythagoras).' }] }),
    ] };
}

const VORLAGEN = { leicht: [pool, aquarium, kugel], mittel: [dose, pool, kugel, kegelV], schwer: [zelt, dose, kegelM, dach] };
const KARTE = artenAusKarte([{ id: 'quader', titel: 'Quader: Pool und Aquarium', g: [pool, aquarium] }, { id: 'zylinder', titel: 'Zylinder: Dose', g: dose }, { id: 'kegel', titel: 'Kegel', g: [kegelV, kegelM] }, { id: 'pyramide', titel: 'Pyramide: Zelt', g: zelt }, { id: 'prisma', titel: 'Prisma: Dach', g: dach }, { id: 'kugel', titel: 'Kugel', g: kugel }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

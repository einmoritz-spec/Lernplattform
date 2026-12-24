// Trainer: Prisma – Grundfläche, Volumen, Oberfläche
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { zeichnung, koerper, prismaEcken, mitte, FARBE } from '../geometrie-skizzen.js';

export const titel = 'Prisma';
export const stufen = ['leicht', 'mittel', 'schwer'];
const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
const dz = (v) => String(+v.toFixed(2)).replace('.', '{,}');
const f = (label, soll, einheit) => ({ label, soll, nach: `\\text{ ${einheit}}` });
const G_ = (soll, e = 'cm') => ({ label: 'G =', soll, nach: `\\text{ ${e}}^2` });
const V_ = (soll, e = 'cm') => ({ label: 'V =', soll, nach: `\\text{ ${e}}^3` });

/* Schrägbild: Die Grundfläche (Eckpunkte [x, z]) steht vorne, das Prisma läuft um die Körperhöhe nach hinten.
   texte: { kanten: { i: 'Text an Kante i' }, lang: 'Text', hoehe: { x, z, text } } */
function prismaBild(grund, lang, texte, label) {
  const max = (k) => Math.max(...grund.map((p) => p[k])) - Math.min(...grund.map((p) => p[k]));
  const tiefe = Math.min(Math.max(lang, 0.8 * max(0)), 1.8 * Math.max(max(0), max(1)));
  const Z = zeichnung({ breite: 240, hoehe: 160 }), { ecken, flaechen } = prismaEcken(grund, tiefe), n = grund.length;
  const P = koerper(Z, ecken, flaechen, { betont: [0] });
  const s = [grund.reduce((a, p) => a + p[0], 0) / n, grund.reduce((a, p) => a + p[1], 0) / n];
  for (const [i, t] of Object.entries(texte.kanten || {})) Z.seite(P(+i), P((+i + 1) % n), t, s, { size: 13 });
  if (texte.hoehe) {
    const { x, z, text } = texte.hoehe;
    Z.linie([x, 0], [x, z], { strich: true, farbe: FARBE.rot }).recht([x, 0], [x + 1, 0], [x, z], { s: 9 }).text([x, z * 0.4], text, { dx: 6, anker: 'start', farbe: FARBE.rot, size: 13 });
  }
  // Körperhöhe an der rechten unteren Tiefenkante
  const r = grund.reduce((best, p, i) => (p[1] === 0 && p[0] >= grund[best][0] ? i : best), 0);
  Z.text(mitte(P(r), P(r + n)), texte.lang, { dx: 8, dy: 8, anker: 'start', size: 13 });
  return Z.svg(label);
}
const dreieckSk = (g, hd, x, h, e, th = true) => prismaBild([[0, 0], [g, 0], [x, hd]], h, { kanten: { 0: `${g} ${e}` }, hoehe: { x, z: hd, text: `${hd} ${e}` }, lang: th ? `${h} ${e}` : 'h = ?' }, 'Liegendes Prisma mit dreieckiger Grundfläche vorne, Grundseite, Dreieckshöhe und Körperhöhe sind beschriftet');
const rechtSk = (a, b, c, h, e = 'cm') => prismaBild([[0, 0], [a, 0], [0, b]], h, { kanten: { 0: `${a} ${e}`, 2: `${b} ${e}`, ...(c ? { 1: `${c} ${e}` } : {}) }, lang: `${h} ${e}` }, 'Liegendes Prisma mit rechtwinkligem Dreieck als Grundfläche');
const quadSk = (a, b, h, th) => prismaBild([[0, 0], [a, 0], [a, b], [0, b]], h, { kanten: { 0: `${a} cm`, 3: `${b} cm` }, lang: th || `${h} cm` }, 'Prisma mit rechteckiger Grundfläche');

function dreieck(stufe) {
  if (stufe === 'leicht') {
    const a = 2 * zufall(2, 4), b = zufall(3, 6), h = zufall(4, 10), G = (a * b) / 2;
    return folge({ text: `Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck. Die Körperhöhe ist ${h} cm.${rechtSk(a, b, null, h)}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grundfläche', frage: 'Berechne den Flächeninhalt der Grundfläche.', felder: [G_(G)], tipps: ['Das Dreieck ist ein halbes Rechteck.'], loesung: `\\(G = \\frac{${a} \\cdot ${b}}{2} = ${G}\\ \\text{cm}^2\\)`, falsch: [{ werte: [a * b], hinweis: 'Das ist das ganze Rechteck.' }] }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [V_(G * h)], tipps: ['Grundfläche mal Körperhöhe.'], loesung: `\\(V = ${G} \\cdot ${h} = ${G * h}\\ \\text{cm}^3\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const g = 2 * zufall(3, 6), hd = zufall(3, 8), h = zufall(5, 15), x = zufall(2, g - 2), G = (g * hd) / 2;
    const [was, e] = wahl([['Ein Türkeil', 'cm'], ['Eine Schokoladenverpackung', 'cm'], ['Ein Glasprisma', 'cm']]);
    return folge({ text: `${was} hat die Form eines liegenden Prismas mit dreieckiger Grundfläche.${dreieckSk(g, hd, x, h, e)}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grundfläche', frage: 'Berechne die Dreiecksfläche.', felder: [G_(G, e)], tipps: ['\\(G = \\frac{g \\cdot h_g}{2}\\) mit der Höhe des Dreiecks.'], loesung: `\\(G = \\frac{${g} \\cdot ${hd}}{2} = ${G}\\ \\text{${e}}^2\\)`, falsch: [{ werte: [g * hd], hinweis: 'Beim Dreieck noch durch 2 teilen.' }] }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [V_(G * h, e)], tipps: ['Grundfläche mal Körperhöhe. Die Körperhöhe ist hier die Länge nach hinten.'], loesung: `\\(V = ${G} \\cdot ${h} = ${G * h}\\ \\text{${e}}^3\\)`, falsch: [{ werte: [G * hd], hinweis: 'Als Körperhöhe zählt der Abstand der beiden Dreiecke, nicht die Dreieckshöhe.' }] }),
    ] });
  }
  const g = 2 * zufall(2, 6), hd = zufall(3, 8), h = zufall(5, 15), x = zufall(1, g - 1), G = (g * hd) / 2;
  return folge({ text: `Ein Prisma mit dreieckiger Grundfläche hat das Volumen ${G * h} cm³.${dreieckSk(g, hd, x, h, 'cm', false)}`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Grundfläche', frage: 'Berechne die Grundfläche.', felder: [G_(G)], tipps: ['\\(G = \\frac{g \\cdot h_g}{2}\\)'], loesung: `\\(G = \\frac{${g} \\cdot ${hd}}{2} = ${G}\\ \\text{cm}^2\\)` }),
    zahlSchritt({ id: 'h', titel: 'Körperhöhe', frage: 'Wie groß ist die Körperhöhe \\(h\\)?', felder: [f('h =', h, 'cm')], tipps: ['\\(V = G \\cdot h\\)', 'Stelle nach h um: teile das Volumen durch die Grundfläche.'], loesung: `\\(h = ${G * h} : ${G} = ${h}\\ \\text{cm}\\)` }),
  ] });
}

function rechteck(stufe) {
  const a = zufall(3, 8), b = zufall(2, 6), h = zufall(4, 10), G = a * b, U = 2 * (a + b);
  const sG = zahlSchritt({ id: 'g', titel: 'Grundfläche und Umfang', frage: 'Berechne Flächeninhalt \\(G\\) und Umfang \\(U\\) der Grundfläche.', felder: [G_(G), f('U =', U, 'cm')], tipps: ['Rechteck: \\(G = a \\cdot b\\), \\(U = 2 \\cdot (a+b)\\).'], loesung: `\\(G = ${G}\\ \\text{cm}^2\\), \\(U = ${U}\\ \\text{cm}\\)` });
  const sM = zahlSchritt({ id: 'm', titel: 'Mantel', frage: 'Berechne die Mantelfläche.', felder: [{ label: 'M =', soll: U * h, nach: '\\text{ cm}^2' }], tipps: ['Der Mantel ist abgerollt ein Rechteck mit den Seiten U und h.'], loesung: `\\(M = U \\cdot h = ${U} \\cdot ${h} = ${U * h}\\ \\text{cm}^2\\)` });
  if (stufe === 'leicht') {
    return folge({ text: `Ein Quader ist auch ein Prisma.${quadSk(a, b, h)}`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Grundfläche', frage: 'Die vordere Fläche ist die Grundfläche. Berechne sie.', felder: [G_(G)], tipps: ['Rechteck: Länge mal Breite.'], loesung: `\\(G = ${a} \\cdot ${b} = ${G}\\ \\text{cm}^2\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [V_(G * h)], tipps: ['\\(V = G \\cdot h\\)'], loesung: `\\(V = ${G} \\cdot ${h} = ${G * h}\\ \\text{cm}^3\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `Ein Prisma mit rechteckiger Grundfläche.${quadSk(a, b, h)}`, schritte: [sG, sM,
      zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche.', felder: [{ label: 'O =', soll: 2 * G + U * h, nach: '\\text{ cm}^2' }], tipps: ['Zwei Grundflächen plus Mantel.'], loesung: `\\(O = 2 \\cdot ${G} + ${U * h} = ${2 * G + U * h}\\ \\text{cm}^2\\)`, falsch: [{ werte: [G + U * h], hinweis: 'Es gibt zwei Grundflächen.' }] }),
    ] });
  }
  return folge({ text: `Ein Prisma mit der rechteckigen Grundfläche ${a} cm × ${b} cm hat die Mantelfläche ${U * h} cm².`, schritte: [
    zahlSchritt({ id: 'u', titel: 'Umfang', frage: 'Wie groß ist der Umfang der Grundfläche?', felder: [f('U =', U, 'cm')], tipps: ['\\(U = 2 \\cdot (a + b)\\)'], loesung: `\\(U = ${U}\\ \\text{cm}\\)` }),
    zahlSchritt({ id: 'h', titel: 'Körperhöhe', frage: 'Wie groß ist die Körperhöhe?', felder: [f('h =', h, 'cm')], tipps: ['\\(M = U \\cdot h\\)'], loesung: `\\(h = ${U * h} : ${U} = ${h}\\ \\text{cm}\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen.', felder: [V_(G * h)], tipps: ['\\(V = G \\cdot h\\)'], loesung: `\\(V = ${G} \\cdot ${h} = ${G * h}\\ \\text{cm}^3\\)` }),
  ] });
}

function komplett(stufe) {
  const [a, b, c] = wahl(stufe === 'leicht' ? PYTH.slice(0, 2) : PYTH), h = zufall(4, 12), G = (a * b) / 2, U = a + b + c, M = U * h;
  const sGV = zahlSchritt({ id: 'g', titel: 'Grundfläche und Volumen', frage: 'Berechne die Grundfläche und das Volumen.', felder: [G_(G), V_(G * h)], tipps: ['Die beiden kürzeren Seiten stehen senkrecht aufeinander.', '\\(V = G \\cdot h\\)'], loesung: `\\(G = \\frac{${a} \\cdot ${b}}{2} = ${G}\\), \\(V = ${G} \\cdot ${h} = ${G * h}\\)` });
  const sO = zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche.', felder: [{ label: 'O =', soll: 2 * G + M, nach: '\\text{ cm}^2' }], tipps: ['\\(O = 2 \\cdot G + U \\cdot h\\)'], loesung: `\\(O = 2 \\cdot ${G} + ${U} \\cdot ${h} = ${2 * G + M}\\ \\text{cm}^2\\)`, falsch: [{ werte: [G + M], hinweis: 'Es gibt zwei Grundflächen.' }] });
  if (stufe === 'leicht') {
    return folge({ text: `Ein Prisma mit rechtwinkligem Dreieck als Grundfläche und der Körperhöhe ${h} cm.${rechtSk(a, b, c, h)}`, schritte: [sGV,
      zahlSchritt({ id: 'm', titel: 'Mantel', frage: `Der Umfang der Grundfläche ist ${a} cm + ${b} cm + ${c} cm. Berechne die Mantelfläche.`, felder: [{ label: 'M =', soll: M, nach: '\\text{ cm}^2' }], tipps: ['Umfang mal Körperhöhe.'], loesung: `\\(M = ${U} \\cdot ${h} = ${M}\\ \\text{cm}^2\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: `Ein Prisma mit rechtwinkligem Dreieck als Grundfläche und der Körperhöhe ${h} cm.${rechtSk(a, b, c, h)}`, schritte: [sGV,
      zahlSchritt({ id: 'u', titel: 'Umfang der Grundfläche', frage: 'Berechne den Umfang der Grundfläche.', felder: [f('U =', U, 'cm')], tipps: ['Alle drei Seiten addieren.'], loesung: `\\(U = ${a} + ${b} + ${c} = ${U}\\ \\text{cm}\\)` }), sO,
    ] });
  }
  // Trapez als Grundfläche: Schenkel 5 (bzw. 10) zu Überstand 3 und Höhe 4 (bzw. 6 und 8)
  const k = wahl([1, 2]), ueber = 3 * k, th = 4 * k, s = 5 * k, c2 = zufall(3, 7), a2 = c2 + 2 * ueber, lang = zufall(10, 25);
  const G2 = ((a2 + c2) * th) / 2, U2 = a2 + c2 + 2 * s;
  const bild = prismaBild([[0, 0], [a2, 0], [a2 - ueber, th], [ueber, th]], lang, { kanten: { 0: `${a2} dm`, 1: `${s} dm`, 2: `${c2} dm` }, hoehe: { x: ueber, z: th, text: `${th} dm` }, lang: `${lang} dm` }, 'Liegendes Prisma mit gleichschenkligem Trapez als Grundfläche');
  return folge({ text: `Ein Wassertank hat die Form eines Prismas. Seine Grundfläche ist ein gleichschenkliges Trapez.${bild}`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Grundfläche', frage: 'Berechne den Flächeninhalt des Trapezes.', felder: [G_(G2, 'dm')], tipps: ['\\(G = \\frac{a + c}{2} \\cdot h\\)'], loesung: `\\(G = \\frac{${a2} + ${c2}}{2} \\cdot ${th} = ${dz(G2)}\\ \\text{dm}^2\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen in Litern', frage: 'Wie viele Liter fasst der Tank?', felder: [f('V =', G2 * lang, 'l')], tipps: ['Grundfläche mal Körperhöhe.', '\\(1\\text{ dm}^3 = 1\\text{ l}\\)'], loesung: `\\(V = ${dz(G2)} \\cdot ${lang} = ${G2 * lang}\\ \\text{dm}^3 = ${G2 * lang}\\ \\text{l}\\)` }),
    zahlSchritt({ id: 'm', titel: 'Mantelfläche', frage: 'Wie groß ist die ganze Mantelfläche des Prismas?', felder: [{ label: 'M =', soll: U2 * lang, nach: '\\text{ dm}^2' }], tipps: ['Umfang der Grundfläche mal Körperhöhe.', 'Das Trapez hat zwei gleich lange Schenkel.'], loesung: `\\(U = ${a2} + ${c2} + 2 \\cdot ${s} = ${U2},\\ M = ${U2} \\cdot ${lang} = ${U2 * lang}\\ \\text{dm}^2\\)` }),
  ] });
}

const GEN = { dreieck, rechteck, komplett };
export const arten = [
  { id: 'dreieck', titel: 'Dreiecksprisma: Volumen' },
  { id: 'rechteck', titel: 'Rechteckprisma: Oberfläche' },
  { id: 'komplett', titel: 'Volumen und Oberfläche' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}

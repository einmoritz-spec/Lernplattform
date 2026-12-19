// Trainer: Prisma – Grundfläche, Volumen, Oberfläche
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Prisma';
export const stufen = ['leicht', 'mittel', 'schwer'];
const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const g = 2 * zufall(2, 6), hd = zufall(2, 8), h = zufall(3, 12), G = (g * hd) / 2;
    return folge({ text: `Ein Prisma hat ein Dreieck als Grundfläche (Grundseite \\(${g}\\) cm, Höhe \\(${hd}\\) cm) und ist \\(${h}\\) cm hoch.`, tex: 'V = G \\cdot h', schritte: [
      zahlSchritt({ id: 'g', titel: 'Grundfläche', frage: 'Berechne die Dreiecksfläche in cm².', felder: [{ label: 'G =', soll: G }], tipps: ['\\(G = \\frac{g \\cdot h}{2}\\)'], loesung: `\\(\\frac{${g} \\cdot ${hd}}{2} = ${G}\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Berechne das Volumen in cm³.', felder: [{ label: 'V =', soll: G * h }], tipps: ['Grundfläche mal Körperhöhe.'], loesung: `\\(${G} \\cdot ${h} = ${G * h}\\ \\text{cm}^3\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(2, 8), b = zufall(2, 8), h = zufall(3, 10), G = a * b, U = 2 * (a + b);
    return folge({ text: `Ein Prisma hat ein Rechteck mit den Seiten \\(${a}\\) cm und \\(${b}\\) cm als Grundfläche und ist \\(${h}\\) cm hoch.`, tex: 'O = 2 \\cdot G + U \\cdot h', schritte: [
      zahlSchritt({ id: 'g', titel: 'Grundfläche und Umfang', frage: 'Berechne \\(G\\) (cm²) und \\(U\\) (cm).', felder: [{ label: 'G =', soll: G }, { label: 'U =', soll: U }], tipps: ['Rechteck: \\(G = a \\cdot b\\), \\(U = 2(a+b)\\).'], loesung: `\\(G = ${G}\\), \\(U = ${U}\\)` }),
      zahlSchritt({ id: 'm', titel: 'Mantel', frage: 'Berechne die Mantelfläche \\(M = U \\cdot h\\) in cm².', felder: [{ label: 'M =', soll: U * h }], tipps: ['Der Mantel besteht aus Rechtecken mit der Höhe \\(h\\).'], loesung: `\\(${U} \\cdot ${h} = ${U * h}\\)` }),
      zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche in cm².', felder: [{ label: 'O =', soll: 2 * G + U * h }], tipps: ['Zwei Grundflächen plus Mantel.'], loesung: `\\(2 \\cdot ${G} + ${U * h} = ${2 * G + U * h}\\)` }),
    ] });
  }
  const [a, b, c] = wahl(PYTH), h = zufall(4, 12), G = (a * b) / 2, U = a + b + c, M = U * h;
  return folge({ text: `Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck mit den Katheten \\(${a}\\) cm und \\(${b}\\) cm und der Hypotenuse \\(${c}\\) cm. Das Prisma ist \\(${h}\\) cm hoch.`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Grundfläche und Volumen', frage: 'Berechne \\(G\\) (cm²) und \\(V\\) (cm³).', felder: [{ label: 'G =', soll: G }, { label: 'V =', soll: G * h }], tipps: ['Dreieck: Hälfte von Kathete mal Kathete.'], loesung: `\\(G = \\frac{${a} \\cdot ${b}}{2} = ${G}\\), \\(V = ${G} \\cdot ${h} = ${G * h}\\)` }),
    zahlSchritt({ id: 'u', titel: 'Umfang der Grundfläche', frage: 'Berechne den Umfang \\(U\\) der Grundfläche in cm.', felder: [{ label: 'U =', soll: U }], tipps: ['Alle drei Seiten addieren.'], loesung: `\\(${a} + ${b} + ${c} = ${U}\\)` }),
    zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Berechne die Oberfläche in cm².', felder: [{ label: 'O =', soll: 2 * G + M }], tipps: ['\\(O = 2G + U \\cdot h\\)'], loesung: `\\(2 \\cdot ${G} + ${U} \\cdot ${h} = ${2 * G + M}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'dreieck', titel: 'Dreiecksprisma: Volumen' },
  { id: 'rechteck', titel: 'Rechteckprisma: Oberfläche' },
  { id: 'komplett', titel: 'Volumen und Oberfläche' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { dreieck: 'leicht', rechteck: 'mittel', komplett: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

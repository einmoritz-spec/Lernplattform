// Trainer: Strecke, Gerade, Halbgerade – parallel, senkrecht, Abstand
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Strecken, Geraden, Abstand';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;
const ART = [{ id: 's', text: 'Strecke' }, { id: 'h', text: 'Halbgerade (Strahl)' }, { id: 'g', text: 'Gerade' }];
const BEGRIFFE = [
  ['Sie hat einen Anfangs- und einen Endpunkt.', 's', 'Eine Strecke ist durch zwei Endpunkte begrenzt, z. B. \\(\\overline{AB}\\).'],
  ['Sie hat einen Anfangspunkt, aber kein Ende.', 'h', 'Eine Halbgerade beginnt in einem Punkt und geht in eine Richtung unendlich weiter.'],
  ['Sie hat weder Anfang noch Ende.', 'g', 'Eine Gerade ist in beide Richtungen unbegrenzt.'],
  ['Man kann ihre Länge messen.', 's', 'Nur Strecken haben eine Länge.'],
  ['Ein Lichtstrahl einer Taschenlampe.', 'h', 'Er startet an der Lampe und geht in eine Richtung.'],
];
const PAR = [{ id: 'p', text: 'parallel' }, { id: 's', text: 'senkrecht' }, { id: 'w', text: 'weder noch' }];
const g = (pts, farbe) => ({ punkte: pts, farbe: FARBEN[farbe], fuellen: false, breite: 2.6 });

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = zufall(3, 6);
    return folge({ text: 'Strecke, Halbgerade oder Gerade?', schritte: [
      ...mischen(BEGRIFFE).slice(0, 2).map(([f, s, l], i) => auswahlSchritt({ id: `b${i}`, titel: 'Begriff', frage: f, optionen: ART, soll: s, tipps: ['Zähle die Begrenzungspunkte: zwei, einer oder keiner.'], loesung: l })),
      zahlSchritt({ id: 'n', titel: 'Verbindungsstrecken', frage: `Wie viele Strecken kann man zwischen ${n} Punkten zeichnen, wenn jeder Punkt mit jedem verbunden wird (keine drei Punkte auf einer Linie)?`, felder: [{ label: '\\text{Anzahl} =', soll: (n * (n - 1)) / 2 }], tipps: ['Jeder Punkt hat \\(n - 1\\) Verbindungen, aber jede Strecke wird dabei doppelt gezählt.'], loesung: `\\(\\frac{${n} \\cdot ${n - 1}}{2} = ${(n * (n - 1)) / 2}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const typ = wahl(['p', 's', 'w']), d = wahl([[1, 2], [2, 1], [1, -2], [2, -1], [1, 1], [1, -1], [3, 1], [1, 3]]);
    const A = [zufall(-6, -1), zufall(-5, 1)], B = [A[0] + d[0] * 2, A[1] + d[1] * 2];
    const e = typ === 'p' ? d : typ === 's' ? [-d[1], d[0]] : wahl([[d[0] + 1, d[1]], [d[0], d[1] + 1], [d[1], d[0] + 2]]);
    const C = [zufall(0, 3), zufall(-3, 2)], D = [C[0] + e[0] * 2, C[1] + e[1] * 2];
    return folge({ text: 'Untersuche die Strecken \\(\\overline{AB}\\) und \\(\\overline{CD}\\).', tex: `${P('A', A)},\\ ${P('B', B)},\\ ${P('C', C)},\\ ${P('D', D)}`,
      grafik: { funktionen: [], polygone: [g([A, B], 0), g([C, D], 1)], punkte: [A, B, C, D].map(([x, y], i) => ({ x, y, farbe: FARBEN[i < 2 ? 0 : 1], r: 4.5, label: 'ABCD'[i] })), mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 14 } }, schritte: [
        zahlSchritt({ id: 'r', titel: 'Richtung', frage: 'Wie viele Kästchen geht es von \\(C\\) nach \\(D\\) nach rechts und nach oben?', felder: [{ label: '\\text{rechts} =', soll: D[0] - C[0] }, { label: '\\text{oben} =', soll: D[1] - C[1] }], tipps: ['Nach links bzw. unten zählt negativ.'], loesung: `\\(${D[0] - C[0]}\\) nach rechts, \\(${D[1] - C[1]}\\) nach oben` }),
        auswahlSchritt({ id: 'l', titel: 'Lage', frage: 'Wie liegen die Strecken zueinander?', optionen: PAR, soll: typ, tipps: ['Parallel: gleiche Richtung (gleiches Verhältnis rechts : oben).', 'Senkrecht: „rechts“ und „oben“ vertauscht, eines davon mit Minus.'], loesung: { p: 'Gleiche Richtung – parallel.', s: 'Richtungen gedreht um 90° – senkrecht.', w: 'Weder gleiche Richtung noch um 90° gedreht.' }[typ] }),
      ] });
  }
  const senk = Math.random() < 0.5, k = zufall(-3, 3), Pp = senk ? [zufall(-6, 6), k + wahl([-1, 1]) * zufall(2, 5)] : [k + wahl([-1, 1]) * zufall(2, 5), zufall(-5, 5)];
  const lin = senk ? [[-40, k], [40, k]] : [[k, -40], [k, 40]], abst = senk ? Math.abs(Pp[1] - k) : Math.abs(Pp[0] - k), k2 = k + (k > 0 ? -1 : 1) * zufall(2, 4);
  const lin2 = senk ? [[-40, k2], [40, k2]] : [[k2, -40], [k2, 40]];
  return folge({ text: `Die Gerade \\(g\\) verläuft ${senk ? 'waagrecht' : 'senkrecht'} durch \\(${senk ? `y = ${k}` : `x = ${k}`}\\), die Gerade \\(h\\) parallel dazu durch \\(${senk ? `y = ${k2}` : `x = ${k2}`}\\).`, tex: P('P', Pp),
    grafik: { funktionen: [], polygone: [g(lin, 0), g(lin2, 2)], punkte: [{ x: Pp[0], y: Pp[1], farbe: FARBEN[1], r: 5, label: 'P' }], texte: [{ x: senk ? 6 : k + 0.4, y: senk ? k + 0.5 : 6, text: 'g', farbe: FARBEN[0] }, { x: senk ? 6 : k2 + 0.4, y: senk ? k2 + 0.5 : 6, text: 'h', farbe: FARBEN[2] }], mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 14 } }, schritte: [
      zahlSchritt({ id: 'a', titel: 'Abstand Punkt–Gerade', frage: 'Wie groß ist der Abstand von \\(P\\) zu \\(g\\) (in Kästchen)?', felder: [{ label: 'd(P, g) =', soll: abst }], tipps: ['Der Abstand wird immer senkrecht zur Geraden gemessen – also auf dem kürzesten Weg.'], loesung: `\\(d = |${senk ? Pp[1] : Pp[0]} - ${k < 0 ? `(${k})` : k}| = ${abst}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Abstand paralleler Geraden', frage: 'Wie groß ist der Abstand der Geraden \\(g\\) und \\(h\\)?', felder: [{ label: 'd(g, h) =', soll: Math.abs(k2 - k) }], tipps: ['Parallele Geraden haben überall denselben Abstand.'], loesung: `\\(|${k2} - ${k < 0 ? `(${k})` : k}| = ${Math.abs(k2 - k)}\\)` }),
    ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'begriffe', titel: 'Strecke, Halbgerade, Gerade' },
  { id: 'lage', titel: 'Parallel oder senkrecht' },
  { id: 'abstand', titel: 'Abstände' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { begriffe: 'leicht', lage: 'mittel', abstand: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

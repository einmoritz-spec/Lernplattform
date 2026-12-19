// Trainer: Schnittpunkte von Parabel und Gerade – gleichsetzen, lösen, Anzahl der Schnittpunkte

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Parabel und Gerade';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const fk = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));
const quad = (a, b, c) => `${fk(a)}x^2${b ? ` ${vz(b).replace(/(\d+)/, (m) => (m === '1' ? '' : m))}x` : ''}${c ? ` ${vz(c)}` : ''}`;
const lin = (m, n) => (m ? `${fk(m)}x${n ? ` ${vz(n)}` : ''}` : `${n}`);

function aufgabe(stufe, art) {
  const a = stufe === 'schwer' ? wahl([2, -1, -2, 3]) : wahl([1, 1, -1]);
  const fall = art === 'schnitt' ? 'zwei' : art === 'tangente' ? 'eins' : art === 'lage' ? wahl(['zwei', 'eins', 'keine', 'keine']) : stufe === 'leicht' ? 'zwei' : wahl(['zwei', 'zwei', 'eins', 'keine']);
  let x1 = zufall(-4, 3), x2 = fall === 'eins' ? x1 : x1 + zufall(1, 4);
  if (fall === 'zwei' && x1 === x2) x2++;
  // Differenz f - g = a(x - x1)(x - x2) (bei 'keine': a((x - h)^2 + 1))
  let B = -a * (x1 + x2), C = a * x1 * x2;
  if (fall === 'keine') { const h = zufall(-3, 3); B = -2 * a * h; C = a * (h * h + zufall(1, 3)); }
  const b = zufall(-4, 4), c = zufall(-5, 5), m = b - B, n = c - C;
  const f = (x) => a * x * x + b * x + c, g = (x) => m * x + n;
  const D = B * B - 4 * a * C;
  const pkt = fall === 'keine' ? [] : [...new Set([x1, x2])].map((x) => ({ x, y: g(x) }));
  const mitte = pkt.length ? { x: pkt.reduce((s, p) => s + p.x, 0) / pkt.length, y: pkt.reduce((s, p) => s + p.y, 0) / pkt.length } : { x: 0, y: 0 };
  const schritte = [
    zahlSchritt({ id: 'gl', titel: 'Gleichsetzen', frage: `Setze \\(f(x) = g(x)\\) und bringe alles auf eine Seite: \\(${a === 1 ? '' : 'a'}x^2 + Bx + C = 0\\)${a === 1 ? '' : ' (mit \\(a\\) als Vorfaktor)'}. Wie lauten \\(B\\) und \\(C\\)?`, felder: [{ label: 'B =', soll: B }, { label: 'C =', soll: C }], tipps: ['\\(f(x) - g(x) = 0\\): gleiche Potenzen von \\(x\\) zusammenfassen.'], loesung: `\\(${quad(a, B, C)} = 0\\)` }),
    auswahlSchritt({ id: 'anz', titel: 'Anzahl der Schnittpunkte', frage: 'Wie viele Schnittpunkte gibt es? (Diskriminante \\(D = B^2 - 4aC\\))', optionen: [{ id: 'zwei', text: 'zwei (D > 0)' }, { id: 'eins', text: 'einen (D = 0, Berührpunkt)' }, { id: 'keine', text: 'keinen (D < 0)' }], soll: fall, tipps: ['Unter der Wurzel steht \\(D = B^2 - 4aC\\).'], loesung: `\\(D = ${B}^2 - 4 \\cdot ${a} \\cdot ${C < 0 ? `(${C})` : C} = ${D}\\)` }),
  ];
  if (fall !== 'keine') {
    schritte.push(zahlSchritt({ id: 'x', titel: 'x-Werte', frage: fall === 'zwei' ? 'Löse die Gleichung (kleinere Lösung zuerst).' : 'Löse die Gleichung (doppelte Lösung).', felder: fall === 'zwei' ? [{ label: 'x_1 =', soll: Math.min(x1, x2) }, { label: 'x_2 =', soll: Math.max(x1, x2) }] : [{ label: 'x =', soll: x1 }], tipps: ['pq-Formel (nach Teilen durch \\(a\\)) oder Ausklammern bzw. Wurzelziehen.'], loesung: fall === 'zwei' ? `\\(x_1 = ${Math.min(x1, x2)},\\ x_2 = ${Math.max(x1, x2)}\\)` : `\\(x = ${x1}\\)` }));
    const xs = [...new Set([x1, x2])].sort((p, q) => p - q);
    schritte.push(zahlSchritt({ id: 'y', titel: 'y-Werte', frage: 'Setze die x-Werte in \\(g\\) ein (einfachere Gleichung).', felder: xs.map((x, i) => ({ label: `y_${xs.length > 1 ? i + 1 : ''} =`.replace('y_ =', 'y ='), soll: g(x) })), tipps: [`\\(g(x) = ${lin(m, n)}\\)`], loesung: `${xs.map((x) => `\\(S(${x} \\mid ${g(x)})\\)`).join(', ')}` }));
  }
  // Die Schnittpunkte werden erst nach dem letzten Schritt markiert (sonst verraten sie die Lösung).
  const letzte = schritte[schritte.length - 1].id;
  return folge({ text: 'Bestimme die Schnittpunkte der Parabel \\(f\\) mit der Geraden \\(g\\).', tex: [`f(x) = ${quad(a, b, c)}`, `g(x) = ${lin(m, n)}`], grafik: { funktionen: [{ f, farbe: FARBEN[0] }, { f: g, farbe: FARBEN[1] }], punkte: [], mitte, einheiten: { x: 16, y: 16 } }, schritte, grafikNach: (sid) => (sid === letzte && pkt.length ? { punkte: pkt.map((p) => ({ ...p, farbe: '#111827', r: 5 })) } : null) });
}

export const arten = [
  { id: 'schnitt', titel: 'Zwei Schnittpunkte berechnen' },
  { id: 'lage', titel: 'Lage untersuchen (Diskriminante)' },
  { id: 'tangente', titel: 'Gerade berührt die Parabel' },
];
export const neueAufgabe = (stufe, art) => aufgabe(stufe, art === 'mix' ? wahl(arten).id : art);

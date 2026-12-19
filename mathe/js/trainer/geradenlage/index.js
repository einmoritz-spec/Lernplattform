// Trainer: Punkte und Geraden – Punktprobe, parallele und senkrechte Gerade
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, fak, vz } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Punkt und Gerade';
export const stufen = ['leicht', 'mittel', 'schwer'];
const g = (m, b) => `y = ${fak(m)}x${b === 0 ? '' : vz(b)}`;
const PJ = [{ id: 'j', text: 'ja, \\(P\\) liegt auf \\(g\\)' }, { id: 'n', text: 'nein' }];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const m = nichtNull(-4, 4), b = zufall(-6, 6), px = zufall(-4, 5), auf = Math.random() < 0.5;
    const yg = m * px + b, py = auf ? yg : yg + nichtNull(-3, 3);
    return folge({ text: 'Liegt der Punkt \\(P\\) auf der Geraden \\(g\\)?', tex: `g:\\ ${g(m, b)},\\qquad P(${px}\\mid ${py})`, schritte: [
      zahlSchritt({ id: 'y', titel: 'y-Wert der Geraden', frage: `Setze \\(x = ${px}\\) in die Geradengleichung ein.`, felder: [{ label: `g(${px}) =`, soll: yg }], tipps: ['x-Koordinate von \\(P\\) einsetzen.'], loesung: `\\(${m} \\cdot ${px < 0 ? `(${px})` : px} ${vz(b)} = ${yg}\\)` }),
      auswahlSchritt({ id: 'j', titel: 'Punktprobe', frage: 'Stimmt der Wert mit der y-Koordinate von \\(P\\) überein?', optionen: PJ, soll: auf ? 'j' : 'n', tipps: [`Vergleiche \\(${yg}\\) mit \\(${py}\\).`], loesung: auf ? `\\(${yg} = ${py}\\) – \\(P\\) liegt auf \\(g\\).` : `\\(${yg} \\neq ${py}\\) – \\(P\\) liegt nicht auf \\(g\\).` }),
    ] });
  }
  if (stufe === 'mittel') {
    const m = wahl([-3, -2, -1, 1, 2, 3, 0.5, -0.5]), b = zufall(-5, 5), px = zufall(-4, 5), py = zufall(-6, 7), bn = py - m * px;
    return folge({ text: 'Bestimme die Gleichung der Parallelen zu \\(g\\) durch \\(P\\).', tex: `g:\\ ${g(m, b)},\\qquad P(${px}\\mid ${py})`, schritte: [
      zahlSchritt({ id: 'm', titel: 'Steigung', frage: 'Welche Steigung hat die Parallele?', felder: [{ label: 'm =', soll: m }], tipps: ['Parallele Geraden haben dieselbe Steigung.'], loesung: `\\(m = ${m}\\)` }),
      zahlSchritt({ id: 'b', titel: 'y-Achsenabschnitt', frage: 'Setze \\(P\\) ein und bestimme \\(b\\).', felder: [{ label: 'b =', soll: bn }], tipps: [`\\(${py} = ${m} \\cdot ${px < 0 ? `(${px})` : px} + b\\)`], loesung: `\\(b = ${py} - ${m} \\cdot ${px < 0 ? `(${px})` : px} = ${+bn.toFixed(2)}\\) → \\(${g(m, +bn.toFixed(2))}\\)` }),
    ] });
  }
  const m = wahl([-5, -4, -2, -1, 1, 2, 4, 5, 0.5, -0.5]), px = zufall(-4, 5), py = zufall(-6, 7);
  const mn = -1 / m, bn = py - mn * px;
  return folge({ text: 'Bestimme die Gleichung der Senkrechten zu \\(g\\) durch \\(P\\).', tex: `g:\\ ${g(m, zufall(-5, 5))},\\qquad P(${px}\\mid ${py})`.replace(/g:.*?,\\qquad/, (x) => x), schritte: [
    zahlSchritt({ id: 'm', titel: 'Steigung der Senkrechten', frage: 'Welche Steigung hat die Senkrechte?', felder: [{ label: 'm_2 =', soll: mn }], tipps: ['Senkrechte Geraden: \\(m_1 \\cdot m_2 = -1\\).'], loesung: `\\(m_2 = -\\frac{1}{${m}} = ${+mn.toFixed(3)}\\)` }),
    zahlSchritt({ id: 'b', titel: 'y-Achsenabschnitt', frage: 'Setze \\(P\\) ein und bestimme \\(b\\).', felder: [{ label: 'b =', soll: bn }], tipps: [`\\(${py} = ${+mn.toFixed(3)} \\cdot ${px < 0 ? `(${px})` : px} + b\\)`], loesung: `\\(b = ${+bn.toFixed(3)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'punktprobe', titel: 'Punktprobe' },
  { id: 'parallele', titel: 'Parallele durch einen Punkt' },
  { id: 'senkrechte', titel: 'Senkrechte durch einen Punkt' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { punktprobe: 'leicht', parallele: 'mittel', senkrechte: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

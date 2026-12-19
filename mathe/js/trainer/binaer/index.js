// Trainer: Binärsystem (Zweiersystem)
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Binärzahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const bin = (n) => n.toString(2);
const lang = (b) => b.split('').map((c, i) => [c, b.length - 1 - i]).filter(([c]) => c === '1').map(([, p]) => `2^{${p}}`).join(' + ');

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = zufall(5, 47), b = bin(n);
    const lampen = wahl([true, false]);
    return folge({ text: lampen ? `Eine Reihe aus ${b.length} Lampen zeigt eine Binärzahl: an = 1, aus = 0. Von links nach rechts: ${b.split('').map((c) => (c === '1' ? 'an' : 'aus')).join(', ')}. Welche Zahl ist das?` : 'Wandle die Binärzahl ins Dezimalsystem um.', tex: lampen ? null : `${b}_2`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Stellenwerte', frage: 'Welche Wertigkeit hat die erste (linke) Stelle?', felder: [{ label: '\\text{erste Stelle} =', soll: 2 ** (b.length - 1) }], tipps: ['Von rechts: 1, 2, 4, 8, 16, …'], loesung: `${b.length} Stellen, vorn steht \\(2^{${b.length - 1}} = ${2 ** (b.length - 1)}\\).` }),
      zahlSchritt({ id: 'd', titel: 'Dezimalzahl', frage: 'Welche Dezimalzahl ist das?', felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: ['Die Werte der Stellen mit einer 1 addieren.'], loesung: `\\(${lang(b)} = ${n}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = zufall(20, 120), b = bin(n);
    const gross = 2 ** (b.length - 1);
    return folge({ text: `Wandle \\(${n}\\) ins Binärsystem um (nur die Ziffern 0 und 1).`, schritte: [
      zahlSchritt({ id: 'g', titel: 'Größte Zweierpotenz', frage: `Welche ist die größte Zweierpotenz, die in \\(${n}\\) passt?`, felder: [{ label: '2^k =', soll: gross }], tipps: ['1, 2, 4, 8, 16, 32, 64, 128 …'], loesung: `\\(${gross} \\le ${n} \\lt ${gross * 2}\\)` }),
      zahlSchritt({ id: 'b', titel: 'Binärzahl', frage: 'Schreibe die Binärzahl (z. B. 101101).', felder: [{ label: '\\text{binär} =', soll: Number(b) }], tipps: ['Für jede Zweierpotenz von groß nach klein: passt sie noch hinein (1) oder nicht (0)?'], loesung: `\\(${n} = ${lang(b)}\\) → \\(${b}_2\\)` }),
    ] });
  }
  const x = zufall(5, 30), y = zufall(5, 30), s = x + y;
  return folge({ text: 'Addiere die Binärzahlen.', tex: `${bin(x)}_2 + ${bin(y)}_2`, schritte: [
    zahlSchritt({ id: 'd', titel: 'In Dezimalzahlen', frage: 'Gib beide Zahlen dezimal an.', felder: [{ label: '\\text{erste} =', soll: x }, { label: '\\text{zweite} =', soll: y }], tipps: ['Stellenwerte 1, 2, 4, 8, 16 …'], loesung: `${bin(x)}₂ = ${x}, ${bin(y)}₂ = ${y}` }),
    zahlSchritt({ id: 's', titel: 'Summe', frage: 'Wie groß ist die Summe dezimal?', felder: [{ label: '\\text{Summe} =', soll: s }], tipps: ['Normal addieren.'], loesung: `\\(${x} + ${y} = ${s}\\)` }),
    zahlSchritt({ id: 'b', titel: 'Summe binär', frage: 'Schreibe die Summe als Binärzahl.', felder: [{ label: '\\text{binär} =', soll: Number(bin(s)) }], tipps: ['Zweierpotenzen von groß nach klein abziehen.'], loesung: `\\(${s} = ${lang(bin(s))}\\) → \\(${bin(s)}_2\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'lesen', titel: 'Binärzahlen lesen' },
  { id: 'umwandeln', titel: 'Ins Binärsystem umwandeln' },
  { id: 'addieren', titel: 'Binärzahlen addieren' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { lesen: 'leicht', umwandeln: 'mittel', addieren: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

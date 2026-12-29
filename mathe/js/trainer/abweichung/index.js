// Trainer (Realschule 9): arithmetisches Mittel, Median, Spannweite und Abweichung vom Mittelwert
import { wahl, zufall, mischen, dezTex, dezText } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Kenngrößen und Abweichung';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'kenn', titel: 'Mittelwert, Median, Spannweite' },
  { id: 'abweichung', titel: 'Abweichung vom Mittelwert' },
  { id: 'vergleich', titel: 'Zwei Datenreihen vergleichen' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { kenn, abweichung, vergleich }[art](stufe);
}

const z = (v) => dezTex(v, 2);
const zs = (o) => zahlSchritt({ tol: 0.006, ...o });
const sum = (l) => l.reduce((a, b) => a + b, 0), mit = (l) => sum(l) / l.length;
const sort = (l) => [...l].sort((a, b) => a - b);
const med = (l) => { const s = sort(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const mad = (l) => sum(l.map((x) => Math.abs(x - mit(l)))) / l.length;
const zeig = (l) => l.map(z).join(';\\ ');
const THEMA = [['Lauras Zeiten für den Schulweg (in Minuten)', 12, 25, 'Minuten'], ['Punkte im Handballtraining', 5, 20, 'Punkte'], ['Tageshöchsttemperaturen einer Woche (in °C)', 8, 24, '°C'], ['Einnahmen eines Standes pro Stunde (in €)', 20, 60, '€'], ['Weiten beim Kugelstoßen (in Dezimeter)', 60, 90, 'dm']];
// n verschiedene ganze Zahlen, deren Mittelwert eine ganze Zahl ist
function daten(n, u, o, ganz = true) { let l; do { l = Array.from({ length: n }, () => zufall(u, o)); } while (new Set(l).size < n - 1 || (ganz ? sum(l) % n : (100 * sum(l)) % n) || med(l) === mit(l)); return l; }

const mittelS = (l, name = '\\bar{x}') => zs({ id: 'm', titel: 'Arithmetisches Mittel', frage: 'Berechne das arithmetische Mittel.', felder: [{ label: `${name} =`, soll: mit(l) }], tipps: ['Alle Werte addieren, dann durch die Anzahl teilen.', `Die Summe ist \\(${z(sum(l))}\\).`], loesung: `\\(${name} = ${z(sum(l))} : ${l.length} = ${z(mit(l))}\\)` });
function kenn(stufe) {
  const [text, u, o] = wahl(THEMA), n = { leicht: 5, mittel: 6, schwer: 8 }[stufe], l = daten(n, u, o, stufe !== 'schwer');
  const s = sort(l);
  const M = zs({ id: 'd', titel: 'Median', frage: 'Bestimme den Median.', felder: [{ label: '\\tilde{x} =', soll: med(l) }], tipps: ['Ordne die Werte zuerst der Größe nach.', n % 2 ? 'Der Median ist der Wert in der Mitte.' : 'Bei gerader Anzahl: Mittelwert der beiden mittleren Werte.'], loesung: `Geordnet: \\(${zeig(s)}\\). Median: \\(${z(med(l))}\\)` });
  const W = zs({ id: 'w', titel: 'Spannweite', frage: 'Wie groß ist die Spannweite?', felder: [{ label: 'w =', soll: s.at(-1) - s[0] }], tipps: ['Größter minus kleinster Wert.'], loesung: `\\(${s.at(-1)} - ${s[0]} = ${s.at(-1) - s[0]}\\)` });
  const neu = zufall(o + 5, o + 40);
  const A = auswahlSchritt({ id: 'a', titel: 'Ausreißer', frage: `Ein weiterer Wert kommt dazu: ${neu * 3}. Welche Kenngröße ändert sich weniger?`, optionen: [{ id: 'm', text: 'das arithmetische Mittel' }, { id: 'd', text: 'der Median' }], soll: 'd', tipps: ['Der Median hängt nur von der Reihenfolge ab, nicht davon, wie groß der größte Wert ist.'], loesung: 'Der Median. Ein Ausreißer verschiebt vor allem das arithmetische Mittel.' });
  return folge({ text: `${text}:`, tex: zeig(l), schritte: { leicht: [mittelS(l), W], mittel: [mittelS(l), M, W], schwer: [mittelS(l), M, W, A] }[stufe] });
}

function abweichung(stufe) {
  const [text, u, o, e] = wahl(THEMA), n = stufe === 'leicht' ? 4 : 5;
  let l; do l = daten(n, u, o); while (stufe !== 'leicht' && (mad(l) * 10) % 1 > 1e-9);
  const m = mit(l), i = zufall(0, n - 1), d = l.map((x) => Math.abs(x - m));
  const eine = zs({ id: 'e', titel: 'Abweichung', frage: `Um wie viel weicht der Wert ${dezText(l[i])} vom Mittelwert ab (ohne Vorzeichen)?`, felder: [{ label: 'd =', soll: d[i] }], tipps: ['Größerer Wert minus kleinerer Wert.'], loesung: `\\(|${l[i]} - ${z(m)}| = ${z(d[i])}\\) ${e}` });
  const alle = zs({ id: 'a', titel: 'Alle Abweichungen', frage: 'Bestimme für jeden Wert die absolute Abweichung vom Mittelwert.', felder: l.map((x, k) => ({ label: `\\text{${x}:}`, soll: d[k] })), tipps: ['Abstand zum Mittelwert, immer ohne Minuszeichen.'], loesung: `\\(${zeig(d)}\\)` });
  const mittlere = zs({ id: 'q', titel: 'Mittlere Abweichung', frage: 'Berechne den Mittelwert dieser Abweichungen (mittlere absolute Abweichung).', felder: [{ label: 'd =', soll: mad(l) }], tipps: ['Alle Abweichungen addieren und durch die Anzahl teilen.'], falsch: [{ werte: [0], hinweis: 'Rechne ohne Vorzeichen, sonst heben sich die Abweichungen auf.' }], loesung: `\\(${z(sum(d))} : ${n} = ${z(mad(l))}\\) ${e}` });
  const h = d.filter((x) => x <= mad(l) + 1e-9).length;
  const nah = zs({ id: 'h', titel: 'Beurteilen', frage: 'Wie viele Werte weichen höchstens so weit vom Mittelwert ab wie im Durchschnitt?', felder: [{ label: '\\text{Anzahl} =', soll: h }], tipps: [`Zähle alle Abweichungen, die nicht größer als \\(${z(mad(l))}\\) sind.`], loesung: `${h} von ${n} Werten` });
  return folge({ text: `${text}:`, tex: zeig(l), schritte: { leicht: [mittelS(l), eine], mittel: [mittelS(l), alle, mittlere], schwer: [mittelS(l), alle, mittlere, nah] }[stufe] });
}

function vergleich(stufe) {
  const m = zufall(10, 20), n = 5;
  const reihe = (s) => { let l; do { const a = Array.from({ length: 4 }, () => zufall(-s, s)); l = [...a, -sum(a)].map((x) => m + x); } while (l.some((x) => Math.abs(x - m) > s || x < 1) || new Set(l).size < 3 || (10 * mad(l)) % 1 > 1e-9 || mad(l) < s / 3); return mischen(l); };
  let A, B; do { A = reihe(2); B = reihe(7); if (Math.random() < 0.5) [A, B] = [B, A]; } while (Math.abs(mad(A) - mad(B)) < 1.5);
  const [N1, N2] = wahl([['Ben', 'Mira'], ['Lena', 'Yusuf'], ['Tom', 'Alina']]);
  const klein = mad(A) < mad(B) ? N1 : N2, sp = (l) => Math.max(...l) - Math.min(...l);
  const mm = zs({ id: 'm', titel: 'Mittelwerte', frage: 'Berechne beide Mittelwerte.', felder: [{ label: `\\text{${N1}:}`, soll: m }, { label: `\\text{${N2}:}`, soll: m }], tipps: ['Summe durch Anzahl.'], loesung: `Beide haben den Mittelwert \\(${m}\\).` });
  const ss = zs({ id: 's', titel: 'Spannweiten', frage: 'Berechne beide Spannweiten.', felder: [{ label: `\\text{${N1}:}`, soll: sp(A) }, { label: `\\text{${N2}:}`, soll: sp(B) }], tipps: ['Größter minus kleinster Wert.'], loesung: `${N1}: \\(${sp(A)}\\), ${N2}: \\(${sp(B)}\\)` });
  const dd = zs({ id: 'd', titel: 'Mittlere Abweichung', frage: 'Berechne für beide die mittlere absolute Abweichung vom Mittelwert.', felder: [{ label: `\\text{${N1}:}`, soll: mad(A) }, { label: `\\text{${N2}:}`, soll: mad(B) }], tipps: ['Abstände zum Mittelwert ohne Vorzeichen addieren, dann durch 5 teilen.'], loesung: `${N1}: \\(${z(mad(A))}\\), ${N2}: \\(${z(mad(B))}\\)` });
  const wer = auswahlSchritt({ id: 'w', titel: 'Beurteilen', frage: 'Wer trifft gleichmäßiger?', optionen: [{ id: N1, text: N1 }, { id: N2, text: N2 }], soll: klein, tipps: ['Bei wem liegen die Werte näher am Mittelwert?'], loesung: `${klein}: Die Werte liegen näher am Mittelwert.` });
  return folge({ text: `${N1} und ${N2} haben je ${n} Runden Korbwerfen gespielt. Die Zahlen zeigen die Treffer pro Runde.`, tex: [`\\text{${N1}:}\\quad ${zeig(A)}`, `\\text{${N2}:}\\quad ${zeig(B)}`], schritte: { leicht: [ss, wer], mittel: [mm, ss, wer], schwer: [mm, dd, wer] }[stufe] });
}

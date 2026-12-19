// Trainer: Große Zahlen – Stellenwerte, Runden, Ordnen, Überschlag

import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Große Zahlen und Runden';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const NAME = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Millionen'];
const rund = (n, s) => Math.round(n / s) * s;

function neueAufgabeStufe(stufe) {
  const stellen = stufe === 'leicht' ? 5 : stufe === 'mittel' ? 6 : 7;
  const n = zufall(10 ** (stellen - 1) + 1, 10 ** stellen - 1);
  const s = String(n);
  if (stufe === 'leicht') {
    const i = zufall(1, 4), ziffer = +s[s.length - 1 - i];
    const r = 10 ** zufall(2, 3);
    return folge({ text: 'Gegeben ist die Zahl', tex: fmt(n), schritte: [
      zahlSchritt({ id: 'z', titel: 'Stellenwert', frage: `Welche Ziffer steht an der ${NAME[i]}stelle?`, felder: [{ label: 'Ziffer =', soll: ziffer }], tipps: ['Von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender …'], loesung: `\\(${ziffer}\\)` }),
      zahlSchritt({ id: 'r', titel: 'Runden', frage: `Runde auf ${r === 100 ? 'Hunderter' : 'Tausender'}.`, felder: [{ label: '≈', soll: rund(n, r) }], tipps: ['Die Ziffer rechts neben der Rundungsstelle entscheidet: 0–4 abrunden, 5–9 aufrunden.'], loesung: `\\(${fmt(rund(n, r))}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const l = new Set(); while (l.size < 4) l.add(zufall(10 ** 4, 10 ** 6));
    const z = [...l], gr = Math.max(...z), kl = Math.min(...z);
    return folge({ text: 'Vergleiche die Zahlen.', tex: z.map(fmt).join(',\\quad '), schritte: [
      auswahlSchritt({ id: 'g', titel: 'Größte Zahl', frage: 'Welche Zahl ist die größte?', optionen: z.map((v) => ({ id: String(v), text: `\\(${fmt(v)}\\)` })), soll: String(gr), tipps: ['Zuerst die Anzahl der Stellen vergleichen, dann von links Ziffer für Ziffer.'], loesung: `\\(${fmt(gr)}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Unterschied', frage: 'Wie groß ist der Unterschied zwischen der größten und der kleinsten Zahl?', felder: [{ label: 'Unterschied =', soll: gr - kl }], tipps: ['Größte minus kleinste Zahl.'], loesung: `\\(${fmt(gr)} - ${fmt(kl)} = ${fmt(gr - kl)}\\)` }),
      zahlSchritt({ id: 'r', titel: 'Runden', frage: 'Runde die größte Zahl auf Zehntausender.', felder: [{ label: '≈', soll: rund(gr, 10000) }], tipps: ['Auf die Tausenderziffer schauen.'], loesung: `\\(${fmt(rund(gr, 10000))}\\)` }),
    ] });
  }
  const a = zufall(2, 9) * 100000 + zufall(1, 99) * 1000, b = zufall(1, 9) * 100000 + zufall(1, 99) * 1000, c = zufall(10, 99) * 1000;
  return folge({ text: 'Drei Städte haben diese Einwohnerzahlen.', tex: `${fmt(a)},\\quad ${fmt(b)},\\quad ${fmt(c)}`, schritte: [
    zahlSchritt({ id: 'u', titel: 'Überschlag', frage: 'Runde jede Zahl auf Hunderttausender und addiere (Überschlag).', felder: [{ label: '≈', soll: rund(a, 100000) + rund(b, 100000) + rund(c, 100000) }], tipps: ['Jede Zahl einzeln runden, dann addieren.'], loesung: `\\(${fmt(rund(a, 100000))} + ${fmt(rund(b, 100000))} + ${fmt(rund(c, 100000))} = ${fmt(rund(a, 100000) + rund(b, 100000) + rund(c, 100000))}\\)` }),
    zahlSchritt({ id: 's', titel: 'Genaue Summe', frage: 'Berechne die genaue Gesamtzahl.', felder: [{ label: 'Summe =', soll: a + b + c }], tipps: ['Schriftlich addieren, Stelle für Stelle.'], loesung: `\\(${fmt(a + b + c)}\\)` }),
    zahlSchritt({ id: 'm', titel: 'In Millionen', frage: 'Gib die Summe in Millionen an (eine Nachkommastelle).', felder: [{ label: '≈', soll: Math.round((a + b + c) / 100000) / 10, nach: '\\text{ Mio.}' }], tol: 0.051, tipps: ['1 Million = 1\\,000\\,000.'], loesung: `\\(\\approx ${String(Math.round((a + b + c) / 100000) / 10).replace('.', '{,}')}\\ \\text{Mio.}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'stellenwert', titel: 'Stellenwert und Runden' },
  { id: 'vergleichen', titel: 'Vergleichen' },
  { id: 'ueberschlag', titel: 'Überschlag und Summe' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { stellenwert: 'leicht', vergleichen: 'mittel', ueberschlag: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

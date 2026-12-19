// Trainer: Schriftlich rechnen – Überschlag, Ergebnis, Probe

import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Schriftlich rechnen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const r1 = (n) => { const l = String(n).length - 1; return Math.round(n / 10 ** l) * 10 ** l; };

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const plus = Math.random() < 0.5, a = zufall(1200, 8999), b = zufall(1200, plus ? 8999 : a - 100);
    const e = plus ? a + b : a - b, op = plus ? '+' : '-';
    return folge({ text: `Rechne schriftlich: \\(${fmt(a)} ${op} ${fmt(b)}\\)`, tex: null, schritte: [
      zahlSchritt({ id: 'u', titel: 'Überschlag', frage: `Runde beide Zahlen auf die erste Ziffer (\\(${fmt(r1(a))} ${op} ${fmt(r1(b))}\\)) und rechne.`, felder: [{ label: '≈', soll: plus ? r1(a) + r1(b) : r1(a) - r1(b) }], tipps: ['Nur die erste Ziffer behalten, Rest zu Nullen.'], loesung: `\\(${fmt(plus ? r1(a) + r1(b) : r1(a) - r1(b))}\\)` }),
      zahlSchritt({ id: 'e', titel: 'Ergebnis', frage: 'Berechne das genaue Ergebnis.', felder: [{ label: '=', soll: e }], tipps: [plus ? 'Stellenrichtig untereinander schreiben, von rechts addieren, Überträge beachten.' : 'Stellenrichtig untereinander, von rechts subtrahieren, bei Bedarf entbündeln (borgen).'], loesung: `\\(${fmt(e)}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Probe', frage: plus ? `Probe mit der Umkehraufgabe: \\(${fmt(e)} - ${fmt(b)}\\) = ?` : `Probe mit der Umkehraufgabe: \\(${fmt(e)} + ${fmt(b)}\\) = ?`, felder: [{ label: '=', soll: a }], tipps: ['Die Umkehraufgabe liefert die erste Zahl zurück.'], loesung: `\\(${fmt(a)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = zufall(120, 899), b = zufall(12, 89), e = a * b;
    return folge({ text: `Rechne schriftlich: \\(${a} \\cdot ${b}\\)`, tex: null, schritte: [
      zahlSchritt({ id: 'u', titel: 'Überschlag', frage: `Runde auf die erste Ziffer: \\(${r1(a)} \\cdot ${r1(b)}\\).`, felder: [{ label: '≈', soll: r1(a) * r1(b) }], tipps: ['Nullen am Ende zuerst weglassen und am Schluss wieder anhängen.'], loesung: `\\(${fmt(r1(a) * r1(b))}\\)` }),
      zahlSchritt({ id: 't', titel: 'Teilprodukte', frage: `Berechne die beiden Teilprodukte \\(${a} \\cdot ${Math.floor(b / 10) * 10}\\) und \\(${a} \\cdot ${b % 10}\\).`, felder: [{ label: `${a}·${Math.floor(b / 10) * 10} =`, soll: a * Math.floor(b / 10) * 10 }, { label: `${a}·${b % 10} =`, soll: a * (b % 10) }], tipps: ['Zerlege \\(b\\) in Zehner und Einer.'], loesung: `\\(${fmt(a * Math.floor(b / 10) * 10)}\\) und \\(${fmt(a * (b % 10))}\\)` }),
      zahlSchritt({ id: 'e', titel: 'Ergebnis', frage: 'Addiere die Teilprodukte.', felder: [{ label: '=', soll: e }], tipps: ['Beide Teilprodukte stellenrichtig addieren.'], loesung: `\\(${fmt(e)}\\)` }),
    ] });
  }
  const b = zufall(12, 49), q = zufall(120, 899), rest = zufall(1, b - 1), a = q * b + rest;
  return folge({ text: `Rechne schriftlich mit Rest: \\(${fmt(a)} : ${b}\\)`, tex: null, schritte: [
    zahlSchritt({ id: 'u', titel: 'Überschlag', frage: `Ungefähr: Wie oft passt \\(${b}\\) in \\(${fmt(a)}\\)? Runde \\(${fmt(a)}\\) auf Tausender und \\(${b}\\) auf Zehner, rechne dann (ganze Zahl abrunden).`, felder: [{ label: '≈', soll: Math.floor(Math.round(a / 1000) * 1000 / (Math.round(b / 10) * 10)) }], tol: 0.51, tipps: ['Beispiel: \\(8000 : 40 = 200\\).'], loesung: `\\(\\approx ${Math.floor(Math.round(a / 1000) * 1000 / (Math.round(b / 10) * 10))}\\)` }),
    zahlSchritt({ id: 'e', titel: 'Quotient und Rest', frage: 'Berechne das Ergebnis mit Rest.', felder: [{ label: 'Quotient =', soll: q }, { label: 'Rest =', soll: rest }], tipps: ['Schriftlich: schrittweise von links die Stellen herunterholen.'], loesung: `\\(${fmt(a)} : ${b} = ${q}\\ \\text{Rest}\\ ${rest}\\)` }),
    zahlSchritt({ id: 'p', titel: 'Probe', frage: `Probe: \\(${q} \\cdot ${b} + ${rest}\\) = ?`, felder: [{ label: '=', soll: a }], tipps: ['Quotient mal Teiler plus Rest ergibt die Ausgangszahl.'], loesung: `\\(${fmt(a)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'addieren', titel: 'Addieren und Subtrahieren' },
  { id: 'multiplizieren', titel: 'Multiplizieren' },
  { id: 'dividieren', titel: 'Dividieren mit Rest' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { addieren: 'leicht', multiplizieren: 'mittel', dividieren: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

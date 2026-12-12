// Textaufgaben: Wahrscheinlichkeit, Baumdiagramm, Erwartungswert im Alltag

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, zt, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

function tombola() {
  const n = wahl([200, 300, 500]), g = wahl([20, 30, 50]), h = wahl([2, 3, 5]);
  return { text: `Bei einer Tombola gibt es ${n} Lose, davon ${g} Gewinne, ${h} davon sind Hauptgewinne.`,
    teile: [
      Z({ titel: 'Gewinn', frage: 'Wie wahrscheinlich ist ein Gewinn mit einem Los?', felder: [{ label: 'P =', soll: g / n }], tol: 6e-4, tipps: ['günstige durch mögliche'], loesung: `\\(P = \\tfrac{${g}}{${n}} = ${zt(g / n, 3)}\\)` }),
      Z({ titel: 'Niete', frage: 'Wie wahrscheinlich ist eine Niete?', felder: [{ label: 'P =', soll: 1 - g / n }], tol: 6e-4, tipps: ['Gegenereignis'], loesung: `\\(1 - ${zt(g / n, 3)} = ${zt(1 - g / n, 3)}\\)` }),
      Z({ titel: 'Zwei Lose', frage: 'Jemand kauft zwei Lose. Wie wahrscheinlich sind zwei Nieten? (vier Nachkommastellen)', felder: [{ label: 'P \\approx', soll: ((n - g) / n) * ((n - g - 1) / (n - 1)) }], tol: 0.0006,
        tipps: ['Ohne Zurücklegen: 1. Pfadregel.'], loesung: `\\(\\tfrac{${n - g}}{${n}} \\cdot \\tfrac{${n - g - 1}}{${n - 1}} \\approx ${zt(((n - g) / n) * ((n - g - 1) / (n - 1)), 4)}\\)` }),
    ] };
}

function test() {
  const p = wahl([0.9, 0.8, 0.95]), q = wahl([0.7, 0.75, 0.85]);
  return { text: `Lea hat zwei Tests. Den Mathetest besteht sie mit ${zt(p * 100)} %, den Englischtest mit ${zt(q * 100)} % Wahrscheinlichkeit (unabhängig voneinander).`,
    teile: [
      Z({ titel: 'Beide bestanden', frage: 'Wie wahrscheinlich besteht sie beide?', felder: [{ label: 'P =', soll: p * q }], tol: 6e-4, tipps: ['Pfad multiplizieren.'], loesung: `\\(${zt(p)} \\cdot ${zt(q)} = ${zt(p * q, 4)}\\)` }),
      Z({ titel: 'Genau einer', frage: 'Wie wahrscheinlich besteht sie genau einen?', felder: [{ label: 'P =', soll: p * (1 - q) + (1 - p) * q }], tol: 6e-4, tipps: ['Zwei Pfade addieren (2. Pfadregel).'], loesung: `\\(${zt(p)} \\cdot ${zt(1 - q)} + ${zt(1 - p)} \\cdot ${zt(q)} = ${zt(p * (1 - q) + (1 - p) * q, 4)}\\)` }),
      Z({ titel: 'Mindestens einer', frage: 'Wie wahrscheinlich besteht sie mindestens einen?', felder: [{ label: 'P =', soll: 1 - (1 - p) * (1 - q) }], tol: 6e-4, tipps: ['Gegenereignis: keinen bestehen.'], loesung: `\\(1 - ${zt(1 - p)} \\cdot ${zt(1 - q)} = ${zt(1 - (1 - p) * (1 - q), 4)}\\)` }),
    ] };
}

function gluecksrad() {
  const n = wahl([8, 10, 12]), a = zufall(1, 2), b = zufall(2, 3), gA = wahl([5, 10]), gB = wahl([2, 3]), e = wahl([1, 2]);
  const E = (a * gA + b * gB) / n - e;
  const fair = (a * gA + b * gB) / n;
  return { text: `Ein Glücksrad hat ${n} gleich große Felder. Auf ${a} Feld${a > 1 ? 'ern' : ''} gewinnt man ${gA} €, auf ${b} Feldern ${gB} €, sonst nichts. Ein Spiel kostet ${e} €.`,
    teile: [
      Z({ titel: 'Erwartungswert', frage: 'Wie groß ist der zu erwartende Gewinn pro Spiel für den Spieler (Auszahlung minus Einsatz)? (zwei Nachkommastellen)', felder: [{ label: 'E(G) =', soll: E, nach: '\\text{ €}' }],
        tipps: ['\\(E = \\sum x_i \\cdot P(x_i)\\), dann den Einsatz abziehen.'], loesung: `\\(E = ${gA} \\cdot \\tfrac{${a}}{${n}} + ${gB} \\cdot \\tfrac{${b}}{${n}} - ${e} = ${zt(E)}\\text{ €}\\)` }),
      A({ titel: 'Lohnt es sich?', frage: 'Für wen ist das Spiel auf Dauer günstig?', optionen: [{ id: 'sp', text: 'für den Spieler' }, { id: 'be', text: 'für den Betreiber' }, { id: 'fair', text: 'es ist fair' }], soll: Math.abs(E) < 1e-9 ? 'fair' : E > 0 ? 'sp' : 'be',
        tipps: ['Vorzeichen des Erwartungswerts.'], loesung: E > 0 ? 'Der Spieler gewinnt im Mittel.' : E < 0 ? 'Der Betreiber verdient im Mittel.' : 'Fair.' }),
      Z({ titel: 'Fairer Einsatz', frage: 'Bei welchem Einsatz wäre das Spiel fair?', felder: [{ label: 'e =', soll: fair, nach: '\\text{ €}' }], tipps: ['Einsatz = erwartete Auszahlung.'], loesung: `\\(e = ${zt(fair)}\\text{ €}\\)` }),
    ] };
}

function krank() {
  const kr = wahl([0.01, 0.02, 0.05]), se = wahl([0.95, 0.98]), sp = wahl([0.9, 0.95]);
  const pos = kr * se + (1 - kr) * (1 - sp), pk = (kr * se) / pos;
  return { text: `${zt(kr * 100)} % der Bevölkerung haben eine bestimmte Krankheit. Ein Test erkennt Kranke mit ${zt(se * 100)} % Wahrscheinlichkeit; Gesunde werden mit ${zt(sp * 100)} % richtig als gesund erkannt.`,
    teile: [
      Z({ titel: 'Positives Ergebnis', frage: 'Mit welcher Wahrscheinlichkeit ist ein Test positiv? (vier Nachkommastellen)', felder: [{ label: 'P(T) \\approx', soll: pos }], tol: 0.0006, tipps: ['Zwei Pfade: krank und positiv, gesund und positiv.'], loesung: `\\(${zt(kr)} \\cdot ${zt(se)} + ${zt(1 - kr)} \\cdot ${zt(1 - sp)} \\approx ${zt(pos, 4)}\\)` }),
      Z({ titel: 'Wirklich krank?', frage: 'Der Test ist positiv. Wie wahrscheinlich ist die Person wirklich krank? (vier Nachkommastellen)', felder: [{ label: 'P_T(K) \\approx', soll: pk }], tol: 0.0006,
        tipps: ['\\(P_T(K) = \\dfrac{P(K \\cap T)}{P(T)}\\)'], loesung: `\\(\\dfrac{${zt(kr * se, 4)}}{${zt(pos, 4)}} \\approx ${zt(pk, 4)}\\) – überraschend klein!` }),
    ] };
}

const VORLAGEN = { leicht: [tombola, test], mittel: [test, gluecksrad, tombola], schwer: [krank, gluecksrad] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

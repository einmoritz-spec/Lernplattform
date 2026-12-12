// Textaufgaben: Binomialverteilung im Sachkontext

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
const B = (n, p, k) => C(n, k) * p ** k * (1 - p) ** (n - k);
const Fk = (n, p, k) => { let s = 0; for (let i = 0; i <= k; i++) s += B(n, p, i); return s; };

function multipleChoice() {
  const n = wahl([10, 12, 15]), m = wahl([3, 4]), k = Math.ceil(n / 2);
  const p = 1 / m;
  return { text: `Ein Test hat ${n} Fragen mit je ${m} Antworten, von denen genau eine richtig ist. Jemand rät bei allen Fragen.`,
    teile: [
      Z({ titel: 'Erwartung', frage: 'Wie viele richtige Antworten sind zu erwarten?', felder: [{ label: '\\mu =', soll: n * p }], tipps: ['\\(\\mu = n \\cdot p\\)'], loesung: `\\(\\mu = ${n} \\cdot \\tfrac{1}{${m}} = ${zt(n * p)}\\)` }),
      Z({ titel: 'Alles falsch', frage: 'Wie wahrscheinlich ist keine einzige richtige Antwort? (vier Nachkommastellen)', felder: [{ label: 'P(X = 0) \\approx', soll: B(n, p, 0) }], tol: 0.0006, tipps: [`\\(\\left(\\tfrac{${m - 1}}{${m}}\\right)^{${n}}\\)`], loesung: `\\(\\approx ${zt(B(n, p, 0), 4)}\\)` }),
      Z({ titel: 'Bestanden', frage: `Zum Bestehen braucht man mindestens ${k} richtige. Wie wahrscheinlich besteht man durch Raten? (vier Nachkommastellen)`, felder: [{ label: `P(X \\ge ${k}) \\approx`, soll: 1 - Fk(n, p, k - 1) }], tol: 0.0006,
        tipps: [`\\(1 - P(X \\le ${k - 1})\\)`], loesung: `\\(1 - P(X \\le ${k - 1}) \\approx ${zt(1 - Fk(n, p, k - 1), 4)}\\)` }),
    ] };
}

function qualitaet() {
  const p = wahl([0.02, 0.05, 0.1]), n = wahl([20, 50, 100]), k = zufall(1, 3);
  return { text: `Eine Maschine produziert mit ${zt(p * 100)} % Wahrscheinlichkeit ein fehlerhaftes Teil. Es werden ${n} Teile zufällig geprüft.`,
    teile: [
      Z({ titel: 'Genau k', frage: `Wie wahrscheinlich sind genau ${k} Teile fehlerhaft? (vier Nachkommastellen)`, felder: [{ label: `P(X = ${k}) \\approx`, soll: B(n, p, k) }], tol: 0.0006, tipps: [`\\(\\binom{${n}}{${k}} \\cdot ${zt(p)}^{${k}} \\cdot ${zt(1 - p)}^{${n - k}}\\)`], loesung: `\\(\\approx ${zt(B(n, p, k), 4)}\\)` }),
      Z({ titel: 'Höchstens k', frage: `Wie wahrscheinlich sind höchstens ${k} Teile fehlerhaft? (vier Nachkommastellen)`, felder: [{ label: `P(X \\le ${k}) \\approx`, soll: Fk(n, p, k) }], tol: 0.0006, tipps: ['Kumulierte Binomialverteilung.'], loesung: `\\(\\approx ${zt(Fk(n, p, k), 4)}\\)` }),
      Z({ titel: 'Mindestens eines', frage: 'Wie wahrscheinlich ist mindestens ein fehlerhaftes Teil? (vier Nachkommastellen)', felder: [{ label: 'P(X \\ge 1) \\approx', soll: 1 - B(n, p, 0) }], tol: 0.0006, tipps: ['Gegenereignis: kein fehlerhaftes Teil.'], loesung: `\\(1 - ${zt(1 - p)}^{${n}} \\approx ${zt(1 - B(n, p, 0), 4)}\\)` }),
    ] };
}

function strafstoss() {
  const p = wahl([0.7, 0.75, 0.8]), ziel = wahl([0.95, 0.99]);
  const nMin = Math.ceil(Math.log(1 - ziel) / Math.log(1 - p)), n = wahl([5, 8, 10]);
  return { text: `Eine Spielerin verwandelt Strafstöße mit ${zt(p * 100)} % Wahrscheinlichkeit.`,
    teile: [
      Z({ titel: 'Alle Treffer', frage: `Wie wahrscheinlich trifft sie bei ${n} Versuchen jedes Mal? (vier Nachkommastellen)`, felder: [{ label: 'P \\approx', soll: p ** n }], tol: 0.0006, tipps: [`\\(${zt(p)}^{${n}}\\)`], loesung: `\\(${zt(p)}^{${n}} \\approx ${zt(p ** n, 4)}\\)` }),
      Z({ titel: 'Standardabweichung', frage: `Berechne \\(\\sigma\\) der Trefferzahl bei ${n} Versuchen (zwei Nachkommastellen).`, felder: [{ label: '\\sigma \\approx', soll: Math.sqrt(n * p * (1 - p)) }], tipps: ['\\(\\sigma = \\sqrt{np(1-p)}\\)'], loesung: `\\(\\sigma = \\sqrt{${n} \\cdot ${zt(p)} \\cdot ${zt(1 - p)}} \\approx ${zt(Math.sqrt(n * p * (1 - p)))}\\)` }),
      Z({ titel: 'Mindestanzahl Versuche', frage: `Wie viele Versuche braucht sie mindestens, um mit mindestens ${zt(ziel * 100)} % Wahrscheinlichkeit wenigstens einmal zu treffen?`, felder: [{ label: 'n =', soll: nMin }],
        tipps: [`\\(1 - ${zt(1 - p)}^n \\ge ${zt(ziel)}\\)`, 'Logarithmieren, Ungleichheitszeichen umdrehen beim Teilen durch einen negativen Logarithmus.'], loesung: `\\(n \\ge \\dfrac{\\ln(${zt(1 - ziel)})}{\\ln(${zt(1 - p)})} \\approx ${zt(Math.log(1 - ziel) / Math.log(1 - p))} \\Rightarrow n = ${nMin}\\)` }),
    ] };
}

const VORLAGEN = { leicht: [multipleChoice, qualitaet], mittel: [qualitaet, multipleChoice, strafstoss], schwer: [strafstoss, qualitaet, multipleChoice] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

// Textaufgaben: Wahrscheinlichkeit, Baumdiagramm, Erwartungswert im Alltag

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fa = (soll, v, hinweis) => (Math.abs(v - soll) > 0.002 ? [{ werte: [v], hinweis }] : []);

function tombola() {
  const n = wahl([200, 300, 500]), g = wahl([20, 30, 50]), h = wahl([2, 3, 5]);
  return { text: `Bei einer Tombola gibt es ${n} Lose, davon ${g} Gewinne, ${h} davon sind Hauptgewinne.`,
    teile: [
      Z({ titel: 'Gewinn', frage: 'Wie wahrscheinlich ist ein Gewinn mit einem Los?', felder: [{ label: 'P =', soll: g / n }], tol: 6e-4, tipps: ['günstige durch mögliche', `Günstig sind die ${g} Gewinne, möglich sind alle ${n} Lose (nicht nur die Nieten).`], loesung: `\\(P = \\tfrac{${g}}{${n}} = ${zt(g / n, 3)}\\)`,
        falsch: [...fa(g / n, g / (n - g), 'Möglich sind alle Lose, nicht nur die Nieten: Der Nenner ist die Gesamtzahl der Lose.'), ...fa(g / n, h / n, 'Hauptgewinne sind nur ein Teil der Gewinne. Gefragt ist ein Gewinn irgendeiner Art.')] }),
      Z({ titel: 'Niete', frage: 'Wie wahrscheinlich ist eine Niete?', felder: [{ label: 'P =', soll: 1 - g / n }], tol: 6e-4, tipps: ['Gegenereignis', `Es gibt ${n} Lose. Wie viele davon sind Nieten? Oder: \\(1 - P(\\text{Gewinn})\\).`], loesung: `\\(1 - ${zt(g / n, 3)} = ${zt(1 - g / n, 3)}\\)`,
        falsch: [...fa(1 - g / n, g / n, 'Das ist die Gewinnwahrscheinlichkeit. Die Niete ist das Gegenereignis: \\(1 - P(\\text{Gewinn})\\).'), ...fa(1 - g / n, (n - g) / g, 'Der Nenner ist die Gesamtzahl der Lose, nicht die Zahl der Gewinne.')] }),
      Z({ titel: 'Zwei Lose', frage: 'Jemand kauft zwei Lose. Wie wahrscheinlich sind zwei Nieten? (vier Nachkommastellen)', felder: [{ label: 'P \\approx', soll: ((n - g) / n) * ((n - g - 1) / (n - 1)) }], tol: 0.00015,
        tipps: ['Ohne Zurücklegen: 1. Pfadregel.', `Erste Niete: \\(\\tfrac{${n - g}}{${n}}\\). Wie viele Nieten und wie viele Lose sind danach noch übrig? Dann multiplizieren.`],
        falsch: [...fa(((n - g) / n) * ((n - g - 1) / (n - 1)), (g / n) * ((g - 1) / (n - 1)), 'Das ist die Wahrscheinlichkeit für zwei Gewinne. Gesucht sind zwei Nieten.'), ...fa(((n - g) / n) * ((n - g - 1) / (n - 1)), ((n - g) / n) * ((n - g) / n), 'Das wäre mit Zurücklegen. Hier bleibt das erste Los weg: Danach sind nur noch \\(' + (n - 1) + '\\) Lose da, darunter \\(' + (n - g - 1) + '\\) Nieten.'), ...fa(((n - g) / n) * ((n - g - 1) / (n - 1)), 2 * ((n - g) / n), 'Bei „und“ wird entlang des Pfades multipliziert, nicht addiert.')], loesung: `\\(\\tfrac{${n - g}}{${n}} \\cdot \\tfrac{${n - g - 1}}{${n - 1}} \\approx ${zt(((n - g) / n) * ((n - g - 1) / (n - 1)), 4)}\\)` }),
    ] };
}

function test() {
  const p = wahl([0.9, 0.8, 0.95]), q = wahl([0.7, 0.75, 0.85]);
  return { text: `Lea hat zwei Tests. Den Mathetest besteht sie mit ${zt(p * 100)} %, den Englischtest mit ${zt(q * 100)} % Wahrscheinlichkeit (unabhängig voneinander).`,
    teile: [
      Z({ titel: 'Beide bestanden', frage: 'Wie wahrscheinlich besteht sie beide?', felder: [{ label: 'P =', soll: p * q }], tol: 6e-4, tipps: ['Pfad multiplizieren.', `Mathe: \\(${zt(p)}\\), Englisch: \\(${zt(q)}\\). „Beide“ heißt „und“: entlang des Pfades die Wahrscheinlichkeiten verrechnen.`], loesung: `\\(${zt(p)} \\cdot ${zt(q)} = ${zt(p * q, 4)}\\)`,
        falsch: [...fa(p * q, p + q, 'Bei „und“ (Pfad) wird multipliziert, nicht addiert – addiert wird nur bei verschiedenen Pfaden („oder“).'), ...fa(p * q, Math.min(p, q), 'Beide zu bestehen ist unwahrscheinlicher als jeder Test einzeln. Die Wahrscheinlichkeiten werden multipliziert.')] }),
      Z({ titel: 'Genau einer', frage: 'Wie wahrscheinlich besteht sie genau einen?', felder: [{ label: 'P =', soll: p * (1 - q) + (1 - p) * q }], tol: 6e-4, tipps: ['Zwei Pfade addieren (2. Pfadregel).', `Ein Pfad: Mathe bestanden, Englisch nicht: \\(${zt(p)} \\cdot ${zt(1 - q)}\\). Welcher zweite Pfad gehört dazu?`],
        falsch: [...fa(p * (1 - q) + (1 - p) * q, p * (1 - q), 'Das ist nur ein Pfad (Mathe ja, Englisch nein). „Genau einer“ umfasst auch Mathe nein, Englisch ja.'), ...fa(p * (1 - q) + (1 - p) * q, p * q, 'Das ist „beide bestanden“. Genau einer heißt: der eine ja, der andere nein, in beiden Reihenfolgen.'), ...fa(p * (1 - q) + (1 - p) * q, 1 - (1 - p) * (1 - q), 'Das ist „mindestens einer“, also auch beide. Bei „genau einer“ zählt der Pfad „beide bestanden“ nicht.')], loesung: `\\(${zt(p)} \\cdot ${zt(1 - q)} + ${zt(1 - p)} \\cdot ${zt(q)} = ${zt(p * (1 - q) + (1 - p) * q, 4)}\\)` }),
      Z({ titel: 'Mindestens einer', frage: 'Wie wahrscheinlich besteht sie mindestens einen?', felder: [{ label: 'P =', soll: 1 - (1 - p) * (1 - q) }], tol: 6e-4, tipps: ['Gegenereignis: keinen bestehen.', `Keinen bestehen: Mathe nicht (\\(${zt(1 - p)}\\)) und Englisch nicht (\\(${zt(1 - q)}\\)). Davon das Gegenereignis bilden.`],
        falsch: [...fa(1 - (1 - p) * (1 - q), (1 - p) * (1 - q), 'Das ist die Wahrscheinlichkeit, keinen zu bestehen. „Mindestens einer“ ist das Gegenereignis davon: \\(1 - \\ldots\\).'), ...fa(1 - (1 - p) * (1 - q), p + q, 'Addieren zählt den Fall „beide bestanden“ doppelt. Einfacher: Gegenereignis „keinen bestehen“.')], loesung: `\\(1 - ${zt(1 - p)} \\cdot ${zt(1 - q)} = ${zt(1 - (1 - p) * (1 - q), 4)}\\)` }),
    ] };
}

function gluecksrad() {
  const n = wahl([8, 10, 12]), a = zufall(1, 2), b = zufall(2, 3), gA = wahl([5, 10]), gB = wahl([2, 3]), e = wahl([1, 2]);
  const E = (a * gA + b * gB) / n - e;
  const fair = (a * gA + b * gB) / n;
  return { text: `Ein Glücksrad hat ${n} gleich große Felder. Auf ${a} Feld${a > 1 ? 'ern' : ''} gewinnt man ${gA} €, auf ${b} Feldern ${gB} €, sonst nichts. Ein Spiel kostet ${e} €.`,
    teile: [
      Z({ titel: 'Erwartungswert', frage: 'Wie groß ist der zu erwartende Gewinn pro Spiel für den Spieler (Auszahlung minus Einsatz)? (zwei Nachkommastellen)', felder: [{ label: 'E(G) =', soll: E, nach: '\\text{ €}' }],
        tipps: ['\\(E = \\sum x_i \\cdot P(x_i)\\), dann den Einsatz abziehen.', `Die Wahrscheinlichkeiten sind \\(\\tfrac{${a}}{${n}}\\) für ${gA} € und \\(\\tfrac{${b}}{${n}}\\) für ${gB} €. Jeden Gewinn damit gewichten, summieren und \\(${e}\\) € Einsatz abziehen.`],
        falsch: [...fa(E, fair, 'Das ist die erwartete Auszahlung. Der Einsatz muss noch abgezogen werden, da nach dem Gewinn für den Spieler gefragt ist.'), ...fa(E, gA + gB - e, 'Jeder Gewinn muss mit seiner Wahrscheinlichkeit gewichtet werden, nicht einfach addiert.'), ...fa(E, (a * gA + b * gB) / n + e, 'Der Einsatz wird vom Spieler bezahlt und verringert seinen Gewinn: abziehen, nicht addieren.')], loesung: `\\(E = ${gA} \\cdot \\tfrac{${a}}{${n}} + ${gB} \\cdot \\tfrac{${b}}{${n}} - ${e} = ${zt(E)}\\text{ €}\\)` }),
      A({ titel: 'Lohnt es sich?', frage: 'Für wen ist das Spiel auf Dauer günstig?', optionen: [{ id: 'sp', text: 'für den Spieler' }, { id: 'be', text: 'für den Betreiber' }, { id: 'fair', text: 'es ist fair' }], soll: Math.abs(E) < 1e-9 ? 'fair' : E > 0 ? 'sp' : 'be',
        tipps: ['Vorzeichen des Erwartungswerts.', 'Vergleiche den Erwartungswert aus a) mit 0: positiv bedeutet, der Spieler gewinnt im Mittel, negativ bedeutet, der Betreiber verdient, und bei 0 ist das Spiel fair.'],
        hinweise: E > 0 ? { be: 'Der Erwartungswert ist positiv: Der Spieler gewinnt im Mittel mehr, als er einsetzt.', fair: 'Fair wäre nur ein Erwartungswert von 0, hier ist er positiv.' } : E < 0 ? { sp: 'Der Erwartungswert ist negativ: Der Spieler verliert im Mittel, der Betreiber verdient.', fair: 'Fair wäre nur ein Erwartungswert von 0, hier ist er negativ.' } : { sp: 'Der Erwartungswert ist 0: Weder Spieler noch Betreiber gewinnen im Mittel.', be: 'Der Erwartungswert ist 0: Weder Spieler noch Betreiber gewinnen im Mittel.' }, loesung: E > 0 ? 'Der Spieler gewinnt im Mittel.' : E < 0 ? 'Der Betreiber verdient im Mittel.' : 'Fair.' }),
      Z({ titel: 'Fairer Einsatz', frage: 'Bei welchem Einsatz wäre das Spiel fair?', felder: [{ label: 'e =', soll: fair, nach: '\\text{ €}' }], tipps: ['Einsatz = erwartete Auszahlung.', `Berechne die erwartete Auszahlung ohne Einsatz: \\(${gA} \\cdot \\tfrac{${a}}{${n}} + ${gB} \\cdot \\tfrac{${b}}{${n}}\\). Fair ist das Spiel, wenn der Einsatz genau so groß ist.`],
        falsch: [...fa(fair, E, 'Das ist der erwartete Gewinn pro Spiel. Fair ist der Einsatz, bei dem dieser Gewinn 0 wird.'), ...fa(fair, e, 'Das ist der tatsächliche Einsatz. Gesucht ist der Einsatz, der den Erwartungswert auf 0 bringt.'), ...fa(fair, gA + gB, 'Die Gewinne müssen mit ihren Wahrscheinlichkeiten gewichtet werden, nicht einfach addiert.')], loesung: `\\(e = ${zt(fair)}\\text{ €}\\)` }),
    ] };
}

function krank() {
  const kr = wahl([0.01, 0.02, 0.05]), se = wahl([0.95, 0.98]), sp = wahl([0.9, 0.95]);
  const pos = kr * se + (1 - kr) * (1 - sp), pk = (kr * se) / pos;
  return { text: `${zt(kr * 100)} % der Bevölkerung haben eine bestimmte Krankheit. Ein Test erkennt Kranke mit ${zt(se * 100)} % Wahrscheinlichkeit; Gesunde werden mit ${zt(sp * 100)} % richtig als gesund erkannt.`,
    teile: [
      Z({ titel: 'Positives Ergebnis', frage: 'Mit welcher Wahrscheinlichkeit ist ein Test positiv? (vier Nachkommastellen)', felder: [{ label: 'P(T) \\approx', soll: pos }], tol: 0.0006, tipps: ['Zwei Pfade: krank und positiv, gesund und positiv.', `Pfad 1: krank (\\(${zt(kr)}\\)) und positiv (\\(${zt(se)}\\)). Welcher zweite Pfad führt zu „positiv“? Gesunde werden mit \\(${zt(1 - sp)}\\) fälschlich positiv getestet.`],
        falsch: [...fa(pos, kr * se, 'Das ist nur der Pfad „krank und positiv“. Auch Gesunde können positiv getestet werden (falsch positiv).'), ...fa(pos, (1 - kr) * (1 - sp), 'Das ist nur der Pfad „gesund und positiv“. Auch Kranke werden positiv getestet.'), ...fa(pos, se, 'Das ist nur der Anteil der Kranken, die positiv getestet werden. Positiv getestet werden auch Gesunde, und nur ein kleiner Teil ist krank.')], loesung: `\\(${zt(kr)} \\cdot ${zt(se)} + ${zt(1 - kr)} \\cdot ${zt(1 - sp)} \\approx ${zt(pos, 4)}\\)` }),
      Z({ titel: 'Wirklich krank?', frage: 'Der Test ist positiv. Wie wahrscheinlich ist die Person wirklich krank? (vier Nachkommastellen)', felder: [{ label: 'P_T(K) \\approx', soll: pk }], tol: 0.0006,
        tipps: ['\\(P_T(K) = \\dfrac{P(K \\cap T)}{P(T)}\\)', `Zähler: \\(P(K \\cap T) = ${zt(kr)} \\cdot ${zt(se)}\\). Nenner: das Ergebnis aus a).`],
        falsch: [...fa(pk, se, 'Das ist \\(P_K(T)\\), die Wahrscheinlichkeit für einen positiven Test bei Kranken. Gefragt ist umgekehrt: krank, wenn der Test positiv ist.'), ...fa(pk, kr * se, 'Das ist \\(P(K \\cap T)\\), der Zähler. Noch durch \\(P(T)\\) teilen.'), ...fa(pk, kr, 'Das ist der Anteil der Kranken vor dem Test. Der positive Test verändert die Wahrscheinlichkeit: bedingte Wahrscheinlichkeit berechnen.')], loesung: `\\(\\dfrac{${zt(kr * se, 4)}}{${zt(pos, 4)}} \\approx ${zt(pk, 4)}\\) – überraschend klein!` }),
    ] };
}

const VORLAGEN = { leicht: [tombola, test], mittel: [test, gluecksrad, tombola], schwer: [krank, gluecksrad] };
const KARTE = artenAusKarte([{ id: 'tombola', titel: 'Tombola', g: tombola }, { id: 'test', titel: 'Medizinischer Test', g: [test, krank] }, { id: 'gluecksrad', titel: 'Glücksrad', g: gluecksrad }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

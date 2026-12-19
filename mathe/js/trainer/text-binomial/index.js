// Textaufgaben: Binomialverteilung im Sachkontext

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
const B = (n, p, k) => C(n, k) * p ** k * (1 - p) ** (n - k);
const Fk = (n, p, k) => { let s = 0; for (let i = 0; i <= k; i++) s += B(n, p, i); return s; };

// typische Fehlwerte, die weder der Lösung noch winzig nahe bei null liegen dürfen
const ohne = (soll, liste, tol = 0.002) => liste.filter((f) => Math.abs(f.werte[0] - soll) > tol);

function multipleChoice() {
  const n = wahl([10, 12, 15]), m = wahl([3, 4]), k = Math.ceil(n / 2);
  const p = 1 / m;
  return { text: `Ein Test hat ${n} Fragen mit je ${m} Antworten, von denen genau eine richtig ist. Jemand rät bei allen Fragen.`,
    teile: [
      Z({ titel: 'Erwartung', frage: 'Wie viele richtige Antworten sind zu erwarten?', felder: [{ label: '\\mu =', soll: n * p }], falsch: ohne(n * p, [{ werte: [n * (1 - p)], hinweis: 'Das ist die zu erwartende Zahl der falschen Antworten. Gesucht ist \\(n \\cdot p\\) mit der Wahrscheinlichkeit für „richtig“.' }, { werte: [n / 2], hinweis: 'Raten heißt nicht 50 : 50: Die Wahrscheinlichkeit für „richtig“ ist \\(p\\), nicht \\(\\frac{1}{2}\\).' }, { werte: [p], hinweis: 'Das ist die Wahrscheinlichkeit für eine Frage. Erwartet werden alle \\(n\\) Fragen: \\(\\mu = n \\cdot p\\).' }]), tipps: ['\\(\\mu = n \\cdot p\\)', `Es gibt \\(n = ${n}\\) Fragen, \\(p = \\tfrac{1}{${m}}\\) je Frage.`], loesung: `\\(\\mu = ${n} \\cdot \\tfrac{1}{${m}} = ${zt(n * p)}\\)` }),
      Z({ titel: 'Alles falsch', frage: 'Wie wahrscheinlich ist keine einzige richtige Antwort? (vier Nachkommastellen)', felder: [{ label: 'P(X = 0) \\approx', soll: B(n, p, 0) }], tol: 0.0006, falsch: ohne(B(n, p, 0), [{ werte: [1 - B(n, p, 0)], hinweis: 'Das ist die Wahrscheinlichkeit für mindestens eine richtige Antwort. Gesucht ist, dass keine richtig ist.' }, { werte: [p ** n], hinweis: 'Das wäre „alle Antworten richtig“. Gesucht ist „keine richtig“: jede Frage falsch, \\(1 - p\\) je Frage.' }, { werte: [(1 - p) * n], hinweis: 'Die Wahrscheinlichkeit je Frage wird \\(n\\)-mal mit sich selbst multipliziert (Potenz), nicht mit \\(n\\) malgenommen.' }], 0.0005), tipps: ['Keine richtige Antwort heißt: jede Frage falsch. Die Pfadregel gibt \\(P(X = 0) = (1-p)^n\\).', `\\(\\left(\\tfrac{${m - 1}}{${m}}\\right)^{${n}}\\)`], loesung: `\\(\\approx ${zt(B(n, p, 0), 4)}\\)` }),
      Z({ titel: 'Bestanden', frage: `Zum Bestehen braucht man mindestens ${k} richtige. Wie wahrscheinlich besteht man durch Raten? (vier Nachkommastellen)`, felder: [{ label: `P(X \\ge ${k}) \\approx`, soll: 1 - Fk(n, p, k - 1) }], tol: 0.0006,
        falsch: ohne(1 - Fk(n, p, k - 1), [{ werte: [Fk(n, p, k - 1)], hinweis: `Das ist die Wahrscheinlichkeit, durchzufallen (höchstens ${k - 1} richtige). Gesucht ist das Gegenteil.` }, { werte: [1 - Fk(n, p, k)], hinweis: `Das ist \\(P(X \\ge ${k + 1})\\). „Mindestens ${k}“ schließt \\(${k}\\) mit ein.` }, { werte: [B(n, p, k)], hinweis: 'Das ist nur „genau so viele“. „Mindestens“ heißt: diese Zahl und alle größeren.' }, { werte: [1 - Fk(n, p, k - 2)], hinweis: `Das ist \\(P(X \\ge ${k - 1})\\). Das Gegenereignis von „mindestens ${k}“ ist „höchstens ${k - 1}“.` }]),
        tipps: ['„Mindestens \\(k\\)“ heißt \\(X \\ge k\\); das Gegenereignis ist \\(X \\le k - 1\\).', `\\(1 - P(X \\le ${k - 1})\\) mit \\(n = ${n}\\), \\(p = \\tfrac{1}{${m}}\\)`], loesung: `\\(1 - P(X \\le ${k - 1}) \\approx ${zt(1 - Fk(n, p, k - 1), 4)}\\)` }),
    ] };
}

function qualitaet() {
  const p = wahl([0.02, 0.05, 0.1]), n = wahl([20, 50, 100]), k = zufall(1, 3);
  return { text: `Eine Maschine produziert mit ${zt(p * 100)} % Wahrscheinlichkeit ein fehlerhaftes Teil. Es werden ${n} Teile zufällig geprüft.`,
    teile: [
      Z({ titel: 'Genau k', frage: `Wie wahrscheinlich sind genau ${k} Teile fehlerhaft? (vier Nachkommastellen)`, felder: [{ label: `P(X = ${k}) \\approx`, soll: B(n, p, k) }], tol: 0.0006, falsch: ohne(B(n, p, k), [{ werte: [Fk(n, p, k)], hinweis: 'Das ist „höchstens“ – gesucht ist genau diese Anzahl.' }, { werte: [p ** k * (1 - p) ** (n - k)], hinweis: `Es fehlt der Binomialkoeffizient \\(\\binom{${n}}{${k}}\\): So viele Anordnungen gibt es.` }, { werte: [B(n, 1 - p, k)], hinweis: 'Erfolg und Misserfolg sind vertauscht: Die fehlerhaften Teile gehören zu \\(p\\), die einwandfreien zu \\(1-p\\).' }, { werte: [p ** k], hinweis: 'Es fehlen der Binomialkoeffizient und der Faktor für die einwandfreien Teile \\((1-p)^{n-k}\\).' }]), tipps: ['\\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}\\)', `\\(\\binom{${n}}{${k}} \\cdot ${zt(p)}^{${k}} \\cdot ${zt(1 - p)}^{${n - k}}\\)`], loesung: `\\(\\approx ${zt(B(n, p, k), 4)}\\)` }),
      Z({ titel: 'Höchstens k', frage: `Wie wahrscheinlich sind höchstens ${k} Teile fehlerhaft? (vier Nachkommastellen)`, felder: [{ label: `P(X \\le ${k}) \\approx`, soll: Fk(n, p, k) }], tol: 0.0006, falsch: ohne(Fk(n, p, k), [{ werte: [B(n, p, k)], hinweis: 'Das ist nur „genau so viele“. „Höchstens“ heißt: diese Anzahl und alle kleineren (auch 0).' }, { werte: [Fk(n, p, k - 1)], hinweis: `„Höchstens ${k}“ schließt \\(${k}\\) mit ein.` }, { werte: [1 - Fk(n, p, k)], hinweis: `Das ist \\(P(X > ${k})\\), das Gegenteil von „höchstens ${k}“.` }, { werte: [1 - Fk(n, p, k - 1)], hinweis: `Das ist \\(P(X \\ge ${k})\\). „Höchstens“ geht nach unten: \\(X \\le ${k}\\).` }]), tipps: ['Kumulierte Binomialverteilung: \\(P(X \\le k) = P(X = 0) + \\dots + P(X = k)\\).', `Taschenrechner (binomcdf / Bcd) mit \\(n = ${n}\\), \\(p = ${zt(p)}\\), Obergrenze \\(${k}\\).`], loesung: `\\(\\approx ${zt(Fk(n, p, k), 4)}\\)` }),
      Z({ titel: 'Mindestens eines', frage: 'Wie wahrscheinlich ist mindestens ein fehlerhaftes Teil? (vier Nachkommastellen)', felder: [{ label: 'P(X \\ge 1) \\approx', soll: 1 - B(n, p, 0) }], tol: 0.0006, falsch: ohne(1 - B(n, p, 0), [{ werte: [B(n, p, 0)], hinweis: 'Das ist die Wahrscheinlichkeit für kein fehlerhaftes Teil. Gesucht ist das Gegenteil: noch von 1 abziehen.' }, { werte: [n * p], hinweis: 'Das ist der Erwartungswert, keine Wahrscheinlichkeit.' }, { werte: [1 - p ** n], hinweis: 'Das Gegenereignis von „mindestens eines fehlerhaft“ ist „keines fehlerhaft“ (alle einwandfrei), nicht „alle fehlerhaft“.' }, { werte: [p], hinweis: `Das ist die Wahrscheinlichkeit für ein einzelnes Teil. Hier werden ${n} Teile geprüft.` }]), tipps: ['Gegenereignis: kein fehlerhaftes Teil.', `\\(P(X \\ge 1) = 1 - ${zt(1 - p)}^{${n}}\\)`], loesung: `\\(1 - ${zt(1 - p)}^{${n}} \\approx ${zt(1 - B(n, p, 0), 4)}\\)` }),
    ] };
}

function strafstoss() {
  const p = wahl([0.7, 0.75, 0.8]), ziel = wahl([0.95, 0.99]);
  const nMin = Math.ceil(Math.log(1 - ziel) / Math.log(1 - p)), n = wahl([5, 8, 10]);
  return { text: `Eine Spielerin verwandelt Strafstöße mit ${zt(p * 100)} % Wahrscheinlichkeit.`,
    teile: [
      Z({ titel: 'Alle Treffer', frage: `Wie wahrscheinlich trifft sie bei ${n} Versuchen jedes Mal? (vier Nachkommastellen)`, felder: [{ label: 'P \\approx', soll: p ** n }], tol: 0.0006, falsch: ohne(p ** n, [{ werte: [p * n], hinweis: 'Die Wahrscheinlichkeit je Versuch wird \\(n\\)-mal mit sich selbst multipliziert (Potenz), nicht mit \\(n\\) malgenommen.' }, { werte: [1 - p ** n], hinweis: 'Das ist die Wahrscheinlichkeit für mindestens einen Fehlschuss. Gesucht ist: jedes Mal ein Treffer.' }, { werte: [(1 - p) ** n], hinweis: 'Das wäre „jedes Mal daneben“. Gesucht ist: jedes Mal ein Treffer, also \\(p\\) je Versuch.' }], 0.0005), tipps: ['Alle Versuche treffen: Pfadregel – die Trefferwahrscheinlichkeit \\(n\\)-mal multiplizieren.', `\\(${zt(p)}^{${n}}\\)`], loesung: `\\(${zt(p)}^{${n}} \\approx ${zt(p ** n, 4)}\\)` }),
      Z({ titel: 'Standardabweichung', frage: `Berechne \\(\\sigma\\) der Trefferzahl bei ${n} Versuchen (zwei Nachkommastellen).`, felder: [{ label: '\\sigma \\approx', soll: Math.sqrt(n * p * (1 - p)) }], falsch: ohne(Math.sqrt(n * p * (1 - p)), [{ werte: [n * p * (1 - p)], hinweis: 'Das ist die Varianz – noch die Wurzel ziehen.' }, { werte: [n * p], hinweis: 'Das ist der Erwartungswert \\(\\mu\\). Die Standardabweichung ist \\(\\sqrt{n \\cdot p \\cdot (1-p)}\\).' }, { werte: [Math.sqrt(n * p)], hinweis: 'Es fehlt der Faktor \\((1-p)\\) unter der Wurzel.' }], 0.02), tipps: ['\\(\\sigma = \\sqrt{np(1-p)}\\)', `\\(\\sqrt{${n} \\cdot ${zt(p)} \\cdot ${zt(1 - p)}}\\)`], loesung: `\\(\\sigma = \\sqrt{${n} \\cdot ${zt(p)} \\cdot ${zt(1 - p)}} \\approx ${zt(Math.sqrt(n * p * (1 - p)))}\\)` }),
      Z({ titel: 'Mindestanzahl Versuche', frage: `Wie viele Versuche braucht sie mindestens, um mit mindestens ${zt(ziel * 100)} % Wahrscheinlichkeit wenigstens einmal zu treffen?`, felder: [{ label: 'n =', soll: nMin }],
        falsch: [{ werte: [nMin - 1], hinweis: 'Aufrunden – mit einem Versuch weniger reicht es noch nicht.' }, { werte: [nMin + 1], hinweis: 'Das reicht zwar, aber gesucht ist das kleinste \\(n\\): Ein Versuch weniger genügt schon.' }, ...(Math.ceil(Math.log(1 - ziel) / Math.log(p)) !== nMin ? [{ werte: [Math.ceil(Math.log(1 - ziel) / Math.log(p))], hinweis: 'Hier wurde mit \\(p\\) statt mit \\(1-p\\) gerechnet: Das Gegenereignis „kein Treffer“ hat die Wahrscheinlichkeit \\(1-p\\) je Versuch.' }] : [])],
        tipps: [`\\(1 - ${zt(1 - p)}^n \\ge ${zt(ziel)}\\)`, 'Logarithmieren, Ungleichheitszeichen umdrehen beim Teilen durch einen negativen Logarithmus.'], loesung: `\\(n \\ge \\dfrac{\\ln(${zt(1 - ziel)})}{\\ln(${zt(1 - p)})} \\approx ${zt(Math.log(1 - ziel) / Math.log(1 - p))} \\Rightarrow n = ${nMin}\\)` }),
    ] };
}

const VORLAGEN = { leicht: [multipleChoice, qualitaet], mittel: [qualitaet, multipleChoice, strafstoss], schwer: [strafstoss, qualitaet, multipleChoice] };
const KARTE = artenAusKarte([{ id: 'mc', titel: 'Multiple-Choice-Test', g: multipleChoice }, { id: 'qualitaet', titel: 'Qualitätskontrolle', g: qualitaet }, { id: 'strafstoss', titel: 'Strafstöße', g: strafstoss }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

// Textaufgaben: Integral als rekonstruierter Bestand

import { zahlSchritt as Z, wahl, zufall, zt, kontextGrafik, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

// falsche Einzelwerte als Fehlerfälle; Werte, die der richtigen Antwort entsprechen, werden verworfen
const fa = (soll, liste) => liste.filter(([v]) => Math.abs(v - soll) > 0.02 + Math.abs(soll) * 1e-4).map(([v, hinweis]) => ({ werte: [v], hinweis }));

function zufluss() {
  const a = wahl([2, 3, 4]), b = wahl([20, 30, 40]), T = wahl([4, 6, 8]), V0 = wahl([0, 100, 200]);
  const r = (t) => a * t + b, F = (t) => (a / 2) * t * t + b * t, t1 = zufall(1, T - 1);
  return { text: `In einen Tank fließt Wasser mit der Rate \\(r(t) = ${a}t + ${b}\\) (Liter pro Minute, \\(t\\) in Minuten). Zu Beginn sind ${V0} Liter im Tank.`,
    teile: [
      Z({ titel: 'Zufluss', frage: `Wie viele Liter fließen in den ersten ${T} Minuten zu?`, felder: [{ label: `\\int_0^{${T}} r(t)\\,dt =`, soll: F(T), nach: '\\text{ l}' }], tipps: [`Stammfunktion \\(R(t) = ${zt(a / 2)}t^2 + ${b}t\\)`, `Setze ${T} in \\(R(t)\\) ein; \\(R(0) = 0\\), also bleibt nur \\(R(${T})\\).`],
        falsch: fa(F(T), [[r(T) * T, 'Rate mal Zeit gilt nur bei konstanter Rate. Hier ändert sich \\(r(t)\\) ständig – darum integrierst du.'], [b * T, 'Mit \\(r(0)\\) mal Zeit rechnest du, als bliebe die Rate gleich. Sie wächst aber: Integral statt Produkt.']]),
        loesung: `\\(\\int_0^{${T}} r(t)\\,dt = ${zt(F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Bestand', frage: `Wie viel Wasser ist nach ${T} Minuten im Tank?`, felder: [{ label: `V(${T}) =`, soll: V0 + F(T), nach: '\\text{ l}' }], tipps: ['Anfangsbestand + Zufluss', `Rechne \\(V(${T}) = ${V0} + \\int_0^{${T}} r(t)\\,dt\\); das Integral hast du in Teil a) berechnet.`],
        falsch: V0 ? fa(V0 + F(T), [[F(T), 'Es waren schon zu Beginn Liter im Tank: Anfangsbestand und Zufluss addieren.'], [V0, 'Das ist nur der Anfangsbestand – der Zufluss kommt noch dazu.']]) : [],
        loesung: `\\(V(${T}) = ${V0} + ${zt(F(T))} = ${zt(V0 + F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Zwischen zwei Zeitpunkten', frage: `Wie viel fließt zwischen Minute ${t1} und Minute ${T} zu?`, felder: [{ label: '\\Delta V =', soll: F(T) - F(t1), nach: '\\text{ l}' }], tipps: [`\\(\\int_{${t1}}^{${T}} r(t)\\,dt = R(${T}) - R(${t1})\\)`, `Berechne \\(R(${T})\\) und \\(R(${t1})\\) einzeln mit \\(R(t) = ${zt(a / 2)}t^2 + ${b}t\\) und ziehe dann ab.`],
        falsch: fa(F(T) - F(t1), [[F(T), `Das ist der Zufluss ab Minute 0. Es soll erst ab Minute ${t1} gezählt werden: untere Grenze abziehen.`], [F(t1), `Das ist der Zufluss bis Minute ${t1}. Gefragt ist der Zufluss danach.`], [r(T) - r(t1), 'Das ist der Unterschied der Raten. Gefragt ist die Wassermenge: Das Integral zwischen den Zeitpunkten.'], [F(T) + F(t1), 'Die untere Grenze wird abgezogen, nicht addiert.']]), loesung: `\\(\\Delta V = ${zt(F(T))} - ${zt(F(t1))} = ${zt(F(T) - F(t1))}\\text{ l}\\)` }),
      Z({ titel: 'Mittlere Rate', frage: `Wie groß ist die durchschnittliche Zuflussrate in den ersten ${T} Minuten?`, felder: [{ label: '\\bar r =', soll: F(T) / T, nach: '\\,\\tfrac{\\text{l}}{\\text{min}}' }], tipps: ['Zufluss durch Zeit.', `Mittlere Rate = Gesamtmenge geteilt durch Zeitspanne: das Integral aus Teil a) durch ${T} Minuten.`],
        falsch: fa(F(T) / T, [[F(T), 'Das ist die Gesamtmenge. Für die mittlere Rate musst du noch durch die Zeitspanne teilen.'], [r(T), 'Das ist die Rate am Ende, nicht der Durchschnitt über die ganze Zeit.'], [b, 'Das ist die Rate am Anfang, nicht der Durchschnitt über die ganze Zeit.']]), loesung: `\\(\\bar r = \\dfrac{${zt(F(T))}}{${T}} = ${zt(F(T) / T)}\\,\\tfrac{\\text{l}}{\\text{min}}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [r, { f: (t) => (t >= 0 && t <= T ? r(t) : NaN), farbe: '#2563eb' }], x: [0, T + 1], y: [0, r(T)] }) };
}

function solar() {
  const P = wahl([4, 5, 6]); const p = (t) => (t >= 0 && t <= 12 ? P * Math.sin((Math.PI / 12) * t) : 0);
  const E = (24 / Math.PI) * P;
  return { text: `Eine Solaranlage liefert an einem Sommertag zwischen 6 und 18 Uhr die Leistung \\(p(t) = ${P} \\sin\\left(\\tfrac{\\pi}{12}t\\right)\\) (kW, \\(t\\) in Stunden nach 6 Uhr).`,
    teile: [
      Z({ titel: 'Höchste Leistung', frage: 'Wann ist die Leistung am größten und wie groß ist sie?', felder: [{ label: '\\text{Uhrzeit} =', soll: 12, nach: '\\text{ Uhr}' }, { label: 'p_{\\max} =', soll: P, nach: '\\text{ kW}' }], tipps: ['Sinus ist maximal bei \\(\\frac{\\pi}{2}\\).', 'Setze \\(\\frac{\\pi}{12}t = \\frac{\\pi}{2}\\) und löse nach \\(t\\) auf. Beachte: \\(t\\) zählt die Stunden ab 6 Uhr, die Frage will die Uhrzeit.'],
        falsch: [{ werte: [6, P], hinweis: '\\(t = 6\\) ist richtig, aber \\(t\\) zählt ab 6 Uhr. Gefragt ist die Uhrzeit.' }, { werte: [12, 1], hinweis: 'Der Sinus ist maximal 1, die Leistung ist aber \\(p(t) = ' + P + '\\sin(\\dots)\\): Setze das Maximum in die ganze Funktion ein.' }], loesung: `\\(t = 6\\) (12 Uhr), \\(p_{\\max} = ${P}\\text{ kW}\\)` }),
      Z({ titel: 'Tagesenergie', frage: 'Wie viel Energie liefert die Anlage an diesem Tag? (zwei Nachkommastellen)', felder: [{ label: 'E \\approx', soll: E, nach: '\\text{ kWh}' }],
        tipps: [`\\(\\int_0^{12} ${P}\\sin\\left(\\tfrac{\\pi}{12}t\\right)dt = \\left[-\\tfrac{12 \\cdot ${P}}{\\pi}\\cos\\left(\\tfrac{\\pi}{12}t\\right)\\right]_0^{12}\\)`, 'Beim Aufleiten von \\(\\sin(\\frac{\\pi}{12}t)\\) teilst du durch die innere Ableitung \\(\\frac{\\pi}{12}\\), also Faktor \\(\\frac{12}{\\pi}\\). Setze dann 12 und 0 in \\(-\\cos\\) ein.'],
        falsch: fa(E, [[E / 2, 'Der Cosinus wird an beiden Grenzen berechnet: \\(-\\cos(\\pi) - (-\\cos(0)) = 1 + 1 = 2\\). Nicht nur eine Grenze einsetzen.'], [P * Math.PI / 12 * 2, 'Beim Aufleiten wird durch \\(\\frac{\\pi}{12}\\) geteilt (Faktor \\(\\frac{12}{\\pi}\\)), nicht damit multipliziert.'], [P * 12, 'Höchstleistung mal Dauer wäre ein Rechteck – die Leistung ist aber meist kleiner als das Maximum. Integriere.']]), loesung: `\\(E = \\dfrac{24 \\cdot ${P}}{\\pi} \\approx ${zt(E)}\\text{ kWh}\\)` }),
      Z({ titel: 'Vormittag', frage: 'Wie viel davon wird bis 12 Uhr geliefert?', felder: [{ label: 'E_1 \\approx', soll: E / 2, nach: '\\text{ kWh}' }], tipps: ['Symmetrie!', 'Bis 12 Uhr ist \\(t = 6\\). Der Graph ist symmetrisch zu \\(t = 6\\): Welcher Teil der Tagesenergie liegt links davon?'],
        falsch: fa(E / 2, [[E, 'Das ist die Energie des ganzen Tages. Gefragt ist nur die Zeit bis 12 Uhr, also bis \\(t = 6\\).']]), loesung: `\\(E_1 = \\tfrac{E}{2} \\approx ${zt(E / 2)}\\text{ kWh}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [p], x: [0, 12], y: [0, P] }) };
}

const VORLAGEN = { leicht: [zufluss], mittel: [zufluss, solar], schwer: [solar, zufluss] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

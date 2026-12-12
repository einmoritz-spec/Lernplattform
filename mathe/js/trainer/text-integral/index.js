// Textaufgaben: Integral als rekonstruierter Bestand

import { zahlSchritt as Z, wahl, zufall, zt, kontextGrafik, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

function zufluss() {
  const a = wahl([2, 3, 4]), b = wahl([20, 30, 40]), T = wahl([4, 6, 8]), V0 = wahl([0, 100, 200]);
  const r = (t) => a * t + b, F = (t) => (a / 2) * t * t + b * t, t1 = zufall(1, T - 1);
  return { text: `In einen Tank fließt Wasser mit der Rate \\(r(t) = ${a}t + ${b}\\) (Liter pro Minute, \\(t\\) in Minuten). Zu Beginn sind ${V0} Liter im Tank.`,
    teile: [
      Z({ titel: 'Zufluss', frage: `Wie viele Liter fließen in den ersten ${T} Minuten zu?`, felder: [{ label: `\\int_0^{${T}} r(t)\\,dt =`, soll: F(T), nach: '\\text{ l}' }], tipps: [`Stammfunktion \\(R(t) = ${zt(a / 2)}t^2 + ${b}t\\)`], loesung: `\\(\\int_0^{${T}} r(t)\\,dt = ${zt(F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Bestand', frage: `Wie viel Wasser ist nach ${T} Minuten im Tank?`, felder: [{ label: `V(${T}) =`, soll: V0 + F(T), nach: '\\text{ l}' }], tipps: ['Anfangsbestand + Zufluss'], loesung: `\\(V(${T}) = ${V0} + ${zt(F(T))} = ${zt(V0 + F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Zwischen zwei Zeitpunkten', frage: `Wie viel fließt zwischen Minute ${t1} und Minute ${T} zu?`, felder: [{ label: '\\Delta V =', soll: F(T) - F(t1), nach: '\\text{ l}' }], tipps: [`\\(\\int_{${t1}}^{${T}} r(t)\\,dt = R(${T}) - R(${t1})\\)`], loesung: `\\(\\Delta V = ${zt(F(T))} - ${zt(F(t1))} = ${zt(F(T) - F(t1))}\\text{ l}\\)` }),
      Z({ titel: 'Mittlere Rate', frage: `Wie groß ist die durchschnittliche Zuflussrate in den ersten ${T} Minuten?`, felder: [{ label: '\\bar r =', soll: F(T) / T, nach: '\\,\\tfrac{\\text{l}}{\\text{min}}' }], tipps: ['Zufluss durch Zeit.'], loesung: `\\(\\bar r = \\dfrac{${zt(F(T))}}{${T}} = ${zt(F(T) / T)}\\,\\tfrac{\\text{l}}{\\text{min}}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [r, { f: (t) => (t >= 0 && t <= T ? r(t) : NaN), farbe: '#2563eb' }], x: [0, T + 1], y: [0, r(T)] }) };
}

function solar() {
  const P = wahl([4, 5, 6]); const p = (t) => (t >= 0 && t <= 12 ? P * Math.sin((Math.PI / 12) * t) : 0);
  const E = (24 / Math.PI) * P;
  return { text: `Eine Solaranlage liefert an einem Sommertag zwischen 6 und 18 Uhr die Leistung \\(p(t) = ${P} \\sin\\left(\\tfrac{\\pi}{12}t\\right)\\) (kW, \\(t\\) in Stunden nach 6 Uhr).`,
    teile: [
      Z({ titel: 'Höchste Leistung', frage: 'Wann ist die Leistung am größten und wie groß ist sie?', felder: [{ label: '\\text{Uhrzeit} =', soll: 12, nach: '\\text{ Uhr}' }, { label: 'p_{\\max} =', soll: P, nach: '\\text{ kW}' }], tipps: ['Sinus ist maximal bei \\(\\frac{\\pi}{2}\\).'], loesung: `\\(t = 6\\) (12 Uhr), \\(p_{\\max} = ${P}\\text{ kW}\\)` }),
      Z({ titel: 'Tagesenergie', frage: 'Wie viel Energie liefert die Anlage an diesem Tag? (zwei Nachkommastellen)', felder: [{ label: 'E \\approx', soll: E, nach: '\\text{ kWh}' }],
        tipps: [`\\(\\int_0^{12} ${P}\\sin\\left(\\tfrac{\\pi}{12}t\\right)dt = \\left[-\\tfrac{12 \\cdot ${P}}{\\pi}\\cos\\left(\\tfrac{\\pi}{12}t\\right)\\right]_0^{12}\\)`], loesung: `\\(E = \\dfrac{24 \\cdot ${P}}{\\pi} \\approx ${zt(E)}\\text{ kWh}\\)` }),
      Z({ titel: 'Vormittag', frage: 'Wie viel davon wird bis 12 Uhr geliefert?', felder: [{ label: 'E_1 \\approx', soll: E / 2, nach: '\\text{ kWh}' }], tipps: ['Symmetrie!'], loesung: `\\(E_1 = \\tfrac{E}{2} \\approx ${zt(E / 2)}\\text{ kWh}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [p], x: [0, 12], y: [0, P] }) };
}

const VORLAGEN = { leicht: [zufluss], mittel: [zufluss, solar], schwer: [solar, zufluss] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

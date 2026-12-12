// Textaufgaben: Ableitung als momentane Änderungsrate im Sachkontext

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, zt, kontextGrafik, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

// kubische Modellfunktion f(t) = a t³ + b t² + c t + d mit Hoch- und Wendepunkt im Bereich
function kubisch(T) {
  const tw = T / 2; const a = -wahl([0.02, 0.05, 0.1]) * (10 / T) ** 2;
  const b = -3 * a * tw; // Wendepunkt bei tw
  return { a, b };
}

function wasserstand() {
  const T = wahl([10, 12]); const { a, b } = kubisch(T); const d = wahl([2, 3, 5]);
  const f = (t) => a * t ** 3 + b * t * t + d, fp = (t) => 3 * a * t * t + 2 * b * t;
  const t1 = zufall(2, Math.floor(T / 2) - 1), tw = -b / (3 * a), tmax = -2 * b / (3 * a);
  return { text: `Bei Starkregen wird der Pegel eines Baches in den ersten ${T} Stunden durch \\(h(t) = ${zt(a, 4)}t^3 + ${zt(b, 4)}t^2 + ${d}\\) beschrieben (\\(h\\) in dm).`,
    teile: [
      Z({ titel: 'Änderungsrate', frage: `Mit welcher Geschwindigkeit steigt der Pegel nach ${t1} Stunden? (zwei Nachkommastellen)`, felder: [{ label: `h'(${t1}) \\approx`, soll: fp(t1), nach: '\\,\\tfrac{\\text{dm}}{\\text{h}}' }],
        tipps: [`\\(h'(t) = ${zt(3 * a, 4)}t^2 + ${zt(2 * b, 4)}t\\)`], loesung: `\\(h'(${t1}) \\approx ${zt(fp(t1))}\\,\\tfrac{\\text{dm}}{\\text{h}}\\)` }),
      Z({ titel: 'Höchster Pegel', frage: 'Wann ist der Pegel am höchsten, und wie hoch ist er dann? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: tmax, nach: '\\text{ h}' }, { label: 'h \\approx', soll: f(tmax), nach: '\\text{ dm}' }],
        tipps: ['\\(h\'(t) = 0\\) setzen (\\(t \\ne 0\\)).'], loesung: `\\(t = ${zt(tmax)}\\text{ h},\\ h \\approx ${zt(f(tmax))}\\text{ dm}\\)` }),
      Z({ titel: 'Stärkster Anstieg', frage: 'Zu welchem Zeitpunkt steigt der Pegel am stärksten?', felder: [{ label: 't =', soll: tw, nach: '\\text{ h}' }],
        tipps: ['Maximum von \\(h\'\\): \\(h\'\'(t) = 0\\) (Wendestelle).'], loesung: `\\(h''(t) = 0 \\Rightarrow t = ${zt(tw)}\\text{ h}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? f(t) : NaN)], x: [0, T], y: [0, f(tmax)] }) };
}

function auto() {
  const k = wahl([0.5, 1, 1.5, 2]), t1 = zufall(3, 8);
  const s = (t) => k * t * t, v = (t) => 2 * k * t;
  return { text: `Ein Auto beschleunigt aus dem Stand. Der zurückgelegte Weg ist \\(s(t) = ${zt(k)}\\,t^2\\) (\\(t\\) in s, \\(s\\) in m).`,
    teile: [
      Z({ titel: 'Mittlere Geschwindigkeit', frage: `Wie groß ist die mittlere Geschwindigkeit in den ersten ${t1} Sekunden?`, felder: [{ label: '\\bar v =', soll: s(t1) / t1, nach: '\\,\\tfrac{\\text{m}}{\\text{s}}' }], tipps: ['Differenzenquotient: \\(\\frac{s(t_1) - s(0)}{t_1 - 0}\\)'], loesung: `\\(\\bar v = \\dfrac{${zt(s(t1))}}{${t1}} = ${zt(s(t1) / t1)}\\,\\tfrac{\\text{m}}{\\text{s}}\\)` }),
      Z({ titel: 'Momentangeschwindigkeit', frage: `Wie schnell ist das Auto genau nach ${t1} Sekunden?`, felder: [{ label: `v(${t1}) =`, soll: v(t1), nach: '\\,\\tfrac{\\text{m}}{\\text{s}}' }], tipps: ['\\(v(t) = s\'(t)\\)'], loesung: `\\(s'(t) = ${zt(2 * k)}t \\Rightarrow v(${t1}) = ${zt(v(t1))}\\,\\tfrac{\\text{m}}{\\text{s}}\\)` }),
      A({ titel: 'Deutung', frage: 'Was beschreibt \\(s\'\'(t)\\)?', optionen: [{ id: 'b', text: 'die Beschleunigung' }, { id: 'v', text: 'die Geschwindigkeit' }, { id: 's', text: 'den Weg' }], soll: 'b', tipps: ['Änderungsrate der Geschwindigkeit.'], loesung: `\\(s''(t) = ${zt(2 * k)}\\,\\tfrac{\\text{m}}{\\text{s}^2}\\): die (konstante) Beschleunigung` }),
    ], grafik: kontextGrafik({ funktionen: [s], x: [0, 10], y: [0, s(10)] }) };
}

function temperatur() {
  const a = wahl([-0.25, -0.5]), b = wahl([4, 6]), c = wahl([2, 5, 8]);
  const T = (t) => a * t * t + b * t + c, tm = -b / (2 * a), t1 = zufall(1, Math.floor(tm) - 1);
  return { text: `Die Temperatur an einem Frühlingstag ab 6 Uhr ist \\(T(t) = ${zt(a)}t^2 + ${b}t + ${c}\\) (\\(t\\) in Stunden nach 6 Uhr, \\(T\\) in °C).`,
    teile: [
      Z({ titel: 'Erwärmung', frage: `Wie schnell steigt die Temperatur um ${6 + t1} Uhr?`, felder: [{ label: `T'(${t1}) =`, soll: 2 * a * t1 + b, nach: '\\,\\tfrac{°\\text{C}}{\\text{h}}' }], tipps: [`\\(T'(t) = ${zt(2 * a)}t + ${b}\\)`], loesung: `\\(T'(${t1}) = ${zt(2 * a * t1 + b)}\\,\\tfrac{°\\text{C}}{\\text{h}}\\)` }),
      Z({ titel: 'Höchsttemperatur', frage: 'Um wie viel Uhr ist es am wärmsten, und wie warm?', felder: [{ label: '\\text{Uhrzeit} =', soll: 6 + tm, nach: '\\text{ Uhr}' }, { label: 'T_{\\max} =', soll: T(tm), nach: '\\,°\\text{C}' }],
        tipps: ['\\(T\'(t) = 0\\), dann 6 Stunden addieren.'], loesung: `\\(t = ${zt(tm)}\\), also ${zt(6 + tm).replace('{,}', ',')} Uhr; \\(T_{\\max} = ${zt(T(tm))}\\,°\\text{C}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [T], x: [0, 2 * tm], y: [0, T(tm)] }) };
}

const VORLAGEN = { leicht: [auto, temperatur], mittel: [temperatur, auto, wasserstand], schwer: [wasserstand, temperatur] };
export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

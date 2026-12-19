// Textaufgaben: Ableitung als momentane Änderungsrate im Sachkontext

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, zt, kontextGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kf = (v) => (v === 1 ? '' : v === -1 ? '-' : zt(v));
const anders = (liste, soll) => liste.filter((e) => e.werte.every((v) => Number.isFinite(v)) && !e.werte.every((v, i) => Math.abs(v - soll[i]) < 0.05));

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
        tipps: ['Wie schnell sich der Pegel ändert, sagt die Ableitung: erst \\(h\'(t)\\) bilden, dann die Zeit einsetzen.', `\\(h'(t) = ${zt(3 * a, 4)}t^2 + ${zt(2 * b, 4)}t\\)`], loesung: `\\(h'(${t1}) \\approx ${zt(fp(t1))}\\,\\tfrac{\\text{dm}}{\\text{h}}\\)`,
        falsch: anders([{ werte: [f(t1)], hinweis: `Das ist der Pegel selbst (in dm) nach ${t1} Stunden. Gefragt ist, wie schnell er sich ändert: \\(h'(${t1})\\).` }, { werte: [(f(t1) - f(0)) / t1], hinweis: `Das ist die mittlere Änderungsrate der ersten ${t1} Stunden. Gefragt ist die Geschwindigkeit genau nach ${t1} Stunden: die Ableitung.` }], [fp(t1)]) }),
      Z({ titel: 'Höchster Pegel', frage: 'Wann ist der Pegel am höchsten, und wie hoch ist er dann? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: tmax, nach: '\\text{ h}' }, { label: 'h \\approx', soll: f(tmax), nach: '\\text{ dm}' }],
        tipps: ['Am Hochpunkt gilt \\(h\'(t) = 0\\) (\\(t \\ne 0\\)). Den gefundenen \\(t\\)-Wert setzt du danach in \\(h\\) ein, nicht in \\(h\'\\).', `\\(${zt(3 * a, 4)}t^2 + ${zt(2 * b, 4)}t = 0\\): \\(t\\) ausklammern, dann hat das Produkt zwei Lösungen.`], loesung: `\\(t = ${zt(tmax)}\\text{ h},\\ h \\approx ${zt(f(tmax))}\\text{ dm}\\)`,
        falsch: anders([{ werte: [tw, f(tw)], hinweis: 'Das ist die Wendestelle (stärkster Anstieg), nicht der Hochpunkt. Beim Hochpunkt gilt \\(h\'(t) = 0\\).' }, { werte: [0, f(0)], hinweis: 'Die Lösung \\(t = 0\\) ist der Start (Tiefpunkt). Für den Hochpunkt brauchst du die andere Lösung von \\(h\'(t) = 0\\).' }, { werte: [tmax, fp(tmax)], hinweis: 'Die Höhe berechnest du mit \\(h(t)\\), nicht mit \\(h\'(t)\\) – \\(h\'\\) ist am Hochpunkt ja 0.' }], [tmax, f(tmax)]) }),
      Z({ titel: 'Stärkster Anstieg', frage: 'Zu welchem Zeitpunkt steigt der Pegel am stärksten?', felder: [{ label: 't =', soll: tw, nach: '\\text{ h}' }],
        tipps: ['Der Anstieg ist \\(h\'(t)\\). Er ist am größten, wo \\(h\'\\) selbst ein Maximum hat: \\(h\'\'(t) = 0\\) (Wendestelle).', `Leite \\(h'(t) = ${zt(3 * a, 4)}t^2 + ${zt(2 * b, 4)}t\\) noch einmal ab und setze \\(h''(t) = 0\\).`], loesung: `\\(h''(t) = 0 \\Rightarrow t = ${zt(tw)}\\text{ h}\\)`,
        falsch: anders([{ werte: [tmax], hinweis: 'Das ist der Hochpunkt, dort ist der Pegel am höchsten (\\(h\' = 0\\)). Der stärkste Anstieg liegt früher: dort, wo \\(h\'\\) maximal ist, also \\(h\'\'(t) = 0\\).' }], [tw]) }),
    ], grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? f(t) : NaN)], x: [0, T], y: [0, f(tmax)] }) };
}

function auto() {
  const k = wahl([0.5, 1, 1.5, 2]), t1 = zufall(3, 8);
  const s = (t) => k * t * t, v = (t) => 2 * k * t;
  return { text: `Ein Auto beschleunigt aus dem Stand. Der zurückgelegte Weg ist \\(s(t) = ${zt(k)}\\,t^2\\) (\\(t\\) in s, \\(s\\) in m).`,
    teile: [
      Z({ titel: 'Mittlere Geschwindigkeit', frage: `Wie groß ist die mittlere Geschwindigkeit in den ersten ${t1} Sekunden?`, felder: [{ label: '\\bar v =', soll: s(t1) / t1, nach: '\\,\\tfrac{\\text{m}}{\\text{s}}' }], tipps: ['Differenzenquotient: \\(\\frac{s(t_1) - s(0)}{t_1 - 0}\\)', `Berechne \\(s(${t1}) = ${zt(k)} \\cdot ${t1}^2\\) und teile durch die Zeit \\(${t1}\\) s (\\(s(0) = 0\\)).`], falsch: anders([{ werte: [v(t1)], hinweis: `Das ist die Momentangeschwindigkeit nach ${t1} s (die Ableitung). Gefragt ist der Durchschnitt über das ganze Zeitintervall: Weg durch Zeit.` }, { werte: [s(t1)], hinweis: 'Das ist der zurückgelegte Weg in Metern. Für die Geschwindigkeit noch durch die Zeit teilen.' }], [s(t1) / t1]), loesung: `\\(\\bar v = \\dfrac{${zt(s(t1))}}{${t1}} = ${zt(s(t1) / t1)}\\,\\tfrac{\\text{m}}{\\text{s}}\\)` }),
      Z({ titel: 'Momentangeschwindigkeit', frage: `Wie schnell ist das Auto genau nach ${t1} Sekunden?`, felder: [{ label: `v(${t1}) =`, soll: v(t1), nach: '\\,\\tfrac{\\text{m}}{\\text{s}}' }], tipps: ['\\(v(t) = s\'(t)\\)', `Leite \\(s(t) = ${zt(k)}\\,t^2\\) mit der Potenzregel ab (Exponent 2 nach vorne, Exponent um 1 verringern) und setze dann \\(t = ${t1}\\) ein.`], falsch: anders([{ werte: [s(t1) / t1], hinweis: 'Das ist die mittlere Geschwindigkeit über das Intervall. Momentan heißt: die Ableitung \\(s\'(t)\\) an der Stelle.' }, { werte: [s(t1)], hinweis: 'Das ist der Weg. Die Geschwindigkeit ist seine Ableitung.' }, { werte: [k * t1], hinweis: 'Beim Ableiten von \\(t^2\\) kommt der Exponent 2 als Faktor nach vorne: \\(s\'(t) = 2kt\\).' }], [v(t1)]), loesung: `\\(s'(t) = ${kf(2 * k)}t \\Rightarrow v(${t1}) = ${zt(v(t1))}\\,\\tfrac{\\text{m}}{\\text{s}}\\)` }),
      A({ titel: 'Deutung', frage: 'Was beschreibt \\(s\'\'(t)\\)?', optionen: [{ id: 'b', text: 'die Beschleunigung' }, { id: 'v', text: 'die Geschwindigkeit' }, { id: 's', text: 'den Weg' }], soll: 'b', tipps: ['Änderungsrate der Geschwindigkeit.', 'Ein Strich bedeutet eine Änderungsrate: \\(s\\) → \\(s\'\\) → \\(s\'\'\\). Welche Größe ändert sich, wenn sich die Geschwindigkeit ändert?'], hinweise: { v: 'Die Geschwindigkeit ist die erste Ableitung \\(s\'(t)\\). Die zweite Ableitung ist die Änderungsrate der Geschwindigkeit.', s: 'Der Weg ist \\(s(t)\\) selbst. \\(s\'\'\\) ist zweimal abgeleitet.' }, loesung: `\\(s''(t) = ${zt(2 * k)}\\,\\tfrac{\\text{m}}{\\text{s}^2}\\): die (konstante) Beschleunigung` }),
    ], grafik: kontextGrafik({ funktionen: [s], x: [0, 10], y: [0, s(10)] }) };
}

function temperatur() {
  const a = wahl([-0.25, -0.5]), b = wahl([4, 6]), c = wahl([2, 5, 8]);
  const T = (t) => a * t * t + b * t + c, tm = -b / (2 * a), t1 = zufall(1, Math.floor(tm) - 1);
  return { text: `Die Temperatur an einem Frühlingstag ab 6 Uhr ist \\(T(t) = ${zt(a)}t^2 + ${b}t + ${c}\\) (\\(t\\) in Stunden nach 6 Uhr, \\(T\\) in °C).`,
    teile: [
      Z({ titel: 'Erwärmung', frage: `Wie schnell steigt die Temperatur um ${6 + t1} Uhr?`, felder: [{ label: `T'(${t1}) =`, soll: 2 * a * t1 + b, nach: '\\,\\tfrac{°\\text{C}}{\\text{h}}' }], tipps: ['Wie schnell sich die Temperatur ändert, sagt die Ableitung: erst \\(T\'(t)\\) bilden, dann \\(t\\) einsetzen (Stunden nach 6 Uhr, nicht die Uhrzeit).', `\\(T'(t) = ${kf(2 * a)}t + ${b}\\)`], falsch: anders([{ werte: [T(t1)], hinweis: `Das ist die Temperatur in °C nach ${t1} Stunden. Gefragt ist, wie schnell sie sich ändert: \\(T'(${t1})\\).` }, { werte: [(T(t1) - T(0)) / t1], hinweis: 'Das ist die mittlere Änderungsrate seit 6 Uhr. Gefragt ist die momentane Änderung: die Ableitung.' }, { werte: [2 * a * (6 + t1) + b], hinweis: `Eingesetzt wird \\(t\\) = Stunden nach 6 Uhr (hier ${t1}), nicht die Uhrzeit.` }, { werte: [a * t1 + b], hinweis: 'Beim Ableiten von \\(t^2\\) kommt der Exponent 2 als Faktor nach vorne.' }], [2 * a * t1 + b]), loesung: `\\(T'(${t1}) = ${zt(2 * a * t1 + b)}\\,\\tfrac{°\\text{C}}{\\text{h}}\\)` }),
      Z({ titel: 'Höchsttemperatur', frage: 'Um wie viel Uhr ist es am wärmsten, und wie warm?', felder: [{ label: '\\text{Uhrzeit} =', soll: 6 + tm, nach: '\\text{ Uhr}' }, { label: 'T_{\\max} =', soll: T(tm), nach: '\\,°\\text{C}' }],
        tipps: ['Am Maximum gilt \\(T\'(t) = 0\\); die Uhrzeit ist \\(6 + t\\). Die Höchsttemperatur erhältst du, wenn du \\(t\\) (nicht die Uhrzeit) in \\(T\\) einsetzt.', `\\(${kf(2 * a)}t + ${b} = 0\\) nach \\(t\\) auflösen, dann \\(t\\) in \\(T(t)\\) einsetzen.`], falsch: anders([{ werte: [tm, T(tm)], hinweis: 'Das ist \\(t\\) in Stunden nach 6 Uhr. Gefragt ist die Uhrzeit: 6 Stunden addieren.' }, { werte: [6 + tm, T(6 + tm)], hinweis: 'In \\(T(t)\\) wird \\(t\\) (Stunden nach 6 Uhr) eingesetzt, nicht die Uhrzeit.' }, { werte: [6 + tm, 0], hinweis: 'Die Ableitung ist am Maximum 0. Die Temperatur selbst berechnest du mit \\(T(t)\\).' }], [6 + tm, T(tm)]), loesung: `\\(t = ${zt(tm)}\\), also ${zt(6 + tm).replace('{,}', ',')} Uhr; \\(T_{\\max} = ${zt(T(tm))}\\,°\\text{C}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [T], x: [0, 2 * tm], y: [0, T(tm)] }) };
}

const VORLAGEN = { leicht: [auto, temperatur], mittel: [temperatur, auto, wasserstand], schwer: [wasserstand, temperatur] };
const KARTE = artenAusKarte([{ id: 'auto', titel: 'Bewegung: Weg und Geschwindigkeit', g: auto }, { id: 'temperatur', titel: 'Temperaturverlauf', g: temperatur }, { id: 'wasserstand', titel: 'Wasserstand', g: wasserstand }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

// Textaufgaben: Ableitung als momentane Änderungsrate im Sachkontext
// Je Kontext drei Stufen: leicht = ablesen und einmal ableiten, mittel = Standard, schwer = rückwärts und deuten

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, zt, kontextGrafik as basisGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { mischen } from '../gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kf = (v) => (v === 1 ? '' : v === -1 ? '-' : zt(v, 4));
// links etwas Platz, damit große Zahlen an der y-Achse lesbar bleiben
const kontextGrafik = (o) => basisGrafik({ ...o, x: [o.x[0] - (o.x[1] - o.x[0]) * 0.12, o.x[1]] });
const komma = (v) => String(+(+v).toFixed(4)).replace('.', ',');
const anders = (liste, soll) => liste.filter((e) => e.werte.every((v) => Number.isFinite(v)) && !e.werte.every((v, i) => Math.abs(v - soll[i]) < 0.05));
const E = (einheit) => `\\,\\tfrac{\\text{${einheit[0]}}}{\\text{${einheit[1]}}}`;

// Deutungsfrage: die erste Option ist richtig, die Reihenfolge wird gemischt
const deutung = (titel, frage, optionen, tipps, hinweise, loesung) => A({
  titel, frage, soll: 'o0', tipps, loesung, hinweise: Object.fromEntries(hinweise.map((h, i) => [`o${i + 1}`, h])),
  optionen: mischen(optionen.map((text, i) => ({ id: `o${i}`, text }))),
});

function auto(stufe) {
  if (stufe === 'mittel' && wahl([0, 1])) return bremsen();
  const k = wahl(stufe === 'leicht' ? [1, 2] : [0.5, 1, 1.5, 2]), t1 = zufall(3, 8);
  const s = (t) => k * t * t, v = (t) => 2 * k * t;
  const grafik = kontextGrafik({ funktionen: [s], x: [0, 10], y: [0, s(10)] });
  const text = `Ein Auto beschleunigt aus dem Stand. Der zurückgelegte Weg ist \\(s(t) = ${kf(k)}t^2\\) (\\(t\\) in s, \\(s\\) in m).`;
  const mittlere = Z({ titel: 'Mittlere Geschwindigkeit', frage: `Wie groß ist die mittlere Geschwindigkeit in den ersten ${t1} Sekunden?`, felder: [{ label: '\\bar v =', soll: s(t1) / t1, nach: E(['m', 's']) }], tipps: ['Differenzenquotient: \\(\\frac{s(t_1) - s(0)}{t_1 - 0}\\)', `Berechne \\(s(${t1})\\) und teile durch \\(${t1}\\) (\\(s(0) = 0\\)).`], falsch: anders([{ werte: [v(t1)], hinweis: `Das ist die Momentangeschwindigkeit nach ${t1} s. Gefragt ist der Durchschnitt: Weg durch Zeit.` }, { werte: [s(t1)], hinweis: 'Das ist der zurückgelegte Weg in Metern. Noch durch die Zeit teilen.' }], [s(t1) / t1]), loesung: `\\(\\bar v = \\dfrac{${zt(s(t1))}}{${t1}} = ${zt(s(t1) / t1)}${E(['m', 's'])}\\)` });
  const momentan = Z({ titel: 'Momentangeschwindigkeit', frage: `Wie schnell ist das Auto genau nach ${t1} Sekunden?`, felder: [{ label: `v(${t1}) =`, soll: v(t1), nach: E(['m', 's']) }], tipps: ['\\(v(t) = s\'(t)\\)', `Leite \\(s(t) = ${kf(k)}t^2\\) mit der Potenzregel ab und setze \\(t = ${t1}\\) ein.`], falsch: anders([{ werte: [s(t1) / t1], hinweis: 'Das ist die mittlere Geschwindigkeit. Momentan heißt: die Ableitung \\(s\'(t)\\).' }, { werte: [s(t1)], hinweis: 'Das ist der Weg. Die Geschwindigkeit ist seine Ableitung.' }, { werte: [k * t1], hinweis: 'Beim Ableiten von \\(t^2\\) kommt der Exponent 2 als Faktor nach vorne.' }], [v(t1)]), loesung: `\\(s'(t) = ${kf(2 * k)}t \\Rightarrow v(${t1}) = ${zt(v(t1))}${E(['m', 's'])}\\)` });
  if (stufe === 'leicht') return { text, teile: [mittlere, momentan], grafik };
  if (stufe === 'mittel') {
    return { text, teile: [mittlere, momentan,
      deutung('Deutung', 'Was beschreibt \\(s\'\'(t)\\)?', ['die Beschleunigung', 'die Geschwindigkeit', 'den Weg'], ['Überlege, welche Größe \\(s\'(t)\\) ist. \\(s\'\'\\) ist deren Änderungsrate.', 'Ein Strich bedeutet eine Änderungsrate: \\(s\\) → \\(s\'\\) → \\(s\'\'\\).'], ['Die Geschwindigkeit ist die erste Ableitung. Die zweite ist die Änderungsrate der Geschwindigkeit.', 'Der Weg ist \\(s(t)\\) selbst.'], `\\(s''(t) = ${zt(2 * k)}\\): die (konstante) Beschleunigung in \\(\\tfrac{\\text{m}}{\\text{s}^2}\\)`),
    ], grafik };
  }
  // schwer: Geschwindigkeit in km/h vorgegeben
  const kmh = wahl([36, 54, 72, 90]), ms = kmh / 3.6, tz = ms / (2 * k);
  return { text, teile: [
    Z({ titel: 'Zeit zur Geschwindigkeit', frage: `Nach wie vielen Sekunden ist das Auto ${kmh} km/h schnell? (gegebenenfalls auf zwei Nachkommastellen)`, felder: [{ label: 't =', soll: tz, nach: '\\text{ s}' }], tipps: ['Rechne zuerst km/h in m/s um: durch 3,6 teilen.', `Setze \\(s'(t) = ${kf(2 * k)}t\\) gleich ${ms} und löse nach \\(t\\).`], falsch: anders([{ werte: [kmh / (2 * k)], hinweis: 'Die Einheit passt nicht: \\(s\'(t)\\) ist in m/s. Teile die km/h zuerst durch 3,6.' }, { werte: [Math.sqrt(ms / k)], hinweis: 'Du hast den Weg gleichgesetzt. Die Geschwindigkeit ist \\(s\'(t)\\).' }], [tz]), loesung: `\\(${kf(2 * k)}t = ${ms} \\Rightarrow t ${Number.isInteger(+tz.toFixed(6)) ? '=' : '\\approx'} ${zt(tz)}\\text{ s}\\)` }),
    Z({ titel: 'Weg bis dahin', frage: 'Welchen Weg hat es bis zu diesem Zeitpunkt zurückgelegt? (auf eine Nachkommastelle)', felder: [{ label: 's \\approx', soll: +s(tz).toFixed(1), nach: '\\text{ m}' }], tipps: ['Setze die berechnete Zeit in \\(s(t)\\) ein.', `\\(s(${zt(tz)}) = ${kf(k)} \\cdot ${zt(tz)}^2\\)`], falsch: anders([{ werte: [+(ms * tz).toFixed(1)], hinweis: 'So wäre es bei gleichbleibender Geschwindigkeit. Das Auto beschleunigt: Nutze \\(s(t)\\).' }], [+s(tz).toFixed(1)]), loesung: `\\(s(t) \\approx ${zt(s(tz), 1)}\\text{ m}\\)` }),
    deutung('Deutung', `Die mittlere Geschwindigkeit im Intervall \\([${t1 - 2};\\,${t1 + 2}]\\) ist genauso groß wie \\(s'(${t1})\\). Was bedeutet das im Koordinatensystem?`, [`Die Sekante durch die Intervallenden ist parallel zur Tangente bei \\(t = ${t1}\\).`, `Die Sekante ist die Tangente bei \\(t = ${t1}\\).`, `Der Graph ist im Intervall eine Gerade.`], ['Mittlere Geschwindigkeit ist die Steigung welcher Geraden? Momentangeschwindigkeit ist die Steigung welcher Geraden?', 'Gleiche Steigung heißt nicht, dass es dieselbe Gerade ist.'], ['Gleiche Steigung heißt parallel, nicht identisch: Die Sekante schneidet die Parabel zweimal.', 'Der Weg wächst quadratisch, der Graph ist eine Parabel.'], 'Sekante und Tangente haben dieselbe Steigung, sie sind parallel.'),
  ], grafik };
}

function bremsen() {
  const v0 = wahl([20, 24, 30, 36]), a = wahl([3, 4, 5]), te = v0 / (2 * a), t1 = 1;
  const s = (t) => v0 * t - a * t * t, v = (t) => v0 - 2 * a * t;
  return { text: `Ein Auto bremst ab. Ab dem Bremsbeginn ist der Weg \\(s(t) = ${v0}t - ${a}t^2\\) (\\(t\\) in s, \\(s\\) in m), solange es noch rollt.`, teile: [
    Z({ titel: 'Geschwindigkeit', frage: `Wie schnell ist das Auto ${t1} Sekunde nach Bremsbeginn?`, felder: [{ label: `v(${t1}) =`, soll: v(t1), nach: E(['m', 's']) }], tipps: ['Die Geschwindigkeit ist \\(s\'(t)\\).', `\\(s'(t) = ${v0} - ${2 * a}t\\)`], falsch: anders([{ werte: [s(t1)], hinweis: 'Das ist der Weg. Die Geschwindigkeit ist seine Ableitung.' }, { werte: [v0 - a], hinweis: 'Beim Ableiten von \\(t^2\\) kommt die 2 als Faktor nach vorne.' }], [v(t1)]), loesung: `\\(v(${t1}) = ${v0} - ${2 * a} \\cdot ${t1} = ${v(t1)}${E(['m', 's'])}\\)` }),
    Z({ titel: 'Stillstand', frage: 'Nach wie vielen Sekunden steht das Auto, und wie lang ist der Bremsweg? (gegebenenfalls auf zwei Nachkommastellen)', felder: [{ label: 't =', soll: te, nach: '\\text{ s}' }, { label: 's =', soll: s(te), nach: '\\text{ m}' }], tipps: ['Stillstand heißt: Die Geschwindigkeit ist 0.', `Löse \\(${v0} - ${2 * a}t = 0\\) und setze die Zeit in \\(s(t)\\) ein.`], falsch: anders([{ werte: [v0 / a, 0], hinweis: 'Du hast \\(s(t) = 0\\) gelöst. Stillstand heißt \\(s\'(t) = 0\\).' }], [te, s(te)]), loesung: `\\(t = ${zt(te)}\\text{ s},\\ s = ${zt(s(te))}\\text{ m}\\)` }),
    deutung('Deutung', 'Was bedeutet \\(s\'\'(t) < 0\\) hier?', ['Die Geschwindigkeit nimmt ab.', 'Das Auto fährt rückwärts.', 'Der Weg wird kleiner.'], ['\\(s\'\'\\) ist die Änderungsrate der Geschwindigkeit.', 'Unterscheide: Welche Größe wird durch \\(s\'\'\\) verändert?'], ['Rückwärts hieße \\(s\'(t) < 0\\).', 'Solange das Auto rollt, ist \\(s\'(t) > 0\\): Der Weg wächst weiter.'], `\\(s''(t) = -${2 * a}\\): Die Geschwindigkeit sinkt jede Sekunde um ${2 * a} m/s.`),
  ], grafik: kontextGrafik({ funktionen: [(t) => (t <= te ? s(t) : NaN)], x: [0, te], y: [0, s(te)] }) };
}

function temperatur(stufe) {
  const a = -0.25, b = wahl([3, 4]), c = wahl([4, 6, 9]);
  const T = (t) => a * t * t + b * t + c, Tp = (t) => 2 * a * t + b, tm = -b / (2 * a);
  const tag = wahl(['Frühlingstag', 'Herbsttag', 'Tag im April']);
  const text = `Die Temperatur an einem ${tag} ab 6 Uhr ist \\(T(t) = ${zt(a)}t^2 + ${b}t + ${c}\\) (\\(t\\) in Stunden nach 6 Uhr, \\(T\\) in °C).`;
  const grafik = kontextGrafik({ funktionen: [T], x: [0, 2 * tm], y: [0, T(tm)] });
  const Ein = '\\,\\tfrac{°\\text{C}}{\\text{h}}';
  const rate = (t1) => Z({ titel: 'Änderungsrate', frage: `Wie schnell ändert sich die Temperatur um ${6 + t1} Uhr?`, felder: [{ label: `T'(${t1}) =`, soll: Tp(t1), nach: Ein }],
    tipps: ['Die Ableitung sagt, wie schnell sich die Temperatur ändert. Setze Stunden nach 6 Uhr ein, nicht die Uhrzeit.', `\\(T'(t) = ${kf(2 * a)}t + ${b}\\)`], falsch: anders([{ werte: [T(t1)], hinweis: `Das ist die Temperatur selbst. Gefragt ist \\(T'(${t1})\\).` }, { werte: [2 * a * (6 + t1) + b], hinweis: `Eingesetzt wird \\(t\\) = Stunden nach 6 Uhr (hier ${t1}), nicht die Uhrzeit.` }, { werte: [a * t1 + b], hinweis: 'Beim Ableiten von \\(t^2\\) kommt der Exponent 2 als Faktor nach vorne.' }], [Tp(t1)]), loesung: `\\(T'(${t1}) = ${zt(Tp(t1))}${Ein}\\)` });
  const max = Z({ titel: 'Höchsttemperatur', frage: 'Um wie viel Uhr ist es am wärmsten, und wie warm?', felder: [{ label: '\\text{Uhrzeit} =', soll: 6 + tm, nach: '\\text{ Uhr}' }, { label: 'T_{\\max} =', soll: T(tm), nach: '\\,°\\text{C}' }],
    tipps: ['Am Maximum gilt \\(T\'(t) = 0\\). Die Uhrzeit ist \\(6 + t\\).', `\\(${kf(2 * a)}t + ${b} = 0\\) nach \\(t\\) auflösen, dann \\(t\\) in \\(T(t)\\) einsetzen.`], falsch: anders([{ werte: [tm, T(tm)], hinweis: 'Das ist \\(t\\) in Stunden nach 6 Uhr. Für die Uhrzeit 6 addieren.' }, { werte: [6 + tm, T(6 + tm)], hinweis: 'In \\(T(t)\\) wird \\(t\\) eingesetzt, nicht die Uhrzeit.' }], [6 + tm, T(tm)]), loesung: `\\(t = ${zt(tm)}\\), also ${komma(6 + tm)} Uhr; \\(T_{\\max} = ${zt(T(tm))}\\,°\\text{C}\\)` });
  if (stufe === 'leicht') {
    const t1 = zufall(tm + 1, tm + 4), r = Tp(t1);
    return { text, teile: [rate(t1), deutung('Deutung', `Was bedeutet \\(T'(${t1}) = ${zt(r)}\\)?`, [`Um ${6 + t1} Uhr sinkt die Temperatur gerade um ${komma(-r)} °C pro Stunde.`, `Um ${6 + t1} Uhr sind es ${komma(r)} °C.`, `Seit 6 Uhr ist die Temperatur um ${komma(-r)} °C gesunken.`], ['Die Ableitung ist eine Änderungsrate, keine Temperatur.', 'Das Vorzeichen sagt, ob der Wert steigt oder fällt.'], ['\\(T\\) gibt die Temperatur an, \\(T\'\\) ihre Änderung pro Stunde.', 'Das wäre die Änderung \\(T(t) - T(0)\\). \\(T\'\\) beschreibt den Moment.'], `Negative Änderungsrate: Es wird in diesem Moment mit ${komma(-r)} °C pro Stunde kälter.`)], grafik };
  }
  if (stufe === 'mittel') return { text, teile: [rate(zufall(1, tm - 1)), max], grafik };
  const r = wahl([1, 1.5, 2]), tr = (r - b) / (2 * a);
  return { text, teile: [
    Z({ titel: 'Zeitpunkt zur Änderungsrate', frage: `Um wie viel Uhr steigt die Temperatur nur noch um ${komma(r)} °C pro Stunde?`, felder: [{ label: '\\text{Uhrzeit} =', soll: 6 + tr, nach: '\\text{ Uhr}' }], tipps: ['Gegeben ist die Änderungsrate, gesucht der Zeitpunkt.', `Löse \\(T'(t) = ${zt(r)}\\) und rechne in die Uhrzeit um.`], falsch: anders([{ werte: [tr], hinweis: 'Das ist \\(t\\) in Stunden nach 6 Uhr. Gefragt ist die Uhrzeit.' }], [6 + tr]), loesung: `\\(${kf(2 * a)}t + ${b} = ${zt(r)} \\Rightarrow t = ${zt(tr)}\\), also ${komma(6 + tr)} Uhr` }),
    max,
    deutung('Deutung', `Die mittlere Änderungsrate im Intervall \\([0;\\,${zt(2 * tm)}]\\) ist 0. Was folgt daraus?`, ['Am Anfang und am Ende des Intervalls ist es gleich warm.', 'Die Temperatur hat sich nicht verändert.', 'Die momentane Änderungsrate ist überall 0.'], ['Schreibe die mittlere Änderungsrate als Bruch auf. Wann ist ein Bruch 0?', 'Zwischen Anfang und Ende kann viel passieren.'], ['Dazwischen stieg die Temperatur erst und fiel dann wieder.', 'Nur an der Stelle mit der höchsten Temperatur ist sie 0.'], '\\(\\frac{T(b) - T(a)}{b - a} = 0\\) heißt nur \\(T(b) = T(a)\\).'),
  ], grafik };
}

function wasserstand(stufe) {
  const T = wahl([10, 12]), a = T === 10 ? wahl([-0.02, -0.03]) : -0.02, b = +(-1.5 * a * T).toFixed(2), d = wahl([2, 3, 5]);
  const f = (t) => a * t ** 3 + b * t * t + d, fp = (t) => 3 * a * t * t + 2 * b * t;
  const t1 = zufall(2, T / 2 - 1), tw = T / 2, tmax = T;
  const ort = wahl(['eines Baches', 'eines Flusses', 'eines Regenrückhaltebeckens']);
  const text = `Bei Starkregen wird der Pegel ${ort} in den ersten ${T} Stunden durch \\(h(t) = ${zt(a, 4)}t^3 + ${zt(b, 4)}t^2 + ${d}\\) beschrieben (\\(t\\) in h, \\(h\\) in dm).`;
  const ableitung = `h'(t) = ${zt(3 * a, 4)}t^2 + ${zt(2 * b, 4)}t`;
  const grafik = kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? f(t) : NaN)], x: [0, T], y: [0, f(tmax)] });
  const rate = Z({ titel: 'Änderungsrate', frage: `Mit welcher Geschwindigkeit steigt der Pegel nach ${t1} Stunden?`, felder: [{ label: `h'(${t1}) =`, soll: +fp(t1).toFixed(4), nach: E(['dm', 'h']) }],
    tipps: ['Wie schnell sich der Pegel ändert, sagt die Ableitung.', `\\(${ableitung}\\)`], loesung: `\\(h'(${t1}) = ${zt(fp(t1), 4)}${E(['dm', 'h'])}\\)`,
    falsch: anders([{ werte: [f(t1)], hinweis: 'Das ist der Pegel selbst. Gefragt ist, wie schnell er sich ändert.' }, { werte: [(f(t1) - f(0)) / t1], hinweis: 'Das ist die mittlere Änderungsrate seit Beginn. Gefragt ist die momentane.' }], [fp(t1)]) });
  const hoch = Z({ titel: 'Höchster Pegel', frage: `Wann ist der Pegel im Zeitraum von 0 bis ${T} h am höchsten, und wie hoch ist er dann?`, felder: [{ label: 't =', soll: tmax, nach: '\\text{ h}' }, { label: 'h =', soll: +f(tmax).toFixed(4), nach: '\\text{ dm}' }],
    tipps: ['Löse \\(h\'(t) = 0\\) und prüfe auch die Ränder des Zeitraums.', `\\(${ableitung} = 0\\): \\(t\\) ausklammern.`], loesung: `\\(t = ${tmax}\\text{ h},\\ h = ${zt(f(tmax), 4)}\\text{ dm}\\)`,
    falsch: anders([{ werte: [tw, f(tw)], hinweis: 'Das ist die Wendestelle (stärkster Anstieg), nicht der höchste Pegel.' }, { werte: [0, f(0)], hinweis: '\\(t = 0\\) ist der Tiefpunkt. Die andere Lösung von \\(h\'(t) = 0\\) liefert den Hochpunkt.' }], [tmax, f(tmax)]) });
  if (stufe === 'leicht') {
    return { text, teile: [rate, deutung('Deutung', `Was gibt \\(h'(${t1})\\) an?`, [`wie schnell der Pegel nach ${t1} Stunden steigt`, `wie hoch der Pegel nach ${t1} Stunden ist`, `um wie viel der Pegel in den ersten ${t1} Stunden gestiegen ist`], ['Achte auf die Einheit dm/h.', 'Die Ableitung beschreibt eine Änderung in einem einzigen Moment.'], ['Die Höhe des Pegels ist \\(h(t)\\).', `Das wäre \\(h(${t1}) - h(0)\\).`], `\\(h'(${t1})\\) ist die momentane Änderungsrate in dm pro Stunde.`)], grafik };
  }
  const wende = Z({ titel: 'Stärkster Anstieg', frage: stufe === 'schwer' ? 'Wann steigt der Pegel am stärksten, und wie schnell steigt er dann?' : 'Zu welchem Zeitpunkt steigt der Pegel am stärksten?',
    felder: stufe === 'schwer' ? [{ label: 't =', soll: tw, nach: '\\text{ h}' }, { label: "h'(t) =", soll: +fp(tw).toFixed(4), nach: E(['dm', 'h']) }] : [{ label: 't =', soll: tw, nach: '\\text{ h}' }],
    tipps: ['Der Anstieg ist \\(h\'(t)\\). Er ist am größten, wo \\(h\'\\) selbst ein Maximum hat: \\(h\'\'(t) = 0\\).', `Leite \\(${ableitung}\\) noch einmal ab und setze 0.`], loesung: stufe === 'schwer' ? `\\(h''(t) = 0 \\Rightarrow t = ${tw}\\text{ h},\\ h'(${tw}) = ${zt(fp(tw), 4)}${E(['dm', 'h'])}\\)` : `\\(h''(t) = 0 \\Rightarrow t = ${tw}\\text{ h}\\)`,
    falsch: anders([{ werte: stufe === 'schwer' ? [tmax, 0] : [tmax], hinweis: 'Dort ist der Pegel am höchsten (\\(h\' = 0\\)). Der stärkste Anstieg liegt früher.' }], stufe === 'schwer' ? [tw, fp(tw)] : [tw]) });
  if (stufe === 'mittel') return { text, teile: [rate, hoch, wende], grafik };
  return { text, teile: [hoch, wende, deutung('Deutung', `Nach ${tw + 2} Stunden ist \\(h''(t) < 0\\) und \\(h'(t) > 0\\). Was bedeutet das?`, ['Der Pegel steigt noch, aber immer langsamer.', 'Der Pegel fällt, aber immer langsamer.', 'Der Pegel steigt immer schneller.'], ['\\(h\'\\) sagt, ob der Pegel steigt oder fällt.', '\\(h\'\'\\) sagt, ob die Änderungsrate zu- oder abnimmt.'], ['\\(h\' > 0\\) heißt: Der Pegel steigt.', 'Schneller hieße \\(h\'\' > 0\\).'], 'Steigend (\\(h\' > 0\\)), aber die Steigrate nimmt ab (\\(h\'\' < 0\\)).')], grafik };
}

function tank(stufe) {
  const c = wahl([2, 3, 5]), T = wahl([20, 30, 40]);
  const V = (t) => c * (T - t) ** 2, Vp = (t) => -2 * c * (T - t);
  const [ding, stoff] = wahl([['Ein Wassertank', 'Wasser'], ['Ein Regenfass', 'Wasser'], ['Ein Heizöltank', 'Öl']]);
  const text = `${ding} wird durch ein Ventil geleert. Nach \\(t\\) Minuten sind noch \\(V(t) = ${c}\\,(${T} - t)^2\\) Liter ${stoff} darin (\\(0 \\le t \\le ${T}\\)).`;
  const grafik = kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? V(t) : NaN)], x: [0, T], y: [0, V(0)] });
  const Ein = E(['L', 'min']);
  const ausm = `V(t) = ${c}t^2 - ${2 * c * T}t + ${c * T * T}`;
  const t1 = zufall(3, T - 5);
  const rate = Z({ titel: 'Änderungsrate', frage: `Wie groß ist die momentane Änderungsrate nach ${t1} Minuten? (Vorzeichen beachten)`, felder: [{ label: `V'(${t1}) =`, soll: Vp(t1), nach: Ein }],
    tipps: ['Klammer zuerst ausmultiplizieren oder die Kettenregel nutzen.', `\\(${ausm}\\). Jetzt ableiten.`], loesung: `\\(V'(t) = ${2 * c}t - ${2 * c * T} \\Rightarrow V'(${t1}) = ${Vp(t1)}${Ein}\\)`,
    falsch: anders([{ werte: [-Vp(t1)], hinweis: 'Vorzeichen: Die Menge nimmt ab, die Änderungsrate ist negativ.' }, { werte: [V(t1)], hinweis: 'Das ist die Menge im Tank. Gefragt ist ihre Änderungsrate.' }], [Vp(t1)]) });
  if (stufe === 'leicht') {
    return { text, teile: [
      Z({ titel: 'Anfangsmenge', frage: 'Wie viel ist zu Beginn im Behälter?', felder: [{ label: 'V(0) =', soll: V(0), nach: '\\text{ L}' }], tipps: ['Zu Beginn ist \\(t = 0\\).', `\\(V(0) = ${c} \\cdot ${T}^2\\)`], loesung: `\\(V(0) = ${V(0)}\\text{ L}\\)` }),
      rate,
    ], grafik };
  }
  if (stufe === 'mittel') {
    const m = (V(t1) - V(0)) / t1;
    return { text, teile: [
      Z({ titel: 'Mittlere Änderungsrate', frage: `Wie groß ist die mittlere Änderungsrate in den ersten ${t1} Minuten?`, felder: [{ label: 'm_s =', soll: m, nach: Ein }], tipps: ['Änderung der Menge durch Änderung der Zeit.', `\\(\\frac{V(${t1}) - V(0)}{${t1}}\\)`], loesung: `\\(m_s = \\frac{${V(t1)} - ${V(0)}}{${t1}} = ${zt(m)}${Ein}\\)`, falsch: anders([{ werte: [-m], hinweis: 'Reihenfolge: Endwert minus Anfangswert. Die Rate ist negativ.' }], [m]) }),
      rate,
      deutung('Deutung', 'Wann fließt am meisten pro Minute ab?', ['ganz am Anfang', 'ganz am Ende', 'während der ganzen Zeit gleich viel'], [`Vergleiche den Betrag von \\(V'(t)\\) zu verschiedenen Zeiten.`, `\\(|V'(t)| = ${2 * c}(${T} - t)\\): Für welches \\(t\\) ist das am größten?`], ['Am Ende ist kaum noch etwas darin, die Rate ist fast 0.', 'Dann wäre \\(V\\) eine Gerade. Hier ist es eine Parabel.'], 'Der Betrag der Änderungsrate ist bei \\(t = 0\\) am größten.'),
    ], grafik };
  }
  const tr = zufall(2, T - 4), r = 2 * c * (T - tr);
  return { text, teile: [
    Z({ titel: 'Zeitpunkt zur Abflussrate', frage: `Wann fließen momentan genau ${r} Liter pro Minute ab?`, felder: [{ label: 't =', soll: tr, nach: '\\text{ min}' }], tipps: ['Abfließen heißt: Die Änderungsrate ist negativ.', `Löse \\(V'(t) = -${r}\\). \\(${ausm}\\).`], loesung: `\\(${2 * c}t - ${2 * c * T} = -${r} \\Rightarrow t = ${tr}\\text{ min}\\)`, falsch: anders([{ werte: [T + r / (2 * c)], hinweis: 'Vorzeichen: \\(V\'(t)\\) ist negativ, also \\(V\'(t) = -' + r + '\\).' }], [tr]) }),
    Z({ titel: 'Restmenge', frage: 'Wie viel ist in diesem Moment noch im Behälter?', felder: [{ label: 'V =', soll: V(tr), nach: '\\text{ L}' }], tipps: ['Setze den Zeitpunkt in \\(V\\) ein, nicht in \\(V\'\\).', `\\(V(${tr}) = ${c} \\cdot (${T} - ${tr})^2\\)`], loesung: `\\(V(${tr}) = ${V(tr)}\\text{ L}\\)` }),
    Z({ titel: 'Halbe Menge', frage: 'Nach wie vielen Minuten ist nur noch die Hälfte darin? (auf zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: +(T * (1 - Math.SQRT1_2)).toFixed(2), nach: '\\text{ min}' }], tipps: [`Setze \\(V(t) = ${V(0) / 2}\\).`, `\\((${T} - t)^2 = \\frac{${T * T}}{2}\\): Wurzel ziehen.`], loesung: `\\(t = ${T} - \\frac{${T}}{\\sqrt{2}} \\approx ${zt(T * (1 - Math.SQRT1_2))}\\text{ min}\\)`, falsch: anders([{ werte: [T / 2], hinweis: 'Die Menge nimmt nicht gleichmäßig ab. Löse \\(V(t) = \\) halbe Anfangsmenge.' }], [T * (1 - Math.SQRT1_2)]) }),
  ], grafik };
}

function kosten(stufe) {
  const k = zufall(2, 5), m = wahl([2, 3, 6, 9]), F = wahl([20, 50, 80]);
  const b = 3 * k * k + m;
  const K = (x) => x ** 3 - 3 * k * x * x + b * x + F, Kp = (x) => 3 * x * x - 6 * k * x + b;
  const firma = wahl(['Eine Töpferei', 'Ein Fahrradwerk', 'Eine Saftkelterei']);
  const text = `${firma} hat bei einer Produktion von \\(x\\) Mengeneinheiten (ME) die Kosten \\(K(x) = x^3 - ${3 * k}x^2 + ${b}x + ${F}\\) (in Geldeinheiten, GE).`;
  const grafik = kontextGrafik({ funktionen: [(x) => (x >= 0 ? K(x) : NaN)], x: [0, 2 * k + 2], y: [0, K(2 * k + 2)] });
  const Ein = E(['GE', 'ME']);
  const x1 = zufall(1, 2 * k + 2);
  const grenz = Z({ titel: 'Grenzkosten', frage: `Die Grenzkosten sind die momentane Änderungsrate der Kosten. Wie hoch sind sie bei ${x1} ME?`, felder: [{ label: `K'(${x1}) =`, soll: Kp(x1), nach: Ein }],
    tipps: ['Grenzkosten sind \\(K\'(x)\\).', `\\(K'(x) = 3x^2 - ${6 * k}x + ${b}\\)`], loesung: `\\(K'(${x1}) = ${Kp(x1)}${Ein}\\)`, falsch: anders([{ werte: [K(x1)], hinweis: 'Das sind die Gesamtkosten. Gefragt ist ihre Ableitung.' }, { werte: [K(x1) / x1], hinweis: 'Das sind die Kosten pro Stück im Durchschnitt, nicht die Grenzkosten.' }], [Kp(x1)]) });
  if (stufe === 'leicht') {
    return { text, teile: [
      Z({ titel: 'Fixkosten', frage: 'Wie hoch sind die Fixkosten (Kosten ohne Produktion)?', felder: [{ label: 'K(0) =', soll: F, nach: '\\text{ GE}' }], tipps: ['Ohne Produktion ist \\(x = 0\\).', 'Alle Summanden mit \\(x\\) fallen weg.'], loesung: `\\(K(0) = ${F}\\text{ GE}\\)` }),
      grenz,
    ], grafik };
  }
  const minimum = Z({ titel: 'Kleinste Grenzkosten', frage: 'Bei welcher Menge sind die Grenzkosten am kleinsten, und wie hoch sind sie dann?', felder: [{ label: 'x =', soll: k, nach: '\\text{ ME}' }, { label: "K'(x) =", soll: m, nach: Ein }],
    tipps: ['Die Grenzkosten \\(K\'\\) haben ihr Minimum, wo \\(K\'\'(x) = 0\\) ist.', `\\(K''(x) = 6x - ${6 * k}\\)`], loesung: `\\(K''(x) = 0 \\Rightarrow x = ${k},\\ K'(${k}) = ${m}${Ein}\\)`, falsch: anders([{ werte: [k, K(k)], hinweis: 'Der zweite Wert ist \\(K\'(x)\\), nicht die Gesamtkosten.' }], [k, m]) });
  if (stufe === 'mittel') return { text, teile: [grenz, minimum, deutung('Deutung', `Was bedeutet \\(K'(${x1}) = ${Kp(x1)}\\) ungefähr?`, [`Eine zusätzliche Mengeneinheit kostet dort etwa ${Kp(x1)} GE mehr.`, `${x1} ME kosten zusammen ${Kp(x1)} GE.`, `Jede der ${x1} ME kostet im Durchschnitt ${Kp(x1)} GE.`], ['Die Ableitung beschreibt, wie sich die Kosten bei einer kleinen Mengenänderung ändern.', 'Achte auf die Einheit GE pro ME.'], ['Die Gesamtkosten sind \\(K(x)\\).', 'Der Durchschnitt wäre \\(K(x) : x\\).'], 'Grenzkosten: ungefähre Mehrkosten für die nächste Einheit.')], grafik };
  const d = zufall(1, 3), g = Kp(k + d);
  return { text, teile: [minimum,
    Z({ titel: 'Mengen zu gegebenen Grenzkosten', frage: `Bei welchen beiden Mengen betragen die Grenzkosten ${g} GE/ME? Gib die kleinere zuerst an.`, felder: [{ label: 'x_1 =', soll: k - d }, { label: 'x_2 =', soll: k + d }], tipps: [`Löse \\(K'(x) = ${g}\\).`, `\\(3x^2 - ${6 * k}x ${b - g < 0 ? '-' : '+'} ${Math.abs(b - g)} = 0\\): durch 3 teilen, dann pq-Formel.`], loesung: `\\(x_1 = ${k - d},\\ x_2 = ${k + d}\\)` }),
    deutung('Deutung', `Was passiert mit den Kosten für Mengen größer als ${k} ME?`, ['Sie steigen, und zwar immer steiler.', 'Sie sinken.', 'Sie steigen immer flacher.'], ['Prüfe die Vorzeichen von \\(K\'\\) und \\(K\'\'\\).', `Für \\(x > ${k}\\) ist \\(K''(x) > 0\\).`], ['\\(K\'(x)\\) ist immer positiv: Mehr Produktion kostet mehr.', 'Flacher hieße \\(K\'\'(x) < 0\\).'], `\\(K'(x) > 0\\) und \\(K''(x) > 0\\) für \\(x > ${k}\\): progressives Wachstum.`),
  ], grafik };
}

function medikament(stufe) {
  const T = wahl([6, 9, 12, 15]), a = wahl({ 6: [0.1, 0.2, 0.25, 0.5], 9: [0.04, 0.05, 0.1], 12: [0.02, 0.03, 0.05], 15: [0.01, 0.02, 0.03] }[T]);
  const c = (t) => a * t * (t - T) ** 2, cp = (t) => a * (t - T) * (3 * t - T), tm = T / 3, tw = (2 * T) / 3;
  const ausm = `c(t) = ${zt(a)}t^3 - ${zt(2 * a * T)}t^2 + ${zt(a * T * T)}t`;
  const abl = `c'(t) = ${zt(3 * a)}t^2 - ${zt(4 * a * T)}t + ${zt(a * T * T)}`;
  const text = `Nach Einnahme einer Tablette wird die Konzentration des Wirkstoffs im Blut durch \\(${ausm}\\) beschrieben (\\(t\\) in Stunden mit \\(0 \\le t \\le ${T}\\), \\(c\\) in mg/l).`;
  const grafik = kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? c(t) : NaN)], x: [0, T], y: [0, c(tm)] });
  const Ein = E(['mg/l', 'h']);
  const rate = (t1) => Z({ titel: 'Änderungsrate', frage: `Wie schnell ändert sich die Konzentration ${t1 === 0 ? 'direkt bei der Einnahme (\\(t = 0\\))' : `nach ${t1} Stunden`}?`, felder: [{ label: `c'(${t1}) =`, soll: +cp(t1).toFixed(4), nach: Ein }], tipps: ['Gesucht ist die Ableitung an dieser Stelle.', `\\(${abl}\\)`], loesung: `\\(c'(${t1}) = ${zt(cp(t1), 4)}${Ein}\\)`, falsch: anders([{ werte: [c(t1)], hinweis: 'Das ist die Konzentration. Gefragt ist ihre Änderungsrate.' }], [cp(t1)]) });
  const max = Z({ titel: 'Höchste Konzentration', frage: 'Wann ist die Konzentration am höchsten, und wie hoch ist sie?', felder: [{ label: 't =', soll: tm, nach: '\\text{ h}' }, { label: 'c =', soll: +c(tm).toFixed(4), nach: '\\,\\tfrac{\\text{mg}}{\\text{l}}' }], tipps: ['Löse \\(c\'(t) = 0\\) und entscheide, welche Lösung das Maximum ist.', `\\(${abl} = 0\\): durch \\(${zt(3 * a)}\\) teilen, pq-Formel.`], loesung: `\\(t = ${tm}\\text{ h},\\ c = ${zt(c(tm), 4)}\\,\\tfrac{\\text{mg}}{\\text{l}}\\)`, falsch: anders([{ werte: [T, 0], hinweis: 'Bei dieser Lösung ist die Konzentration wieder 0: Das ist das Minimum.' }], [tm, c(tm)]) });
  if (stufe === 'leicht') {
    const t1 = zufall(tm + 1, T - 1), r = +cp(t1).toFixed(4);
    return { text, teile: [rate(t1), deutung('Deutung', `Was sagt das Vorzeichen von \\(c'(${t1}) = ${zt(r, 4)}\\)?`, ['Der Körper baut zu diesem Zeitpunkt Wirkstoff ab: Die Konzentration sinkt.', 'Die Konzentration ist negativ.', 'Die Konzentration steigt.'], ['\\(c\'\\) ist eine Änderungsrate.', 'Negativ heißt: Der Wert wird kleiner.'], ['Die Konzentration selbst ist \\(c(t)\\) und nie negativ.', 'Steigen hieße \\(c\'(t) > 0\\).'], 'Negative Änderungsrate: Die Konzentration nimmt ab.')], grafik };
  }
  if (stufe === 'mittel') return { text, teile: [rate(0), max], grafik };
  return { text, teile: [max,
    Z({ titel: 'Stärkster Abbau', frage: 'Wann nimmt die Konzentration am stärksten ab, und wie groß ist dann die Änderungsrate?', felder: [{ label: 't =', soll: tw, nach: '\\text{ h}' }, { label: "c'(t) =", soll: +cp(tw).toFixed(4), nach: Ein }], tipps: ['Am stärksten ist die Abnahme, wo \\(c\'\\) ein Minimum hat: an der Wendestelle.', `Löse \\(c''(t) = 0\\).`], loesung: `\\(c''(t) = 0 \\Rightarrow t = ${tw}\\text{ h},\\ c'(${tw}) = ${zt(cp(tw), 4)}${Ein}\\)`, falsch: anders([{ werte: [tm, 0], hinweis: 'Dort ist die Konzentration am höchsten. Gesucht ist die Wendestelle.' }], [tw, cp(tw)]) }),
    rate(0),
  ], grafik };
}

const BAU = { auto, temperatur, wasserstand, tank, kosten, medikament };
const stufenListe = (stufe) => Object.values(BAU).map((g) => () => g(stufe));
const VORLAGEN = { leicht: stufenListe('leicht'), mittel: stufenListe('mittel'), schwer: stufenListe('schwer') };
const KARTE = artenAusKarte([
  { id: 'auto', titel: 'Bewegung: Weg und Geschwindigkeit', g: auto },
  { id: 'temperatur', titel: 'Temperaturverlauf', g: temperatur },
  { id: 'wasserstand', titel: 'Wasserstand', g: wasserstand },
  { id: 'tank', titel: 'Behälter leeren', g: tank },
  { id: 'kosten', titel: 'Kosten und Grenzkosten', g: kosten },
  { id: 'medikament', titel: 'Wirkstoff im Blut', g: medikament },
], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

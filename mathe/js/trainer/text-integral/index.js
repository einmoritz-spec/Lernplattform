// Textaufgaben: Integral als rekonstruierter Bestand

import { zahlSchritt as Z, wahl, zufall, zt, kontextGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

// falsche Einzelwerte als Fehlerfälle; Werte, die der richtigen Antwort entsprechen, werden verworfen
const fa = (soll, liste) => liste.filter(([v]) => Math.abs(v - soll) > 0.02 + Math.abs(soll) * 1e-4).map(([v, hinweis]) => ({ werte: [v], hinweis }));

// Lineare Änderungsrate r(t) = a·t + b: Zufluss (Liter) oder Geschwindigkeit (m/s) – gleicher Aufbau
function linear({ text, a, b, T, V0, einheit, rateEinheit, fA, fB, fC, fD, rechts, bestandLabel, teilA = 'Zufluss', nm = 'r', Nm = 'R', zeitW = 'Minute' }) {
  const r = (t) => a * t + b, F = (t) => (a / 2) * t * t + b * t, t1 = zufall(1, T - 1);
  const Rt = `${zt(a / 2)}t^2 + ${b}t`;
  const fn = `${nm}(t)`, Fn = `${Nm}`;
  const grafik = kontextGrafik({ funktionen: [r, { f: (t) => (t >= 0 && t <= T ? r(t) : NaN), farbe: '#2563eb' }], x: [0, T + 1], y: [0, r(T)] });
  return { text, grafik,
    teile: [
      Z({ titel: teilA, frage: fA(T), felder: [{ label: `\\int_0^{${T}} ${fn}\\,dt =`, soll: F(T), nach: einheit }], tipps: [`Stammfunktion \\(${Fn}(t) = ${Rt}\\)`, `Setze ${T} in \\(${Fn}(t)\\) ein; \\(${Fn}(0) = 0\\), also bleibt nur \\(${Fn}(${T})\\).`],
        falsch: fa(F(T), [[r(T) * T, `${rechts.konstant} Hier ändert sich \\(${fn}\\) ständig – darum integrierst du.`], [b * T, `Mit \\(${nm}(0)\\) mal Zeit rechnest du, als bliebe ${rechts.gleich}. Sie wächst aber: Integral statt Produkt.`]]),
        loesung: `\\(\\int_0^{${T}} ${fn}\\,dt = ${zt(F(T))}${einheit}\\)` }),
      Z({ titel: 'Bestand', frage: fB(T), felder: [{ label: `${bestandLabel}(${T}) =`, soll: V0 + F(T), nach: einheit }], tipps: ['Anfangsbestand + Zuwachs', `Rechne \\(${bestandLabel}(${T}) = ${V0} + \\int_0^{${T}} ${fn}\\,dt\\); das Integral hast du in Teil a) berechnet.`],
        falsch: V0 ? fa(V0 + F(T), [[F(T), 'Zu Beginn war schon etwas da: Anfangsbestand und Zuwachs addieren.'], [V0, 'Das ist nur der Anfangsbestand – der Zuwachs kommt noch dazu.']]) : [],
        loesung: `\\(${bestandLabel}(${T}) = ${V0} + ${zt(F(T))} = ${zt(V0 + F(T))}${einheit}\\)` }),
      Z({ titel: 'Zwischen zwei Zeitpunkten', frage: fC(t1, T), felder: [{ label: '\\Delta = ', soll: F(T) - F(t1), nach: einheit }], tipps: [`\\(\\int_{${t1}}^{${T}} ${fn}\\,dt = ${Fn}(${T}) - ${Fn}(${t1})\\)`, `Berechne \\(${Fn}(${T})\\) und \\(${Fn}(${t1})\\) einzeln mit \\(${Fn}(t) = ${Rt}\\) und ziehe dann ab.`],
        falsch: fa(F(T) - F(t1), [[F(T), `Das ist der Zuwachs ab ${zeitW} 0. Es soll erst ab ${t1} gezählt werden: untere Grenze abziehen.`], [F(t1), `Das ist der Zuwachs bis ${t1}. Gefragt ist der Zuwachs danach.`], [r(T) - r(t1), 'Das ist der Unterschied der Werte von \\(${nm}\\). Gefragt ist die Menge: Das Integral zwischen den Zeitpunkten.'], [F(T) + F(t1), 'Die untere Grenze wird abgezogen, nicht addiert.']]), loesung: `\\(\\Delta = ${zt(F(T))} - ${zt(F(t1))} = ${zt(F(T) - F(t1))}${einheit}\\)` }),
      Z({ titel: 'Mittlere Rate', frage: fD(T), felder: [{ label: '\\bar ${nm} =', soll: F(T) / T, nach: rateEinheit }], tipps: ['Zuwachs durch Zeit.', `Mittlere Rate = Gesamtmenge geteilt durch Zeitspanne: das Integral aus Teil a) durch ${T}.`],
        falsch: fa(F(T) / T, [[F(T), 'Das ist die Gesamtmenge. Für die mittlere Rate musst du noch durch die Zeitspanne teilen.'], [r(T), 'Das ist der Wert am Ende, nicht der Durchschnitt über die ganze Zeit.'], [b, 'Das ist der Wert am Anfang, nicht der Durchschnitt über die ganze Zeit.']]), loesung: `\\(\\bar ${nm} = \\dfrac{${zt(F(T))}}{${T}} = ${zt(F(T) / T)}${rateEinheit}\\)` }),
    ] };
}

function zufluss() {
  const a = wahl([2, 3, 4, 5, 6]), b = wahl([20, 30, 40, 50]), T = wahl([4, 6, 8, 10]), V0 = wahl([0, 100, 200, 300]);
  const [was, wo] = wahl([['Wasser', 'einen Tank'], ['Wasser', 'eine Zisterne'], ['Wasser', 'ein Becken im Garten'], ['Wasser', 'einen Wasserbehälter'], ['Heizöl', 'einen Öltank']]);
  const anfang = V0 ? `Zu Beginn sind ${V0} Liter im Behälter.` : 'Zu Beginn ist der Behälter leer.';
  return linear({
    text: `In ${wo} fließt ${was} mit der Rate \\(r(t) = ${a}t + ${b}\\) (Liter pro Minute, \\(t\\) in Minuten). ${anfang}`,
    a, b, T, V0, einheit: '\\text{ l}', rateEinheit: '\\,\\tfrac{\\text{l}}{\\text{min}}', bestandLabel: 'V',
    fA: (t) => `Wie viele Liter fließen in den ersten ${t} Minuten zu?`, fB: (t) => `Wie viel ${was} ist nach ${t} Minuten ${wo === 'einen Tank' ? 'im Tank' : 'im Behälter'}?`,
    fC: (t1, t) => `Wie viel fließt zwischen Minute ${t1} und Minute ${t} zu?`, fD: (t) => `Wie groß ist die durchschnittliche Zuflussrate in den ersten ${t} Minuten?`,
    rechts: { konstant: 'Rate mal Zeit gilt nur bei konstanter Rate.', gleich: 'die Rate gleich' },
  });
}

function weg() {
  const fahrzeug = wahl(['auto', 'auto', 'rad']);
  const a = fahrzeug === 'auto' ? wahl([0.5, 1, 1.5, 2]) : wahl([0.1, 0.2, 0.3]);
  const b = fahrzeug === 'auto' ? wahl([2, 3, 4, 5]) : wahl([2, 3, 4]);
  const T = fahrzeug === 'auto' ? wahl([6, 8, 10]) : wahl([10, 15, 20]);
  const V0 = wahl([0, 20, 50]);
  const [wer, subj] = fahrzeug === 'auto' ? ['Ein Auto beschleunigt nach dem Anrollen', 'das Auto'] : ['Eine Radfahrerin wird auf einer Strecke schneller', 'die Radfahrerin'];
  const start = V0 ? `Zu Beginn ist ${subj} ${V0} m hinter der Startlinie.` : `Zu Beginn steht ${subj} genau an der Startlinie.`;
  return linear({
    text: `${wer} mit der Geschwindigkeit \\(v(t) = ${zt(a)}t + ${b}\\) (Meter pro Sekunde, \\(t\\) in Sekunden). ${start}`,
    a, b, T, V0, einheit: '\\text{ m}', rateEinheit: '\\,\\tfrac{\\text{m}}{\\text{s}}', bestandLabel: 's', teilA: 'Strecke', nm: 'v', Nm: 'S', zeitW: 'Sekunde',
    fA: (t) => `Welche Strecke legt ${subj} in den ersten ${t} Sekunden zurück?`, fB: (t) => `Wie weit hinter der Startlinie ist ${subj} nach ${t} Sekunden?`,
    fC: (t1, t) => `Welche Strecke legt ${subj} zwischen Sekunde ${t1} und Sekunde ${t} zurück?`, fD: (t) => `Wie groß ist die Durchschnittsgeschwindigkeit in den ersten ${t} Sekunden?`,
    rechts: { konstant: 'Geschwindigkeit mal Zeit gilt nur bei gleichbleibender Geschwindigkeit.', gleich: 'die Geschwindigkeit gleich' },
  });
}

function parabel() {
  const [wo, T, cs] = wahl([['wasser', 6, [1, 2, 3]], ['bad', 12, [1, 2]], ['baeckerei', 6, [2, 3, 4, 5]]]);
  const c = wahl(cs);
  const r = (t) => c * t * (T - t), F = (t) => c * (T * t * t / 2 - (t ** 3) / 3);
  const gesamt = (c * T ** 3) / 6, rmax = (c * T * T) / 4;
  const [text, mengeE, rateE, , , zeitE] = {
    wasser: [`Ein Wasserhahn wird langsam aufgedreht und danach wieder zugedreht. Die Durchflussrate beträgt \\(r(t) = ${c}\\,t\\,(${T} - t)\\) (Liter pro Minute, \\(t\\) in Minuten, \\(0 \\le t \\le ${T}\\)).`, '\\text{ l}', '\\,\\tfrac{\\text{l}}{\\text{min}}', 'Wasser', 'Minuten', 'Minute'],
    bad: [`Ein Freibad ist 12 Stunden lang geöffnet. Näherungsweise betreten es \\(r(t) = ${c}\\,t\\,(${T} - t)\\) Personen pro Stunde (\\(t\\) in Stunden nach der Öffnung, \\(0 \\le t \\le ${T}\\)).`, '\\text{ Personen}', '\\,\\tfrac{\\text{Personen}}{\\text{h}}', 'Personen', 'Stunden', 'Stunde'],
    baeckerei: [`Eine Bäckerei hat von 6 bis 12 Uhr geöffnet. Die Zahl der Kundinnen und Kunden, die eintreffen, wird beschrieben durch \\(r(t) = ${c}\\,t\\,(${T} - t)\\) pro Stunde (\\(t\\) in Stunden nach 6 Uhr, \\(0 \\le t \\le ${T}\\)).`, '\\text{ Kunden}', '\\,\\tfrac{\\text{Kunden}}{\\text{h}}', 'Kunden', 'Stunden', 'Stunde'],
  }[wo];
  const frageGes = { wasser: 'Wie viel Wasser fließt insgesamt, bis der Hahn wieder zu ist?', bad: 'Wie viele Personen betreten das Bad insgesamt an diesem Tag?', baeckerei: 'Wie viele Kunden kommen insgesamt?' }[wo];
  const frageHaelfte = { wasser: `Wie viel davon fließt in den ersten ${T / 2} Minuten?`, bad: `Wie viele davon kommen in den ersten ${T / 2} Stunden?`, baeckerei: `Wie viele davon kommen in den ersten ${T / 2} Stunden (also bis 9 Uhr)?` }[wo];
  const frageMax = { wasser: 'Wann ist der Durchfluss am größten und wie groß ist er dann?', bad: 'Wann kommen die meisten Personen pro Stunde und wie viele sind es dann?', baeckerei: 'Wann kommen die meisten Kunden pro Stunde und wie viele sind es dann?' }[wo];
  const frageMittel = { wasser: `Wie groß ist die durchschnittliche Durchflussrate in den ersten ${T} Minuten?`, bad: 'Wie viele Personen pro Stunde kommen im Durchschnitt?', baeckerei: 'Wie viele Kunden pro Stunde kommen im Durchschnitt?' }[wo];
  const R = `${c}\\left(${T / 2}t^2 - \\tfrac{t^3}{3}\\right)`;
  return { text,
    teile: [
      Z({ titel: 'Höchstwert', frage: frageMax, felder: [{ label: 't =', soll: T / 2, nach: `\\text{ ${zeitE === 'Minute' ? 'min' : 'h'}}` }, { label: 'r_{\\max} =', soll: rmax, nach: rateE }], tipps: ['Die Parabel ist symmetrisch zwischen ihren Nullstellen.', `Die Nullstellen von \\(r\\) sind \\(0\\) und \\(${T}\\): Der Scheitel liegt in der Mitte. Setze dann \\(t\\) in \\(r(t)\\) ein.`],
        falsch: [{ werte: [T, 0], hinweis: `Bei \\(t = ${T}\\) ist die Rate wieder 0 – das ist eine Nullstelle, kein Höchstwert.` }], loesung: `\\(t = ${T / 2}\\), \\(r(${T / 2}) = ${zt(rmax)}${rateE}\\)` }),
      Z({ titel: 'Gesamtmenge', frage: frageGes, felder: [{ label: `\\int_0^{${T}} r(t)\\,dt =`, soll: gesamt, nach: mengeE }], tipps: [`Stammfunktion \\(R(t) = ${R}\\)`, `Setze ${T} ein; \\(R(0) = 0\\).`],
        falsch: fa(gesamt, [[rmax * T, 'Höchstwert mal Dauer wäre ein Rechteck. Die Rate ist aber meist kleiner als der Höchstwert: Integriere.'], [(rmax * T) / 2, 'Das wäre ein Dreieck. Der Graph ist aber eine Parabel – integriere mit der Stammfunktion.']]), loesung: `\\(\\int_0^{${T}} r(t)\\,dt = ${zt(gesamt)}${mengeE}\\)` }),
      Z({ titel: 'Erste Hälfte', frage: frageHaelfte, felder: [{ label: '\\int_0^{' + T / 2 + '} r(t)\\,dt =', soll: gesamt / 2, nach: mengeE }], tipps: ['Symmetrie!', `Der Graph ist symmetrisch zu \\(t = ${T / 2}\\): Welcher Anteil der Gesamtmenge liegt links davon?`],
        falsch: fa(gesamt / 2, [[gesamt, `Das ist die Gesamtmenge. Gefragt ist nur der Teil bis \\(t = ${T / 2}\\).`]]), loesung: `\\(\\tfrac{1}{2} \\cdot ${zt(gesamt)} = ${zt(gesamt / 2)}${mengeE}\\)` }),
      Z({ titel: 'Mittlere Rate', frage: frageMittel, felder: [{ label: '\\bar r =', soll: gesamt / T, nach: rateE }], tipps: ['Gesamtmenge durch Zeit.', `Teile die Gesamtmenge aus Teil b) durch ${T}.`],
        falsch: fa(gesamt / T, [[gesamt, 'Das ist die Gesamtmenge. Teile noch durch die Zeitspanne.'], [rmax, 'Das ist der Höchstwert, nicht der Durchschnitt.']]), loesung: `\\(\\bar r = \\dfrac{${zt(gesamt)}}{${T}} = ${zt(gesamt / T)}${rateE}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? r(t) : NaN)], x: [0, T], y: [0, rmax] }) };
}

function solar() {
  const [tag, start, D, Ps, was] = wahl([
    ['Sommertag', 6, 12, [4, 5, 6, 7, 8], 'Eine Solaranlage auf dem Hausdach'], ['Sommertag', 7, 12, [4, 5, 6, 7], 'Eine Photovoltaikanlage'],
    ['Frühlingstag', 7, 10, [3, 4, 5, 6], 'Eine Solaranlage'], ['Wintertag', 8, 8, [1.5, 2, 2.5, 3], 'Eine Solaranlage'],
    ['Sommertag', 5, 14, [5, 6, 7, 8], 'Eine große Dachanlage'], ['Sommertag', 6, 12, [0.4, 0.6, 0.8], 'Ein Balkonkraftwerk'],
  ]);
  const P = wahl(Ps), ende = start + D, mitte = start + D / 2;
  const p = (t) => (t >= 0 && t <= D ? P * Math.sin((Math.PI / D) * t) : 0);
  const E = ((2 * D) / Math.PI) * P, Pz = zt(P);
  return { text: `${was} liefert an einem ${tag} zwischen ${start} und ${ende} Uhr die Leistung \\(p(t) = ${Pz} \\sin\\left(\\tfrac{\\pi}{${D}}t\\right)\\) (kW, \\(t\\) in Stunden nach ${start} Uhr).`,
    teile: [
      Z({ titel: 'Höchste Leistung', frage: 'Wann ist die Leistung am größten und wie groß ist sie?', felder: [{ label: '\\text{Uhrzeit} =', soll: mitte, nach: '\\text{ Uhr}' }, { label: 'p_{\\max} =', soll: P, nach: '\\text{ kW}' }], tipps: ['Sinus ist maximal bei \\(\\frac{\\pi}{2}\\).', `Setze \\(\\frac{\\pi}{${D}}t = \\frac{\\pi}{2}\\) und löse nach \\(t\\) auf. Beachte: \\(t\\) zählt die Stunden ab ${start} Uhr, die Frage will die Uhrzeit.`],
        falsch: [{ werte: [D / 2, P], hinweis: `\\(t = ${D / 2}\\) ist richtig, aber \\(t\\) zählt ab ${start} Uhr. Gefragt ist die Uhrzeit.` }, { werte: [mitte, 1], hinweis: `Der Sinus ist maximal 1, die Leistung ist aber \\(p(t) = ${Pz}\\sin(\\dots)\\): Setze das Maximum in die ganze Funktion ein.` }], loesung: `\\(t = ${D / 2}\\) (${mitte} Uhr), \\(p_{\\max} = ${Pz}\\text{ kW}\\)` }),
      Z({ titel: 'Tagesenergie', frage: 'Wie viel Energie wird an diesem Tag geliefert? (zwei Nachkommastellen)', felder: [{ label: 'E \\approx', soll: E, nach: '\\text{ kWh}' }],
        tipps: [`\\(\\int_0^{${D}} ${Pz}\\sin\\left(\\tfrac{\\pi}{${D}}t\\right)dt = \\left[-\\tfrac{${D} \\cdot ${Pz}}{\\pi}\\cos\\left(\\tfrac{\\pi}{${D}}t\\right)\\right]_0^{${D}}\\)`, `Beim Aufleiten von \\(\\sin(\\frac{\\pi}{${D}}t)\\) teilst du durch die innere Ableitung \\(\\frac{\\pi}{${D}}\\), also Faktor \\(\\frac{${D}}{\\pi}\\). Setze dann ${D} und 0 in \\(-\\cos\\) ein.`],
        falsch: fa(E, [[E / 2, 'Der Cosinus wird an beiden Grenzen berechnet: \\(-\\cos(\\pi) - (-\\cos(0)) = 1 + 1 = 2\\). Nicht nur eine Grenze einsetzen.'], [((P * Math.PI) / D) * 2, `Beim Aufleiten wird durch \\(\\frac{\\pi}{${D}}\\) geteilt (Faktor \\(\\frac{${D}}{\\pi}\\)), nicht damit multipliziert.`], [P * D, 'Höchstleistung mal Dauer wäre ein Rechteck – die Leistung ist aber meist kleiner als das Maximum. Integriere.']]), loesung: `\\(E = \\dfrac{${2 * D} \\cdot ${Pz}}{\\pi} \\approx ${zt(E)}\\text{ kWh}\\)` }),
      Z({ titel: 'Vormittag', frage: `Wie viel davon wird bis ${mitte} Uhr geliefert?`, felder: [{ label: 'E_1 \\approx', soll: E / 2, nach: '\\text{ kWh}' }], tipps: ['Symmetrie!', `Bis ${mitte} Uhr ist \\(t = ${D / 2}\\). Der Graph ist symmetrisch zu \\(t = ${D / 2}\\): Welcher Teil der Tagesenergie liegt links davon?`],
        falsch: fa(E / 2, [[E, `Das ist die Energie des ganzen Tages. Gefragt ist nur die Zeit bis ${mitte} Uhr, also bis \\(t = ${D / 2}\\).`]]), loesung: `\\(E_1 = \\tfrac{E}{2} \\approx ${zt(E / 2)}\\text{ kWh}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [p], x: [0, D], y: [0, P] }) };
}

// Abnehmende Abflussrate r(t) = A·e^(−k·t)
function abfluss() {
  const k = wahl([0.1, 0.2, 0.25, 0.5]), A = wahl([20, 30, 40, 50]), m = wahl([1, 2, 3]);
  const T = Math.round((m / k) * 100) / 100, G = A / k, V0 = G + wahl([100, 200, 300]);
  const r = (t) => A * Math.exp(-k * t), F = (t) => G * (1 - Math.exp(-k * t));
  const rt = `${A}\\,e^{-${zt(k)}t}`, Rt = `-${zt(G)}\\,e^{-${zt(k)}t}`;
  const halb = Math.log(2) / k;
  return { text: `Aus einem Tank mit ${V0} Litern wird Wasser abgelassen. Weil das Ventil allmählich verstopft, nimmt die Abflussrate ab: \\(r(t) = ${rt}\\) (Liter pro Minute, \\(t\\) in Minuten).`,
    teile: [
      Z({ titel: 'Abgeflossene Menge', frage: `Wie viel Wasser fließt in den ersten ${zt(T)} Minuten ab? (zwei Nachkommastellen)`, felder: [{ label: `\\int_0^{${zt(T)}} r(t)\\,dt \\approx`, soll: F(T), nach: '\\text{ l}' }], tipps: [`Stammfunktion \\(R(t) = ${Rt}\\)`, `Berechne \\(R(${zt(T)}) - R(0)\\); es ist \\(R(0) = -${zt(G)}\\).`],
        falsch: fa(F(T), [[A * T, 'Rate mal Zeit gilt nur bei konstanter Rate. Hier nimmt \\(r(t)\\) ab – darum integrierst du.'], [G, 'Das ist die Menge für unendlich lange Zeit. Setze die obere Grenze ein.'], [G * Math.exp(-k * T), 'Die untere Grenze fehlt: \\(R(T) - R(0)\\), nicht nur \\(R(T)\\).']]), loesung: `\\(${zt(G)}\\,(1 - e^{-${zt(k * T)}}) \\approx ${zt(F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Inhalt', frage: `Wie viel Wasser ist nach ${zt(T)} Minuten noch im Tank?`, felder: [{ label: 'V \\approx', soll: V0 - F(T), nach: '\\text{ l}' }], tipps: ['Anfangsinhalt minus abgeflossene Menge.', 'Die abgeflossene Menge hast du in Teil a) berechnet.'],
        falsch: fa(V0 - F(T), [[F(T), 'Das ist die abgeflossene Menge. Gefragt ist, was noch im Tank ist.'], [V0 + F(T), 'Abgeflossenes Wasser wird abgezogen, nicht addiert.']]), loesung: `\\(V = ${V0} - ${zt(F(T))} \\approx ${zt(V0 - F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Auf lange Sicht', frage: 'Wie viel Wasser fließt insgesamt ab, wenn das Ventil unbegrenzt lange offen bleibt?', felder: [{ label: '\\int_0^{\\infty} r(t)\\,dt =', soll: G, nach: '\\text{ l}' }], tipps: ['Für \\(t \\to \\infty\\) geht \\(e^{-kt}\\) gegen 0.', `\\(R(\\infty) - R(0) = 0 - (-${zt(G)})\\)`],
        falsch: fa(G, [[F(T), 'Das ist nur die Menge in der angegebenen Zeit. Gefragt ist die Menge auf lange Sicht.'], [A, 'Das ist die Anfangsrate. Teile sie noch durch \\(k\\).']]), loesung: `\\(\\dfrac{${A}}{${zt(k)}} = ${zt(G)}\\text{ l}\\)` }),
      Z({ titel: 'Halbe Rate', frage: 'Nach wie vielen Minuten ist die Abflussrate auf die Hälfte der Anfangsrate gesunken? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: halb, nach: '\\text{ min}' }], tipps: [`\\(e^{-${zt(k)}t} = \\tfrac{1}{2}\\)`, 'Logarithmiere beide Seiten: \\(-k\\,t = \\ln\\frac{1}{2}\\).'],
        falsch: fa(halb, [[1 / (2 * k), 'Das wäre \\(\\frac{1}{2k}\\): Der Logarithmus fehlt. Löse \\(e^{-kt} = \\frac{1}{2}\\) mit \\(\\ln\\).'], [Math.log(2), 'Du musst noch durch \\(k\\) teilen.']]), loesung: `\\(t = \\dfrac{\\ln 2}{${zt(k)}} \\approx ${zt(halb)}\\text{ min}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 ? r(t) : NaN)], x: [0, Math.max(T * 1.5, 5)], y: [0, A] }) };
}

const VORLAGEN = { leicht: [zufluss, weg], mittel: [zufluss, weg, solar, parabel], schwer: [solar, parabel, abfluss, zufluss] };
const KARTE = artenAusKarte([{ id: 'zufluss', titel: 'Zufluss und Bestand', g: [zufluss, abfluss] }, { id: 'weg', titel: 'Geschwindigkeit und Weg', g: weg }, { id: 'energie', titel: 'Leistung und Energie', g: solar }, { id: 'flaeche', titel: 'Flächen im Sachkontext', g: parabel }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

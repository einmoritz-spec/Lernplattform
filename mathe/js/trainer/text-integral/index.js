// Textaufgaben: Integral als rekonstruierter Bestand

import { zahlSchritt as Z, auswahlSchritt as A_, termSchritt, stellen, wahl, zufall, zt, kontextGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

// falsche Einzelwerte als Fehlerfälle; Werte, die der richtigen Antwort entsprechen, werden verworfen
const fa = (soll, liste) => liste.filter(([v]) => Math.abs(v - soll) > 0.02 + Math.abs(soll) * 1e-4).map(([v, hinweis]) => ({ werte: [v], hinweis }));

// Lineare Änderungsrate r(t) = a·t + b: Zufluss (Liter) oder Geschwindigkeit (m/s) – gleicher Aufbau
const kf = (v) => (v === 1 ? '' : zt(v)); // Koeffizient vor t: nie „1t“

function linear({ kurz = false, text, a, b, T, V0, einheit, rateEinheit, fA, fB, fC, fD, rechts, bestandLabel, teilA = 'Zufluss', nm = 'r', Nm = 'R', zeitW = 'Minute' }) {
  const r = (t) => a * t + b, F = (t) => (a / 2) * t * t + b * t, t1 = zufall(1, T - 1);
  const Rt = `${kf(a / 2)}t^2 + ${b}t`;
  const fn = `${nm}(t)`, Fn = `${Nm}`;
  const grafik = kontextGrafik({ funktionen: [r, { f: (t) => (t >= 0 && t <= T ? r(t) : NaN), farbe: '#2563eb' }], x: [0, T + 1], y: [0, r(T)] });
  const alle = { text, grafik,
    teile: [
      Z({ titel: teilA, frage: fA(T), felder: [{ label: `\\int_0^{${T}} ${fn}\\,dt =`, soll: F(T), nach: einheit }], tipps: [`Stammfunktion \\(${Fn}(t) = ${Rt}\\)`, `Setze ${T} in \\(${Fn}(t)\\) ein; \\(${Fn}(0) = 0\\), also bleibt nur \\(${Fn}(${T})\\).`],
        falsch: fa(F(T), [[r(T) * T, `${rechts.konstant} Hier ändert sich \\(${fn}\\) ständig – darum integrierst du.`], [b * T, `Mit \\(${nm}(0)\\) mal Zeit rechnest du, als bliebe ${rechts.gleich}. Sie wächst aber: Integral statt Produkt.`]]),
        loesung: `\\(\\int_0^{${T}} ${fn}\\,dt = ${zt(F(T))}${einheit}\\)` }),
      Z({ titel: 'Bestand', frage: fB(T), felder: [{ label: `${bestandLabel}(${T}) =`, soll: V0 + F(T), nach: einheit }], tipps: ['Anfangsbestand + Zuwachs', `Rechne \\(${bestandLabel}(${T}) = ${V0} + \\int_0^{${T}} ${fn}\\,dt\\); das Integral hast du in Teil a) berechnet.`],
        falsch: V0 ? fa(V0 + F(T), [[F(T), 'Zu Beginn war schon etwas da: Anfangsbestand und Zuwachs addieren.'], [V0, 'Das ist nur der Anfangsbestand – der Zuwachs kommt noch dazu.']]) : [],
        loesung: `\\(${bestandLabel}(${T}) = ${V0} + ${zt(F(T))} = ${zt(V0 + F(T))}${einheit}\\)` }),
      Z({ titel: 'Zwischen zwei Zeitpunkten', frage: fC(t1, T), felder: [{ label: '\\Delta = ', soll: F(T) - F(t1), nach: einheit }], tipps: [`\\(\\int_{${t1}}^{${T}} ${fn}\\,dt = ${Fn}(${T}) - ${Fn}(${t1})\\)`, `Berechne \\(${Fn}(${T})\\) und \\(${Fn}(${t1})\\) einzeln mit \\(${Fn}(t) = ${Rt}\\) und ziehe dann ab.`],
        falsch: fa(F(T) - F(t1), [[F(T), `Das ist der Zuwachs ab ${zeitW} 0. Es soll erst ab ${t1} gezählt werden: untere Grenze abziehen.`], [F(t1), `Das ist der Zuwachs bis ${t1}. Gefragt ist der Zuwachs danach.`], [r(T) - r(t1), `Das ist der Unterschied der Werte von \\(${nm}\\). Gefragt ist das Integral zwischen den Zeitpunkten.`], [F(T) + F(t1), 'Die untere Grenze wird abgezogen, nicht addiert.']]), loesung: `\\(\\Delta = ${zt(F(T))} - ${zt(F(t1))} = ${zt(F(T) - F(t1))}${einheit}\\)` }),
      Z({ titel: 'Mittlere Rate', frage: fD(T), felder: [{ label: `\\bar ${nm} =`, soll: F(T) / T, nach: rateEinheit }], tipps: ['Zuwachs durch Zeit.', `Mittlere Rate = Gesamtmenge geteilt durch Zeitspanne: das Integral aus Teil a) durch ${T}.`],
        falsch: fa(F(T) / T, [[F(T), 'Das ist die Gesamtmenge. Für die mittlere Rate musst du noch durch die Zeitspanne teilen.'], [r(T), 'Das ist der Wert am Ende, nicht der Durchschnitt über die ganze Zeit.'], [b, 'Das ist der Wert am Anfang, nicht der Durchschnitt über die ganze Zeit.']]), loesung: `\\(\\bar ${nm} = \\dfrac{${zt(F(T))}}{${T}} = ${zt(F(T) / T)}${rateEinheit}\\)` }),
    ] };
  if (kurz) alle.teile = alle.teile.slice(0, 2);
  return alle;
}

function zuflussLinear(kurz) {
  const a = wahl([2, 3, 4, 5, 6]), b = wahl([20, 30, 40, 50]), T = wahl([4, 6, 8, 10]), V0 = wahl([0, 100, 200, 300]);
  const [was, wo] = wahl([['Wasser', 'einen Tank'], ['Wasser', 'eine Zisterne'], ['Wasser', 'ein Becken im Garten'], ['Wasser', 'einen Wasserbehälter'], ['Heizöl', 'einen Öltank']]);
  const anfang = V0 ? `Zu Beginn sind ${V0} Liter im Behälter.` : 'Zu Beginn ist der Behälter leer.';
  return linear({
    kurz,
    text: `In ${wo} fließt ${was} mit der Rate \\(r(t) = ${a}t + ${b}\\) (Liter pro Minute, \\(t\\) in Minuten). ${anfang}`,
    a, b, T, V0, einheit: '\\text{ l}', rateEinheit: '\\,\\tfrac{\\text{l}}{\\text{min}}', bestandLabel: 'V',
    fA: (t) => `Wie viele Liter fließen in den ersten ${t} Minuten zu?`, fB: (t) => `Wie viel ${was} ist nach ${t} Minuten ${wo === 'einen Tank' ? 'im Tank' : 'im Behälter'}?`,
    fC: (t1, t) => `Wie viel fließt zwischen Minute ${t1} und Minute ${t} zu?`, fD: (t) => `Wie groß ist die durchschnittliche Zuflussrate in den ersten ${t} Minuten?`,
    rechts: { konstant: 'Rate mal Zeit gilt nur bei konstanter Rate.', gleich: 'die Rate gleich' },
  });
}

function wegLinear(kurz) {
  const fahrzeug = wahl(['auto', 'auto', 'rad']);
  const a = fahrzeug === 'auto' ? wahl([0.5, 1, 1.5, 2]) : wahl([0.1, 0.2, 0.3]);
  const b = fahrzeug === 'auto' ? wahl([2, 3, 4, 5]) : wahl([2, 3, 4]);
  const T = fahrzeug === 'auto' ? wahl([6, 8, 10]) : wahl([10, 15, 20]);
  const V0 = wahl([0, 20, 50]);
  const [wer, subj] = fahrzeug === 'auto' ? ['Ein Auto fährt an einer Startlinie vorbei und beschleunigt', 'das Auto'] : ['Eine Radfahrerin wird auf einer Strecke schneller', 'die Radfahrerin'];
  const start = V0 ? `Zu Beginn ist ${subj} schon ${V0} m von der Startlinie entfernt und fährt von ihr weg.` : `Zu Beginn ist ${subj} genau an der Startlinie.`;
  return linear({
    kurz,
    text: `${wer} mit der Geschwindigkeit \\(v(t) = ${a === 1 ? '' : zt(a)}t + ${b}\\) (Meter pro Sekunde, \\(t\\) in Sekunden). ${start}`,
    a, b, T, V0, einheit: '\\text{ m}', rateEinheit: '\\,\\tfrac{\\text{m}}{\\text{s}}', bestandLabel: 's', teilA: 'Strecke', nm: 'v', Nm: 'S', zeitW: 'Sekunde',
    fA: (t) => `Welche Strecke legt ${subj} in den ersten ${t} Sekunden zurück?`, fB: (t) => `Wie weit ist ${subj} nach ${t} Sekunden von der Startlinie entfernt?`,
    fC: (t1, t) => `Welche Strecke legt ${subj} zwischen Sekunde ${t1} und Sekunde ${t} zurück?`, fD: (t) => `Wie groß ist die Durchschnittsgeschwindigkeit in den ersten ${t} Sekunden?`,
    rechts: { konstant: 'Geschwindigkeit mal Zeit gilt nur bei gleichbleibender Geschwindigkeit.', gleich: 'die Geschwindigkeit gleich' },
  });
}

function parabelVoll() {
  const [wo, T, cs] = wahl([['wasser', 6, [1, 2, 3, 4]], ['bad', 12, [1, 2, 3]], ['baeckerei', 6, [2, 3, 4, 5, 6]]]);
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
      Z({ titel: 'Vormittag', frage: `Wie viel davon wird bis ${mitte} Uhr geliefert? (zwei Nachkommastellen)`, felder: [{ label: 'E_1 \\approx', soll: E / 2, nach: '\\text{ kWh}' }], tipps: ['Symmetrie!', `Bis ${mitte} Uhr ist \\(t = ${D / 2}\\). Der Graph ist symmetrisch zu \\(t = ${D / 2}\\): Welcher Teil der Tagesenergie liegt links davon?`],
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
      Z({ titel: 'Inhalt', frage: `Wie viel Wasser ist nach ${zt(T)} Minuten noch im Tank? (zwei Nachkommastellen)`, felder: [{ label: 'V \\approx', soll: V0 - F(T), nach: '\\text{ l}' }], tipps: ['Anfangsinhalt minus abgeflossene Menge.', 'Die abgeflossene Menge hast du in Teil a) berechnet.'],
        falsch: fa(V0 - F(T), [[F(T), 'Das ist die abgeflossene Menge. Gefragt ist, was noch im Tank ist.'], [V0 + F(T), 'Abgeflossenes Wasser wird abgezogen, nicht addiert.']]), loesung: `\\(V = ${V0} - ${zt(F(T))} \\approx ${zt(V0 - F(T))}\\text{ l}\\)` }),
      Z({ titel: 'Auf lange Sicht', frage: 'Wie viel Wasser fließt insgesamt ab, wenn das Ventil unbegrenzt lange offen bleibt?', felder: [{ label: '\\int_0^{\\infty} r(t)\\,dt =', soll: G, nach: '\\text{ l}' }], tipps: ['Für \\(t \\to \\infty\\) geht \\(e^{-kt}\\) gegen 0.', `\\(R(\\infty) - R(0) = 0 - (-${zt(G)})\\)`],
        falsch: fa(G, [[F(T), 'Das ist nur die Menge in der angegebenen Zeit. Gefragt ist die Menge auf lange Sicht.'], [A, 'Das ist die Anfangsrate. Teile sie noch durch \\(k\\).']]), loesung: `\\(\\dfrac{${A}}{${zt(k)}} = ${zt(G)}\\text{ l}\\)` }),
      Z({ titel: 'Halbe Rate', frage: 'Nach wie vielen Minuten ist die Abflussrate auf die Hälfte der Anfangsrate gesunken? (zwei Nachkommastellen)', felder: [{ label: 't \\approx', soll: halb, nach: '\\text{ min}' }], tipps: [`\\(e^{-${zt(k)}t} = \\tfrac{1}{2}\\)`, 'Logarithmiere beide Seiten: \\(-k\\,t = \\ln\\frac{1}{2}\\).'],
        falsch: fa(halb, [[1 / (2 * k), 'Das wäre \\(\\frac{1}{2k}\\): Der Logarithmus fehlt. Löse \\(e^{-kt} = \\frac{1}{2}\\) mit \\(\\ln\\).'], [Math.log(2), 'Du musst noch durch \\(k\\) teilen.']]), loesung: `\\(t = \\dfrac{\\ln 2}{${zt(k)}} \\approx ${zt(halb)}\\text{ min}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 ? r(t) : NaN)], x: [0, Math.max(T * 1.5, 5)], y: [0, A] }) };
}

// ---------- weitere Stufen ----------

function rueckwaerts() {
  const a = wahl([2, 4, 6]), b = wahl([10, 20, 30]), V0 = wahl([50, 100, 200]), ts = wahl([5, 6, 8, 10, 12]);
  const F = (t) => (a / 2) * t * t + b * t, Z_ = V0 + F(ts);
  const [wo, was] = wahl([['Ein Regenrückhaltebecken', 'Wasser'], ['Der Vorratstank eines Hofes', 'Wasser'], ['Ein Sammelbehälter einer Mosterei', 'Saft']]);
  return { text: `${wo} enthält zu Beginn ${V0} Liter. Ab dann fließt ${was} mit der Rate \\(r(t) = ${a}t + ${b}\\) zu (Liter pro Minute, \\(t\\) in Minuten). Bei ${Z_} Litern ist der Behälter voll.`,
    grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= ts * 1.3 ? a * t + b : NaN)], x: [0, ts * 1.3], y: [0, a * ts * 1.3 + b] }),
    teile: [
      termSchritt({ titel: 'Bestandsfunktion', frage: 'Gib den Inhalt \\(V(t)\\) in Litern an.', label: 'V(t) =', v: 't', f: (t) => V0 + F(t), xs: stellen(0, 12), plain: `${a / 2}t^2+${b}t+${V0}`,
        falsch: [{ f: F, hinweis: 'Der Anfangsbestand fehlt.' }, { f: (t) => V0 + a * t * t + b * t, hinweis: `Die Stammfunktion von \\(${a}t\\) ist \\(${a / 2}t^2\\).` }],
        tipps: ['\\(V(t) = V(0) + \\int_0^t r(u)\\,du\\)', `Bilde die Stammfunktion von \\(${a}t + ${b}\\) und addiere den Anfangsbestand.`], loesung: `\\(V(t) = ${a / 2 === 1 ? '' : a / 2}t^2 + ${b}t + ${V0}\\)` }),
      Z({ titel: 'Voll', frage: 'Nach wie vielen Minuten ist der Behälter voll?', felder: [{ label: 't =', soll: ts, nach: '\\text{ min}' }], tipps: [`Setze \\(V(t) = ${Z_}\\).`, 'Es entsteht eine quadratische Gleichung. Nur die positive Lösung passt zur Situation.'],
        falsch: [{ werte: [-ts - b / (a / 2)], hinweis: 'Das ist die negative Lösung. Die Zeit beginnt bei 0.' }], loesung: `\\(${a / 2 === 1 ? '' : a / 2}t^2 + ${b}t + ${V0} = ${Z_} \\Rightarrow t = ${ts}\\)` }),
      Z({ titel: 'Rate beim Überlaufen', frage: 'Wie groß ist die Zuflussrate in diesem Moment?', felder: [{ label: 'r =', soll: a * ts + b, nach: '\\,\\tfrac{\\text{l}}{\\text{min}}' }], tipps: ['Gefragt ist die Rate, nicht der Bestand.', 'Setze die Zeit aus Teil b) in \\(r(t)\\) ein.'], loesung: `\\(r(${ts}) = ${a * ts + b}\\,\\tfrac{\\text{l}}{\\text{min}}\\)` }),
    ] };
}

function bremsen() {
  const [fz, a, v0, hind] = wahl([['Ein Auto', 5, 20, 'ein umgestürzter Baum'], ['Ein Auto', 6, 30, 'ein Stauende'], ['Ein Zug', 1, 30, 'eine Baustelle'], ['Ein Fahrrad', 2, 8, 'eine geschlossene Schranke'], ['Ein Lkw', 4, 20, 'ein liegen gebliebener Wagen']]);
  const ts = v0 / a, s = (v0 * v0) / (2 * a), dist = Math.round(s) + wahl([-8, -4, 5, 12]) * (fz === 'Ein Zug' ? 5 : 1);
  return { text: `${fz} fährt mit ${v0} m/s, als in ${dist} m Entfernung ${hind} zu sehen ist. Ab sofort wird gebremst: \\(v(t) = ${v0} - ${a === 1 ? '' : a}t\\) (\\(v\\) in m/s, \\(t\\) in Sekunden).`,
    grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= ts ? v0 - a * t : NaN)], x: [0, ts], y: [0, v0] }),
    teile: [
      Z({ titel: 'Stillstand', frage: 'Nach welcher Zeit steht das Fahrzeug? (Bruch oder zwei Nachkommastellen)', felder: [{ label: 't =', soll: ts, nach: '\\text{ s}' }], tipps: ['Stillstand heißt: Die Geschwindigkeit ist 0.', `Löse \\(${v0} - ${a === 1 ? '' : a}t = 0\\).`], loesung: `\\(t = ${zt(ts)}\\text{ s}\\)` }),
      Z({ titel: 'Bremsweg', frage: 'Wie lang ist der Bremsweg? (zwei Nachkommastellen)', felder: [{ label: 's \\approx', soll: s, nach: '\\text{ m}' }], tipps: ['Der Weg ist das Integral der Geschwindigkeit.', `Integriere von 0 bis zum Stillstand: \\(S(t) = ${v0}t - ${kf(a / 2)}t^2\\).`],
        falsch: fa(s, [[v0 * ts, 'So wäre es, wenn das Fahrzeug nicht langsamer würde. Integriere \\(v(t)\\).']]), loesung: `\\(\\int_0^{${zt(ts)}} v(t)\\,dt = ${zt(s)}\\text{ m}\\)` }),
      A_({ titel: 'Reicht das?', frage: `Kommt das Fahrzeug vor dem Hindernis (${dist} m) zum Stehen?`, optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: s < dist ? 'ja' : 'nein', tipps: ['Vergleiche den Bremsweg mit der Entfernung.'],
        loesung: s < dist ? `Ja: \\(${zt(s)}\\text{ m} < ${dist}\\text{ m}\\).` : `Nein: \\(${zt(s)}\\text{ m} > ${dist}\\text{ m}\\).` }),
      Z({ titel: 'Durchschnitt', frage: 'Wie groß ist die mittlere Geschwindigkeit während des Bremsens?', felder: [{ label: '\\bar v =', soll: v0 / 2, nach: '\\,\\tfrac{\\text{m}}{\\text{s}}' }], tipps: ['Mittelwert: Integral durch Zeitspanne.', 'Teile den Bremsweg durch die Bremszeit.'], loesung: `\\(\\bar v = \\dfrac{${zt(s)}}{${zt(ts)}} = ${zt(v0 / 2)}\\,\\tfrac{\\text{m}}{\\text{s}}\\)` }),
    ] };
}

function laden() {
  const [was, P0, m, Dmax] = wahl([['Ein Elektroauto lädt an der Wallbox', 11, 1, 6], ['Ein Elektroroller lädt', 2, 0.25, 4], ['Der Batteriespeicher eines Hauses lädt', 5, 0.5, 6], ['Ein Elektrobus lädt im Depot', 90, 10, 5], ['Ein E-Bike-Akku lädt', 0.2, 0.02, 5]]);
  const D = Dmax - wahl([0, 1, 2]), E = P0 * D - (m * D * D) / 2;
  return { text: `${was}. Die Ladeleistung sinkt dabei gleichmäßig: \\(p(t) = ${zt(P0)} - ${m === 1 ? '' : zt(m)}t\\) (kW, \\(t\\) in Stunden, \\(0 \\le t \\le ${D}\\)).`,
    grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= D ? P0 - m * t : NaN)], x: [0, D], y: [0, P0] }),
    teile: [
      Z({ titel: 'Geladene Energie', frage: `Wie viel Energie wird in den ${D} Stunden geladen?`, felder: [{ label: 'E =', soll: E, nach: '\\text{ kWh}' }], tipps: ['Energie ist das Integral der Leistung über die Zeit.', `\\(\\int_0^{${D}} p(t)\\,dt\\) mit der Stammfunktion \\(${kf(P0)}t - ${m / 2 === 1 ? '' : zt(m / 2, 3)}t^2\\).`],
        falsch: fa(E, [[P0 * D, 'So wäre es, wenn die Leistung gleich bliebe. Sie sinkt aber.'], [P0 * D - m * D * D, `Die Stammfunktion von \\(${zt(m)}t\\) ist \\(${zt(m / 2, 3)}t^2\\).`]]), loesung: `\\(E = ${zt(E, 3)}\\text{ kWh}\\)` }),
      Z({ titel: 'Mittlere Leistung', frage: 'Wie groß ist die mittlere Ladeleistung?', felder: [{ label: '\\bar p =', soll: E / D, nach: '\\text{ kW}' }], tipps: ['Energie durch Zeit.', `Teile die Energie durch ${D}.`], loesung: `\\(\\bar p = \\dfrac{${zt(E, 3)}}{${D}} = ${zt(E / D, 3)}\\text{ kW}\\)` }),
    ] };
}

function ueberschuss() {
  const [P, v] = wahl([[6, 3], [8, 4], [5, 2], [7, 2], [4, 1], [8, 2]]), D = 12, start = wahl([6, 7]);
  const t1 = (D / Math.PI) * Math.asin(v / P), t2 = D - t1;
  const G = (t) => -((P * D) / Math.PI) * Math.cos((Math.PI * t) / D) - v * t, U = G(t2) - G(t1), Eges = (2 * P * D) / Math.PI;
  return { text: `Eine Solaranlage liefert ab ${start} Uhr zwölf Stunden lang die Leistung \\(p(t) = ${P} \\sin\\left(\\tfrac{\\pi}{12}t\\right)\\) (kW, \\(t\\) in Stunden). Im Haus werden gleichbleibend ${v} kW verbraucht.`,
    grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= D ? P * Math.sin((Math.PI * t) / D) : NaN), (t) => (t >= 0 && t <= D ? v : NaN)], x: [0, D], y: [0, P] }),
    teile: [
      Z({ titel: 'Beginn des Überschusses', frage: 'Ab welchem \\(t\\) liefert die Anlage mehr, als verbraucht wird? (zwei Nachkommastellen, Bogenmaß)', felder: [{ label: 't_1 \\approx', soll: t1, nach: '\\text{ h}' }], tipps: [`Löse \\(p(t) = ${v}\\).`, `\\(\\sin\\left(\\tfrac{\\pi}{12}t\\right) = \\tfrac{${v}}{${P}}\\). Wende \\(\\sin^{-1}\\) an und multipliziere mit \\(\\tfrac{12}{\\pi}\\).`], loesung: `\\(t_1 = \\tfrac{12}{\\pi}\\sin^{-1}\\left(\\tfrac{${v}}{${P}}\\right) \\approx ${zt(t1)}\\)` }),
      Z({ titel: 'Ende des Überschusses', frage: 'Bis zu welchem \\(t\\) gibt es Überschuss? (zwei Nachkommastellen)', felder: [{ label: 't_2 \\approx', soll: t2, nach: '\\text{ h}' }], tipps: ['Der Graph ist symmetrisch zu \\(t = 6\\).', '\\(t_2 = 12 - t_1\\)'], loesung: `\\(t_2 = 12 - t_1 \\approx ${zt(t2)}\\)` }),
      Z({ titel: 'Überschussenergie', frage: 'Wie viel Energie bleibt in dieser Zeit übrig? (zwei Nachkommastellen; rechne mit ungerundeten Grenzen)', felder: [{ label: 'E_{\\ddot{U}} \\approx', soll: U, nach: '\\text{ kWh}' }], tol: 0.03,
        tipps: ['Integriere die Differenz aus Erzeugung und Verbrauch.', `\\(\\int_{t_1}^{t_2} \\big(p(t) - ${v}\\big)\\,dt\\), Stammfunktion \\(-\\tfrac{${12 * P}}{\\pi}\\cos\\left(\\tfrac{\\pi}{12}t\\right) - ${kf(v)}t\\).`],
        falsch: fa(U, [[Eges, 'Das ist die gesamte erzeugte Energie. Zieh den Verbrauch ab und integriere nur von \\(t_1\\) bis \\(t_2\\).'], [Eges - v * D, 'Über den ganzen Tag verrechnet sich der Mangel morgens und abends mit dem Überschuss. Integriere nur von \\(t_1\\) bis \\(t_2\\).']]), loesung: `\\(E_{\\ddot{U}} \\approx ${zt(U)}\\text{ kWh}\\)` }),
    ] };
}

function parabelSituation(c, T) {
  return wahl([
    [`Beim Befüllen eines Teichs steigt die Zuflussrate erst an und fällt dann wieder ab: \\(r(t) = ${c}\\,t\\,(${T} - t)\\) (Liter pro Minute, \\(t\\) in Minuten, \\(0 \\le t \\le ${T}\\)).`, '\\text{ l}', '\\,\\tfrac{\\text{l}}{\\text{min}}', 'Wie viel Wasser fließt insgesamt zu?'],
    [`An einem Messestand kommen Gäste mit der Rate \\(r(t) = ${c}\\,t\\,(${T} - t)\\) Personen pro Stunde an (\\(t\\) in Stunden nach der Öffnung, \\(0 \\le t \\le ${T}\\)).`, '\\text{ Personen}', '\\,\\tfrac{\\text{Personen}}{\\text{h}}', 'Wie viele Gäste kommen insgesamt?'],
  ]);
}
function parabelKurz() {
  const T = wahl([6, 12]), c = wahl([1, 2, 3]), [text, mE, rE, frage] = parabelSituation(c, T), G = (c * T ** 3) / 6;
  return { text, grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? c * t * (T - t) : NaN)], x: [0, T], y: [0, (c * T * T) / 4] }),
    teile: [
      Z({ titel: 'Gesamtmenge', frage, felder: [{ label: `\\int_0^{${T}} r(t)\\,dt =`, soll: G, nach: mE }], tipps: ['Die Gesamtmenge ist das Integral der Rate.', `Multipliziere aus: \\(r(t) = ${c * T}t - ${c === 1 ? '' : c}t^2\\).`],
        falsch: fa(G, [[((c * T * T) / 4) * T, 'Höchstwert mal Dauer wäre ein Rechteck. Integriere.']]), loesung: `\\(\\int_0^{${T}} r(t)\\,dt = ${zt(G)}${mE}\\)` }),
      Z({ titel: 'Mittlere Rate', frage: 'Wie groß ist die durchschnittliche Rate?', felder: [{ label: '\\bar r =', soll: G / T, nach: rE }], tipps: ['Gesamtmenge durch Zeitspanne.', `Teile durch ${T}.`], loesung: `\\(\\bar r = \\dfrac{${zt(G)}}{${T}} = ${zt(G / T)}${rE}\\)` }),
    ] };
}
function parabelSchwer() {
  const T = wahl([6, 12]), c = wahl([2, 3, 4, 5]), G = (c * T ** 3) / 6, t1 = T / 3;
  const F = (t) => c * ((T * t * t) / 2 - t ** 3 / 3);
  const [wo, mE] = wahl([['Bei einem Spendenlauf kommen an diesem Tag insgesamt', 'Personen'], ['In ein leeres Becken fließen insgesamt', 'Liter']]);
  const zeit = mE === 'Liter' ? 'Minuten' : 'Stunden';
  return { text: `${wo} ${G} ${mE}${mE === 'Liter' ? '' : ' vorbei'}. Die Rate ist \\(r(t) = k\\,t\\,(${T} - t)\\) (\\(t\\) in ${zeit}, \\(0 \\le t \\le ${T}\\), \\(k > 0\\)).`,
    grafik: null,
    teile: [
      Z({ titel: 'Parameter', frage: 'Bestimme \\(k\\).', felder: [{ label: 'k =', soll: c }], tipps: [`Das Integral von 0 bis ${T} muss ${G} ergeben.`, `\\(\\int_0^{${T}} k\\,t\\,(${T} - t)\\,dt = k \\cdot ${T ** 3 / 6}\\)`], loesung: `\\(k \\cdot ${T ** 3 / 6} = ${G} \\Rightarrow k = ${c}\\)` }),
      Z({ titel: 'Erstes Drittel', frage: `Wie viele ${mE} sind es in den ersten ${t1} ${zeit}? (zwei Nachkommastellen)`, felder: [{ label: `\\int_0^{${t1}} r(t)\\,dt \\approx`, soll: F(t1) }], tipps: ['Integriere nur bis zu einem Drittel der Zeit.', `\\(R(t) = ${c}\\left(${T / 2}t^2 - \\tfrac{t^3}{3}\\right)\\)`],
        falsch: fa(F(t1), [[G / 3, 'Die Rate ist nicht gleichbleibend. Ein Drittel der Zeit bedeutet nicht ein Drittel der Menge.']]), loesung: `\\(R(${t1}) \\approx ${zt(F(t1))}\\)` }),
      Z({ titel: 'Anteil', frage: 'Welcher Anteil der Gesamtmenge ist das in Prozent? (zwei Nachkommastellen)', felder: [{ label: 'p \\approx', soll: (100 * 7) / 27, nach: '\\,\\%' }], tipps: ['Teil durch Ganzes.', `Teile das Ergebnis aus b) durch ${G}.`], loesung: `\\(\\dfrac{R(${t1})}{${G}} = \\dfrac{7}{27} \\approx 25{,}93\\,\\%\\)` }),
    ] };
}

// Zu- und Abfluss: negative Werte der Rate deuten, Bestand mit Anfangswert rekonstruieren
const BILANZ = [
  { wo: 'In einem Wasserspeicher', was: 'Wasser', E: 'm³', tex: '\\text{ m}^3', zeit: 'Stunden', rein: 'fließt zu', raus: 'fließt ab' },
  { wo: 'Auf einem Parkplatz', was: 'Autos', E: 'Autos', tex: '\\text{ Autos}', zeit: 'Stunden', rein: 'kommen an', raus: 'fahren weg' },
  { wo: 'In einem Lager', was: 'Pakete', E: 'Pakete', tex: '\\text{ Pakete}', zeit: 'Stunden', rein: 'werden angeliefert', raus: 'werden abgeholt' },
];
function bilanz(stufe) {
  const K = wahl(BILANZ), autos = K.E !== 'm³';
  if (stufe === 'schwer') {
    const [p, q, T] = wahl([[2, 6, 10], [2, 8, 10], [4, 8, 9], [2, 4, 6], [4, 6, 10]]);
    const r = (t) => 3 * (t - p) * (t - q), F = (t) => t ** 3 - 1.5 * (p + q) * t * t + 3 * p * q * t;
    const tief = Math.min(0, F(q)), V0 = -tief + wahl([40, 60, 100, 150]);
    const tmax = F(p) >= F(T) ? p : T, ab = F(p) - F(q), Vend = V0 + F(T);
    return { text: `${K.wo} ändert sich der Bestand mit der Rate \\(r(t) = 3\\,(t - ${p})(t - ${q})\\) (${K.E} pro Stunde, \\(t\\) in Stunden, \\(0 \\le t \\le ${T}\\)). Am Ende (\\(t = ${T}\\)) beträgt der Bestand ${Vend} ${K.E}.`,
      grafik: kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? r(t) : NaN)], x: [0, T], y: [r((p + q) / 2), Math.max(r(0), r(T))] }),
      teile: [
        Z({ titel: 'Anfangsbestand', frage: 'Wie groß war der Bestand zu Beginn?', felder: [{ label: 'B(0) =', soll: V0, nach: K.tex }], tipps: [`\\(B(${T}) = B(0) + \\int_0^{${T}} r(t)\\,dt\\)`, `Multipliziere \\(r\\) aus: \\(3t^2 - ${3 * (p + q)}t + ${3 * p * q}\\). Bilde die Stammfunktion und ziehe das Integral vom Endbestand ab.`],
          falsch: fa(V0, [[Vend + F(T), 'Vom Endbestand wird die Änderung abgezogen, nicht addiert.'], [F(T), 'Das ist die Änderung des Bestands. Ziehe sie vom Endbestand ab.']]), loesung: `\\(B(0) = ${Vend} - ${F(T) < 0 ? `(${zt(F(T))})` : zt(F(T))} = ${V0}\\)` }),
        Z({ titel: 'Abnahme', frage: `Um wie viele ${K.E} nimmt der Bestand ab, solange \\(r(t) < 0\\) ist?`, felder: [{ label: '\\text{Abnahme} =', soll: ab, nach: K.tex }], tipps: ['Zwischen den Nullstellen ist die Rate negativ.', `Berechne \\(\\left|\\int_{${p}}^{${q}} r(t)\\,dt\\right|\\).`],
          falsch: fa(ab, [[-ab, 'Gefragt ist, um wie viel der Bestand abnimmt: eine positive Zahl.']]), loesung: `\\(\\left|\\int_{${p}}^{${q}} r(t)\\,dt\\right| = ${zt(ab)}\\)` }),
        Z({ titel: 'Höchster Bestand', frage: `Zu welchem Zeitpunkt in \\([0;\\ ${T}]\\) ist der Bestand am größten?`, felder: [{ label: 't =', soll: tmax, nach: '\\text{ h}' }], tipps: ['Der Bestand wächst, solange \\(r > 0\\) ist.', `Vergleiche den Bestand bei \\(t = ${p}\\) (lokales Maximum) mit dem am Ende \\(t = ${T}\\).`],
          falsch: [...(tmax !== p ? [{ werte: [p], hinweis: 'Dort liegt ein lokales Maximum. Vergleiche auch mit dem Ende des Zeitraums.' }] : [{ werte: [T], hinweis: 'Vergleiche den Bestand am Ende mit dem beim ersten Vorzeichenwechsel.' }])], loesung: `\\(B(${p}) = ${zt(V0 + F(p))},\\ B(${T}) = ${zt(Vend)} \\Rightarrow t = ${tmax}\\)` }),
        Z({ titel: 'Niedrigster Bestand', frage: `Wie klein wird der Bestand in \\([0;\\ ${T}]\\) höchstens?`, felder: [{ label: 'B_{\\min} =', soll: V0 + tief, nach: K.tex }], tipps: ['Kandidaten: Anfang und das Ende der Abnahme.', `Vergleiche \\(B(0)\\) und \\(B(${q})\\).`], loesung: `\\(B_{\\min} = ${zt(V0 + tief)}\\)` }),
      ] };
  }
  const a = autos ? wahl([4, 6, 8, 10, 20]) : wahl([2, 4, 6, 8]), t0 = wahl([3, 4, 5, 6]), T = stufe === 'leicht' ? t0 + 2 : wahl([2 * t0 + 2, 2 * t0 + 4, 2 * t0 - 2]);
  const b = a * t0, F = (t) => b * t - (a / 2) * t * t;
  const V0 = Math.max(0, -F(T)) + wahl([50, 80, 120, 200]);
  const text = `${K.wo} sind zu Beginn ${V0} ${K.E}. Die Änderungsrate ist \\(r(t) = ${b} - ${a}t\\) (${K.E} pro Stunde, \\(t\\) in Stunden, \\(0 \\le t \\le ${T}\\)). Positive Werte bedeuten: ${K.was} ${K.rein}. Negative Werte bedeuten: ${K.was} ${K.raus}.`;
  const grafik = kontextGrafik({ funktionen: [(t) => (t >= 0 && t <= T ? b - a * t : NaN)], x: [0, T], y: [b - a * T, b] });
  const max = [
    Z({ titel: 'Zeitpunkt des Höchststands', frage: 'Wann ist der Bestand am größten?', felder: [{ label: 't =', soll: t0, nach: '\\text{ h}' }], tipps: ['Der Bestand wächst, solange die Rate positiv ist.', 'Bestimme die Nullstelle von \\(r\\).'],
      falsch: [{ werte: [0], hinweis: 'Bei \\(t = 0\\) ist die Rate am größten, nicht der Bestand. Er wächst danach weiter.' }], loesung: `\\(${b} - ${a}t = 0 \\Rightarrow t = ${t0}\\)` }),
    Z({ titel: 'Höchststand', frage: 'Wie groß ist der Bestand dann?', felder: [{ label: `B(${t0}) =`, soll: V0 + F(t0), nach: K.tex }], tipps: ['Anfangsbestand plus Integral der Rate.', `\\(B(${t0}) = ${V0} + \\int_0^{${t0}} (${b} - ${a}t)\\,dt\\)`],
      falsch: fa(V0 + F(t0), [[F(t0), 'Der Anfangsbestand fehlt.'], [V0, 'Das ist der Bestand zu Beginn.']]), loesung: `\\(B(${t0}) = ${V0} + ${zt(F(t0))} = ${zt(V0 + F(t0))}\\)` }),
  ];
  if (stufe === 'leicht') return { text, grafik, teile: max };
  const d = F(T);
  return { text, grafik, teile: [
    ...max,
    Z({ titel: 'Integral über die ganze Zeit', frage: `Berechne \\(\\int_0^{${T}} r(t)\\,dt\\).`, felder: [{ label: 'I =', soll: d, nach: K.tex }], tipps: [`Stammfunktion \\(R(t) = ${b}t - ${kf(a / 2)}t^2\\)`, `Berechne \\(R(${T}) - R(0)\\).`], loesung: `\\(I = ${zt(d)}\\)` }),
    A_({ titel: 'Deutung', frage: 'Was bedeutet dieser Wert?', optionen: [
      { id: 'mehr', text: `Am Ende sind es ${Math.abs(d)} ${K.E} mehr als zu Beginn.` }, { id: 'weniger', text: `Am Ende sind es ${Math.abs(d)} ${K.E} weniger als zu Beginn.` },
      { id: 'bestand', text: `Am Ende sind es insgesamt ${Math.abs(d)} ${K.E}.` }], soll: d < 0 ? 'weniger' : 'mehr',
      tipps: ['Das Integral der Änderungsrate ist die Änderung, nicht der Bestand.', 'Achte auf das Vorzeichen.'], loesung: d < 0 ? 'Negatives Integral: Der Bestand hat insgesamt abgenommen.' : 'Positives Integral: Der Bestand hat insgesamt zugenommen.' }),
    Z({ titel: 'Endbestand', frage: `Wie groß ist der Bestand nach ${T} Stunden?`, felder: [{ label: `B(${T}) =`, soll: V0 + d, nach: K.tex }], tipps: ['Anfangsbestand plus Änderung.', 'Addiere das Ergebnis aus c) mit seinem Vorzeichen.'],
      falsch: fa(V0 + d, [[V0 - d, 'Addiere das Integral mit seinem Vorzeichen.'], [d, 'Der Anfangsbestand fehlt.']]), loesung: `\\(B(${T}) = ${V0} ${d < 0 ? '-' : '+'} ${zt(Math.abs(d))} = ${zt(V0 + d)}\\)` }),
  ] };
}

// Mittelwert einer Funktion
function mittelwert(stufe) {
  if (stufe === 'leicht') {
    const [was, E, texE, a, m, D, zeit] = wahl([
      ['die Temperatur in einem Gewächshaus', '°C', '\\,°\\text{C}', 12, 2, 6, 'Stunden'], ['die Höhe einer Kerze', 'cm', '\\text{ cm}', 30, -3, 8, 'Stunden'],
      ['der Wasserstand eines Flusses', 'cm', '\\text{ cm}', 180, 10, 8, 'Tagen'], ['die Temperatur in einem Kühlraum', '°C', '\\,°\\text{C}', 14, -2, 6, 'Stunden'],
    ]);
    const k = wahl([0, 2, 4]), a0 = a + k, I = a0 * D + (m * D * D) / 2;
    const t = `${a0} ${m < 0 ? '-' : '+'} ${Math.abs(m)}t`;
    return { text: `Gleichmäßig ändert sich ${was}: \\(f(t) = ${t}\\) (${E}, \\(t\\) in ${zeit}, \\(0 \\le t \\le ${D}\\)).`,
      grafik: kontextGrafik({ funktionen: [(x) => (x >= 0 && x <= D ? a0 + m * x : NaN)], x: [0, D], y: [0, Math.max(a0, a0 + m * D)] }),
      teile: [
        Z({ titel: 'Integral', frage: `Berechne \\(\\int_0^{${D}} f(t)\\,dt\\).`, felder: [{ label: 'I =', soll: I }], tipps: ['Bilde die Stammfunktion und setze die Grenzen ein.', `\\(F(t) = ${a0}t ${m < 0 ? '-' : '+'} ${Math.abs(m) / 2 === 1 ? '' : Math.abs(m) / 2}t^2\\)`], loesung: `\\(I = ${zt(I)}\\)` }),
        Z({ titel: 'Mittelwert', frage: 'Wie groß ist der Mittelwert von \\(f\\) in diesem Zeitraum?', felder: [{ label: '\\bar f =', soll: I / D, nach: texE }], tipps: ['\\(\\bar f = \\frac{1}{b - a}\\int_a^b f(t)\\,dt\\)', `Teile das Integral durch ${D}.`],
          falsch: fa(I / D, [[I, 'Teile noch durch die Länge des Intervalls.']]), loesung: `\\(\\bar f = \\dfrac{${zt(I)}}{${D}} = ${zt(I / D)}${texE}\\)` }),
      ] };
  }
  if (stufe === 'mittel') {
    const k = wahl([0.25, 0.5]), D = wahl(k === 0.25 ? [8, 12] : [6, 8]), o = wahl([1, -1]), a = o > 0 ? wahl([6, 8, 10, 12, 14]) : wahl([20, 22, 24, 26]);
    const f = (t) => a + o * k * t * (D - t), I = a * D + (o * k * D ** 3) / 6, M = I / D, ext = a + (o * k * D * D) / 4, hoch = Math.max(a, ext), tief = Math.min(a, ext);
    const [wo, start] = wahl([['Auf einem Balkon', 'ab 8 Uhr'], ['In einem Klassenzimmer', 'ab Unterrichtsbeginn'], ['In einem Zelt', 'ab 7 Uhr']]);
    return { text: `${wo} wird ${start} die Temperatur gemessen. Sie wird durch \\(f(t) = ${a} ${o > 0 ? '+' : '-'} ${zt(k * D)}t ${o > 0 ? '-' : '+'} ${zt(k)}t^2\\) beschrieben (°C, \\(t\\) in Stunden, \\(0 \\le t \\le ${D}\\)).`,
      grafik: kontextGrafik({ funktionen: [(x) => (x >= 0 && x <= D ? f(x) : NaN)], x: [0, D], y: [0, hoch] }),
      teile: [
        Z({ titel: 'Integral', frage: `Berechne \\(\\int_0^{${D}} f(t)\\,dt\\). (zwei Nachkommastellen)`, felder: [{ label: 'I \\approx', soll: I }], tipps: ['Summand für Summand aufleiten.', `\\(F(t) = ${a}t ${o > 0 ? '+' : '-'} ${kf((k * D) / 2)}t^2 ${o > 0 ? '-' : '+'} \\tfrac{${zt(k)}}{3}t^3\\)`], loesung: `\\(I \\approx ${zt(I)}\\)` }),
        Z({ titel: 'Durchschnittstemperatur', frage: 'Wie hoch ist die durchschnittliche Temperatur? (zwei Nachkommastellen)', felder: [{ label: '\\bar f \\approx', soll: M, nach: '\\,°\\text{C}' }], tipps: ['Mittelwert: Integral durch Intervalllänge.', `Teile durch ${D}.`],
          falsch: fa(M, [[(a + ext) / 2, 'Der Durchschnitt aus kleinstem und größtem Wert ist nicht der Mittelwert der Funktion. Nimm das Integral.']]), loesung: `\\(\\bar f \\approx ${zt(M)}\\,°\\text{C}\\)` }),
        A_({ titel: 'Vergleich', frage: `Die kleinste Temperatur ist \\(${zt(tief)}\\) °C, die größte \\(${zt(hoch)}\\) °C. Wo liegt der Mittelwert der Funktion im Vergleich zur Mitte \\(${zt((tief + hoch) / 2)}\\,°\\text{C}\\)?`, optionen: [{ id: 'ueber', text: 'darüber' }, { id: 'gleich', text: 'genau dort' }, { id: 'unter', text: 'darunter' }], soll: o > 0 ? 'ueber' : 'unter',
          tipps: ['Vergleiche dein Ergebnis aus b) mit der Mitte.', 'Am Graphen: In der Nähe des Scheitels verweilt die Temperatur lange.'], loesung: `\\(\\bar f \\approx ${zt(M)}\\), also ${o > 0 ? 'darüber' : 'darunter'}. Die Temperatur bleibt lange in der Nähe des ${o > 0 ? 'größten' : 'kleinsten'} Wertes.` }),
      ] };
  }
  const k = wahl([0.1, 0.2, 0.25, 0.5]), T = wahl([4, 5, 8, 10]);
  const [was, E, texE, A, B_] = wahl([
    ['die Konzentration eines Medikaments im Blut', 'mg/l', '\\,\\tfrac{\\text{mg}}{\\text{l}}', wahl([8, 12, 20]), 0],
    ['die Temperatur einer Tasse Tee', '°C', '\\,°\\text{C}', wahl([60, 70]), 20],
  ]);
  const f = (t) => B_ + A * Math.exp(-k * t), M = B_ + (A / (k * T)) * (1 - Math.exp(-k * T)), tm = -Math.log((M - B_) / A) / k;
  const term = `${B_ ? `${B_} + ` : ''}${A}\\,e^{-${zt(k)}t}`, zeit = B_ ? 'Minuten' : 'Stunden';
  return { text: `Für ${was} gilt \\(f(t) = ${term}\\) (${E}, \\(t\\) in ${zeit}).`,
    grafik: kontextGrafik({ funktionen: [(x) => (x >= 0 && x <= T ? f(x) : NaN)], x: [0, T], y: [0, A + B_] }),
    teile: [
      Z({ titel: 'Mittelwert', frage: `Wie groß ist der Mittelwert von \\(f\\) über \\([0;\\ ${T}]\\)? (zwei Nachkommastellen)`, felder: [{ label: '\\bar f \\approx', soll: M, nach: texE }], tipps: ['\\(\\bar f = \\frac{1}{T}\\int_0^T f(t)\\,dt\\)', `Die Stammfunktion von \\(${A}e^{-${zt(k)}t}\\) ist \\(-${zt(A / k)}e^{-${zt(k)}t}\\).`],
        falsch: fa(M, [[(f(0) + f(T)) / 2, 'Der Durchschnitt von Anfangs- und Endwert ist nicht der Mittelwert, weil der Graph gekrümmt ist.'], [M * T, 'Teile noch durch die Länge des Intervalls.']]), loesung: `\\(\\bar f \\approx ${zt(M)}${texE}\\)` }),
      Z({ titel: 'Wann wird er erreicht?', frage: `Zu welchem Zeitpunkt hat \\(f\\) genau diesen Mittelwert? (zwei Nachkommastellen; rechne mit dem ungerundeten Mittelwert)`, felder: [{ label: 't \\approx', soll: tm }], tol: 0.03, tipps: ['Setze \\(f(t) = \\bar f\\).', 'Isoliere die e-Funktion und wende \\(\\ln\\) an.'],
        falsch: fa(tm, [[T / 2, 'Der Mittelwert wird nicht in der Mitte des Zeitraums erreicht, weil \\(f\\) nicht linear ist.']]), loesung: `\\(e^{-${zt(k)}t} = \\dfrac{\\bar f ${B_ ? `- ${B_}` : ''}}{${A}} \\Rightarrow t \\approx ${zt(tm)}\\)` }),
    ] };
}

const zufluss = (s) => (s === 'leicht' ? zuflussLinear(true) : s === 'mittel' ? zuflussLinear(false) : wahl([abfluss, rueckwaerts])());
const weg = (s) => (s === 'leicht' ? wegLinear(true) : s === 'mittel' ? wegLinear(false) : bremsen());
const energie = (s) => (s === 'leicht' ? laden() : s === 'mittel' ? solar() : ueberschuss());
const flaeche = (s) => (s === 'leicht' ? parabelKurz() : s === 'mittel' ? parabelVoll() : parabelSchwer());

const ART = [
  { id: 'zufluss', titel: 'Zufluss und Bestand', g: zufluss }, { id: 'weg', titel: 'Geschwindigkeit und Weg', g: weg },
  { id: 'energie', titel: 'Leistung und Energie', g: energie }, { id: 'flaeche', titel: 'Flächen im Sachkontext', g: flaeche },
  { id: 'bilanz', titel: 'Zu- und Abnahme (Bestand)', g: bilanz }, { id: 'mittel', titel: 'Mittelwert', g: mittelwert },
];
const VORLAGEN = Object.fromEntries(stufen.map((s) => [s, ART.map((a) => () => a.g(s))]));
const KARTE = artenAusKarte(ART, VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

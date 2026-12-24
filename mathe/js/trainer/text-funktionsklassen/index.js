// Textaufgaben: Exponential-, Sinus- und Potenzfunktionen im Sachkontext

import { zahlSchritt as Z, auswahlSchritt as A, termSchritt as T, stellen, wahl, zufall, zt, r, kontextGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ln = Math.log;
const rad = (v) => (v * Math.PI) / 180;
// Zahl mit schmalem Abstand ab 5 Stellen
const gz = (v) => (Math.abs(v) >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : String(v));
// typische Fehlwerte, die nicht dem Sollwert entsprechen dürfen: [[wert(e), hinweis], …]
const nur = (soll, liste) => liste
  .filter(([v]) => [].concat(v).every((x) => Number.isFinite(x)) && [].concat(v).some((x, i) => Math.abs(x - soll[i]) > 0.02))
  .map(([v, hinweis]) => ({ werte: [].concat(v), hinweis }));

function bakterien(stufe) {
  const schwer = stufe === 'schwer';
  const N0 = wahl([800, 1000, 1200, 1600]), k = wahl([2, 3, 4, 5]);
  const t1 = stufe === 'leicht' ? k * wahl([2, 3, 4]) : wahl([7, 9, 11, 13, 14].filter((t) => t % k !== 0));
  const a = 2 ** (1 / k), N = (t) => N0 * a ** t, faktor = wahl([10, 20, 50]);
  const tz = ln(faktor) / ln(a);
  const teile = [
    Z({ titel: 'Anzahl nach einiger Zeit', frage: `Wie viele Bakterien sind es nach ${t1} Stunden? (ganze Zahl)`, felder: [{ label: `N(${t1}) \\approx`, soll: Math.round(N(t1)) }], tol: 1.01,
      falsch: nur([Math.round(N(t1))], [
        [Math.round(N0 * (1 + t1 / k)), 'Das wäre lineares Wachstum (jedes Mal die gleiche Zahl dazu). Bei Verdopplung wird mit 2 multipliziert, die Anzahl steigt immer schneller.'],
        [Math.round(N0 * 2 ** t1), `Der Exponent ist die Anzahl der Verdopplungen, also \\(t/${k}\\), nicht \\(t\\).`],
        [Math.round(N0 * 2 * t1 / k), 'Verdoppeln heißt \\(2\\) hoch Anzahl der Verdopplungen, nicht \\(2\\) mal diese Anzahl.'],
      ]),
      tipps: [`Alle ${k} h verdoppelt: \\(N(t) = ${N0} \\cdot 2^{t/${k}}\\)`, `In ${t1} Stunden verdoppelt sich die Anzahl \\(${t1}:${k} = ${zt(t1 / k)}\\)-mal. Berechne zuerst \\(2^{${zt(t1 / k)}}\\), dann mal ${N0}.`], loesung: `\\(N(${t1}) = ${gz(N0)} \\cdot 2^{${t1}/${k}} ${t1 % k ? '\\approx' : '='} ${gz(Math.round(N(t1)))}\\)` }),
    Z({ titel: 'Wachstumsfaktor pro Stunde', frage: 'Um welchen Faktor wächst die Kultur pro Stunde? (vier Nachkommastellen)', felder: [{ label: 'a \\approx', soll: r(a, 4) }], tol: 0.0006,
      falsch: nur([r(a, 4)], [
        [r(a - 1, 4), 'Das ist die Zuwachsrate. Der Wachstumsfaktor ist \\(1 +\\) Rate.'],
        [r(1 + 1 / k, 4), `Wachstumsfaktoren werden multipliziert, nicht addiert: In ${k} Stunden muss \\(a^{${k}} = 2\\) herauskommen.`],
        [r(2 / k, 4), `Der Faktor gilt für eine Stunde und wird ${k}-mal multipliziert: \\(a^{${k}} = 2\\).`],
        [r(2 ** k, 4), `Gesucht ist die Zahl, die ${k}-mal mit sich multipliziert 2 ergibt – also die ${k}-te Wurzel, nicht \\(2^{${k}}\\).`],
      ]),
      tipps: ['In \\(k\\) Stunden wird \\(k\\)-mal mit \\(a\\) multipliziert: \\(a^k = 2\\).', `\\(a^{${k}} = 2\\Rightarrow a = \\sqrt[${k}]{2}\\), also \\(2^{1/${k}}\\) in den Taschenrechner.`], loesung: `\\(a = \\sqrt[${k}]{2} \\approx ${zt(a, 4)}\\) (also etwa \\(${zt((a - 1) * 100, 1)}\\,\\%\\) pro Stunde)` }),
  ];
  if (stufe !== 'leicht') teile.push(Z({ titel: 'Zeitpunkt', frage: `Nach wie vielen Stunden ist die Anzahl auf das ${faktor}-Fache gewachsen? (zwei Nachkommastellen)`, felder: [{ label: 't \\approx', soll: tz, nach: '\\text{ h}' }],
    falsch: nur([tz], [
      [ln(faktor) / ln(2), `Das ist die Anzahl der Verdopplungen. Jede dauert ${k} Stunden: noch mal ${k} nehmen.`],
      [k * faktor, 'Die Anzahl wächst exponentiell, nicht linear. Die Zeit muss mit dem Logarithmus berechnet werden.'],
      [k * ln(faktor), 'Teile noch durch \\(\\ln 2\\).'],
      [ln(faktor), `Teile noch durch \\(\\ln 2\\) und multipliziere mit ${k}.`],
    ]),
    tipps: [`\\(2^{t/${k}} = ${faktor}\\)`, `\\(t = ${k} \\cdot \\dfrac{\\ln ${faktor}}{\\ln 2}\\)`], loesung: `\\(t = ${k} \\cdot \\dfrac{\\ln ${faktor}}{\\ln 2} \\approx ${zt(tz)}\\text{ h}\\)` }));
  if (schwer) {
    const j = wahl([1, k - 1].filter((x) => x >= 1)), teil = wahl([4, 8]), M = N0 / teil;
    const tg = ln(teil) / ln(2) / (1 / j - 1 / k);
    teile.push(Z({ titel: 'Zweite Kultur', frage: `Eine zweite Kultur startet gleichzeitig mit ${M} Bakterien und verdoppelt sich alle ${j} ${j === 1 ? 'Stunde' : 'Stunden'}. Nach wie vielen Stunden sind beide Kulturen gleich groß?${Number.isInteger(+tg.toFixed(6)) ? '' : ' (zwei Nachkommastellen)'}`, felder: [{ label: 't =', soll: tg, nach: '\\text{ h}' }], tol: 0.006,
      tipps: ['Setze beide Funktionsterme gleich.', `\\(${N0} \\cdot 2^{t/${k}} = ${M} \\cdot 2^{t/${j}}\\). Teile durch \\(${M}\\).`, `\\(${teil} = 2^{t/${j} - t/${k}}\\). Vergleiche die Exponenten.`],
      loesung: `\\(${teil} = 2^{\\frac{t}{${j}} - \\frac{t}{${k}}}\\), also \\(\\frac{t}{${j}} - \\frac{t}{${k}} = ${Math.log2(teil)}\\) und \\(t ${Number.isInteger(+tg.toFixed(6)) ? '=' : '\\approx'} ${zt(tg)}\\)` }));
  }
  return { text: `Eine Bakterienkultur besteht zu Beginn aus ${N0} Bakterien. Ihre Anzahl verdoppelt sich alle ${k} Stunden.`, teile,
    grafik: kontextGrafik({ funktionen: [N], x: [0, 2 * k * 2], y: [0, N(4 * k)] }) };
}

function tee(stufe = 'mittel') {
  const U = wahl([18, 20, 22]), T0 = wahl([85, 90, 95]), q = wahl([0.88, 0.9, 0.92]), t1 = zufall(4, 8), ziel = wahl([40, 45, 50]);
  const f = (t) => U + (T0 - U) * q ** t, tz = ln((ziel - U) / (T0 - U)) / ln(q);
  const aufgabe = { text: `Ein Tee wird mit ${T0} °C eingeschenkt und kühlt im Raum (${U} °C) ab. Die Temperatur nach \\(t\\) Minuten ist \\(T(t) = ${U} + ${T0 - U} \\cdot ${zt(q)}^{t}\\).`,
    teile: [
      Z({ titel: 'Temperatur', frage: `Wie warm ist der Tee nach ${t1} Minuten? (eine Nachkommastelle)`, felder: [{ label: `T(${t1}) \\approx`, soll: r(f(t1), 1), nach: '\\,°\\text{C}' }], tol: 0.06,
        falsch: nur([r(f(t1), 1)], [
          [r((T0 - U) * q ** t1, 1), `Die Raumtemperatur fehlt: Zum Wert der Potenz kommen noch ${U} °C dazu.`],
          [r(T0 * q ** t1, 1), `Nur der Unterschied zur Raumtemperatur (${T0 - U} K) kühlt ab, nicht die ganze Temperatur.`],
          [r(U + (T0 - U) * q * t1, 1), '\\(t\\) steht im Exponenten: Rechne \\(q^t\\), nicht \\(q \\cdot t\\).'],
        ]),
        tipps: ['Setze \\(t\\) in die Formel ein. Punkt vor Strich: erst die Potenz, dann mal den Faktor, dann plus die Raumtemperatur.', `Berechne \\(${zt(q)}^{${t1}}\\), multipliziere mit ${T0 - U} und addiere ${U}.`], loesung: `\\(T(${t1}) \\approx ${zt(f(t1), 1)}\\,°\\text{C}\\)` }),
      Z({ titel: 'Langfristig', frage: 'Welcher Temperatur nähert sich der Tee auf lange Sicht?', felder: [{ label: 'T \\to', soll: U, nach: '\\,°\\text{C}' }],
        falsch: nur([U], [
          [0, 'Die Potenz geht gegen 0, aber es bleibt noch der feste Summand (die Raumtemperatur) übrig.'],
          [T0, 'Das ist die Anfangstemperatur. Der Tee kühlt ab und nähert sich der Umgebung an.'],
          [T0 - U, 'Das ist der Anfangsunterschied zur Raumtemperatur. Er verschwindet mit der Zeit.'],
        ]),
        tipps: [`\\(${zt(q)}^t \\to 0\\) für große \\(t\\).`, `Was bleibt von \\(${U} + ${T0 - U} \\cdot ${zt(q)}^{t}\\) übrig, wenn die Potenz gegen 0 geht?`], loesung: `\\(T \\to ${U}\\,°\\text{C}\\) (Raumtemperatur, waagerechte Asymptote)` }),
      Z({ titel: 'Trinktemperatur', frage: `Nach wie vielen Minuten ist der Tee auf ${ziel} °C abgekühlt? (zwei Nachkommastellen)`, felder: [{ label: 't \\approx', soll: tz, nach: '\\text{ min}' }],
        falsch: nur([tz], [
          [ln(ziel / T0) / ln(q), `Zuerst die Raumtemperatur abziehen: Es geht um \\(${ziel} - ${U}\\) und \\(${T0} - ${U}\\), nicht um die Temperaturen selbst.`],
          [ln(ziel - U) / ln(q), `Erst durch ${T0 - U} teilen, dann logarithmieren.`],
          [ln((ziel - U) / (T0 - U)), `Teile noch durch \\(\\ln ${zt(q)}\\).`],
        ]),
        tipps: ['Zuerst die Raumtemperatur auf die andere Seite bringen, dann durch den Faktor teilen, dann logarithmieren.', `\\(${T0 - U} \\cdot ${zt(q)}^t = ${ziel - U}\\)`, `\\(${zt(q)}^t = \\dfrac{${ziel - U}}{${T0 - U}}\\)`], loesung: `\\(t = \\dfrac{\\ln(${ziel - U}/${T0 - U})}{\\ln ${zt(q)}} \\approx ${zt(tz)}\\text{ min}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [f, { f: () => U, farbe: '#94a3b8', gestrichelt: true }], x: [0, 30], y: [0, T0] }) };
  if (stufe === 'leicht') aufgabe.teile = aufgabe.teile.slice(0, 2);
  if (stufe === 'schwer') {
    // q ist unbekannt und muss aus einer Messung bestimmt werden
    const tm = wahl([4, 5, 6]), Tm = r(f(tm), 1), qm = ((Tm - U) / (T0 - U)) ** (1 / tm), zm = ln((ziel - U) / (T0 - U)) / ln(qm);
    aufgabe.text = `Ein Tee wird mit ${T0} °C eingeschenkt und kühlt im Raum (${U} °C) ab. Nach ${tm} Minuten hat er noch ${zt(Tm, 1).replace('{,}', ',')} °C. Die Temperatur folgt \\(T(t) = ${U} + ${T0 - U} \\cdot q^{t}\\).`;
    aufgabe.teile = [
      Z({ titel: 'Faktor q', frage: 'Bestimme \\(q\\) (vier Nachkommastellen).', felder: [{ label: 'q \\approx', soll: r(qm, 4) }], tol: 0.0006,
        falsch: nur([r(qm, 4)], [[r((Tm / T0) ** (1 / tm), 4), 'Zuerst die Raumtemperatur abziehen, dann den Quotienten bilden.'], [r((Tm - U) / (T0 - U), 4), `Das ist \\(q^{${tm}}\\). Ziehe noch die ${tm}. Wurzel.`]]),
        tipps: ['Setze die Messung in die Formel ein und stelle die Potenz allein.', `\\(q^{${tm}} = \\dfrac{${zt(Tm - U, 1)}}{${T0 - U}}\\)`], loesung: `\\(q = \\sqrt[${tm}]{\\dfrac{${zt(Tm - U, 1)}}{${T0 - U}}} \\approx ${zt(qm, 4)}\\)` }),
      aufgabe.teile[1],
      Z({ titel: 'Trinktemperatur', frage: `Nach wie vielen Minuten ist der Tee auf ${ziel} °C abgekühlt? (eine Nachkommastelle)`, felder: [{ label: 't \\approx', soll: r(zm, 1), nach: '\\text{ min}' }], tol: 0.11,
        falsch: nur([r(zm, 1)], [[ln(ziel / T0) / ln(qm), 'Zuerst die Raumtemperatur abziehen.']]),
        tipps: [`\\(${T0 - U} \\cdot q^t = ${ziel - U}\\)`, 'Teile durch den Faktor und logarithmiere. Rechne mit dem ungerundeten \\(q\\).'], loesung: `\\(t = \\dfrac{\\ln(${ziel - U}/${T0 - U})}{\\ln q} \\approx ${zt(zm, 1)}\\text{ min}\\)` }),
    ];
  }
  return aufgabe;
}

function riesenrad(stufe) {
  const schwer = stufe === 'schwer';
  const R = wahl([20, 25, 30, 40]), M = R + wahl([3, 5]), Tu = wahl([10, 12, 15, 20]), t1 = zufall(2, Tu - 2);
  const b = (2 * Math.PI) / Tu, h = (t) => M - R * Math.cos(b * t);
  const teile = [
    Z({ titel: 'Höchster und tiefster Punkt', frage: 'In welcher Höhe ist die Gondel ganz oben bzw. ganz unten?', felder: [{ label: 'h_{\\max} =', soll: M + R, nach: '\\text{ m}' }, { label: 'h_{\\min} =', soll: M - R, nach: '\\text{ m}' }],
      falsch: nur([M + R, M - R], [
        [[M - R, M + R], 'Oben ist der größere Wert, unten der kleinere.'],
        [[R, -R], 'Das sind die Abstände vom Mittelpunkt. Die Höhe wird vom Boden gemessen: Addiere bzw. subtrahiere sie vom Mittelpunkt.'],
        [[2 * R, 0], `Der Mittelpunkt liegt ${M} m über dem Boden, das Rad beginnt nicht am Boden.`],
      ]),
      tipps: ['Mittelpunkt ± Radius.', `Der Mittelpunkt liegt bei ${M} m, der Radius beträgt ${R} m: ganz oben \\(${M} + ${R}\\), ganz unten \\(${M} - ${R}\\).`], loesung: `\\(h_{\\max} = ${M + R}\\text{ m},\\ h_{\\min} = ${M - R}\\text{ m}\\)` }),
    Z({ titel: 'Parameter b', frage: `Die Höhe wird durch \\(h(t) = ${M} - ${R} \\cos(b\\,t)\\) beschrieben (\\(t\\) in Minuten). Bestimme \\(b\\) (exakt mit π oder auf zwei Nachkommastellen).`, felder: [{ label: 'b =', soll: b }], tol: 0.006,
      falsch: nur([b], [
        [Tu, 'Das ist die Periode \\(T\\), nicht \\(b\\). Es gilt \\(b = \\frac{2\\pi}{T}\\).'],
        [1 / Tu, 'Es fehlt der Faktor \\(2\\pi\\): \\(b = \\frac{2\\pi}{T}\\).'],
        [Math.PI / Tu, 'Eine ganze Umdrehung entspricht \\(2\\pi\\), nicht \\(\\pi\\).'],
        [360 / Tu, 'Hier wird im Bogenmaß gerechnet: Eine Umdrehung ist \\(2\\pi\\), nicht \\(360\\).'],
      ]),
      tipps: ['Die Periode ist die Dauer einer Umdrehung. Dann gilt \\(b = \\frac{2\\pi}{T}\\).', `Periode = Umlaufzeit: \\(\\frac{2\\pi}{b} = ${Tu}\\)`], loesung: `\\(b = \\dfrac{2\\pi}{${Tu}} = \\dfrac{\\pi}{${Tu / 2}} \\approx ${zt(b, 4)}\\)` }),
    Z({ titel: 'Höhe zu einem Zeitpunkt', frage: `In welcher Höhe ist die Gondel nach ${t1} Minuten? (zwei Nachkommastellen)`, felder: [{ label: `h(${t1}) \\approx`, soll: h(t1), nach: '\\text{ m}' }],
      falsch: nur([h(t1)], [
        [M - R * Math.cos(rad(b * t1)), 'Stelle den Taschenrechner auf Bogenmaß (RAD), nicht auf Grad (DEG).'],
        [M + R * Math.cos(b * t1), `In der Formel steht ein Minus: \\(${M} - ${R}\\cos(b\\,t)\\).`],
        [-R * Math.cos(b * t1), `Die Höhe des Mittelpunkts (${M} m) fehlt.`],
      ]),
      tipps: ['Taschenrechner im Bogenmaß!', `Berechne zuerst \\(b \\cdot ${t1}\\) mit \\(b = ${zt(b, 4)}\\), davon den Kosinus, mal ${R}, und ziehe das Ergebnis von ${M} ab.`], loesung: `\\(h(${t1}) \\approx ${zt(h(t1))}\\text{ m}\\)` }),
  ];
  if (schwer) {
    const hz = M; const tz = Tu / 4;
    teile.push(Z({ titel: 'Erstes Mal auf Mittelhöhe', frage: `Wann erreicht die Gondel zum ersten Mal die Höhe ${hz} m?`, felder: [{ label: 't =', soll: tz, nach: '\\text{ min}' }],
      falsch: nur([tz], [
        [Tu / 2, 'Nach einer halben Umdrehung ist die Gondel ganz oben, nicht auf Mittelhöhe.'],
        [Math.PI / 2, 'Das ist \\(b\\,t\\), nicht \\(t\\). Teile noch durch \\(b\\).'],
        [(3 * Tu) / 4, 'Das ist das zweite Mal (auf dem Weg nach unten). Gesucht ist das erste Mal.'],
      ]),
      tipps: ['\\(\\cos(bt) = 0\\) zum ersten Mal bei \\(bt = \\frac{\\pi}{2}\\).', 'Die Gondel startet unten. Welcher Bruchteil einer Umdrehung ist es bis zur Mittelhöhe?'], loesung: `\\(t = \\dfrac{\\pi/2}{b} = \\dfrac{${Tu}}{4} = ${zt(tz)}\\text{ min}\\)` }));
  }
  if (stufe === 'leicht') teile.splice(2); // Höhen und b
  return { text: `Ein Riesenrad hat einen Radius von ${R} m, sein Mittelpunkt liegt ${M} m über dem Boden. Eine Umdrehung dauert ${Tu} Minuten. Zur Zeit \\(t = 0\\) ist die Gondel ganz unten.`,
    teile, grafik: kontextGrafik({ funktionen: [h], x: [0, 2 * Tu], y: [0, M + R] }) };
}

function gezeiten(stufe = 'mittel') {
  const A0 = wahl([1.5, 2, 2.5, 3]), d = wahl([4, 5, 6]), t1 = zufall(1, 11);
  const W = (t) => A0 * Math.sin((Math.PI / 6) * t) + d;
  const [wz, tz, sinW, sinT] = wahl([[d + A0 / 2, 1, '\\tfrac{1}{2}', '\\tfrac{\\pi}{6}'], [d + A0, 3, '1', '\\tfrac{\\pi}{2}'], [d - A0 / 2, 7, '-\\tfrac{1}{2}', '\\tfrac{7\\pi}{6}'], [d - A0, 9, '-1', '\\tfrac{3\\pi}{2}']]);
  const aufgabe = { text: `Der Wasserstand in einem Hafen wird durch \\(W(t) = ${zt(A0)} \\sin\\left(\\tfrac{\\pi}{6} t\\right) + ${d}\\) beschrieben (\\(t\\) in Stunden ab Mitternacht, \\(W\\) in Metern).`,
    teile: [
      Z({ titel: 'Hoch- und Niedrigwasser', frage: 'Wie hoch steht das Wasser bei Hochwasser bzw. bei Niedrigwasser?', felder: [{ label: 'W_{\\max} =', soll: d + A0, nach: '\\text{ m}' }, { label: 'W_{\\min} =', soll: d - A0, nach: '\\text{ m}' }],
        falsch: nur([d + A0, d - A0], [
          [[d - A0, d + A0], 'Hochwasser ist der größere Wert, Niedrigwasser der kleinere.'],
          [[A0, -A0], 'Das sind die Abweichungen vom Mittelwert. Der Mittelwert \\(' + d + '\\) kommt noch dazu.'],
          [[d, d], 'Der Mittelwert ist weder Hoch- noch Niedrigwasser: Gehe die Amplitude nach oben bzw. unten.'],
        ]),
        tipps: ['Mittelwert ± Amplitude.', `Der Mittelwert ist ${d} m, die Amplitude \\(${zt(A0)}\\) m: \\(${d} + ${zt(A0)}\\) und \\(${d} - ${zt(A0)}\\).`], loesung: `\\(W_{\\max} = ${zt(d + A0)}\\text{ m},\\ W_{\\min} = ${zt(d - A0)}\\text{ m}\\)` }),
      Z({ titel: 'Zeit zwischen zwei Hochwassern', frage: 'Wie viele Stunden liegen zwischen zwei Hochwassern?', felder: [{ label: 'p =', soll: 12, nach: '\\text{ h}' }],
        falsch: nur([12], [
          [6, 'Das ist nur die halbe Periode: Zeit von Hochwasser bis Niedrigwasser.'],
          [Math.PI / 6, 'Das ist \\(b\\), nicht die Periode. Es gilt \\(p = \\frac{2\\pi}{b}\\).'],
          [1 / 12, 'Umgekehrt: Die Periode ist \\(2\\pi\\) geteilt durch \\(b\\).'],
        ]),
        tipps: ['Periode \\(p = \\frac{2\\pi}{b}\\) mit \\(b = \\frac{\\pi}{6}\\).', 'Teile \\(2\\pi\\) durch \\(\\frac{\\pi}{6}\\): Dabei kürzt sich \\(\\pi\\) weg.'], loesung: '\\(p = \\dfrac{2\\pi}{\\pi/6} = 12\\text{ h}\\)' }),
      Z({ titel: 'Wasserstand', frage: `Wie hoch steht das Wasser um ${t1} Uhr? (zwei Nachkommastellen)`, felder: [{ label: `W(${t1}) \\approx`, soll: W(t1), nach: '\\text{ m}' }],
        falsch: nur([W(t1)], [
          [A0 * Math.sin(rad((Math.PI / 6) * t1)) + d, 'Stelle den Taschenrechner auf Bogenmaß (RAD), nicht auf Grad (DEG).'],
          [A0 * Math.sin((Math.PI / 6) * t1), `Der Mittelwert (${d} m) fehlt.`],
          [A0 * Math.sin(t1) + d, 'Im Sinus steht \\(\\frac{\\pi}{6} \\cdot t\\), nicht nur \\(t\\).'],
        ]),
        tipps: ['Einsetzen, Bogenmaß.', `Berechne zuerst \\(\\frac{\\pi}{6} \\cdot ${t1}\\), davon den Sinus, mal \\(${zt(A0)}\\), plus ${d}.`], loesung: `\\(W(${t1}) \\approx ${zt(W(t1))}\\text{ m}\\)` }),
      Z({ titel: 'Zeitpunkt', frage: `Wann erreicht das Wasser nach Mitternacht zum ersten Mal \\(${zt(wz)}\\) m?`, felder: [{ label: 't =', soll: tz, nach: '\\text{ Uhr}' }],
        falsch: nur([tz], [
          [(Math.PI / 6) * tz, 'Das ist der Wert von \\(\\frac{\\pi}{6} t\\), also das Argument des Sinus. Löse noch nach \\(t\\) auf.'],
          [30 * tz, 'Hier wird im Bogenmaß gerechnet, nicht in Grad.'],
        ]),
        tipps: [`Löse zuerst nach dem Sinus auf: \\(\\sin\\left(\\tfrac{\\pi}{6} t\\right) = ${sinW}\\).`, `Welches ist die kleinste positive Zahl, deren Sinus \\(${sinW}\\) ist?`], loesung: `\\(\\tfrac{\\pi}{6} t = ${sinT} \\Rightarrow t = ${tz}\\), also um ${tz} Uhr` }),
    ], grafik: kontextGrafik({ funktionen: [W], x: [0, 24], y: [0, d + A0 + 1] }) };
  const [hoch, periode, stand, zeit] = aufgabe.teile;
  if (stufe === 'leicht') aufgabe.teile = [hoch, periode, stand];
  if (stufe === 'schwer') {
    const k = wahl([0.5, -0.5]), H = d + k * A0, dauer = k > 0 ? 4 : 8;
    aufgabe.teile = [stand, zeit, Z({ titel: 'Dauer', frage: `Wie viele Stunden steht das Wasser je Periode mindestens ${zt(H).replace('{,}', ',')} m hoch?`, felder: [{ label: '\\Delta t =', soll: dauer, nach: '\\text{ h}' }], tol: 0.011,
      falsch: nur([dauer], [[12 - dauer, 'Das ist die Zeit, in der das Wasser niedriger steht.'], [dauer / 2, 'Das ist nur die Hälfte des Zeitfensters. Es reicht vom ersten bis zum zweiten Zeitpunkt.']]),
      tipps: [`Löse \\(W(t) = ${zt(H)}\\). Es gibt zwei Zeitpunkte je Periode.`, 'Überlege am Graphen, ob das Wasser zwischen diesen Zeitpunkten höher oder niedriger steht.'],
      loesung: k > 0 ? '\\(\\sin\\left(\\tfrac{\\pi}{6}t\\right) \\ge \\tfrac12\\) von \\(t = 1\\) bis \\(t = 5\\): \\(4\\) Stunden' : '\\(\\sin\\left(\\tfrac{\\pi}{6}t\\right) \\ge -\\tfrac12\\) von \\(t = -1\\) bis \\(t = 7\\): \\(8\\) Stunden' })];
  }
  return aufgabe;
}

function zerfall(stufe) {
  const m0 = wahl([10, 20, 50, 80]), H = wahl([5, 8, 12, 30]), t1 = H * wahl([2, 3]) + (stufe === 'leicht' ? 0 : zufall(1, 4));
  const m = (t) => m0 * 0.5 ** (t / H), q = 0.5 ** (1 / H), proz = wahl([10, 5, 1]);
  const tz = H * ln(100 / proz) / ln(2);
  const aufgabe = { text: `Ein radioaktives Präparat enthält ${m0} mg eines Stoffes mit einer Halbwertszeit von ${H} Jahren.`,
    teile: [
      Z({ titel: 'Restmenge', frage: `Wie viel ist nach ${t1} Jahren noch vorhanden? (zwei Nachkommastellen)`, felder: [{ label: `m(${t1}) \\approx`, soll: m(t1), nach: '\\text{ mg}' }],
        falsch: nur([m(t1)], [
          [m0 * 0.5 ** t1, `Der Exponent ist die Anzahl der Halbwertszeiten, also \\(t/${H}\\), nicht \\(t\\).`],
          [m0 * (1 - (0.5 * t1) / H), 'Die Menge halbiert sich immer wieder, sie nimmt nicht jedes Mal um dieselbe Zahl ab. Das ist exponentieller Zerfall, nicht linear.'],
          [m0 * 0.5 * (t1 / H), 'Pro Halbwertszeit wird halbiert (mal \\(\\frac12\\)); die Anzahl der Halbwertszeiten steht im Exponenten.'],
        ]),
        tipps: [`\\(m(t) = ${m0} \\cdot \\left(\\tfrac12\\right)^{t/${H}}\\)`, `${t1} Jahre sind \\(${t1}:${H} = ${zt(t1 / H)}\\) Halbwertszeiten. Berechne \\(0{,}5^{${zt(t1 / H)}}\\) und multipliziere mit ${m0}.`], loesung: `\\(m(${t1}) = ${m0} \\cdot 0{,}5^{${t1}/${H}} \\approx ${zt(m(t1))}\\text{ mg}\\)` }),
      Z({ titel: 'Abnahme pro Jahr', frage: 'Um wie viel Prozent nimmt die Menge pro Jahr ab? (zwei Nachkommastellen)', felder: [{ label: 'p \\approx', soll: (1 - q) * 100, nach: '\\,\\%' }],
        falsch: nur([(1 - q) * 100], [
          [q * 100, 'Das ist der Anteil, der pro Jahr übrig bleibt. Die Abnahme ist \\(100\\,\\% - \\) Restanteil.'],
          [50 / H, `Nicht linear: Die Menge halbiert sich in ${H} Jahren, nimmt aber nicht jedes Jahr um gleich viel ab. Berechne den Jahresfaktor.`],
          [100 / H, `Nicht linear: Die Menge halbiert sich in ${H} Jahren, nimmt aber nicht jedes Jahr um gleich viel ab. Berechne den Jahresfaktor.`],
        ]),
        tipps: ['Abnahme in Prozent \\(= (1 - q) \\cdot 100\\,\\%\\), wobei \\(q\\) der Faktor pro Jahr ist.', `Jährlicher Faktor \\(q = 0{,}5^{1/${H}}\\), Abnahme \\(1 - q\\).`], loesung: `\\(q = 0{,}5^{1/${H}} \\approx ${zt(q, 4)}\\), also \\(p \\approx ${zt((1 - q) * 100)}\\,\\%\\)` }),
      Z({ titel: 'Zeitpunkt', frage: `Nach wie vielen Jahren sind nur noch ${proz} % übrig? (eine Nachkommastelle)`, felder: [{ label: 't \\approx', soll: r(tz, 1), nach: '\\text{ Jahre}' }], tol: 0.06,
        falsch: nur([r(tz, 1)], [
          [H * ln(proz / 100) / ln(0.5) / H, `Das ist die Anzahl der Halbwertszeiten. Jede dauert ${H} Jahre: noch mal ${H} nehmen.`],
          [(H * ln(proz)) / ln(2), `Im Logarithmus steht der Anteil \\(${zt(proz / 100)}\\), nicht die Prozentzahl.`],
          [((100 - proz) / 50) * H, 'Nicht linear: Pro Halbwertszeit halbiert sich die Menge, es geht nicht jedes Mal gleich viel weg.'],
        ]),
        tipps: [`\\(0{,}5^{t/${H}} = ${zt(proz / 100)}\\)`, `Logarithmieren: \\(\\frac{t}{${H}} = \\dfrac{\\ln ${zt(proz / 100)}}{\\ln 0{,}5}\\). Danach mit ${H} multiplizieren.`], loesung: `\\(t = ${H} \\cdot \\dfrac{\\ln(${100 / proz})}{\\ln 2} \\approx ${zt(tz, 1)}\\text{ Jahre}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [m], x: [0, 5 * H], y: [0, m0] }) };
  if (stufe === 'leicht') {
    const n = wahl([2, 3]), teil = 2 ** n;
    aufgabe.teile = [aufgabe.teile[0], Z({ titel: 'Zeitpunkt', frage: `Nach wie vielen Jahren ist nur noch ein ${n === 2 ? 'Viertel' : 'Achtel'} der Anfangsmenge vorhanden?`, felder: [{ label: 't =', soll: n * H, nach: '\\text{ Jahre}' }],
      falsch: nur([n * H], [[H / teil, 'Die Zeit wird nicht geteilt: Jede Halbierung dauert eine ganze Halbwertszeit.'], [teil * H, 'Zähle die Halbierungen, nicht den Nenner des Bruchs.']]),
      tipps: [`Wie oft musst du halbieren, um bei \\(\\frac{1}{${teil}}\\) zu landen?`, `Jede Halbierung dauert ${H} Jahre.`], loesung: `${n} Halbwertszeiten: \\(${n} \\cdot ${H} = ${n * H}\\) Jahre` })];
  }
  if (stufe === 'schwer') {
    const rest = wahl([0.3, 0.2, 0.15, 0.08]), y = r(m0 * rest, 2), alter = H * ln(y / m0) / ln(0.5);
    aufgabe.teile.push(Z({ titel: 'Alter bestimmen', frage: `Ein gleiches Präparat enthielt am Anfang ebenfalls ${m0} mg, jetzt sind es noch ${zt(y).replace('{,}', ',')} mg. Wie alt ist es? (eine Nachkommastelle)`, felder: [{ label: 't \\approx', soll: r(alter, 1), nach: '\\text{ Jahre}' }], tol: 0.06,
      falsch: nur([r(alter, 1)], [[alter / H, `Das ist die Anzahl der Halbwertszeiten. Jede dauert ${H} Jahre.`], [(1 - y / m0) * 2 * H, 'Der Zerfall verläuft nicht linear.']]),
      tipps: [`\\(${m0} \\cdot 0{,}5^{t/${H}} = ${zt(y)}\\)`, 'Teile durch die Anfangsmenge und logarithmiere.'], loesung: `\\(t = ${H} \\cdot \\dfrac{\\ln(${zt(y)}/${m0})}{\\ln 0{,}5} \\approx ${zt(alter, 1)}\\text{ Jahre}\\)` }));
  }
  return aufgabe;
}

function fallweg(stufe = 'mittel') {
  const t1 = zufall(2, 4), h = wahl([45, 80, 125, 180]);
  const s = (t) => 5 * t * t;
  const aufgabe = { text: 'Ein Stein fällt aus der Ruhe. Für den Fallweg gilt näherungsweise \\(s(t) = 5\\,t^2\\) (\\(t\\) in s, \\(s\\) in m).',
    teile: [
      Z({ titel: 'Fallweg', frage: `Wie weit ist der Stein nach ${t1} Sekunden gefallen?`, felder: [{ label: `s(${t1}) =`, soll: s(t1), nach: '\\text{ m}' }],
        falsch: nur([s(t1)], [[5 * t1, '\\(t^2\\) heißt \\(t \\cdot t\\), nicht \\(t\\).'], [(5 * t1) ** 2, 'Das Quadrat gilt nur für \\(t\\): erst \\(t^2\\), dann mit 5 multiplizieren.'], [10 * t1, '\\(t^2\\) heißt \\(t \\cdot t\\), nicht \\(2 \\cdot t\\).']]),
        tipps: ['Einsetzen.', `Rechne zuerst \\(${t1}^2\\), dann mal 5.`], loesung: `\\(s(${t1}) = 5 \\cdot ${t1}^2 = ${s(t1)}\\text{ m}\\)` }),
      Z({ titel: 'Fallzeit', frage: `Wie lange braucht der Stein für ${h} m?`, felder: [{ label: 't =', soll: Math.sqrt(h / 5), nach: '\\text{ s}' }],
        falsch: nur([Math.sqrt(h / 5)], [[h / 5, 'Das ist \\(t^2\\). Ziehe noch die Wurzel.'], [Math.sqrt(h) / 5, 'Teile zuerst durch 5, dann ziehe die Wurzel – die Wurzel gilt für die ganze Zahl \\(t^2\\).'], [Math.sqrt(5 * h), 'Du musst durch 5 teilen, nicht mit 5 multiplizieren.'], [h / 10, 'Die Umkehrung von \\(t^2\\) ist die Wurzel, nicht das Halbieren.']]),
        tipps: ['Stelle \\(5t^2 = s\\) nach \\(t^2\\) um und ziehe dann die Wurzel.', `\\(5t^2 = ${h}\\Rightarrow t^2 = ${h / 5}\\)`], loesung: `\\(t = \\sqrt{${h / 5}} = ${Math.sqrt(h / 5)}\\text{ s}\\)` }),
      Z({ titel: 'Weg in einer Sekunde', frage: `Wie viele Meter fällt er allein in der ${t1 + 1}. Sekunde?`, felder: [{ label: '\\Delta s =', soll: s(t1 + 1) - s(t1), nach: '\\text{ m}' }],
        falsch: nur([s(t1 + 1) - s(t1)], [[s(t1 + 1), `Das ist der gesamte Weg in ${t1 + 1} Sekunden. Ziehe den Weg der ersten ${t1} Sekunden ab.`], [s(t1), `Das ist der Weg in den ersten ${t1} Sekunden, nicht in der ${t1 + 1}. Sekunde.`], [5, 'Das ist der Weg in der ersten Sekunde. Der Stein wird immer schneller, spätere Sekunden haben längere Wege.']]),
        tipps: ['Der Weg in einer bestimmten Sekunde ist der Unterschied der Fallwege nach dieser und nach der vorherigen Sekunde.', `\\(s(${t1 + 1}) - s(${t1})\\)`], loesung: `\\(\\Delta s = ${s(t1 + 1)} - ${s(t1)} = ${s(t1 + 1) - s(t1)}\\text{ m}\\)` }),
      A({ titel: 'Doppelte Zeit', frage: 'Wie ändert sich der Fallweg, wenn sich die Fallzeit verdoppelt?', optionen: [{ id: '2', text: 'er verdoppelt sich' }, { id: '4', text: 'er vervierfacht sich' }, { id: '8', text: 'er verachtfacht sich' }], soll: '4',
        hinweise: { 2: 'Das gilt nur bei einem linearen Zusammenhang. Hier steht \\(t\\) im Quadrat: Auch die 2 wird quadriert.', 8: 'Das wäre bei \\(t^3\\) so. Hier gilt \\(2^2 = 4\\).' },
        tipps: ['Probiere mit Zahlen: \\(s(1) = 5\\) m. Wie groß ist \\(s(2)\\)?', '\\(s(2t) = 5(2t)^2 = 4 \\cdot 5t^2\\)'], loesung: '\\(s(2t) = 4\\,s(t)\\) – er vervierfacht sich.' }),
    ], grafik: kontextGrafik({ funktionen: [s], x: [0, 6], y: [0, 180] }) };
  const [weg, zeit, sek, doppelt] = aufgabe.teile;
  aufgabe.teile = stufe === 'leicht' ? [weg, doppelt] : stufe === 'mittel' ? [weg, zeit, doppelt] : [zeit, sek, doppelt];
  return aufgabe;
}

const VORLAGEN = {
  leicht: [() => bakterien('leicht'), () => fallweg('leicht'), () => riesenrad('leicht'), () => zerfall('leicht'), () => tee('leicht')],
  mittel: [() => tee('mittel'), () => zerfall('mittel'), () => gezeiten('mittel'), () => riesenrad('mittel'), () => bakterien('mittel'), () => fallweg('mittel')],
  schwer: [() => bakterien('schwer'), () => zerfall('schwer'), () => riesenrad('schwer'), () => gezeiten('schwer'), () => tee('schwer'), () => fallweg('schwer')],
};

const KARTE = artenAusKarte([{ id: 'wachstum', titel: 'Exponentielles Wachstum', g: bakterien }, { id: 'zerfall', titel: 'Radioaktiver Zerfall', g: zerfall }, { id: 'abkuehlung', titel: 'Abkühlung (begrenztes Wachstum)', g: tee }, { id: 'riesenrad', titel: 'Riesenrad (periodisch)', g: riesenrad }, { id: 'gezeiten', titel: 'Gezeiten (periodisch)', g: gezeiten }, { id: 'fall', titel: 'Freier Fall (Potenzfunktion)', g: fallweg }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
export const vorlagenPeriodisch = { leicht: [() => riesenrad('leicht'), () => gezeiten('leicht')], mittel: [() => gezeiten('mittel'), () => riesenrad('mittel')], schwer: [() => riesenrad('schwer'), () => gezeiten('schwer')] };

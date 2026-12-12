// Textaufgaben: Exponential-, Sinus- und Potenzfunktionen im Sachkontext

import { zahlSchritt as Z, auswahlSchritt as A, termSchritt as T, stellen, wahl, zufall, zt, r, kontextGrafik, ausVorlagen } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ln = Math.log;

function bakterien(schwer) {
  const N0 = wahl([200, 500, 1000, 1500]), k = wahl([2, 3, 4, 5]), t1 = wahl([6, 8, 10, 12].filter((t) => t % k === 0 || schwer));
  const a = 2 ** (1 / k), N = (t) => N0 * a ** t, faktor = wahl([10, 20, 50]);
  const tz = ln(faktor) / ln(a);
  const teile = [
    Z({ titel: 'Anzahl nach einiger Zeit', frage: `Wie viele Bakterien sind es nach ${t1} Stunden? (ganze Zahl)`, felder: [{ label: `N(${t1}) \\approx`, soll: Math.round(N(t1)) }], tol: 1.01,
      tipps: [`Alle ${k} h verdoppelt: \\(N(t) = ${N0} \\cdot 2^{t/${k}}\\)`], loesung: `\\(N(${t1}) = ${N0} \\cdot 2^{${t1}/${k}} \\approx ${Math.round(N(t1))}\\)` }),
    Z({ titel: 'Wachstumsfaktor pro Stunde', frage: 'Um welchen Faktor wächst die Kultur pro Stunde? (vier Nachkommastellen)', felder: [{ label: 'a \\approx', soll: r(a, 4) }], tol: 0.0006,
      tipps: [`\\(a^{${k}} = 2\\Rightarrow a = \\sqrt[${k}]{2}\\)`], loesung: `\\(a = \\sqrt[${k}]{2} \\approx ${zt(a, 4)}\\) (also etwa ${zt((a - 1) * 100, 1)} % pro Stunde)` }),
  ];
  if (schwer) teile.push(Z({ titel: 'Zeitpunkt', frage: `Nach wie vielen Stunden hat sich die Anzahl ver-${faktor}-facht? (zwei Nachkommastellen)`, felder: [{ label: 't \\approx', soll: tz, nach: '\\text{ h}' }],
    tipps: [`\\(2^{t/${k}} = ${faktor}\\)`, `\\(t = ${k} \\cdot \\dfrac{\\ln ${faktor}}{\\ln 2}\\)`], loesung: `\\(t = ${k} \\cdot \\dfrac{\\ln ${faktor}}{\\ln 2} \\approx ${zt(tz)}\\text{ h}\\)` }));
  return { text: `Eine Bakterienkultur besteht zu Beginn aus ${N0} Bakterien. Ihre Anzahl verdoppelt sich alle ${k} Stunden.`, teile,
    grafik: kontextGrafik({ funktionen: [N], x: [0, 2 * k * 2], y: [0, N(4 * k)] }) };
}

function tee() {
  const U = wahl([18, 20, 22]), T0 = wahl([85, 90, 95]), q = wahl([0.88, 0.9, 0.92]), t1 = zufall(4, 8), ziel = wahl([40, 45, 50]);
  const f = (t) => U + (T0 - U) * q ** t, tz = ln((ziel - U) / (T0 - U)) / ln(q);
  return { text: `Ein Tee wird mit ${T0} °C eingeschenkt und kühlt im Raum (${U} °C) ab. Die Temperatur nach \\(t\\) Minuten ist \\(T(t) = ${U} + ${T0 - U} \\cdot ${zt(q)}^{t}\\).`,
    teile: [
      Z({ titel: 'Temperatur', frage: `Wie warm ist der Tee nach ${t1} Minuten? (eine Nachkommastelle)`, felder: [{ label: `T(${t1}) \\approx`, soll: r(f(t1), 1), nach: '\\,°\\text{C}' }], tol: 0.06,
        tipps: ['Einsetzen.'], loesung: `\\(T(${t1}) \\approx ${zt(f(t1), 1)}\\,°\\text{C}\\)` }),
      Z({ titel: 'Langfristig', frage: 'Welcher Temperatur nähert sich der Tee auf lange Sicht?', felder: [{ label: 'T \\to', soll: U, nach: '\\,°\\text{C}' }],
        tipps: [`\\(${zt(q)}^t \\to 0\\) für große \\(t\\).`], loesung: `\\(T \\to ${U}\\,°\\text{C}\\) (Raumtemperatur, waagerechte Asymptote)` }),
      Z({ titel: 'Trinktemperatur', frage: `Nach wie vielen Minuten ist der Tee auf ${ziel} °C abgekühlt? (zwei Nachkommastellen)`, felder: [{ label: 't \\approx', soll: tz, nach: '\\text{ min}' }],
        tipps: [`\\(${T0 - U} \\cdot ${zt(q)}^t = ${ziel - U}\\)`, 'Durch den Faktor teilen, dann logarithmieren.'], loesung: `\\(t = \\dfrac{\\ln(${ziel - U}/${T0 - U})}{\\ln ${zt(q)}} \\approx ${zt(tz)}\\text{ min}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [f, { f: () => U, farbe: '#94a3b8', gestrichelt: true }], x: [0, 30], y: [0, T0] }) };
}

function riesenrad(schwer) {
  const R = wahl([20, 25, 30, 40]), M = R + wahl([3, 5]), Tu = wahl([10, 12, 15, 20]), t1 = zufall(2, Tu - 2);
  const b = (2 * Math.PI) / Tu, h = (t) => M - R * Math.cos(b * t);
  const teile = [
    Z({ titel: 'Höchster und tiefster Punkt', frage: 'In welcher Höhe ist die Gondel ganz oben bzw. ganz unten?', felder: [{ label: 'h_{\\max} =', soll: M + R, nach: '\\text{ m}' }, { label: 'h_{\\min} =', soll: M - R, nach: '\\text{ m}' }],
      tipps: ['Mittelpunkt ± Radius.'], loesung: `\\(h_{\\max} = ${M + R}\\text{ m},\\ h_{\\min} = ${M - R}\\text{ m}\\)` }),
    Z({ titel: 'Parameter b', frage: `Die Höhe wird durch \\(h(t) = ${M} - ${R} \\cos(b\\,t)\\) beschrieben (\\(t\\) in Minuten). Bestimme \\(b\\).`, felder: [{ label: 'b =', soll: b }], tol: 0.002,
      tipps: [`Periode = Umlaufzeit: \\(\\frac{2\\pi}{b} = ${Tu}\\)`], loesung: `\\(b = \\dfrac{2\\pi}{${Tu}} = \\dfrac{\\pi}{${Tu / 2}} \\approx ${zt(b, 4)}\\)` }),
    Z({ titel: 'Höhe zu einem Zeitpunkt', frage: `In welcher Höhe ist die Gondel nach ${t1} Minuten? (zwei Nachkommastellen)`, felder: [{ label: `h(${t1}) \\approx`, soll: h(t1), nach: '\\text{ m}' }],
      tipps: ['Taschenrechner im Bogenmaß!'], loesung: `\\(h(${t1}) \\approx ${zt(h(t1))}\\text{ m}\\)` }),
  ];
  if (schwer) {
    const hz = M; const tz = Tu / 4;
    teile.push(Z({ titel: 'Erstes Mal auf Mittelhöhe', frage: `Wann erreicht die Gondel zum ersten Mal die Höhe ${hz} m?`, felder: [{ label: 't =', soll: tz, nach: '\\text{ min}' }],
      tipps: ['\\(\\cos(bt) = 0\\) zum ersten Mal bei \\(bt = \\frac{\\pi}{2}\\).'], loesung: `\\(t = \\dfrac{\\pi/2}{b} = \\dfrac{${Tu}}{4} = ${zt(tz)}\\text{ min}\\)` }));
  }
  return { text: `Ein Riesenrad hat einen Radius von ${R} m, sein Mittelpunkt liegt ${M} m über dem Boden. Eine Umdrehung dauert ${Tu} Minuten. Zur Zeit \\(t = 0\\) ist die Gondel ganz unten.`,
    teile, grafik: kontextGrafik({ funktionen: [h], x: [0, 2 * Tu], y: [0, M + R] }) };
}

function gezeiten() {
  const A0 = wahl([1.5, 2, 2.5, 3]), d = wahl([4, 5, 6]), t1 = zufall(1, 11);
  const W = (t) => A0 * Math.sin((Math.PI / 6) * t) + d;
  const wz = d + A0 / 2, tz = 1;
  return { text: `Der Wasserstand in einem Hafen wird durch \\(W(t) = ${zt(A0)} \\sin\\left(\\tfrac{\\pi}{6} t\\right) + ${d}\\) beschrieben (\\(t\\) in Stunden ab Mitternacht, \\(W\\) in Metern).`,
    teile: [
      Z({ titel: 'Hoch- und Niedrigwasser', frage: 'Wie hoch steht das Wasser bei Hochwasser bzw. bei Niedrigwasser?', felder: [{ label: 'W_{\\max} =', soll: d + A0, nach: '\\text{ m}' }, { label: 'W_{\\min} =', soll: d - A0, nach: '\\text{ m}' }],
        tipps: ['Mittelwert ± Amplitude.'], loesung: `\\(W_{\\max} = ${zt(d + A0)}\\text{ m},\\ W_{\\min} = ${zt(d - A0)}\\text{ m}\\)` }),
      Z({ titel: 'Zeit zwischen zwei Hochwassern', frage: 'Wie viele Stunden liegen zwischen zwei Hochwassern?', felder: [{ label: 'p =', soll: 12, nach: '\\text{ h}' }],
        tipps: ['Periode \\(p = \\frac{2\\pi}{b}\\) mit \\(b = \\frac{\\pi}{6}\\).'], loesung: '\\(p = \\dfrac{2\\pi}{\\pi/6} = 12\\text{ h}\\)' }),
      Z({ titel: 'Wasserstand', frage: `Wie hoch steht das Wasser um ${t1} Uhr? (zwei Nachkommastellen)`, felder: [{ label: `W(${t1}) \\approx`, soll: W(t1), nach: '\\text{ m}' }],
        tipps: ['Einsetzen, Bogenmaß.'], loesung: `\\(W(${t1}) \\approx ${zt(W(t1))}\\text{ m}\\)` }),
      Z({ titel: 'Zeitpunkt', frage: `Wann erreicht das Wasser nach Mitternacht zum ersten Mal ${zt(wz)} m?`, felder: [{ label: 't =', soll: tz, nach: '\\text{ Uhr}' }],
        tipps: [`\\(\\sin\\left(\\tfrac{\\pi}{6} t\\right) = \\tfrac{1}{2}\\)`, '\\(\\sin(x) = \\frac12\\) bei \\(x = \\frac{\\pi}{6}\\).'], loesung: '\\(\\tfrac{\\pi}{6} t = \\tfrac{\\pi}{6} \\Rightarrow t = 1\\), also um 1 Uhr' }),
    ], grafik: kontextGrafik({ funktionen: [W], x: [0, 24], y: [0, d + A0 + 1] }) };
}

function zerfall(schwer) {
  const m0 = wahl([10, 20, 50, 80]), H = wahl([5, 8, 12, 30]), t1 = H * wahl([2, 3]) + (schwer ? zufall(1, 4) : 0);
  const m = (t) => m0 * 0.5 ** (t / H), q = 0.5 ** (1 / H), proz = wahl([10, 5, 1]);
  const tz = H * ln(100 / proz) / ln(2);
  return { text: `Ein radioaktives Präparat enthält ${m0} mg eines Stoffes mit einer Halbwertszeit von ${H} Jahren.`,
    teile: [
      Z({ titel: 'Restmenge', frage: `Wie viel ist nach ${t1} Jahren noch vorhanden? (zwei Nachkommastellen)`, felder: [{ label: `m(${t1}) \\approx`, soll: m(t1), nach: '\\text{ mg}' }],
        tipps: [`\\(m(t) = ${m0} \\cdot \\left(\\tfrac12\\right)^{t/${H}}\\)`], loesung: `\\(m(${t1}) = ${m0} \\cdot 0{,}5^{${t1}/${H}} \\approx ${zt(m(t1))}\\text{ mg}\\)` }),
      Z({ titel: 'Abnahme pro Jahr', frage: 'Um wie viel Prozent nimmt die Menge pro Jahr ab? (zwei Nachkommastellen)', felder: [{ label: 'p \\approx', soll: (1 - q) * 100, nach: '\\,\\%' }],
        tipps: [`Jährlicher Faktor \\(q = 0{,}5^{1/${H}}\\), Abnahme \\(1 - q\\).`], loesung: `\\(q = 0{,}5^{1/${H}} \\approx ${zt(q, 4)}\\), also \\(p \\approx ${zt((1 - q) * 100)}\\,\\%\\)` }),
      Z({ titel: 'Zeitpunkt', frage: `Nach wie vielen Jahren sind nur noch ${proz} % übrig? (eine Nachkommastelle)`, felder: [{ label: 't \\approx', soll: r(tz, 1), nach: '\\text{ Jahre}' }], tol: 0.06,
        tipps: [`\\(0{,}5^{t/${H}} = ${proz / 100}\\)`.replace('.', '{,}')], loesung: `\\(t = ${H} \\cdot \\dfrac{\\ln(${100 / proz})}{\\ln 2} \\approx ${zt(tz, 1)}\\text{ Jahre}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [m], x: [0, 5 * H], y: [0, m0] }) };
}

function fallweg() {
  const t1 = zufall(2, 4), h = wahl([45, 80, 125, 180]);
  const s = (t) => 5 * t * t;
  return { text: 'Ein Stein fällt aus der Ruhe. Für den Fallweg gilt näherungsweise \\(s(t) = 5\\,t^2\\) (\\(t\\) in s, \\(s\\) in m).',
    teile: [
      Z({ titel: 'Fallweg', frage: `Wie weit ist der Stein nach ${t1} Sekunden gefallen?`, felder: [{ label: `s(${t1}) =`, soll: s(t1), nach: '\\text{ m}' }], tipps: ['Einsetzen.'], loesung: `\\(s(${t1}) = 5 \\cdot ${t1}^2 = ${s(t1)}\\text{ m}\\)` }),
      Z({ titel: 'Fallzeit', frage: `Wie lange braucht der Stein für ${h} m?`, felder: [{ label: 't =', soll: Math.sqrt(h / 5), nach: '\\text{ s}' }], tipps: [`\\(5t^2 = ${h}\\Rightarrow t^2 = ${h / 5}\\)`], loesung: `\\(t = \\sqrt{${h / 5}} = ${Math.sqrt(h / 5)}\\text{ s}\\)` }),
      Z({ titel: 'Weg in einer Sekunde', frage: `Wie viele Meter fällt er allein in der ${t1 + 1}. Sekunde?`, felder: [{ label: '\\Delta s =', soll: s(t1 + 1) - s(t1), nach: '\\text{ m}' }],
        tipps: [`\\(s(${t1 + 1}) - s(${t1})\\)`], loesung: `\\(\\Delta s = ${s(t1 + 1)} - ${s(t1)} = ${s(t1 + 1) - s(t1)}\\text{ m}\\)` }),
      A({ titel: 'Doppelte Zeit', frage: 'Wie ändert sich der Fallweg, wenn sich die Fallzeit verdoppelt?', optionen: [{ id: '2', text: 'er verdoppelt sich' }, { id: '4', text: 'er vervierfacht sich' }, { id: '8', text: 'er verachtfacht sich' }], soll: '4',
        tipps: ['\\(s(2t) = 5(2t)^2 = 4 \\cdot 5t^2\\)'], loesung: '\\(s(2t) = 4\\,s(t)\\) – er vervierfacht sich.' }),
    ], grafik: kontextGrafik({ funktionen: [s], x: [0, 6], y: [0, 180] }) };
}

const VORLAGEN = {
  leicht: [() => bakterien(false), fallweg, () => riesenrad(false)],
  mittel: [tee, () => zerfall(false), gezeiten, () => riesenrad(false), () => bakterien(false)],
  schwer: [() => bakterien(true), () => zerfall(true), () => riesenrad(true), gezeiten, tee],
};

export const neueAufgabe = (stufe) => ausVorlagen(VORLAGEN, stufe);

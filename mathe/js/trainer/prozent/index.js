// Trainer: Prozent- und Zinsrechnung

import { wahl, zufall, mischen, dezTex, artZweig } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Prozent und Zinsen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const z = (v, n = 2) => dezTex(v, n);
const p = (v) => String(v).replace('.', ',');
const euro = (v) => `${Number(v).toLocaleString('de-DE', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })} €`;

const LEICHT = [
  () => { const G = wahl([80, 120, 250, 360, 400, 640, 1200]), ps = wahl([5, 10, 12, 15, 20, 25, 30, 75]); const W = (G * ps) / 100; return zahlTeil({ titel: 'Prozentwert', frage: `Von ${G} Schülerinnen und Schülern einer Schule fahren ${ps} % mit dem Bus. Wie viele sind das?`, tex: 'W', soll: W, tol: 0.006, tipps: ['\\(W = G \\cdot \\frac{p}{100}\\)'], loesung: `W = ${G} \\cdot ${z(ps / 100)} = ${z(W)}`, falsch: [{ wert: G / ps, hinweis: 'Nicht teilen – \\(W = G \\cdot p\\,\\%\\).' }] }); },
  () => { const W = wahl([18, 24, 36, 45, 60, 90]), ps = wahl([12, 15, 20, 30, 40, 60]); const G = (W * 100) / ps; return zahlTeil({ titel: 'Grundwert', frage: `${ps} % einer Strecke sind ${W} km. Wie lang ist die ganze Strecke?`, tex: 'G', einheit: '\\text{ km}', soll: G, runden: !Number.isInteger(G), tipps: ['\\(G = \\frac{W}{p\\,\\%}\\)'], loesung: `G = \\frac{${W}}{${z(ps / 100)}} ${Number.isInteger(G) ? '=' : '\\approx'} ${z(G)}\\text{ km}`, falsch: [{ wert: (W * ps) / 100, hinweis: 'Gesucht ist das Ganze – teilen, nicht multiplizieren.' }] }); },
  () => { const G = wahl([40, 50, 80, 120, 200, 250]), ps = wahl([10, 15, 20, 25, 30, 35, 40, 45]); const W = (G * ps) / 100; return zahlTeil({ titel: 'Prozentsatz', frage: `In einer Klassenarbeit wurden ${W} von ${G} Punkten erreicht. Wie viel Prozent sind das?`, tex: 'p', einheit: '\\,\\%', soll: ps, tol: 0.006, tipps: ['\\(p\\,\\% = \\frac{W}{G}\\)'], loesung: `\\frac{${W}}{${G}} = ${z(ps / 100)} = ${ps}\\,\\%`, falsch: [{ wert: ps / 100, hinweis: 'Das ist der Dezimalbruch – mal 100 für Prozent.' }] }); },
  () => { const G = wahl([2.5, 4, 12, 30, 0.8]), pm = wahl([5, 8, 12, 20]); const W = (G * pm) / 1000; return zahlTeil({ titel: 'Promille', frage: `Eine Lösung von ${p(G)} Litern enthält ${pm} ‰ Salz. Wie viele Liter Salz sind das?`, tex: 'W', einheit: '\\text{ l}', soll: W, tol: 0.0006, tipps: ['1 ‰ = \\(\\frac{1}{1000}\\)'], loesung: `W = ${p(G)} \\cdot \\frac{${pm}}{1000} = ${z(W, 4)}\\text{ l}` }); },
];

const MITTEL = [
  () => { const alt = wahl([40, 60, 79.9, 120, 249, 899]), ps = wahl([10, 15, 20, 25, 30]); const neu = alt * (1 - ps / 100); return zahlTeil({ titel: 'Rabatt', frage: `Eine Jacke kostet ${euro(alt)}. Im Schlussverkauf gibt es ${ps} % Rabatt. Wie viel kostet sie jetzt?`, tex: '\\text{Preis}', einheit: '\\text{ €}', soll: neu, runden: true, tipps: [`Wachstumsfaktor: \\(1 - ${z(ps / 100)} = ${z(1 - ps / 100)}\\)`], loesung: `${p(alt)} \\cdot ${z(1 - ps / 100)} \\approx ${z(neu)}\\text{ €}`, falsch: [{ wert: (alt * ps) / 100, hinweis: 'Das ist nur der Rabatt – gesucht ist der neue Preis.' }] }); },
  () => { const neu = wahl([119, 59.5, 238, 35.7]), alt = neu / 1.19; return zahlTeil({ titel: 'Ohne Mehrwertsteuer', frage: `Ein Artikel kostet ${euro(neu)} inklusive 19 % Mehrwertsteuer. Wie viel kostet er ohne Mehrwertsteuer?`, tex: '\\text{Nettopreis}', einheit: '\\text{ €}', soll: alt, runden: true, tipps: ['Der Bruttopreis entspricht 119 %. Also durch 1,19 teilen.'], loesung: `\\frac{${p(neu)}}{1{,}19} \\approx ${z(alt)}\\text{ €}`, falsch: [{ wert: neu * 0.81, hinweis: 'Nicht 19 % abziehen – der Grundwert ist der Nettopreis. Durch 1,19 teilen.' }] }); },
  () => { const alt = wahl([20, 25, 40, 50, 80]), neu = alt + wahl([-10, -5, 2, 5, 10, 15]); const ps = ((neu - alt) / alt) * 100; return zahlTeil({ titel: 'Prozentuale Änderung', frage: `Die Anzahl der Mitglieder eines Vereins ändert sich von ${alt} auf ${neu}. Um wie viel Prozent hat sie sich verändert? (Abnahme negativ)`, tex: '\\text{Änderung}', einheit: '\\,\\%', soll: ps, runden: true, tipps: ['\\(\\frac{\\text{neu} - \\text{alt}}{\\text{alt}} \\cdot 100\\,\\%\\)'], loesung: `\\frac{${neu} - ${alt}}{${alt}} \\cdot 100\\,\\% \\approx ${z(ps)}\\,\\%`, falsch: [{ wert: ((neu - alt) / neu) * 100, hinweis: 'Bezugsgröße ist der alte Wert.' }] }); },
  () => { const ps1 = wahl([10, 20]), ps2 = ps1; return zahlTeil({ titel: 'Erst rauf, dann runter', frage: `Ein Preis wird erst um ${ps1} % erhöht und danach um ${ps2} % gesenkt. Um wie viel Prozent hat er sich insgesamt verändert?`, tex: '\\text{Änderung}', einheit: '\\,\\%', soll: ((1 + ps1 / 100) * (1 - ps2 / 100) - 1) * 100, runden: true, tipps: ['Faktoren multiplizieren: \\((1 + p_1)(1 - p_2)\\).'], loesung: `${z(1 + ps1 / 100)} \\cdot ${z(1 - ps2 / 100)} = ${z((1 + ps1 / 100) * (1 - ps2 / 100), 4)} \\Rightarrow ${z(((1 + ps1 / 100) * (1 - ps2 / 100) - 1) * 100)}\\,\\%`, falsch: [{ wert: 0, hinweis: 'Die zweite Änderung bezieht sich auf den neuen, höheren Preis – es bleibt nicht gleich.' }] }); },
];

const SCHWER = [
  () => { const K = wahl([1500, 2000, 5000, 8000]), ps = wahl([1.5, 2, 2.5, 3]); const Z = (K * ps) / 100; return zahlTeil({ titel: 'Jahreszinsen', frage: `${euro(K)} werden ein Jahr lang zu ${p(ps)} % angelegt. Wie viele Zinsen gibt es?`, tex: 'Z', einheit: '\\text{ €}', soll: Z, runden: true, tipps: ['\\(Z = K \\cdot \\frac{p}{100}\\)'], loesung: `Z = ${K} \\cdot ${z(ps / 100, 4)} = ${z(Z)}\\text{ €}` }); },
  () => { const K = wahl([3000, 6000, 12000]), ps = wahl([2, 3, 4, 6]), t = wahl([30, 90, 120, 200]); const Z = (K * ps * t) / (100 * 360); return zahlTeil({ titel: 'Tageszinsen', frage: `Ein Kredit über ${euro(K)} läuft ${t} Tage zu ${ps} % Jahreszins. Wie viele Zinsen fallen an? (Bankjahr: 360 Tage)`, tex: 'Z', einheit: '\\text{ €}', soll: Z, runden: true, tipps: ['\\(Z = K \\cdot \\frac{p}{100} \\cdot \\frac{t}{360}\\)'], loesung: `Z = ${K} \\cdot ${z(ps / 100)} \\cdot \\frac{${t}}{360} \\approx ${z(Z)}\\text{ €}` }); },
  () => { const K = wahl([1000, 2500, 4000]), ps = wahl([2, 3, 4, 5]), n = wahl([5, 8, 10]); const Kn = K * (1 + ps / 100) ** n; return zahlTeil({ titel: 'Zinseszins', frage: `${euro(K)} werden ${n} Jahre zu ${ps} % angelegt; die Zinsen werden mitverzinst. Wie groß ist das Guthaben am Ende?`, tex: 'K_{' + n + '}', einheit: '\\text{ €}', soll: Kn, runden: true, tipps: ['\\(K_n = K_0 \\cdot q^n\\) mit \\(q = 1 + \\frac{p}{100}\\)'], loesung: `K_{${n}} = ${K} \\cdot ${z(1 + ps / 100)}^{${n}} \\approx ${z(Kn)}\\text{ €}`, falsch: [{ wert: K * (1 + (ps * n) / 100), hinweis: 'Das wäre ohne Zinseszins. Die Zinsen werden mitverzinst: \\(q^n\\).' }] }); },
  () => { const ps = wahl([2, 3, 4, 5, 6]); const n = Math.log(2) / Math.log(1 + ps / 100); return zahlTeil({ titel: 'Verdopplung', frage: `Nach wie vielen Jahren hat sich ein Guthaben bei ${ps} % Zinseszins verdoppelt? (auf zwei Nachkommastellen)`, tex: 'n', einheit: '\\text{ Jahre}', soll: n, runden: true, tipps: [`\\(${z(1 + ps / 100)}^n = 2 \\Rightarrow n = \\frac{\\ln 2}{\\ln ${z(1 + ps / 100)}}\\)`], loesung: `n = \\frac{\\ln 2}{\\ln ${z(1 + ps / 100)}} \\approx ${z(n)}` }); },
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).map((g) => g());
  return teilAufgabe('Löse die Aufgaben (Geldbeträge auf Cent genau).', teile);
}

export { zufall };

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'grund', titel: 'Grundaufgaben' },
  { id: 'alltag', titel: 'Rabatt, Mehrwertsteuer, Änderung' },
  { id: 'zinsen', titel: 'Zinsen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { grund: 'leicht', alltag: 'mittel', zinsen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}

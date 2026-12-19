// Textaufgaben: lineare Funktionen im Alltag

import { zahlSchritt as Z, termSchritt as T, stellen, wahl, zufall, zt, kontextGrafik, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

function tarif(schwer) {
  const g = wahl([4.99, 7.5, 9.95, 12]), p = wahl([0.09, 0.12, 0.15, 0.19]), x1 = wahl([60, 100, 150, 200]), betrag = wahl([25, 30, 40]);
  const f = (x) => g + p * x, xz = (betrag - g) / p;
  const teile = [
    T({ titel: 'Funktionsterm', frage: 'Stelle einen Term für die monatlichen Kosten \\(K(x)\\) in € bei \\(x\\) Gesprächsminuten auf.', label: 'K(x) =', f, xs: stellen(0, 300), plain: `${g}+${p}*x`,
      tipps: ['Fester Betrag + Preis pro Minute · Minuten'], loesung: `\\(K(x) = ${zt(p)}x + ${zt(g)}\\)` }),
    Z({ titel: 'Kosten', frage: `Was kostet ein Monat mit ${x1} Minuten?`, felder: [{ label: `K(${x1}) =`, soll: f(x1), nach: '\\text{ €}' }], tipps: ['Einsetzen.'], loesung: `\\(K(${x1}) = ${zt(f(x1))}\\text{ €}\\)` }),
    Z({ titel: 'Minuten bei festem Betrag', frage: `Wie viele Minuten kann man für ${betrag} € telefonieren? (ganze Minuten, abrunden)`, felder: [{ label: 'x =', soll: Math.floor(xz + 1e-9), nach: '\\text{ min}' }], tol: 0.01,
      tipps: [`\\(${zt(p)}x + ${zt(g)} = ${betrag}\\)`], loesung: `\\(x = \\dfrac{${betrag} - ${zt(g)}}{${zt(p)}} \\approx ${zt(xz)}\\), also ${Math.floor(xz + 1e-9)} Minuten` }),
  ];
  let fs = [f];
  if (schwer) {
    const g2 = wahl([0, 2.5]), p2 = p + wahl([0.05, 0.08, 0.1]); const f2 = (x) => g2 + p2 * x; const xs = (g - g2) / (p2 - p);
    teile.push(Z({ titel: 'Tarifvergleich', frage: `Ein zweiter Tarif kostet ${zt(g2).replace('{,}', ',')} € Grundgebühr und ${zt(p2).replace('{,}', ',')} € pro Minute. Ab wie vielen Minuten ist der erste Tarif günstiger? (zwei Nachkommastellen)`,
      felder: [{ label: 'x \\approx', soll: xs, nach: '\\text{ min}' }], tipps: ['Beide Terme gleichsetzen.'], loesung: `\\(${zt(g)} + ${zt(p)}x = ${zt(g2)} + ${zt(p2)}x \\Rightarrow x \\approx ${zt(xs)}\\) – danach ist Tarif 1 günstiger.` }));
    fs = [f, f2];
  }
  return { text: `Ein Handytarif kostet monatlich ${zt(g).replace('{,}', ',')} € Grundgebühr und ${zt(p).replace('{,}', ',')} € pro Gesprächsminute.`, teile, grafik: kontextGrafik({ funktionen: fs, x: [0, 300], y: [0, f(300)] }) };
}

function kerze() {
  const h0 = wahl([20, 24, 30]), v = wahl([0.8, 1.2, 1.5, 2]), t1 = zufall(3, 8);
  const h = (t) => h0 - v * t;
  return { text: `Eine ${h0} cm hohe Kerze brennt gleichmäßig ab, pro Stunde um ${zt(v).replace('{,}', ',')} cm.`,
    teile: [
      T({ titel: 'Funktionsterm', frage: 'Gib die Höhe \\(h(t)\\) nach \\(t\\) Stunden an.', label: 'h(t) =', v: 't', f: h, xs: stellen(0, 10), plain: `${h0}-${v}*t`, tipps: ['Start minus Abnahme pro Stunde · Stunden.'], loesung: `\\(h(t) = ${h0} - ${zt(v)}\\,t\\)` }),
      Z({ titel: 'Höhe', frage: `Wie hoch ist die Kerze nach ${t1} Stunden?`, felder: [{ label: `h(${t1}) =`, soll: h(t1), nach: '\\text{ cm}' }], tipps: ['Einsetzen.'], loesung: `\\(h(${t1}) = ${zt(h(t1))}\\text{ cm}\\)` }),
      Z({ titel: 'Brenndauer', frage: 'Nach wie vielen Stunden ist die Kerze abgebrannt?', felder: [{ label: 't =', soll: h0 / v, nach: '\\text{ h}' }], tipps: ['Nullstelle: \\(h(t) = 0\\)'], loesung: `\\(t = \\dfrac{${h0}}{${zt(v)}} = ${zt(h0 / v)}\\text{ h}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [h], x: [0, h0 / v], y: [0, h0] }) };
}

function tank() {
  const v0 = wahl([200, 500, 800]), q = wahl([15, 20, 25, 40]), V = v0 + q * zufall(20, 40);
  const f = (t) => v0 + q * t;
  return { text: `In einem Becken sind ${v0} Liter Wasser. Es wird mit ${q} Litern pro Minute nachgefüllt. Das Becken fasst ${V} Liter.`,
    teile: [
      T({ titel: 'Funktionsterm', frage: 'Gib die Wassermenge \\(W(t)\\) nach \\(t\\) Minuten an.', label: 'W(t) =', v: 't', f, xs: stellen(0, 30), plain: `${v0}+${q}*t`, tipps: ['Anfangsmenge + Zufluss · Zeit'], loesung: `\\(W(t) = ${q}t + ${v0}\\)` }),
      Z({ titel: 'Füllzeit', frage: 'Nach wie vielen Minuten ist das Becken voll?', felder: [{ label: 't =', soll: (V - v0) / q, nach: '\\text{ min}' }], tipps: [`\\(${q}t + ${v0} = ${V}\\)`], loesung: `\\(t = \\dfrac{${V} - ${v0}}{${q}} = ${zt((V - v0) / q)}\\text{ min}\\)` }),
      Z({ titel: 'Steigung deuten', frage: 'Um wie viele Liter nimmt die Menge in einer Viertelstunde zu?', felder: [{ label: '\\Delta W =', soll: 15 * q, nach: '\\text{ l}' }], tipps: ['Steigung · 15'], loesung: `\\(\\Delta W = 15 \\cdot ${q} = ${15 * q}\\text{ l}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [f], x: [0, (V - v0) / q], y: [0, V] }) };
}

function taxi() {
  const x1 = zufall(3, 6), x2 = x1 + zufall(4, 9), g = wahl([3.5, 4, 4.5]), p = wahl([2, 2.2, 2.5]);
  const f = (x) => g + p * x;
  return { text: `Eine Taxifahrt über ${x1} km kostet ${zt(f(x1)).replace('{,}', ',')} €, eine Fahrt über ${x2} km kostet ${zt(f(x2)).replace('{,}', ',')} €. Der Preis hängt linear von der Strecke ab.`,
    teile: [
      Z({ titel: 'Kilometerpreis', frage: 'Wie viel kostet ein zusätzlicher Kilometer?', felder: [{ label: 'm =', soll: p, nach: '\\text{ €}' }], tipps: ['Steigung aus zwei Punkten: \\(m = \\frac{\\Delta y}{\\Delta x}\\)'], loesung: `\\(m = \\dfrac{${zt(f(x2))} - ${zt(f(x1))}}{${x2} - ${x1}} = ${zt(p)}\\)` }),
      Z({ titel: 'Grundpreis', frage: 'Wie hoch ist der Grundpreis?', felder: [{ label: 'n =', soll: g, nach: '\\text{ €}' }], tipps: ['Einen Punkt in \\(y = mx + n\\) einsetzen.'], loesung: `\\(n = ${zt(f(x1))} - ${zt(p)} \\cdot ${x1} = ${zt(g)}\\)` }),
      T({ titel: 'Funktionsterm', frage: 'Gib den Preis \\(P(x)\\) für \\(x\\) km an.', label: 'P(x) =', f, xs: stellen(0, 20), plain: `${g}+${p}*x`, tipps: ['\\(P(x) = mx + n\\)'], loesung: `\\(P(x) = ${zt(p)}x + ${zt(g)}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [f], x: [0, 20], y: [0, f(20)] }) };
}

const VORLAGEN = { leicht: [kerze, tank, () => tarif(false)], mittel: [taxi, () => tarif(false), tank, kerze], schwer: [() => tarif(true), taxi] };
const KARTE = artenAusKarte([{ id: 'tarif', titel: 'Tarife vergleichen', g: (s) => tarif(s === 'schwer') }, { id: 'kerze', titel: 'Abbrennende Kerze', g: kerze }, { id: 'tank', titel: 'Tank füllen und leeren', g: tank }, { id: 'taxi', titel: 'Taxifahrt', g: taxi }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

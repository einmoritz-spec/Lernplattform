// Trainer: Prozent- und Zinsrechnung

import { wahl, zufall } from '../gemeinsam.js';
import { zahlTeil } from '../potenzen/gemeinsam.js';
import { zahl as z, text, euro, artAufgabe } from '../terme/helfer.js';

export const titel = 'Prozent und Zinsen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const glatt = (v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-7;
// Teilaufgabe: nicht glatte Ergebnisse werden auf zwei Nachkommastellen gerundet, und die Frage sagt das
function teil({ titel, frage, tex, soll, einheit = '', tipps, loesung, falsch = [] }) {
  const g = glatt(soll);
  return zahlTeil({
    titel, tex, einheit, soll, tipps, falsch,
    frage: g ? frage : `${frage} (Runde auf zwei Nachkommastellen.)`,
    label: g ? '=' : '\\approx', tol: g ? 1e-7 : 0.0051,
    loesung: `${tex} ${g ? '=' : '\\approx'} ${loesung} ${g ? '=' : '\\approx'} ${z(soll)}${einheit}`,
  });
}
const EUR = '\\text{ €}', PZ = '\\,\\%';
const paar = (gs, ps) => { let G, p; do { G = wahl(gs); p = wahl(ps); } while (!Number.isInteger((G * p) / 100)); return [G, p, (G * p) / 100]; };

// ---------- Grundaufgaben ----------
const wert = (gs, ps) => () => {
  const [G, p, W] = paar(gs, ps);
  const [wo, was] = wahl([['Von den Kindern einer Schule', 'Kinder'], ['Von den Mitgliedern eines Sportvereins', 'Mitglieder'], ['Von den Büchern einer Bücherei', 'Bücher']]);
  return teil({ titel: 'Prozentwert', frage: `${wo} sind ${text(p)} % neu dabei. Insgesamt sind es ${G} ${was}. Wie viele sind neu?`, tex: 'W', soll: W,
    tipps: [`\\(${z(p)}\\,\\%\\) heißt \\(\\frac{${z(p)}}{100}\\).`, `\\(W = G \\cdot \\frac{p}{100}\\) mit \\(G = ${G}\\).`], loesung: `${G} \\cdot ${z(p / 100, 4)}`,
    falsch: [{ wert: G / p, hinweis: 'Nicht durch den Prozentsatz teilen: \\(W = G \\cdot \\frac{p}{100}\\).' }] });
};
const ganz = (gs, ps) => () => {
  const [G, p, W] = paar(gs, ps);
  const [satz, e] = wahl([[`${text(p)} % einer Radtour sind ${W} km. Wie lang ist die ganze Tour?`, '\\text{ km}'], [`${text(p)} % eines Sparziels sind ${W} €. Wie hoch ist das Sparziel?`, EUR], [`${text(p)} % aller Plätze im Kino sind ${W} Plätze. Wie viele Plätze hat das Kino?`, '']]);
  return teil({ titel: 'Grundwert', frage: satz, tex: 'G', soll: G, einheit: e,
    tipps: [`Gesucht ist das Ganze (100 %). Wie viel sind 1 %?`, `\\(G = \\frac{W}{p} \\cdot 100\\)`], loesung: `\\frac{${W}}{${z(p)}} \\cdot 100`,
    falsch: [{ wert: (W * p) / 100, hinweis: 'Gesucht ist das Ganze. Teile durch den Prozentsatz.' }] });
};
const satz = (gs, ps) => () => {
  const [G, p, W] = paar(gs, ps);
  const frage = wahl([`In einer Klassenarbeit erreicht Nele ${W} von ${G} Punkten. Wie viel Prozent sind das?`, `Beim Basketball trifft Deniz ${W} von ${G} Würfen. Wie groß ist die Trefferquote in Prozent?`, `Von ${G} Befragten kommen ${W} mit dem Rad. Wie viel Prozent sind das?`]);
  return teil({ titel: 'Prozentsatz', frage, tex: 'p', soll: p, einheit: PZ,
    tipps: ['Welcher Anteil vom Ganzen ist es? Schreibe ihn als Bruch.', `\\(p\\,\\% = \\frac{W}{G} = \\frac{${W}}{${G}}\\)`], loesung: `\\frac{${W}}{${G}} \\cdot 100\\,\\%`,
    falsch: [{ wert: p / 100, hinweis: 'Das ist der Dezimalbruch. Für Prozent noch mal 100.' }] });
};
const einheiten = () => {
  const [a, b, f, p] = wahl([['45 cm', '3 m', '\\frac{45}{300}', 15], ['250 g', '2 kg', '\\frac{250}{2000}', 12.5], ['18 min', '1 h', '\\frac{18}{60}', 30], ['350 ml', '1,4 Litern', '\\frac{350}{1400}', 25], ['80 ct', '5 €', '\\frac{80}{500}', 16], ['9 h', '2 Tagen', '\\frac{9}{48}', 18.75], ['120 m', '1,5 km', '\\frac{120}{1500}', 8]]);
  return teil({ titel: 'Prozentsatz mit Einheiten', frage: `Wie viel Prozent sind ${a} von ${b}?`, tex: 'p', soll: p, einheit: PZ,
    tipps: ['Rechne zuerst beide Angaben in dieselbe Einheit um.', `Bruch: \\(${f}\\)`], loesung: `${f} \\cdot 100\\,\\%` });
};
const doppelt = () => {
  const G = wahl([200, 400, 600, 800, 1200]), p = wahl([20, 25, 40, 50, 60, 75]), q = wahl([10, 20, 30, 40]);
  const n = (G * p * q) / 10000;
  return teil({ titel: 'Prozent vom Prozent', frage: `An einer Schule sind ${G} Kinder. ${p} % machen Sport im Verein. Davon spielen ${q} % Handball. Wie viele Kinder sind das?`, tex: 'n', soll: n,
    tipps: ['Rechne in zwei Schritten: erst die Kinder im Verein.', `Dann ${q} % von \\(${(G * p) / 100}\\).`], loesung: `${G} \\cdot ${z(p / 100)} \\cdot ${z(q / 100)}`,
    falsch: [{ wert: (G * (p + q)) / 100, hinweis: 'Prozentsätze hier nicht addieren. Die zweite Angabe bezieht sich nur auf die Vereinskinder.' }] });
};
const umweg = () => {
  const G = wahl([40, 60, 80, 120, 160, 240]), p = wahl([15, 25, 35, 45]), q = wahl([30, 40, 60, 70]);
  const W = (G * p) / 100;
  if (!glatt(W)) return umweg();
  return teil({ titel: 'Über den Grundwert', frage: `${p} % einer Zahl sind ${text(W)}. Wie viel sind ${q} % dieser Zahl?`, tex: 'x', soll: (G * q) / 100,
    tipps: ['Bestimme zuerst die ganze Zahl (den Grundwert).', `\\(G = \\frac{${z(W)}}{${z(p / 100)}}\\)`], loesung: `${G} \\cdot ${z(q / 100)}` });
};
const promille = (rueck) => () => {
  const m = wahl([2, 4, 5, 8, 12, 20]), pm = wahl([3, 5, 8, 12, 25]);
  if (rueck) return teil({ titel: 'Promille rückwärts', frage: `In ${m} kg Erz stecken ${m * pm} g Kupfer. Wie viel Promille sind das?`, tex: 'p', soll: pm, einheit: '\\,‰',
    tipps: ['Beide Massen in Gramm.', `\\(\\frac{${z(m * pm)}}{${z(m * 1000)}} \\cdot 1000\\)`], loesung: `\\frac{${z(m * pm)}}{${z(m * 1000)}} \\cdot 1000\\,‰` });
  return teil({ titel: 'Promille', frage: `${m} kg einer Legierung enthalten ${pm} ‰ Silber. Wie viel Gramm Silber sind das?`, tex: 'W', soll: m * pm, einheit: '\\text{ g}',
    tipps: ['1 ‰ ist ein Tausendstel.', `\\(${m}\\text{ kg} = ${z(m * 1000)}\\text{ g}\\)`], loesung: `${z(m * 1000)} \\cdot \\frac{${pm}}{1000}`,
    falsch: [{ wert: m * pm * 10, hinweis: 'Promille sind Tausendstel, nicht Hundertstel.' }] });
};

// ---------- Rabatt, Mehrwertsteuer, Änderung ----------
const ware = () => wahl(['Eine Jacke', 'Ein Fahrradhelm', 'Ein Paar Kopfhörer', 'Ein Rucksack', 'Ein Skateboard']);
const ersparnis = (preise, ps) => () => {
  const a = wahl(preise), p = wahl(ps);
  return teil({ titel: 'Ersparnis', frage: `${ware()} kostet ${euro(a)}. Es gibt ${p} % Rabatt. Wie viel Euro sparst du?`, tex: 'W', soll: (a * p) / 100, einheit: EUR,
    tipps: [`Der Rabatt ist der Prozentwert zum Grundwert ${a} €.`], loesung: `${a} \\cdot ${z(p / 100)}`,
    falsch: [{ wert: (a * (100 - p)) / 100, hinweis: 'Das ist der neue Preis. Gesucht ist die Ersparnis.' }] });
};
const neuPreis = (preise, ps) => () => {
  const a = wahl(preise), p = wahl(ps);
  return teil({ titel: 'Neuer Preis', frage: `${ware()} kostet ${euro(a)}. Im Schlussverkauf gibt es ${p} % Rabatt. Wie viel kostet der Artikel jetzt?`, tex: 'P', soll: a * (1 - p / 100), einheit: EUR,
    tipps: [`Wie viel Prozent des alten Preises bezahlst du noch?`, `Rechne \\(${z(a)} \\cdot ${z(1 - p / 100)}\\).`], loesung: `${z(a)} \\cdot ${z(1 - p / 100)}`,
    falsch: [{ wert: (a * p) / 100, hinweis: 'Das ist nur der Rabatt. Gesucht ist der neue Preis.' }] });
};
const brutto = (netto) => () => {
  const n = wahl(netto), s = wahl([19, 19, 7]);
  return teil({ titel: 'Mit Mehrwertsteuer', frage: `${s === 7 ? 'Ein Buch' : 'Ein Drucker'} kostet ${euro(n)} ohne Mehrwertsteuer. Dazu kommen ${s} % Mehrwertsteuer. Wie hoch ist der Preis mit Steuer?`, tex: 'B', soll: n * (1 + s / 100), einheit: EUR,
    tipps: [`Der Nettopreis ist der Grundwert. Mit Steuer sind es ${100 + s} %.`], loesung: `${z(n)} \\cdot ${z(1 + s / 100)}`,
    falsch: [{ wert: (n * s) / 100, hinweis: 'Das ist nur die Steuer. Gesucht ist der Preis mit Steuer.' }] });
};
const netto = () => {
  const n = wahl([30, 45, 60, 80, 120, 150, 200, 340]), b = +(n * 1.19).toFixed(2);
  return teil({ titel: 'Ohne Mehrwertsteuer', frage: `Ein Gerät kostet ${euro(b)} inklusive 19 % Mehrwertsteuer. Wie viel kostet es ohne Mehrwertsteuer?`, tex: 'N', soll: n, einheit: EUR,
    tipps: ['Wie viel Prozent vom Nettopreis sind im Preis enthalten?', `\\(119\\,\\%\\) sind \\(${z(b)}\\) €. Teile durch \\(1{,}19\\).`], loesung: `\\frac{${z(b)}}{1{,}19}`,
    falsch: [{ wert: b * 0.81, hinweis: 'Nicht 19 % vom Endpreis abziehen. Der Grundwert ist der Nettopreis.' }] });
};
const aenderung = (paare) => () => {
  const [a, n] = wahl(paare), p = ((n - a) / a) * 100;
  return teil({ titel: n > a ? 'Zunahme' : 'Abnahme', frage: `Die Mitgliederzahl eines Vereins ${n > a ? 'steigt' : 'sinkt'} von ${a} auf ${n}. Um wie viel Prozent ${n > a ? 'ist sie gestiegen' : 'ist sie gesunken'}?`, tex: 'p', soll: Math.abs(p), einheit: PZ,
    tipps: ['Wie groß ist der Unterschied?', `Beziehe den Unterschied auf den alten Wert \\(${a}\\).`], loesung: `\\frac{${Math.abs(n - a)}}{${a}} \\cdot 100\\,\\%`,
    falsch: [{ wert: Math.abs((n - a) / n) * 100, hinweis: 'Bezugsgröße ist der alte Wert.' }, { wert: (n / a) * 100, hinweis: 'Gesucht ist nur die Veränderung, nicht der neue Anteil.' }] });
};
const rabattsatz = () => {
  const a = wahl([40, 60, 80, 120, 150, 250]), p = wahl([15, 20, 30, 35, 45]), n = +(a * (1 - p / 100)).toFixed(2);
  return teil({ titel: 'Rabatt in Prozent', frage: `${ware()} ist von ${euro(a)} auf ${euro(n)} reduziert. Wie viel Prozent Rabatt sind das?`, tex: 'p', soll: p, einheit: PZ,
    tipps: ['Berechne zuerst, wie viel Euro gespart werden.', `Ersparnis geteilt durch den alten Preis.`], loesung: `\\frac{${z(a - n)}}{${a}} \\cdot 100\\,\\%`,
    falsch: [{ wert: 100 - p, hinweis: 'Das ist der Anteil, den du noch bezahlst.' }] });
};
const raufRunter = () => {
  const [p, q] = wahl([[10, 10], [20, 20], [25, 20], [50, 30], [10, 30], [40, 25], [30, 30]]);
  const r = ((1 + p / 100) * (1 - q / 100) - 1) * 100, auf = wahl([true, false]);
  const sinkt = r < -1e-9;
  return teil({ titel: 'Zwei Änderungen', frage: `Ein Preis wird erst um ${auf ? p : q} % ${auf ? 'erhöht' : 'gesenkt'} und danach um ${auf ? q : p} % ${auf ? 'gesenkt' : 'erhöht'}. Um wie viel Prozent hat er sich insgesamt verändert? (Gib eine Senkung als negative Zahl an.)`, tex: 'p', soll: Math.abs(r) < 1e-9 ? 0 : +r.toFixed(6), einheit: PZ,
    tipps: ['Jede Änderung ist ein Faktor. Multipliziere die beiden Faktoren.', `\\(${z(1 + p / 100)} \\cdot ${z(1 - q / 100)}\\)`], loesung: `(${z(1 + p / 100)} \\cdot ${z(1 - q / 100)} - 1) \\cdot 100\\,\\%`,
    falsch: [{ wert: p - q, hinweis: 'Die Prozente darf man nicht addieren. Die zweite Änderung bezieht sich auf den neuen Preis.' }, ...(sinkt ? [{ wert: -r, hinweis: 'Der Preis ist gesunken. Gib den Wert negativ an.' }] : [])] });
};
const skonto = () => {
  const a = wahl([400, 800, 1200, 2500]), r = wahl([10, 15, 20]), s = wahl([2, 3]);
  return teil({ titel: 'Rabatt und Skonto', frage: `Eine Küche kostet ${euro(a)}. Es gibt ${r} % Rabatt, vom neuen Preis dann noch ${s} % Skonto. Wie viel muss man zahlen?`, tex: 'P', soll: a * (1 - r / 100) * (1 - s / 100), einheit: EUR,
    tipps: ['Erst den Rabatt abziehen.', 'Das Skonto wird vom reduzierten Preis berechnet.'], loesung: `${z(a)} \\cdot ${z(1 - r / 100)} \\cdot ${z(1 - s / 100)}`,
    falsch: [{ wert: a * (1 - (r + s) / 100), hinweis: 'Rabatt und Skonto darfst du nicht addieren.' }] });
};

// ---------- Vermehrter und verminderter Grundwert ----------
const anteilNeu = () => {
  const p = wahl([5, 10, 15, 20, 25, 40, 60]), mehr = wahl([true, false]);
  return teil({ titel: mehr ? 'Vermehrter Grundwert' : 'Verminderter Grundwert', frage: `Ein Preis wird um ${p} % ${mehr ? 'erhöht' : 'gesenkt'}. Wie viel Prozent des alten Preises ist der neue Preis?`, tex: 'p', soll: mehr ? 100 + p : 100 - p, einheit: PZ,
    tipps: ['Der alte Preis sind 100 %.'], loesung: `100\\,\\% ${mehr ? '+' : '-'} ${p}\\,\\%`, falsch: [{ wert: p, hinweis: 'Das ist nur die Änderung. Der neue Preis sind 100 % plus oder minus die Änderung.' }] });
};
const faktor = () => {
  const p = wahl([3, 7, 8, 12, 19, 30, 45]), mehr = wahl([true, false]), q = mehr ? 1 + p / 100 : 1 - p / 100;
  return teil({ titel: 'Faktor', frage: `Mit welcher Zahl multiplizierst du den alten Wert, wenn er um ${p} % ${mehr ? 'zunimmt' : 'abnimmt'}?`, tex: 'q', soll: +q.toFixed(4),
    tipps: [`Wie viel Prozent sind es nachher?`, 'Schreibe diese Prozentzahl als Dezimalbruch.'], loesung: `1 ${mehr ? '+' : '-'} ${z(p / 100)}` });
};
const neuWert = () => {
  const G = wahl([200, 300, 400, 600, 800]), p = wahl([5, 10, 20, 25, 50]), mehr = wahl([true, false]);
  return teil({ titel: 'Neuer Wert', frage: `Ein Verein hat ${G} Mitglieder. Die Zahl ${mehr ? 'steigt' : 'sinkt'} um ${p} %. Wie viele Mitglieder hat er dann?`, tex: 'n', soll: G * (mehr ? 1 + p / 100 : 1 - p / 100),
    tipps: ['Bestimme den Faktor für die Änderung.'], loesung: `${G} \\cdot ${z(mehr ? 1 + p / 100 : 1 - p / 100)}` });
};
const altWert = (mehr) => () => {
  const G = wahl([60, 80, 120, 150, 250, 320, 400]), p = wahl([5, 15, 20, 30, 40]);
  const q = mehr ? 1 + p / 100 : 1 - p / 100, n = +(G * q).toFixed(2);
  const frage = mehr ? `Nach einer Mieterhöhung um ${p} % kostet ein Stellplatz ${euro(n)} im Monat. Wie viel hat er vorher gekostet?` : `Nach einem Preisnachlass von ${p} % kostet ein Zelt ${euro(n)}. Wie viel hat es vorher gekostet?`;
  return teil({ titel: 'Alter Wert', frage, tex: 'G', soll: G, einheit: EUR,
    tipps: [`Der neue Preis sind \\(${mehr ? 100 + p : 100 - p}\\,\\%\\) des alten.`, `Teile durch \\(${z(q)}\\).`], loesung: `\\frac{${z(n)}}{${z(q)}}`,
    falsch: [{ wert: n * (mehr ? 1 - p / 100 : 1 + p / 100), hinweis: `Die ${p} % beziehen sich auf den alten Preis, nicht auf den neuen.` }] });
};
const zweiAlt = () => {
  const G = wahl([200, 400, 500, 800]), p = wahl([10, 20, 25]), q = wahl([10, 20, 50]), n = +(G * (1 + p / 100) * (1 - q / 100)).toFixed(2);
  return teil({ titel: 'Zweimal rückwärts', frage: `Ein Preis wurde erst um ${p} % erhöht und dann um ${q} % gesenkt. Jetzt sind es ${euro(n)}. Wie hoch war er am Anfang?`, tex: 'G', soll: G, einheit: EUR,
    tipps: ['Bestimme den Gesamtfaktor.', `Teile den Endpreis durch \\(${z(1 + p / 100)} \\cdot ${z(1 - q / 100)}\\).`], loesung: `\\frac{${z(n)}}{${z(1 + p / 100)} \\cdot ${z(1 - q / 100)}}` });
};
const zurueck = () => {
  const p = wahl([20, 25, 50, 60, 100]), mehr = p === 100 ? true : wahl([true, false]);
  const r = mehr ? (1 - 1 / (1 + p / 100)) * 100 : (1 / (1 - p / 100) - 1) * 100;
  return teil({ titel: 'Zurück zum alten Preis', frage: `Ein Preis wurde um ${p} % ${mehr ? 'erhöht' : 'gesenkt'}. Um wie viel Prozent muss man den neuen Preis ${mehr ? 'senken' : 'erhöhen'}, damit wieder der alte Preis gilt?`, tex: 'p', soll: +r.toFixed(8), einheit: PZ,
    tipps: ['Rechne mit einem Beispiel: alter Preis 100 €.', `Der neue Preis ist \\(${mehr ? 100 + p : 100 - p}\\) €. Diesen Wert nimmst du jetzt als Grundwert.`], loesung: `\\frac{${p}}{${mehr ? 100 + p : 100 - p}} \\cdot 100\\,\\%`,
    falsch: [{ wert: p, hinweis: 'Jetzt ist der neue Preis der Grundwert. Deshalb ist der Prozentsatz ein anderer.' }] });
};

// ---------- Zinsen ----------
const jahr = (Ks, ps) => () => { const K = wahl(Ks), p = wahl(ps); return teil({ titel: 'Jahreszinsen', frage: `${euro(K)} liegen ein Jahr lang zu ${text(p)} % auf dem Konto. Wie viele Zinsen gibt es?`, tex: 'Z', soll: (K * p) / 100, einheit: EUR, tipps: ['\\(Z = K \\cdot \\frac{p}{100}\\)'], loesung: `${z(K)} \\cdot ${z(p / 100, 4)}` }); };
const zinssatz = () => { const K = wahl([500, 800, 1500, 2000, 4000]), p = wahl([1, 2, 3, 4]); return teil({ titel: 'Zinssatz', frage: `Für ${euro(K)} gibt es nach einem Jahr ${euro((K * p) / 100)} Zinsen. Wie hoch ist der Zinssatz?`, tex: 'p', soll: p, einheit: PZ, tipps: ['Zinsen geteilt durch Kapital.'], loesung: `\\frac{${z((K * p) / 100)}}{${z(K)}} \\cdot 100\\,\\%` }); };
const kapital = () => { const K = wahl([600, 900, 1500, 2500, 6000]), p = wahl([2, 3, 4, 5]); return teil({ titel: 'Kapital', frage: `Bei ${p} % Zinsen gibt es nach einem Jahr ${euro((K * p) / 100)} Zinsen. Wie viel Geld wurde angelegt?`, tex: 'K', soll: K, einheit: EUR, tipps: [`Die Zinsen sind ${p} % vom Kapital.`, '\\(K = \\frac{Z}{p} \\cdot 100\\)'], loesung: `\\frac{${z((K * p) / 100)}}{${p}} \\cdot 100` }); };
const zeit = (monate) => () => {
  const K = wahl([1200, 3000, 4800, 6000, 12000]), p = wahl([2, 3, 4, 6]);
  const t = monate ? wahl([2, 3, 5, 7, 9]) : wahl([45, 72, 100, 135, 200]), B = monate ? 12 : 360;
  return teil({ titel: monate ? 'Monatszinsen' : 'Tageszinsen', frage: monate ? `${euro(K)} werden ${t} Monate lang zu ${p} % Jahreszins angelegt. Wie viele Zinsen gibt es?` : `Ein Konto ist ${t} Tage lang mit ${euro(K)} überzogen. Der Jahreszins beträgt ${p + 6} %. Wie viele Zinsen fallen an? (Bankjahr: 360 Tage)`, tex: 'Z', soll: (K * (monate ? p : p + 6) * t) / (100 * B), einheit: EUR,
    tipps: ['Berechne zuerst die Jahreszinsen.', `Davon dann \\(\\frac{${t}}{${B}}\\).`], loesung: `${z(K)} \\cdot ${z((monate ? p : p + 6) / 100)} \\cdot \\frac{${t}}{${B}}` });
};
const tage = () => {
  const K = wahl([3600, 7200, 9000, 18000]), p = wahl([2, 4, 5]), t = wahl([40, 90, 150, 180, 225]), Z = (K * p * t) / 36000;
  return teil({ titel: 'Anlagedauer', frage: `${euro(K)} bringen zu ${p} % Jahreszins ${euro(Z)} Zinsen. Wie viele Tage war das Geld angelegt? (Bankjahr: 360 Tage)`, tex: 't', soll: t, einheit: '\\text{ Tage}', tipps: ['Wie viele Zinsen gäbe es in einem ganzen Jahr?', `Vergleiche \\(${z(Z)}\\) € mit den Jahreszinsen \\(${z((K * p) / 100)}\\) €.`], loesung: `\\frac{${z(Z)}}{${z((K * p) / 100)}} \\cdot 360` });
};
const zinseszins = (ns) => () => {
  const K = wahl([1000, 2000, 2500, 4000, 5000]), p = wahl([2, 3, 4, 5]), n = wahl(ns), q = 1 + p / 100;
  return teil({ titel: 'Zinseszins', frage: `${euro(K)} werden ${n} Jahre zu ${p} % angelegt. Die Zinsen werden mitverzinst. Wie groß ist das Guthaben am Ende?`, tex: `K_{${n}}`, soll: K * q ** n, einheit: EUR,
    tipps: [`Jedes Jahr wird mit \\(${z(q)}\\) multipliziert.`, '\\(K_n = K_0 \\cdot q^n\\)'], loesung: `${z(K)} \\cdot ${z(q)}^{${n}}`,
    falsch: [{ wert: K * (1 + (p * n) / 100), hinweis: 'Das wäre ohne Zinseszins. Die Zinsen werden mitverzinst.' }] });
};
const anfang = () => {
  const K = wahl([1500, 2000, 3000, 5000]), p = wahl([2, 4, 5]), q = 1 + p / 100, E = +(K * q * q).toFixed(2);
  return teil({ titel: 'Startkapital', frage: `Nach 2 Jahren mit ${p} % Zinseszins sind ${euro(E)} auf dem Konto. Wie viel wurde eingezahlt?`, tex: 'K_0', soll: K, einheit: EUR, tipps: [`Es wurde zweimal mit \\(${z(q)}\\) multipliziert.`, 'Rechne rückwärts: zweimal dividieren.'], loesung: `\\frac{${z(E)}}{${z(q)}^2}` });
};
const jahre = () => {
  const K = wahl([1000, 2000, 5000]), p = wahl([3, 4, 5, 6, 8]), q = 1 + p / 100, ziel = K * wahl([1.2, 1.3, 1.5]);
  let n = 0, v = K;
  while (v <= ziel + 1e-6) { v *= q; n++; }
  const t = teil({ titel: 'Wie viele Jahre?', frage: `${euro(K)} werden mit ${p} % Zinseszins angelegt. Nach wie vielen ganzen Jahren sind erstmals mehr als ${euro(ziel)} auf dem Konto?`, tex: 'n', soll: n, einheit: '\\text{ Jahre}', tipps: [`Multipliziere immer wieder mit \\(${z(q)}\\).`, 'Zähle mit, bis der Betrag überschritten ist.'] });
  t.loesung = `\\(${z(K)} \\cdot ${z(q)}^{${n - 1}} \\approx ${z(v / q)} \\le ${z(ziel)},\\quad ${z(K)} \\cdot ${z(q)}^{${n}} \\approx ${z(v)} > ${z(ziel)} \\;\\Rightarrow\\; n = ${n}\\)`;
  return t;
};

const POOLS = {
  grund: {
    leicht: [wert([40, 60, 80, 200, 300, 500], [10, 20, 25, 50]), ganz([40, 60, 80, 200, 300], [10, 20, 25, 50]), satz([20, 40, 50, 200], [10, 20, 25, 50, 75]), wert([200, 300, 500, 700], [1, 3, 7, 9])],
    mittel: [wert([80, 120, 250, 360, 640, 1200], [12, 15, 35, 45, 65]), ganz([60, 140, 240, 320, 450], [15, 35, 45, 60, 85]), satz([24, 36, 45, 60, 80, 120], [15, 35, 40, 45, 60, 85]), einheiten, promille(false)],
    schwer: [doppelt, umweg, einheiten, promille(true)],
  },
  alltag: {
    leicht: [ersparnis([30, 40, 60, 80, 120, 200], [10, 20, 25, 50]), neuPreis([30, 40, 60, 80, 120, 200], [10, 20, 25, 50]), brutto([100, 200, 300, 500]), aenderung([[40, 50], [50, 60], [80, 100], [200, 150], [60, 45], [120, 90], [25, 30]])],
    mittel: [neuPreis([59.9, 79, 129, 249, 899], [15, 30, 35, 40]), brutto([45, 84, 129, 263, 750]), rabattsatz, aenderung([[64, 72], [85, 102], [140, 119], [72, 90], [96, 84], [45, 63], [70, 63]])],
    schwer: [netto, raufRunter, skonto, aenderung([[48, 61], [135, 162], [220, 187], [360, 414], [132, 99]]), rabattsatz],
  },
  grundwert: {
    leicht: [anteilNeu, faktor, neuWert],
    mittel: [altWert(true), altWert(false), faktor, neuWert],
    schwer: [zweiAlt, zurueck, altWert(true), altWert(false)],
  },
  zinsen: {
    leicht: [jahr([200, 500, 1000, 2000, 3000], [1, 2, 3, 4, 5]), zinssatz, kapital],
    mittel: [zeit(true), zeit(false), zinseszins([2, 3]), jahr([1250, 1800, 3600, 4750], [1.5, 2.5, 3.5]), zinssatz],
    schwer: [zinseszins([5, 8, 10]), anfang, tage, jahre],
  },
};
const TEXTE = {
  grund: 'Löse die Aufgaben zur Prozentrechnung.', alltag: 'Löse die Aufgaben zu Preisen und Änderungen.',
  grundwert: 'Vermehrter und verminderter Grundwert.', zinsen: 'Löse die Aufgaben zur Zinsrechnung.', alle: 'Löse die Aufgaben.',
};

export const arten = [
  { id: 'grund', titel: 'Grundaufgaben' },
  { id: 'alltag', titel: 'Rabatt, Mehrwertsteuer, Änderung' },
  { id: 'grundwert', titel: 'Vermehrter und verminderter Grundwert' },
  { id: 'zinsen', titel: 'Zinsen' },
];
export const neueAufgabe = (stufe, art) => artAufgabe(POOLS, TEXTE, stufe, art);
void zufall;

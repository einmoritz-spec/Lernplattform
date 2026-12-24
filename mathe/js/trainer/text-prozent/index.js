// Textaufgaben: Prozent- und Zinsrechnung im Alltag

import { zahlSchritt, auswahlSchritt as A, wahl, zufall, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { zahlWert, mischen } from '../gemeinsam.js';
import { zahl as z, text as t, euro } from '../terme/helfer.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const EUR = '\\text{ €}', PZ = '\\,\\%';
const glatt = (v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-7;
// Teilaufgabe mit einer Zahl; nicht glatte Werte: auf zwei Nachkommastellen (streng geprüft)
function ein(titel, frage, label, soll, nach, tipps, rechnung, falsch = []) {
  const g = glatt(soll);
  const s = zahlSchritt({ titel, frage: g ? frage : `${frage} (Runde auf zwei Nachkommastellen.)`, felder: [{ label: g ? `${label} =` : `${label} \\approx`, soll, nach }], tipps, loesung: `\\(${label} ${g ? '=' : '\\approx'} ${rechnung} ${g ? '=' : '\\approx'} ${z(soll)}${nach}\\)` });
  s.pruefe = (w) => {
    const v = zahlWert(w.v0);
    if (!Number.isFinite(v)) return { ok: false, hinweis: 'Bitte eine Zahl eingeben.' };
    if (Math.abs(v - soll) <= (g ? 1e-7 : 0.0051)) return { ok: true };
    for (const [x, hinweis] of falsch) if (Math.abs(v - x) <= 0.006) return { ok: false, hinweis };
    return { ok: false, hinweis: tipps[0] };
  };
  return s;
}
const name = () => wahl(['Aylin', 'Ben', 'Clara', 'Deniz', 'Emil', 'Farah', 'Jonas', 'Lina', 'Mateo', 'Nora']);
const nach = (s, l, m, sw) => (s === 'leicht' ? l : s === 'mittel' ? m : sw);

function rabatt(s) {
  const preis = wahl(nach(s, [40, 60, 80, 120, 200], [49, 79, 89, 149, 199], [129, 179, 249, 329]));
  const p = wahl(nach(s, [10, 20, 25, 50], [15, 30, 35, 40], [15, 30, 35, 40]));
  const [ding, wer] = wahl([['Ein Paar Sneaker', 'das Paar'], ['Eine Winterjacke', 'die Jacke'], ['Ein Tablet', 'das Tablet']]);
  const neu = (preis * (100 - p)) / 100;
  const teile = [];
  if (s === 'leicht') teile.push(ein('Ersparnis', 'Wie viel Euro spart man?', 'W', (preis * p) / 100, EUR, [`Berechne ${p} % von ${preis} €.`], `${preis} \\cdot ${z(p / 100)}`));
  teile.push(ein('Neuer Preis', `Was kostet ${wer} jetzt?`, 'P', neu, EUR, [`Wie viel Prozent bezahlt man noch?`, `\\(${preis} \\cdot ${z(1 - p / 100)}\\)`], `${preis} \\cdot ${z(1 - p / 100)}`, [[(preis * p) / 100, 'Das ist die Ersparnis. Gesucht ist der neue Preis.']]));
  if (s !== 'leicht') {
    const p2 = wahl([10, 20]), end = (neu * (100 - p2)) / 100;
    teile.push(ein('Zweiter Nachlass', `Eine Woche später gibt es auf den neuen Preis noch einmal ${p2} %. Was kostet ${wer} dann?`, 'E', +end.toFixed(4), EUR, ['Grundwert ist jetzt der schon reduzierte Preis.'], `${z(neu)} \\cdot ${z(1 - p2 / 100)}`, [[(preis * (100 - p - p2)) / 100, 'Die Prozentsätze darfst du nicht addieren.']]));
    if (s === 'schwer') teile.push(ein('Gesamtrabatt', 'Wie viel Prozent beträgt der gesamte Nachlass gegenüber dem ersten Preis?', 'p', +(100 * (1 - (1 - p / 100) * (1 - p2 / 100))).toFixed(6), PZ, ['Welcher Faktor führt direkt vom ersten zum letzten Preis?', `\\(${z(1 - p / 100)} \\cdot ${z(1 - p2 / 100)}\\)`], `(1 - ${z(1 - p / 100)} \\cdot ${z(1 - p2 / 100)}) \\cdot 100\\,\\%`, [[p + p2, 'Die Prozentsätze addieren sich nicht.']]));
  }
  return { text: `${ding} kostet ${preis} €. Im Schlussverkauf gibt es ${p} % Rabatt.`, teile };
}

function skonto(s) {
  const preis = wahl(nach(s, [500, 1000, 2000], [800, 1200, 1500, 2400], [1850, 2650, 3480])), r = wahl([5, 10, 15, 20]), sk = wahl([2, 3]);
  const nR = (preis * (100 - r)) / 100, zahl = +((nR * (100 - sk)) / 100).toFixed(4);
  const teile = [
    ein('Nach Rabatt', 'Wie hoch ist der Preis nach Abzug des Rabatts?', 'P_1', nR, EUR, [`Es bleiben ${100 - r} %.`], `${preis} \\cdot ${z(1 - r / 100)}`),
    ein('Mit Skonto', 'Wie viel überweist der Betrieb, wenn er sofort zahlt?', 'P_2', zahl, EUR, ['Das Skonto wird vom Preis nach Rabatt berechnet.'], `${z(nR)} \\cdot ${z(1 - sk / 100)}`, [[(preis * (100 - r - sk)) / 100, 'Rabatt und Skonto darfst du nicht addieren.']]),
  ];
  if (s !== 'leicht') teile.push(ein('Gespart', 'Wie viel Prozent vom Listenpreis hat der Betrieb gespart?', 'p', +((1 - zahl / preis) * 100).toFixed(6), PZ, ['Teile die Ersparnis durch den Listenpreis.'], `\\frac{${preis} - ${z(zahl)}}{${preis}} \\cdot 100\\,\\%`, [[r + sk, `Es sind nicht genau ${r + sk} %, weil das Skonto vom kleineren Betrag berechnet wird.`]]));
  return { text: `Eine Schreinerei kauft eine Säge für ${t(preis)} € Listenpreis. Der Händler gibt ${r} % Rabatt. Wer sofort zahlt, darf davon noch ${sk} % Skonto abziehen.`, teile };
}

function reparatur(s) {
  const netto = wahl(nach(s, [100, 200, 300, 400, 500, 600, 800], [150, 240, 380, 520], [285, 465, 735])), b = +(netto * 1.19).toFixed(2);
  if (s === 'schwer') {
    const std = wahl([2, 3, 4]), satz = wahl([48, 55, 62]), mat = netto - std * satz, rest = mat > 0 ? mat : netto;
    const n2 = std * satz + rest, b2 = +(n2 * 1.19).toFixed(2);
    return { text: `${name()} bezahlt für eine Heizungsreparatur ${euro(b2)} inklusive 19 % Mehrwertsteuer. Auf der Rechnung stehen ${std} Arbeitsstunden zu je ${satz} € ohne Steuer und das Material.`, teile: [
      ein('Ohne Steuer', 'Wie hoch ist der Rechnungsbetrag ohne Mehrwertsteuer?', 'N', n2, EUR, ['Der Endbetrag entspricht 119 %.'], `\\frac{${z(b2)}}{1{,}19}`, [[b2 * 0.81, 'Der Grundwert ist der Betrag ohne Steuer. Teile durch 1,19.']]),
      ein('Material', 'Wie viel kostet das Material ohne Steuer?', 'M', rest, EUR, ['Ziehe die Arbeitskosten ab.'], `${z(n2)} - ${std} \\cdot ${satz}`),
      ein('Steueranteil', 'Wie viel Mehrwertsteuer enthält die Rechnung?', 'S', +(b2 - n2).toFixed(2), EUR, ['Endbetrag minus Nettobetrag.'], `${z(b2)} - ${z(n2)}`),
    ] };
  }
  const teile = [
    ein('Steuer', 'Wie hoch ist die Mehrwertsteuer?', 'S', +(netto * 0.19).toFixed(2), EUR, ['19 % vom Betrag ohne Steuer.'], `${netto} \\cdot 0{,}19`),
    ein('Rechnung', 'Wie viel muss man insgesamt bezahlen?', 'B', b, EUR, ['Betrag ohne Steuer plus Steuer.'], `${netto} \\cdot 1{,}19`),
  ];
  if (s === 'mittel') teile.push(ein('Mit Skonto', 'Bei Zahlung innerhalb einer Woche darf man 2 % abziehen. Wie viel zahlt man dann?', 'Z', +(b * 0.98).toFixed(4), EUR, ['Die 2 % werden vom Rechnungsbetrag berechnet.'], `${z(b)} \\cdot 0{,}98`));
  return { text: `Ein Fahrradladen berechnet für eine Reparatur ${netto} € ohne Mehrwertsteuer. Dazu kommen 19 % Mehrwertsteuer.`, teile };
}

function buchladen(s) {
  const n = wahl(nach(s, [8, 10, 14, 20, 30, 40], [12, 18, 24], [16, 26, 34])), b = +(n * 1.07).toFixed(2), g = wahl([40, 60, 90]), gb = +(g * 1.19).toFixed(2);
  if (s === 'leicht') return { text: `Für Bücher gilt der ermäßigte Steuersatz von 7 %. Ein Roman kostet ohne Steuer ${n} €.`, teile: [
    ein('Steuer', 'Wie viel Mehrwertsteuer kommt dazu?', 'S', +(n * 0.07).toFixed(2), EUR, ['7 % vom Preis ohne Steuer.'], `${n} \\cdot 0{,}07`),
    ein('Ladenpreis', 'Wie viel kostet der Roman im Laden?', 'B', b, EUR, ['Preis plus Steuer.'], `${n} \\cdot 1{,}07`),
  ] };
  const teile = [
    ein('Buch ohne Steuer', 'Wie teuer ist das Buch ohne Mehrwertsteuer?', 'N_1', n, EUR, ['Der Ladenpreis sind 107 %.'], `\\frac{${z(b)}}{1{,}07}`, [[b * 0.93, 'Teile durch 1,07. Der Grundwert ist der Preis ohne Steuer.']]),
    ein('Spiel ohne Steuer', 'Wie teuer ist das Spiel ohne Mehrwertsteuer?', 'N_2', g, EUR, ['Hier sind es 119 %.'], `\\frac{${z(gb)}}{1{,}19}`),
  ];
  if (s === 'schwer') teile.push(ein('Mittlerer Steuersatz', 'Wie viel Prozent Steuer sind es insgesamt, bezogen auf den Gesamtpreis ohne Steuer?', 'p', +(100 * ((b + gb) / (n + g) - 1)).toFixed(8), PZ, ['Vergleiche beide Gesamtpreise: mit und ohne Steuer.', `\\(\\frac{${z(b + gb)}}{${n + g}}\\)`], `\\left(\\frac{${z(b + gb)}}{${n + g}} - 1\\right) \\cdot 100\\,\\%`, [[13, 'Nicht einfach den Mittelwert von 7 % und 19 % nehmen. Die Preise sind verschieden groß.']]));
  return { text: `${name()} kauft ein Buch für ${euro(b)} (7 % Mehrwertsteuer enthalten) und ein Brettspiel für ${euro(gb)} (19 % Mehrwertsteuer enthalten).`, teile };
}

function jacke(s) {
  const alt = wahl(nach(s, [40, 60, 80, 120], [60, 80, 120, 150, 250], [160, 240, 320, 480])), p = wahl(nach(s, [10, 20, 25, 50], [15, 20, 25, 30], [15, 35, 45]));
  const neu = +((alt * (100 - p)) / 100).toFixed(2);
  const teile = [];
  if (s === 'leicht') teile.push(ein('Anteil', 'Wie viel Prozent des alten Preises bezahlt man?', 'q', 100 - p, PZ, ['Der alte Preis sind 100 %.'], `100\\,\\% - ${p}\\,\\%`));
  teile.push(ein('Alter Preis', 'Wie teuer war die Jacke vorher?', 'G', alt, EUR, [`Der neue Preis sind \\(${100 - p}\\,\\%\\) des alten.`, `\\(${z(neu)} : ${z(1 - p / 100)}\\)`], `${z(neu)} : ${z(1 - p / 100)}`, [[neu * (1 + p / 100), `Die ${p} % beziehen sich auf den alten Preis, nicht auf den neuen.`]]));
  if (s === 'schwer') teile.push(ein('Zurück', 'Um wie viel Prozent müsste der neue Preis wieder erhöht werden, um den alten zu erreichen?', 'p', +((alt / neu - 1) * 100).toFixed(8), PZ, ['Jetzt ist der neue Preis der Grundwert.'], `\\frac{${z(alt - neu)}}{${z(neu)}} \\cdot 100\\,\\%`, [[p, 'Der Grundwert ist jetzt kleiner. Deshalb braucht man mehr Prozent.']]));
  return { text: `Nach einer Preissenkung um ${p} % kostet eine Jacke nur noch ${euro(neu)}.`, teile };
}

function umfrage(s) {
  let n, f, a;
  const pf = nach(s, [25, 50, 20, 10], [30, 35, 45, 60], [35, 45, 55]), pa = [5, 10, 15, 20];
  do { n = wahl(nach(s, [40, 60, 100, 200], [80, 120, 140, 160], [240, 360, 420])); f = wahl(pf); a = wahl(pa); } while (!Number.isInteger((n * f) / 100) || !Number.isInteger((n * a) / 100) || f + a >= 100);
  const k = (n * f) / 100, l = (n * a) / 100;
  if (s === 'schwer') return { text: `Bei einer Umfrage zum Schulweg antworten ${f} %, dass sie Rad fahren. Das sind ${k} Kinder. ${l} Kinder werden mit dem Auto gebracht, die übrigen kommen mit Bus oder zu Fuß.`, teile: [
    ein('Befragte', 'Wie viele Kinder wurden befragt?', 'G', n, '', ['Die Radfahrer sind der Prozentwert.', `\\(G = \\frac{${k}}{${z(f / 100)}}\\)`], `\\frac{${k}}{${z(f / 100)}}`),
    ein('Auto', 'Wie viel Prozent werden mit dem Auto gebracht?', 'p', a, PZ, ['Anteil am Ganzen.'], `\\frac{${l}}{${n}} \\cdot 100\\,\\%`),
    ein('Rest', 'Wie viele Kinder kommen mit Bus oder zu Fuß?', 'r', n - k - l, '', ['Alle minus Rad minus Auto.'], `${n} - ${k} - ${l}`),
  ] };
  return { text: `An einer Schule wurden ${n} Kinder befragt. ${k} kommen mit dem Fahrrad, ${l} werden mit dem Auto gebracht, die übrigen fahren Bus oder gehen zu Fuß.`, teile: [
    ein('Fahrrad', 'Wie viel Prozent kommen mit dem Fahrrad?', 'p', f, PZ, ['Anteil = Teil durch Ganzes.'], `\\frac{${k}}{${n}} \\cdot 100\\,\\%`, [[f / 100, 'Noch mal 100, um Prozent zu erhalten.']]),
    ...(s === 'mittel' ? [ein('Auto', 'Wie viel Prozent werden gebracht?', 'p', a, PZ, ['Anteil = Teil durch Ganzes.'], `\\frac{${l}}{${n}} \\cdot 100\\,\\%`)] : []),
    ein('Rest', 'Wie viel Prozent fahren Bus oder gehen zu Fuß?', 'p', 100 - f - a, PZ, ['Alle Anteile ergeben zusammen 100 %.'], `100\\,\\% - ${f}\\,\\% - ${a}\\,\\%`),
  ] };
}

function hochRunter(s) {
  const preis = wahl(nach(s, [100, 200, 400], [250, 500, 800], [360, 640, 840])), p = wahl(nach(s, [10, 20, 50], [10, 20, 25], [15, 30, 35]));
  const [ding, pron] = wahl([['ein Fahrrad', 'es'], ['ein Sofa', 'es'], ['eine Kamera', 'sie']]);
  const hoch = +(preis * (1 + p / 100)).toFixed(2), end = +(hoch * (1 - p / 100)).toFixed(4);
  const q = +((1 + p / 100) * (1 - p / 100)).toFixed(4);
  const grund = A({ titel: 'Begründung', frage: `Warum ist ${ding.replace(/^ein(e?) /, (m, e) => (e ? 'die ' : 'das '))} am Ende nicht wieder so teuer wie am Anfang?`, optionen: mischen([
    { id: 'g', text: 'Die Senkung wird vom höheren Preis berechnet. Deshalb werden mehr Euro abgezogen, als vorher dazukamen.' },
    { id: 'r', text: 'Beim Runden geht Geld verloren.' },
    { id: 'm', text: 'Die erste Änderung zählt stärker als die zweite.' },
  ]), soll: 'g', tipps: ['Von welchem Grundwert werden die zweiten Prozent berechnet?'], loesung: `${p} % von ${t(hoch)} € sind mehr als ${p} % von ${preis} €.` });
  const teile = [];
  if (s === 'leicht') teile.push(ein('Nach der Erhöhung', 'Wie hoch ist der Preis nach der Erhöhung?', 'P_1', hoch, EUR, [`Faktor \\(${z(1 + p / 100)}\\)`], `${preis} \\cdot ${z(1 + p / 100)}`));
  teile.push(ein('Endpreis', 'Wie hoch ist der Preis am Ende?', 'P', end, EUR, ['Zwei Änderungen, zwei Faktoren.', `\\(${preis} \\cdot ${z(1 + p / 100)} \\cdot ${z(1 - p / 100)}\\)`], `${preis} \\cdot ${z(1 + p / 100)} \\cdot ${z(1 - p / 100)}`, [[preis, 'Die Senkung bezieht sich auf den erhöhten Preis.']]));
  if (s === 'schwer') teile.push(ein('Gesamtänderung', 'Um wie viel Prozent ist der Preis insgesamt gesunken?', 'p', +((1 - q) * 100).toFixed(6), PZ, ['Multipliziere die beiden Faktoren und vergleiche mit 1.'], `(1 - ${z(q, 4)}) \\cdot 100\\,\\%`, [[0, 'Er ist wirklich gesunken. Berechne den Gesamtfaktor.']]));
  teile.push(grund);
  return { text: `${name()} beobachtet den Preis für ${ding}: Erst kostet ${pron} ${preis} €. Dann wird der Preis um ${p} % erhöht und einen Monat später um ${p} % gesenkt.`, teile };
}

function tagesgeld(s) {
  const K = wahl(nach(s, [500, 1000, 2000, 3000], [800, 1500, 3600, 4200], [2400, 4800, 7200])), p = wahl(nach(s, [2, 3, 4], [1.5, 2.5, 3.5], [2, 2.5, 4])), tage = wahl([90, 120, 180, 270]);
  const J = (K * p) / 100, T = (J * tage) / 360, wer = name();
  const text = `${wer} legt ${t(K)} € auf ein Tagesgeldkonto mit ${t(p)} % Zinsen im Jahr.`;
  const jz = ein('Jahreszinsen', 'Wie viele Zinsen gibt es nach einem Jahr?', 'Z', J, EUR, ['\\(Z = K \\cdot \\frac{p}{100}\\)'], `${K} \\cdot ${z(p / 100, 3)}`);
  if (s === 'leicht') return { text, teile: [jz, ein('Kontostand', 'Wie viel Geld ist dann auf dem Konto?', 'K_1', K + J, EUR, ['Startgeld plus Zinsen.'], `${K} + ${z(J)}`)] };
  if (s === 'mittel') return { text, teile: [jz, ein('Tageszinsen', `Das Geld wird schon nach ${tage} Tagen abgehoben. Wie viele Zinsen gibt es? (Bankjahr: 360 Tage)`, 'Z_t', +T.toFixed(6), EUR, ['Anteil vom Jahr.', `\\(\\frac{${tage}}{360}\\) der Jahreszinsen`], `${z(J)} \\cdot \\frac{${tage}}{360}`)] };
  return { text: `${wer} hat nach ${tage} Tagen auf einem Konto mit ${t(p)} % Jahreszins genau ${euro(+T.toFixed(2))} Zinsen bekommen. (Bankjahr: 360 Tage)`, teile: [
    ein('Jahreszinsen', 'Wie viele Zinsen hätte ein ganzes Jahr gebracht?', 'Z', J, EUR, [`${tage} Tage sind welcher Teil eines Jahres?`], `${z(+T.toFixed(2))} \\cdot \\frac{360}{${tage}}`),
    ein('Kapital', 'Wie viel Geld lag auf dem Konto?', 'K', K, EUR, [`Die Jahreszinsen sind ${t(p)} % vom Kapital.`], `\\frac{${z(J)}}{${z(p / 100, 3)}}`),
  ] };
}

function ratenkauf(s) {
  const preis = wahl([600, 900, 1200, 1500]), anz = wahl([10, 20]), m = wahl(nach(s, [10, 12], [12, 18], [18, 24]));
  const rate = Math.ceil((preis * (1 + wahl([0.06, 0.08, 0.1]) - anz / 100)) / m), A0 = (preis * anz) / 100, ges = A0 + rate * m;
  const teile = [];
  if (s === 'leicht') teile.push(ein('Anzahlung', 'Wie hoch ist die Anzahlung?', 'A', A0, EUR, [`${anz} % vom Barpreis.`], `${preis} \\cdot ${z(anz / 100)}`));
  teile.push(ein('Gesamtpreis', 'Wie viel zahlt man beim Ratenkauf insgesamt?', 'P', ges, EUR, ['Anzahlung plus alle Raten.'], `${z(A0)} + ${m} \\cdot ${rate}`));
  if (s !== 'leicht') teile.push(ein('Aufschlag', 'Um wie viel Prozent ist der Ratenkauf teurer als Barzahlung?', 'p', +(((ges - preis) / preis) * 100).toFixed(8), PZ, ['Mehrkosten durch den Barpreis teilen.'], `\\frac{${z(ges - preis)}}{${preis}} \\cdot 100\\,\\%`));
  if (s === 'schwer') {
    const bar = +(preis * 0.97).toFixed(2);
    teile.push(ein('Gegen Barzahlung', `Wer bar zahlt, bekommt 3 % Skonto. Wie viel Euro spart man gegenüber dem Ratenkauf?`, 'E', +(ges - bar).toFixed(2), EUR, ['Berechne zuerst den Barpreis mit Skonto.'], `${z(ges)} - ${z(bar)}`));
  }
  return { text: `Ein Laptop kostet bar ${preis} €. Beim Ratenkauf zahlt man ${anz} % an und dann ${m} Monatsraten zu je ${rate} €.`, teile };
}

function zinseszins(s) {
  const K = wahl([1000, 2000, 5000, 8000]), p = wahl([2, 3, 4, 5]), n = wahl(nach(s, [2], [3, 4, 5], [6, 8, 10])), q = 1 + p / 100, Kn = +(K * q ** n).toFixed(2);
  const wer = wahl(['Oma Ingrid', 'Onkel Sami', 'Tante Ewa']);
  const teile = [];
  if (s === 'leicht') teile.push(ein('Nach 1 Jahr', 'Wie viel Geld ist nach einem Jahr auf dem Konto?', 'K_1', K * q, EUR, [`Faktor \\(${z(q)}\\)`], `${K} \\cdot ${z(q)}`));
  teile.push(ein(`Nach ${n} Jahren`, `Wie viel Geld ist nach ${n} Jahren auf dem Konto?`, `K_{${n}}`, K * q ** n, EUR, [`Jedes Jahr wird mit \\(${z(q)}\\) multipliziert.`, '\\(K_n = K_0 \\cdot q^n\\)'], `${K} \\cdot ${z(q)}^{${n}}`, [[K * (1 + (p * n) / 100), 'Das wären Zinsen ohne Zinseszins.']]));
  teile.push(ein('Zinsen', 'Wie viele Zinsen sind es insgesamt?', 'Z', +(Kn - K).toFixed(2), EUR, ['Endkapital minus Startkapital.'], `${z(Kn)} - ${K}`));
  if (s === 'schwer') teile.push(ein('Zinseszins-Effekt', 'Wie viel Euro mehr sind das als bei Verzinsung ohne Zinseszins?', 'D', +(Kn - K - (K * p * n) / 100).toFixed(2), EUR, ['Ohne Zinseszins gibt es jedes Jahr gleich viele Zinsen.', `\\(${n} \\cdot ${z((K * p) / 100)}\\) €`], `${z(Kn - K)} - ${n} \\cdot ${z((K * p) / 100)}`));
  return { text: `${wer} legt ${t(K)} € für ${n === 2 ? 'zwei' : n} Jahre an. Der Zinssatz ist ${p} % im Jahr, die Zinsen werden mitverzinst.`, teile };
}

// Menschen gibt es nur ganz: Ist der Wert keine ganze Zahl, wird nach der gerundeten Anzahl gefragt
function anzahl(exakt, n, rechnung, q, linear) {
  const ganz = Math.abs(exakt - Math.round(exakt)) < 1e-7, soll = Math.round(exakt);
  const st = ein(`Nach ${n} Jahren`, `Wie viele sind es nach ${n} Jahren, wenn es so weitergeht?${ganz ? '' : ' Runde auf eine ganze Zahl.'}`, `N_{${n}}`, soll, '', [`${n}-mal mit \\(${q}\\) multiplizieren.`], rechnung, [[linear, 'Die Prozente beziehen sich jedes Jahr auf den neuen Wert.']]);
  if (!ganz) {
    st.loesung = `\\(N_{${n}} = ${rechnung} \\approx ${soll}\\)`;
    st.zusammenfassung = () => st.loesung;
    const pruefe = st.pruefe;
    st.pruefe = (w) => (Math.abs(zahlWert(w.v0) - exakt) <= 0.0051 ? { ok: true } : pruefe(w));
  }
  return st;
}

function wachstum(s) {
  const n0 = wahl([200, 400, 500, 800]), p = wahl(nach(s, [10, 20], [5, 10, 15], [8, 12, 25])), ab = wahl([false, true]), q = ab ? 1 - p / 100 : 1 + p / 100;
  const n = nach(s, 2, 3, 5), was = ab ? 'sinkt' : 'steigt';
  const teile = [ein('Nach 1 Jahr', 'Wie viele sind es nach einem Jahr?', 'N_1', +(n0 * q).toFixed(4), '', [`Faktor \\(${z(q)}\\)`], `${n0} \\cdot ${z(q)}`),
    anzahl(n0 * q ** n, n, `${n0} \\cdot ${z(q)}^{${n}}`, z(q), n0 * (1 + ((ab ? -p : p) * n) / 100))];
  if (s === 'schwer') {
    const st = ein('Insgesamt', `Um wie viel Prozent hat sich die Zahl nach ${n} Jahren insgesamt verändert? (Betrag)`, 'p', +(Math.abs(q ** n - 1) * 100).toFixed(8), PZ, ['Gesamtfaktor mit 1 vergleichen.'], `|${z(q)}^{${n}} - 1| \\cdot 100\\,\\%`);
    // wer mit der gerundeten Mitgliederzahl weiterrechnet, liegt auch richtig
    const gerundet = Math.abs(Math.round(n0 * q ** n) / n0 - 1) * 100, pruefe = st.pruefe;
    st.pruefe = (w) => (Math.abs(zahlWert(w.v0) - gerundet) <= 0.0051 ? { ok: true } : pruefe(w));
    teile.push(st);
  }
  return { text: `Ein Verein hat ${n0} Mitglieder. Die Zahl ${was} jedes Jahr um ${p} %.`, teile };
}

function wahl_(s) {
  const a = zufall(18, 32), d = wahl([3, 4, 5, 6, 8]), b = a + d, wer = name(), n = wahl([200, 300, 500, 600]);
  const pp = ein('Prozentpunkte', 'Um wie viele Prozentpunkte ist der Anteil gestiegen?', '\\Delta', d, '', ['Differenz der beiden Prozentsätze.'], `${b} - ${a}`);
  const pz = ein('Prozent', 'Um wie viel Prozent ist der Anteil gestiegen?', 'p', +((d / a) * 100).toFixed(8), PZ, ['Bezugsgröße ist der alte Anteil.', `\\(\\frac{${d}}{${a}}\\)`], `\\frac{${d}}{${a}} \\cdot 100\\,\\%`, [[d, 'Das sind die Prozentpunkte. Gesucht ist die Änderung in Prozent.']]);
  if (s === 'leicht') return { text: `Bei der Wahl zur Schülervertretung bekam ${wer} letztes Jahr ${a} % der Stimmen, dieses Jahr ${b} %.`, teile: [pp, pz] };
  const st = ein('Stimmen', `Es wurden jedes Mal ${n} gültige Stimmen abgegeben. Wie viele Stimmen mehr sind es jetzt?`, 's', +((n * d) / 100).toFixed(2), '', ['Berechne den Anteil der Differenz von allen Stimmen.'], `${n} \\cdot ${z(d / 100)}`);
  if (s === 'mittel') return { text: `Bei der Wahl zur Schülervertretung bekam ${wer} letztes Jahr ${a} % der Stimmen, dieses Jahr ${b} %.`, teile: [pp, st, pz] };
  const p = wahl([10, 20, 25, 50]), alt = wahl([20, 24, 32, 40]), neu = +(alt * (1 + p / 100)).toFixed(2);
  return { text: `Eine Partei hatte bei der letzten Wahl ${alt} % der Stimmen. Ihr Stimmenanteil ist um ${p} % gestiegen.`, teile: [
    ein('Neuer Anteil', 'Wie hoch ist der Anteil jetzt?', 'a', neu, PZ, [`${p} % vom alten Anteil, nicht ${p} Prozentpunkte.`], `${alt} \\cdot ${z(1 + p / 100)}`, [[alt + p, 'Das wären Prozentpunkte. Hier steigt der Anteil um Prozent.']]),
    ein('Prozentpunkte', 'Um wie viele Prozentpunkte ist er gestiegen?', '\\Delta', +(neu - alt).toFixed(2), '', ['Neu minus alt.'], `${z(neu)} - ${alt}`),
  ] };
}

function zinssaetze(s) {
  const a = wahl([1.5, 2, 2.5]), b = +(a + wahl([0.5, 1, 1.5])).toFixed(1), K = wahl([2000, 4000, 6000]);
  const teile = [ein('Prozentpunkte', 'Um wie viele Prozentpunkte ist der Zinssatz gestiegen?', '\\Delta', +(b - a).toFixed(1), '', ['Differenz der Zinssätze.'], `${z(b)} - ${z(a)}`),
    ein('Mehr Zinsen', `Wie viele Euro Zinsen mehr gibt es dadurch für ${t(K)} € in einem Jahr?`, 'M', +((K * (b - a)) / 100).toFixed(2), EUR, ['Berechne den Unterschied vom Kapital.'], `${K} \\cdot ${z((b - a) / 100, 3)}`)];
  if (s !== 'leicht') teile.push(ein('In Prozent', 'Um wie viel Prozent sind die Zinsen gestiegen?', 'p', +(((b - a) / a) * 100).toFixed(8), PZ, ['Bezugsgröße ist der alte Zinssatz.'], `\\frac{${z(b - a)}}{${z(a)}} \\cdot 100\\,\\%`, [[+(b - a).toFixed(1), 'Das sind die Prozentpunkte.']]));
  return { text: `Eine Bank erhöht den Zinssatz fürs Sparkonto von ${t(a)} % auf ${t(b)} %.`, teile };
}

function meer(s) {
  const pm = wahl([30, 35, 38]), m = wahl(nach(s, [2, 5, 10], [4, 12, 25], [15, 40, 60]));
  const teile = [ein('Salzmenge', `Wie viel Gramm Salz sind in ${m} kg Meerwasser gelöst?`, 'W', m * pm, '\\text{ g}', ['1 ‰ ist ein Tausendstel.', `\\(${m}\\text{ kg} = ${z(m * 1000)}\\text{ g}\\)`], `${z(m * 1000)} \\cdot \\frac{${pm}}{1000}`, [[m * pm * 10, 'Promille sind Tausendstel, nicht Hundertstel.']])];
  if (s === 'leicht') teile.push(ein('In Prozent', 'Wie viel Prozent Salz sind das?', 'p', pm / 10, PZ, ['10 ‰ sind 1 %.'], `${pm} : 10`));
  else teile.push(ein('Meerwasser', 'Wie viel Kilogramm Meerwasser braucht man, um 1 kg Salz zu gewinnen?', 'G', 1000 / pm, '\\text{ kg}', ['Jetzt ist das Salz der Prozentwert.'], `\\frac{1000}{${pm}}`));
  if (s === 'schwer') {
    const neu = wahl([20, 25]);
    teile.push(ein('Verdünnen', `Wie viel Kilogramm Süßwasser muss man zu ${m} kg Meerwasser geben, damit nur noch ${neu} ‰ Salz enthalten sind?`, 'S', (m * pm) / neu - m, '\\text{ kg}', ['Die Salzmenge bleibt gleich.', 'Berechne zuerst, wie schwer die neue Mischung sein muss.'], `\\frac{${m * pm}}{${neu}} - ${m}`));
  }
  return { text: `Meerwasser aus dem Atlantik enthält etwa ${pm} ‰ Salz.`, teile };
}

function gold(s) {
  const g = wahl([4, 6, 8, 12]), k = wahl([333, 585, 750]);
  const teile = [ein('Goldanteil', `Wie viel Gramm Gold enthält der Ring?`, 'W', +((g * k) / 1000).toFixed(4), '\\text{ g}', ['Promille: durch 1000 teilen.'], `${g} \\cdot \\frac{${k}}{1000}`, [[(g * k) / 100, 'Promille sind Tausendstel.']]),
    ein('In Prozent', 'Wie viel Prozent Gold sind das?', 'p', k / 10, PZ, ['10 ‰ sind 1 %.'], `${k} : 10`)];
  if (s !== 'leicht') {
    const preis = wahl([60, 70, 80]);
    teile.push(ein('Goldwert', `Ein Gramm reines Gold kostet ${preis} €. Wie viel ist das Gold im Ring wert?`, 'E', +((g * k * preis) / 1000).toFixed(4), EUR, ['Nur das enthaltene Gold zählt.'], `${z((g * k) / 1000, 3)} \\cdot ${preis}`));
  }
  if (s === 'schwer') teile.push(ein('Ganzer Ring', `Wie schwer müsste ein Ring mit dem Stempel ${k} sein, damit er ${k / 100 > 5 ? 9 : 5} g Gold enthält?`, 'm', (k / 100 > 5 ? 9000 : 5000) / k, '\\text{ g}', ['Das Gold ist jetzt der Prozentwert, gesucht ist der Grundwert.'], `\\frac{${k / 100 > 5 ? 9 : 5}}{${z(k / 1000, 3)}}`));
  return { text: `Ein Ring wiegt ${g} g und trägt den Stempel „${k}“. Das bedeutet: ${k} ‰ der Masse sind Gold.`, teile };
}

const KARTE = artenAusKarte([
  { id: 'rabatt', titel: 'Rabatt und Skonto', g: [rabatt, skonto] },
  { id: 'mwst', titel: 'Mehrwertsteuer', g: [reparatur, buchladen] },
  { id: 'grundwert', titel: 'Grundwert gesucht', g: [jacke, umfrage] },
  { id: 'veraendern', titel: 'Erhöhen und senken', g: [hochRunter, wachstum] },
  { id: 'zinsen', titel: 'Zinsen', g: [tagesgeld, ratenkauf] },
  { id: 'zinseszins', titel: 'Zinseszins', g: zinseszins },
  { id: 'punkte', titel: 'Prozentpunkte', g: [wahl_, zinssaetze] },
  { id: 'promille', titel: 'Promille', g: [meer, gold] },
], {});
const ALLE = [rabatt, skonto, reparatur, buchladen, jacke, umfrage, hochRunter, wachstum, tagesgeld, ratenkauf, wahl_, zinssaetze, meer, gold];
export const arten = KARTE.arten;
export function neueAufgabe(stufe, art) {
  if (art) return KARTE.neueAufgabe(stufe, art);
  const liste = stufe === 'leicht' ? [rabatt, reparatur, buchladen, umfrage, tagesgeld, jacke] : stufe === 'mittel' ? ALLE : [...ALLE, zinseszins];
  return ausVorlagen({ [stufe]: [() => wahl(liste)(stufe)] }, stufe);
}

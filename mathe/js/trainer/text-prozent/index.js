// Textaufgaben: Prozent- und Zinsrechnung im Alltag

import { zahlSchritt as Z, auswahlSchritt as A, wahl, zufall, zt, zk, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ein = (titel, frage, label, soll, tipps, loesung, nach = '\\text{ €}', falsch = []) => Z({ titel, frage, felder: [{ label, soll, nach }], tipps, loesung, falsch });

function rabatt() {
  const preis = wahl([49, 79, 89, 120, 149, 199, 240]), p = wahl([10, 15, 20, 25, 30, 40]);
  const ersp = (preis * p) / 100, neu = preis - ersp;
  return { text: `Ein Paar Sneaker kostet ${preis} €. Im Sommerschlussverkauf gibt es ${p} % Rabatt.`,
    teile: [
      ein('Ersparnis', 'Wie viel Euro spart man?', 'W =', ersp, ['\\(W = G \\cdot \\frac{p}{100}\\)'], `\\(W = ${preis} \\cdot ${zt(p / 100)} = ${zt(ersp)}\\text{ €}\\)`),
      ein('Neuer Preis', 'Was kosten die Sneaker jetzt?', 'P =', neu, [`Vom Preis den Rabatt abziehen – oder direkt mit \\(${zt(1 - p / 100)}\\) multiplizieren.`], `\\(P = ${preis} \\cdot ${zt(1 - p / 100)} = ${zt(neu)}\\text{ €}\\)`, '\\text{ €}', [{ werte: [ersp], hinweis: 'Das ist die Ersparnis – gesucht ist der neue Preis.' }]),
    ] };
}

function mehrwertsteuer() {
  const netto = wahl([150, 240, 380, 520, 1250]), brutto = netto * 1.19;
  return { text: `Ein Handwerker berechnet für eine Reparatur ${netto} € ohne Mehrwertsteuer. Dazu kommen 19 % Mehrwertsteuer.`,
    teile: [
      ein('Steuer', 'Wie hoch ist die Mehrwertsteuer?', 'W =', netto * 0.19, ['19 % vom Nettobetrag.'], `\\(W = ${netto} \\cdot 0{,}19 = ${zt(netto * 0.19)}\\text{ €}\\)`),
      ein('Rechnungsbetrag', 'Wie viel muss man insgesamt bezahlen?', 'B =', brutto, ['Wachstumsfaktor \\(1{,}19\\)'], `\\(B = ${netto} \\cdot 1{,}19 = ${zt(brutto)}\\text{ €}\\)`),
    ] };
}

function umfrage() {
  const n = wahl([25, 40, 50, 80, 120, 200]), p = wahl([20, 25, 30, 35, 40, 45, 60, 75]);
  const k = (n * p) / 100;
  if (!Number.isInteger(k)) return umfrage();
  const r = wahl([10, 15, 20]);
  const rk = (n * r) / 100;
  if (!Number.isInteger(rk)) return umfrage();
  return { text: `An einer Schule wurden ${n} Schülerinnen und Schüler befragt, wie sie zur Schule kommen. ${k} kommen mit dem Fahrrad, ${rk} werden mit dem Auto gebracht, die übrigen fahren Bus oder gehen zu Fuß.`,
    teile: [
      ein('Anteil Fahrrad', 'Wie viel Prozent kommen mit dem Fahrrad?', 'p =', p, ['\\(p\\,\\% = \\frac{W}{G}\\)'], `\\(\\frac{${k}}{${n}} = ${zt(p / 100)} = ${p}\\,\\%\\)`, '\\,\\%', [{ werte: [p / 100], hinweis: 'Den Anteil noch mal 100 nehmen, um Prozent zu erhalten.' }]),
      ein('Anteil Rest', 'Wie viel Prozent fahren Bus oder gehen zu Fuß?', 'p =', 100 - p - r, ['Zusammen sind es 100 %.'], `\\(100\\,\\% - ${p}\\,\\% - ${r}\\,\\% = ${100 - p - r}\\,\\%\\)`, '\\,\\%'),
    ] };
}

function grundwert() {
  const alt = wahl([60, 80, 120, 150, 250, 400]), p = wahl([15, 20, 25, 30]);
  const neu = alt * (1 - p / 100);
  return { text: `Nach einer Preissenkung um ${p} % kostet eine Jacke nur noch ${zk(neu)} €.`,
    teile: [
      ein('Alter Preis', 'Wie teuer war die Jacke vorher?', 'G =', alt, [`Der neue Preis entspricht \\(${100 - p}\\,\\%\\) des alten: \\(G = \\frac{${zt(neu)}}{${zt(1 - p / 100)}}\\)`], `\\(G = ${zt(neu)} : ${zt(1 - p / 100)} = ${zt(alt)}\\text{ €}\\)`, '\\text{ €}',
        [{ werte: [neu * (1 + p / 100)], hinweis: `Nicht einfach ${p} % aufschlagen – die ${p} % beziehen sich auf den alten Preis.` }]),
    ] };
}

function hochRunter() {
  const preis = wahl([100, 200, 500, 800]), p = wahl([10, 20, 25, 50]);
  const end = preis * (1 + p / 100) * (1 - p / 100);
  return { text: `Ein Fahrrad kostet ${preis} €. Der Preis wird erst um ${p} % erhöht und einen Monat später wieder um ${p} % gesenkt.`,
    teile: [
      ein('Endpreis', 'Was kostet das Fahrrad am Ende?', 'P =', end, [`Erhöhen: \\(\\cdot ${zt(1 + p / 100)}\\), senken: \\(\\cdot ${zt(1 - p / 100)}\\)`], `\\(P = ${preis} \\cdot ${zt(1 + p / 100)} \\cdot ${zt(1 - p / 100)} = ${zt(end)}\\text{ €}\\)`, '\\text{ €}', [{ werte: [preis], hinweis: 'Die Senkung bezieht sich auf den erhöhten Preis – der Grundwert ist größer.' }]),
      A({ titel: 'Begründung', frage: 'Warum ist das Fahrrad nicht wieder so teuer wie am Anfang?', optionen: [
        { id: 'g', text: 'Die Senkung wird vom höheren Preis berechnet, deshalb sind die abgezogenen Euro mehr.' },
        { id: 'r', text: 'Beim Runden geht etwas verloren.' },
        { id: 'm', text: 'Prozente darf man nicht nacheinander rechnen.' },
      ], soll: 'g', tipps: ['Von welchem Grundwert werden die zweiten Prozent berechnet?'], loesung: `Der Grundwert ändert sich: ${p} % von ${zt(preis * (1 + p / 100))} € sind mehr als ${p} % von ${preis} €. Insgesamt: Faktor \\(${zt((1 + p / 100) * (1 - p / 100), 4)}\\).` }),
    ] };
}

function zinsen() {
  const K = wahl([800, 1500, 2000, 3500, 5000]), p = wahl([1.5, 2, 2.5, 3, 3.5]), tage = wahl([90, 120, 180, 270]);
  const Z1 = (K * p) / 100;
  return { text: `Mia legt ${K} € auf ein Tagesgeldkonto. Die Bank zahlt ${zk(p)} % Zinsen pro Jahr.`,
    teile: [
      ein('Jahreszinsen', 'Wie viele Zinsen bekommt sie nach einem Jahr?', 'Z =', Z1, ['\\(Z = K \\cdot \\frac{p}{100}\\)'], `\\(Z = ${K} \\cdot ${zt(p / 100, 3)} = ${zt(Z1)}\\text{ €}\\)`),
      ein('Tageszinsen', `Sie hebt das Geld schon nach ${tage} Tagen wieder ab. Wie viele Zinsen bekommt sie? (Bankjahr: 360 Tage)`, 'Z =', (Z1 * tage) / 360, ['\\(Z = K \\cdot \\frac{p}{100} \\cdot \\frac{t}{360}\\)'], `\\(Z = ${zt(Z1)} \\cdot \\frac{${tage}}{360} = ${zt((Z1 * tage) / 360)}\\text{ €}\\)`),
    ] };
}

function zinseszins() {
  const K = wahl([1000, 2000, 5000, 10000]), p = wahl([2, 2.5, 3, 4, 5]), n = wahl([5, 8, 10]);
  const q = 1 + p / 100, Kn = K * q ** n, verd = Math.log(2) / Math.log(q);
  return { text: `Opa Paul legt ${K} € für ${n} Jahre fest an. Die Zinsen werden jedes Jahr mitverzinst, der Zinssatz beträgt ${zk(p)} % pro Jahr.`,
    teile: [
      ein('Endkapital', `Wie viel Geld ist nach ${n} Jahren auf dem Konto?`, 'K_n \\approx', Kn, ['\\(K_n = K_0 \\cdot q^n\\) mit \\(q = 1 + \\frac{p}{100}\\)'], `\\(K_{${n}} = ${K} \\cdot ${zt(q, 3)}^{${n}} \\approx ${zt(Kn)}\\text{ €}\\)`, '\\text{ €}',
        [{ werte: [K * (1 + (p / 100) * n)], hinweis: 'Das wären einfache Zinsen. Bei Zinseszins mit dem Faktor \\(q\\) potenzieren.' }]),
      ein('Zinsen insgesamt', 'Wie viele Zinsen sind das insgesamt?', 'Z \\approx', Kn - K, ['Endkapital minus Startkapital.'], `\\(Z \\approx ${zt(Kn)} - ${K} = ${zt(Kn - K)}\\text{ €}\\)`),
      ein('Verdopplung', 'Nach wie vielen Jahren hätte sich das Geld verdoppelt? (zwei Nachkommastellen)', 'n \\approx', verd, [`\\(${zt(q, 3)}^n = 2 \\Rightarrow n = \\frac{\\ln 2}{\\ln ${zt(q, 3)}}\\)`], `\\(n = \\frac{\\ln 2}{\\ln ${zt(q, 3)}} \\approx ${zt(verd)}\\text{ Jahre}\\)`, '\\text{ Jahre}'),
    ] };
}

function skonto() {
  const preis = wahl([800, 1200, 1500, 2400, 3600]), r = wahl([5, 10, 15]), sk = wahl([2, 3]);
  const nachR = preis * (1 - r / 100), zahl = nachR * (1 - sk / 100), gesamt = 1 - zahl / preis;
  return { text: `Ein Betrieb kauft eine Maschine für ${preis} €. Der Händler gewährt ${r} % Rabatt. Wer innerhalb von 10 Tagen zahlt, darf vom verbleibenden Betrag noch ${sk} % Skonto abziehen.`,
    teile: [
      ein('Nach Rabatt', 'Wie viel kostet die Maschine nach Abzug des Rabatts?', 'P_1 =', nachR, [`\\(${preis} \\cdot ${zt(1 - r / 100)}\\)`], `\\(P_1 = ${preis} \\cdot ${zt(1 - r / 100)} = ${zt(nachR)}\\text{ €}\\)`),
      ein('Zahlbetrag', 'Welcher Betrag wird bei Zahlung mit Skonto überwiesen?', 'P_2 =', zahl, ['Das Skonto wird vom Preis nach Rabatt berechnet, nicht vom Listenpreis.', `\\(${zt(nachR)} \\cdot ${zt(1 - sk / 100)}\\)`], `\\(P_2 = ${zt(nachR)} \\cdot ${zt(1 - sk / 100)} = ${zt(zahl)}\\text{ €}\\)`, '\\text{ €}',
        [{ werte: [preis * (1 - (r + sk) / 100)], hinweis: 'Rabatt und Skonto dürfen nicht einfach addiert werden – das Skonto bezieht sich auf den bereits reduzierten Preis.' }]),
      ein('Gesamtersparnis', 'Wie viel Prozent hat der Betrieb insgesamt gespart? (zwei Nachkommastellen)', 'p \\approx', gesamt * 100, ['Ersparnis durch den ursprünglichen Preis teilen.'], `\\(\\frac{${preis} - ${zt(zahl)}}{${preis}} \\approx ${zt(gesamt * 100)}\\,\\%\\)`, '\\,\\%',
        [{ werte: [r + sk], hinweis: `Fast: Die Prozente addieren sich nicht genau zu ${r + sk} %, weil das Skonto vom kleineren Betrag berechnet wird.` }]),
    ] };
}

function promille() {
  const art = wahl(['salz', 'gold']);
  if (art === 'salz') {
    const m = wahl([2, 5, 10, 20]), pm = wahl([30, 35, 38]);
    return { text: `Meerwasser enthält etwa ${pm} ‰ Salz (Promille: Tausendstel).`,
      teile: [
        ein('Salzmenge', `Wie viel Salz sind in ${m} kg Meerwasser gelöst?`, 'W =', (m * 1000 * pm) / 1000, ['\\(1\\,‰ = \\frac{1}{1000}\\)', `\\(${m}\\,\\text{kg} = ${m * 1000}\\,\\text{g}\\); davon \\(${pm}\\) Tausendstel.`], `\\(W = ${m * 1000} \\cdot \\frac{${pm}}{1000} = ${zt((m * pm))}\\,\\text{g}\\)`, '\\text{ g}',
          [{ werte: [(m * 1000 * pm) / 100], hinweis: 'Promille sind Tausendstel, nicht Hundertstel.' }]),
        ein('Wassermenge', 'Wie viel Meerwasser muss man verdunsten lassen, um 1 kg Salz zu gewinnen? (zwei Nachkommastellen)', 'G \\approx', 1000 / pm, ['\\(G = \\frac{W}{p} \\cdot 1000\\)', `\\(G = \\frac{1\\,\\text{kg} \\cdot 1000}{${pm}}\\)`], `\\(G = \\frac{1000}{${pm}} \\approx ${zt(1000 / pm)}\\,\\text{kg}\\)`, '\\text{ kg}'),
      ] };
  }
  const g = wahl([2, 5, 10]), k = wahl([585, 750, 333]);
  return { text: `Bei Goldschmuck gibt der Stempel den Goldanteil in Promille an. Ein Ring mit dem Stempel „${k}“ enthält ${k} ‰ Gold.`,
    teile: [
      ein('Goldanteil', `Wie viel Gramm Gold enthält ein ${g}-g-Ring? (zwei Nachkommastellen)`, 'W \\approx', (g * k) / 1000, ['Promille: durch 1000 teilen.'], `\\(W = ${g} \\cdot \\frac{${k}}{1000} = ${zt((g * k) / 1000)}\\,\\text{g}\\)`, '\\text{ g}',
        [{ werte: [(g * k) / 100], hinweis: 'Promille sind Tausendstel, nicht Hundertstel.' }]),
      ein('In Prozent', 'Wie viel Prozent Gold sind das?', 'p =', k / 10, ['\\(10\\,‰ = 1\\,\\%\\)'], `\\(${k}\\,‰ = ${zt(k / 10)}\\,\\%\\)`, '\\,\\%'),
    ] };
}

function prozentpunkte() {
  const a = zufall(18, 32), d = wahl([2, 3, 4, 5, 6]), b = a + d;
  return { text: `Bei der Schülersprecherwahl bekam Jonas letztes Jahr ${a} % der Stimmen, dieses Jahr ${b} %.`,
    teile: [
      ein('Prozentpunkte', 'Um wie viele Prozentpunkte hat er zugelegt?', '\\Delta =', d, ['Einfach die Differenz der Prozentsätze.'], `\\(${b}\\,\\% - ${a}\\,\\% = ${d}\\) Prozentpunkte`, '\\text{ Prozentpunkte}'),
      ein('Prozent', 'Um wie viel Prozent ist sein Stimmenanteil gestiegen? (zwei Nachkommastellen)', 'p \\approx', (d / a) * 100, [`Die Zunahme \\(${d}\\) auf den alten Wert \\(${a}\\) beziehen.`], `\\(\\frac{${d}}{${a}} \\approx ${zt(d / a, 4)} = ${zt((d / a) * 100)}\\,\\%\\)`, '\\,\\%',
        [{ werte: [d], hinweis: 'Das sind die Prozentpunkte. Gesucht ist die Änderung bezogen auf den alten Wert.' }]),
    ] };
}

function ratenkauf() {
  const preis = wahl([600, 900, 1200, 1500]), anz = wahl([0.1, 0.2]), m = wahl([12, 18, 24]);
  const rate = Math.ceil(((preis * (1 + wahl([0.06, 0.08, 0.1]))) - preis * anz) / m);
  const ges = preis * anz + rate * m;
  return { text: `Ein Laptop kostet bar ${preis} €. Beim Ratenkauf zahlt man ${anz * 100} % an und dann ${m} Monatsraten zu je ${rate} €.`,
    teile: [
      ein('Gesamtpreis', 'Wie viel zahlt man beim Ratenkauf insgesamt?', 'P =', ges, ['Anzahlung plus alle Raten.'], `\\(P = ${zt(preis * anz)} + ${m} \\cdot ${rate} = ${zt(ges)}\\text{ €}\\)`),
      ein('Aufschlag', 'Um wie viel Prozent ist der Ratenkauf teurer als die Barzahlung? (zwei Nachkommastellen)', 'p \\approx', ((ges - preis) / preis) * 100, ['Mehrkosten durch den Barpreis teilen.'], `\\(\\frac{${zt(ges - preis)}}{${preis}} \\approx ${zt(((ges - preis) / preis) * 100)}\\,\\%\\)`, '\\,\\%'),
    ] };
}

const VORLAGEN = {
  leicht: [rabatt, mehrwertsteuer, umfrage, zinsen],
  mittel: [grundwert, hochRunter, zinsen, prozentpunkte, ratenkauf],
  schwer: [zinseszins, hochRunter, prozentpunkte, ratenkauf, grundwert],
};
const KARTE = artenAusKarte([{ id: 'rabatt', titel: 'Rabatt und Skonto', g: [rabatt, skonto] }, { id: 'mwst', titel: 'Mehrwertsteuer', g: mehrwertsteuer }, { id: 'grundwert', titel: 'Grundwert gesucht', g: [grundwert, umfrage] }, { id: 'veraendern', titel: 'Erhöhen und senken', g: hochRunter }, { id: 'zinsen', titel: 'Zinsen', g: [zinsen, ratenkauf] }, { id: 'zinseszins', titel: 'Zinseszins', g: zinseszins }, { id: 'punkte', titel: 'Prozentpunkte', g: prozentpunkte }, { id: 'promille', titel: 'Promille', g: promille }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

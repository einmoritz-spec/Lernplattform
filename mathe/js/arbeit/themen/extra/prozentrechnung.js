// Klassenarbeit Prozentrechnung: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, mischen, reihen, wahrfalsch, zt } from '../../gemeinsam.js';

const G = () => wahl([40, 60, 80, 120, 200, 240]);
const P = () => wahl([10, 20, 25, 30, 40]);

function wf() {
  const g = G(), p = P(), w = (g * p) / 100, falsch = Math.random() < 0.5;
  const alt = wahl([80, 100, 125]), neu = alt + wahl([20, 25]);
  const pool = [
    { text: `${p} % von ${g} sind ${zt(falsch ? w + wahl([-5, 4, 10]) : w)}.`, wahr: !falsch, grund: `Richtig sind ${zt(w)}.` },
    { text: 'Der Grundwert entspricht immer 100 %.', wahr: true },
    { text: 'Ein Prozentsatz kann größer als 100 % sein.', wahr: true },
    { text: 'Erst 20 % Aufschlag, dann 20 % Rabatt ergibt wieder den Ausgangspreis.', wahr: false, grund: 'Der Rabatt bezieht sich auf einen größeren Grundwert.' },
    { text: `Steigt ein Preis von ${alt} € auf ${neu} €, beträgt die Steigerung ${neu - alt} %.`, wahr: (neu - alt) === 100 ? true : alt === 100, grund: 'Der Prozentsatz bezieht sich auf den alten Preis.' },
    { text: 'Es gilt: Prozentsatz = Prozentwert : Grundwert.', wahr: true },
    { text: 'Eine Preissenkung um 50 % und eine weitere um 50 % ergeben zusammen 100 % Rabatt.', wahr: false, grund: 'Zusammen sind es 75 % Rabatt.' },
  ];
  const a = mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]);
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', a)] });
}

function fehler() {
  const g = G(), p = wahl([10, 20, 25, 30]), w = (g * p) / 100, ziel = g - w, fz = wahl([1, 2]);
  const w1 = fz === 1 ? w / 10 : w, ergebnis = fz === 2 ? g + w : g - w1;
  return aufgabe({
    text: `Ein Mantel kostet ${g} €. Der Preis wird um ${p} % gesenkt. Nele rechnet so (ein Fehler ist enthalten):`,
    tex: [`\\text{Rabatt} = ${g} \\cdot \\frac{${p}}{100} = ${zt(w1)}\\ \\text{€}`, `\\text{neuer Preis} = ${g} ${fz === 2 ? '+' : '-'} ${zt(w1)} = ${zt(ergebnis)}\\ \\text{€}`],
    teile: [
      auswahl('Wo steckt der Fehler?', ['In der Zeile mit dem Rabatt', 'In der Zeile mit dem neuen Preis'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: fz === 1 ? 'Der Rabatt ist zehnmal zu klein.' : 'Der Rabatt muss abgezogen werden.' }),
      zahl('Wie viel kostet der Mantel nach der Senkung?', [{ label: '', soll: ziel, nach: '\\text{ €}' }], { p: 2, afb: 2, loesung: `\\(${g} - ${zt(w)} = ${zt(ziel)}\\ \\text{€}\\)` }),
    ],
  });
}

function begruenden() {
  const p = wahl([10, 20, 25, 50]);
  return aufgabe({
    text: `Ein Preis wird um ${p} % erhöht und danach um ${p} % gesenkt.`,
    teile: [auswahl('Warum ist der Endpreis nicht gleich dem Ausgangspreis?', [
      `Die Senkung bezieht sich auf den erhöhten Preis, also auf einen größeren Grundwert.`,
      'Prozentrechnung darf man nur einmal anwenden.', 'Erhöhungen zählen stärker als Senkungen.', 'Der Endpreis ist gleich dem Ausgangspreis.'], 0, { p: 2, afb: 3, loesung: `Mit \\(1{,}${p < 10 ? '0' : ''}${p}\\) bzw. \\(${zt(1 - p / 100)}\\) multipliziert ergibt sich nicht 1.` })],
  });
}

function zuordnen() {
  const g = wahl([120, 200, 240]), p = wahl([15, 20, 25]), w = (g * p) / 100;
  const typen = mischen(['w', 'g', 'p']);
  const text = { w: `Ein Rad kostet ${g} €. Es gibt ${p} % Rabatt. Wie hoch ist der Rabatt?`, g: `Ein Rabatt von ${zt(w)} € entspricht ${p} %. Wie teuer war das Rad?`, p: `Auf ein Rad für ${g} € gibt es ${zt(w)} € Rabatt. Wie viel Prozent sind das?` };
  const opt = [{ id: 'w', text: 'Prozentwert' }, { id: 'g', text: 'Grundwert' }, { id: 'p', text: 'Prozentsatz' }];
  return aufgabe({ text: 'Welche Größe ist jeweils gesucht?', teile: [reihen('Ordne zu.', typen.map((t, i) => ({ label: `${i + 1}. ${text[t]}`, soll: t })), opt, { afb: 2, loesung: typen.map((t, i) => `${i + 1}. ${{ w: 'Prozentwert', g: 'Grundwert', p: 'Prozentsatz' }[t]}`).join('<br>') })] });
}
void zufall;

export const bausteine = [
  { id: 'prozentrechnung:wahrfalsch', typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: 'prozentrechnung:fehler', typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: 'prozentrechnung:begruenden', typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: 'prozentrechnung:zuordnen', typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];

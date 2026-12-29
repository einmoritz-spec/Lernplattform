// Trainer (Realschule 7–10): Tabellenkalkulation – Zellen, Formeln, Summe, Mittelwert, Prozent
import { wahl, zufall, mischen, dezText } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Tabellenkalkulation';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'rechnen', titel: 'Was rechnet die Formel?' },
  { id: 'formel', titel: 'Passende Formel finden' },
  { id: 'kopieren', titel: 'Formeln nach unten ziehen' },
];
export function neueAufgabe(stufe, art) {
  if (!arten.some((a) => a.id === art)) art = wahl(arten).id;
  return { rechnen, formel, kopieren }[art](stufe);
}

// Tabellenblatt mit Zeilen- und Spaltenköpfen; hervor = Zelle mit Rahmen
export function blatt(zeilen, hervor = '') {
  const n = Math.max(...zeilen.map((r) => r.length)), S = 'ABCDEF';
  const kopf = `<tr><th></th>${Array.from({ length: n }, (_, i) => `<th>${S[i]}</th>`).join('')}</tr>`;
  return `<span class="tk-huelle"><table class="tk">${kopf}${zeilen.map((r, i) => `<tr><th>${i + 1}</th>${Array.from({ length: n }, (_, j) => `<td${`${S[j]}${i + 1}` === hervor ? ' class="tk-ziel"' : ''}>${r[j] ?? ''}</td>`).join('')}</tr>`).join('')}</table></span>`;
}
const eur = (v) => `${v.toFixed(2).replace('.', ',')}`;
const zs = (o) => zahlSchritt({ tol: 0.006, ...o });
const fz = (f) => `<code>${f}</code>`;
const opt = (l) => mischen(l.map((t, i) => ({ id: String(i), text: fz(t) })));

const WAREN = [['Hefte', 1.2], ['Stifte', 0.8], ['Mappen', 2.5], ['Blöcke', 1.9], ['Farbkästen', 7.5], ['Lineale', 1.1]];
function einkauf() { const w = mischen(WAREN).slice(0, 3); return w.map(([n, p]) => ({ n, p, a: zufall(2, 12) })); }
const einkaufBlatt = (w, d, hervor, extra = []) => blatt([['Ware', 'Preis in €', 'Anzahl', 'Kosten in €'], ...w.map((x, i) => [x.n, eur(x.p), x.a, d[i]]), ...extra], hervor);

function rechnen(stufe) {
  if (stufe === 'leicht') {
    const w = einkauf(), i = zufall(0, 2);
    return folge({ text: `In Zelle D${i + 2} steht die Formel ${fz(`=B${i + 2}*C${i + 2}`)}.${einkaufBlatt(w, ['', '', ''], `D${i + 2}`)}`, schritte: [
      zs({ id: 'w', titel: 'Wert der Zelle', frage: `Welcher Wert erscheint in D${i + 2}?`, felder: [{ label: `D${i + 2} =`, soll: w[i].p * w[i].a }], tipps: [`Der Stern bedeutet „mal“. Suche die Werte in B${i + 2} und C${i + 2}.`], loesung: `\\(${eur(w[i].p).replace(',', '{,}')} \\cdot ${w[i].a} = ${eur(w[i].p * w[i].a).replace(',', '{,}')}\\)` })] });
  }
  const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr'], n = stufe === 'mittel' ? 4 : 5;
  let v; do v = Array.from({ length: n }, () => zufall(8, 40)); while (v.reduce((a, b) => a + b) % n);
  const s = v.reduce((a, b) => a + b), B = blatt([['Tag', 'Besucher'], ...v.map((x, i) => [tage[i], x]), ['Summe', ''], ['Mittelwert', '']], `B${n + 2}`);
  return folge({ text: `Eine Bücherei zählt ihre Besucher. In B${n + 2} steht ${fz(`=SUMME(B2:B${n + 1})`)}, in B${n + 3} steht ${fz(`=B${n + 2}/${n}`)}.${B}`, schritte: [
    zs({ id: 's', titel: 'Summe', frage: `Welcher Wert steht in B${n + 2}?`, felder: [{ label: `B${n + 2} =`, soll: s }], tipps: [`B2:B${n + 1} meint alle Zellen von B2 bis B${n + 1}.`], falsch: [{ werte: [v[0] + v.at(-1)], hinweis: 'Der Doppelpunkt heißt „von … bis“, alle Zellen dazwischen zählen mit.' }], loesung: `\\(${v.join(' + ')} = ${s}\\)` }),
    zs({ id: 'm', titel: 'Mittelwert', frage: `Welcher Wert steht in B${n + 3}?`, felder: [{ label: `B${n + 3} =`, soll: s / n }], tipps: ['Der Schrägstrich bedeutet „geteilt durch“.'], loesung: `\\(${s} : ${n} = ${s / n}\\)` }),
    ...(stufe === 'schwer' ? [auswahlSchritt({ id: 'a', titel: 'Kürzer', frage: `Mit welcher Formel bekommt man den Mittelwert direkt?`, optionen: opt([`=MITTELWERT(B2:B${n + 1})`, `=MITTELWERT(B2;B${n + 1})`, `=SUMME(B2:B${n + 1})`]), soll: '0', tipps: ['Der Doppelpunkt steht für „von … bis“, das Semikolon trennt einzelne Zellen.'], loesung: fz(`=MITTELWERT(B2:B${n + 1})`) }),
      zs({ id: 'n', titel: 'Wert ändern', frage: `Am Freitag waren es ${5} Besucher mehr. Welcher Wert steht dann in B${n + 3}?`, felder: [{ label: `B${n + 3} =`, soll: (s + 5) / n }], tipps: ['Die Tabelle rechnet neu: erst die Summe, dann der Mittelwert.'], loesung: `\\(${s + 5} : ${n} = ${dezText((s + 5) / n).replace(',', '{,}')}\\)` })] : []),
  ] });
}

function formel(stufe) {
  if (stufe === 'leicht') {
    const w = einkauf(), i = zufall(0, 2), r = i + 2;
    return folge({ text: `Die Tabelle berechnet die Kosten für den Schulbedarf.${einkaufBlatt(w, ['', '', ''], `D${r}`)}`, schritte: [auswahlSchritt({ id: 'f', titel: 'Formel', frage: `Welche Formel gehört in D${r}?`, optionen: opt([`=B${r}*C${r}`, `=B${r}+C${r}`, `=B${r}/C${r}`, `B${r}*C${r}`]), soll: '0', tipps: ['Jede Formel beginnt mit einem Gleichheitszeichen.', 'Kosten sind Preis mal Anzahl.'], loesung: fz(`=B${r}*C${r}`) }),
      zs({ id: 'w', titel: 'Wert', frage: 'Welcher Wert erscheint dort?', felder: [{ label: `D${r} =`, soll: w[i].p * w[i].a }], tipps: ['Preis mal Anzahl.'], loesung: `\\(${eur(w[i].p * w[i].a).replace(',', '{,}')}\\)` })] });
  }
  if (stufe === 'mittel') {
    const w = einkauf(), d = w.map((x) => eur(x.p * x.a)), s = w.reduce((q, x) => q + x.p * x.a, 0);
    return folge({ text: `In D5 sollen die gesamten Kosten stehen.${einkaufBlatt(w, d, 'D5', [['Gesamt', '', '', '']])}`, schritte: [auswahlSchritt({ id: 'f', titel: 'Formel', frage: 'Welche Formel gehört in D5?', optionen: opt(['=SUMME(D2:D4)', '=D2+D4', '=SUMME(B2:B4)', '=D2*D3*D4']), soll: '0', tipps: ['Alle drei Einzelkosten sollen addiert werden.'], loesung: fz('=SUMME(D2:D4)') }),
      zs({ id: 'w', titel: 'Wert', frage: 'Welcher Betrag steht dann in D5?', felder: [{ label: 'D5 =', soll: s }], tipps: ['Addiere die Werte in Spalte D.'], loesung: `\\(${eur(s).replace(',', '{,}')}\\) €` })] });
  }
  const p = wahl([10, 15, 20, 25]), l = mischen([['Jacke', 80], ['Schuhe', 60], ['Rucksack', 45], ['Helm', 50], ['Trikot', 36]]).slice(0, 3), i = zufall(0, 2), r = i + 2;
  return folge({ text: `Alle Preise werden um ${p} % gesenkt.${blatt([['Ware', 'alter Preis in €', 'neuer Preis in €'], ...l.map(([n, v]) => [n, eur(v), ''])], `C${r}`)}`, schritte: [
    auswahlSchritt({ id: 'f', titel: 'Formel', frage: `Welche Formel gehört in C${r}?`, optionen: opt([`=B${r}*${dezText(1 - p / 100)}`, `=B${r}*${dezText(p / 100)}`, `=B${r}-${p}`, `=B${r}*${dezText(1 + p / 100)}`]), soll: '0', tipps: [`Nach der Senkung bleiben ${100 - p} % übrig.`], loesung: `${fz(`=B${r}*${dezText(1 - p / 100)}`)}: Es bleiben ${100 - p} %.` }),
    zs({ id: 'w', titel: 'Wert', frage: 'Welcher Preis erscheint?', felder: [{ label: `C${r} =`, soll: l[i][1] * (1 - p / 100) }], tipps: ['Alter Preis mal Faktor.'], loesung: `\\(${l[i][1]} \\cdot ${dezText(1 - p / 100).replace(',', '{,}')} = ${eur(l[i][1] * (1 - p / 100)).replace(',', '{,}')}\\)` })] });
}

function kopieren(stufe) {
  if (stufe === 'leicht') {
    const w = einkauf();
    return folge({ text: `In D2 steht ${fz('=B2*C2')}. Die Formel wird nach unten gezogen.${einkaufBlatt(w, [fz('=B2*C2'), '', ''], 'D4')}`, schritte: [auswahlSchritt({ id: 'f', titel: 'Kopierte Formel', frage: 'Welche Formel steht dann in D4?', optionen: opt(['=B4*C4', '=B2*C2', '=B4*C2', '=D2*D4']), soll: '0', tipps: ['Beim Ziehen nach unten erhöht sich die Zeilennummer.'], loesung: fz('=B4*C4') }),
      zs({ id: 'w', titel: 'Wert', frage: 'Welcher Wert erscheint in D4?', felder: [{ label: 'D4 =', soll: w[2].p * w[2].a }], tipps: ['B4 mal C4.'], loesung: `\\(${eur(w[2].p * w[2].a).replace(',', '{,}')}\\)` })] });
  }
  const start = wahl([100, 200, 400, 500]), q = stufe === 'mittel' ? null : wahl([1.1, 1.2, 0.9, 0.5]), d = wahl([25, 40, 50]);
  const f3 = q ? `=B2*${dezText(q)}` : `=B2+${d}`, w = (n) => (q ? start * q ** n : start + d * n);
  const jahr = q ? 'Jahr' : 'Monat';
  return folge({ text: `${q ? 'Eine Tabelle zeigt, wie sich ein Bestand entwickelt.' : 'Mia spart. Die Tabelle zeigt ihr Guthaben in Euro.'} In B3 steht ${fz(f3)}. Die Formel wird bis B5 nach unten gezogen.${blatt([[jahr, q ? 'Bestand' : 'Guthaben'], [0, start], [1, fz(f3)], [2, ''], [3, '']], 'B5')}`, schritte: [
    auswahlSchritt({ id: 'f', titel: 'Kopierte Formel', frage: 'Welche Formel steht in B5?', optionen: opt(q ? [`=B4*${dezText(q)}`, `=B2*${dezText(q)}`, `=B5*${dezText(q)}`] : [`=B4+${d}`, `=B2+${d}`, `=B4+${3 * d}`]), soll: '0', tipps: ['Die Formel bezieht sich immer auf die Zelle direkt darüber.'], loesung: fz(q ? `=B4*${dezText(q)}` : `=B4+${d}`) }),
    zs({ id: 'w', titel: 'Werte', frage: 'Welche Werte erscheinen in B3, B4 und B5? Runde auf zwei Nachkommastellen.', felder: [1, 2, 3].map((n) => ({ label: `B${n + 2} =`, soll: w(n) })), tipps: ['Rechne Zeile für Zeile.'], loesung: [1, 2, 3].map((n) => `\\(${dezText(w(n)).replace(',', '{,}')}\\)`).join('; ') }),
    ...(q ? [auswahlSchritt({ id: 'a', titel: 'Art des Wachstums', frage: 'Wie verändert sich der Bestand?', optionen: [{ id: 'l', text: 'linear' }, { id: 'e', text: 'exponentiell' }], soll: 'e', tipps: ['Wird immer dieselbe Zahl addiert oder immer mit demselben Faktor multipliziert?'], loesung: `exponentiell, jedes Jahr mal ${dezText(q)}` })] : []),
  ] });
}

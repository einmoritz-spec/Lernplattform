// Textaufgaben: lineare Gleichungssysteme aufstellen und lösen

import { zahlSchritt as Z, wahl, zufall, zt, zk, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fa = (soll, v, hinweis) => (v.some((x, i) => Math.abs(x - soll[i]) > 0.02) ? [{ werte: v, hinweis }] : []);

const loesen = (namen, werte, einheiten = [], ansatz = '', falsch = [], gegeben = false) => Z({ titel: 'Lösung', frage: gegeben ? 'Löse das Gleichungssystem.' : 'Stelle das Gleichungssystem auf und löse es.',
  felder: namen.map((n, i) => ({ label: `${n} =`, soll: werte[i], nach: einheiten[i] || '' })),
  tipps: [gegeben ? 'Die Gleichungen stehen schon da. Überlege, welche Variable du zuerst loswirst.' : 'Für jede Information eine Gleichung aufstellen.', 'Eine Variable eliminieren (Additions- oder Einsetzungsverfahren bzw. Gauß).', ansatz],
  loesung: `\\(${namen.map((n, i) => `${n} = ${zt(werte[i])}`).join(',\\ ')}\\)`, falsch });

// „a x + b y“ ohne 1x
const gl = (teile) => teile.map(([k, v], i) => `${i ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`).join('');

function preise(stufe) {
  const o = wahl([
    { ort: 'Ins Kino kamen', was: 'Besucher', a: 'Erwachsene', b: 'Kinder', va: 'e', vb: 'k', pa: [9, 10, 12], pb: [5, 6, 7] },
    { ort: 'In den Zoo kamen', was: 'Gäste', a: 'Erwachsene', b: 'Kinder', va: 'e', vb: 'k', pa: [14, 15, 16], pb: [7, 8, 9] },
    { ort: 'Beim Schulkonzert saßen', was: 'Zuhörer im Saal', a: 'Erwachsene', b: 'Schüler', va: 'e', vb: 's', pa: [6, 7, 8], pb: [2, 3, 4] },
  ]);
  const { va, vb } = o, e = wahl(o.pa), k = wahl(o.pb);
  if (stufe === 'schwer') {
    let n;
    do { n = [zufall(1, 3), zufall(1, 4), zufall(1, 4), zufall(1, 3)]; } while (n[0] * n[3] === n[1] * n[2]);
    const s1 = n[0] * e + n[1] * k, s2 = n[2] * e + n[3] * k;
    const wer = (i, j) => `${i} ${i === 1 ? 'Karte' : 'Karten'} für ${o.a} und ${j} ${j === 1 ? 'Karte' : 'Karten'} für ${o.b}`;
    const [f1, f2] = wahl([['Familie Yilmaz', 'Familie Berger'], ['Frau Novak', 'Herr Weber'], ['Die 1. Gruppe', 'Die 2. Gruppe']]);
    return { text: `${f1} kauft ${wer(n[0], n[1])} und zahlt ${s1} €. ${f2} kauft ${wer(n[2], n[3])} und zahlt ${s2} €. Was kostet eine Karte für ${o.a} (\\(${va}\\)) und eine für ${o.b} (\\(${vb}\\))?`,
      teile: [loesen([va, vb], [e, k], ['\\text{ €}', '\\text{ €}'], `\\(${gl([[n[0], va], [n[1], vb]])} = ${s1}\\) und \\(${gl([[n[2], va], [n[3], vb]])} = ${s2}\\). Vervielfache so, dass eine Variable wegfällt.`, fa([e, k], [k, e], `Vertauscht: \\(${va}\\) ist der Preis für ${o.a}.`))] };
  }
  const x = zufall(20, 60), y = zufall(10, 40);
  const I = `${va} + ${vb} = ${x + y}`, II = `${e}${va} + ${k}${vb} = ${e * x + k * y}`;
  return { text: `${o.ort} ${x + y} ${o.was}. ${o.a} zahlen ${e} €, ${o.b} ${k} €. Insgesamt wurden ${e * x + k * y} € eingenommen. Wie viele ${o.a} (\\(${va}\\)) und ${o.b} (\\(${vb}\\)) waren es?`,
    tex: stufe === 'leicht' ? [I, II] : null, teile: [loesen([va, vb], [x, y], [], `\\(${I}\\) und \\(${II}\\). Löse die erste Gleichung nach \\(${va}\\) auf und setze ein.`,
      fa([x, y], [y, x], `Vertauscht: \\(${va}\\) steht für die ${o.a}.`), stufe === 'leicht')] };
}

function zahlen(stufe) {
  if (stufe === 'leicht') {
    const b = zufall(3, 20), d = zufall(2, 15), a = b + d;
    if (wahl([true, false])) return { text: `Die Summe zweier Zahlen \\(x\\) und \\(y\\) ist ${a + b}, ihre Differenz \\(x - y\\) ist ${d}.`, tex: [`x + y = ${a + b}`, `x - y = ${d}`], teile: [loesen(['x', 'y'], [a, b], [], 'Addiere die beiden Gleichungen. Dann fällt \\(y\\) weg.', fa([a, b], [b, a], 'Vertauscht: \\(x\\) ist die größere Zahl.'), true)] };
    return { text: `Ein Rechteck hat den Umfang ${2 * (a + b)} cm. Die Länge \\(l\\) ist um ${d} cm größer als die Breite \\(b\\).`, tex: [`2l + 2b = ${2 * (a + b)}`, `l = b + ${d}`], teile: [loesen(['l', 'b'], [a, b], ['\\text{ cm}', '\\text{ cm}'], 'Setze die zweite Gleichung in die erste ein.', fa([a, b], [b, a], 'Vertauscht: \\(l\\) ist die längere Seite.'), true)] };
  }
  if (stufe === 'schwer') {
    const x = zufall(1, 7), y = zufall(x + 1, 9), d = 9 * (y - x);
    return { text: `Eine zweistellige Zahl hat die Quersumme ${x + y}. Vertauscht man ihre beiden Ziffern, so ist die neue Zahl um ${d} größer. Bestimme die Zehnerziffer \\(x\\) und die Einerziffer \\(y\\) der ursprünglichen Zahl.`,
      teile: [loesen(['x', 'y'], [x, y], [], `Die Zahl hat den Wert \\(10x + y\\), die vertauschte \\(10y + x\\). Also \\(x + y = ${x + y}\\) und \\(10y + x = 10x + y + ${d}\\).`, fa([x, y], [y, x], 'Vertauscht: \\(x\\) ist die Zehnerziffer der ursprünglichen (kleineren) Zahl.'))] };
  }
  if (wahl([true, false])) {
    const b = zufall(4, 20), k = wahl([2, 3]), d = zufall(1, 9), a = k * b - d;
    return { text: `Ein Rechteck hat den Umfang ${2 * (a + b)} cm. Die Länge \\(l\\) ist um ${d} cm kürzer als das ${k === 2 ? 'Doppelte' : 'Dreifache'} der Breite \\(b\\). Wie lang sind die Seiten?`,
      teile: [loesen(['l', 'b'], [a, b], ['\\text{ cm}', '\\text{ cm}'], `\\(2l + 2b = ${2 * (a + b)}\\) und \\(l = ${k}b - ${d}\\).`, fa([a, b], [b, a], 'Vertauscht: \\(l\\) ist die Länge, \\(b\\) die Breite.'))] };
  }
  const a = zufall(5, 40), b = zufall(3, 30);
  const u = 2 * a - b, vergleich = u > 0 ? `um ${u} größer als` : u < 0 ? `um ${-u} kleiner als` : 'genauso groß wie';
  return { text: `Die Summe zweier Zahlen ist ${a + b}. Das Doppelte der ersten Zahl ist ${vergleich} die zweite Zahl. Bestimme beide Zahlen \\(x\\) und \\(y\\).`, teile: [loesen(['x', 'y'], [a, b], [], `Gleichung I: \\(x + y = ${a + b}\\). Gleichung II: \\(2x = y${u > 0 ? ` + ${u}` : u < 0 ? ` - ${-u}` : ''}\\).`,
    [...fa([a, b], [b, a], 'Vertauscht: \\(x\\) ist die erste, \\(y\\) die zweite Zahl.'), ...fa([a, b], [(2 * b - a) / 3, a + b - (2 * b - a) / 3], '„Um … größer“ ist falsch herum angesetzt. Überlege, welche Seite die größere ist.')])] };
}

function mischung(stufe) {
  if (stufe === 'schwer') {
    const o = wahl([{ wer: 'Im Labor', was: 'Salzlösung' }, { wer: 'Im Chemieunterricht', was: 'Zuckerlösung' }, { wer: 'In einer Gärtnerei', was: 'Düngerlösung' }]);
    let p1, p2, x, y, pm;
    do { p1 = wahl([2, 5, 10]); p2 = wahl([20, 25, 30, 40]); x = zufall(2, 18); y = zufall(2, 18); pm = (p1 * x + p2 * y) / (x + y); } while (Math.abs(pm * 10 - Math.round(pm * 10)) > 1e-9 || x === y);
    return { text: `${o.wer} sollen aus ${p1}-prozentiger und ${p2}-prozentiger ${o.was} genau ${x + y} Liter ${zk(pm)}-prozentige ${o.was} gemischt werden. Wie viele Liter braucht man von der schwächeren (\\(a\\)) und der stärkeren (\\(b\\)) Lösung?`,
      teile: [loesen(['a', 'b'], [x, y], ['\\text{ l}', '\\text{ l}'], `Menge: \\(a + b = ${x + y}\\). Gelöster Stoff: \\(${zt(p1 / 100)}a + ${zt(p2 / 100)}b = ${zt(pm / 100, 4)} \\cdot ${x + y}\\).`,
        [...fa([x, y], [y, x], 'Vertauscht: \\(a\\) gehört zur schwächeren Lösung.'), ...fa([x, y], [(x + y) / 2, (x + y) / 2], 'Gleiche Mengen ergäben den Mittelwert der beiden Prozentzahlen.')])] };
  }
  const o = wahl([{ wer: 'Ein Händler mischt', was: 'Tee', p: [[8, 10, 12], [16, 18, 20]] }, { wer: 'Eine Rösterei mischt', was: 'Kaffee', p: [[10, 12, 14], [20, 22, 24]] }, { wer: 'Am Marktstand mischt man', was: 'Nüsse', p: [[9, 11, 12], [17, 19, 21]] }]);
  const p1 = wahl(o.p[0]), p2 = wahl(o.p[1]), m = wahl([10, 20, 30]);
  const x = zufall(2, m - 2), y = m - x, pm = (p1 * x + p2 * y) / m;
  const I = `a + b = ${m}`, II = `${p1}a + ${p2}b = ${zt(pm * m)}`;
  return { text: `${o.wer} ${o.was} zu ${p1} €/kg mit ${o.was} zu ${p2} €/kg. Es sollen ${m} kg Mischung entstehen, die ${zk(pm)} €/kg kostet. Wie viel kg braucht man von der ersten (\\(a\\)) und der zweiten (\\(b\\)) Sorte?`,
    tex: stufe === 'leicht' ? [I, II] : null, teile: [loesen(['a', 'b'], [x, y], ['\\text{ kg}', '\\text{ kg}'], `Menge: \\(${I}\\). Gesamtpreis: \\(${II}\\).`,
      [...fa([x, y], [y, x], `Vertauscht: \\(a\\) ist die Sorte zu ${p1} €/kg.`), ...fa([x, y], [m / 2, m / 2], 'Gleiche Mengen ergäben den einfachen Mittelwert der Preise.')], stufe === 'leicht')] };
}

function drei(stufe) {
  const o = wahl([
    { wer: 'Ein Imbiss verkauft', sg: ['Brötchen', 'Würstchen', 'Getränke'], eins: ['Brötchen', 'Würstchen', 'Getränk'] },
    { wer: 'Ein Schreibwarenladen verkauft', sg: ['Hefte', 'Stifte', 'Ordner'], eins: ['Heft', 'Stift', 'Ordner'] },
    { wer: 'Ein Hofladen verkauft', sg: ['Gurken', 'Salatköpfe', 'Eierschachteln'], eins: ['Gurke', 'Salatkopf', 'Eierschachtel'] },
  ]);
  const [A, B, C] = o.sg;
  if (stufe === 'leicht') {
    const a = zufall(2, 9), k = wahl([2, 3]), d = zufall(1, 6), b = k * a, c = b + d, s = a + b + c;
    return { text: `${o.wer} an einem Vormittag ${s} Dinge: \\(x\\) ${A}, \\(y\\) ${B} und \\(z\\) ${C}. Die Anzahl der ${B} ist das ${k === 2 ? 'Doppelte' : 'Dreifache'} der Anzahl der ${A}. Die Anzahl der ${C} ist um ${d} größer als die der ${B}.`,
      tex: [`x + y + z = ${s}`, `y = ${k}x`, `z = y + ${d}`], teile: [loesen(['x', 'y', 'z'], [a, b, c], [], `Setze \\(y = ${k}x\\) und \\(z = ${k}x + ${d}\\) in die erste Gleichung ein.`, [], true)] };
  }
  const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9);
  if (stufe === 'mittel') {
    const pa = wahl([2, 3]), pb = wahl([4, 5]), pc = wahl([1, 6]);
    const s1 = a + b + c, s2 = pa * a + pb * b + pc * c, s3 = a - b + 2 * c;
    return { text: `${o.wer} einer Gruppe ${A} (\\(x\\), je ${pa} €), ${B} (\\(y\\), je ${pb} €) und ${C} (\\(z\\), je ${pc} €). Es sind zusammen ${s1} Stück für ${s2} €. Außerdem gilt: Anzahl ${A} minus Anzahl ${B} plus doppelte Anzahl ${C} ergibt ${s3}.`,
      tex: [`x + y + z = ${s1}`, `${gl([[pa, 'x'], [pb, 'y'], [pc, 'z']])} = ${s2}`, `x - y + 2z = ${s3}`], teile: [loesen(['x', 'y', 'z'], [a, b, c], [], `Löse die erste Gleichung nach \\(z\\) auf und setze in die beiden anderen ein.`,
        fa([a, b, c], [b, a, c], 'Die ersten beiden Werte sind vertauscht.'), true)] };
  }
  // schwer: drei Preise aus drei Einkäufen
  const preis = [a, b + 1, c + 2];
  let M, det;
  do {
    M = [0, 1, 2].map(() => [zufall(0, 3), zufall(0, 3), zufall(1, 3)]);
    det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  } while (!det || M.some((z) => z.filter(Boolean).length < 2));
  const kauf = M.map((z) => [z.map((n, i) => (n ? `${n} ${n === 1 ? o.eins[i] : o.sg[i]}` : null)).filter(Boolean).join(', '), z.reduce((sm, n, i) => sm + n * preis[i], 0)]);
  return { text: `${o.wer.replace(' verkauft', ' hat drei Kunden')}. ${kauf.map(([w, s], i) => `Kunde ${i + 1} kauft ${w} und zahlt ${s} €.`).join(' ')} Was kostet je ein Stück: ${A} (\\(x\\)), ${B} (\\(y\\)), ${C} (\\(z\\))?`,
    teile: [loesen(['x', 'y', 'z'], preis, ['\\text{ €}', '\\text{ €}', '\\text{ €}'], `Die Gleichungen: \\(${M.map((z, i) => `${gl(z.map((n, j) => [n, 'xyz'[j]]).filter(([n]) => n))} = ${kauf[i][1]}`).join(',\\quad ')}\\).`)] };
}

function alter(stufe) {
  const o = wahl([
    { g: 'Ein Vater', k: 'seine Tochter', sie: 'er', va: 'v', vb: 't', G: 'Vater', K: 'Tochter' },
    { g: 'Eine Mutter', k: 'ihr Sohn', sie: 'sie', va: 'm', vb: 's', G: 'Mutter', K: 'Sohn' },
    { g: 'Ein Onkel', k: 'seine Nichte', sie: 'er', va: 'u', vb: 'n', G: 'Onkel', K: 'Nichte' },
  ]);
  const { va, vb } = o, ein = ['\\text{ Jahre}', '\\text{ Jahre}'];
  const tausch = (v, t) => fa([v, t], [t, v], `Vertauscht: \\(${va}\\) ist das Alter von ${o.G}.`);
  if (stufe === 'schwer') {
    const j = zufall(2, 4), m = zufall(8, 12), t = m + 2 * j, v = 3 * m + 4 * j;
    return { text: `Vor ${j} Jahren war ${o.g.replace('Ein', 'ein')} dreimal so alt wie ${o.k}. In ${m} Jahren wird ${o.sie} nur noch doppelt so alt sein. Wie alt sind beide heute (${o.G} \\(${va}\\), ${o.K} \\(${vb}\\))?`,
      teile: [loesen([va, vb], [v, t], ein, `Damals: \\(${va} - ${j} = 3(${vb} - ${j})\\). Später: \\(${va} + ${m} = 2(${vb} + ${m})\\).`,
        [...tausch(v, t), ...fa([v, t], [2 * j + 2 * (m + j), m + j], 'Auch beim Alter vor einigen Jahren müssen beide jünger gerechnet werden.')])] };
  }
  const t = zufall(6, 15), j = zufall(2, 8), d = t + j, v = 2 * t + j;
  const I = `${va} = ${vb} + ${d}`, II = `${va} + ${j} = 2(${vb} + ${j})`;
  return { text: `${o.g} ist heute ${d} Jahre älter als ${o.k}. In ${j} Jahren ist ${o.sie} genau doppelt so alt. Wie alt sind beide heute (${o.G} \\(${va}\\), ${o.K} \\(${vb}\\))?`,
    tex: stufe === 'leicht' ? [I, II] : null, teile: [loesen([va, vb], [v, t], ein, `Heute: \\(${I}\\). In ${j} Jahren: \\(${II}\\).`,
      [...tausch(v, t), ...fa([v, t], [2 * d + j, d + j], `In ${j} Jahren sind beide um ${j} Jahre älter, nicht nur eine Person.`)], stufe === 'leicht')] };
}

const KARTENG = [['preise', 'Preise und Eintritt', preise], ['zahlen', 'Zahlenrätsel', zahlen], ['mischung', 'Mischungen', mischung], ['alter', 'Altersaufgaben', alter], ['drei', 'Drei Unbekannte', drei]];
const nur = (stufe, ...gs) => gs.map((g) => () => g(stufe));
const VORLAGEN = { leicht: nur('leicht', preise, zahlen), mittel: nur('mittel', preise, mischung, zahlen, alter), schwer: nur('schwer', drei, mischung, alter) };
const KARTE = artenAusKarte(KARTENG.map(([id, titel, g]) => ({ id, titel, g })), VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

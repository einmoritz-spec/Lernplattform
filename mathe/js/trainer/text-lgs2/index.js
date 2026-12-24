// Textaufgaben: Gleichungssysteme mit zwei Variablen aufstellen und lösen (Klasse 7/8)
// leicht: einfache Zusammenhänge, Lösen in zwei Schritten · mittel: Klassenarbeit · schwer: Zusammenhänge erst erschließen

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const sys = (g) => `\\(\\begin{aligned} ${g[0]} \\\\ ${g[1]} \\end{aligned}\\)`;
const z = (v) => dezTex(v, 2);
const tx = (v) => String(+(+v).toFixed(2)).replace('.', ',');
const g = (a, b) => (b ? g(b, a % b) : a);
const namen2 = () => mischen(['Aylin', 'Ben', 'Clara', 'Deniz', 'Emil', 'Farah', 'Jonas', 'Lina', 'Mateo', 'Nora']);

// Ansatz wählen, System lösen, optional Zusatzfrage
function aufgabe(stufe, { text, richtig, falsch, namen, werte, einheiten = [], loesWeg, zusatz }) {
  const schritte = [
    auswahlSchritt({ id: 'ans', titel: 'Ansatz', frage: 'Welches Gleichungssystem beschreibt die Situation?', optionen: mischen([{ id: 'r', text: sys(richtig) }, ...falsch.map((f, i) => ({ id: `f${i}`, text: sys(f.g) }))]), soll: 'r',
      tipps: [`Lege fest: ${namen.map((n, i) => `\\(${n}\\) = ${einheiten[i]?.wort || ''}`).join(', ')}.`, 'Jede Information im Text liefert eine Gleichung.'], loesung: sys(richtig), hinweise: Object.fromEntries(falsch.map((f, i) => [`f${i}`, f.hinweis])) }),
  ];
  const feld = (i) => ({ label: `${namen[i]} =`, soll: werte[i], nach: einheiten[i]?.tex || '' });
  const erg = (i) => `${namen[i]} = ${z(werte[i])}`;
  if (stufe === 'leicht') {
    schritte.push(
      zahlSchritt({ id: 'l', titel: 'Erste Unbekannte', frage: `Löse das Gleichungssystem zuerst nach \\(${namen[0]}\\).`, felder: [feld(0)], tipps: [loesWeg[0], loesWeg[1]], loesung: `\\(${erg(0)}\\)` }),
      zahlSchritt({ id: 'm', titel: 'Zweite Unbekannte', frage: `Berechne jetzt \\(${namen[1]}\\).`, felder: [feld(1)], tipps: [`Setze \\(${erg(0)}\\) in eine der beiden Gleichungen ein.`], loesung: `\\(${erg(1)}\\)` }),
    );
  } else schritte.push(zahlSchritt({ id: 'l', titel: 'Lösen', frage: 'Löse das Gleichungssystem.', felder: [feld(0), feld(1)], tipps: [loesWeg[0], loesWeg[1]], loesung: `\\(${erg(0)},\\ ${erg(1)}\\)` }));
  if (zusatz) schritte.push(zusatz);
  return folge({ text, schritte });
}
const frage = (titel, fr, label, soll, tipps, loesung, nach = '') => zahlSchritt({ id: 'z', titel, frage: fr, felder: [{ label, soll, nach }], tipps, loesung });

// ---------- Tiere und Beine ----------
function tiere(s) {
  const [a, b, A, B, ba, bb, ort] = wahl([['h', 'k', 'Hühner', 'Kaninchen', 2, 4, 'Auf einem Hof leben Hühner und Kaninchen.'], ['f', 'a', 'Fahrräder', 'Autos', 2, 4, 'Auf einem Parkplatz stehen Fahrräder und Autos.'], ['k', 'h', 'Käfer', 'Spinnen', 6, 8, 'In einem Terrarium leben Käfer (6 Beine) und Spinnen (8 Beine).']]);
  const was = A === 'Fahrräder' ? 'Räder' : 'Beine', kopf = A === 'Fahrräder' ? 'Fahrzeuge' : 'Tiere';
  const x = zufall(3, s === 'leicht' ? 9 : 20), y = zufall(2, s === 'leicht' ? 8 : 16), n = x + y, R = ba * x + bb * y;
  if (s === 'schwer') {
    const d = bb * y - ba * x;
    if (d === 0) return tiere(s);
    return aufgabe(s, {
      text: `${ort} Es sind zusammen ${n} ${kopf}. Die ${B} haben zusammen ${Math.abs(d)} ${was} ${d > 0 ? 'mehr' : 'weniger'} als die ${A}. Wie viele ${A} (\\(${a}\\)) und ${B} (\\(${b}\\)) sind es?`,
      richtig: [`${a} + ${b} &= ${n}`, d > 0 ? `${bb}${b} - ${ba}${a} &= ${d}` : `${ba}${a} - ${bb}${b} &= ${-d}`],
      falsch: [{ g: [`${a} + ${b} &= ${n}`, d > 0 ? `${ba}${a} - ${bb}${b} &= ${d}` : `${bb}${b} - ${ba}${a} &= ${-d}`], hinweis: `Prüfe, wer mehr ${was} hat. Die Differenz muss positiv sein.` }, { g: [`${a} + ${b} &= ${n}`, `${ba}${a} + ${bb}${b} &= ${Math.abs(d)}`], hinweis: '„Mehr als“ beschreibt einen Unterschied, keine Summe.' }],
      namen: [a, b], werte: [x, y], einheiten: [{ wort: `Anzahl der ${A}` }, { wort: `Anzahl der ${B}` }],
      loesWeg: [`Stelle die erste Gleichung nach \\(${a}\\) um und setze ein.`, `\\(${a} = ${n} - ${b}\\)`],
    });
  }
  return aufgabe(s, {
    text: `${ort} Zusammen sind es ${n} ${kopf} mit ${R} ${was}n. Wie viele ${A} (\\(${a}\\)) und ${B} (\\(${b}\\)) sind es?`,
    richtig: [`${a} + ${b} &= ${n}`, `${ba}${a} + ${bb}${b} &= ${R}`],
    falsch: [{ g: [`${a} + ${b} &= ${R}`, `${ba}${a} + ${bb}${b} &= ${n}`], hinweis: `Anzahl der ${kopf} und der ${was} vertauscht.` }, { g: [`${a} + ${b} &= ${n}`, `${bb}${a} + ${ba}${b} &= ${R}`], hinweis: `Ordne die Zahl der ${was} richtig zu.` }],
    namen: [a, b], werte: [x, y], einheiten: [{ wort: `Anzahl der ${A}` }, { wort: `Anzahl der ${B}` }],
    loesWeg: [`Stelle die erste Gleichung nach \\(${b}\\) oder \\(${a}\\) um und setze ein.`, `\\(${ba}${a} + ${bb}(${n} - ${a}) = ${R}\\)`],
    zusatz: s === 'mittel' ? frage('Anteil', `Wie viele ${was} haben die ${B} zusammen?`, '\\text{Anzahl} =', bb * y, [`${B === 'Spinnen' ? 'Jede' : 'Jedes'} der ${B} hat ${bb} ${was}.`], `\\(${bb} \\cdot ${y} = ${bb * y}\\)`) : null,
  });
}

// ---------- Zahlenrätsel ----------
function zahlen(s) {
  if (s !== 'schwer') {
    const y = zufall(2, s === 'leicht' ? 15 : 30), k = zufall(2, 4), d = zufall(1, 12), x = s === 'leicht' ? y + zufall(2, 20) : k * y + d;
    if (s === 'leicht') return aufgabe(s, {
      text: `Die Summe zweier Zahlen ist ${x + y}, ihre Differenz ist ${x - y}. Bestimme die größere Zahl \\(x\\) und die kleinere Zahl \\(y\\).`,
      richtig: [`x + y &= ${x + y}`, `x - y &= ${x - y}`],
      falsch: [{ g: [`x + y &= ${x - y}`, `x - y &= ${x + y}`], hinweis: 'Summe und Differenz vertauscht.' }, { g: [`x \\cdot y &= ${x + y}`, `x - y &= ${x - y}`], hinweis: 'Summe heißt addieren.' }],
      namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: 'größere Zahl' }, { wort: 'kleinere Zahl' }],
      loesWeg: ['Addiere beide Gleichungen. Dann fällt \\(y\\) weg.', `\\(2x = ${2 * x}\\)`],
    });
    return aufgabe(s, {
      text: `Zwei Zahlen ergeben zusammen ${x + y}. Die größere Zahl \\(x\\) ist um ${d} größer als das ${k}-Fache der kleineren Zahl \\(y\\).`,
      richtig: [`x + y &= ${x + y}`, `x &= ${k}y + ${d}`],
      falsch: [{ g: [`x + y &= ${x + y}`, `y &= ${k}x + ${d}`], hinweis: 'Welche Zahl ist die größere?' }, { g: [`x + y &= ${x + y}`, `x + ${d} &= ${k}y`], hinweis: '„Um … größer als“: Die größere Zahl ist das Vielfache plus der Unterschied.' }],
      namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: 'größere Zahl' }, { wort: 'kleinere Zahl' }],
      loesWeg: ['Die zweite Gleichung ist nach \\(x\\) aufgelöst: einsetzen.', `\\(${k}y + ${d} + y = ${x + y}\\)`],
    });
  }
  const a = zufall(1, 9), b = zufall(1, 9);
  if (a === b) return zahlen(s);
  const gross = Math.max(a, b), klein = Math.min(a, b), Z = 10 * gross + klein, V = 10 * klein + gross;
  return aufgabe(s, {
    text: `Eine zweistellige Zahl hat die Quersumme ${gross + klein}. Vertauscht man ihre beiden Ziffern, so wird die Zahl um ${Z - V} kleiner. \\(x\\) ist die Zehnerziffer, \\(y\\) die Einerziffer.`,
    richtig: [`x + y &= ${gross + klein}`, `(10x + y) - (10y + x) &= ${Z - V}`],
    falsch: [{ g: [`x + y &= ${gross + klein}`, `x - y &= ${Z - V}`], hinweis: 'Die Zahl mit den Ziffern \\(x\\) und \\(y\\) hat den Wert \\(10x + y\\).' }, { g: [`x + y &= ${gross + klein}`, `(10y + x) - (10x + y) &= ${Z - V}`], hinweis: 'Die ursprüngliche Zahl ist die größere.' }],
    namen: ['x', 'y'], werte: [gross, klein], einheiten: [{ wort: 'Zehnerziffer' }, { wort: 'Einerziffer' }],
    loesWeg: ['Fasse die zweite Gleichung zusammen.', `\\(9x - 9y = ${Z - V}\\)`],
    zusatz: frage('Gesuchte Zahl', 'Wie heißt die ursprüngliche Zahl?', 'n =', Z, ['Setze die Ziffern zusammen.'], `\\(n = ${Z}\\)`),
  });
}

// ---------- Eintrittspreise ----------
function eintritt(s) {
  const ort = wahl(['Zoo', 'Freilichtmuseum', 'Hallenbad', 'Zirkus']);
  const pe = wahl([8, 9, 10, 12]), pk = wahl([4, 5, 6]);
  if (s === 'schwer') {
    const a1 = 2, b1 = zufall(1, 3), a2 = 1, b2 = zufall(3, 5), [n1, n2] = namen2();
    const G1 = a1 * pe + b1 * pk, G2 = a2 * pe + b2 * pk;
    return aufgabe(s, {
      text: `Familie ${n1} zahlt im ${ort} für ${a1} Erwachsene und ${b1} ${b1 === 1 ? 'Kind' : 'Kinder'} ${G1} €. Familie ${n2} zahlt für 1 Erwachsenen und ${b2} Kinder ${G2} €. Wie viel kostet eine Karte für Erwachsene (\\(e\\)) und eine für Kinder (\\(k\\))?`,
      richtig: [`2e + ${b1 === 1 ? '' : b1}k &= ${G1}`, `e + ${b2}k &= ${G2}`],
      falsch: [{ g: [`2e + ${b1 === 1 ? '' : b1}k &= ${G2}`, `e + ${b2}k &= ${G1}`], hinweis: 'Die Beträge gehören zur jeweils anderen Familie.' }, { g: [`e + k &= ${G1}`, `e + k &= ${G2}`], hinweis: 'Die Anzahl der Karten gehört als Faktor vor die Preise.' }],
      namen: ['e', 'k'], werte: [pe, pk], einheiten: [{ wort: 'Preis Erwachsene', tex: '\\text{ €}' }, { wort: 'Preis Kinder', tex: '\\text{ €}' }],
      loesWeg: ['Löse die zweite Gleichung nach \\(e\\) auf und setze ein.', `\\(e = ${G2} - ${b2}k\\)`],
    });
  }
  const e = zufall(3, s === 'leicht' ? 9 : 45), k = zufall(3, s === 'leicht' ? 9 : 45), n = e + k, G = pe * e + pk * k;
  return aufgabe(s, {
    text: `Ein ${ort} verkauft an einem Vormittag ${n} Karten und nimmt ${G} € ein. Erwachsene zahlen ${pe} €, Kinder ${pk} €. Wie viele Erwachsene (\\(e\\)) und Kinder (\\(k\\)) waren es?`,
    richtig: [`e + k &= ${n}`, `${pe}e + ${pk}k &= ${G}`],
    falsch: [{ g: [`e + k &= ${G}`, `${pe}e + ${pk}k &= ${n}`], hinweis: 'Anzahl der Karten und Einnahmen vertauscht.' }, { g: [`e + k &= ${n}`, `${pk}e + ${pe}k &= ${G}`], hinweis: 'Die Preise gehören zur jeweils richtigen Gruppe.' }],
    namen: ['e', 'k'], werte: [e, k], einheiten: [{ wort: 'Anzahl der Erwachsenen' }, { wort: 'Anzahl der Kinder' }],
    loesWeg: [`Stelle die erste Gleichung um: \\(k = ${n} - e\\).`, `\\(${pe}e + ${pk}(${n} - e) = ${G}\\)`],
  });
}

// ---------- Tarife ----------
function tarif(s) {
  const [wer, fest, je, einheit, xw] = wahl([['Handwerksbetrieb', 'Anfahrt', 'pro Stunde', 'Stunden', 'Stunden'], ['Fahrradverleih', 'Grundgebühr', 'pro Tag', 'Tage', 'Tagen'], ['Kletterhalle', 'Jahresbeitrag', 'pro Besuch', 'Besuche', 'Besuchen']]);
  const stunden = einheit === 'Stunden';
  let g1, p1, g2, p2, x;
  do { p1 = stunden ? wahl([40, 45, 50, 55, 60]) : wahl([9, 10, 12, 14, 15]); p2 = p1 - (stunden ? wahl([5, 10, 15]) : wahl([2, 3, 4, 5])); x = zufall(2, s === 'leicht' ? 5 : 9); g1 = stunden ? wahl([20, 25, 30, 40]) : wahl([5, 8, 10, 15]); g2 = g1 + (p1 - p2) * x; } while (g2 > 150);
  const y = g1 + p1 * x, x2 = x + zufall(2, 4);
  const vergleich = auswahlSchritt({ id: 'z', titel: 'Vergleich', frage: `Welches Angebot ist bei ${x2} ${xw} günstiger?`, optionen: [{ id: 'A', text: 'Angebot A' }, { id: 'B', text: 'Angebot B' }], soll: 'B', tipps: ['Berechne beide Kosten.'], loesung: `B: \\(${p2} \\cdot ${x2} + ${g2} = ${p2 * x2 + g2}\\) €, A: \\(${p1} \\cdot ${x2} + ${g1} = ${p1 * x2 + g1}\\) €` });
  if (s === 'schwer') {
    const n1 = zufall(2, 4), n2 = n1 + zufall(2, 4), k1 = g1 + p1 * n1, k2 = g1 + p1 * n2;
    return aufgabe(s, {
      text: `${wer === 'Kletterhalle' ? 'Eine' : 'Ein'} ${wer} verlangt eine feste ${fest === 'Jahresbeitrag' ? 'Jahresgebühr' : fest} und einen Preis ${je}. Für ${n1} ${einheit} zahlt man ${k1} €, für ${n2} ${einheit} ${k2} €. Bestimme den Preis ${je} (\\(p\\)) und die feste Gebühr (\\(f\\)).`,
      richtig: [`${n1}p + f &= ${k1}`, `${n2}p + f &= ${k2}`],
      falsch: [{ g: [`p + ${n1}f &= ${k1}`, `p + ${n2}f &= ${k2}`], hinweis: 'Die feste Gebühr fällt nur einmal an.' }, { g: [`${n1}p &= ${k1}`, `${n2}p &= ${k2}`], hinweis: 'Die feste Gebühr fehlt.' }],
      namen: ['p', 'f'], werte: [p1, g1], einheiten: [{ wort: `Preis ${je}`, tex: '\\text{ €}' }, { wort: 'feste Gebühr', tex: '\\text{ €}' }],
      loesWeg: ['Ziehe die erste Gleichung von der zweiten ab.', `\\(${n2 - n1}p = ${k2 - k1}\\)`],
    });
  }
  return aufgabe(s, {
    text: `Zwei Anbieter (${wer}): A verlangt ${g1} € ${fest} und ${p1} € ${je}, B ${g2} € ${fest} und ${p2} € ${je}. Bei wie vielen ${xw} (\\(x\\)) kosten beide gleich viel, und wie viel ist das (\\(y\\) in €)?`,
    richtig: [`y &= ${p1}x + ${g1}`, `y &= ${p2}x + ${g2}`],
    falsch: [{ g: [`y &= ${g1}x + ${p1}`, `y &= ${g2}x + ${p2}`], hinweis: 'Der feste Betrag fällt einmal an. Mit \\(x\\) wird der Preis je Einheit multipliziert.' }, { g: [`y &= ${p1}x + ${g2}`, `y &= ${p2}x + ${g1}`], hinweis: 'Fester Betrag und Einzelpreis gehören zum selben Anbieter.' }],
    namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: `Anzahl ${einheit}` }, { wort: 'Kosten', tex: '\\text{ €}' }],
    loesWeg: ['Beide Gleichungen sind nach \\(y\\) aufgelöst: gleichsetzen.', `\\(${p1}x + ${g1} = ${p2}x + ${g2}\\)`],
    zusatz: s === 'mittel' ? vergleich : null,
  });
}

// ---------- Münzen und Scheine ----------
function muenzen(s) {
  const [n1] = namen2();
  if (s === 'schwer') {
    const y = zufall(3, 9), d = zufall(2, 6), x = y + d, S = 5 * x + 10 * y;
    return aufgabe(s, {
      text: `${n1} hat nur 5-€-Scheine und 10-€-Scheine, zusammen ${S} €. Es sind ${d} Fünfer mehr als Zehner. Wie viele 5-€-Scheine (\\(x\\)) und 10-€-Scheine (\\(y\\)) sind es?`,
      richtig: [`5x + 10y &= ${S}`, `x &= y + ${d}`],
      falsch: [{ g: [`5x + 10y &= ${S}`, `y &= x + ${d}`], hinweis: 'Von welcher Sorte gibt es mehr?' }, { g: [`x + y &= ${S}`, `x &= y + ${d}`], hinweis: 'Rechts steht der Geldwert. Dann gehören die Werte der Scheine dazu.' }],
      namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: 'Anzahl 5-€-Scheine' }, { wort: 'Anzahl 10-€-Scheine' }],
      loesWeg: ['Setze die zweite Gleichung in die erste ein.', `\\(5(y + ${d}) + 10y = ${S}\\)`],
    });
  }
  const [wa, wb, na, nb] = s === 'leicht' ? [2, 1, '2-€-Münzen', '1-€-Münzen'] : [2, 0.5, '2-€-Münzen', '50-Cent-Münzen'];
  const x = zufall(3, s === 'leicht' ? 9 : 20), y = zufall(3, s === 'leicht' ? 9 : 20), n = x + y, S = wa * x + wb * y;
  const term = (p, q) => `${p}x + ${q === 1 ? '' : z(q)}y`;
  return aufgabe(s, {
    text: `In der Spardose von ${n1} liegen nur ${na} und ${nb}, zusammen ${n} Stück im Wert von ${Number.isInteger(S) ? S : S.toFixed(2).replace('.', ',')} €. Wie viele ${na} (\\(x\\)) und ${nb} (\\(y\\)) sind es?`,
    richtig: [`x + y &= ${n}`, `${term(wa, wb)} &= ${z(S)}`],
    falsch: [{ g: [`x + y &= ${n}`, `${term(wa, s === 'leicht' ? 2 : 50)} &= ${z(S)}`], hinweis: s === 'leicht' ? 'Prüfe, was jede Münze wert ist.' : 'Einheiten angleichen: 50 Cent sind 0,5 €.' }, { g: [`x + y &= ${z(S)}`, `${term(wa, wb)} &= ${n}`], hinweis: 'Anzahl und Wert vertauscht.' }],
    namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: `Anzahl ${na}` }, { wort: `Anzahl ${nb}` }],
    loesWeg: [`Stelle um: \\(y = ${n} - x\\).`, `\\(${wa}x + ${z(wb)}(${n} - x) = ${z(S)}\\)`],
  });
}

// ---------- Rechteck und Dreieck ----------
function rechteck(s) {
  const b = zufall(3, 12), d = zufall(2, 6);
  if (s === 'schwer') {
    const l = b + d, p = zufall(2, 5), q = zufall(1, 2), D = (l + p) * (b - q) - l * b;
    if (D === 0 || b - q <= 0) return rechteck(s);
    return aufgabe(s, {
      text: `Ein Rechteck ist ${d} cm länger als breit. Verlängert man die Länge um ${p} cm und verkürzt die Breite um ${q} cm, so wird der Flächeninhalt um ${Math.abs(D)} cm² ${D > 0 ? 'größer' : 'kleiner'}. Bestimme Länge \\(l\\) und Breite \\(b\\).`,
      richtig: [`l &= b + ${d}`, `(l + ${p})(b - ${q}) &= l \\cdot b ${D > 0 ? '+' : '-'} ${Math.abs(D)}`],
      falsch: [{ g: [`l &= b + ${d}`, `(l + ${p})(b - ${q}) &= l \\cdot b ${D > 0 ? '-' : '+'} ${Math.abs(D)}`], hinweis: 'Prüfe, ob die neue Fläche größer oder kleiner ist.' }, { g: [`b &= l + ${d}`, `(l + ${p})(b - ${q}) &= l \\cdot b ${D > 0 ? '+' : '-'} ${Math.abs(D)}`], hinweis: 'Die Länge ist die größere Seite.' }],
      namen: ['l', 'b'], werte: [l, b], einheiten: [{ wort: 'Länge', tex: '\\text{ cm}' }, { wort: 'Breite', tex: '\\text{ cm}' }],
      loesWeg: ['Setze \\(l\\) ein und multipliziere aus. Das \\(b^2\\) fällt weg.', `\\((b + ${d + p})(b - ${q}) = (b + ${d}) \\cdot b ${D > 0 ? '+' : '-'} ${Math.abs(D)}\\)`],
    });
  }
  const f = s === 'leicht' ? 1 : wahl([2, 3]), l = f * b + d, U = 2 * (l + b), dreieck = wahl([true, false]);
  if (dreieck && s === 'mittel') {
    const c = zufall(3, 10), sch = c + d, Ud = c + 2 * sch;
    return aufgabe(s, {
      text: `Ein gleichschenkliges Dreieck hat den Umfang ${Ud} cm. Jeder Schenkel (\\(s\\)) ist ${d} cm länger als die Basis (\\(c\\)).`,
      richtig: [`c + 2s &= ${Ud}`, `s &= c + ${d}`],
      falsch: [{ g: [`c + s &= ${Ud}`, `s &= c + ${d}`], hinweis: 'Es gibt zwei Schenkel.' }, { g: [`c + 2s &= ${Ud}`, `c &= s + ${d}`], hinweis: 'Die Schenkel sind länger als die Basis.' }],
      namen: ['s', 'c'], werte: [sch, c], einheiten: [{ wort: 'Schenkel', tex: '\\text{ cm}' }, { wort: 'Basis', tex: '\\text{ cm}' }],
      loesWeg: ['Setze die zweite Gleichung in die erste ein.', `\\(c + 2(c + ${d}) = ${Ud}\\)`],
    });
  }
  const wort = f === 1 ? `um ${d} cm größer als die Breite` : `um ${d} cm größer als das ${f === 2 ? 'Doppelte' : 'Dreifache'} der Breite`;
  return aufgabe(s, {
    text: `Ein Rechteck hat den Umfang ${U} cm. Die Länge \\(l\\) ist ${wort} \\(b\\).`,
    richtig: [`2l + 2b &= ${U}`, `l &= ${f === 1 ? '' : f}b + ${d}`],
    falsch: [{ g: [`l + b &= ${U}`, `l &= ${f === 1 ? '' : f}b + ${d}`], hinweis: 'Der Umfang enthält jede Seite zweimal.' }, { g: [`2l + 2b &= ${U}`, `b &= ${f === 1 ? '' : f}l + ${d}`], hinweis: 'Die Länge ist die größere Seite.' }],
    namen: ['l', 'b'], werte: [l, b], einheiten: [{ wort: 'Länge', tex: '\\text{ cm}' }, { wort: 'Breite', tex: '\\text{ cm}' }],
    loesWeg: ['Setze die zweite Gleichung in die erste ein.', `\\(2(${f === 1 ? '' : f}b + ${d}) + 2b = ${U}\\)`],
    zusatz: s === 'mittel' ? frage('Flächeninhalt', 'Wie groß ist der Flächeninhalt?', 'A =', l * b, ['Länge mal Breite.'], `\\(${l} \\cdot ${b} = ${l * b}\\)`, '\\text{ cm}^2') : null,
  });
}

// ---------- Boot und Strömung / Flugzeug und Wind ----------
function boot(s) {
  const flug = wahl([true, false]);
  const [fz, stroem, mit, gegen] = flug ? ['Flugzeug', 'Wind', 'mit Rückenwind', 'gegen den Wind'] : ['Boot', 'Strömung', 'flussabwärts', 'flussaufwärts'];
  const v = flug ? zufall(20, 40) * 10 : zufall(8, 20), w = flug ? wahl([20, 30, 40, 50]) : zufall(1, 4);
  const e = [{ wort: `Geschwindigkeit des ${flug ? 'Flugzeugs ohne Wind' : 'Bootes in ruhigem Wasser'}`, tex: '\\,\\tfrac{\\text{km}}{\\text{h}}' }, { wort: `Geschwindigkeit ${flug ? 'des Windes' : 'der Strömung'}`, tex: '\\,\\tfrac{\\text{km}}{\\text{h}}' }];
  if (s === 'leicht') return aufgabe(s, {
    text: `Ein ${fz} ist ${mit} ${v + w} km/h schnell und ${gegen} nur ${v - w} km/h. Bestimme \\(v\\) (${fz} ohne Einfluss) und \\(w\\) (${stroem}).`,
    richtig: [`v + w &= ${v + w}`, `v - w &= ${v - w}`],
    falsch: [{ g: [`v - w &= ${v + w}`, `v + w &= ${v - w}`], hinweis: `${mit} ist man schneller: \\(v + w\\).` }, { g: [`v + w &= ${v + w}`, `w - v &= ${v - w}`], hinweis: `${gegen} wird von \\(v\\) etwas abgezogen.` }],
    namen: ['v', 'w'], werte: [v, w], einheiten: e, loesWeg: ['Addiere die beiden Gleichungen.', `\\(2v = ${2 * v}\\)`],
  });
  const d1 = v + w, d2 = v - w, strecke = (d1 * d2) / g(d1, d2) * (s === 'schwer' ? 1 : 1);
  if (strecke > (flug ? 6000 : 240)) return boot(s);
  const t1 = strecke / d1, t2 = strecke / d2;
  if (s === 'schwer') {
    const h1 = 2, h2 = 3, s1 = h1 * d1, s2 = h2 * d2;
    return aufgabe(s, {
      text: `Ein ${fz} legt ${mit} in ${h1} Stunden ${s1} km zurück. ${gegen[0].toUpperCase()}${gegen.slice(1)} schafft es in ${h2} Stunden ${s2} km. Bestimme \\(v\\) (${fz} ohne Einfluss) und \\(w\\) (${stroem}).`,
      richtig: [`2(v + w) &= ${s1}`, `3(v - w) &= ${s2}`],
      falsch: [{ g: [`2(v - w) &= ${s1}`, `3(v + w) &= ${s2}`], hinweis: `${mit} ist man schneller: \\(v + w\\).` }, { g: [`2v + w &= ${s1}`, `3v - w &= ${s2}`], hinweis: `${flug ? 'Der Wind wirkt' : 'Die Strömung wirkt'} die ganze Zeit: Klammer setzen.` }],
      namen: ['v', 'w'], werte: [v, w], einheiten: e, loesWeg: ['Teile jede Gleichung durch die Zahl vor der Klammer.', `\\(v + w = ${d1},\\quad v - w = ${d2}\\)`],
    });
  }
  return aufgabe(s, {
    text: `Ein ${fz} braucht für ${strecke} km ${mit} ${t1} h und für dieselbe Strecke ${gegen} ${t2} h. Bestimme \\(v\\) (${fz} ohne Einfluss) und \\(w\\) (${stroem}).`,
    richtig: [`(v + w) \\cdot ${t1} &= ${strecke}`, `(v - w) \\cdot ${t2} &= ${strecke}`],
    falsch: [{ g: [`(v - w) \\cdot ${t1} &= ${strecke}`, `(v + w) \\cdot ${t2} &= ${strecke}`], hinweis: `${mit} ist man schneller: \\(v + w\\).` }, { g: [`(v + w) \\cdot ${t1} &= ${strecke}`, `(v + w) \\cdot ${t2} &= ${strecke}`], hinweis: `${gegen} wird abgezogen: \\(v - w\\).` }],
    namen: ['v', 'w'], werte: [v, w], einheiten: e, loesWeg: ['Teile beide Gleichungen durch die Zeit.', `\\(v + w = ${d1},\\quad v - w = ${d2}\\)`],
  });
}

// ---------- Mischungen ----------
function mischung(s) {
  if (s === 'leicht') {
    const [a, b, pa, pb] = wahl([['Nüsse', 'Rosinen', 12, 8], ['Gummibärchen', 'Lakritz', 7, 9], ['Erdbeertee', 'Minztee', 24, 18]]);
    const x = zufall(2, 8), y = zufall(2, 8), n = x + y, K = pa * x + pb * y;
    return aufgabe(s, {
      text: `${a} kosten ${pa} € je Kilogramm, ${b} ${pb} € je Kilogramm. Eine Mischung von ${n} kg kostet insgesamt ${K} €. Wie viel kg ${a} (\\(x\\)) und ${b} (\\(y\\)) sind darin?`.replace(/tee kosten/, 'tee kostet'),
      richtig: [`x + y &= ${n}`, `${pa}x + ${pb}y &= ${K}`],
      falsch: [{ g: [`x + y &= ${K}`, `${pa}x + ${pb}y &= ${n}`], hinweis: 'Masse und Preis vertauscht.' }, { g: [`x + y &= ${n}`, `${pb}x + ${pa}y &= ${K}`], hinweis: 'Die Preise gehören zur richtigen Sorte.' }],
      namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: `kg ${a}`, tex: '\\text{ kg}' }, { wort: `kg ${b}`, tex: '\\text{ kg}' }],
      loesWeg: [`Stelle um: \\(y = ${n} - x\\).`, `\\(${pa}x + ${pb}(${n} - x) = ${K}\\)`],
    });
  }
  if (s === 'mittel') {
    const [p1, p2, p] = wahl([[20, 50, 30], [10, 40, 20], [20, 60, 30], [30, 70, 40], [10, 50, 30], [40, 100, 55]]);
    const m = ((p2 - p1) / g(p2 - p1, p2 - p)) * wahl([1, 2, 3]) * (p2 - p1 <= 30 ? 2 : 1), x = (m * (p2 - p)) / (p2 - p1), y = m - x;
    const saft = p2 === 100 ? 'reinem Saft (100 %)' : `Saft mit ${p2} % Fruchtanteil`;
    return aufgabe(s, {
      text: `Aus Saft mit ${p1} % Fruchtanteil und ${saft} sollen ${m} Liter Getränk mit ${p} % Fruchtanteil gemischt werden. Wie viele Liter braucht man von jeder Sorte (\\(x\\): ${p1} %, \\(y\\): ${p2} %)?`,
      richtig: [`x + y &= ${m}`, `${z(p1 / 100)}x + ${z(p2 / 100)}y &= ${z((p * m) / 100)}`],
      falsch: [{ g: [`x + y &= ${m}`, `${z(p1 / 100)}x + ${z(p2 / 100)}y &= ${z(p / 100)}`], hinweis: `Rechts steht die Fruchtmenge der ganzen Mischung: \\(${z(p / 100)} \\cdot ${m}\\).` }, { g: [`x + y &= ${z((p * m) / 100)}`, `${z(p1 / 100)}x + ${z(p2 / 100)}y &= ${m}`], hinweis: 'Die Litermengen ergeben zusammen die ganze Mischung.' }],
      namen: ['x', 'y'], werte: [x, y], einheiten: [{ wort: `Liter ${p1}-%-Saft`, tex: '\\text{ l}' }, { wort: `Liter ${p2}-%-Saft`, tex: '\\text{ l}' }],
      loesWeg: [`Stelle um: \\(x = ${m} - y\\).`, `\\(${z(p1 / 100)}(${m} - y) + ${z(p2 / 100)}y = ${z((p * m) / 100)}\\)`],
    });
  }
  const p = wahl([5, 10, 15, 20, 25, 30]), q = p + wahl([20, 24, 32, 40]);
  const m1 = (p * 1 + q * 3) / 4, m2 = (p * 3 + q * 1) / 4;
  return aufgabe(s, {
    text: `Zwei Salzlösungen haben unbekannte Salzgehalte. Mischt man 1 l der ersten mit 3 l der zweiten, erhält man ${tx(m1)} %. Mischt man 3 l der ersten mit 1 l der zweiten, sind es ${tx(m2)} %. Welchen Salzgehalt haben die erste (\\(x\\) in %) und die zweite Lösung (\\(y\\) in %)?`,
    richtig: [`x + 3y &= 4 \\cdot ${z(m1)}`, `3x + y &= 4 \\cdot ${z(m2)}`],
    falsch: [{ g: [`x + 3y &= ${z(m1)}`, `3x + y &= ${z(m2)}`], hinweis: 'Die Mischung hat 4 Liter. Rechts steht die Salzmenge in allen 4 Litern.' }, { g: [`3x + y &= 4 \\cdot ${z(m1)}`, `x + 3y &= 4 \\cdot ${z(m2)}`], hinweis: 'Ordne die Liter der richtigen Lösung zu.' }],
    namen: ['x', 'y'], werte: [p, q], einheiten: [{ wort: 'Salzgehalt der ersten Lösung', tex: '\\,\\%' }, { wort: 'Salzgehalt der zweiten Lösung', tex: '\\,\\%' }],
    loesWeg: ['Multipliziere eine Gleichung mit 3 und subtrahiere.', `\\(x + 3y = ${z(4 * m1)},\\quad 3x + y = ${z(4 * m2)}\\)`],
  });
}

const ARTG = { tiere, zahlen, eintritt, tarif, muenzen, rechteck, boot, mischung };
const VORRAT = { leicht: [tiere, zahlen, eintritt, muenzen], mittel: [tiere, zahlen, eintritt, tarif, muenzen, rechteck], schwer: [rechteck, boot, mischung, tarif, zahlen, muenzen] };
export const arten = [
  { id: 'tiere', titel: 'Tiere und Fahrzeuge' }, { id: 'zahlen', titel: 'Zahlenrätsel' }, { id: 'eintritt', titel: 'Eintrittspreise' }, { id: 'tarif', titel: 'Tarife vergleichen' },
  { id: 'muenzen', titel: 'Münzen und Scheine' }, { id: 'rechteck', titel: 'Rechteck und Dreieck' }, { id: 'boot', titel: 'Strömung und Wind' }, { id: 'mischung', titel: 'Mischungen' },
];
export const neueAufgabe = (stufe, art) => {
  if (art === 'mix') art = wahl(arten).id;
  const f = ARTG[art] || wahl(VORRAT[stufe] || VORRAT.mittel);
  return f(stufe || 'mittel');
};

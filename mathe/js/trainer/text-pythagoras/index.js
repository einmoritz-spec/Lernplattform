// Textaufgaben: Satz des Pythagoras im Alltag – Leiter, Dach, Diagonale, Umweg, Sichtweite

import { wahl, zufall, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { nt, nk, sachSchritt as Z } from '../koerper/teil.js';
import * as B from '../pythagoras/bilder.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const summe = [(a, b) => a + b, 'Erst quadrieren, dann addieren, dann die Wurzel ziehen.'];
const fw = (f, a, b) => [f[0](a, b), f[1]];
const hyp = ({ titel: t, frage, sym, einheit, a, b, tipps }) => Z({ titel: t, frage, sym, einheit, soll: Math.hypot(a, b), weg: `\\sqrt{${nt(a)}^2 + ${nt(b)}^2}`, tipps, falsch: [fw(summe, a, b), [a * a + b * b, 'Noch die Wurzel ziehen.']] });
const kat = ({ titel: t, frage, sym, einheit, c, a, tipps }) => Z({ titel: t, frage, sym, einheit, soll: Math.sqrt(c * c - a * a), weg: `\\sqrt{${nt(c)}^2 - ${nt(a)}^2}`, tipps, falsch: [[Math.hypot(c, a), 'Die gesuchte Strecke ist eine Kathete: subtrahiere.'], [c - a, 'Erst quadrieren, dann subtrahieren.']] });

// ---------- Leiter und Seil ----------
function leiter(stufe) {
  const [wer, ding, ziel] = wahl([['Frau Berger', 'eine Leiter', 'ein Fenster'], ['Der Maler Okan', 'eine Leiter', 'die Dachrinne'], ['Die Feuerwehr', 'eine Drehleiter', 'einen Balkon']]);
  const l = ding === 'eine Drehleiter' ? wahl([18, 23, 30]) : wahl([4, 5, 6, 7, 8]);
  const a = +(l * wahl([0.25, 0.3, 0.35])).toFixed(1), h = Math.sqrt(l * l - a * a);
  const bild = (th, ta, tl) => B.leiter({ a, h, th, ta, tl });
  if (stufe === 'leicht') {
    return { text: `${wer} lehnt ${ding} der Länge ${l} m an eine senkrechte Wand. Der Fuß steht ${nk(a)} m von der Wand entfernt.${bild('h = ?', `${nk(a)} m`, `${l} m`)}`, teile: [
      kat({ titel: 'Höhe an der Wand', frage: 'Wie hoch reicht die Leiter?', sym: 'h', einheit: 'm', c: l, a, tipps: ['Wand, Boden und Leiter bilden ein rechtwinkliges Dreieck. Die Leiter ist die Hypotenuse.', `\\(h^2 = ${l}^2 - ${nt(a)}^2\\)`] })] };
  }
  if (stufe === 'mittel') {
    const hz = +(h - wahl([0.3, 0.5, 0.8])).toFixed(1), lz = Math.hypot(hz, a);
    return { text: `${wer} will mit ${ding.replace('eine', 'einer')} genau ${ziel} in ${nk(hz)} m Höhe erreichen. Der Fuß muss wegen eines Beets ${nk(a)} m von der Wand entfernt stehen.${B.leiter({ a, h: hz, th: `${nk(hz)} m`, ta: `${nk(a)} m`, tl: 'l = ?' })}`, teile: [
      hyp({ titel: 'Leiterlänge', frage: 'Wie lang muss die Leiter mindestens sein?', sym: 'l', einheit: 'm', a, b: hz, tipps: ['Gesucht ist die Hypotenuse.', '\\(l^2 = a^2 + h^2\\)'] })] };
  }
  const weg = wahl([0.5, 0.8, 1]), a2 = +(a + weg).toFixed(1), h2 = Math.sqrt(l * l - a2 * a2);
  return { text: `${wer} lehnt ${ding} der Länge ${l} m an eine Wand, der Fuß ist ${nk(a)} m von der Wand entfernt. Dann rutscht der Fuß ${nk(weg)} m weiter nach außen.${bild('h', `${nk(a)} m`, `${l} m`)}`, teile: [
    kat({ titel: 'Höhe vorher', frage: 'Wie hoch reichte die Leiter vorher?', sym: 'h_1', einheit: 'm', c: l, a, tipps: ['Die Leiter ist die Hypotenuse.', `\\(h_1^2 = ${l}^2 - ${nt(a)}^2\\)`] }),
    Z({ titel: 'Abrutschen', frage: 'Um wie viel rutscht die obere Spitze nach unten?', sym: '\\Delta h', einheit: 'm', soll: h - h2, weg: `${nt(h)} - \\sqrt{${l}^2 - ${nt(a2)}^2}`, tipps: ['Berechne die neue Höhe. Die Leiter bleibt gleich lang.', 'Neuer Abstand unten: alter Abstand plus die Rutschstrecke.'], falsch: [[weg, 'Oben rutscht die Leiter nicht um dieselbe Strecke wie unten.'], [h2, 'Das ist die neue Höhe. Gesucht ist der Unterschied.']] }),
  ] };
}
function seil(stufe) {
  const h = wahl([6, 8, 9, 12]), a = wahl([3.5, 4, 5, 6, 7]);
  const l = Math.hypot(h, a);
  const ding = wahl([['Ein Sendemast', 'Drahtseil'], ['Ein Zirkuszeltmast', 'Halteseil'], ['Ein Fahnenmast', 'Spannseil']]);
  const bild = (th, ta, tl) => B.mast({ h, a, th, ta, tl });
  if (stufe === 'leicht') return { text: `${ding[0]} wird mit einem ${ding[1]} gesichert. Es ist in ${h} m Höhe befestigt und ${nk(a)} m vom Mast entfernt im Boden verankert.${bild(`${h} m`, `${nk(a)} m`, 's = ?')}`, teile: [hyp({ titel: 'Seillänge', frage: 'Wie lang ist das Seil?', sym: 's', einheit: 'm', a: h, b: a, tipps: ['Mast und Boden stehen senkrecht aufeinander.', '\\(s^2 = h^2 + a^2\\)'] })] };
  if (stufe === 'mittel') {
    const n = wahl([3, 4]), zugabe = 0.5;
    return { text: `${ding[0]} wird mit ${n} gleich langen Seilen gesichert. Sie sind in ${h} m Höhe befestigt und jeweils ${nk(a)} m vom Mast entfernt verankert. Für die Knoten braucht man je Seil ${nk(zugabe)} m zusätzlich.${bild(`${h} m`, `${nk(a)} m`, 's')}`, teile: [
      hyp({ titel: 'Ein Seil', frage: 'Wie lang ist ein Seil ohne Knoten?', sym: 's', einheit: 'm', a: h, b: a, tipps: ['Rechtwinkliges Dreieck aus Mast, Boden und Seil.', '\\(s^2 = h^2 + a^2\\)'] }),
      Z({ titel: 'Gesamtbedarf', frage: 'Wie viel Seil braucht man insgesamt?', sym: 'L', einheit: 'm', soll: n * (l + zugabe), weg: `${n} \\cdot (${nt(l)} + ${nt(zugabe)})`, tipps: ['Erst die Zugabe zu einem Seil, dann mal die Anzahl.'], falsch: [[n * l, 'Die Zugabe für die Knoten fehlt.']] }),
    ] };
  }
  const rest = +(l + wahl([1, 2, 3])).toFixed(0), a2 = Math.sqrt(rest * rest - h * h);
  return { text: `${ding[0]} ist mit einem Seil in ${h} m Höhe gesichert, der Anker liegt ${nk(a)} m vom Mast entfernt. Das Seil wird durch ein ${rest} m langes ersetzt, das an derselben Stelle am Mast befestigt wird.${bild(`${h} m`, `${nk(a)} m`, '')}`, teile: [
    kat({ titel: 'Neuer Ankerabstand', frage: 'Wie weit vom Mast muss der neue Anker liegen, damit das Seil gespannt ist?', sym: 'a_2', einheit: 'm', c: rest, a: h, tipps: ['Jetzt ist das Seil die bekannte Hypotenuse.', `\\(a_2^2 = ${rest}^2 - ${h}^2\\)`] }),
    Z({ titel: 'Verschieben', frage: 'Um wie viel muss der Anker versetzt werden?', sym: '\\Delta a', einheit: 'm', soll: a2 - a, weg: `${nt(a2)} - ${nt(a)}`, tipps: ['Vergleiche den neuen mit dem alten Abstand.'] }),
  ] };
}

// ---------- Dach ----------
// (halbe Breite, Höhe, Sparrenlänge)
const DACH = [[4, 3, 5], [3, 4, 5], [6, 2.5, 6.5], [4.5, 6, 7.5], [6, 4.5, 7.5], [4.8, 2, 5.2], [3.6, 1.5, 3.9]];
function dach(stufe) {
  const [hb, h, s] = wahl(DACH), b = 2 * hb, haus = wahl(['Ein Haus', 'Eine Scheune', 'Eine Garage', 'Ein Gartenhaus']);
    if (stufe === 'leicht') return { text: `${haus} hat ein symmetrisches Satteldach. Es ist ${nk(b)} m breit und ${nk(h)} m hoch.${B.haus({ b, h, tb: `${nk(b)} m`, th: `${nk(h)} m`, ts: 's = ?' })}`, teile: [hyp({ titel: 'Dachsparren', frage: 'Wie lang ist ein Sparren (vom First bis zur Traufe)?', sym: 's', einheit: 'm', a: hb, b: h, tipps: ['Die Höhe teilt das Giebeldreieck in zwei rechtwinklige Dreiecke.', 'Die waagrechte Kathete ist die halbe Breite.'] })] };
  if (stufe === 'mittel') return { text: `${haus} hat ein symmetrisches Satteldach. Es ist ${nk(b)} m breit, jeder Sparren ist vom First bis zur Traufe ${nk(s)} m lang.${B.haus({ b, h, tb: `${nk(b)} m`, th: 'h = ?', ts: `${nk(s)} m` })}`, teile: [
    kat({ titel: 'Dachhöhe', frage: 'Wie hoch ist das Dach?', sym: 'h', einheit: 'm', c: s, a: hb, tipps: ['Der Sparren ist die Hypotenuse.', `Die andere Kathete ist \\(${nt(hb)}\\) m.`] }),
    Z({ titel: 'Giebelfläche', frage: 'Wie groß ist das Giebeldreieck?', sym: 'A', einheit: 'm^2', soll: (b * h) / 2, weg: `\\tfrac12 \\cdot ${nt(b)} \\cdot ${nt(h)}`, tipps: ['Grundseite mal Höhe durch 2.'], falsch: [[b * h, 'Ein Dreieck ist halb so groß wie das Rechteck.']] }),
  ] };
  const ue = wahl([0.4, 0.5, 0.6]), l = wahl([8, 9, 10, 12]);
  return { text: `${haus} hat ein symmetrisches Satteldach: ${nk(b)} m breit, ${nk(h)} m hoch, ${l} m lang. Jeder Sparren steht unten ${nk(ue)} m über die Wand hinaus.${B.haus({ b, h, tb: `${nk(b)} m`, th: `${nk(h)} m` })}`, teile: [
    Z({ titel: 'Sparren mit Überstand', frage: 'Wie lang muss ein Sparren insgesamt sein?', sym: 's', einheit: 'm', soll: s + ue, weg: `\\sqrt{${nt(hb)}^2 + ${nt(h)}^2} + ${nt(ue)}`, tipps: ['Erst die schräge Länge bis zur Wand mit Pythagoras.', 'Dann den Überstand addieren.'], falsch: [[s, 'Der Überstand fehlt noch.']] }),
    Z({ titel: 'Dachfläche', frage: 'Wie groß sind beide Dachseiten zusammen?', sym: 'A', einheit: 'm^2', soll: 2 * (s + ue) * l, weg: `2 \\cdot ${nt(s + ue)} \\cdot ${l}`, tipps: ['Jede Dachseite ist ein Rechteck: Sparrenlänge mal Hauslänge.'], falsch: [[(s + ue) * l, 'Das Dach hat zwei Seiten.']] }),
  ] };
}

// ---------- Diagonale ----------
function bildschirm(stufe) {
  const [ding, b, h] = wahl([['Ein Fernseher', 88, 50], ['Ein Laptopbildschirm', 34, 19], ['Ein Tablet', 24, 17], ['Ein Monitor', 60, 34], ['Eine Leinwand', 240, 180]]);
  const dd = Math.hypot(b, h);
  if (stufe === 'leicht') return { text: `${ding} ist ${b} cm breit und ${h} cm hoch.${B.rechteck({ a: b, b: h, ta: `${b} cm`, tb: `${h} cm`, td: 'd = ?' })}`, teile: [hyp({ titel: 'Diagonale', frage: 'Wie lang ist die Diagonale?', sym: 'd', einheit: 'cm', a: b, b: h, tipps: ['Die Diagonale bildet mit Breite und Höhe ein rechtwinkliges Dreieck.', '\\(d^2 = b^2 + h^2\\)'] })] };
  const zoll = wahl([32, 43, 50, 55, 65]), dia = zoll * 2.54, br = Math.round(dia * 16 / Math.hypot(16, 9)), ho = Math.sqrt(dia * dia - br * br);
  if (stufe === 'mittel') return { text: `Ein Fernseher hat eine Diagonale von ${zoll} Zoll (1 Zoll = 2,54 cm) und ist ${br} cm breit.${B.rechteck({ a: br, b: ho, ta: `${br} cm`, tb: 'h = ?', td: `${zoll} Zoll` })}`, teile: [
    Z({ titel: 'Diagonale in cm', frage: 'Wie lang ist die Diagonale in Zentimetern?', sym: 'd', einheit: 'cm', soll: dia, weg: `${zoll} \\cdot 2{,}54`, tipps: ['Zoll mal 2,54.'] }),
    kat({ titel: 'Höhe', frage: 'Wie hoch ist der Bildschirm?', sym: 'h', einheit: 'cm', c: +dia.toFixed(2), a: br, tipps: ['Die Diagonale ist die Hypotenuse.', '\\(h^2 = d^2 - b^2\\)'] }),
  ] };
  const tb = wahl([80, 90, 100]), th = wahl([195, 200, 205]), diag = Math.hypot(tb, th);
  const platte = Math.floor(diag) - wahl([2, 5, 10]);
  return { text: `Eine große, dünne Tischplatte soll durch eine Tür getragen werden, die ${tb} cm breit und ${th} cm hoch ist. Die Platte ist ${platte} cm breit und viel länger.${B.rechteck({ a: tb, b: th, ta: `${tb} cm`, tb: `${th} cm`, td: 'd' })}`, teile: [
    hyp({ titel: 'Türdiagonale', frage: 'Wie lang ist die Diagonale der Türöffnung?', sym: 'd', einheit: 'cm', a: tb, b: th, tipps: ['Schräg ist in der Tür am meisten Platz.', '\\(d^2 = b^2 + h^2\\)'] }),
    Z({ titel: 'Spielraum', frage: 'Um wie viel ist die Diagonale länger als die Breite der Platte?', sym: 'x', einheit: 'cm', soll: diag - platte, weg: `${nt(diag)} - ${platte}`, tipps: ['Diagonale minus Plattenbreite.'] }),
  ] };
}
function pflanze(stufe) {
  const [a, b, c] = wahl([[20, 30, 40], [12, 16, 15], [30, 40, 60], [15, 20, 30], [24, 32, 50], [25, 35, 20]]);
  const ding = wahl([['eine Schachtel', 'ein Stab'], ['ein Karton', 'ein Besenstiel'], ['eine Kiste', 'eine Gardinenstange']]);
  const f = Math.hypot(a, b), r = Math.hypot(a, b, c);
  const text = `Gegeben ist ${ding[0]} mit ${b} cm Länge, ${a} cm Breite und ${c} cm Höhe.`;
  const skizze = B.rechteck({ a: b, b: a, ta: `${b} cm`, tb: `${a} cm`, td: 'f', label: 'Boden mit Diagonale' });
  if (stufe === 'leicht') return { text: text + skizze, teile: [hyp({ titel: 'Auf dem Boden', frage: `Wie lang darf ${ding[1]} höchstens sein, um flach auf den Boden zu passen?`, sym: 'f', einheit: 'cm', a: b, b: a, tipps: ['Am meisten Platz ist entlang der Diagonale des Bodens.'] })] };
  const raum = Z({ titel: 'Schräg durch den Raum', frage: `Wie lang darf ${ding[1]} höchstens sein, wenn ${ding[1].startsWith('ein ') ? 'er' : 'sie'} schräg durch den ganzen Quader geht?`, sym: 'd', einheit: 'cm', soll: r, weg: `\\sqrt{${b}^2 + ${a}^2 + ${c}^2}`, tipps: ['Die Raumdiagonale ist die längste Strecke im Quader.', 'Pythagoras zweimal: erst Boden, dann mit der Höhe.'], falsch: [[f, 'Das ist nur die Bodendiagonale.']] });
  if (stufe === 'mittel') return { text: text + skizze, teile: [hyp({ titel: 'Bodendiagonale', frage: 'Wie lang ist die Diagonale des Bodens?', sym: 'f', einheit: 'cm', a: b, b: a, tipps: ['\\(f^2 = l^2 + b^2\\)'] }), raum] };
  const lang = Math.ceil(r) + zufall(3, 12);
  return { text: `${text} Ein dünner Stab ist ${lang} cm lang und wird so hineingestellt, dass er so wenig wie möglich herausragt.${skizze}`, teile: [raum, Z({ titel: 'Überstand', frage: 'Wie weit ragt der Stab mindestens heraus?', sym: 'x', einheit: 'cm', soll: lang - r, weg: `${lang} - ${nt(r)}`, tipps: ['Stablänge minus die längste Strecke im Quader.'], falsch: [[lang - f, 'Schräg durch den Raum passt mehr als flach auf dem Boden.']] })] };
}

// ---------- Umweg und Abkürzung ----------
function abkuerzung(stufe) {
  const [wer, wo] = wahl([['Paul', 'eine Wiese'], ['Nele', 'einen Schulhof'], ['Amir', 'einen Parkplatz'], ['Lotta', 'eine Liegewiese']]);
  const a = 10 * zufall(4, 12), b = 10 * zufall(3, 9), diag = Math.hypot(a, b), spar = a + b - diag;
  const bild = B.weg({ a, b, ta: `${a} m`, tb: `${b} m`, td: 'd' });
  const text = `${wer} will von A nach B, zwei gegenüberliegenden Ecken von ${wo.replace('eine ', 'einer ').replace('einen ', 'einem ')}. Der Weg außen herum ist erst ${a} m und dann ${b} m lang. Quer hinüber geht es geradeaus.${bild}`;
  const q = hyp({ titel: 'Abkürzung', frage: 'Wie lang ist der direkte Weg?', sym: 'd', einheit: 'm', a, b, tipps: ['Die beiden Außenwege stehen senkrecht aufeinander.', '\\(d^2 = a^2 + b^2\\)'] });
  if (stufe === 'leicht') return { text, teile: [q] };
  const s = Z({ titel: 'Ersparnis', frage: 'Wie viele Meter spart man?', sym: 'e', einheit: 'm', soll: spar, weg: `${a} + ${b} - ${nt(diag)}`, tipps: ['Außenweg minus direkter Weg.'] });
  if (stufe === 'mittel') return { text, teile: [q, s] };
  return { text, teile: [q, Z({ titel: 'Ersparnis in Prozent', frage: 'Um wie viel Prozent ist der direkte Weg kürzer als der Weg außen herum?', sym: 'p', einheit: '%', soll: (spar / (a + b)) * 100, weg: `\\frac{${nt(spar)}}{${a + b}} \\cdot 100`, tipps: ['Grundwert ist der lange Weg.', 'Ersparnis durch Außenweg, mal 100.'], falsch: [[(spar / diag) * 100, 'Der Grundwert ist der Weg außen herum.']] })] };
}
function schiff(stufe) {
  const [p, q] = wahl([[9, 12], [12, 16], [8, 15], [7, 24], [10, 24], [6, 11], [14, 9]]);
  const wer = wahl(['Ein Schiff', 'Eine Fähre', 'Ein Segelboot']);
  const e = Math.hypot(p, q), bild = B.weg({ a: p, b: q, ta: `${p} km`, tb: `${q} km`, td: 'x', namen: ['H', 'Z'], label: 'Fahrt erst nach Osten, dann nach Norden' });
  const text = `${wer} fährt vom Hafen H aus ${p} km nach Osten und danach ${q} km nach Norden bis Z.${bild}`;
  const q1 = hyp({ titel: 'Luftlinie', frage: 'Wie weit ist Z in Luftlinie vom Hafen entfernt?', sym: 'x', einheit: 'km', a: p, b: q, tipps: ['Osten und Norden stehen senkrecht aufeinander.'] });
  if (stufe === 'leicht') return { text, teile: [q1] };
  const v = wahl([12, 15, 18, 20]);
  if (stufe === 'mittel') return { text: `${text}Zurück geht es auf direktem Weg mit ${v} km/h.`, teile: [q1, Z({ titel: 'Rückfahrt', frage: 'Wie viele Minuten dauert die Rückfahrt?', sym: 't', einheit: 'min', soll: (e / v) * 60, weg: `\\frac{${nt(e)}}{${v}} \\cdot 60`, tipps: ['Zeit = Weg durch Geschwindigkeit.', 'Von Stunden in Minuten: mal 60.'] })] };
  return { text: `${text}Hin und zurück fährt es mit ${v} km/h: hin auf dem beschriebenen Weg, zurück geradeaus.`, teile: [q1, Z({ titel: 'Fahrzeit', frage: 'Wie viele Stunden dauert die ganze Fahrt?', sym: 't', einheit: 'h', soll: (p + q + e) / v, weg: `\\frac{${p} + ${q} + ${nt(e)}}{${v}}`, tipps: ['Addiere alle drei Strecken.', 'Dann durch die Geschwindigkeit teilen.'], falsch: [[(2 * (p + q)) / v, 'Zurück fährt es auf der Luftlinie.']] })] };
}

// ---------- Sichtweite ----------
const RE = 6370000;
function sichtweite(stufe) {
  const [ort, hs] = wahl([['einem Leuchtturm', [20, 30, 45, 60]], ['einem Aussichtsturm', [25, 40, 50]], ['dem Mastkorb eines Segelschiffs', [15, 24, 35]], ['einem Berg an der Küste', [300, 500, 800]], ['einem Kran', [70, 90]]]);
  const h = wahl(hs), s = Math.sqrt((RE + h) ** 2 - RE ** 2) / 1000;
  const info = 'Die Erde ist eine Kugel mit dem Radius \\(R = 6370\\) km. Die Sichtlinie zum Horizont berührt die Erde und steht dort senkrecht auf dem Radius.';
  const bild = B.sicht({ th: 'h' });
  const weit = Z({ titel: 'Sichtweite', frage: 'Wie weit ist der Horizont entfernt (in km)?', sym: 's', einheit: 'km', soll: s, weg: `\\sqrt{(6370 + ${nt(h / 1000, 3)})^2 - 6370^2}`, tipps: ['Der rechte Winkel liegt am Horizont. Die Hypotenuse geht vom Erdmittelpunkt zum Auge.', 'Rechne alles in km: \\(s^2 = (R + h)^2 - R^2\\).'], falsch: [[Math.sqrt((6370 + h) ** 2 - 6370 ** 2), 'Die Höhe ist in Metern gegeben. Rechne sie in km um.']] });
  if (stufe === 'leicht') return { text: `${info} Du schaust von ${ort} aus, deine Augen sind ${h} m über dem Meer.${bild}`, teile: [weit] };
  if (stufe === 'mittel') return { text: `${info} Von ${ort} aus (Augenhöhe ${h} m über dem Meer) schaut man aufs Wasser. Ein zweiter Beobachter steht am Strand, seine Augen sind 2 m über dem Meer.${bild}`, teile: [weit, Z({ titel: 'Vom Strand aus', frage: 'Wie weit ist der Horizont für den zweiten Beobachter (in km)?', sym: 's_2', einheit: 'km', soll: Math.sqrt((RE + 2) ** 2 - RE ** 2) / 1000, weg: '\\sqrt{6370{,}002^2 - 6370^2}', tipps: ['Gleiche Rechnung mit \\(h = 0{,}002\\) km.'] })] };
  const h2 = wahl([10, 20, 30]), s2 = Math.sqrt((RE + h2) ** 2 - RE ** 2) / 1000;
  return { text: `${info} Von ${ort} aus (${h} m über dem Meer) sucht man ein Schiff, dessen Mastspitze ${h2} m über dem Wasser liegt.${bild}`, teile: [weit, Z({ titel: 'Größte Entfernung', frage: 'Bis zu welcher Entfernung kann man die Mastspitze gerade noch sehen (in km)?', sym: 'd', einheit: 'km', soll: s + s2, weg: `${nt(s)} + \\sqrt{(6370 + ${nt(h2 / 1000, 3)})^2 - 6370^2}`, tipps: ['Die Sichtlinie berührt das Meer dazwischen.', 'Addiere die Horizontweite von oben und die der Mastspitze.'], falsch: [[s, 'Die Mastspitze ragt noch über den Horizont hinaus.']] })] };
}

const G = (f) => Object.fromEntries(stufen.map((s) => [s, f.map((g) => () => g(s))]));
const VORLAGEN = G([leiter, seil, dach, bildschirm, pflanze, abkuerzung, schiff, sichtweite]);
const KARTE = artenAusKarte([
  { id: 'leiter', titel: 'Leiter und Seil', g: [leiter, seil] },
  { id: 'dach', titel: 'Dach', g: dach },
  { id: 'diagonale', titel: 'Diagonale', g: [bildschirm, pflanze] },
  { id: 'umweg', titel: 'Umweg und Abkürzung', g: [abkuerzung, schiff] },
  { id: 'sicht', titel: 'Sichtweite', g: sichtweite },
], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

import { thema, w, m, z, r, n, l, f, g, o, zuf } from '../js/bauen.js';
export default thema({
  id: 'formeln', klasse: 7, bereich: 'reaktionen', titel: 'Formeln und Reaktionsgleichungen', kurz: 'Moleküle, Massenerhaltung und Ausgleichen',
  abschnitte: [
    { t: 'Moleküle und Formeln', x: '**Moleküle** sind Teilchen aus mindestens zwei Atomen. Die Formel nennt die Atome und ihre Anzahl. {CO2} bedeutet: ein Kohlenstoffatom und zwei Sauerstoffatome. Sauerstoff, Stickstoff, Wasserstoff und die Halogene bestehen aus Molekülen mit zwei Atomen: {O2}, {N2}, {H2}, {F2}, {Cl2}, {Br2}, {I2}.', modul: ['molekuele', { liste: ['O2', 'N2', 'CO2', 'H2', 'H2O'] }] },
    { t: 'Formeln aus Wertigkeiten', x: 'Die **Wertigkeit** sagt, wie viele Wasserstoffatome ein Atom binden oder ersetzen kann. Sauerstoff ist zweiwertig. Aluminium ist dreiwertig. Das kleinste gemeinsame Vielfache ist 6: zwei Aluminiumatome und drei Sauerstoffatome ergeben {Al2O3}.', tab: [['Wertigkeit', 'Elemente'], ['1', 'H, Na, K, Ag, Cl'], ['2', 'O, Mg, Ca, Zn'], ['3', 'Al'], ['4', 'C, Si'], ['verschieden', 'Fe (2, 3), Cu (1, 2), S (2, 4, 6)']] },
    { t: 'Erhaltung der Masse', x: 'Bei einer chemischen Reaktion ist die Masse der Ausgangsstoffe gleich der Masse der Reaktionsprodukte. Der Grund: Atome gehen nicht verloren und entstehen nicht neu, sie werden nur neu angeordnet.' },
    { t: 'Gleichungen aufstellen', x: 'Erst die Wortgleichung, dann die Formeln, dann ausgleichen. Ausgeglichen wird nur mit Zahlen **vor** den Formeln. Die kleinen Zahlen in der Formel bleiben, sonst wäre es ein anderer Stoff.', modul: ['ausgleichen'] },
  ],
  merke: ['Die kleine Zahl gehört zum Atom davor, die große Zahl gilt für das ganze Teilchen.', 'Links und rechts vom Pfeil stehen gleich viele Atome jeder Sorte.', 'Die Gesamtmasse bleibt gleich.'],
  versuche: [{ t: 'Streichhölzer im verschlossenen Glas', art: 'Lehrerversuch', sicher: 'Schutzbrille. Luftballon als Verschluss, damit kein Überdruck entsteht.', mat: ['Reagenzglas', 'Streichhölzer', 'Luftballon', 'Waage', 'Gasbrenner'], d: ['Glas mit Streichhölzern und Ballon wiegen.', 'Von außen erhitzen, bis die Streichhölzer zünden.', 'Abkühlen lassen und wieder wiegen.'], b: 'Die Waage zeigt vorher und nachher dasselbe an.', a: 'Kein Stoff kann entweichen. Die Masse bleibt bei der Reaktion erhalten.' }],
  fehler: [['{2 O} und {O2} bedeuten dasselbe.', '2 O sind zwei einzelne Atome, {O2} ist ein Molekül aus zwei Atomen.'], ['Zum Ausgleichen ändert man {H2O} in {H2O2}.', 'Das wäre Wasserstoffperoxid, ein anderer Stoff. Nur die Zahlen vor den Formeln dürfen sich ändern.']],
  aufgaben: [
    zuf(1, (r) => { const [x, a, s] = r.aus([['H2SO4', 'Sauerstoffatome', 'O'], ['C2H6', 'Wasserstoffatome', 'H'], ['N2O5', 'Stickstoffatome', 'N'], ['H3PO4', 'Wasserstoffatome', 'H'], ['Al2O3', 'Sauerstoffatome', 'O']]), k = r.int(2, 5); return n(1, `Wie viele ${a} stecken in ${k} {${x}}?`, k * r.atome(x)[s], '', `In einer Einheit sind es ${r.atome(x)[s]}, mal ${k}.`, 0); }),
    f(1, 'Ein Molekül besteht aus einem Stickstoffatom und drei Wasserstoffatomen. Schreibe die Formel.', 'NH3', 'Das ist Ammoniak.'),
    g(1, 'Wasserstoff verbrennt zu Wasser. Gleiche aus.', '2 H2 + O2 -> 2 H2O'),
    zuf(2, (r) => { const [n1, s] = r.aus([['Natriumoxid', 'Na2O'], ['Aluminiumoxid', 'Al2O3'], ['Calciumoxid', 'CaO'], ['Calciumchlorid', 'CaCl2'], ['Aluminiumchlorid', 'AlCl3'], ['Kaliumoxid', 'K2O']]); return f(2, `Stelle die Formel von ${n1} auf.`, s, 'Bestimme die Wertigkeiten und das kleinste gemeinsame Vielfache.'); }),
    g(2, 'Methan verbrennt vollständig. Gleiche aus.', 'CH4 + 2 O2 -> CO2 + 2 H2O'),
    g(2, 'Aluminium reagiert mit Sauerstoff. Gleiche aus.', '4 Al + 3 O2 -> 2 Al2O3'),
    zuf(2, (r) => { const k = r.int(2, 9), a = r.z(k * 2.43, 2), b = k * 1.6; return n(2, `${a} g Magnesium verbrennen zu ${r.z(k * 4.03, 2)} g Magnesiumoxid. Wie viel Sauerstoff wurde gebunden?`, b, 'g', `Die Masse bleibt erhalten: ${r.z(k * 4.03, 2)} g − ${a} g = ${r.z(b, 2)} g.`); }),
    g(3, 'Propan verbrennt vollständig. Gleiche aus.', 'C3H8 + 5 O2 -> 3 CO2 + 4 H2O'),
    g(3, 'Pyrit wird an der Luft geröstet. Gleiche aus.', '4 FeS2 + 11 O2 -> 2 Fe2O3 + 8 SO2'),
    o(3, 'Eine Kerze wird beim Brennen leichter. Widerspricht das dem Gesetz von der Erhaltung der Masse?', 'Nein. Kohlenstoffdioxid und Wasserdampf entweichen in die Luft. Fängt man alle Gase auf und wiegt sie mit, ist die Masse sogar größer als die der verbrannten Kerze, weil Sauerstoff aus der Luft dazugekommen ist. Zusammen mit diesem Sauerstoff stimmt die Bilanz genau.'),
  ],
});

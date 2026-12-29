import { thema, w, m, z, r, n, l, f, g, o, zuf } from '../js/bauen.js';
export default thema({
  id: 'ionen', klasse: 8, bereich: 'stoffe', titel: 'Ionen', kurz: 'Geladene Teilchen, Lösen von Kochsalz, Leitfähigkeit',
  abschnitte: [
    { t: 'Aus Atomen werden Ionen', x: '**Ionen** sind elektrisch geladene Teilchen. Metallatome geben Außenelektronen ab und werden zu positiven **Kationen**. Nichtmetallatome nehmen Elektronen auf und werden zu negativen **Anionen**. Danach ist die äußere Schale voll besetzt wie bei einem Edelgas.', modul: ['ionenbildung'] },
    { t: 'Ladung aus dem Periodensystem', x: 'Die Gruppe verrät die Ladung.', tab: [['Gruppe', 'Ion', 'Beispiel'], ['1', 'einfach positiv', '{Na+}, {K+}'], ['2', 'zweifach positiv', '{Mg^2+}, {Ca^2+}'], ['13', 'dreifach positiv', '{Al^3+}'], ['16', 'zweifach negativ', '{O^2-}, {S^2-}'], ['17', 'einfach negativ', '{Cl-}, {Br-}']] },
    { t: 'Kochsalz löst sich', x: 'Wassermoleküle sind Dipole. Sie lagern sich mit der passenden Seite an die Ionen am Rand des Kristalls an und lösen sie heraus. Im Wasser ist jedes Ion von einer **Hydrathülle** aus Wassermolekülen umgeben.\n\n{NaCl(s) -> Na+(aq) + Cl-(aq)}' },
    { t: 'Leitfähigkeit', x: 'Strom fließt nur, wenn geladene Teilchen beweglich sind. Festes Kochsalz leitet nicht, die Lösung und die Schmelze leiten.' },
  ],
  merke: ['Metalle bilden Kationen, Nichtmetalle Anionen.', 'Atome sind neutral, Moleküle auch, Ionen sind geladen.', 'Salzlösungen leiten den Strom, weil die Ionen beweglich sind.'],
  versuche: [{ t: 'Leitet Kochsalz den Strom?', art: 'Schülerversuch', sicher: 'Nur Kleinspannung bis etwa 12 V, kein Netzstrom.', mat: ['Spannungsquelle', 'Lampe oder Strommesser', 'zwei Kohleelektroden', 'destilliertes Wasser', 'Kochsalz'], d: ['Prüfe festes Kochsalz.', 'Prüfe destilliertes Wasser.', 'Löse etwas Salz im Wasser und prüfe wieder.'], b: 'Nur mit der Lösung fließt ein deutlicher Strom.', a: 'Im Kristall sitzen die Ionen fest, in destilliertem Wasser gibt es fast keine. In der Lösung sind sie beweglich.' }],
  fehler: [['Beim Lösen verschwindet das Salz.', 'Die Ionen verteilen sich im Wasser. Dampft man es ab, bilden sie wieder Kristalle.'], ['{Na+} hat ein Proton mehr als Natrium.', 'Die Zahl der Protonen bleibt gleich. Es fehlt ein Elektron.']],
  aufgaben: [
    w(1, 'Wie entsteht ein Natrium-Ion?', 'Ein Natriumatom gibt ein Elektron ab.', ['Ein Natriumatom nimmt ein Elektron auf.', 'Ein Natriumatom gibt ein Proton ab.', 'Zwei Natriumatome verbinden sich.']),
    zuf(1, (r) => { const [e, i] = r.aus([['Magnesium', 'Mg^2+'], ['Chlor', 'Cl-'], ['Sauerstoff', 'O^2-'], ['Aluminium', 'Al^3+'], ['Kalium', 'K+'], ['Schwefel', 'S^2-'], ['Calcium', 'Ca^2+']]); return f(1, `Welches Ion bildet ${e}? Schreibe Symbol und Ladung.`, i, 'Zähle die Außenelektronen: Bis zu drei werden abgegeben, sonst wird auf acht aufgefüllt.'); }),
    m(1, 'Was leitet den elektrischen Strom?', ['Kochsalzlösung', 'geschmolzenes Kochsalz', 'Kupferdraht'], ['festes Kochsalz', 'destilliertes Wasser', 'Zuckerlösung']),
    zuf(2, (r) => { const [i, p, q] = r.aus([['Mg^2+', 12, 2], ['Cl-', 17, -1], ['O^2-', 8, -2], ['Al^3+', 13, 3], ['Na+', 11, 1], ['S^2-', 16, -2], ['Fe^3+', 26, 3]]); return n(2, `Wie viele Elektronen hat das Ion {${i}}?`, p - q, '', `${p} Protonen, ${Math.abs(q)} Elektronen ${q > 0 ? 'abgegeben' : 'aufgenommen'}: ${p - q}.`, 0); }),
    z(2, 'Atom, Molekül oder Ion?', [['{Ne}', 'Atom'], ['{H2O}', 'Molekül'], ['{Ca^2+}', 'Ion'], ['{Cl2}', 'Molekül']]),
    w(2, 'Mit welcher Seite lagern sich Wassermoleküle an ein {Na+}-Ion an?', 'mit dem Sauerstoffatom', ['mit den Wasserstoffatomen', 'mit beliebiger Seite'], 'Das Sauerstoffatom trägt die negative Teilladung.'),
    w(3, 'Welche Teilchen haben dieselbe Elektronenverteilung wie Neon?', '{Na+}, {Mg^2+} und {F-}', ['{Na+}, {K+} und {Cl-}', '{Li+}, {Be^2+} und {H-}', '{Cl-}, {S^2-} und {Ar}'], 'Alle haben 10 Elektronen.'),
    o(3, 'Beim Auftauen von Eis mit Streusalz wird die Mischung kälter. Was sagt das über das Lösen aus?', 'Das Schmelzen des Eises und das Lösen von Kochsalz nehmen Energie auf. Diese Energie wird der Umgebung entzogen, die Temperatur sinkt. Zum Trennen der Ionen aus dem Gitter wird etwas mehr Energie gebraucht, als beim Bilden der Hydrathüllen frei wird.'),
  ],
});

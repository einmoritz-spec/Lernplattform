import { aussagen, begriffe } from '../helfer.js';
import { michaelis, rgt } from '../generatoren.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  umsatz: linien({ titel: 'Produktbildung bei gleicher Substratmenge', modell: true, x: 'Zeit in min', y: 'Produkt in µmol', reihen: [['einfache Enzymmenge', [[0, 0], [1, 10], [2, 20], [4, 36], [6, 46], [10, 50]]], ['doppelte Enzymmenge', [[0, 0], [1, 20], [2, 35], [4, 48], [6, 50], [10, 50]]]] }),
  stabil: tabelle({ titel: 'Restaktivität nach 10 Minuten Vorbehandlung, gemessen bei 37 °C', modell: true, kopf: ['Vorbehandlung', 'Enzym A', 'Enzym B'], zeilen: [['4 °C', '100 %', '100 %'], ['37 °C', '98 %', '100 %'], ['60 °C', '10 %', '95 %'], ['80 °C', '0 %', '80 %'], ['100 °C', '0 %', '35 %']] }),
};
const B = begriffe([
  ['Aktivierungsenergie', 'Energie, die eine Reaktion zum Start benötigt'],
  ['aktives Zentrum', 'Stelle des Enzyms, an der das Substrat bindet'],
  ['Substrat', 'Stoff, den ein Enzym umsetzt'],
  ['Coenzym', 'Hilfsmolekül, das Elektronen oder Gruppen überträgt'],
  ['Denaturierung', 'Verlust der räumlichen Struktur eines Proteins'],
  ['kompetitive Hemmung', 'Hemmstoff und Substrat konkurrieren um das aktive Zentrum'],
  ['allosterische Hemmung', 'Hemmstoff bindet außerhalb des aktiven Zentrums und verändert die Form'],
  ['RGT-Regel', '10 °C mehr verdoppeln bis verdreifachen die Reaktionsgeschwindigkeit'],
  ['Michaelis-Konstante', 'Substratkonzentration bei halber Höchstgeschwindigkeit'],
]);
const A = aussagen([
  'Enzyme verschieben das Gleichgewicht einer Reaktion nicht.',
  'Pepsin arbeitet am besten bei stark saurem pH-Wert.',
  'Hohe Hitze zerstört die Tertiärstruktur.',
  'Eine kompetitive Hemmung lässt sich durch viel Substrat aufheben.',
  'Ein kleiner $K_M$-Wert bedeutet eine hohe Affinität zum Substrat.',
], [
  ['Enzyme werden bei der Reaktion verbraucht.', 'Sie liegen danach unverändert vor und setzen Tausende Substratmoleküle um.'],
  ['Kälte zerstört Enzyme.', 'Bei Kälte sind sie nur langsamer. Beim Erwärmen arbeiten sie wieder. Hitze denaturiert dagegen meist dauerhaft.'],
  ['Bei nichtkompetitiver Hemmung hilft viel Substrat.', 'Der Hemmstoff bindet an anderer Stelle, das Substrat kann ihn nicht verdrängen.'],
  ['Beim Denaturieren zerfällt das Protein in Aminosäuren.', 'Die Peptidbindungen bleiben erhalten, nur die räumliche Struktur geht verloren.'],
]);
export default {
  einstieg: 'Ohne Enzyme würde die Verdauung einer Mahlzeit Jahrzehnte dauern.',
  abschnitte: [
    { titel: 'Biokatalysatoren', teile: [
      '**Enzyme** sind meist Proteine. Sie senken die **Aktivierungsenergie** einer Reaktion, beschleunigen sie und liegen danach unverändert vor. Das Gleichgewicht verschieben sie nicht.',
      { art: 'formel', tex: '\\text{E} + \\text{S} \\rightleftharpoons \\text{ES} \\rightarrow \\text{E} + \\text{P}', text: 'Enzym und Substrat bilden einen Komplex, danach wird das Produkt frei.' },
      '**Substratspezifisch:** Nur passende Substrate binden im **aktiven Zentrum**. **Wirkungsspezifisch:** Das Enzym katalysiert nur eine bestimmte Reaktion. Nach dem Modell der **induzierten Passform** schmiegt sich das Enzym dabei an das Substrat an.',
    ] },
    { titel: 'Proteinstruktur', teile: [
      { art: 'tabelle', kopf: ['Ebene', 'Beschreibung', 'Zusammenhalt'], zeilen: [['Primärstruktur', 'Reihenfolge der Aminosäuren', 'Peptidbindungen'], ['Sekundärstruktur', 'Helix oder Faltblatt', 'Wasserstoffbrücken'], ['Tertiärstruktur', 'räumliche Form der ganzen Kette', 'Wasserstoffbrücken, Ionenbindungen, Disulfidbrücken, hydrophobe Wechselwirkungen'], ['Quartärstruktur', 'mehrere Ketten zusammen', 'wie Tertiärstruktur']] },
      'Viele Enzyme brauchen ein **Coenzym** (zum Beispiel NAD⁺, oft aus Vitaminen) oder Metall-Ionen.',
    ] },
    { titel: 'Was die Aktivität beeinflusst', teile: [
      { art: 'modul', id: 'enzym', titel: 'Enzymaktivität', text: 'Wähle Größe und Hemmstoff und vergleiche die Kurven.' },
      { art: 'liste', punkte: ['**Temperatur:** Nach der **RGT-Regel** verdoppelt bis verdreifacht sich die Geschwindigkeit bei 10 °C mehr. Bei hohen Temperaturen **denaturiert** das Protein, die Tertiärstruktur geht verloren.', '**pH-Wert:** Jedes Enzym hat ein Optimum. Pepsin im Magen etwa pH 2, Trypsin im Dünndarm etwa pH 8.', '**Substratkonzentration:** Die Geschwindigkeit nähert sich einem Höchstwert $v_{max}$. Die **Michaelis-Konstante** $K_M$ ist die Konzentration bei halber Höchstgeschwindigkeit.'] },
    ] },
    { titel: 'Hemmung', teile: [
      { art: 'tabelle', kopf: ['Kompetitiv', 'Nichtkompetitiv (allosterisch)'], zeilen: [['Hemmstoff ähnelt dem Substrat und besetzt das aktive Zentrum', 'Hemmstoff bindet an anderer Stelle und verändert die Form'], ['viel Substrat hebt die Hemmung auf', 'viel Substrat hilft nicht'], ['$v_{max}$ gleich, $K_M$ größer', '$v_{max}$ kleiner, $K_M$ gleich']] },
      'Hemmt das Endprodukt das erste Enzym einer Kette, spricht man von **Endprodukthemmung**. Die Zelle spart so Energie.',
      { art: 'merke', text: 'Enzyme senken die Aktivierungsenergie. Ihre Form bestimmt ihre Wirkung.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Enzyme werden bei der Reaktion verbraucht.', richtig: 'Sie liegen danach unverändert vor und setzen Tausende Substratmoleküle um.' },
      { art: 'irrtum', falsch: 'Kälte zerstört Enzyme.', richtig: 'Bei Kälte sind sie nur langsamer. Beim Erwärmen arbeiten sie wieder. Hitze denaturiert dagegen meist dauerhaft.' },
    ] },
  ],
  versuche: [
    { titel: 'Katalase bei verschiedenen Temperaturen', frage: 'Wie hängt die Aktivität der Katalase von der Temperatur ab?', material: ['Kartoffel', '3-prozentige Wasserstoffperoxid-Lösung', 'Reagenzgläser', 'Spülmittel', 'Wasserbäder (5', '20', '40', '60', '80 °C)', 'Lineal', 'Stoppuhr', 'Schutzbrille'], schritte: ['Hypothese aufstellen.', 'Zerreibe Kartoffel mit Wasser und fülle je 2 ml Saft in fünf Gläser, dazu ein Tropfen Spülmittel.', 'Stelle Saft und Peroxid 5 Minuten bei der jeweiligen Temperatur bereit.', 'Gib je 2 ml Peroxid zu und miss nach 60 s die Schaumhöhe.', 'Kontrolle: Wasser statt Saft.'], beobachtung: 'Die Schaumhöhe steigt bis etwa 40 °C und sinkt dann. Bei 80 °C bildet sich kaum Schaum.', auswertung: ['Katalase zersetzt Wasserstoffperoxid zu Wasser und Sauerstoff. Mehr Wärme bringt mehr Zusammenstöße, ab etwa 50 °C denaturiert das Enzym. Die Kontrolle zeigt, dass der Saft nötig ist.'], sicherheit: 'Schutzbrille tragen, Wasserstoffperoxid reizt Augen und Haut.' },
    { titel: 'Katalase bei verschiedenen pH-Werten', frage: 'Bei welchem pH-Wert arbeitet Katalase am besten?', material: ['Kartoffelsaft', '3-prozentige Wasserstoffperoxid-Lösung', 'Pufferlösungen pH 3', '5', '7', '9', '11', 'Reagenzgläser', 'Spülmittel', 'Lineal', 'Schutzbrille'], schritte: ['Mische je 2 ml Saft mit 2 ml Puffer und einem Tropfen Spülmittel.', 'Warte 5 Minuten.', 'Gib überall 2 ml Peroxid zu.', 'Miss nach 60 s die Schaumhöhe und zeichne ein Diagramm.'], beobachtung: 'Bei etwa pH 7 entsteht am meisten Schaum, bei pH 3 und 11 kaum welcher.', auswertung: ['Wasserstoff-Ionen verändern die Ladungen der Aminosäurereste. Ionenbindungen und Wasserstoffbrücken gehen verloren, das aktive Zentrum passt nicht mehr.'], sicherheit: 'Schutzbrille und Handschuhe, starke Säuren und Laugen ätzen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Enzyme senken die Aktivierungsenergie. Ihre Form bestimmt ihre Wirkung.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welche Strukturebene?', paare: [['Reihenfolge der Aminosäuren', 'Primärstruktur'], ['Helix', 'Sekundärstruktur'], ['räumliche Form einer Kette', 'Tertiärstruktur'], ['vier Ketten im Hämoglobin', 'Quartärstruktur']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Enzyme senken die {Aktivierungsenergie}. Das Substrat bindet im {aktiven Zentrum}.', dazu: ['Temperatur', 'Coenzym'] },
        { art: 'sortieren', frage: 'Kompetitiv oder nichtkompetitiv?', gruppen: { kompetitiv: ['ähnelt dem Substrat', 'bindet im aktiven Zentrum'], nichtkompetitiv: ['bindet an anderer Stelle', '$v_{max}$ sinkt'] } },
        { frage: 'Was bedeutet die Wirkungsspezifität eines Enzyms?', richtig: 'Es katalysiert nur eine bestimmte Reaktion seines Substrats.', falsch: ['Es bindet nur ein bestimmtes Substrat im aktiven Zentrum.', 'Es arbeitet nur in einer bestimmten Zelle des Körpers.', 'Es wirkt nur ein einziges Mal und wird dann verbraucht.'], erkl: 'Wirkungsspezifität betrifft die Art der Reaktion, Substratspezifität den umgesetzten Stoff.' },
        { frage: 'Welche Aussagen über Enzyme treffen zu?', richtig: ['Sie senken die Aktivierungsenergie.', 'Sie liegen nach der Reaktion unverändert vor.'], falsch: ['Sie verschieben die Lage des Gleichgewichts.', 'Sie liefern die Energie für die Reaktion.'], erkl: 'Enzyme beschleunigen nur das Einstellen des Gleichgewichts und bringen selbst keine Energie ein.' },
        { art: 'zuordnen', frage: 'Was passt zu welchem Enzym?', paare: [['Pepsin', 'Optimum etwa bei pH 2'], ['Trypsin', 'Optimum etwa bei pH 8'], ['Katalase', 'spaltet Wasserstoffperoxid'], ['Amylase', 'spaltet Stärke']] },
        A.eine,
      ],
      mittel: [
        rgt(1),
        { frage: 'Bei einer Methanolvergiftung gibt man Ethanol oder einen anderen Hemmstoff. Beide binden an das aktive Zentrum desselben Enzyms. Was bewirkt das?', richtig: 'Methanol wird langsamer zu giftigen Stoffen umgesetzt.', falsch: ['Methanol wird schneller abgebaut.', 'Das Enzym wird zerstört.', 'Methanol wird zu Wasser.'] },
        { frage: 'Schwermetall-Ionen wie Blei binden an Schwefelgruppen außerhalb des aktiven Zentrums. Welche Folge?', richtig: 'Die räumliche Struktur ändert sich, $v_{max}$ sinkt.', falsch: ['$K_M$ wird kleiner.', 'Viel Substrat hebt die Wirkung auf.', 'Die Primärstruktur ändert sich.'] },
        { frage: 'Ein Waschmittel enthält eiweißspaltende Enzyme. Warum wirken diese bei 95 °C schlechter als bei 40 °C?', richtig: 'Sie denaturieren und ihr aktives Zentrum verliert seine Form.', falsch: ['Sie zerfallen in Aminosäuren, die das Gewebe verschmutzen.', 'Sie bewegen sich zu schnell, um überhaupt Substrat zu binden.', 'Sie verbrauchen sich bei Hitze schneller und sind dann weg.'], erkl: 'Hitze zerstört die räumliche Struktur, die Peptidbindungen bleiben dabei meist erhalten.' },
        { art: 'zahl', frage: 'Ein Enzym setzt bei 20 °C in einer Minute 4 µmol Substrat um. Wie viel ist es bei 40 °C, wenn sich die Geschwindigkeit je 10 °C verdoppelt und nichts denaturiert?', wert: 16, einheit: 'µmol', tol: 0.001, weg: ['Von 20 °C auf 40 °C sind es zwei Schritte zu 10 °C.', '4 · 2 · 2 = 16'] },
        { frage: 'Pepsin gelangt mit dem Speisebrei aus dem Magen in den Dünndarm. Was geschieht mit seiner Aktivität?', richtig: 'Sie sinkt stark, weil der pH-Wert dort weit über dem Optimum liegt.', falsch: ['Sie steigt stark, weil der pH-Wert dort näher am Optimum liegt.', 'Sie bleibt gleich, weil der pH-Wert auf Pepsin keinen Einfluss hat.', 'Sie steigt, weil im Dünndarm mehr Wasser zur Spaltung bereitsteht.'], erkl: 'Pepsin arbeitet am besten bei etwa pH 2, im Dünndarm liegt der pH-Wert bei etwa 8.' },
        A.mehrere,
      ],
      schwer: [
        michaelis(1),
        { art: 'offen', frage: 'Fieber über 41 °C ist gefährlich, mäßiges Fieber kann nützen. Begründe mit Enzymen.', muster: 'Bis etwa 40 °C laufen Reaktionen nach der RGT-Regel schneller ab, auch die der Abwehrzellen, und manche Erreger vermehren sich schlechter. Über 41 °C beginnen Proteine zu denaturieren. Enzyme verlieren ihre Wirkung, Stoffwechsel und Gehirn sind gefährdet.' },
        { art: 'offen', frage: 'Ananassaft verhindert, dass Gelatine fest wird, Ananas aus der Dose nicht. Plane einen Versuch mit Kontrolle und deute.', muster: 'Frischer Saft, gekochter Saft und Wasser (Kontrolle) werden mit gleicher Menge Gelatine gemischt und gekühlt. Erwartung: Nur bei frischem Saft bleibt es flüssig. Er enthält ein Enzym, das Proteine spaltet. Beim Konservieren wurde es durch Hitze denaturiert.' },
        { art: 'offen', frage: 'In einer Stoffwechselkette wird A über B und C zu D umgesetzt. D hemmt allosterisch das erste Enzym. Erläutere, was geschieht, wenn die Zelle plötzlich viel D verbraucht.', muster: 'Die Konzentration von D sinkt. Dadurch ist weniger D an die allosterische Stelle des ersten Enzyms gebunden, und das Enzym wird aktiver. Es entsteht mehr B, C und D, bis wieder genug D vorhanden ist. Diese Endprodukthemmung ist eine negative Rückkopplung.', punkte: ['D sinkt', 'erstes Enzym wird weniger gehemmt', 'Nachbildung von D', 'negative Rückkopplung'] },
        { frage: 'Durch eine Mutation fehlt einem Enzym eine Disulfidbrücke weit entfernt vom aktiven Zentrum. Bei 25 °C arbeitet es normal, bei 45 °C kaum noch. Welche Erklärung passt?', richtig: 'Die Tertiärstruktur ist weniger stabil und geht schon früher verloren.', falsch: ['Die Primärstruktur löst sich bei 45 °C in einzelne Aminosäuren auf.', 'Das aktive Zentrum wurde durch die Mutation bei jeder Temperatur blockiert.', 'Die Aktivierungsenergie der Reaktion ist durch die Mutation gestiegen.'], erkl: 'Disulfidbrücken stabilisieren die räumliche Form. Fehlt eine, reicht schon weniger Wärme zum Denaturieren.' },
        { frage: 'Ein Hemmstoff senkt die Reaktionsgeschwindigkeit. Bei sehr hoher Substratkonzentration wird dennoch die ursprüngliche Höchstgeschwindigkeit erreicht. Welche Schlüsse sind zulässig?', richtig: ['Der Hemmstoff ähnelt vermutlich dem Substrat.', 'Die scheinbare Michaelis-Konstante ist erhöht.'], falsch: ['Der Hemmstoff verändert die Form an anderer Stelle dauerhaft.', 'Die Höchstgeschwindigkeit ist durch den Hemmstoff gesunken.'], erkl: 'Lässt sich die Hemmung durch Substrat aufheben, liegt eine kompetitive Hemmung vor.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viel Produkt ist mit der einfachen Enzymmenge nach 4 Minuten entstanden?', wert: 36, einheit: 'µmol', tol: 0.0278, weg: ['Bei 4 min liegt der Punkt der einfachen Enzymmenge bei 36 µmol.'], bild: M.umsatz },
        { frage: 'Welche Produktmenge erreichen beide Ansätze am Ende?', richtig: '50 µmol', falsch: ['36 µmol', '46 µmol', '100 µmol'], erkl: 'Beide Kurven laufen bei 50 µmol waagerecht aus.', bild: M.umsatz },
        { art: 'zahl', frage: 'Wie hoch ist die Restaktivität von Enzym A nach der Vorbehandlung bei 60 °C?', wert: 10, einheit: '%', tol: 0.001, weg: ['Zeile „60 °C“ und Spalte „Enzym A“ ablesen: 10 %'], bild: M.stabil },
      ],
      mittel: [
        { frage: 'Welches Enzym stammt eher aus einem Bakterium, das in heißen Quellen lebt?', richtig: 'Enzym B, weil es nach starkem Erhitzen noch aktiv ist.', falsch: ['Enzym A, weil es bei 60 °C fast vollständig ausfällt.', 'Enzym A, weil es bei 4 °C seine volle Aktivität behält.', 'Beide gleich gut, weil beide bei 37 °C gut arbeiten.'], erkl: 'Lebewesen in heißen Quellen brauchen hitzestabile Proteine.', bild: M.stabil },
        { art: 'zahl', frage: 'Berechne die mittlere Produktbildung je Minute in den ersten 2 Minuten bei einfacher Enzymmenge.', wert: 10, einheit: 'µmol pro min', tol: 0.05, weg: ['Nach 2 min sind 20 µmol entstanden.', '20 : 2 = 10'], bild: M.umsatz },
        { frage: 'Für ein Waschprogramm bei 60 °C wird ein Enzym gesucht. Welche Wahl ist begründet?', richtig: 'Enzym B, denn nach 60 °C behält es fast seine ganze Aktivität.', falsch: ['Enzym A, denn es hat bei 37 °C noch 98 % seiner Aktivität.', 'Enzym A, denn es verliert bei Kälte keinerlei Aktivität.', 'Keines, denn alle Enzyme denaturieren vollständig bei 60 °C.'], erkl: 'Enzym A hat nach 60 °C nur noch 10 %, Enzym B noch 95 % Restaktivität.', bild: M.stabil },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, warum beide Kurven bei demselben Wert enden, ihn aber unterschiedlich schnell erreichen.', muster: 'Mit doppelt so vielen Enzymmolekülen entstehen je Zeit mehr Enzym-Substrat-Komplexe, deshalb steigt die Kurve steiler. Die mögliche Produktmenge wird aber durch die eingesetzte Substratmenge festgelegt. Ist das Substrat verbraucht, entsteht kein weiteres Produkt. Enzyme ändern weder diese Menge noch das Gleichgewicht.', punkte: ['mehr Komplexe je Zeit', 'Substratmenge begrenzt das Produkt', 'Enzym ändert das Gleichgewicht nicht'], bild: M.umsatz },
        { frage: 'Durch welche Maßnahmen könnte man nach 10 Minuten noch mehr Produkt erhalten?', richtig: ['zu Beginn mehr Substrat einsetzen', 'nachträglich weiteres Substrat zugeben'], falsch: ['die Enzymmenge noch einmal verdoppeln', 'nur deutlich länger warten'], erkl: 'Die Kurven sind waagerecht, weil das Substrat umgesetzt ist. Mehr Produkt entsteht nur mit mehr Substrat.', bild: M.umsatz },
        { frage: 'Jemand folgert aus der ersten Zeile: „Beide Enzyme arbeiten bei 4 °C so schnell wie bei 37 °C.“ Wo liegt der Fehler?', richtig: 'Gemessen wurde bei 37 °C, die Aktivität bei 4 °C wurde nicht bestimmt.', falsch: ['Gemessen wurde nur 10 Minuten, bei 4 °C bräuchte man eine Stunde Vorbehandlung.', 'Verglichen wurden zwei Enzyme, man darf aber immer nur eines untersuchen.', 'Angegeben sind Prozentwerte, deshalb ist jede Aussage zur Kälte unmöglich.'], erkl: 'Die Tabelle zeigt nur, dass Kälte die Enzyme nicht dauerhaft schädigt. Bei 4 °C selbst arbeiten sie langsamer.', bild: M.stabil },
      ] },
  ],
};

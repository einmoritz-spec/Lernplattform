import { aussagen, begriffe } from '../helfer.js';
import { michaelis, rgt } from '../generatoren.js';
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
        A.eine,
      ],
      mittel: [
        rgt(1),
        { frage: 'Bei einer Methanolvergiftung gibt man Ethanol oder einen anderen Hemmstoff. Beide binden an das aktive Zentrum desselben Enzyms. Was bewirkt das?', richtig: 'Methanol wird langsamer zu giftigen Stoffen umgesetzt.', falsch: ['Methanol wird schneller abgebaut.', 'Das Enzym wird zerstört.', 'Methanol wird zu Wasser.'] },
        { frage: 'Schwermetall-Ionen wie Blei binden an Schwefelgruppen außerhalb des aktiven Zentrums. Welche Folge?', richtig: 'Die räumliche Struktur ändert sich, $v_{max}$ sinkt.', falsch: ['$K_M$ wird kleiner.', 'Viel Substrat hebt die Wirkung auf.', 'Die Primärstruktur ändert sich.'] },
        A.mehrere,
      ],
      schwer: [
        michaelis(1),
        { art: 'offen', frage: 'Fieber über 41 °C ist gefährlich, mäßiges Fieber kann nützen. Begründe mit Enzymen.', muster: 'Bis etwa 40 °C laufen Reaktionen nach der RGT-Regel schneller ab, auch die der Abwehrzellen, und manche Erreger vermehren sich schlechter. Über 41 °C beginnen Proteine zu denaturieren. Enzyme verlieren ihre Wirkung, Stoffwechsel und Gehirn sind gefährdet.' },
        { art: 'offen', frage: 'Ananassaft verhindert, dass Gelatine fest wird, Ananas aus der Dose nicht. Plane einen Versuch mit Kontrolle und deute.', muster: 'Frischer Saft, gekochter Saft und Wasser (Kontrolle) werden mit gleicher Menge Gelatine gemischt und gekühlt. Erwartung: Nur bei frischem Saft bleibt es flüssig. Er enthält ein Enzym, das Proteine spaltet. Beim Konservieren wurde es durch Hitze denaturiert.' },
        A.berichtige,
      ] },
  ],
};

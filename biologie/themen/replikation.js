import { aussagen, begriffe, bild } from '../helfer.js';
import { basen } from '../generatoren.js';
import * as S from '../schemata.js';
import { tabelle } from '../diagramm.js';
const M = {
  basen: tabelle({ titel: 'Basenanteile von drei Nukleinsäureproben in Prozent', modell: true, kopf: ['Base', 'Probe 1', 'Probe 2', 'Probe 3'], zeilen: [['A', '30', '23', '23'], ['T', '30', '33', '0'], ['U', '0', '0', '31'], ['G', '20', '25', '27'], ['C', '20', '19', '19']] }),
  ansatz: tabelle({ titel: 'Replikation im Reagenzglas mit doppelsträngiger DNA', modell: true, kopf: ['Ansatz', 'Einbau in %', 'neue Stränge'], zeilen: [['alle Enzyme', '100', 'lang'], ['ohne Helicase', '3', 'kaum welche'], ['ohne Primase', '2', 'kaum welche'], ['ohne Ligase', '96', 'teils kurz']] }),
};
const B = begriffe([
  ['semikonservativ', 'Jede Tochter-DNA enthält einen alten und einen neuen Strang'],
  ['Helicase', 'Enzym, das den DNA-Doppelstrang trennt'],
  ['Primer', 'kurzes Startstück für die DNA-Polymerase'],
  ['DNA-Polymerase', 'Enzym, das Nukleotide an das 3′-Ende knüpft'],
  ['Okazaki-Fragment', 'kurzes DNA-Stück am Folgestrang'],
  ['Ligase', 'Enzym, das DNA-Stücke verbindet'],
  ['Leitstrang', 'durchgehend gebildeter neuer Strang'],
  ['antiparallel', 'gegenläufige Richtung der beiden Einzelstränge'],
]);
const A = aussagen([
  'Die beiden DNA-Stränge verlaufen antiparallel.',
  'Die DNA-Polymerase braucht einen Primer.',
  'Der Folgestrang entsteht stückweise.',
  'G und C verbinden drei Wasserstoffbrücken.',
  'RNA enthält Uracil statt Thymin.',
], [
  ['Bei der Replikation entstehen eine alte und eine ganz neue Doppelhelix.', 'Das wäre konservativ. Tatsächlich enthält jede Doppelhelix einen alten und einen neuen Strang.'],
  ['Die beiden neuen Stränge werden in dieselbe Richtung wie die Gabel aufgebaut.', 'Nur der Leitstrang. Der Folgestrang wird stückweise entgegen der Gabel gebildet.'],
  ['Die Ligase trennt die Doppelhelix.', 'Das tut die Helicase. Die Ligase verbindet DNA-Stücke.'],
  ['Die DNA-Polymerase kann ohne Startstück beginnen.', 'Sie braucht das 3′-Ende eines Primers.'],
]);
export default {
  einstieg: 'Vor jeder Teilung schreibt eine menschliche Zelle über sechs Milliarden Basenpaare ab und macht dabei nur wenige Fehler.',
  abschnitte: [
    { titel: 'Bau der Nukleinsäuren', teile: [
      bild('dna', 'Bau der DNA'),
      { art: 'tabelle', kopf: ['Merkmal', 'DNA', 'RNA'], zeilen: [['Zucker', 'Desoxyribose', 'Ribose'], ['Basen', 'A, T, G, C', 'A, U, G, C'], ['Bau', 'meist Doppelstrang', 'meist Einzelstrang'], ['Aufgabe', 'Speicher der Erbinformation', 'Übertragung, Translation, Regulation']] },
      'Die Stränge verlaufen **antiparallel**: einer von 5′ nach 3′, der andere umgekehrt. A und T bilden zwei, G und C drei Wasserstoffbrücken.',
    ] },
    { titel: 'Semikonservative Replikation', teile: [
      '**Meselson und Stahl** (1958) ließen Bakterien in schwerem Stickstoff ¹⁵N wachsen und setzten sie dann in ¹⁴N um. Nach einer Teilung war die DNA mittelschwer, nach zwei Teilungen halb mittelschwer und halb leicht. Jede neue Doppelhelix besteht aus einem alten und einem neuen Strang.',
    ] },
    { titel: 'Ablauf', teile: [
      { art: 'bild', ...S.replikation, unterschrift: 'Replikationsgabel' },
      { art: 'liste', nummern: true, punkte: ['**Helicase** trennt die Doppelhelix, Proteine halten die Einzelstränge auseinander.', '**Primase** setzt einen kurzen RNA-**Primer**.', '**DNA-Polymerase** knüpft Nukleotide an das 3′-Ende. Sie arbeitet nur in Richtung 5′ nach 3′.', 'Der **Leitstrang** entsteht **kontinuierlich**, der **Folgestrang** **diskontinuierlich** in **Okazaki-Fragmenten**.', 'Primer werden durch DNA ersetzt, die **Ligase** verbindet die Stücke.'] },
      { art: 'merke', text: 'Weil die Polymerase nur am 3′-Ende anbaut, entsteht der Folgestrang stückweise.' },
      'Die Polymerase liest Korrektur. Nach allen Reparaturen bleibt etwa ein Fehler auf eine Milliarde Basen.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Bei der Replikation entstehen eine alte und eine ganz neue Doppelhelix.', richtig: 'Das wäre konservativ. Tatsächlich enthält jede Doppelhelix einen alten und einen neuen Strang.' },
      { art: 'irrtum', falsch: 'Die beiden neuen Stränge werden in dieselbe Richtung wie die Gabel aufgebaut.', richtig: 'Nur der Leitstrang. Der Folgestrang wird stückweise entgegen der Gabel gebildet.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Weil die Polymerase nur am 3′-Ende anbaut, entsteht der Folgestrang stückweise.'] }] },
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
        { art: 'zuordnen', frage: 'Welches Enzym?', paare: [['trennt den Doppelstrang', 'Helicase'], ['setzt den Primer', 'Primase'], ['verlängert den Strang', 'DNA-Polymerase'], ['verbindet Fragmente', 'Ligase']] },
        { art: 'sortieren', frage: 'DNA oder RNA?', gruppen: { DNA: ['Desoxyribose', 'Thymin'], RNA: ['Ribose', 'Uracil'] } },
        basen(2),
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Den kurzen Startabschnitt aus {RNA} setzt die {Primase}. Am {Folgestrang} entstehen viele Okazaki-Fragmente.', dazu: ['DNA', 'Ligase', 'Leitstrang'] },
        { frage: 'Wodurch werden die beiden Stränge der DNA-Doppelhelix zusammengehalten?', richtig: 'Wasserstoffbrücken zwischen den Basen', falsch: ['Elektronenpaarbindungen zwischen den Basen', 'Bindungen zwischen Phosphat und Zucker', 'Ionenbindungen zwischen den Zuckerresten'], erkl: 'Die schwachen Wasserstoffbrücken lassen sich zur Replikation gut lösen.' },
        { frage: 'Aus welchen Bausteinen besteht ein Nukleotid der DNA?', richtig: ['Desoxyribose', 'Phosphatrest', 'organische Base'], falsch: ['Aminosäure', 'Ribose'], erkl: 'Jedes Nukleotid der DNA enthält einen Zucker, einen Phosphatrest und eine Base.' },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Schritte am Folgestrang.', folge: ['Helicase öffnet die DNA', 'Primase setzt einen Primer', 'DNA-Polymerase bildet ein Fragment', 'Primer wird durch DNA ersetzt', 'Ligase verbindet'] },
        { frage: 'Bakterien aus ¹⁵N wachsen zwei Teilungen in ¹⁴N. Welcher Anteil der DNA ist mittelschwer?', richtig: '50 Prozent', falsch: ['100 Prozent', '25 Prozent', '0 Prozent'] },
        { art: 'zahl', frage: 'Eine DNA-Polymerase von Bakterien knüpft 1000 Nukleotide pro Sekunde. Wie viele Minuten braucht sie für 3 000 000 Nukleotide?', wert: 50, einheit: 'min', tol: 0.01, weg: ['3 000 000 : 1000 = 3000 s', '3000 : 60 = 50 min'] },
        { art: 'zahl', frage: 'Eine doppelsträngige DNA enthält 22 Prozent Adenin. Wie viel Prozent Guanin enthält sie?', wert: 28, einheit: '%', tol: 0.0036, weg: ['T = A = 22 %', 'G + C = 100 % minus 44 % = 56 %', 'G = 56 % : 2 = 28 %'] },
        { frage: 'Ein DNA-Strang lautet 5′ ATGCCA 3′. Wie lautet der komplementäre Strang, von 5′ nach 3′ geschrieben?', richtig: 'TGGCAT', falsch: ['TACGGT', 'ACCGTA', 'UGGCAU'], erkl: 'Die Stränge sind antiparallel. Man paart die Basen und liest den neuen Strang in Gegenrichtung.' },
        { frage: 'Ein Wirkstoff ähnelt einem DNA-Nukleotid, ihm fehlt aber die OH-Gruppe am 3′-C-Atom. Die Polymerase baut ihn ein. Was folgt?', richtig: 'Der neue Strang kann nicht weiter verlängert werden.', falsch: ['Die Helicase kann die Doppelhelix nicht mehr öffnen.', 'Der Vorlagenstrang zerfällt an dieser Stelle.', 'Die Primase setzt keine neuen Primer mehr.'], erkl: 'Das nächste Nukleotid wird an die OH-Gruppe am 3′-Ende geknüpft. Fehlt sie, bricht die Synthese ab.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Wie viel Prozent der DNA sind nach drei Teilungen in ¹⁴N noch mittelschwer?', wert: 25, einheit: '%', tol: 0.004, weg: ['Aus einem Doppelstrang werden 2³ = 8', 'zwei davon enthalten je einen alten Strang', '2 : 8 = 25 %'] },
        { art: 'offen', frage: 'Einem Bakterium fehlt durch eine Mutation bei hoher Temperatur die Ligase. Beschreibe, was man bei der Replikation findet, und begründe.', muster: 'Die Replikation läuft an. Am Folgestrang bilden sich Okazaki-Fragmente. Ohne Ligase werden sie nicht verknüpft, man findet viele kurze DNA-Stücke. Der Leitstrang ist kaum betroffen, weil er durchgehend entsteht. Die Zellen können sich nicht erfolgreich teilen.' },
        { frage: 'Welches Modell schließt das Ergebnis von Meselson und Stahl nach nur einer Teilung (eine Bande mittlerer Dichte) aus?', richtig: 'das konservative Modell', falsch: ['das semikonservative Modell', 'das dispersive Modell', 'noch keines der Modelle'], erkl: 'Konservativ wären eine schwere und eine leichte Bande zu erwarten. Das dispersive Modell scheidet erst nach der zweiten Teilung aus.' },
        { art: 'zahl', frage: 'Eine menschliche Zelle verdoppelt 6,4 Milliarden Basenpaare in 8 Stunden. Eine Replikationsgabel schafft 30 Basenpaare je Sekunde. Wie viele Gabeln müssen im Mittel mindestens gleichzeitig arbeiten?', wert: 7407, einheit: 'Gabeln', tol: 0.0014, weg: ['8 h = 28 800 s', 'je Gabel 30 · 28 800 = 864 000 Basenpaare', '6 400 000 000 : 864 000 = rund 7407'] },
        { art: 'offen', frage: 'Erkläre, warum die Enden linearer Chromosomen bei jeder Replikation etwas kürzer werden, ringförmige Bakterien-DNA aber nicht.', muster: 'Am Ende eines linearen Chromosoms wird der letzte RNA-Primer des Folgestrangs entfernt. Die Lücke kann die DNA-Polymerase nicht füllen, weil dort kein 3′-Ende zum Anbauen liegt. Der neue Strang ist deshalb kürzer. Bei einem Ring gibt es vor jeder Lücke ein 3′-Ende eines benachbarten Abschnitts.', punkte: ['Entfernen des letzten Primers', 'Polymerase braucht ein 3′-Ende', 'Ring hat kein Ende'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne die Proben zu.', paare: [['Probe 1', 'doppelsträngige DNA'], ['Probe 2', 'einzelsträngige DNA'], ['Probe 3', 'RNA']], bild: M.basen },
        { art: 'zahl', frage: 'Wie groß ist in Probe 1 der Anteil von G und C zusammen?', wert: 40, einheit: '%', tol: 0.0025, weg: ['20 % + 20 % = 40 %'], bild: M.basen },
        { frage: 'In welchem Ansatz werden fast so viele Nukleotide eingebaut wie mit allen Enzymen?', richtig: 'im Ansatz ohne Ligase', falsch: ['im Ansatz ohne Helicase', 'im Ansatz ohne Primase', 'in keinem der Ansätze'], erkl: 'Ohne Ligase liegt der Einbau bei 96 Prozent.', bild: M.ansatz },
      ],
      mittel: [
        { frage: 'Warum werden ohne Primase kaum Nukleotide eingebaut?', richtig: 'Der DNA-Polymerase fehlt ein 3′-Ende zum Anbauen.', falsch: ['Der Doppelstrang kann nicht mehr getrennt werden.', 'Die fertigen Stücke werden nicht mehr verbunden.', 'Die Basen können sich nicht mehr richtig paaren.'], erkl: 'Die DNA-Polymerase verlängert nur ein vorhandenes Startstück.', bild: M.ansatz },
        { frage: 'Was trifft auf die kurzen Stücke im Ansatz ohne Ligase zu?', richtig: ['Sie gehören vor allem zum Folgestrang.', 'Sie sind nicht miteinander verknüpft.'], falsch: ['Sie entstehen, weil die Helicase zu langsam ist.', 'Sie enthalten Uracil anstelle von Thymin.'], erkl: 'Der Folgestrang wird in Okazaki-Fragmenten gebildet, die erst die Ligase verbindet.', bild: M.ansatz },
        { art: 'zahl', frage: 'Probe 1 umfasst 5000 Basenpaare. Wie viele Wasserstoffbrücken halten ihre beiden Stränge zusammen?', wert: 12000, einheit: '', tol: 0.001, weg: ['40 % sind G-C-Paare: 2000 Paare mit je 3 Brücken = 6000', '3000 A-T-Paare mit je 2 Brücken = 6000', 'zusammen 12 000'], bild: M.basen },
      ],
      schwer: [
        { frage: 'Welche Schlüsse sind begründet?', richtig: ['Probe 2 ist einzelsträngig, weil A und T verschieden häufig sind.', 'Probe 1 schmilzt bei niedrigerer Temperatur als gleich lange G-C-reiche DNA.'], falsch: ['Probe 3 ist doppelsträngig, weil sich alle Anteile zu 100 Prozent addieren.', 'Probe 2 ist RNA, weil ihre Anteile von A und T voneinander abweichen.'], erkl: 'In einem Doppelstrang sind A und T gleich häufig. G-C-Paare haben eine Wasserstoffbrücke mehr als A-T-Paare.', bild: M.basen },
        { frage: 'Welcher Ansatz fehlt, um zu prüfen, ob der Einbau wirklich von einer DNA-Vorlage abhängt?', richtig: 'alle Enzyme und Nukleotide, aber keine Vorlagen-DNA', falsch: ['Vorlagen-DNA und Nukleotide mit doppelter Enzymmenge', 'Vorlagen-DNA ohne Enzyme und auch ohne Nukleotide', 'alle Enzyme ohne Ligase bei höherer Temperatur'], erkl: 'Nur wenn sich allein die Vorlage ändert, lässt sich ihr Einfluss beurteilen.', bild: M.ansatz },
        { art: 'offen', frage: 'Begründe anhand der Tabelle, dass die Ligase für den Einbau der Nukleotide kaum nötig ist, für die Replikation aber trotzdem.', muster: 'Ohne Ligase werden 96 Prozent der Nukleotide eingebaut. Das Anknüpfen an das 3′-Ende übernimmt also die DNA-Polymerase. Die neuen Stücke bleiben aber teils kurz, weil sie nicht verbunden werden. Ein durchgehender Tochterstrang entsteht erst mit Ligase.', punkte: ['Einbau fast unverändert', 'Aufgabe der Polymerase', 'Fragmente bleiben unverbunden'], bild: M.ansatz },
      ] },
  ],
};

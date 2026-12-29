import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  gas: linien({ titel: 'CO₂ in einer Glasglocke mit Pflanze', modell: true, x: 'Uhrzeit in h', y: 'CO₂-Gehalt in ppm', reihen: [['mit Pflanze', [[0, 500], [4, 560], [8, 580], [12, 440], [16, 340], [20, 380], [24, 460]]], ['Glocke ohne Pflanze', [[0, 500], [4, 500], [8, 500], [12, 500], [16, 500], [20, 500], [24, 500]]]] }),
  vgl: tabelle({ titel: 'Drei Kulturen von Mikroorganismen', modell: true, kopf: ['Kultur', 'Licht nötig', 'CO₂ als Quelle', 'wächst auf'], zeilen: [['K', 'ja', 'ja', 'Salzlösung'], ['L', 'nein', 'ja', 'Salz mit NH₄⁺'], ['M', 'nein', 'nein', 'Zuckerlösung']] }),
};
const B = begriffe([
  ['Assimilation', 'Aufbau körpereigener Stoffe aus aufgenommenen'],
  ['Dissimilation', 'Abbau organischer Stoffe zur Gewinnung von Energie'],
  ['autotroph', 'baut organische Stoffe aus anorganischen auf'],
  ['heterotroph', 'ist auf organische Stoffe anderer angewiesen'],
  ['Chemosynthese', 'Aufbau organischer Stoffe mit Energie aus der Oxidation anorganischer Stoffe'],
  ['aerob', 'mit Sauerstoff'],
  ['anaerob', 'ohne Sauerstoff'],
]);
const A = aussagen([
  'Auch Pflanzen betreiben Zellatmung.',
  'Chemosynthese kommt ohne Licht aus.',
  'ATP-Synthasen gibt es in Chloroplasten und Mitochondrien.',
  'Der Aufbau von Glykogen aus Glucose ist eine heterotrophe Assimilation.',
  'Gärung ist eine anaerobe Dissimilation.',
], [
  ['Pflanzen atmen nur nachts.', 'Zellatmung läuft ständig. Am Tag überwiegt im Licht die Fotosynthese.'],
  ['Zellatmung ist einfach die umgekehrte Fotosynthese.', 'Nur die Gesamtgleichung sieht umgekehrt aus. Orte, Enzyme und Teilschritte sind verschieden.'],
  ['Pilze sind autotroph, weil sie im Boden wachsen.', 'Sie leben heterotroph von organischen Stoffen.'],
  ['Bei der Fotosynthese ist Sauerstoff der letzte Elektronenempfänger.', 'Es ist NADP⁺. Sauerstoff ist es bei der Zellatmung.'],
]);
export default {
  einstieg: 'Pflanze und Mensch nutzen dasselbe Rad: Protonen treiben eine winzige Turbine und laden ATP auf.',
  abschnitte: [
    { titel: 'Auf- und Abbau', teile: [
      { art: 'tabelle', kopf: ['**Assimilation** (Aufbau, braucht Energie)', '**Dissimilation** (Abbau, liefert Energie)'], zeilen: [['autotroph: Fotosynthese, Chemosynthese', 'aerob: Zellatmung'], ['heterotroph: Aufbau aus aufgenommenen Stoffen', 'anaerob: Gärungen']] },
      '**Chemosynthese** nutzt die Oxidation anorganischer Stoffe statt Licht, zum Beispiel bei nitrifizierenden Bakterien oder Schwefelbakterien an heißen Tiefseequellen.',
    ] },
    { titel: 'Fotosynthese und Zellatmung im Vergleich', teile: [
      { art: 'bild', ...S.verknuepfung, unterschrift: 'Was der eine Vorgang abgibt, braucht der andere.' },
      { art: 'tabelle', kopf: ['Merkmal', 'Fotosynthese', 'Zellatmung'], zeilen: [['Ort', 'Chloroplast', 'Zellplasma und Mitochondrium'], ['Elektronen von', 'Wasser', 'NADH, FADH₂ (aus Glucose)'], ['Elektronen an', 'NADP⁺', 'Sauerstoff'], ['Protonen sammeln sich im', 'Thylakoidinnenraum', 'Intermembranraum'], ['Coenzym', 'NADPH', 'NADH, FADH₂'], ['ATP', 'gebildet und im Calvin-Zyklus verbraucht', 'Überschuss für die Zelle'], ['Energie', 'Licht zu chemischer Energie', 'chemische Energie zu ATP und Wärme']] },
      { art: 'merke', text: 'Beide Vorgänge bauen einen Protonengradienten auf und nutzen ihn mit der ATP-Synthase.' },
    ] },
    { titel: 'Wohin mit der Glucose?', teile: [
      { art: 'tabelle', kopf: ['Verwendung', 'Beispiel'], zeilen: [['Betriebsstoff', 'Zellatmung'], ['Speicher', 'Stärke, Glykogen, Fett'], ['Baustoff', 'Zellulose'], ['Ausgangsstoff', 'Aminosäuren (mit Stickstoff aus Nitrat), Nukleotide']] },
      'Grüne Pflanzen betreiben Tag und Nacht Zellatmung, Fotosynthese nur im Licht.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzen atmen nur nachts.', richtig: 'Zellatmung läuft ständig. Am Tag überwiegt im Licht die Fotosynthese.' },
      { art: 'irrtum', falsch: 'Zellatmung ist einfach die umgekehrte Fotosynthese.', richtig: 'Nur die Gesamtgleichung sieht umgekehrt aus. Orte, Enzyme und Teilschritte sind verschieden.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beide Vorgänge bauen einen Protonengradienten auf und nutzen ihn mit der ATP-Synthase.'] }] },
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
        { art: 'sortieren', frage: 'Assimilation oder Dissimilation?', gruppen: { Assimilation: ['Fotosynthese', 'Glykogenaufbau', 'Chemosynthese'], Dissimilation: ['Zellatmung', 'Milchsäuregärung'] } },
        { art: 'sortieren', frage: 'Autotroph oder heterotroph?', gruppen: { autotroph: ['Moos', 'Grünalge', 'nitrifizierendes Bakterium'], heterotroph: ['Champignon', 'Regenwurm'] } },
        { art: 'zuordnen', frage: 'Wohin gelangen am Ende die Elektronen?', paare: [['Fotosynthese', 'NADP⁺'], ['Zellatmung', 'Sauerstoff'], ['Milchsäuregärung', 'Pyruvat']] },
        { frage: 'Welche Lebewesen nutzen Chemosynthese?', richtig: 'nitrifizierende Bakterien', falsch: ['gärende Hefepilze', 'einzellige Grünalgen', 'zersetzende Schimmelpilze'], erkl: 'Sie gewinnen Energie aus der Oxidation anorganischer Stoffe und bauen damit organische Stoffe auf.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Lebewesen, die organische Stoffe aus anorganischen aufbauen, sind {autotroph}. Wer auf organische Stoffe anderer angewiesen ist, ist {heterotroph}.', dazu: ['anaerob', 'homoiotherm'] },
        { art: 'zuordnen', frage: 'Wofür wird Glucose verwendet?', paare: [['Stärke', 'Speicherstoff der Pflanze'], ['Glykogen', 'Speicherstoff von Tieren und Pilzen'], ['Zellulose', 'Baustoff der Zellwand'], ['Zellatmung', 'Gewinnung von ATP']] },
        A.eine,
      ],
      mittel: [
        { frage: 'Eine Pflanze steht 24 Stunden in einem geschlossenen Glas, 12 Stunden davon im hellen Licht. Wann steigt der Gehalt an Kohlenstoffdioxid?', richtig: 'im Dunkeln', falsch: ['im hellen Licht', 'immer gleich schnell', 'nie'] },
        { frage: 'Was gilt für Chloroplast und Mitochondrium?', richtig: ['Sie haben eine doppelte Membran.', 'Sie enthalten eigene DNA.', 'Sie bilden ATP mit einem Protonengradienten.'], falsch: ['Sie kommen in jeder Zelle vor.', 'Sie spalten beide Wasser mit Licht.'] },
        { frage: 'Röhrenwürmer an Tiefseequellen haben keinen Darm. Wovon leben sie?', richtig: 'von organischen Stoffen ihrer Schwefelbakterien', falsch: ['von Licht aus dem Magma', 'von Fotosynthese in der Haut', 'nur von Wasser'] },
        { frage: 'Eine Kartoffelknolle wächst im dunklen Boden und bildet Stärke. Woher stammt der Kohlenstoff der Stärke letztlich?', richtig: 'aus Kohlenstoffdioxid, das die Blätter gebunden haben', falsch: ['aus Kohlenstoffdioxid, das die Knolle im Dunkeln fixiert', 'aus Mineralsalzen, welche die Wurzel aktiv aufgenommen hat', 'aus Wasser, das die Knolle in Kohlenstoff umgewandelt hat'], erkl: 'Zucker aus der Fotosynthese wird über das Phloem in die Knolle transportiert und dort als Stärke gespeichert.' },
        { art: 'sortieren', frage: 'Welcher Stoffwechseltyp liegt vor?', gruppen: { fotoautotroph: ['Buche', 'Cyanobakterium'], chemoautotroph: ['Schwefelbakterium der Tiefsee', 'Nitritbakterium'], heterotroph: ['Fliegenpilz', 'Mensch'] } },
        { frage: 'Was haben die Lichtreaktion und die Atmungskette gemeinsam?', richtig: ['Elektronen wandern über Redoxsysteme einer Membran.', 'Ein Protonengradient wird aufgebaut.', 'Eine ATP-Synthase nutzt den Gradienten.'], falsch: ['Wasser wird mithilfe von Licht gespalten.', 'Sauerstoff ist der letzte Elektronenempfänger.'], erkl: 'Das Prinzip der chemiosmotischen ATP-Bildung ist gleich. Elektronenquelle und Empfänger unterscheiden sich.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Verfolge ein Kohlenstoffatom aus der Luft bis in das Fett einer Kuh und zurück. Nenne die Vorgänge.', muster: 'CO₂ gelangt durch Spaltöffnungen ins Blatt und wird im Calvin-Zyklus in Zucker eingebaut. Daraus entsteht Zellulose im Gras. Im Pansen spalten Mikroorganismen sie, die Kuh baut aus den Bruchstücken Fett auf (heterotrophe Assimilation). Beim Abbau des Fetts in der Zellatmung wird CO₂ im Tricarbonsäurezyklus frei und ausgeatmet.' },
        { art: 'offen', frage: 'Ein Entkoppler macht innere Mitochondrienmembran und Thylakoidmembran für Protonen durchlässig. Vergleiche die Folgen.', muster: 'In beiden Fällen gleicht sich der Protonengradient aus, die ATP-Synthase steht still. Der Elektronentransport läuft weiter, Sauerstoff wird in Mitochondrien verbraucht und in Chloroplasten gebildet. Die Energie wird als Wärme frei. Im Chloroplasten fehlt ATP für den Calvin-Zyklus, in den Mitochondrien für die ganze Zelle.' },
        { frage: 'In einem abgedichteten, belichteten Glas leben eine Wasserpflanze und eine Schnecke lange. Welche Aussage ist richtig?', richtig: 'Stoffe kreisen im Glas, Energie muss als Licht nachkommen.', falsch: ['Energie kreist im Glas, Stoffe müssen als Gas nachkommen.', 'Stoffe und Energie kreisen, das Glas braucht gar nichts.', 'Die Schnecke liefert der Pflanze Energie in Form von Wärme.'], erkl: 'Kohlenstoffdioxid und Sauerstoff werden wechselseitig genutzt. Energie geht ständig als Wärme verloren.' },
        { frage: 'Keimende Erbsen in einem Gefäß erwärmen ihre Umgebung. Welcher Kontrollansatz zeigt, dass ihr Stoffwechsel die Ursache ist?', richtig: 'gleich viele abgekochte, desinfizierte Erbsen im gleichen Gefäß', falsch: ['gleich viele keimende Erbsen in einem wärmeren zweiten Gefäß', 'doppelt so viele keimende Erbsen in einem größeren Gefäß', 'ein leeres Gefäß, das zusätzlich in der Sonne aufgestellt wird'], erkl: 'Die Kontrolle unterscheidet sich nur darin, dass die Samen nicht mehr leben. Die Desinfektion verhindert Wärme durch Mikroorganismen.' },
        { art: 'offen', frage: 'Ein Mensch isst Brot und atmet später Kohlenstoffdioxid aus. Erkläre den Weg mit den Begriffen Assimilation und Dissimilation und berücksichtige den Energieverbleib.', muster: 'Die Stärke des Brots wird im Verdauungstrakt zu Glucose gespalten und aufgenommen. Ein Teil wird in Leber und Muskeln zu Glykogen aufgebaut, das ist heterotrophe Assimilation. Bei Bedarf wird Glucose in der Zellatmung abgebaut, dabei entsteht CO₂ beim Abbau von Pyruvat und im Tricarbonsäurezyklus. Ein Teil der Energie wird in ATP gebunden, der Rest als Wärme frei.', punkte: ['Verdauung zu Glucose', 'heterotrophe Assimilation', 'Dissimilation in der Zellatmung', 'ATP und Wärme'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Wann ist der CO₂-Gehalt in der Glocke mit Pflanze am niedrigsten?', richtig: 'um 16 Uhr', falsch: ['um 8 Uhr', 'um 12 Uhr', 'um 24 Uhr'], erkl: 'Um 16 Uhr liegt die Kurve bei 340 ppm.', bild: M.gas },
        { art: 'zahl', frage: 'Wie hoch ist der CO₂-Gehalt mit Pflanze um 8 Uhr?', wert: 580, einheit: 'ppm', tol: 0.001, weg: ['Der Punkt bei 8 Uhr liegt bei 580 ppm.'], bild: M.gas },
        { frage: 'Welche Kultur ist heterotroph?', richtig: 'Kultur M', falsch: ['Kultur K', 'Kultur L', 'keine der drei'], erkl: 'Kultur M nutzt nicht Kohlenstoffdioxid, sondern Zucker als Kohlenstoffquelle.', bild: M.vgl },
      ],
      mittel: [
        { frage: 'Zu welchem Stoffwechseltyp passt Kultur L?', richtig: 'chemoautotroph, etwa nitrifizierende Bakterien', falsch: ['fotoautotroph, etwa einzellige Grünalgen', 'heterotroph, etwa Hefen auf Fruchtsaft', 'fotoautotroph, etwa Cyanobakterien'], erkl: 'Sie braucht kein Licht, nutzt CO₂ und gewinnt Energie aus der Oxidation von Ammonium.', bild: M.vgl },
        { frage: 'Was gilt zwischen 8 und 16 Uhr?', richtig: ['Die Pflanze bindet mehr CO₂, als sie abgibt.', 'Die Zellatmung läuft weiterhin ab.', 'Die apparente Fotosynthese ist positiv.'], falsch: ['Die Pflanze hat ihre Atmung eingestellt.', 'Die Assimilation ist kleiner als die Atmung.'], erkl: 'Der sinkende Gehalt zeigt einen Überschuss der Fotosynthese gegenüber der Atmung, die ständig läuft.', bild: M.gas },
        { art: 'zahl', frage: 'Um wie viel ppm sinkt der CO₂-Gehalt mit Pflanze zwischen 8 und 16 Uhr?', wert: 240, einheit: 'ppm', tol: 0.001, weg: ['580 − 340 = 240 ppm'], bild: M.gas },
      ],
      schwer: [
        { frage: 'Wozu dient die Glocke ohne Pflanze?', richtig: 'Sie zeigt, dass sich der Gehalt ohne Pflanze nicht von allein ändert.', falsch: ['Sie liefert der Pflanze nachts zusätzliches Kohlenstoffdioxid.', 'Sie misst, wie viel Sauerstoff die Pflanze am Tag gebildet hat.', 'Sie ersetzt eine Wiederholung des Versuchs mit weiteren Pflanzen.'], erkl: 'Die Kontrolle schließt Lecks oder Schwankungen durch Licht und Temperatur als Ursache aus. Wiederholungen braucht man trotzdem.', bild: M.gas },
        { frage: 'Die drei Kulturen erhalten nur noch Salzlösung und Ammonium im Dunkeln. Welche Vorhersagen sind begründet?', richtig: ['Kultur L kann weiterwachsen.', 'Kultur K kann auf Dauer nicht wachsen.', 'Kultur M fehlt die Quelle für Kohlenstoff und Energie.'], falsch: ['Kultur K stellt sofort auf Chemosynthese um.', 'Kultur M bindet ersatzweise CO₂ mit Ammonium.'], erkl: 'Jeder Typ ist auf seine Energiequelle angewiesen. Die Daten geben keinen Hinweis, dass eine Kultur ihren Typ wechselt.', bild: M.vgl },
        { art: 'offen', frage: 'Erkläre den Verlauf der Kurve mit Pflanze über 24 Stunden und begründe, was der etwas niedrigere Endwert bedeutet.', muster: 'Nachts findet nur Zellatmung statt, CO₂ steigt. Mit zunehmendem Licht überschreitet die Fotosynthese den Kompensationspunkt, CO₂ wird verbraucht. Am späten Nachmittag sinkt die Lichtstärke, die Atmung überwiegt wieder. Am Ende liegt der Gehalt mit 460 ppm unter dem Startwert, die Pflanze hat also in 24 Stunden netto Kohlenstoff gebunden und Biomasse aufgebaut.', punkte: ['Atmung nachts', 'Fotosynthese am Tag', 'Kompensationspunkt', 'Nettogewinn an Kohlenstoff'], bild: M.gas },
      ] },
  ],
};

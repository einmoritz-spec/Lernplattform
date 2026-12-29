import { aussagen, begriffe } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Eine Pflanze steht 24 Stunden in einem geschlossenen Glas, 12 Stunden davon im hellen Licht. Wann steigt der Gehalt an Kohlenstoffdioxid?', richtig: 'im Dunkeln', falsch: ['im hellen Licht', 'immer gleich schnell', 'nie'] },
        { frage: 'Was gilt für Chloroplast und Mitochondrium?', richtig: ['Sie haben eine doppelte Membran.', 'Sie enthalten eigene DNA.', 'Sie bilden ATP mit einem Protonengradienten.'], falsch: ['Sie kommen in jeder Zelle vor.', 'Sie spalten beide Wasser mit Licht.'] },
        { frage: 'Röhrenwürmer an Tiefseequellen haben keinen Darm. Wovon leben sie?', richtig: 'von organischen Stoffen ihrer Schwefelbakterien', falsch: ['von Licht aus dem Magma', 'von Fotosynthese in der Haut', 'nur von Wasser'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Verfolge ein Kohlenstoffatom aus der Luft bis in das Fett einer Kuh und zurück. Nenne die Vorgänge.', muster: 'CO₂ gelangt durch Spaltöffnungen ins Blatt und wird im Calvin-Zyklus in Zucker eingebaut. Daraus entsteht Zellulose im Gras. Im Pansen spalten Mikroorganismen sie, die Kuh baut aus den Bruchstücken Fett auf (heterotrophe Assimilation). Beim Abbau des Fetts in der Zellatmung wird CO₂ im Tricarbonsäurezyklus frei und ausgeatmet.' },
        { art: 'offen', frage: 'Ein Entkoppler macht innere Mitochondrienmembran und Thylakoidmembran für Protonen durchlässig. Vergleiche die Folgen.', muster: 'In beiden Fällen gleicht sich der Protonengradient aus, die ATP-Synthase steht still. Der Elektronentransport läuft weiter, Sauerstoff wird in Mitochondrien verbraucht und in Chloroplasten gebildet. Die Energie wird als Wärme frei. Im Chloroplasten fehlt ATP für den Calvin-Zyklus, in den Mitochondrien für die ganze Zelle.' },
        A.berichtige,
      ] },
  ],
};

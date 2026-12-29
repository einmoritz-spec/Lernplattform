import { aussagen, begriffe, besch, bild } from '../helfer.js';
const B = begriffe([
  ['Kompartiment', 'durch Membranen abgegrenzter Reaktionsraum'],
  ['raues ER', 'Membransystem mit Ribosomen, bildet Export- und Membranproteine'],
  ['Golgi-Apparat', 'Membranstapel, der Proteine verändert, sortiert und verpackt'],
  ['Lysosom', 'Vesikel mit Verdauungsenzymen'],
  ['Eucyte', 'Zelle mit Zellkern'],
  ['Procyte', 'Zelle ohne Zellkern'],
  ['Endosymbiontentheorie', 'Erklärung der Herkunft von Mitochondrien und Chloroplasten aus aufgenommenen Prokaryoten'],
  ['Histone', 'Proteine, um die sich die DNA der Eukaryoten wickelt'],
]);
const A = aussagen([
  'Ribosomen besitzen keine Membran.',
  'Mitochondrien enthalten eigene DNA.',
  'Lysosomen haben einen sauren Innenraum.',
  'Das glatte ER bildet Lipide.',
  'Pflanzenzellen besitzen auch Mitochondrien.',
], [
  ['Pflanzenzellen haben Chloroplasten anstelle von Mitochondrien.', 'Sie haben beides. Auch Pflanzen gewinnen ATP durch Zellatmung.'],
  ['Prokaryoten sind primitive Zellen ohne Stoffwechselleistung.', 'Sie besitzen sehr vielfältige Stoffwechselwege und besiedeln fast alle Lebensräume.'],
  ['Exportproteine entstehen an freien Ribosomen und verlassen die Zelle direkt.', 'Sie entstehen am rauen ER und gelangen über den Golgi-Apparat in Vesikeln zur Zellmembran.'],
  ['Ribosomen sind von einer Membran umgeben.', 'Sie bestehen aus rRNA und Proteinen, ohne Membran.'],
]);
export default {
  einstieg: 'Ein Elektronenmikroskop zeigt Einzelheiten, die tausendmal feiner sind als ein Haar. In der Zelle öffnet sich eine Fabrik mit getrennten Abteilungen.',
  abschnitte: [
    { titel: 'Bau der tierischen Zelle', teile: [
      bild('tierzelle-schema', 'Tierische Zelle, wie man sie aus elektronenmikroskopischen Bildern kennt'),
      { art: 'tabelle', kopf: ['Organell', 'Membran', 'Aufgabe'], zeilen: [['Zellkern', 'doppelt', 'enthält die DNA, Ort von Replikation und Transkription'], ['Mitochondrium', 'doppelt', 'Zellatmung, ATP-Bildung'], ['raues ER', 'einfach', 'Bildung von Membran- und Exportproteinen an Ribosomen'], ['glattes ER', 'einfach', 'Lipidsynthese, Entgiftung, Calciumspeicher'], ['Golgi-Apparat', 'einfach', 'verändert, sortiert und verpackt Proteine'], ['Lysosom', 'einfach', 'Abbau mit Enzymen bei saurem pH-Wert'], ['Ribosom', 'keine', 'Translation'], ['Zentriolen', 'keine', 'beteiligt am Spindelapparat']] },
      'Pflanzenzellen besitzen zusätzlich Zellwand, Zentralvakuole und Plastiden wie **Chloroplasten**.',
    ] },
    { titel: 'Kompartimentierung', teile: [
      'Membranen teilen die Zelle in **Kompartimente**, also Reaktionsräume. Vorteile:',
      { art: 'liste', punkte: ['Gegenläufige Vorgänge laufen gleichzeitig ab, etwa Aufbau und Abbau.', 'Jeder Raum hat eigene Bedingungen, zum Beispiel pH 5 im Lysosom.', 'Enzyme und Substrate sind an einem Ort konzentriert.', 'An Membranen lassen sich Konzentrationsgefälle aufbauen.'] },
      '**Oberflächenvergrößerung** steigert den Umsatz: Cristae im Mitochondrium, Thylakoide im Chloroplasten, Mikrovilli der Darmzelle.',
      { art: 'merke', text: 'Kompartimentierung ermöglicht, dass in einer Zelle viele verschiedene Reaktionen ungestört nebeneinander ablaufen.' },
    ] },
    { titel: 'Endosymbiontentheorie', teile: [
      'Mitochondrien und Chloroplasten stammen von aufgenommenen Prokaryoten ab. Dafür sprechen die doppelte Membran, eigene ringförmige DNA, eigene 70S-Ribosomen und die Vermehrung durch Teilung.',
      { art: 'tabelle', kopf: ['Merkmal', 'Procyte', 'Eucyte'], zeilen: [['Größe', 'etwa 1 bis 10 µm', 'etwa 10 bis 100 µm'], ['Erbgut', 'ringförmige DNA im Zellplasma, oft Plasmide', 'lineare DNA mit Histonen im Zellkern'], ['Ribosomen', '70S', '80S im Zellplasma'], ['Kompartimente', 'kaum', 'viele']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzenzellen haben Chloroplasten anstelle von Mitochondrien.', richtig: 'Sie haben beides. Auch Pflanzen gewinnen ATP durch Zellatmung.' },
      { art: 'irrtum', falsch: 'Prokaryoten sind primitive Zellen ohne Stoffwechselleistung.', richtig: 'Sie besitzen sehr vielfältige Stoffwechselwege und besiedeln fast alle Lebensräume.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Kompartimentierung ermöglicht, dass in einer Zelle viele verschiedene Reaktionen ungestört nebeneinander ablaufen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('tierzelle-schema', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('tierzelle-schema', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('tierzelle-schema', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Wie viele Membranen umgeben das Organell?', gruppen: { zwei: ['Zellkern', 'Mitochondrium', 'Chloroplast'], eine: ['Lysosom', 'Golgi-Apparat'], keine: ['Ribosom'] } },
        { art: 'zuordnen', frage: 'Wo läuft der Vorgang ab?', paare: [['Zellatmung', 'Mitochondrium'], ['Translation', 'Ribosom'], ['Fotosynthese', 'Chloroplast'], ['Abbau alter Zellteile', 'Lysosom']] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den Weg eines Exportproteins.', folge: ['Gen im Zellkern', 'mRNA im Zellplasma', 'Ribosom am rauen ER', 'Golgi-Apparat', 'Vesikel', 'Exocytose'] },
        { frage: 'Zellen der Bauchspeicheldrüse, die Verdauungsenzyme abgeben, haben besonders viel', richtig: 'raues ER', falsch: ['glattes ER', 'Zellwand', 'Chloroplasten'] },
        { frage: 'Welche Befunde stützen die Endosymbiontentheorie?', richtig: ['Mitochondrien besitzen ringförmige DNA.', 'Chloroplasten enthalten 70S-Ribosomen.', 'Mitochondrien vermehren sich durch Teilung.'], falsch: ['Der Zellkern enthält Histone.', 'Lysosomen sind sauer.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Antibiotika wie Tetracyclin hemmen 70S-Ribosomen. Erkläre, warum sie Bakterien treffen und trotzdem Nebenwirkungen beim Menschen denkbar sind.', muster: 'Bakterien besitzen 70S-Ribosomen, ihre Translation wird gehemmt. Im Zellplasma menschlicher Zellen liegen 80S-Ribosomen. Mitochondrien enthalten aber Ribosomen, die den bakteriellen ähneln. Ihre Proteinbildung kann gestört werden, besonders in Zellen mit hohem Energiebedarf.' },
        { art: 'offen', frage: 'Vergleiche eine Herzmuskelzelle und eine weiße Fettzelle nach ihrer Zahl an Mitochondrien und begründe.', muster: 'Herzmuskelzellen arbeiten ununterbrochen und brauchen viel ATP. Sie enthalten Tausende Mitochondrien mit vielen Cristae. Weiße Fettzellen speichern vor allem Fett, ihr ATP-Bedarf ist gering, sie haben nur wenige.' },
        A.berichtige,
      ] },
  ],
};

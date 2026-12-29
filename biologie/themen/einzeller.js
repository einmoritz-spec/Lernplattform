import { aussagen, begriffe, besch, bild } from '../helfer.js';
const B = begriffe([
  ['Einzeller', 'Lebewesen aus einer einzigen Zelle'],
  ['Vielzeller', 'Lebewesen aus vielen spezialisierten Zellen'],
  ['Zellkolonie', 'Verband gleicher Zellen, die auch einzeln leben könnten'],
  ['Arbeitsteilung', 'Aufteilung verschiedener Aufgaben auf verschiedene Zellen'],
  ['Wimpern', 'kurze, bewegliche Fortsätze zur Fortbewegung'],
  ['Geißel', 'langer, beweglicher Faden zur Fortbewegung'],
  ['pulsierende Vakuole', 'pumpt überschüssiges Wasser aus der Zelle'],
  ['Nahrungsvakuole', 'Bläschen, in dem ein Einzeller Nahrung verdaut'],
]);
const A = aussagen([
  'Das Pantoffeltierchen besteht aus einer Zelle.',
  'Euglena besitzt Chloroplasten.',
  'Bei Volvox gibt es verschiedene Zelltypen.',
  'Die Zellen eines Vielzellers sind aufeinander angewiesen.',
  'Einzeller zeigen alle Merkmale des Lebens.',
], [
  ['Einzeller sind keine richtigen Lebewesen.', 'Sie zeigen alle Merkmale des Lebens, alles geschieht in einer Zelle.'],
  ['Der Mensch stammt von Volvox ab.', 'Volvox ist ein heutiges Lebewesen. Er zeigt als Modell, wie Vielzelligkeit entstehen kann.'],
  ['Das Pantoffeltierchen atmet mit einer kleinen Lunge.', 'Es nimmt Sauerstoff über die gesamte Zelloberfläche auf.'],
  ['Alle Einzeller sind Krankheitserreger.', 'Die meisten sind harmlos, viele sind wichtig als Nahrung oder Sauerstofflieferanten.'],
]);
export default {
  einstieg: 'Ein Tropfen Teichwasser steckt voller Leben. Viele seiner Bewohner bestehen aus einer einzigen Zelle.',
  abschnitte: [
    { titel: 'Ein Leben in einer Zelle', teile: [
      bild('paramecium'),
      '**Einzeller** erledigen alles in einer Zelle: sich bewegen, ernähren, Stoffe ausscheiden, fortpflanzen. Das **Pantoffeltierchen** schwimmt mit Tausenden **Wimpern**. Bakterien strudelt es in den Zellmund, in **Nahrungsvakuolen** werden sie verdaut. Wasser, das ständig eindringt, pumpt eine **pulsierende Vakuole** wieder hinaus.',
      bild('euglena', 'Augentierchen im Lichtmikroskop'),
      'Das **Augentierchen** (Euglena) hat Chloroplasten und eine lange Geißel. Ein Augenfleck hilft ihm, zum Licht zu schwimmen.',
    ] },
    { titel: 'Vom Einzeller zum Vielzeller', teile: [
      { art: 'tabelle', kopf: ['Stufe', 'Beispiel', 'Kennzeichen'], zeilen: [['Einzeller', 'Chlamydomonas', 'eine Zelle macht alles'], ['Zellkolonie', 'Gonium', 'wenige gleiche Zellen, einzeln lebensfähig'], ['einfacher Vielzeller', 'Volvox (Kugelalge)', 'Körperzellen und Fortpflanzungszellen, Arbeitsteilung'], ['Vielzeller', 'Mensch, Eiche', 'viele Zelltypen, Gewebe und Organe']] },
      bild('volvox', 'Kugelalge Volvox mit Tochterkugeln'),
      'Bei **Volvox** können sich nur noch einige Zellen fortpflanzen, die Körperzellen altern und sterben. **Arbeitsteilung** macht leistungsfähiger, aber die einzelne Zelle kann allein nicht mehr leben. Die heutigen Algen sind Modelle dafür, wie Vielzeller entstanden sein könnten. Sie sind nicht selbst unsere Vorfahren.',
      { art: 'merke', text: 'Beim Vielzeller sind Zellen spezialisiert und aufeinander angewiesen.' },
    ] },
    { titel: 'Wozu Algen gut sind', teile: [
      'Algen im Meer erzeugen einen großen Teil des Sauerstoffs der Erde und stehen am Anfang vieler Nahrungsketten. Menschen nutzen sie als Nahrung, für Kosmetik und als Verdickungsmittel (Agar, Carrageen).',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Einzeller sind keine richtigen Lebewesen.', richtig: 'Sie zeigen alle Merkmale des Lebens, alles geschieht in einer Zelle.' },
      { art: 'irrtum', falsch: 'Der Mensch stammt von Volvox ab.', richtig: 'Volvox ist ein heutiges Lebewesen. Er zeigt als Modell, wie Vielzelligkeit entstehen kann.' },
    ] },
  ],
  versuche: [
    { titel: 'Leben im Heuaufguss', material: ['Heu', 'Einmachglas', 'Teich- oder Regenwasser', 'Pipette', 'Objektträger', 'Deckglas', 'etwas Watte', 'Mikroskop'], schritte: ['Übergieße eine Handvoll Heu im Glas mit dem Wasser.', 'Lass es offen bei Zimmertemperatur ohne direkte Sonne stehen.', 'Entnimm nach einer Woche einen Tropfen von der Oberfläche.', 'Lege einige Wattefasern dazu, damit die Einzeller langsamer schwimmen.', 'Vergleiche die Probe nach zwei und drei Wochen.'], beobachtung: 'Zuerst findet man viele Bakterien, später Pantoffeltierchen und andere Wimpertierchen, die sich schnell bewegen.', auswertung: ['Bakterien vermehren sich von den Stoffen aus dem Heu. Von ihnen ernähren sich die Einzeller. So entsteht eine kleine Nahrungskette.'], sicherheit: 'Nicht einatmen, nicht trinken, Hände waschen und den Aufguss danach in die Toilette geben.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beim Vielzeller sind Zellen spezialisiert und aufeinander angewiesen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('paramecium', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('paramecium'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('paramecium', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Zellbestandteil?', paare: [['Wimpern', 'Fortbewegung'], ['Nahrungsvakuole', 'Verdauung'], ['pulsierende Vakuole', 'Wasser hinauspumpen'], ['Großkern', 'Steuerung']] },
        { art: 'reihenfolge', frage: 'Ordne vom einfachsten zum kompliziertesten Aufbau.', folge: ['Chlamydomonas', 'Gonium', 'Volvox', 'Mensch'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Pantoffeltierchen wird aus Süßwasser in reines, salzfreies Wasser gesetzt. Was passiert mit der pulsierenden Vakuole?', richtig: 'Sie arbeitet schneller.', falsch: ['Sie hört auf zu arbeiten.', 'Sie färbt sich grün.', 'Sie verdaut Nahrung.'], erkl: 'Je weniger Salze außen sind, desto mehr Wasser strömt ein.' },
        { frage: 'Woran erkennst du, dass Volvox mehr ist als eine Zellkolonie?', richtig: 'Es gibt Körperzellen und Fortpflanzungszellen.', falsch: ['Alle Zellen sind gleich.', 'Die Zellen sind grün.', 'Er lebt im Wasser.'] },
        { frage: 'Welche Vorteile hat ein Vielzeller gegenüber einem Einzeller?', richtig: ['Zellen können sich spezialisieren.', 'Er kann viel größer werden.'], falsch: ['Jede Zelle kann allein weiterleben.', 'Er braucht keine Nährstoffe.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Beim Süßwasserpolypen kann aus einem kleinen Stück ein ganzes Tier nachwachsen, beim Menschen nicht. Was sagt das über die Spezialisierung der Zellen?', muster: 'Beim Süßwasserpolypen sind viele Zellen wenig spezialisiert und können noch alle Zelltypen bilden. Beim Menschen sind die Zellen stark spezialisiert. Sie leisten einzeln mehr, können aber kaum noch andere Aufgaben übernehmen. Nur Haut oder Leber wachsen teilweise nach.' },
        { art: 'offen', frage: 'Warum kann eine einzelne Zelle nicht so groß werden wie ein Fußball? Denke an die Aufnahme von Stoffen.', muster: 'Stoffe gelangen über die Oberfläche in die Zelle. Wächst die Zelle, nimmt ihr Rauminhalt schneller zu als ihre Oberfläche. Eine riesige Zelle könnte nicht genug Sauerstoff und Nährstoffe aufnehmen, und die Wege im Inneren wären zu lang.' },
        A.berichtige,
      ] },
  ],
};

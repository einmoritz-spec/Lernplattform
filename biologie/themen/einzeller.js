import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  puls: linien({ titel: 'Pulsierende Vakuole bei verschiedenem Salzgehalt', modell: true, x: 'Salzgehalt des Wassers in %', y: 'Entleerungen pro Minute', reihen: [['Pantoffeltierchen', [[0, 10], [0.2, 7], [0.4, 4], [0.6, 2], [0.8, 1]]]], art: 'punkte' }),
};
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
        { frage: 'Womit bewegt sich das Augentierchen vorwärts?', richtig: 'mit einer langen Geißel', falsch: ['mit vielen kurzen Wimpern', 'mit kleinen Scheinfüßen', 'mit seinem Augenfleck'], erkl: 'Euglena hat eine Geißel, der Augenfleck hilft nur bei der Orientierung zum Licht.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Das Pantoffeltierchen schwimmt mit {Wimpern}. Es verdaut Bakterien in {Nahrungsvakuolen}. Überschüssiges Wasser entfernt die {pulsierende Vakuole}.', dazu: ['Geißeln', 'Zellwand'] },
        { art: 'sortieren', frage: 'Einzeller oder Vielzeller?', gruppen: { Einzeller: ['Pantoffeltierchen', 'Augentierchen', 'Chlamydomonas'], Vielzeller: ['Volvox', 'Eiche', 'Regenwurm'] } },
        { frage: 'Wie oft entleert sich die Vakuole bei 0,2 % Salzgehalt in einer Minute?', richtig: '7-mal', falsch: ['10-mal', '4-mal', '2-mal'], erkl: 'Der Punkt bei 0,2 % liegt bei 7 Entleerungen.', bild: M.puls },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Pantoffeltierchen wird aus Süßwasser in reines, salzfreies Wasser gesetzt. Was passiert mit der pulsierenden Vakuole?', richtig: 'Sie arbeitet schneller.', falsch: ['Sie hört auf zu arbeiten.', 'Sie färbt sich grün.', 'Sie verdaut Nahrung.'], erkl: 'Je weniger Salze außen sind, desto mehr Wasser strömt ein.' },
        { frage: 'Woran erkennst du, dass Volvox mehr ist als eine Zellkolonie?', richtig: 'Es gibt Körperzellen und Fortpflanzungszellen.', falsch: ['Alle Zellen sind gleich.', 'Die Zellen sind grün.', 'Er lebt im Wasser.'] },
        { frage: 'Welche Vorteile hat ein Vielzeller gegenüber einem Einzeller?', richtig: ['Zellen können sich spezialisieren.', 'Er kann viel größer werden.'], falsch: ['Jede Zelle kann allein weiterleben.', 'Er braucht keine Nährstoffe.'] },
        { frage: 'Du hältst ein Glas mit Augentierchen ins Dunkle und beleuchtest nur eine Seite. Was erwartest du?', richtig: 'Sie sammeln sich auf der hellen Seite.', falsch: ['Sie sammeln sich auf der dunklen Seite.', 'Sie verteilen sich weiter gleichmäßig.', 'Sie sinken alle sofort auf den Boden.'], erkl: 'Der Augenfleck hilft Euglena, zum Licht zu schwimmen, wo es Fotosynthese betreiben kann.' },
        { art: 'zuordnen', frage: 'Welcher Teil des Augentierchens erfüllt die Aufgabe?', paare: [['Chloroplast', 'stellt Nährstoffe her'], ['Geißel', 'sorgt für Fortbewegung'], ['Augenfleck', 'hilft beim Finden des Lichts'], ['Zellkern', 'enthält das Erbgut']] },
        { frage: 'Ein Pantoffeltierchen ist ein vollständiges Lebewesen. Welche Beobachtungen zeigen Merkmale des Lebens?', richtig: ['Es weicht einem Hindernis aus.', 'Es teilt sich in zwei Tiere.', 'Es nimmt Bakterien als Nahrung auf.'], falsch: ['Es ist durchsichtig und farblos.', 'Es liegt in einem Wassertropfen.'], erkl: 'Reizbarkeit, Fortpflanzung und Stoffwechsel sind Merkmale des Lebens, Farbe und Fundort nicht.' },
        { frage: 'Was lässt sich aus den Messwerten ablesen?', richtig: 'Je salziger das Wasser, desto seltener wird gepumpt.', falsch: ['Je salziger das Wasser, desto häufiger wird gepumpt.', 'Der Salzgehalt hat keinen Einfluss auf das Pumpen.', 'Ab 0,4 % Salz hört die Vakuole ganz auf zu pumpen.'], erkl: 'Die Werte sinken von 10 auf 1 Entleerung pro Minute, weil immer weniger Wasser eindringt.', bild: M.puls },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Beim Süßwasserpolypen kann aus einem kleinen Stück ein ganzes Tier nachwachsen, beim Menschen nicht. Was sagt das über die Spezialisierung der Zellen?', muster: 'Beim Süßwasserpolypen sind viele Zellen wenig spezialisiert und können noch alle Zelltypen bilden. Beim Menschen sind die Zellen stark spezialisiert. Sie leisten einzeln mehr, können aber kaum noch andere Aufgaben übernehmen. Nur Haut oder Leber wachsen teilweise nach.' },
        { art: 'offen', frage: 'Warum kann eine einzelne Zelle nicht so groß werden wie ein Fußball? Denke an die Aufnahme von Stoffen.', muster: 'Stoffe gelangen über die Oberfläche in die Zelle. Wächst die Zelle, nimmt ihr Rauminhalt schneller zu als ihre Oberfläche. Eine riesige Zelle könnte nicht genug Sauerstoff und Nährstoffe aufnehmen, und die Wege im Inneren wären zu lang.' },
        { frage: 'Trennt man eine Zelle von Gonium ab, lebt und teilt sie sich weiter. Eine Körperzelle von Volvox stirbt. Was folgt daraus?', richtig: 'Bei Volvox sind die Zellen aufeinander angewiesen.', falsch: ['Bei Gonium sind die Zellen aufeinander angewiesen.', 'Volvox besteht nur aus lauter gleichen Zellen.', 'Gonium hat mehr Zelltypen als die Kugelalge Volvox.'], erkl: 'Spezialisierte Zellen übernehmen nur einen Teil der Aufgaben und können allein nicht überleben.' },
        { art: 'reihenfolge', frage: 'Ein Heuaufguss wird beobachtet. Bringe die Ereignisse in die richtige Reihenfolge.', folge: ['Stoffe aus dem Heu lösen sich im Wasser', 'Bakterien vermehren sich stark', 'Pantoffeltierchen finden viel Nahrung', 'die Zahl der Pantoffeltierchen steigt'] },
        { art: 'offen', frage: 'Meerwasser enthält viel Salz. Viele Einzeller im Meer haben keine pulsierende Vakuole. Erkläre, warum sie ohne auskommen.', muster: 'Wasser strömt in eine Zelle, wenn innen mehr Stoffe gelöst sind als außen. Im salzigen Meer ist dieser Unterschied klein oder nicht vorhanden. Es dringt also kaum zusätzliches Wasser ein, das hinausgepumpt werden müsste.', punkte: ['Wassereinstrom hängt vom Salzgehalt ab', 'im Meer kaum Unterschied zwischen innen und außen', 'kein Hinauspumpen nötig'] },
        { frage: 'Ein Schüler will den Versuch wiederholen. Worauf muss er achten, damit die Werte vergleichbar sind?', richtig: ['gleiche Temperatur in allen Ansätzen', 'dieselbe Art von Einzellern verwenden', 'bei jedem Salzgehalt mehrere Tiere zählen'], falsch: ['bei jedem Salzgehalt anders lange zählen', 'Temperatur und Salzgehalt zugleich ändern'], erkl: 'Nur der Salzgehalt darf sich ändern, und mehrere Tiere gleichen Zufälle aus.', bild: M.puls },
        A.berichtige,
      ] },
  ],
};

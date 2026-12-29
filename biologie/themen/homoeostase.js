import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Homöostase', 'Aufrechterhaltung eines stabilen inneren Zustands'],
  ['Regelgröße', 'Größe, die konstant gehalten wird'],
  ['Sollwert', 'Wert, den die Regelgröße haben soll'],
  ['Störgröße', 'Einfluss, der die Regelgröße verändert'],
  ['Stellglied', 'Teil, der die Regelgröße verändert'],
  ['Resorption', 'Aufnahme von Stoffen durch die Darmwand in Blut und Lymphe'],
  ['Tracer', 'markierter Stoff, dessen Weg man verfolgen kann'],
  ['Mikrovilli', 'feine Ausstülpungen der Zellmembran, die die Oberfläche vergrößern'],
]);
const A = aussagen([
  'Glucagon regt in der Leber den Abbau von Glykogen an.',
  'Haushaltszucker ergibt keine positive Fehling-Probe.',
  'Die Biuret-Reaktion weist Proteine nach.',
  'Muskelzellen nehmen durch Insulin mehr Glucose auf.',
  'Negative Rückkopplung stabilisiert die Regelgröße.',
], [
  ['Insulin öffnet die Zellen wie ein Schlüssel für Glucose.', 'Insulin bindet außen an einen Rezeptor. Erst eine Signalkette sorgt dafür, dass Carrier in die Membran eingebaut werden.'],
  ['Zellulose liefert dem Menschen viel Energie, weil sie aus Glucose besteht.', 'Uns fehlt das Enzym Cellulase. Zellulose ist ein wichtiger Ballaststoff.'],
  ['Der Sollwert ist der gerade gemessene Wert.', 'Das ist der Istwert. Der Sollwert ist das Ziel der Regelung.'],
  ['Positive Rückkopplung hält den Blutzucker konstant.', 'Es ist negative Rückkopplung. Positive verstärkt eine Abweichung.'],
]);
export default {
  einstieg: 'Eine Glucose aus dem Brötchen kann eine Stunde später im Gehirn verbraucht oder in der Leber gespeichert sein.',
  abschnitte: [
    { titel: 'Vom Organ zur Zelle', teile: [
      { art: 'tabelle', kopf: ['Systemebene', 'Beispiel Verdauung'], zeilen: [['Organismus', 'Mensch'], ['Organsystem', 'Verdauungssystem'], ['Organ', 'Dünndarm'], ['Gewebe', 'Darmschleimhaut'], ['Zelle', 'Darmwandzelle mit Mikrovilli'], ['Organell', 'Mitochondrium'], ['Molekül', 'Amylase']] },
      '**Amylase** spaltet Stärke in Maltose, **Maltase** spaltet Maltose in Glucose. Falten, Zotten und Mikrovilli vergrößern die Fläche stark. Glucose gelangt im Symport mit Na⁺ in die Darmzelle und über Carrier ins Blut.',
      bild('zotten', 'Darmzotten'),
      '**Heterotrophe Assimilation** heißt: Aus aufgenommenen organischen Stoffen werden körpereigene, etwa Glykogen aus Glucose.',
    ] },
    { titel: 'Regelkreis', teile: [
      { art: 'bild', ...S.regelkreis, unterschrift: 'Blutzucker im Regelkreisschema nach einer Mahlzeit' },
      { art: 'tabelle', kopf: ['Fachwort', 'Blutzucker'], zeilen: [['Regelgröße', 'Glucosekonzentration im Blut'], ['Sollwert', 'etwa 90 mg je 100 ml'], ['Störgröße', 'Mahlzeit, Sport'], ['Fühler', 'B- und A-Zellen der Langerhans-Inseln'], ['Regler', 'Bauchspeicheldrüse'], ['Stellgröße', 'Insulin, Glucagon'], ['Stellglied', 'Leber, Muskel, Fettgewebe']] },
      '**Insulin** bindet an Rezeptoren in der Membran. In Muskel und Fettgewebe werden daraufhin mehr Glucose-Carrier (GLUT4) in die Membran eingebaut.',
      { art: 'modul', id: 'blutzucker', titel: 'Modell des Blutzuckers', text: 'Vergleiche den Verlauf mit und ohne Insulin.' },
      { art: 'merke', text: 'Homöostase ist das Aufrechterhalten eines stabilen inneren Zustands durch negative Rückkopplung.' },
    ] },
    { titel: 'Tracer-Methode', teile: [
      'Stoffe werden mit einem radioaktiven oder schweren Isotop **markiert**, zum Beispiel ¹⁴C-Glucose. So lässt sich verfolgen, wohin die Atome gelangen. In der Medizin zeigt die **PET** mit markierter Glucose Tumoren und aktive Hirnbereiche.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Insulin öffnet die Zellen wie ein Schlüssel für Glucose.', richtig: 'Insulin bindet außen an einen Rezeptor. Erst eine Signalkette sorgt dafür, dass Carrier in die Membran eingebaut werden.' },
      { art: 'irrtum', falsch: 'Zellulose liefert dem Menschen viel Energie, weil sie aus Glucose besteht.', richtig: 'Uns fehlt das Enzym Cellulase. Zellulose ist ein wichtiger Ballaststoff.' },
    ] },
  ],
  versuche: [
    { titel: 'Glucose, Stärke und Protein nachweisen', frage: 'Welche Nährstoffe enthalten Lebensmittel?', material: ['Proben (Traubensaft', 'Kartoffel', 'Milch', 'Eiklar', 'Honig', 'Wasser)', 'Stärke', 'Traubenzucker', 'Fehlingsche Lösungen I und II', 'Lugolsche Lösung', 'Natronlauge (10 %)', 'Kupfersulfat-Lösung (1 %)', 'Wasserbad', 'Reagenzgläser', 'Schutzbrille'], schritte: ['Stärke: Gib Lugolsche Lösung auf die Probe.', 'Glucose: Mische Fehling I und II, gib die Probe zu und erwärme im Wasserbad.', 'Protein: Gib Natronlauge zur Probe und einige Tropfen Kupfersulfat-Lösung (Biuret-Reaktion).', 'Führe jeden Test auch mit Wasser (Blindprobe) und mit dem reinen Stoff (Positivprobe) durch.', 'Trage die Ergebnisse in eine Tabelle ein.'], beobachtung: 'Stärke färbt blauschwarz. Glucose gibt einen ziegelroten Niederschlag. Protein färbt violett.', auswertung: ['Fehling zeigt reduzierende Zucker an, also auch Fructose und Maltose, aber nicht Haushaltszucker. Blind- und Positivprobe zeigen, dass die Nachweise zuverlässig arbeiten.'], sicherheit: 'Fehling II und Natronlauge ätzen, Kupfersulfat ist gesundheitsschädlich. Schutzbrille und Handschuhe, Reste in den Sammelbehälter.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Homöostase ist das Aufrechterhalten eines stabilen inneren Zustands durch negative Rückkopplung.'] }] },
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
        { art: 'zuordnen', frage: 'Nachweis und Farbe', paare: [['Stärke mit Lugolscher Lösung', 'blauschwarz'], ['Glucose mit Fehling', 'ziegelrot'], ['Protein mit Biuret', 'violett']] },
        { art: 'reihenfolge', frage: 'Ordne die Systemebenen, die größte zuerst.', folge: ['Organismus', 'Organsystem', 'Organ', 'Gewebe', 'Zelle', 'Organell'] },
        { art: 'sortieren', frage: 'Welches Hormon?', gruppen: { Insulin: ['nach dem Essen', 'Glykogenaufbau'], Glucagon: ['beim Fasten', 'Glykogenabbau'] } },
        A.eine,
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Ordne die Begriffe der Körpertemperatur zu.', paare: [['37 °C', 'Sollwert'], ['kalter Wind', 'Störgröße'], ['Zwischenhirn', 'Regler'], ['Muskelzittern', 'Stellglied arbeitet']] },
        { frage: 'Ein Lebensmittel zeigt mit Lugol keine Reaktion, mit Fehling ziegelrot, mit Biuret keine Farbe. Was könnte es sein?', richtig: 'Honig', falsch: ['Kartoffel', 'Eiklar', 'Haushaltszucker'] },
        { frage: 'Bei Typ-2-Diabetes ist Insulin oft reichlich vorhanden. Wo liegt das Problem?', richtig: 'Die Zielzellen reagieren schwächer auf Insulin.', falsch: ['Glucagon fehlt vollständig.', 'Die Leber ist entfernt.', 'Der Darm nimmt keine Glucose auf.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Tier erhält ¹⁴C-markierte Glucose. Nach einer Stunde misst man Radioaktivität in der Atemluft, im Leberglykogen und im Fettgewebe. Deute.', muster: 'Ein Teil der Glucose wurde in der Zellatmung zu ¹⁴CO₂ abgebaut. Ein Teil wurde in der Leber als Glykogen gespeichert. Ein weiterer Teil wurde zu Fett umgebaut. Glucose kann also Energie liefern und als Baustoff verschiedener Speicher dienen.' },
        { art: 'offen', frage: 'Beschreibe mit den Fachwörtern des Regelkreises, was beim Fasten geschieht.', muster: 'Die Regelgröße Blutzucker sinkt durch den Verbrauch (Störgröße) unter den Sollwert. A-Zellen messen das als Fühler. Der Regler Bauchspeicheldrüse gibt als Stellgröße Glucagon ab. Das Stellglied Leber baut Glykogen ab und gibt Glucose ins Blut. Der Istwert steigt wieder, die Abgabe von Glucagon nimmt ab: negative Rückkopplung.' },
        A.berichtige,
      ] },
  ],
};

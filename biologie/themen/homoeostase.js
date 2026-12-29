import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  aufnahme: balken({ titel: 'Glucoseaufnahme von Muskelzellen in Kultur', modell: true, y: 'Aufnahme in %', namen: ['ohne Insulin', 'mit Insulin'], reihen: [['Zellen gesund', [100, 300]], ['insulinresistent', [95, 145]]] }),
  nachweis: tabelle({ titel: 'Ergebnisse der Nachweise an vier Proben', modell: true, kopf: ['Probe', 'Lugol', 'Fehling', 'Biuret'], zeilen: [['A', 'blauschwarz', 'blau', 'blau'], ['B', 'gelbbraun', 'ziegelrot', 'blau'], ['C', 'gelbbraun', 'blau', 'violett'], ['D', 'gelbbraun', 'ziegelrot', 'violett']] }),
};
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
        { frage: 'Welches Enzym spaltet Stärke in Maltose?', richtig: 'Amylase', falsch: ['Maltase', 'Pepsin', 'Lipase'], erkl: 'Amylase spaltet die lange Stärkekette in Maltose, Maltase spaltet dann Maltose in Glucose.' },
        { frage: 'Welche Strukturen vergrößern die innere Oberfläche des Dünndarms?', richtig: ['Falten', 'Zotten', 'Mikrovilli'], falsch: ['Zellkerne'], erkl: 'Falten, Zotten und Mikrovilli vergrößern die Fläche für die Resorption.' },
        { art: 'zuordnen', frage: 'Ordne dem Regelkreis des Blutzuckers die Teile zu.', paare: [['Glucosegehalt im Blut', 'Regelgröße'], ['stärkereiche Mahlzeit', 'Störgröße'], ['Insulin', 'Stellgröße'], ['Leber', 'Stellglied']] },
        A.eine,
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Ordne die Begriffe der Körpertemperatur zu.', paare: [['37 °C', 'Sollwert'], ['kalter Wind', 'Störgröße'], ['Zwischenhirn', 'Regler'], ['Muskelzittern', 'Stellglied arbeitet']] },
        { frage: 'Ein Lebensmittel zeigt mit Lugol keine Reaktion, mit Fehling ziegelrot, mit Biuret keine Farbe. Was könnte es sein?', richtig: 'Honig', falsch: ['Kartoffel', 'Eiklar', 'Haushaltszucker'] },
        { frage: 'Bei Typ-2-Diabetes ist Insulin oft reichlich vorhanden. Wo liegt das Problem?', richtig: 'Die Zielzellen reagieren schwächer auf Insulin.', falsch: ['Glucagon fehlt vollständig.', 'Die Leber ist entfernt.', 'Der Darm nimmt keine Glucose auf.'] },
        { frage: 'Eine Heizung mit Thermostat hält die Zimmertemperatur konstant. Welcher Teil entspricht den B-Zellen als Messstelle?', richtig: 'der Temperaturfühler', falsch: ['der Heizkörper', 'das offene Fenster', 'die eingestellte Gradzahl'], erkl: 'Der Fühler misst den Istwert der Regelgröße.' },
        { art: 'zahl', frage: 'Im Blut sind etwa 90 mg Glucose je 100 ml gelöst. Wie viel Gramm sind das in 5 Litern Blut?', wert: 4.5, einheit: 'g', tol: 0.0222, weg: ['5 l = 50 · 100 ml', '50 · 90 mg = 4500 mg = 4,5 g'] },
        { art: 'reihenfolge', frage: 'Ordne die Vorgänge nach einer stärkehaltigen Mahlzeit.', folge: ['Amylase spaltet Stärke', 'Maltase setzt Glucose frei', 'Glucose gelangt ins Blut', 'B-Zellen geben Insulin ab', 'Muskelzellen bauen GLUT4 ein', 'Blutzucker sinkt wieder'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Tier erhält ¹⁴C-markierte Glucose. Nach einer Stunde misst man Radioaktivität in der Atemluft, im Leberglykogen und im Fettgewebe. Deute.', muster: 'Ein Teil der Glucose wurde in der Zellatmung zu ¹⁴CO₂ abgebaut. Ein Teil wurde in der Leber als Glykogen gespeichert. Ein weiterer Teil wurde zu Fett umgebaut. Glucose kann also Energie liefern und als Baustoff verschiedener Speicher dienen.' },
        { art: 'offen', frage: 'Beschreibe mit den Fachwörtern des Regelkreises, was beim Fasten geschieht.', muster: 'Die Regelgröße Blutzucker sinkt durch den Verbrauch (Störgröße) unter den Sollwert. A-Zellen messen das als Fühler. Der Regler Bauchspeicheldrüse gibt als Stellgröße Glucagon ab. Das Stellglied Leber baut Glykogen ab und gibt Glucose ins Blut. Der Istwert steigt wieder, die Abgabe von Glucagon nimmt ab: negative Rückkopplung.' },
        { art: 'offen', frage: 'Lange gekautes Brot schmeckt süß. Plane einen Versuch mit Kontrolle, der prüft, ob ein Stoff im Speichel dafür verantwortlich ist.', muster: 'Hypothese: Ein Enzym im Speichel spaltet Stärke. Ansatz A enthält Stärkelösung und Speichel, Ansatz B Stärkelösung und Wasser, Ansatz C Stärkelösung und abgekochten Speichel. Alle stehen gleich lange bei 37 °C. Danach prüft man mit Lugolscher Lösung und mit der Fehling-Probe. Erwartet wird nur in A ein Abbau der Stärke zu reduzierendem Zucker.', punkte: ['Hypothese', 'Kontrolle ohne Speichel oder mit abgekochtem Speichel', 'konstante Bedingungen', 'Nachweis und erwartetes Ergebnis'] },
        { frage: 'Ein Mensch mit Diabetes spritzt seine übliche Menge Insulin, lässt dann aber das Essen aus. Was ist zu erwarten?', richtig: 'Der Blutzucker sinkt weit unter den Sollwert, Unterzuckerung droht.', falsch: ['Der Blutzucker bleibt am Sollwert, weil Insulin nur bei Mahlzeiten wirkt.', 'Der Blutzucker steigt stark, weil die Leber das Insulin in Glucose umbaut.', 'Der Blutzucker schwankt nicht, weil die Störgröße vollständig wegfällt.'], erkl: 'Gespritztes Insulin wird nicht durch den Regelkreis zurückgenommen und senkt den Blutzucker auch ohne Zufuhr.' },
        { frage: 'Welche Beispiele zeigen eine negative Rückkopplung?', richtig: ['Schwitzen senkt eine erhöhte Körpertemperatur.', 'Glucagon hebt einen zu niedrigen Blutzucker an.'], falsch: ['Aktivierte Blutplättchen locken immer mehr Plättchen an.', 'Wehen setzen ein Hormon frei, das die Wehen verstärkt.'], erkl: 'Negative Rückkopplung wirkt der Abweichung entgegen, positive verstärkt sie.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie hoch ist die Aufnahme der gesunden Zellen mit Insulin?', wert: 300, einheit: '%', tol: 0.0167, weg: ['Balken der gesunden Zellen mit Insulin ablesen: 300 %'], bild: M.aufnahme },
        { frage: 'Welche Probe enthält Stärke?', richtig: 'Probe A', falsch: ['Probe B', 'Probe C', 'Probe D'], erkl: 'Nur bei A färbt sich Lugolsche Lösung blauschwarz.', bild: M.nachweis },
        { frage: 'Welche Probe enthält Protein, aber keinen reduzierenden Zucker?', richtig: 'Probe C', falsch: ['Probe A', 'Probe B', 'Probe D'], erkl: 'Bei C ist nur die Biuret-Reaktion positiv.', bild: M.nachweis },
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Ordne jeder Probe das passende Lebensmittel zu.', paare: [['Probe A', 'Lösung aus Speisestärke'], ['Probe B', 'Traubensaft'], ['Probe C', 'Eiklar'], ['Probe D', 'Milch']], bild: M.nachweis },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte steigt die Aufnahme der insulinresistenten Zellen durch Insulin?', wert: 50, einheit: 'Prozentpunkte', tol: 0.1, weg: ['145 % − 95 % = 50 Prozentpunkte'], bild: M.aufnahme },
        { frage: 'Welche Erklärung passt zum schwächeren Anstieg bei den resistenten Zellen?', richtig: 'Die Signalkette nach dem Rezeptor führt zu weniger GLUT4 in der Membran.', falsch: ['Die Zellen geben selbst zu wenig Insulin in die Kulturflüssigkeit ab.', 'Die Zellen nehmen Glucose nur noch durch die Lipidschicht auf.', 'Das zugegebene Insulin wird in diesen Zellen zu Glucagon umgebaut.'], erkl: 'Bei Insulinresistenz ist Insulin vorhanden, die Zielzellen reagieren aber abgeschwächt. Muskelzellen bilden kein Insulin.', bild: M.aufnahme },
      ],
      schwer: [
        { art: 'offen', frage: 'Deute das Diagramm und beurteile, ob eine höhere Insulinmenge allein die beste Behandlung wäre.', muster: 'Ohne Insulin nehmen beide Zelltypen fast gleich viel auf. Mit Insulin steigt die Aufnahme der resistenten Zellen nur wenig, sie reagieren also schwach. Mehr Insulin kann den Mangel an Wirkung nur teilweise ausgleichen und behebt die Ursache nicht. Bewegung und eine Gewichtsabnahme können die Empfindlichkeit der Zellen verbessern.', punkte: ['Vergleich ohne Insulin', 'schwache Antwort mit Insulin', 'Ursache in den Zielzellen', 'Maßnahmen zur Empfindlichkeit'], bild: M.aufnahme },
        { frage: 'Hypothese: Insulin steigert die Aufnahme, weil mehr GLUT4 in die Zellmembran gelangen. Welcher Befund stützt sie am besten?', richtig: 'Nach Insulin liegen mehr GLUT4 in der Membran und weniger in Vesikeln.', falsch: ['Nach Insulin enthält die Zelle insgesamt weniger Glykogen als vorher.', 'Nach Insulin ist die Glucosemenge in der Kulturflüssigkeit unverändert.', 'Nach Insulin liegen mehr Insulinmoleküle im Zellkern als vorher.'], erkl: 'Der Befund zeigt direkt die vorhergesagte Verlagerung der Carrier.', bild: M.aufnahme },
        { frage: 'Jemand schreibt: „Probe B enthält Glucose.“ Welche Einwände sind berechtigt?', richtig: ['Auch Fructose und Maltose ergeben eine positive Fehling-Probe.', 'Der Nachweis unterscheidet reduzierende Zucker nicht voneinander.'], falsch: ['Die gelbbraune Lugol-Farbe zeigt, dass gar kein Zucker vorliegt.', 'Die blaue Farbe bei Biuret zeigt, dass Protein den Zucker verdeckt.'], erkl: 'Die Fehling-Probe weist reduzierende Zucker allgemein nach und ist nicht spezifisch für Glucose.', bild: M.nachweis },
      ] },
  ],
};

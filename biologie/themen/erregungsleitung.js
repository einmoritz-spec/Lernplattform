import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { reaktion } from '../generatoren.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  dicke: linien({ titel: 'Leitungsgeschwindigkeit und Durchmesser der Faser', modell: true, x: 'Durchmesser in µm', y: 'Geschwindigkeit in m/s', reihen: [['markhaltig', [[2, 12], [5, 30], [10, 60], [15, 90], [20, 120]]], ['marklos', [[2, 1.4], [5, 2.2], [10, 3.2], [15, 3.9], [20, 4.5]]]] }),
  zeit: tabelle({ titel: 'Laufzeit der Erregung in drei Axonen', modell: true, kopf: ['Axon', 'Strecke', 'Laufzeit'], zeilen: [['A', '6 cm', '1 ms'], ['B', '6 cm', '20 ms'], ['C', '6 cm', '4 ms']] }),
};
const B = begriffe([
  ['Myelinscheide', 'isolierende Hülle um das Axon aus Gliazellen'],
  ['Ranvierscher Schnürring', 'unbedeckte Stelle zwischen zwei Abschnitten der Myelinscheide'],
  ['saltatorische Erregungsleitung', 'sprunghafte Weiterleitung von Schnürring zu Schnürring'],
  ['kontinuierliche Erregungsleitung', 'schrittweise Weiterleitung über die ganze Membran'],
  ['Axonhügel', 'Ursprung des Axons, an dem Aktionspotenziale entstehen'],
  ['Ausgleichsströmchen', 'Ionenströme zwischen erregten und unerregten Stellen'],
  ['Schwannsche Zelle', 'Gliazelle, die im peripheren Nervensystem Myelin bildet'],
]);
const A = aussagen([
  'Markhaltige Axone leiten schneller als gleich dicke marklose.',
  'Dicke Axone leiten schneller als dünne.',
  'Die Refraktärzeit verhindert ein Zurücklaufen der Erregung.',
  'An den Schnürringen liegen viele Natriumkanäle.',
  'Die saltatorische Leitung spart ATP.',
], [
  ['Ein Aktionspotenzial wandert wie Strom in einem Kupferkabel.', 'Es wird an jeder erregbaren Stelle neu gebildet und bleibt deshalb gleich stark.'],
  ['Unter der Myelinscheide springt das Aktionspotenzial durch die Luft.', 'Zwischen den Schnürringen fließen Ionenströme im Axon. Neu gebildet wird es nur am nächsten Ring.'],
  ['Bei Multipler Sklerose werden die Synapsen zerstört.', 'Angegriffen werden vor allem die Myelinscheiden im Zentralnervensystem.'],
  ['Marklose Fasern besitzen Ranviersche Schnürringe.', 'Schnürringe gibt es nur bei Axonen mit Myelinscheide.'],
]);
export default {
  einstieg: 'Vom Rückenmark bis zum großen Zeh ist es rund ein Meter. Das Signal schafft das in etwa zwei hundertstel Sekunden.',
  abschnitte: [
    { titel: 'Das Neuron', teile: [
      bild('neuron', 'Bau einer Nervenzelle'),
      'Am **Axonhügel** entscheidet sich, ob ein Aktionspotenzial entsteht. Das Axon leitet es zu den Endknöpfchen.',
    ] },
    { titel: 'Zwei Arten der Leitung', teile: [
      { art: 'tabelle', kopf: ['Merkmal', 'Kontinuierlich', 'Saltatorisch'], zeilen: [['Axon', 'marklos', 'markhaltig, mit Myelinscheide'], ['Aktionspotenziale', 'an jeder Stelle nacheinander', 'nur an den **Ranvierschen Schnürringen**'], ['Geschwindigkeit', 'etwa 0,5 bis 30 m/s', 'bis etwa 120 m/s'], ['Energiebedarf', 'hoch', 'gering'], ['Vorkommen', 'viele Wirbellose, Schmerzfasern', 'Wirbeltiere, motorische Fasern']] },
      '**Kontinuierlich:** Zwischen erregter und unerregter Stelle fließen **Ausgleichsströmchen**. Sie depolarisieren die Nachbarstelle bis zur Schwelle, dort entsteht ein neues Aktionspotenzial.',
      '**Saltatorisch:** Die **Myelinscheide** isoliert das Axon. Die Ströme reichen bis zum nächsten Schnürring. Die Erregung springt von Ring zu Ring.',
      'Die Erregung läuft nur in eine Richtung, weil die eben erregte Stelle **refraktär** ist.',
      { art: 'modul', id: 'erregungsleitung', titel: 'Leitung vergleichen', text: 'Starte beide Axone gleichzeitig.' },
      'Ein dicker Durchmesser senkt den Innenwiderstand und macht schneller. Tintenfische haben deshalb Riesenaxone von bis zu 1 mm. Wirbeltiere sparen mit Myelin Platz und Energie.',
      { art: 'merke', text: 'Myelin macht die Leitung schnell, platzsparend und sparsam.' },
      'Bei **Multipler Sklerose** zerstört das Immunsystem Myelinscheiden im Zentralnervensystem. Signale werden langsamer oder fallen aus.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Ein Aktionspotenzial wandert wie Strom in einem Kupferkabel.', richtig: 'Es wird an jeder erregbaren Stelle neu gebildet und bleibt deshalb gleich stark.' },
      { art: 'irrtum', falsch: 'Unter der Myelinscheide springt das Aktionspotenzial durch die Luft.', richtig: 'Zwischen den Schnürringen fließen Ionenströme im Axon. Neu gebildet wird es nur am nächsten Ring.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Myelin macht die Leitung schnell, platzsparend und sparsam.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('neuron', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('neuron', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('neuron', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Kontinuierlich oder saltatorisch?', gruppen: { kontinuierlich: ['marklose Faser', 'Aktionspotenzial an jeder Stelle'], saltatorisch: ['Schnürringe', 'bis 120 m/s'] } },
        { frage: 'Welche Zellen bilden im Arm die Myelinscheide?', richtig: 'Schwannsche Zellen', falsch: ['rote Blutkörperchen', 'Muskelzellen', 'Epidermiszellen'] },
        { frage: 'An welcher Stelle entscheidet sich, ob ein Aktionspotenzial im Axon entsteht?', richtig: 'am Axonhügel', falsch: ['an den Dendritenspitzen', 'am Endknöpfchen', 'im Zellkern'], erkl: 'Am Axonhügel werden die eingehenden Signale verrechnet.' },
        { art: 'zuordnen', frage: 'Ordne jedem Teil des Neurons seine Aufgabe zu.', paare: [['Dendriten', 'empfangen Signale'], ['Axon', 'leitet die Erregung fort'], ['Endknöpfchen', 'geben Transmitter ab'], ['Myelinscheide', 'isoliert das Axon']] },
        { frage: 'Welche Vorteile hat die saltatorische gegenüber der kontinuierlichen Leitung?', richtig: ['höhere Geschwindigkeit', 'geringerer Energiebedarf'], falsch: ['höhere Aktionspotenziale', 'dickere Axone nötig'], erkl: 'Aktionspotenziale entstehen nur an den Schnürringen, sie bleiben dabei gleich hoch.' },
        A.eine,
      ],
      mittel: [
        reaktion(1),
        { frage: 'Ein Axon wird in der Mitte künstlich gereizt. In welche Richtung läuft die Erregung?', richtig: 'in beide Richtungen', falsch: ['nur zum Zellkörper', 'nur zum Endknöpfchen', 'gar nicht'] },
        { art: 'zuordnen', frage: 'Welche Folge hat die Veränderung?', paare: [['größerer Durchmesser', 'schnellere Leitung'], ['Verlust von Myelin', 'langsamere Leitung'], ['tiefere Temperatur', 'langsamere Leitung']] },
        { art: 'zahl', frage: 'Ein markhaltiges Axon ist 1,2 m lang und leitet mit 60 m/s. Wie lange braucht die Erregung für diese Strecke?', wert: 20, einheit: 'ms', tol: 0.025, weg: ['1,2 m : 60 m/s = 0,02 s', '0,02 s = 20 ms'] },
        { frage: 'Ein Betäubungsmittel blockiert die Na⁺-Kanäle an mehreren aufeinanderfolgenden Schnürringen. Was geschieht mit der Erregung?', richtig: 'Sie endet, weil die Ströme den nächsten freien Ring nicht mehr erreichen.', falsch: ['Sie läuft unverändert weiter, weil die Myelinscheide den Strom erzeugt.', 'Sie läuft kontinuierlich unter der Myelinscheide weiter bis zum Ende.', 'Sie kehrt um und läuft nun schneller zurück zum Zellkörper.'], erkl: 'Die Ausgleichsströme werden mit der Entfernung schwächer und lösen weit entfernt keine Schwelle mehr aus.' },
        { frage: 'Warum ist ein Aktionspotenzial am Ende eines langen Axons noch so hoch wie am Anfang?', richtig: ['Es wird an jeder erregbaren Stelle neu gebildet.', 'Die Ionengefälle bestehen entlang des ganzen Axons.'], falsch: ['Die Myelinscheide verstärkt den elektrischen Strom.', 'Der Zellkörper schiebt laufend neue Ionen nach.'], erkl: 'Jede erregbare Stelle erzeugt das Aktionspotenzial nach dem Alles-oder-nichts-Gesetz selbst.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Eine 0,9 m lange Strecke wird markhaltig mit 90 m/s, marklos mit 1,5 m/s durchlaufen. Um wie viele Millisekunden kommt die Erregung marklos später an?', wert: 590, einheit: 'ms', tol: 0.0034, weg: ['markhaltig: 0,9 : 90 = 0,01 s = 10 ms', 'marklos: 0,9 : 1,5 = 0,6 s = 600 ms', 'Unterschied: 590 ms'] },
        { art: 'offen', frage: 'Stößt du dir den Zeh, spürst du zuerst einen scharfen, kurz darauf einen dumpfen Schmerz. Erkläre.', muster: 'Schmerz wird über zwei Fasertypen geleitet. Dünn myelinisierte Fasern leiten schneller und melden den ersten, scharfen Schmerz. Marklose Fasern leiten mit etwa 1 m/s, ihr Signal kommt später an und wird als dumpfer Schmerz wahrgenommen.' },
        { art: 'offen', frage: 'Ein markhaltiges Axon von 0,02 mm Durchmesser leitet mit rund 100 m/s. Ein markloses müsste dafür etwa 1 mm dick sein. Schätze ab, wie dick ein Rückenmark (heute etwa 1 cm) mit gleich vielen marklosen Fasern wäre, und bewerte.', muster: 'Der Durchmesser jeder Faser wäre 50-mal so groß, also auch der des Bündels: etwa 50 cm, so dick wie ein Baumstamm. Das ist grob geschätzt, denn nicht alle Fasern leiten so schnell. Myelin ist eine Voraussetzung für ein großes, schnelles Nervensystem auf kleinem Raum.' },
        { frage: 'Ein Axon wird gleichzeitig an beiden Enden gereizt. Was geschieht, wenn sich die beiden Erregungen in der Mitte treffen?', richtig: 'Sie erlöschen, weil hinter jeder Erregung refraktäre Membran liegt.', falsch: ['Sie addieren sich zu einem doppelt so hohen Aktionspotenzial.', 'Sie laufen durcheinander hindurch und erreichen beide Enden.', 'Sie werden zurückgeworfen und pendeln dauerhaft hin und her.'], erkl: 'Jede Erregung trifft auf Membran, die durch die andere gerade unerregbar ist.' },
        { frage: 'Jemand vergleicht ein dickes markhaltiges Froschaxon bei 25 °C mit einem dünnen marklosen Krebsaxon bei 10 °C. Er folgert, Myelin mache schneller. Wo liegt der Fehler?', richtig: 'Dicke, Temperatur und Tierart wurden zugleich mit dem Myelin verändert.', falsch: ['Myelin kommt auch bei Krebsen in genau derselben Form wie beim Frosch vor.', 'Die Geschwindigkeit darf man nur bei Körpertemperatur des Menschen messen.', 'Marklose Axone leiten grundsätzlich nicht und eignen sich nicht zum Vergleich.'], erkl: 'Nur wenn sich allein die Myelinisierung unterscheidet, lässt sich ein Unterschied auf sie zurückführen.' },
        { art: 'offen', frage: 'Bei Multipler Sklerose kann die Leitung an einer entmarkten Stelle ganz ausfallen und nicht nur langsamer werden. Erkläre.', muster: 'Unter der Myelinscheide liegen nur wenige spannungsgesteuerte Na⁺-Kanäle. Fehlt die Isolation, fließt an der entmarkten Strecke ein großer Teil des Stroms nach außen ab. Dann wird am nächsten erregbaren Abschnitt die Schwelle nicht mehr erreicht. Es entsteht dort kein neues Aktionspotenzial.', punkte: ['wenige Na⁺-Kanäle unter dem Myelin', 'Stromverlust', 'Schwelle wird nicht erreicht'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie schnell leitet eine markhaltige Faser mit 10 µm Durchmesser?', wert: 60, einheit: 'm/s', tol: 0.0333, weg: ['Bei 10 µm liegt der Punkt der markhaltigen Faser bei 60 m/s.'], bild: M.dicke },
        { frage: 'Welche Faser leitet bei gleichem Durchmesser schneller?', richtig: 'stets die markhaltige', falsch: ['stets die marklose', 'beide genau gleich', 'das hängt vom Durchmesser ab'], erkl: 'Die Kurve der markhaltigen Fasern liegt überall weit über der anderen.', bild: M.dicke },
        { frage: 'In welchem Axon braucht die Erregung am längsten?', richtig: 'Axon B', falsch: ['Axon A', 'Axon C', 'alle gleich lange'], erkl: 'Axon B benötigt 20 ms für die 6 cm.', bild: M.zeit },
      ],
      mittel: [
        { art: 'zahl', frage: 'Berechne die Leitungsgeschwindigkeit von Axon A in Metern je Sekunde.', wert: 60, einheit: 'm/s', tol: 0.0167, weg: ['6 cm = 0,06 m und 1 ms = 0,001 s', '0,06 : 0,001 = 60 m/s'], bild: M.zeit },
        { art: 'zuordnen', frage: 'Ordne jedem Axon den wahrscheinlichen Fasertyp zu. Alle drei sind Wirbeltieraxone.', paare: [['Axon A', 'dick und markhaltig'], ['Axon B', 'dünn und marklos'], ['Axon C', 'dünn und markhaltig']], bild: M.zeit },
        { art: 'zahl', frage: 'Wievielmal so schnell ist bei 10 µm die markhaltige im Vergleich zur marklosen Faser? Runde auf eine ganze Zahl.', wert: 19, einheit: '', tol: 0.0526, weg: ['60 m/s : 3,2 m/s ≈ 18,75, gerundet 19'], bild: M.dicke },
      ],
      schwer: [
        { art: 'offen', frage: 'Vergleiche die beiden Kurven und begründe, warum Myelin für Wirbeltiere vorteilhaft ist.', muster: 'Bei markhaltigen Fasern steigt die Geschwindigkeit etwa proportional zum Durchmesser, bei marklosen viel schwächer. Schon dünne markhaltige Fasern sind schneller als dicke marklose. So passen viele schnelle Fasern in einen kleinen Nerv. Außerdem wird weniger ATP gebraucht, weil Aktionspotenziale nur an den Schnürringen entstehen.', punkte: ['Verlauf beider Kurven', 'dünne Fasern reichen', 'Platzersparnis', 'Energieersparnis'], bild: M.dicke },
        { frage: 'Welche Aussagen lassen sich aus den Messwerten ableiten?', richtig: ['Doppelter Durchmesser verdoppelt markhaltig etwa die Geschwindigkeit.', 'Doppelter Durchmesser verdoppelt marklos die Geschwindigkeit nicht.'], falsch: ['Bei 2 µm leiten beide Fasertypen ungefähr gleich schnell.', 'Marklose Fasern werden mit zunehmender Dicke langsamer.'], erkl: 'Markhaltig: 30 m/s bei 5 µm und 60 m/s bei 10 µm. Marklos: nur 2,2 und 3,2 m/s.', bild: M.dicke },
        { art: 'zahl', frage: 'Marklos wächst die Geschwindigkeit etwa mit der Wurzel aus dem Durchmesser: Vierfache Dicke ergibt doppeltes Tempo. Welcher Durchmesser wäre für 12 m/s nötig? Gehe von 10 µm und gerundet 3 m/s aus.', wert: 160, einheit: 'µm', tol: 0.0313, weg: ['Von 3 auf 12 m/s ist es der Faktor 4.', 'Der Durchmesser muss um den Faktor 4² = 16 wachsen.', '10 µm · 16 = 160 µm'], bild: M.dicke },
      ] },
  ],
};

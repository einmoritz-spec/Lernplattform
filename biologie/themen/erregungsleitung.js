import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { reaktion } from '../generatoren.js';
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
  einstieg: 'Vom Rückenmark bis zum großen Zeh ist es rund ein Meter. Das Signal schafft das in einer hundertstel Sekunde.',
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
        A.eine,
      ],
      mittel: [
        reaktion(1),
        { frage: 'Ein Axon wird in der Mitte künstlich gereizt. In welche Richtung läuft die Erregung?', richtig: 'in beide Richtungen', falsch: ['nur zum Zellkörper', 'nur zum Endknöpfchen', 'gar nicht'] },
        { art: 'zuordnen', frage: 'Welche Folge hat die Veränderung?', paare: [['größerer Durchmesser', 'schnellere Leitung'], ['Verlust von Myelin', 'langsamere Leitung'], ['tiefere Temperatur', 'langsamere Leitung']] },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Eine 0,9 m lange Strecke wird markhaltig mit 90 m/s, marklos mit 1,5 m/s durchlaufen. Um wie viele Millisekunden kommt die Erregung marklos später an?', wert: 590, einheit: 'ms', tol: 0.0034, weg: ['markhaltig: 0,9 : 90 = 0,01 s = 10 ms', 'marklos: 0,9 : 1,5 = 0,6 s = 600 ms', 'Unterschied: 590 ms'] },
        { art: 'offen', frage: 'Stößt du dir den Zeh, spürst du zuerst einen scharfen, kurz darauf einen dumpfen Schmerz. Erkläre.', muster: 'Schmerz wird über zwei Fasertypen geleitet. Dünn myelinisierte Fasern leiten schneller und melden den ersten, scharfen Schmerz. Marklose Fasern leiten mit etwa 1 m/s, ihr Signal kommt später an und wird als dumpfer Schmerz wahrgenommen.' },
        { art: 'offen', frage: 'Berechne und bewerte: Wie dick wäre das Rückenmark ohne Myelin ungefähr zu denken? Nutze, dass ein markloses Axon für 100 m/s mehrere Zehntelmillimeter bis Millimeter dick sein müsste, ein markhaltiges etwa 0,02 mm.', muster: 'Bei einem etwa 25- bis 50-mal so großen Durchmesser wäre die Querschnittsfläche jeder Faser rund 600- bis 2500-mal so groß. Ein Rückenmark mit gleich vielen schnellen Fasern wäre so dick wie ein Baumstamm. Myelin ist eine Voraussetzung für ein großes, schnelles Nervensystem auf kleinem Raum.' },
        A.berichtige,
      ] },
  ],
};

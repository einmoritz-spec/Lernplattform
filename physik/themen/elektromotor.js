import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
// Querschnittbild für die UVW-Regel: Pole oben und unten, Leiter in der Mitte
const bild = (nordOben, raus) => ({ svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;display:block;margin:auto" font-size="22" font-weight="700" text-anchor="middle" fill="var(--text)"><rect x="60" y="8" width="240" height="44" rx="6" fill="none" stroke="var(--text)" stroke-width="2"/><text x="180" y="38">${nordOben ? 'N' : 'S'}</text><rect x="60" y="148" width="240" height="44" rx="6" fill="none" stroke="var(--text)" stroke-width="2"/><text x="180" y="178">${nordOben ? 'S' : 'N'}</text><circle cx="180" cy="100" r="20" fill="none" stroke="var(--z-orange)" stroke-width="4"/>${raus ? '<circle cx="180" cy="100" r="6" fill="var(--z-orange)"/>' : '<path d="M172 92l16 16M188 92l-16 16" stroke="var(--z-orange)" stroke-width="4"/>'}</svg>`, alt: `Leiter zwischen zwei Polen, ${nordOben ? 'Nordpol oben' : 'Nordpol unten'}, Strom ${raus ? 'auf dich zu' : 'von dir weg'}.` });
const uvw = () => {
  const n = z.aus([true, false]), r = z.aus([true, false]), rechts = n === r, richtig = rechts ? 'nach rechts' : 'nach links';
  return { frage: `Der ${n ? 'Nordpol' : 'Südpol'} ist oben, der Strom fließt ${r ? 'auf dich zu (Punkt)' : 'von dir weg (Kreuz)'}. In welche Richtung wird der Leiter gedrückt?`, bild: bild(n, r), richtig, falsch: [rechts ? 'nach links' : 'nach rechts', 'nach oben', 'nach unten'], warum: { 'nach oben': 'Die Kraft steht senkrecht zum Magnetfeld, und das zeigt hier schon nach oben oder unten.', 'nach unten': 'Die Kraft steht senkrecht zum Magnetfeld, und das zeigt hier schon nach oben oder unten.', [rechts ? 'nach links' : 'nach rechts']: 'Prüfe mit der rechten Hand: Daumen in Stromrichtung, Zeigefinger von N nach S.' }, erkl: `Daumen ${r ? 'auf dich zu' : 'von dir weg'}, Zeigefinger nach ${n ? 'unten' : 'oben'}: Der Mittelfinger zeigt ${richtig}.` };
};
export default {
  einstieg: 'Im Schrottplatz hebt ein Kran tonnenweise Eisen ohne Haken und lässt es auf Knopfdruck wieder fallen. Mit derselben Wirkung des Stroms drehen sich Ventilatoren, Bohrmaschinen und die Räder von Elektroautos.',
  abschnitte: [
    { titel: 'Strom erzeugt ein Magnetfeld', teile: [
      'Hält man eine Kompassnadel neben einen Draht und schaltet den Strom ein, dreht sie sich. Das zeigte Hans Christian Ørsted 1820. Um jeden stromdurchflossenen Leiter gibt es ein **Magnetfeld**.',
      'Bei einem geraden Draht sind die Feldlinien Kreise um den Draht. Ihre Richtung findest du mit der **Rechte-Faust-Regel**: Zeigt der Daumen der rechten Hand in die technische Stromrichtung (von Plus nach Minus), dann zeigen die gekrümmten Finger in die Richtung der Feldlinien.',
      { art: 'bild', svg: '<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;display:block;margin:auto" font-size="15" fill="var(--text)" text-anchor="middle"><g fill="none" stroke="var(--z-tuerkis)" stroke-width="2.5"><circle cx="180" cy="108" r="30"/><circle cx="180" cy="108" r="54"/><circle cx="180" cy="108" r="94"/></g><g fill="var(--z-tuerkis)"><path d="M172 78l14-7v14z"/><path d="M172 54l14-7v14z"/><path d="M172 14l14-7v14z"/></g><circle cx="180" cy="108" r="15" fill="var(--flaeche)" stroke="var(--z-orange)" stroke-width="4"/><circle cx="180" cy="108" r="5" fill="var(--z-orange)"/><text x="180" y="224">Punkt: Strom kommt auf dich zu</text></svg>', alt: 'Querschnitt durch einen Draht mit Strom auf den Betrachter zu. Die Feldlinien sind Kreise gegen den Uhrzeigersinn.', unterschrift: 'Die Kreise liegen außen weiter auseinander: Dort ist das Feld schwächer.' },
    ] },
    { titel: 'Spule und Elektromagnet', teile: [
      'Wickelt man den Draht zu vielen Windungen, entsteht eine **Spule**. Die Felder der Windungen addieren sich. Außen sieht das Feld aus wie das eines Stabmagneten, innen verlaufen die Feldlinien fast parallel.',
      'Auch die Pole findest du mit der rechten Hand: Zeigen die gekrümmten Finger in die Richtung, in der der Strom durch die Windungen fließt, dann zeigt der Daumen zum **Nordpol**. Kehrst du den Strom um, tauschen die Pole.',
      'Steckt ein Eisenkern in der Spule, wird das Feld sehr viel stärker. Spule mit Eisenkern heißt **Elektromagnet**.',
      { art: 'tabelle', titel: 'Elektromagnet und Dauermagnet', kopf: ['', 'Elektromagnet', 'Dauermagnet'], zeilen: [['ein- und ausschalten', 'ja', 'nein'], ['Stärke ändern', 'ja, mit der Stromstärke', 'nein'], ['Pole tauschen', 'ja, Strom umkehren', 'nur durch Umdrehen'], ['braucht Energie', 'ja', 'nein']] },
      { art: 'merke', text: 'Ein Elektromagnet ist umso stärker, je größer die Stromstärke und je mehr Windungen die Spule auf gleicher Länge hat. Ein Eisenkern verstärkt ihn zusätzlich.' },
      'Elektromagnete stecken im Schrottkran, im Türöffner und im **Relais**. Beim Relais zieht ein Elektromagnet mit kleinem Strom einen Schalter an, der einen zweiten Stromkreis mit großem Strom schließt.',
    ] },
    { titel: 'Kraft auf einen Leiter im Magnetfeld', teile: [
      'Hängt man einen Draht beweglich zwischen die Pole eines Hufeisenmagneten, schwingt er beim Einschalten zur Seite. Diese **Leiterschaukel** zeigt das **elektromotorische Prinzip**: Auf einen stromdurchflossenen Leiter wirkt im Magnetfeld eine Kraft.',
      { art: 'modul', laden: () => import('../module/elektromotor-schaukel.js'), titel: 'Leiterschaukel', text: 'Ändere Stromrichtung, Stromstärke und Magnet. Was musst du tun, damit der Leiter nach links schwingt? Das Bild zeigt den Leiter im Querschnitt.' },
      'Die Richtung liefert die **UVW-Regel** (Ursache, Vermittlung, Wirkung), auch Drei-Finger-Regel genannt. Spreize Daumen, Zeigefinger und Mittelfinger der **rechten** Hand so, dass sie senkrecht zueinander stehen.',
      { art: 'tabelle', kopf: ['Finger', 'Bedeutung', 'Richtung'], zeilen: [['Daumen', 'Ursache: Strom', 'technische Stromrichtung, von Plus nach Minus'], ['Zeigefinger', 'Vermittlung: Magnetfeld', 'vom Nordpol zum Südpol'], ['Mittelfinger', 'Wirkung: Kraft', 'Bewegungsrichtung des Leiters']] },
      'Die Kraft wird größer, wenn die Stromstärke größer ist, das Magnetfeld stärker ist oder ein längeres Leiterstück im Feld liegt. Sie ist am größten, wenn der Leiter quer zu den Feldlinien liegt. Liegt er parallel zu ihnen, wirkt keine Kraft.',
      { art: 'irrtum', falsch: 'Der Magnet zieht den Draht an.', richtig: 'Der Draht wird nicht zu einem Pol hin gezogen. Die Kraft steht senkrecht zum Magnetfeld und senkrecht zum Strom. Auch ein Kupferdraht, den ein Magnet sonst nicht anzieht, wird so bewegt.' },
    ] },
    { titel: 'Der Gleichstrommotor', teile: [
      'Im Elektromotor liegt eine drehbare Leiterschleife oder Spule zwischen zwei Magnetpolen. Der Strom fließt auf der einen Seite hin und auf der anderen zurück. Deshalb wirken die Kräfte auf beiden Seiten in entgegengesetzte Richtungen und drehen die Schleife.',
      'Eine Vierteldrehung nach der waagerechten Lage würden die Kräfte die Schleife nur noch auseinanderziehen (**Totpunkt**), danach würden sie zurückdrehen. Deshalb kehrt der **Kommutator** die Stromrichtung nach jeder halben Drehung um. Er besteht aus zwei Halbringen, die sich mitdrehen. Der Strom kommt über feststehende Schleifkontakte, die **Bürsten**.',
      { art: 'modul', laden: () => import('../module/elektromotor-motor.js'), titel: 'Motor mit Kommutator', text: 'Starte den Motor und beobachte die Stromrichtung in Leiter A. Kommutator und Bürsten sitzen am hinteren Ende der Schleife. Schalte dann das Umpolen aus. Was passiert?' },
      'Über den Totpunkt hilft der Schwung. Echte Motoren haben mehrere Spulen, die gegeneinander verdreht sind. So laufen sie ruhig und aus jeder Stellung an. Der feststehende Teil heißt **Stator**, der drehbare **Rotor** oder Anker.',
      { art: 'bild', src: 'bilder/elektromotor.webp', breit: 500, alt: 'Aufgeschnittener Elektromotor mit glänzendem Läufer, Kupferwicklungen und Lüfterrad.',
        unterschrift: 'Schnitt durch einen Drehstrommotor (ein Wechselstrommotor ohne Kommutator): Innen dreht sich der Läufer, außen liegen die festen Wicklungen, rechts sitzt das Lüfterrad.',
        quelle: { titel: 'TMW 50906 Schnittmodell einer Drehstrommaschine (Asynchronmaschine)', urheber: 'Tmw11w1 (Schnittmodell im Technischen Museum Wien)', lizenz: 'gemeinfrei', url: 'https://commons.wikimedia.org/wiki/File:TMW_50906_Schnittmodell_einer_Drehstrommaschine_%28Asynchronmaschine%29.jpg', aenderung: 'verkleinert' } },
      'Ein Motor wandelt elektrische Energie in Bewegungsenergie um. Ein Teil wird durch Reibung und erwärmte Drähte zu Wärme. Der **Wirkungsgrad** ist $\\eta = \\frac{E_\\text{nutz}}{E_\\text{zu}}$. Große Elektromotoren erreichen über 90 %, kleine Spielzeugmotoren viel weniger.',
      { art: 'bild', svg: '<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;display:block;margin:auto" font-size="14" fill="var(--text)"><path d="M8 40H212V30L250 64L212 98V88H176V140H186L162 178L138 140H148V88H8Z" fill="var(--z-gelb)" fill-opacity="0.45" stroke="var(--text)" stroke-width="1.5"/><text x="14" y="62">elektrische</text><text x="14" y="80">Energie 100 %</text><text x="256" y="60">Bewegung</text><text x="256" y="78">80 %</text><text x="194" y="152">Wärme</text><text x="194" y="170">20 %</text></svg>', alt: 'Energieflussdiagramm: 100 Prozent elektrische Energie werden zu 80 Prozent Bewegungsenergie und 20 Prozent Wärme.', unterschrift: 'Energieflussdiagramm eines Motors mit einem Wirkungsgrad von 80 %' },
      'Elektromotoren treiben Waschmaschinen, Pumpen, Aufzüge, Züge und Elektroautos an. Ein Elektroauto stößt beim Fahren keine Abgase aus. Wie klimafreundlich es ist, hängt aber davon ab, wie der Strom erzeugt wird. Für die Batterien und für die starken Magnete mancher Motoren werden Rohstoffe wie Lithium, Kobalt, Nickel oder Neodym abgebaut, oft mit Schäden für Umwelt und Menschen. Darum sind eine lange Nutzung und das Recycling wichtig.',
    ] },
  ],
  versuche: [
    { titel: 'Elektromagnet aus einem Nagel', frage: 'Wovon hängt die Stärke eines Elektromagneten ab?',
      sicherheit: 'Nimm nur eine einzelne 1,5-V-Batterie, niemals die Steckdose oder einen Akku. Der Draht ist fast ein Kurzschluss und wird heiß: immer nur wenige Sekunden anschließen.',
      material: ['großer Eisennagel', 'etwa 1,5 m dünner isolierter Kupferdraht', 'eine 1,5-V-Batterie', 'Büroklammern aus Eisen', 'Kompass'],
      schritte: ['Entferne an beiden Drahtenden die Isolierung.', 'Wickle 20 Windungen eng um den Nagel.', 'Halte die Enden kurz an die Pole der Batterie und zähle, wie viele Büroklammern der Nagel als Kette hält.', 'Wickle auf 40 Windungen weiter und wiederhole.', 'Halte den Kompass an die Nagelspitze und vertausche dann die Batteriepole.'],
      beobachtung: 'Mit 40 Windungen hängen meist mehr Büroklammern am Nagel als mit 20. Beim Ausschalten fallen die meisten ab. Nach dem Umpolen zeigt das andere Ende der Kompassnadel zur Nagelspitze.',
      auswertung: ['Mehr Windungen ergeben bei ähnlicher Stromstärke ein stärkeres Feld. Die Stromrichtung bestimmt, welches Ende Nordpol ist. Manchmal bleiben ein paar Klammern hängen, weil der Nagel etwas magnetisiert bleibt.'] },
    { titel: 'Leiterschaukel', frage: 'In welche Richtung wirkt die Kraft auf einen Leiter im Magnetfeld?',
      sicherheit: 'Verwende nur ein Netzgerät mit Kleinspannung und Strombegrenzung aus der Schule. Schalte nur kurz ein. Starke Magnete nicht zusammenschnappen lassen.',
      material: ['Leiterschaukel oder ein Streifen aus dickem Kupferdraht an zwei dünnen Litzen', 'Hufeisenmagnet', 'Netzgerät', 'Schalter und Kabel'],
      schritte: ['Hänge den Leiter so auf, dass er frei zwischen den Polen hängt.', 'Sage mit der UVW-Regel voraus, wohin er sich bewegt, und schalte kurz ein.', 'Vertausche die Anschlüsse am Netzgerät.', 'Drehe den Magneten um.', 'Erhöhe vorsichtig die Stromstärke.'],
      beobachtung: 'Der Leiter schwingt zur Seite, in den Magneten hinein oder aus ihm heraus. Umpolen oder Umdrehen des Magneten kehrt die Richtung um. Bei größerer Stromstärke ist der Ausschlag größer.',
      auswertung: ['Die Richtung der Kraft hängt von der Stromrichtung und von der Feldrichtung ab, ihr Betrag von der Stromstärke. Tauschst du beides zugleich, bleibt die Richtung gleich.'] },
  ],
  merken: [
    { titel: 'Magnetfeld des Stroms', text: 'Jeder stromdurchflossene Leiter hat ein Magnetfeld. Beim geraden Draht sind die Feldlinien Kreise.' },
    { titel: 'Elektromagnet', text: 'Spule mit Eisenkern. Stärker bei größerer Stromstärke und mehr Windungen, abschaltbar und umpolbar.' },
    { titel: 'Elektromotorisches Prinzip', text: 'Auf einen stromdurchflossenen Leiter quer zum Magnetfeld wirkt eine Kraft, senkrecht zu Strom und Feld.' },
    { titel: 'UVW-Regel', text: 'Rechte Hand: Daumen Strom (von Plus nach Minus), Zeigefinger Magnetfeld (von N nach S), Mittelfinger Kraft.' },
    { titel: 'Gleichstrommotor', text: 'Kräfte auf beiden Seiten der Spule drehen sie. Der Kommutator polt den Strom nach jeder halben Drehung um.' },
  ],
  uebungen: [
    { id: 'magnet', titel: 'Magnetfeld und Elektromagnet', text: 'Spulen verstehen und anwenden',
      leicht: [
        { frage: 'Was entsteht um einen Draht, durch den Strom fließt?', richtig: 'ein Magnetfeld', falsch: ['nichts, solange der Draht nicht aus Eisen ist', 'ein Feld nur an den Drahtenden'], erkl: 'Das gilt für jedes Leitermaterial.' },
        { frage: 'Wie sehen die Feldlinien um einen geraden stromdurchflossenen Draht aus?', richtig: 'Kreise um den Draht', falsch: ['gerade Linien, die vom Draht wegzeigen', 'gerade Linien entlang des Drahtes'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Eine Spule mit {Eisenkern} heißt {Elektromagnet}. Schaltet man den Strom ab, ist das Feld der Spule {weg}.', dazu: ['Holzkern', 'Dauermagnet', 'stärker'] },
        { art: 'sortieren', frage: 'Was verstärkt einen Elektromagneten?', gruppen: { 'macht ihn stärker': ['größere Stromstärke', 'mehr Windungen auf gleicher Länge', 'Eisenkern einschieben'], 'macht ihn nicht stärker': ['Holzkern einschieben', 'Stromrichtung umkehren'] } },
        { frage: 'Was geschieht mit den Polen einer Spule, wenn du Plus und Minus vertauschst?', richtig: 'Nordpol und Südpol tauschen die Plätze.', falsch: ['Die Spule verliert ihr Magnetfeld.', 'Es ändert sich nichts.'] },
        { frage: 'Welches Gerät nutzt einen Elektromagneten?', richtig: 'das Relais', falsch: ['der Kompass', 'die Glühlampe'] },
      ],
      mittel: [
        { frage: 'Warum verwendet ein Schrottkran einen Elektromagneten und keinen Dauermagneten?', richtig: 'Er lässt sich abschalten, um das Eisen abzuladen.', falsch: ['Er zieht auch Aluminium an.', 'Er braucht keine Energie.'], warum: { 'Er zieht auch Aluminium an.': 'Aluminium wird auch von starken Elektromagneten nicht angezogen.' } },
        { art: 'reihenfolge', frage: 'Wie arbeitet ein Relais? Ordne.', folge: ['Der Schalter im Steuerstromkreis wird geschlossen.', 'Durch die Spule fließt ein kleiner Strom.', 'Der Elektromagnet zieht einen Eisenhebel an.', 'Der Hebel schließt den Arbeitsstromkreis.', 'Der Motor läuft.'] },
        { frage: 'Spule A hat 100 Windungen, Spule B bei gleicher Länge 300. Beide haben einen gleichen Eisenkern und dieselbe Stromstärke. Welche ist der stärkere Elektromagnet?', richtig: 'Spule B', falsch: ['Spule A', 'beide gleich'] },
        { frage: 'Du hältst die rechte Hand um eine Spule, die Finger zeigen in Stromrichtung. Was zeigt der Daumen an?', richtig: 'die Seite des Nordpols', falsch: ['die Seite des Südpols', 'die Richtung der Kraft auf die Spule'] },
        { art: 'sortieren', frage: 'Elektromagnet oder Dauermagnet?', gruppen: { Elektromagnet: ['lässt sich ausschalten', 'Stärke ist einstellbar', 'braucht eine Spannungsquelle'], Dauermagnet: ['wirkt ohne Energiezufuhr', 'steckt in der Kompassnadel'] } },
        { art: 'offen', frage: 'Erkläre, warum sich eine Kompassnadel neben einem Draht dreht, sobald der Strom eingeschaltet wird.', muster: 'Der Strom erzeugt um den Draht ein Magnetfeld. Die Kompassnadel ist ein kleiner Magnet und richtet sich in diesem Feld zusammen mit dem Erdmagnetfeld neu aus.', punkte: ['Strom erzeugt ein Magnetfeld', 'Die Nadel ist ein Magnet', 'Sie richtet sich im Feld aus'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Eine elektrische Klingel: Der Elektromagnet zieht den Klöppel an, dabei wird der eigene Stromkreis unterbrochen. Beschreibe, was dann geschieht.', muster: 'Ohne Strom verliert der Elektromagnet seine Wirkung. Eine Feder zieht den Klöppel zurück. Dadurch wird der Stromkreis wieder geschlossen, der Magnet zieht erneut an. Das wiederholt sich schnell, solange der Klingelknopf gedrückt ist.', punkte: ['Magnet verliert die Wirkung', 'Feder zieht zurück', 'Stromkreis schließt wieder', 'Vorgang wiederholt sich'] },
        { frage: 'Zwei Spulen hängen nebeneinander und ziehen sich an. Nun kehrst du den Strom in beiden Spulen um. Was passiert?', richtig: 'Sie ziehen sich weiter an.', falsch: ['Sie stoßen sich ab.', 'Es wirkt keine Kraft mehr.'], erkl: 'Beide tauschen ihre Pole. Es stehen sich wieder ungleiche Pole gegenüber.' },
        { frage: 'In welchem Fall ist der Nagel mit Spule der stärkste Elektromagnet?', richtig: '200 Windungen, 1 A', falsch: ['50 Windungen, 1 A', '100 Windungen, 0,5 A', '200 Windungen, 0,5 A'], erkl: 'Bei gleicher Länge zählen Windungszahl und Stromstärke.' },
        { frage: 'Ein Draht wird in der Mitte geknickt, und beide Hälften werden eng nebeneinander gelegt. Der Strom fließt hin und zurück. Wie ist das Magnetfeld in etwas Abstand?', richtig: 'fast null, weil sich die beiden Felder aufheben', falsch: ['doppelt so stark, weil nun zwei Drähte ein Feld erzeugen', 'so stark wie bei einem einzelnen Draht mit demselben Strom'], tipp: 'Welche Richtung haben die Ströme?' },
        { art: 'offen', frage: 'Plane einen Versuch, mit dem du prüfst, wie die Kraft eines Elektromagneten von der Stromstärke abhängt.', muster: 'Spule und Kern bleiben gleich. Ich stelle am Netzgerät nacheinander verschiedene Stromstärken ein, messe sie mit dem Amperemeter und zähle jedes Mal, wie viele Büroklammern hängen bleiben.', punkte: ['nur die Stromstärke ändern', 'Stromstärke messen', 'Kraft vergleichbar messen'] },
        { frage: 'Warum nimmt man für den Kern eines Relais weiches Eisen und keinen harten Stahl?', richtig: 'Weiches Eisen verliert die Magnetisierung nach dem Abschalten fast ganz.', falsch: ['Stahl leitet keinen Strom, deshalb kann im Kern keiner fließen.', 'Stahl wird im Feld einer Spule überhaupt nicht magnetisch.'] },
      ] },
    { id: 'motor', titel: 'Kraft und Motor', text: 'UVW-Regel, Kommutator, Wirkungsgrad',
      leicht: [
        { art: 'zuordnen', frage: 'UVW-Regel mit der rechten Hand: Welcher Finger steht wofür?', paare: [['Daumen', 'Stromrichtung'], ['Zeigefinger', 'Magnetfeld'], ['Mittelfinger', 'Kraft']] },
        { frage: 'Welche Stromrichtung nimmt man bei der Rechte-Hand-Regel?', richtig: 'von Plus nach Minus', falsch: ['von Minus nach Plus'], erkl: 'Das ist die technische Stromrichtung. Die Elektronen bewegen sich in Metallen andersherum.' },
        { frage: 'Wozu dient der Kommutator im Gleichstrommotor?', richtig: 'Er kehrt die Stromrichtung in der Spule nach jeder halben Drehung um.', falsch: ['Er erzeugt das Magnetfeld, in dem sich die Spule drehen kann.', 'Er speichert Energie, damit der Motor über den Totpunkt kommt.'] },
        { art: 'zuordnen', frage: 'Ordne die Teile des Motors zu.', paare: [['Stator', 'feststehender Teil'], ['Rotor', 'drehbarer Teil'], ['Bürsten', 'Schleifkontakte zur Stromzufuhr']] },
        { frage: 'Welche Energie ist beim Elektromotor die nützliche?', richtig: 'Bewegungsenergie', falsch: ['Wärme', 'elektrische Energie'] },
        { art: 'sortieren', frage: 'In welchen Geräten steckt ein Elektromotor?', gruppen: { 'mit Motor': ['Ventilator', 'Akkuschrauber', 'Waschmaschine'], 'ohne Motor': ['Toaster', 'Taschenlampe'] } },
      ],
      mittel: [
        uvw,
        { frage: 'Bei der Leiterschaukel vertauschst du die Anschlüsse und drehst gleichzeitig den Magneten um. Was passiert beim Einschalten?', richtig: 'Der Leiter schwingt in dieselbe Richtung wie vorher.', falsch: ['Er schwingt in die andere Richtung.', 'Er bewegt sich nicht.'], erkl: 'Jede der beiden Änderungen kehrt die Kraft um, zweimal umkehren hebt sich auf.' },
        { frage: 'Wann wirkt auf einen stromdurchflossenen Leiter im Magnetfeld keine Kraft?', richtig: 'wenn er parallel zu den Feldlinien liegt', falsch: ['wenn er quer zu den Feldlinien liegt', 'wenn er aus Kupfer ist'] },
      ],
      schwer: [
        () => { const zu = z.aus([200, 400, 500, 800]), e = z.aus([60, 75, 80, 90]), nutz = (zu * e) / 100; return { art: 'zahl', frage: `Ein Motor nimmt ${zu} J elektrische Energie auf und gibt ${nutz} J als Bewegungsenergie ab. Wie groß ist der Wirkungsgrad in Prozent?`, wert: e, einheit: '%', fallen: [{ wert: 100 - e, hinweis: 'Das ist der Anteil, der nicht genutzt wird.' }], weg: [`$\\eta = \\frac{E_\\text{nutz}}{E_\\text{zu}} = \\frac{${nutz}\\,\\text{J}}{${zu}\\,\\text{J}} = ${tz(e / 100, 2)} = ${e}\\,\\%$`] }; },
        () => { const u = z.aus([6, 12, 24]), i = z.aus([0.5, 2, 3]), e = z.aus([60, 70, 80]), p = (u * i * e) / 100; return { art: 'zahl', frage: `Ein Motor läuft an ${u} V, dabei fließen ${de(i)} A. Sein Wirkungsgrad ist ${e} %. Welche Leistung gibt er als Bewegung ab?`, wert: p, einheit: 'W', fallen: [{ wert: u * i, hinweis: 'Das ist die aufgenommene Leistung. Nur ein Teil davon wird genutzt.' }], weg: [`Aufgenommen: $P = U \\cdot I = ${u}\\,\\text{V} \\cdot ${tz(i)}\\,\\text{A} = ${tz(u * i)}\\,\\text{W}$`, `Abgegeben: $${tz(e / 100, 2)} \\cdot ${tz(u * i)}\\,\\text{W} = ${tz(p, 2)}\\,\\text{W}$`] }; },
        uvw,
        { art: 'offen', frage: 'Beschreibe, was ein Motor mit einer einzigen Leiterschleife ohne Kommutator tut, und begründe.', muster: 'Die Kräfte drehen die Schleife bis zum Totpunkt. Schwingt sie darüber hinaus, drehen die Kräfte sie wieder zurück, weil die Stromrichtung in jeder Seite gleich bleibt. Sie pendelt und bleibt schließlich im Totpunkt stehen.', punkte: ['dreht bis zum Totpunkt', 'danach wirken die Kräfte zurück', 'pendelt und bleibt stehen'] },
      ] },
  ],
};

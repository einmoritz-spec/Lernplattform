import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
import { zeichen, leitung, knoten, schrift, schaltplan } from '../module/schaltzeichen.js';

const zeichenTafel = schaltplan(360, 250, [['quelle', 'Spannungsquelle'], ['lampe', 'Lampe'], ['widerstand', 'Widerstand'], ['schalter', 'Schalter, geschlossen'], ['offen', 'Schalter, offen'], ['amperemeter', 'Amperemeter'], ['voltmeter', 'Voltmeter'], ['motor', 'Motor']]
  .map(([a, n], i) => { const x = i < 4 ? 90 : 270, y = 24 + (i % 4) * 58; return zeichen(a, x, y, 0) + schrift(x, y + 30, n); }).join(''));
const messPlan = schaltplan(360, 240,
  leitung([98, 40], [50, 40], [50, 140], [310, 140], [310, 40], [262, 40]) + leitung([142, 40], [218, 40]) + leitung([120, 140], [120, 200], [240, 200], [240, 140]) + knoten(120, 140) + knoten(240, 140)
  + zeichen('quelle', 120, 40) + zeichen('schalter', 240, 40) + zeichen('amperemeter', 310, 90, 90) + zeichen('lampe', 180, 140) + zeichen('voltmeter', 180, 200)
  + schrift(105, 20, '+', { fett: true, gr: 18 }) + schrift(135, 20, '−', { fett: true, gr: 18 }) + schrift(292, 95, 'in Reihe', { aus: 'end' }) + schrift(180, 232, 'parallel zur Lampe'));
// einfacher Stromkreis für Aufgaben, mit den Buchstaben A bis C für Messgeräte
const buchstaben = schaltplan(360, 220,
  leitung([98, 40], [50, 40], [50, 140], [310, 140], [310, 40], [142, 40]) + leitung([120, 140], [120, 190], [240, 190], [240, 140]) + knoten(120, 140) + knoten(240, 140)
  + zeichen('quelle', 120, 40) + zeichen('lampe', 180, 140)
  + [[310, 90, 'X'], [180, 190, 'Y']].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="13" fill="var(--flaeche)" stroke="var(--text)" stroke-width="2"/>${schrift(x, y + 5, n, { fett: true })}`).join(''));

export default {
  einstieg: 'Du drückst den Schalter, und sofort leuchtet die Lampe. Was dabei im Kabel passiert, siehst du nicht. Messen kannst du es aber.',
  abschnitte: [
    { titel: 'Der einfache Stromkreis', teile: [
      'Zu einem **Stromkreis** gehören eine **Spannungsquelle** (Batterie, Netzgerät, Solarzelle), Leitungen, ein Gerät wie eine Lampe oder ein Motor und meist ein Schalter. Nur wenn der Kreis geschlossen ist, fließt Strom.',
      'Der **elektrische Strom** ist die gerichtete Bewegung von Ladungen. In Metalldrähten bewegen sich Elektronen. Sie sind schon überall im Draht vorhanden und setzen sich beim Einschalten fast gleichzeitig in Bewegung.',
      'Stoffe, durch die Strom gut fließen kann, heißen **Leiter** (Metalle, Graphit, Salzwasser). Stoffe wie Kunststoff, Glas oder trockenes Holz sind **Isolatoren**.',
      'Schaltpläne zeichnet man mit genormten **Schaltzeichen**. Bei der Quelle ist der lange Strich der Pluspol.',
      { art: 'bild', svg: zeichenTafel, alt: 'Schaltzeichen für Spannungsquelle, Lampe, Widerstand, Schalter, Amperemeter, Voltmeter und Motor.', breit: 440 },
      { art: 'merke', titel: 'Stromrichtung', text: 'Die **technische Stromrichtung** geht außerhalb der Quelle vom Pluspol zum Minuspol. Die Elektronen wandern in Wirklichkeit in die andere Richtung.' },
      'Die Quelle liefert **Energie**, das Gerät wandelt sie um. In der Lampe wird elektrische Energie zu Licht und Wärme. Die Elektronen selbst werden nicht verbraucht, sie laufen im Kreis zurück zur Quelle.',
      { art: 'irrtum', falsch: 'Die Lampe verbraucht Strom, deshalb fließt hinter ihr weniger zurück.', richtig: 'Vor und hinter der Lampe ist die Stromstärke gleich. Verbraucht, genauer umgewandelt, wird Energie.' },
    ] },
    { titel: 'Spannung und Stromstärke', teile: [
      'Die **Spannung** $U$ ist der Antrieb des Stroms. Sie entsteht in der Quelle durch getrennte Ladungen: am Minuspol Elektronenüberschuss, am Pluspol Elektronenmangel. Ihre Einheit ist das **Volt** (V).',
      'Die **Stromstärke** $I$ gibt an, wie viel Ladung in jeder Sekunde durch eine Stelle des Leiters fließt. Ihre Einheit ist das **Ampere** (A). $1\\,\\text{A} = 1000\\,\\text{mA}$',
      { art: 'formel', tex: 'I = \\dfrac{Q}{t}', groessen: [['I', 'Stromstärke', 'A'], ['Q', 'geflossene Ladung', 'C'], ['t', 'Zeit', 's']], text: '1 A heißt: In jeder Sekunde fließt die Ladung 1 C vorbei.' },
      'Wie groß der Strom wird, hängt von zwei Dingen ab: vom **Antrieb** (Spannung) und von der **Hemmung** durch das Gerät. Mehr Spannung bedeutet mehr Strom. Ein Gerät, das den Strom stärker hemmt, lässt bei gleicher Spannung weniger Strom fließen. Diese Hemmung heißt Widerstand.',
      'Zum Vorstellen hilft ein Wasserkreislauf: Die Pumpe entspricht der Quelle, der Druckunterschied der Spannung, die Wassermenge je Sekunde der Stromstärke und eine enge Stelle der Hemmung. Das ist nur ein Modell. Ein offenes Kabel läuft zum Beispiel nicht aus.',
      { art: 'modul', laden: () => import('../module/stromkreis-messen.js'), titel: 'Antrieb und Hemmung', text: 'Erhöhe die Spannung und wechsle das Bauteil. Die orangen Punkte zeigen die technische Stromrichtung, je schneller sie laufen, desto größer ist die Stromstärke.' },
    ] },
    { titel: 'Richtig messen', teile: [
      'Das **Amperemeter** misst die Stromstärke. Der Strom muss hindurchfließen, deshalb trennst du den Kreis auf und baust es **in Reihe** ein. Das **Voltmeter** misst die Spannung zwischen zwei Punkten. Du schließt es **parallel** zum Gerät an, ohne etwas zu trennen.',
      { art: 'bild', svg: messPlan, alt: 'Stromkreis mit Amperemeter in Reihe und Voltmeter parallel zur Lampe.', breit: 420 },
      { art: 'liste', punkte: ['Stelle die Gleichspannung oder den Gleichstrom ein (Zeichen V oder A mit geradem Strich).', 'Beginne mit dem größten Messbereich und schalte dann herunter.', 'Verbinde die Plusbuchse mit der Seite, die zum Pluspol führt. Sonst zeigt das Gerät einen negativen Wert oder der Zeiger schlägt nach links.', 'Schließe ein Amperemeter nie direkt an die Quelle an. Es hemmt den Strom kaum, es entsteht ein Kurzschluss.'] },
      { art: 'tabelle', titel: 'Typische Werte', kopf: ['Beispiel', 'Spannung', 'Stromstärke'], zeilen: [['Mignonzelle (AA)', '1,5 V', 'je nach Gerät'], ['Leuchtdiode als Anzeige', 'etwa 2 V bis 3 V', 'etwa 20 mA'], ['USB-Anschluss', '5 V', 'etwa 0,5 A bis 3 A'], ['Autobatterie beim Anlassen', '12 V', 'über 100 A'], ['Wasserkocher an der Steckdose', '230 V', 'etwa 9 A']] },
    ] },
    { titel: 'Wirkungen des Stroms', teile: [
      'Den Strom selbst siehst du nicht. Du erkennst ihn an seinen Wirkungen.',
      { art: 'tabelle', kopf: ['Wirkung', 'Nutzung', 'Energie wird zu'], zeilen: [['Wärmewirkung', 'Toaster, Föhn, Wasserkocher, Schmelzsicherung', 'thermischer Energie'], ['Lichtwirkung', 'Leuchtdiode, Glühlampe, Leuchtstoffröhre', 'Licht (und Wärme)'], ['magnetische Wirkung', 'Elektromagnet, Motor, Klingel, Lautsprecher', 'Bewegungsenergie und anderem'], ['chemische Wirkung', 'Akku laden, Metall beschichten', 'chemischer Energie']] },
      'Hans Christian Ørsted entdeckte 1820, dass ein stromführender Draht eine Kompassnadel ablenkt. Um jeden Strom entsteht also ein **Magnetfeld**. Kehrst du die Stromrichtung um, schlägt die Nadel zur anderen Seite aus.',
      { art: 'modul', laden: () => import('../module/stromkreis-oersted.js'), titel: 'Oersted-Versuch', text: 'Schiebe die Stromstärke hoch. Ändere dann die Stromrichtung, die Lage und den Abstand des Drahtes.' },
    ] },
    { titel: 'Sicher mit Strom umgehen', teile: [
      'Die Spannung der Steckdose, 230 V, ist lebensgefährlich. Der menschliche Körper leitet Strom, und schon einige zehn Milliampere durch den Körper können das Herz aus dem Takt bringen. Nasse Haut leitet besonders gut.',
      { art: 'liste', punkte: ['Experimentiere nur mit Batterien oder mit dem Schulnetzgerät bei kleiner Spannung, nie an der Steckdose.', 'Benutze keine Geräte mit beschädigtem Kabel oder Gehäuse.', 'Keine elektrischen Geräte in der Nähe der gefüllten Badewanne oder des Waschbeckens.', 'Vor dem Lampenwechsel die Sicherung ausschalten lassen.', 'Bei einem Unfall zuerst den Strom abschalten, die Person nicht anfassen. Dann den Notruf 112 wählen.'] },
      'Drei Einrichtungen schützen dich im Haus. Der **Schutzleiter** (grün-gelb) verbindet Metallgehäuse mit der Erde. Kommt durch einen Fehler Spannung an das Gehäuse, fließt der Strom über ihn ab, und die Sicherung löst aus. Die **Sicherung** unterbricht den Kreis, wenn zu viel Strom fließt, etwa bei einem **Kurzschluss** (direkte Verbindung der Pole). Der **FI-Schutzschalter** schaltet in Sekundenbruchteilen ab, wenn ein Teil des Stroms auf einem falschen Weg zur Erde fließt, zum Beispiel durch einen Menschen.',
      { art: 'merke', text: 'Eine Sicherung schützt vor allem die Leitungen vor Überhitzung. Vor einem Schlag schützt sie allein nicht, denn dafür genügt viel weniger Strom, als sie durchlässt.' },
    ] },
  ],
  versuche: [
    { titel: 'Stromstärke und Spannung messen', frage: 'Wie groß sind Spannung und Stromstärke an einem Lämpchen?',
      material: ['Flachbatterie 4,5 V oder Schulnetzgerät', 'Lämpchen passend zur Spannung', 'Schalter', 'ein oder zwei Vielfachmessgeräte', 'fünf bis sechs Kabel'],
      sicherheit: 'Nie an der Steckdose messen. Das Amperemeter nie direkt an die Pole der Quelle anschließen.',
      bild: { svg: messPlan, alt: 'Schaltplan mit Amperemeter in Reihe und Voltmeter parallel zur Lampe.', breit: 420 },
      schritte: ['Baue bei offenem Schalter zuerst den einfachen Stromkreis aus Quelle, Schalter und Lämpchen auf.', 'Füge das Amperemeter in Reihe ein, größter Messbereich.', 'Schließe das Voltmeter parallel zum Lämpchen an.', 'Schließe den Schalter, wähle passende Messbereiche und notiere beide Werte.', 'Setze das Amperemeter auf die andere Seite des Lämpchens und miss noch einmal.'],
      beobachtung: 'Die Spannung am Lämpchen ist etwas kleiner als der Aufdruck der Batterie, besonders bei einer älteren Batterie. Die Stromstärke ist vor und hinter dem Lämpchen bis auf kleine Messabweichungen gleich.',
      auswertung: ['Im einfachen Stromkreis ist die Stromstärke überall gleich. Die Ladungen werden nicht verbraucht.'] },
    { titel: 'Draht und Kompass', frage: 'Hat ein Strom eine magnetische Wirkung?',
      material: ['Kompass', 'Kabel', 'Flachbatterie 4,5 V', 'Glühlämpchen für etwa 4 V und 0,3 A in einer Fassung', 'Schalter'],
      sicherheit: 'Das Lämpchen muss im Kreis bleiben. Ohne Gerät im Kreis wäre es ein Kurzschluss, Batterie und Draht würden heiß.',
      schritte: ['Lege den Kompass hin und warte, bis die Nadel ruhig steht.', 'Spanne ein gerades Kabelstück in Nord-Süd-Richtung dicht über den Kompass.', 'Schließe den Schalter und beobachte die Nadel.', 'Vertausche die Anschlüsse an der Batterie und wiederhole.', 'Lege das Kabel unter den Kompass.'],
      beobachtung: 'Die Nadel dreht sich beim Einschalten ein Stück zur Seite, bei 0,3 A gut sichtbar, oft um 10 bis 30 Grad. Nach dem Vertauschen dreht sie zur anderen Seite, ebenso mit dem Kabel unter dem Kompass.',
      auswertung: ['Der Strom erzeugt um den Draht ein Magnetfeld. Seine Richtung hängt von der Stromrichtung ab. Die Nadel stellt sich nach dem Erdfeld und dem Feld des Drahtes zusammen ein.'] },
  ],
  merken: [
    { titel: 'Stromkreis', text: 'Strom fließt nur im geschlossenen Kreis aus Quelle, Leitungen und Gerät.' },
    { titel: 'Spannung und Stromstärke', text: 'Spannung $U$ in Volt treibt an. Stromstärke $I$ in Ampere sagt, wie viel Ladung je Sekunde fließt: $I = \\dfrac{Q}{t}$.' },
    { titel: 'Stromrichtung', text: 'Technische Stromrichtung von plus nach minus. Elektronen wandern entgegengesetzt.' },
    { titel: 'Messen', text: 'Amperemeter in Reihe, Voltmeter parallel. Mit dem größten Messbereich beginnen.' },
    { titel: 'Wirkungen', text: 'Wärme, Licht, Magnetfeld (Oersted-Versuch) und chemische Wirkung. Dabei wird Energie umgewandelt.' },
    { titel: 'Sicherheit', text: 'Steckdosenspannung ist lebensgefährlich. Schutzleiter, Sicherung und FI-Schalter schützen, ersetzen aber keine Vorsicht.' },
  ],
  uebungen: [
    { id: 'kreis', titel: 'Stromkreis verstehen', text: 'Aufbau, Richtung, Energie',
      leicht: [
        { frage: 'Wann leuchtet eine Lampe an einer Batterie?', richtig: 'wenn der Stromkreis geschlossen ist', falsch: ['wenn ein Kabel von einem Pol zur Lampe führt', 'wenn der Schalter offen ist'] },
        { art: 'sortieren', frage: 'Leiter oder Isolator?', gruppen: { Leiter: ['Kupfer', 'Aluminium', 'Graphit'], Isolator: ['Gummi', 'Glas', 'trockenes Holz'] } },
        { art: 'zuordnen', frage: 'Ordne die Aufgaben zu.', paare: [['Spannungsquelle', 'liefert Energie'], ['Leitung', 'verbindet die Teile'], ['Schalter', 'öffnet und schließt den Kreis'], ['Lampe', 'wandelt Energie in Licht um']] },
        { frage: 'Welche Richtung hat der Strom nach der technischen Vereinbarung außerhalb der Quelle?', richtig: 'vom Pluspol zum Minuspol', falsch: ['vom Minuspol zum Pluspol', 'von beiden Polen zur Lampe'] },
        { frage: 'Was bewegt sich in einem Kupferdraht, wenn Strom fließt?', richtig: 'Elektronen', falsch: ['Protonen', 'ganze Kupferatome'] },
        { art: 'beschriften', frage: 'Benenne die Schaltzeichen.', bild: { svg: schaltplan(360, 120, zeichen('quelle', 45, 60) + zeichen('lampe', 135, 60) + zeichen('widerstand', 225, 60) + zeichen('offen', 315, 60)), alt: 'Vier Schaltzeichen nebeneinander.' }, punkte: [{ x: 12.5, y: 85, name: 'Spannungsquelle' }, { x: 37.5, y: 85, name: 'Lampe' }, { x: 62.5, y: 85, name: 'Widerstand' }, { x: 87.5, y: 85, name: 'offener Schalter' }], dazu: ['Voltmeter'] },
      ],
      mittel: [
        { frage: 'Zwei gleiche Amperemeter sitzen im einfachen Stromkreis, eines vor und eines hinter der Lampe. Was zeigen sie?', richtig: 'beide denselben Wert', falsch: ['Das vordere zeigt mehr.', 'Das hintere zeigt null.'], warum: { 'Das vordere zeigt mehr.': 'Ladungen verschwinden nicht in der Lampe.' } },
        { art: 'reihenfolge', frage: 'Ordne die Energieumwandlung bei einer Taschenlampe.', folge: ['chemische Energie in der Batterie', 'elektrische Energie im Stromkreis', 'Licht und Wärme an der Lampe'] },
        { frage: 'Du erhöhst an einem Netzgerät die Spannung. Das Lämpchen bleibt dasselbe. Was passiert?', richtig: 'Die Stromstärke wird größer.', falsch: ['Die Stromstärke wird kleiner.', 'Die Stromstärke bleibt gleich, die Lampe leuchtet trotzdem heller.'] },
        { frage: 'An derselben Batterie hängt nacheinander Gerät A und Gerät B. Bei A fließen 0,2 A, bei B 0,5 A. Welches hemmt den Strom stärker?', richtig: 'Gerät A', falsch: ['Gerät B', 'Beide gleich, die Batterie ist dieselbe.'] },
        { art: 'offen', frage: 'Beschreibe den Stromkreis einer Fahrradbeleuchtung mit Akku fachsprachlich: Teile und Energieumwandlungen.', muster: 'Der Akku ist die Spannungsquelle, Leitungen und Schalter verbinden ihn mit der Leuchtdiode. Bei geschlossenem Schalter fließt Strom. Chemische Energie des Akkus wird zu elektrischer Energie und in der Leuchtdiode zu Licht und Wärme.', punkte: ['Quelle, Leitungen, Schalter, Leuchtdiode', 'geschlossener Stromkreis', 'chemisch, elektrisch, Licht und Wärme'] },
        { art: 'luecken', frage: 'Vergleiche mit dem Wasserkreislauf.', text: 'Die Pumpe entspricht der {Spannungsquelle}. Die Wassermenge je Sekunde entspricht der {Stromstärke}. Eine enge Stelle entspricht der {Hemmung}.', dazu: ['Spannung', 'Ladungstrennung'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Warum leuchtet die Lampe sofort, obwohl die Elektronen im Draht in einer Sekunde oft nicht einmal einen Millimeter vorankommen?', muster: 'Elektronen sind schon überall im Draht. Beim Schließen des Schalters breitet sich der Antrieb fast augenblicklich im ganzen Kreis aus, so dass auch die Elektronen in der Lampe sofort losgehen.', punkte: ['Elektronen sind überall vorhanden', 'alle setzen sich fast gleichzeitig in Bewegung'] },
        { frage: 'Ein Vogel sitzt mit beiden Füßen auf einer Hochspannungsleitung und bleibt unverletzt. Warum?', richtig: 'Zwischen seinen Füßen liegt fast keine Spannung.', falsch: ['Vögel leiten keinen Strom.', 'Federn sind ein perfekter Schutz gegen jede Spannung.'], erkl: 'Beide Füße sind am selben Draht. Gefährlich würde es, wenn er gleichzeitig eine zweite Leitung oder den Mast berührt.' },
        { frage: 'Lässt du in einer Schaltung den Schalter offen, zeigt ein Voltmeter über dem offenen Schalter trotzdem die Quellenspannung. Was folgt daraus?', richtig: 'Spannung kann vorhanden sein, ohne dass nennenswert Strom fließt.', falsch: ['Es fließt auch bei offenem Schalter ein großer Strom.', 'Das Voltmeter ist defekt.'] },
        { art: 'offen', frage: 'Eine Lampe leuchtet nicht. Beschreibe, wie du mit einem Voltmeter herausfindest, ob die Batterie, der Schalter oder die Lampe schuld ist.', muster: 'Ich messe zuerst an der Batterie, ob sie Spannung liefert. Dann messe ich bei geschlossenem Schalter über dem Schalter: Liegt dort Spannung, leitet er nicht. Liegt die volle Spannung an der Lampe und sie bleibt dunkel, ist die Lampe defekt.', punkte: ['Batterie prüfen', 'Spannung über dem geschlossenen Schalter', 'Spannung an der Lampe'] },
        { frage: 'Welche Aussage über Spannung und Strom stimmt?', richtig: 'Ohne Spannung fließt im Stromkreis mit Lampe kein Strom.', falsch: ['Strom und Spannung sind zwei Namen für dasselbe.', 'Spannung fließt durch den Draht.'], warum: { 'Spannung fließt durch den Draht.': 'Es fließen Ladungen. Die Spannung liegt zwischen zwei Punkten an.' } },
        { art: 'sortieren', frage: 'Was ist im geschlossenen einfachen Stromkreis an jeder Stelle gleich, was wird umgewandelt?', gruppen: { 'überall gleich': ['Stromstärke'], 'wird in der Lampe umgewandelt': ['elektrische Energie'] } },
      ] },
    { id: 'messen', titel: 'Messen und rechnen', text: 'Messgeräte und Stromstärke',
      leicht: [
        () => { const a = z.ganz(2, 98) / 100, hin = z.aus([true, false]); return hin
          ? { art: 'zahl', frage: `Rechne um: ${de(a)} A sind wie viele Milliampere?`, wert: Math.round(a * 1000), einheit: 'mA', weg: [`$${tz(a)} \\cdot 1000 = ${Math.round(a * 1000)}\\,\\text{mA}$`], fallen: [{ wert: a * 100, hinweis: '1 A hat 1000 mA, nicht 100.' }] }
          : { art: 'zahl', frage: `Rechne um: ${Math.round(a * 1000)} mA sind wie viele Ampere?`, wert: a, einheit: 'A', weg: [`$${Math.round(a * 1000)} : 1000 = ${tz(a)}\\,\\text{A}$`], fallen: [{ wert: a * 10, hinweis: 'Teile durch 1000.' }] }; },
        { frage: 'Wie wird ein Amperemeter angeschlossen?', richtig: 'in Reihe zum Gerät', falsch: ['parallel zum Gerät', 'direkt an die beiden Pole der Quelle'], bild: { svg: buchstaben, alt: 'Stromkreis mit zwei unbekannten Messgeräten X und Y.', breit: 380 } },
        { frage: 'Welches Messgerät ist Y?', bild: { svg: buchstaben, alt: 'Stromkreis mit Messgerät X in der Leitung und Y parallel zur Lampe.', breit: 380 }, richtig: 'ein Voltmeter', falsch: ['ein Amperemeter', 'ein Motor'] },
        { frage: 'Welche Einheit hat die Spannung?', richtig: 'Volt', falsch: ['Ampere', 'Coulomb'] },
      ],
      mittel: [
        () => { const b = z.aus([30, 300]), n = z.ganz(4, 29), w = (n * b) / 30; return { art: 'zahl', frage: `Ein Zeigerinstrument hat eine Skala mit 30 Teilstrichen. Der Messbereich ist ${b} mA, der Zeiger steht auf Teilstrich ${n}. Wie groß ist die Stromstärke?`, wert: w, einheit: 'mA', weg: [`Ein Teilstrich: $${b}\\,\\text{mA} : 30 = ${b / 30}\\,\\text{mA}$`, `$I = ${n} \\cdot ${b / 30}\\,\\text{mA} = ${w}\\,\\text{mA}$`], fallen: b === 30 ? [] : [{ wert: n, hinweis: 'Ein Teilstrich ist hier nicht 1 mA. Teile zuerst den Messbereich durch 30.' }] }; },
        { frage: 'Du erwartest etwa 0,2 A. Mit welchem Messbereich beginnst du, wenn du den Wert nicht sicher kennst?', richtig: 'mit dem größten', falsch: ['mit dem kleinsten', 'Das ist egal.'] },
        { frage: 'Jemand schließt ein Amperemeter direkt an die Pole einer Batterie an. Was ist das Problem?', richtig: 'Es wirkt wie ein Kurzschluss, der Strom wird sehr groß.', falsch: ['Es fließt gar kein Strom.', 'Das Gerät zeigt dann die Spannung an.'] },
        { frage: 'Welches Messgerät hemmt den Strom fast nicht?', richtig: 'das Amperemeter', falsch: ['das Voltmeter', 'beide gleich stark'], erkl: 'Ein Voltmeter hemmt sehr stark, damit fast kein Strom daran vorbeifließt.' },
      ],
      schwer: [
        () => { const i = z.ganz(2, 9) / 10, min = z.ganz(2, 10), q = i * min * 60; return { art: 'zahl', frage: `Durch eine Lampe fließen ${de(i)} A. Wie viel Ladung fließt in ${min} Minuten hindurch?`, gegeben: [['I', `${de(i)} A`], ['t', `${min} min`]], sym: 'Q', wert: q, einheit: 'C', weg: [`$t = ${min} \\cdot 60\\,\\text{s} = ${min * 60}\\,\\text{s}$`, `$Q = I \\cdot t = ${tz(i)}\\,\\text{A} \\cdot ${min * 60}\\,\\text{s} = ${tz(q)}\\,\\text{C}$`], fallen: [{ wert: i * min, hinweis: 'Rechne die Minuten in Sekunden um.' }] }; },
        () => { const i = z.aus([20, 50, 100, 200, 250, 400, 500]), t = z.aus([20, 40, 60, 100, 200]), q = (i * t) / 1000; return { art: 'zahl', frage: `In ${t} s fließt die Ladung ${de(q)} C durch ein Gerät. Wie groß ist die Stromstärke in Milliampere?`, gegeben: [['Q', `${de(q)} C`], ['t', `${t} s`]], sym: 'I', wert: i, einheit: 'mA', weg: [`$I = \\dfrac{Q}{t} = \\dfrac{${tz(q)}\\,\\text{C}}{${t}\\,\\text{s}} = ${tz(q / t)}\\,\\text{A}$`, `$= ${i}\\,\\text{mA}$`], fallen: [{ wert: q / t, hinweis: 'Das ist der Wert in Ampere. Gefragt sind Milliampere.' }] }; },
        { art: 'offen', frage: 'Ein Akku trägt die Aufschrift 2000 mAh. Er liefert 2000 mA eine Stunde lang. Berechne die Ladung in Coulomb.', muster: '2000 mA sind 2 A, eine Stunde sind 3600 s. Q = I mal t = 2 A mal 3600 s = 7200 C.', punkte: ['2000 mA = 2 A', '1 h = 3600 s', 'Q = 7200 C'] },
      ] },
    { id: 'sicher', titel: 'Wirkungen und Sicherheit', text: 'Energie, Oersted, Schutz',
      leicht: [
        { art: 'sortieren', frage: 'Welche Wirkung wird hauptsächlich genutzt?', gruppen: { 'Wärme': ['Toaster', 'Wasserkocher'], 'Licht': ['Leuchtdiode', 'Bildschirm'], 'Magnetismus': ['Elektromagnet am Schrottkran', 'Türgong mit Spule'] } },
        { frage: 'Wer entdeckte, dass ein Strom eine Kompassnadel ablenkt?', richtig: 'Ørsted', falsch: ['Volta', 'Ohm'] },
        { frage: 'Welche Farbe hat der Schutzleiter?', richtig: 'grün-gelb', falsch: ['blau', 'braun'] },
        { frage: 'Ein Kabel ist beschädigt und du siehst den blanken Draht. Was tust du?', richtig: 'Gerät nicht benutzen und einem Erwachsenen Bescheid sagen', falsch: ['vorsichtig weiterbenutzen', 'selbst mit Klebeband flicken'] },
        { frage: 'Welche Spannung liegt an einer Steckdose in Deutschland?', richtig: '230 V', falsch: ['12 V', '23 V'] },
        { art: 'zuordnen', frage: 'Was schützt wie?', paare: [['Sicherung', 'trennt bei zu großem Strom'], ['Schutzleiter', 'leitet Strom vom Gehäuse zur Erde'], ['FI-Schalter', 'trennt, wenn Strom auf falschem Weg abfließt']] },
      ],
      mittel: [
        { frage: 'Im Oersted-Versuch wird die Stromrichtung umgekehrt. Was macht die Nadel?', richtig: 'Sie schlägt zur anderen Seite aus.', falsch: ['Sie schlägt genauso aus wie vorher.', 'Sie dreht sich ständig im Kreis.'] },
        { frage: 'Der Draht liegt im Oersted-Versuch in Ost-West-Richtung über dem Kompass, und die Nadel zeigt anfangs nach Norden. Warum kann es sein, dass sie sich beim Einschalten gar nicht bewegt?', richtig: 'Das Feld des Drahtes liegt dann in Nord-Süd-Richtung, so wie das Erdfeld.', falsch: ['In Ost-West-Richtung fließt kein Strom.', 'Ein Draht in dieser Richtung hat kein Magnetfeld.'] },
        { frage: 'An einer Steckdosenleiste laufen Wasserkocher, Toaster und Heizlüfter. Die Sicherung löst aus. Warum?', richtig: 'Die Stromstärke in der Zuleitung wurde zu groß.', falsch: ['Die Spannung der Steckdose wurde zu groß.', 'Der Schutzleiter war voll.'] },
        { art: 'offen', frage: 'Erkläre, warum man einen Föhn nie über der gefüllten Badewanne benutzen darf.', muster: 'Fällt der Föhn ins Wasser, kann Strom durch das Wasser und den Körper zur Erde fließen. Nasse Haut leitet besonders gut. Schon einige zehn Milliampere sind lebensgefährlich.', punkte: ['Wasser stellt eine leitende Verbindung her', 'nasse Haut leitet gut', 'Strom durch den Körper ist lebensgefährlich'] },
        { frage: 'Ein Metallgehäuse bekommt durch einen Fehler Kontakt zur Spannung. Was bewirkt der Schutzleiter?', richtig: 'Ein großer Strom fließt zur Erde, die Sicherung löst aus.', falsch: ['Er senkt die Steckdosenspannung auf null.', 'Er macht das Gehäuse zum Isolator.'] },
        { frage: 'Welche Wirkungen nutzt ein Föhn?', richtig: ['Wärmewirkung', 'magnetische Wirkung'], falsch: ['chemische Wirkung', 'keine, er bläst nur'], erkl: 'Heizdraht für die Wärme, Motor für das Gebläse.' },
      ],
      schwer: [
        { art: 'offen', frage: 'Begründe, warum eine 16-A-Sicherung allein einen Menschen nicht vor einem Stromschlag schützt.', muster: 'Die Sicherung trennt erst, wenn mehr als etwa 16 A fließen. Durch den Körper sind schon einige zehn Milliampere gefährlich, also viel weniger als ein Hundertstel davon. Dafür braucht es den FI-Schutzschalter.', punkte: ['Sicherung löst erst bei großem Strom aus', 'für den Körper sind schon Milliampere gefährlich', 'FI-Schalter'] },
        { frage: 'Ein FI-Schalter vergleicht den Strom in der Zuleitung mit dem in der Rückleitung. Wann schaltet er ab?', richtig: 'wenn die beiden Ströme verschieden sind', falsch: ['wenn beide genau gleich sind', 'wenn beide kleiner als 16 A sind'] },
        { art: 'offen', frage: 'Ein Elektromagnet am Schrottplatz soll eine Last loslassen. Erkläre, was man tut und warum ein Dauermagnet dafür ungeeignet wäre.', muster: 'Man schaltet den Strom ab, dann verschwindet das Magnetfeld bis auf einen kleinen Rest und die Last fällt. Einen Dauermagneten kann man nicht abschalten.', punkte: ['Strom abschalten', 'Magnetfeld entsteht nur durch den Strom', 'Dauermagnet nicht abschaltbar'] },
        { frage: 'Wie kannst du das Magnetfeld um einen Draht verstärken, ohne die Spannungsquelle zu wechseln?', richtig: 'den Draht zu einer Spule mit vielen Windungen wickeln und einen Eisenkern hineinstecken', falsch: ['die Stromrichtung sehr oft hintereinander umpolen, damit sich die Felder nach und nach addieren', 'ein Kabel mit dickerer Isolierung nehmen, damit weniger vom Magnetfeld im Draht bleibt'] },
      ] },
  ],
};

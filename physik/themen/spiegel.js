import { z } from '../../gemeinsam/nawi/js/kern.js';
const SVG = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
<path d="M20 170H340" stroke="var(--text)" stroke-width="4"/>
<path d="M180 170V20" stroke="var(--grau)" stroke-width="2" stroke-dasharray="7 6"/>
<path d="M60 50L180 170L300 50" fill="none" stroke="var(--z-orange)" stroke-width="4"/>
<path d="M128 118l-16-6 10-10zM248 102l-6 16-10-10z" fill="var(--z-orange)"/>
<path d="M145 135a50 50 0 0 1 35-15" fill="none" stroke="var(--z-blau)" stroke-width="3"/>
<path d="M180 120a50 50 0 0 1 35 15" fill="none" stroke="var(--z-gruen)" stroke-width="3"/></svg>`;
export default {
  einstieg: 'Im Spiegel siehst du dich selbst, scheinbar ein Stück hinter der Wand. Im Löffel dagegen steht dein Gesicht auf dem Kopf.',
  abschnitte: [
    { titel: 'Das Reflexionsgesetz', teile: [
      'Trifft Licht auf einen Spiegel, wird es zurückgeworfen. Das heißt **Reflexion**. Um die Richtung zu beschreiben, zeichnet man an der Auftreffstelle eine Hilfslinie senkrecht zum Spiegel, das **Lot**.',
      'Der Winkel zwischen dem einfallenden Strahl und dem Lot heißt **Einfallswinkel** $\\alpha$. Der Winkel zwischen dem Lot und dem zurückgeworfenen Strahl heißt **Reflexionswinkel** $\\alpha\'$.',
      { art: 'modul', laden: () => import('../module/spiegel-reflexion.js'), titel: 'Winkel am Spiegel', text: 'Verändere den Einfallswinkel und vergleiche beide Winkel. Schalte dann auf raues Papier um.' },
      { art: 'merke', titel: 'Reflexionsgesetz', text: 'Der Reflexionswinkel ist so groß wie der Einfallswinkel: $\\alpha\' = \\alpha$. Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene.' },
      { art: 'irrtum', falsch: 'Den Einfallswinkel misst man zwischen Lichtstrahl und Spiegel.', richtig: 'Er wird immer zum Lot gemessen. Trifft das Licht senkrecht auf den Spiegel, ist der Einfallswinkel 0° und das Licht läuft denselben Weg zurück.' },
    ] },
    { titel: 'Das Bild im ebenen Spiegel', teile: [
      'Von jedem Punkt einer Kerze geht Licht aus. Am Spiegel wird es zurückgeworfen und gelangt in dein Auge. Dein Auge verfolgt das Licht geradlinig zurück. Deshalb scheint es von einem Punkt **hinter** dem Spiegel zu kommen.',
      { art: 'modul', laden: () => import('../module/spiegel-bild.js'), titel: 'Wo ist das Spiegelbild?', text: 'Verschiebe das Auge und dann die Kerze. Wandert das Spiegelbild mit?' },
      'Das Spiegelbild kannst du nicht auf einem Schirm auffangen, denn hinter dem Spiegel kommt kein Licht an. So ein Bild heißt **virtuell**, das bedeutet: nur scheinbar da.',
      { art: 'liste', punkte: ['Das Bild ist virtuell.', 'Es ist genauso groß wie der Gegenstand.', 'Es ist aufrecht.', 'Es liegt genauso weit hinter dem Spiegel wie der Gegenstand davor.', 'Vorn und hinten sind vertauscht. Deshalb liest du Schrift im Spiegel seitenverkehrt.'] },
    ] },
    { titel: 'Gekrümmte Spiegel', teile: [
      'Ein **Hohlspiegel** ist nach innen gewölbt wie die Innenseite eines Löffels. Ein **Wölbspiegel** ist nach außen gewölbt wie die Rückseite. Auch hier gilt an jeder Stelle das Reflexionsgesetz.',
      { art: 'modul', laden: () => import('../module/spiegel-gewoelbt.js'), titel: 'Parallele Strahlen spiegeln', text: 'Wähle nacheinander die drei Spiegel und verändere die Krümmung. Wo liegt der Punkt F?' },
      'Der Hohlspiegel sammelt parallel einfallendes Licht in der Nähe eines Punktes, des **Brennpunkts** F. Umgekehrt macht er aus dem Licht einer Lampe im Brennpunkt ein paralleles Bündel.',
      { art: 'tabelle', kopf: ['Spiegel', 'Bild', 'Verwendung'], zeilen: [
        ['eben', 'gleich groß, aufrecht, virtuell', 'Badezimmerspiegel'],
        ['Hohlspiegel, Gegenstand nah', 'vergrößert, aufrecht, virtuell', 'Kosmetikspiegel, Zahnarztspiegel'],
        ['Hohlspiegel, Gegenstand weit weg', 'verkleinert, auf dem Kopf, reell (auffangbar)', 'Spiegelteleskop'],
        ['Wölbspiegel', 'verkleinert, aufrecht, virtuell', 'Spiegel an unübersichtlichen Ausfahrten'],
      ] },
      'Hohlspiegel stecken auch in Scheinwerfern und Taschenlampen. Ein Wölbspiegel zeigt einen besonders großen Bereich, aber alles kleiner. Dadurch wirken Fahrzeuge weiter weg, als sie sind.',
      { art: 'bild', src: 'bilder/spiegel.webp', breit: 560, alt: 'Gewölbter Verkehrsspiegel mit rot-weißem Rand, darin eine ganze Straße mit Häusern und Autos.',
        unterschrift: 'Ein Wölbspiegel an einer Ausfahrt: Er zeigt fast die ganze Straße, aber alles verkleinert, und gerade Linien erscheinen gebogen.',
        quelle: { titel: 'Safety mirror with extreme wide angle opposite of garage entrance, having hidden security camera (cropped)', urheber: 'Pittigrilli', lizenz: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Safety_mirror_with_extreme_wide_angle_opposite_of_garage_entrance%2C_having_hidden_security_camera_%28cropped%29.jpg', aenderung: 'verkleinert' } },
    ] },
    { titel: 'Streuen, verschlucken, sicher gesehen werden', teile: [
      'Papier ist rau. Jede winzige Stelle spiegelt nach dem Reflexionsgesetz, aber jede ist anders geneigt. Das Licht wird in alle Richtungen zurückgeworfen: **diffuse Reflexion** oder Streuung. Darum siehst du das Blatt von überall, aber kein Spiegelbild darin.',
      'Ein Teil des Lichts wird nicht zurückgeworfen, sondern vom Körper aufgenommen. Das ist **Absorption**. Schwarze Flächen absorbieren fast alles Licht und werden in der Sonne warm, weiße werfen das meiste zurück.',
      'Im Straßenverkehr sieht man dich nur, wenn genug Licht von dir zum Auge des Fahrers gelangt. **Rückstrahler** bestehen aus vielen kleinen spiegelnden Flächen oder Kügelchen. Sie werfen das Scheinwerferlicht dorthin zurück, wo es herkommt.',
      { art: 'tabelle', titel: 'Ungefähr so weit ist eine Person im Abblendlicht zu erkennen', kopf: ['Kleidung', 'Entfernung'], zeilen: [['dunkel', 'etwa 25 m'], ['hell', 'etwa 40 m'], ['mit Reflektoren', 'etwa 140 m']] },
      'Ein Auto, das 50 km/h fährt, braucht selbst bei einer Vollbremsung rund 30 m, bis es steht, auf nasser Straße mehr. Mit dunkler Kleidung sieht dich der Fahrer also womöglich zu spät.',
    ] },
  ],
  versuche: [
    { titel: 'Das Reflexionsgesetz prüfen', frage: 'Wie hängt der Reflexionswinkel vom Einfallswinkel ab?',
      material: ['kleiner ebener Spiegel, mit einem Klotz senkrecht gehalten', 'Taschenlampe', 'Pappe mit einem schmalen Schlitz', 'weißes Papier, Geodreieck, Stift'],
      sicherheit: 'Leuchte dir und anderen nicht in die Augen, auch nicht über den Spiegel.',
      schritte: ['Zeichne eine Linie für den Spiegel und in ihrer Mitte das Lot.', 'Zeichne Strahlen mit den Einfallswinkeln 20°, 30°, 45° und 60° ein.', 'Stelle den Spiegel mit der spiegelnden Rückseite auf die Linie und verdunkle den Raum.', 'Lass das schmale Lichtbündel entlang jeder Linie auf den Fußpunkt des Lots fallen.', 'Markiere jeweils den zurückgeworfenen Weg mit zwei Punkten, miss den Winkel zum Lot und trage beide Winkel in eine Tabelle ein.'],
      beobachtung: 'Der Reflexionswinkel ist jedes Mal etwa so groß wie der Einfallswinkel. Abweichungen von ein paar Grad kommen vor.',
      auswertung: ['Je größer der Einfallswinkel, desto größer ist der Reflexionswinkel, und beide sind gleich groß.', 'Ursachen für Abweichungen: Das Lichtbündel ist breit, der Spiegel steht nicht genau auf der Linie, die spiegelnde Schicht liegt hinter dem Glas, oder du hast beim Ablesen ungenau hingesehen.'] },
    { titel: 'Die Kerze hinter der Scheibe', frage: 'Wo liegt das Spiegelbild?',
      material: ['eine Glasscheibe ohne scharfe Kanten, zum Beispiel aus einem Bilderrahmen', 'zwei gleiche Teelichter', 'Lineal'],
      sicherheit: 'Kerzen nur mit einem Erwachsenen anzünden. Die Scheibe vorsichtig halten.',
      schritte: ['Stelle die Scheibe senkrecht auf den Tisch.', 'Zünde ein Teelicht an und stelle es 15 cm vor die Scheibe.', 'Schiebe das zweite, nicht angezündete Teelicht hinter der Scheibe an die Stelle, an der du das Spiegelbild siehst.', 'Miss beide Abstände zur Scheibe.'],
      beobachtung: 'Das hintere Teelicht scheint zu brennen, wenn es genau am Ort des Spiegelbildes steht. Es ist dann etwa 15 cm von der Scheibe entfernt.',
      auswertung: ['Das Spiegelbild liegt so weit hinter dem Spiegel wie der Gegenstand davor und ist genauso groß.'] },
    { titel: 'Löffelspiegel', frage: 'Wie sieht dein Spiegelbild in gekrümmten Spiegeln aus?',
      material: ['ein großer, blanker Metalllöffel'],
      schritte: ['Sieh in die gewölbte Rückseite des Löffels.', 'Drehe ihn um und sieh in die hohle Seite, zuerst aus Armlänge.', 'Halte einen Finger sehr nah in die hohle Seite.'],
      beobachtung: 'Auf der Rückseite bist du klein und aufrecht. In der hohlen Seite stehst du aus Armlänge auf dem Kopf. Der Finger ganz nah erscheint aufrecht und größer, das ist bei manchen Löffeln schwer zu erkennen.',
      auswertung: ['Die Rückseite wirkt als Wölbspiegel, die hohle Seite als Hohlspiegel. Beim Hohlspiegel hängt das Bild davon ab, wie weit der Gegenstand entfernt ist.'] },
  ],
  merken: [
    { titel: 'Reflexionsgesetz', text: 'Einfallswinkel und Reflexionswinkel sind gleich groß. Beide werden zum Lot gemessen.' },
    { titel: 'Ebener Spiegel', text: 'Das Bild ist virtuell, aufrecht, gleich groß und so weit hinter dem Spiegel wie der Gegenstand davor.' },
    { titel: 'Gekrümmte Spiegel', text: 'Der Hohlspiegel sammelt paralleles Licht im Brennpunkt. Der Wölbspiegel verteilt es und zeigt verkleinerte Bilder von einem großen Bereich.' },
    { titel: 'Diffuse Reflexion', text: 'Raue Flächen werfen Licht in alle Richtungen zurück.' },
    { titel: 'Absorption', text: 'Ein Körper verschluckt einen Teil des Lichts und wird dabei etwas wärmer.' },
    { titel: 'Sicherheit', text: 'Helle Kleidung und Reflektoren machen dich im Dunkeln viel früher sichtbar.' },
  ],
  uebungen: [
    { id: 'gesetz', titel: 'Reflexionsgesetz', text: 'Winkel am Spiegel bestimmen',
      leicht: [
        () => { const a = z.schritt(10, 80, 5); return { art: 'zahl', frage: `Ein Lichtstrahl trifft mit dem Einfallswinkel ${a}° auf einen ebenen Spiegel. Wie groß ist der Reflexionswinkel?`, wert: a, einheit: '°', tol: 0.001, fallen: [{ wert: 90 - a, hinweis: 'Beide Winkel werden zum Lot gemessen, und sie sind gleich groß.' }].filter((f) => f.wert !== a), weg: [`Reflexionswinkel gleich Einfallswinkel: $${a}°$`] }; },
        { art: 'beschriften', frage: 'Beschrifte die Zeichnung. Das Licht kommt von links.', bild: { svg: SVG, alt: 'Lichtstrahl trifft auf einen Spiegel, gestrichelte Senkrechte und zwei Winkel.' }, punkte: [{ x: 22, y: 30, name: 'einfallender Strahl' }, { x: 78, y: 30, name: 'reflektierter Strahl' }, { x: 50, y: 14, name: 'Lot' }, { x: 80, y: 85, name: 'Spiegel' }] },
        { frage: 'Zu welcher Linie misst man den Einfallswinkel?', richtig: 'zum Lot', falsch: ['zum Spiegel', 'zum Tischrand'] },
        { frage: 'Was ist das Lot?', richtig: 'eine Linie senkrecht zum Spiegel an der Auftreffstelle', falsch: ['der Strahl, der vom Spiegel an der Auftreffstelle zurückgeworfen wird', 'die Kante des Spiegels'] },
      ],
      mittel: [
        () => { const b = z.schritt(10, 80, 5); return { art: 'zahl', frage: `Ein Lichtstrahl bildet mit der Spiegelfläche einen Winkel von ${b}°. Wie groß ist der Reflexionswinkel?`, wert: 90 - b, einheit: '°', tol: 0.001, tipp: 'Zwischen Spiegel und Lot liegen 90°.', fallen: b === 45 ? [] : [{ wert: b, hinweis: 'Das ist der Winkel zum Spiegel. Gemessen wird zum Lot.' }], weg: [`Einfallswinkel: $90° - ${b}° = ${90 - b}°$`, `Reflexionswinkel gleich Einfallswinkel: $${90 - b}°$`] }; },
        () => { const a = z.schritt(10, 80, 5); return { art: 'zahl', frage: `Der Einfallswinkel ist ${a}°. Wie groß ist der Winkel zwischen dem einfallenden und dem reflektierten Strahl?`, wert: 2 * a, einheit: '°', tol: 0.001, fallen: [{ wert: a, hinweis: 'Zwischen den Strahlen liegen Einfallswinkel und Reflexionswinkel zusammen.' }], weg: [`Reflexionswinkel: $${a}°$`, `Zusammen: $${a}° + ${a}° = ${2 * a}°$`] }; },
        { frage: 'Ein Lichtstrahl trifft senkrecht auf einen Spiegel. Was passiert?', richtig: 'Er läuft denselben Weg zurück.', falsch: ['Er läuft am Spiegel entlang.', 'Er geht durch den Spiegel hindurch.'], erkl: 'Der Einfallswinkel ist 0°, also auch der Reflexionswinkel.' },
        { art: 'sortieren', frage: 'Spiegelt die Fläche oder streut sie?', gruppen: { 'spiegelt': ['glatte Wasserfläche', 'blankes Metallblech', 'Fensterscheibe bei Nacht'], 'streut': ['Raufasertapete', 'Schulheft', 'Wollpullover'] } },
        { art: 'offen', frage: 'Warum siehst du dich in einem ruhigen See, bei Wellen aber nicht?', muster: 'Die ruhige Wasserfläche ist glatt wie ein ebener Spiegel, das Licht wird geordnet zurückgeworfen. Bei Wellen ist jede Stelle anders geneigt, das Licht wird in verschiedene Richtungen reflektiert und es entsteht kein klares Bild.', punkte: ['glatte Fläche wirkt als Spiegel', 'Wellen sind verschieden geneigt', 'Licht geht in verschiedene Richtungen'] },
      ],
      schwer: [
        () => { const d = z.schritt(20, 150, 10); return { art: 'zahl', frage: `Zwischen einfallendem und reflektiertem Strahl liegt ein Winkel von ${d}°. Wie groß ist der Einfallswinkel?`, wert: d / 2, einheit: '°', tol: 0.001, fallen: [{ wert: d, hinweis: 'Der Winkel teilt sich auf Einfallswinkel und Reflexionswinkel auf.' }], weg: [`Das Lot halbiert den Winkel: $${d}° : 2 = ${d / 2}°$`] }; },
        () => { const a = z.schritt(15, 65, 5), m = z.schritt(5, 15, 5); return { art: 'zahl', frage: `Ein Strahl hat den Einfallswinkel ${a}°. Nun wird der Einfallswinkel um ${m}° vergrößert. Wie groß ist jetzt der Winkel zwischen einfallendem und reflektiertem Strahl?`, wert: 2 * (a + m), einheit: '°', tol: 0.001, fallen: [{ wert: 2 * a + m, hinweis: 'Der Reflexionswinkel wächst genauso mit.' }], weg: [`Neuer Einfallswinkel: $${a}° + ${m}° = ${a + m}°$`, `Winkel zwischen den Strahlen: $2 \\cdot ${a + m}° = ${2 * (a + m)}°$`] }; },
        { art: 'offen', frage: 'Mit zwei ebenen Spiegeln kannst du über eine Mauer schauen. Beschreibe, wie sie stehen müssen.', muster: 'Die Spiegel stehen übereinander in einem Rohr, beide um 45° geneigt und parallel zueinander. Der obere lenkt das waagerecht ankommende Licht senkrecht nach unten, der untere wieder waagerecht ins Auge. Das Gerät heißt Periskop.', punkte: ['ein Spiegel oben, einer unten', 'beide um 45° geneigt', 'Licht wird zweimal um 90° umgelenkt'] },
        { frage: 'Warum wirft ein Blatt Papier Licht in alle Richtungen, obwohl auch dort das Reflexionsgesetz gilt?', richtig: 'Die winzigen Flächenstücke sind verschieden geneigt, jedes hat sein eigenes Lot.', falsch: ['Bei Papier gilt für jeden einzelnen Strahl ein zufälliger Reflexionswinkel, der nichts mit dem Einfall zu tun hat.', 'Papier erzeugt selbst Licht.'] },
      ] },
    { id: 'bilder', titel: 'Spiegelbilder und Verkehr', text: 'Ebene und gekrümmte Spiegel, sehen und gesehen werden',
      leicht: [
        { frage: 'Wo liegt das Bild im ebenen Spiegel?', richtig: 'hinter dem Spiegel', falsch: ['auf der Spiegelfläche', 'vor dem Spiegel'], warum: { 'auf der Spiegelfläche': 'Gehst du einen Schritt zurück, rückt auch dein Bild tiefer hinter den Spiegel.' } },
        { frage: 'Wie groß ist das Bild im ebenen Spiegel?', richtig: 'so groß wie der Gegenstand', falsch: ['kleiner als der Gegenstand', 'größer als der Gegenstand'], erkl: 'Weiter entfernte Bilder sehen nur kleiner aus, so wie weit entfernte Menschen.' },
        { art: 'zuordnen', frage: 'Welcher Spiegel passt?', paare: [['Kosmetikspiegel zum Vergrößern', 'Hohlspiegel'], ['Spiegel an einer engen Ausfahrt', 'Wölbspiegel'], ['Spiegel im Flur', 'ebener Spiegel']] },
        { frage: 'Welche Kleidung sieht man nachts im Scheinwerferlicht am weitesten?', richtig: 'Kleidung mit Reflektoren', falsch: ['dunkelblaue Jacke', 'weiße Jacke'] },
        { frage: 'Was heißt Absorption?', richtig: 'Ein Körper nimmt Licht auf.', falsch: ['Ein Körper wirft Licht zurück.', 'Ein Körper erzeugt Licht.'] },
        { frage: 'Wie heißt der Punkt, in dem ein Hohlspiegel paralleles Licht sammelt?', richtig: 'Brennpunkt', falsch: ['Lot', 'Mittelstrahl'] },
      ],
      mittel: [
        () => { const a = z.schritt(20, 200, 10); return { art: 'zahl', frage: `Du stehst ${a} cm vor einem ebenen Spiegel. Wie weit ist dein Spiegelbild von dir entfernt?`, wert: 2 * a, einheit: 'cm', tol: 0.001, fallen: [{ wert: a, hinweis: 'Das ist der Abstand zum Spiegel. Das Bild liegt noch einmal so weit dahinter.' }], weg: [`Das Bild liegt ${a} cm hinter dem Spiegel.`, `$${a}\\,\\text{cm} + ${a}\\,\\text{cm} = ${2 * a}\\,\\text{cm}$`] }; },
        { frage: 'Welche Eigenschaften hat das Bild im Wölbspiegel?', richtig: ['verkleinert', 'aufrecht', 'virtuell'], falsch: ['vergrößert', 'auf einem Schirm auffangbar'] },
        { frage: 'Warum steht auf der Vorderseite von Rettungswagen die Schrift oft spiegelverkehrt?', richtig: 'Im Rückspiegel des Vordermanns ist sie dann richtig zu lesen.', falsch: ['So leuchtet die Schrift heller.', 'Damit Fußgänger sie nicht lesen.'] },
        { frage: 'Wo sitzt die Lampe in einem Scheinwerfer, der ein paralleles Lichtbündel erzeugen soll?', richtig: 'im Brennpunkt des Hohlspiegels', falsch: ['direkt am Spiegel', 'weit vor dem Spiegel'] },
        { art: 'offen', frage: 'Warum wird ein schwarzes Auto in der Sonne innen wärmer als ein weißes?', muster: 'Die schwarze Lackierung absorbiert fast das ganze Licht und wird dabei warm. Die weiße wirft den größten Teil zurück.', punkte: ['Schwarz absorbiert viel Licht', 'Weiß reflektiert viel Licht', 'absorbiertes Licht erwärmt'] },
        { frage: 'Eine Kerze wird vom Spiegel 10 cm weggeschoben. Was macht ihr Spiegelbild?', richtig: 'Es rückt 10 cm weiter hinter den Spiegel.', falsch: ['Es bleibt, wo es war.', 'Es kommt 10 cm näher an den Spiegel.'] },
      ],
      schwer: [
        () => { const a = z.schritt(100, 300, 50), s = z.schritt(20, 80, 10); return { art: 'zahl', frage: `Lea steht ${a} cm vor einem ebenen Spiegel und geht ${s} cm darauf zu. Wie weit ist sie danach von ihrem Spiegelbild entfernt?`, wert: 2 * (a - s), einheit: 'cm', tol: 0.001, fallen: [{ wert: 2 * a - s, hinweis: 'Das Bild geht Lea entgegen, es rückt auch näher an den Spiegel.' }, { wert: a - s, hinweis: 'Das ist nur der Abstand zum Spiegel.' }], weg: [`Neuer Abstand zum Spiegel: $${a} - ${s} = ${a - s}$ cm`, `Abstand zum Bild: $2 \\cdot ${a - s}\\,\\text{cm} = ${2 * (a - s)}\\,\\text{cm}$`] }; },
        { art: 'offen', frage: 'Ein Kind läuft im Dunkeln mit schwarzer Jacke an der Straße. Beurteile das und mache zwei Vorschläge.', muster: 'Das ist gefährlich, denn die schwarze Jacke absorbiert das meiste Scheinwerferlicht. Der Fahrer erkennt das Kind erst aus etwa 25 m, bei 50 km/h reicht das zum Anhalten womöglich nicht. Besser sind helle Kleidung und Reflektoren, vor allem an Armen und Beinen.', punkte: ['dunkle Kleidung wirft wenig Licht zurück', 'Fahrer sieht das Kind zu spät', 'Reflektoren oder helle Kleidung'] },
        { frage: 'Warum ist ein Rückstrahler am Fahrrad besser als ein einfacher ebener Spiegel?', richtig: 'Er wirft das Licht auch bei schrägem Einfall zur Lampe zurück.', falsch: ['Er erzeugt zusätzliches Licht.', 'Er absorbiert das Licht und leuchtet länger.'], erkl: 'Ein ebener Spiegel würde schräg auffallendes Licht zur Seite lenken.' },
        { frage: 'Der Wölbspiegel an einer Ausfahrt zeigt ein Auto. Worauf musst du achten?', richtig: 'Das Auto ist näher, als es im Spiegel wirkt.', falsch: ['Das Auto ist weiter weg, als es wirkt.', 'Das Auto steht auf dem Kopf.'] },
        { art: 'offen', frage: 'Vergleiche das Bild im ebenen Spiegel mit dem Bild im Wölbspiegel. Nenne eine Gemeinsamkeit und einen Unterschied und sage, wann der Wölbspiegel nützlicher ist.', muster: 'Beide Bilder sind aufrecht und virtuell. Im ebenen Spiegel ist das Bild gleich groß, im Wölbspiegel verkleinert. Der Wölbspiegel ist nützlich, wenn man einen großen Bereich überblicken will.', punkte: ['beide aufrecht und virtuell', 'Wölbspiegel verkleinert', 'großer Sichtbereich'] },
      ] },
  ],
};

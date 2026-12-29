import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const SVG = `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" font-family="system-ui" font-size="15" fill="var(--text)">
<path d="M5 100H355" stroke="var(--linie-stark)" stroke-width="1.5"/>
<path d="M150 25V185" stroke="var(--z-blau)" stroke-width="4"/>
<path d="M50 100V62" stroke="var(--z-gruen)" stroke-width="5"/><path d="M43 68L50 56L57 68Z" fill="var(--z-gruen)"/>
<path d="M300 100V156" stroke="var(--z-rot)" stroke-width="5"/><path d="M293 154L300 166L307 154Z" fill="var(--z-rot)"/>
<path d="M50 56H150L300 166" stroke="var(--z-orange)" stroke-width="2.5" fill="none"/>
<path d="M50 56L300 166" stroke="var(--z-violett)" stroke-width="2.5" fill="none"/>
<circle cx="90" cy="100" r="3.5"/><circle cx="210" cy="100" r="3.5"/>
<text x="84" y="119">F</text><text x="210" y="92">F</text>
<text x="30" y="78">G</text><text x="312" y="140">B</text><text x="155" y="22">Linse</text>
<g stroke="var(--grau)" stroke-width="1.5"><path d="M50 195H150M150 195H300M50 189V201M150 189V201M300 189V201"/></g>
<text x="96" y="189">g</text><text x="220" y="189">b</text></svg>`;

const RUND = [[10, 15, 30], [10, 30, 15], [20, 30, 60], [20, 60, 30], [12, 18, 36], [15, 20, 60], [8, 12, 24], [6, 10, 15], [12, 36, 18], [30, 45, 90], [5, 6, 30], [18, 27, 54]];

export default {
  einstieg: 'Beim Beamer im Klassenraum muss man am Objektiv drehen, bis das Bild an der Wand scharf ist. Wo ein scharfes Bild entsteht, lässt sich vorher ausrechnen.',
  abschnitte: [
    { titel: 'Sammellinse und Zerstreuungslinse', teile: [
      'Eine **Sammellinse** ist in der Mitte dicker als am Rand. Sie bricht parallel zur Achse einfallendes Licht so, dass es sich im **Brennpunkt** F trifft. Eine **Zerstreuungslinse** ist in der Mitte dünner. Das Licht läuft hinter ihr auseinander, als käme es aus einem Brennpunkt vor der Linse. Der Abstand von der Linse zum Brennpunkt ist die **Brennweite** $f$; bei der Zerstreuungslinse rechnet man sie negativ.',
      'Die Gleichungen hier gelten für **dünne Linsen** und Strahlen nahe der Achse. Dann darf man so zeichnen, als würde das Licht nur einmal in der Linsenmitte knicken.',
      { art: 'liste', punkte: ['**Parallelstrahl** geht nach der Linse durch den Brennpunkt.', '**Mittelpunktstrahl** läuft ungeknickt durch die Linsenmitte.', '**Brennpunktstrahl** geht vorher durch den Brennpunkt und verläuft danach parallel zur Achse.'] },
    ] },
    { titel: 'Abbildungsgleichung und Abbildungsmaßstab', teile: [
      'Die **Gegenstandsweite** $g$ ist der Abstand Gegenstand bis Linse, die **Bildweite** $b$ der Abstand Linse bis Bild. $G$ und $B$ sind die Höhen von Gegenstand und Bild.',
      { art: 'formel', tex: 'A = \\frac{B}{G} = \\frac{b}{g}', groessen: [['A', 'Abbildungsmaßstab', ''], ['B', 'Bildhöhe', 'cm'], ['G', 'Gegenstandshöhe', 'cm'], ['b', 'Bildweite', 'cm'], ['g', 'Gegenstandsweite', 'cm']] },
      { art: 'formel', tex: '\\frac{1}{f} = \\frac{1}{g} + \\frac{1}{b}', groessen: [['f', 'Brennweite', 'cm'], ['g', 'Gegenstandsweite', 'cm'], ['b', 'Bildweite', 'cm']], text: 'Das ist die **Abbildungsgleichung**. Alle drei Längen in derselben Einheit einsetzen.' },
      { art: 'mehr', titel: 'Herleitung mit den Strahlensätzen', teile: [
        { art: 'bild', svg: SVG, alt: 'Gegenstand, Sammellinse und Bild mit Parallelstrahl und Mittelpunktstrahl.' },
        'Der Mittelpunktstrahl ist eine Gerade durch die Linsenmitte. Nach dem Strahlensatz gilt $\\frac{B}{G} = \\frac{b}{g}$.',
        'Der Parallelstrahl verlässt die Linse in der Höhe $G$ und geht durch F. Rechts von F liegen ähnliche Dreiecke, also $\\frac{B}{G} = \\frac{b - f}{f}$.',
        'Gleichsetzen: $\\frac{b}{g} = \\frac{b}{f} - 1$. Teilst du durch $b$, erhältst du $\\frac{1}{g} = \\frac{1}{f} - \\frac{1}{b}$, und das ist die Abbildungsgleichung.',
      ] },
      { art: 'beispiel', aufgabe: 'Eine Linse mit $f = 10\\,\\text{cm}$, Gegenstand 4 cm hoch in $g = 30\\,\\text{cm}$. Wo entsteht das Bild, wie groß ist es?', schritte: ['$\\frac{1}{b} = \\frac{1}{f} - \\frac{1}{g} = \\frac{1}{10\\,\\text{cm}} - \\frac{1}{30\\,\\text{cm}} = \\frac{2}{30\\,\\text{cm}}$', '$b = 15\\,\\text{cm}$', '$B = G \\cdot \\frac{b}{g} = 4\\,\\text{cm} \\cdot \\frac{15}{30} = 2\\,\\text{cm}$'] },
      { art: 'modul', laden: () => import('../module/linsengleichung-bank.js'), titel: 'Optische Bank', text: 'Verschiebe den Schirm, bis das Bild scharf ist, und prüfe die Werte mit der Gleichung. Was passiert, wenn g kleiner als f wird?' },
      { art: 'tabelle', kopf: ['Gegenstand', 'Bild', 'Beispiel'], zeilen: [['$g > 2f$', 'reell, umgekehrt, verkleinert', 'Kamera, Auge'], ['$g = 2f$', 'reell, umgekehrt, gleich groß', 'Kopierer im Maßstab 1:1'], ['$f < g < 2f$', 'reell, umgekehrt, vergrößert', 'Beamer'], ['$g = f$', 'Strahlen verlassen die Linse parallel', 'Scheinwerfer'], ['$g < f$', 'virtuell, aufrecht, vergrößert', 'Lupe']] },
      'Bei einem **virtuellen** Bild liefert die Gleichung ein negatives $b$: Das Bild liegt auf der Seite des Gegenstands und lässt sich nicht auf einem Schirm auffangen.',
    ] },
    { titel: 'Auge, Brille und Lupe', teile: [
      'Im **Auge** bildet die Linse zusammen mit der Hornhaut die Umgebung verkleinert auf die Netzhaut ab. Die Bildweite ist durch den Bau des Auges festgelegt, deshalb ändert die Augenlinse ihre Krümmung und damit $f$. Das heißt **Akkommodation**.',
      'Optiker geben die **Brechkraft** $D = \\frac{1}{f}$ an, mit $f$ in Metern. Die Einheit ist die **Dioptrie**: $1\\,\\text{dpt} = 1\\,\\frac{1}{\\text{m}}$.',
      { art: 'tabelle', kopf: ['Fehlsichtigkeit', 'Bild entfernter Dinge ohne Anstrengung', 'Brille'], zeilen: [['kurzsichtig', 'vor der Netzhaut', 'Zerstreuungslinse, $D < 0$'], ['weitsichtig', 'hinter der Netzhaut', 'Sammellinse, $D > 0$']] },
      'Eine **Lupe** lässt dich näher an den Gegenstand herangehen. Er steht in der Brennweite, das Auge sieht entspannt ein großes virtuelles Bild in weiter Ferne. Verglichen mit dem Betrachten aus der **deutlichen Sehweite** $s_0 = 25\\,\\text{cm}$ ist die Vergrößerung $V = \\frac{s_0}{f}$.',
    ] },
    { titel: 'Mikroskop und Fernrohr', teile: [
      'Beide Geräte arbeiten in zwei Stufen: Das **Objektiv** erzeugt ein reelles **Zwischenbild**, das **Okular** betrachtet es wie eine Lupe.',
      'Beim **Mikroskop** steht das Objekt knapp außerhalb der sehr kurzen Brennweite des Objektivs. Das Zwischenbild ist stark vergrößert. Die Gesamtvergrößerung ist das Produkt aus Abbildungsmaßstab des Objektivs und Vergrößerung des Okulars, zum Beispiel $40 \\cdot 10 = 400$.',
      'Beim **Fernrohr** kommt das Licht eines fernen Punkts praktisch parallel an. Das Zwischenbild liegt in der Brennebene des Objektivs, und das Okular steht so, dass diese Ebene auch seine Brennebene ist.',
      { art: 'modul', laden: () => import('../module/linsengleichung-fernrohr.js'), titel: 'Keplersches Fernrohr', text: 'Verändere beide Brennweiten. Wann verlassen die Strahlen das Okular besonders steil, und wie lang wird das Rohr?' },
      { art: 'formel', tex: 'V = \\frac{f_\\text{Ob}}{f_\\text{Ok}}', groessen: [['V', 'Vergrößerung des Sehwinkels', ''], ['f_\\text{Ob}', 'Brennweite des Objektivs', 'cm'], ['f_\\text{Ok}', 'Brennweite des Okulars', 'cm']], text: 'Beim keplerschen Fernrohr ist das Rohr $f_\\text{Ob} + f_\\text{Ok}$ lang, das Bild steht auf dem Kopf.' },
      'Das **galileische Fernrohr** hat als Okular eine Zerstreuungslinse. Es ist kürzer und zeigt aufrechte Bilder, so wie ein Opernglas. Große Forschungsteleskope nutzen statt der Objektivlinse einen Hohlspiegel, weil Spiegel keine Farbränder erzeugen und sich sehr groß bauen lassen.',
    ] },
  ],
  versuche: [
    { titel: 'Bilder einer Sammellinse vermessen', frage: 'Passen die Messwerte zur Abbildungsgleichung?',
      material: ['optische Bank mit Sammellinse (z. B. f = 10 cm)', 'leuchtender Gegenstand (beleuchtetes Dia oder F-förmige Blende)', 'Schirm', 'Maßstab'],
      sicherheit: 'Nie mit Linsen in die Sonne schauen, auch nicht kurz. Linsen können Sonnenlicht so bündeln, dass etwas in Brand gerät.',
      schritte: ['Formuliere vorher eine Vermutung: Wie ändern sich Bildweite und Bildgröße, wenn der Gegenstand näher rückt?', 'Stelle $g$ nacheinander auf 40 cm, 30 cm, 20 cm, 15 cm und 8 cm.', 'Verschiebe den Schirm jeweils, bis das Bild scharf ist, und miss $b$ und $B$.', 'Berechne $\\frac{1}{g} + \\frac{1}{b}$ und vergleiche mit $\\frac{1}{f}$. Vergleiche auch $\\frac{B}{G}$ mit $\\frac{b}{g}$.'],
      beobachtung: 'Mit $f = 10\\,\\text{cm}$ findest du bei 30 cm ein Bild etwa 15 cm hinter der Linse, bei 20 cm etwa 20 cm, bei 15 cm etwa 30 cm. Bei 8 cm lässt sich kein Bild auffangen; schaust du durch die Linse, siehst du den Gegenstand vergrößert. Scharf sieht das Bild über einen Bereich von einigen Millimetern aus.',
      auswertung: ['Die Summe $\\frac{1}{g} + \\frac{1}{b}$ ist im Rahmen der Messgenauigkeit immer $\\frac{1}{f}$. Die Unsicherheit entsteht vor allem beim Einstellen der Schärfe und weil man die Linsenmitte nur ungefähr kennt.'] },
    { titel: 'Fernrohr aus zwei Lupen', frage: 'Wie bauen zwei Linsen ein Fernrohr?',
      material: ['eine schwach gewölbte Sammellinse (f etwa 30 bis 50 cm)', 'eine starke Lupe (f etwa 5 cm)', 'Lineal oder zwei ineinander schiebbare Papprohre'],
      sicherheit: 'Auf keinen Fall zur Sonne richten. Das kann das Auge in einem Augenblick dauerhaft schädigen.',
      schritte: ['Halte die starke Lupe dicht vor das Auge und die schwache Linse weiter vorn auf derselben Achse.', 'Verändere den Abstand, bis ein weit entferntes Haus scharf erscheint.', 'Miss den Abstand und vergleiche mit der Summe der Brennweiten.'],
      beobachtung: 'Das Haus steht auf dem Kopf und erscheint näher. Am Rand ist das Bild verzerrt und hat farbige Säume. Der Abstand ist ungefähr die Summe der Brennweiten.',
      auswertung: ['Die Vergrößerung ist etwa $f_\\text{Ob} : f_\\text{Ok}$. Die Farbsäume kommen von der Dispersion im Glas.'] },
  ],
  merken: [
    { titel: 'Abbildungsgleichung', text: '$\\frac{1}{f} = \\frac{1}{g} + \\frac{1}{b}$' },
    { titel: 'Abbildungsmaßstab', text: '$A = \\frac{B}{G} = \\frac{b}{g}$' },
    { titel: 'Reell oder virtuell', text: 'Für $g > f$ reell und umgekehrt, für $g < f$ virtuell, aufrecht und vergrößert ($b < 0$).' },
    { titel: 'Brechkraft', text: '$D = \\frac{1}{f}$ in Dioptrien, $f$ in Metern. Zerstreuungslinsen haben negative Werte.' },
    { titel: 'Fernrohr', text: 'Objektiv erzeugt das Zwischenbild, Okular vergrößert es. $V = f_\\text{Ob}/f_\\text{Ok}$, Länge beim keplerschen Fernrohr $f_\\text{Ob} + f_\\text{Ok}$.' },
  ],
  uebungen: [
    { id: 'gleichung', titel: 'Bildweite, Brennweite, Bildgröße', text: 'Mit der Abbildungsgleichung rechnen',
      leicht: [
        () => { const g = z.aus([20, 30, 40, 50, 60]), v = z.aus([0.5, 1, 1.5, 2]), b = g * v, G = z.aus([2, 4, 6]); return { art: 'zahl', frage: `Ein ${G} cm hoher Gegenstand steht ${g} cm vor einer Linse, das scharfe Bild entsteht ${tz(b)} cm dahinter. Wie hoch ist das Bild?`, sym: 'B', wert: G * v, einheit: 'cm', fallen: v === 1 ? [] : [{ wert: G / v, hinweis: 'Es gilt B/G = b/g.' }], weg: ['$B = G \\cdot \\frac{b}{g}$', `$B = ${G}\\,\\text{cm} \\cdot \\frac{${tz(b)}\\,\\text{cm}}{${g}\\,\\text{cm}} = ${tz(G * v)}\\,\\text{cm}$`] }; },
        { frage: 'Wofür steht die Bildweite b?', richtig: 'Abstand zwischen Linse und Bild', falsch: ['Breite des Bildes', 'Abstand zwischen Gegenstand und Bild'] },
        { frage: 'Ein Gegenstand steht weiter als die doppelte Brennweite vor einer Sammellinse. Wie ist das Bild?', richtig: 'reell, umgekehrt, verkleinert', falsch: ['reell, umgekehrt, vergrößert', 'virtuell, aufrecht, vergrößert'] },
        { art: 'sortieren', frage: 'Reelles oder virtuelles Bild?', gruppen: { reell: ['Bild auf der Netzhaut', 'Bild an der Kinoleinwand', 'Bild auf dem Kamerasensor'], virtuell: ['Bild beim Blick durch eine Lupe', 'Spiegelbild im Badezimmer'] } },
        { frage: 'Du deckst die obere Hälfte einer Sammellinse ab. Was passiert mit dem Bild auf dem Schirm?', richtig: 'Es bleibt vollständig, wird aber dunkler.', falsch: ['Die obere Hälfte des Bildes fehlt.', 'Die untere Hälfte des Bildes fehlt.'], erkl: 'Von jedem Punkt des Gegenstands trifft Licht auch auf den freien Teil der Linse.' },
      ],
      mittel: [
        () => { const [f, g, b] = z.aus(RUND); return { art: 'zahl', frage: `Eine Sammellinse hat $f = ${f}\\,\\text{cm}$. Der Gegenstand steht $${g}\\,\\text{cm}$ davor. In welcher Entfernung hinter der Linse ist das Bild scharf?`, sym: 'b', wert: b, einheit: 'cm', fallen: [{ wert: g - f, hinweis: 'Die Längen selbst darf man nicht subtrahieren, sondern ihre Kehrwerte.' }, { wert: (f * g) / (f + g), hinweis: 'Umstellen: 1/b = 1/f minus 1/g.' }], weg: ['$\\frac{1}{b} = \\frac{1}{f} - \\frac{1}{g}$', `$\\frac{1}{b} = \\frac{1}{${f}\\,\\text{cm}} - \\frac{1}{${g}\\,\\text{cm}} = \\frac{1}{${b}\\,\\text{cm}}$`, `$b = ${b}\\,\\text{cm}$`] }; },
        () => { const [f, g, b] = z.aus(RUND); return { art: 'zahl', frage: `Ein scharfes Bild entsteht bei $g = ${g}\\,\\text{cm}$ und $b = ${b}\\,\\text{cm}$. Bestimme die Brennweite.`, sym: 'f', wert: f, einheit: 'cm', fallen: [{ wert: g + b, hinweis: 'Addiere die Kehrwerte, nicht die Längen.' }, { wert: (g + b) / 2, hinweis: 'f ist nicht der Mittelwert. Nimm die Abbildungsgleichung.' }], weg: [`$\\frac{1}{f} = \\frac{1}{${g}\\,\\text{cm}} + \\frac{1}{${b}\\,\\text{cm}}$`, `$f = \\frac{g \\cdot b}{g + b} = \\frac{${g} \\cdot ${b}}{${g + b}}\\,\\text{cm} = ${f}\\,\\text{cm}$`] }; },
        () => { const f = z.aus([0.5, 0.4, 0.25, 0.2, 0.8]); return { art: 'zahl', frage: `Wie groß ist die Brechkraft einer Sammellinse mit $f = ${tz(f * 100)}\\,\\text{cm}$?`, sym: 'D', wert: 1 / f, einheit: 'dpt', st: 2, fallen: [{ wert: 1 / (f * 100), hinweis: 'f muss in Metern eingesetzt werden.' }], weg: [`$f = ${tz(f)}\\,\\text{m}$`, `$D = \\frac{1}{f} = ${tz(1 / f, 2)}\\,\\text{dpt}$`] }; },
        { frage: 'Ein Gegenstand steht zwischen f und 2f. Wo entsteht das Bild?', richtig: 'hinter der Linse weiter als 2f', falsch: ['hinter der Linse zwischen f und 2f', 'vor der Linse', 'genau im Brennpunkt'] },
        { frage: 'Die Kamera soll von einem fernen Berg auf eine nahe Blüte scharfstellen. Was muss mit dem Abstand zwischen Objektiv und Sensor geschehen (gleiche Brennweite)?', richtig: 'Er muss größer werden.', falsch: ['Er muss kleiner werden.', 'Er bleibt gleich.'], erkl: 'Kleinere Gegenstandsweite bedeutet größere Bildweite.' },
      ],
      schwer: [
        () => { const f = z.aus([10, 12, 20, 25]), A = z.aus([4, 9, 19, 49]), g = (f * (A + 1)) / A, b = f * (A + 1); return { art: 'zahl', frage: `Ein Beamerobjektiv mit $f = ${f}\\,\\text{cm}$ soll ein ${A}-fach vergrößertes reelles Bild erzeugen. Wie weit muss die Leinwand vom Objektiv entfernt sein?`, sym: 'b', wert: b, einheit: 'cm', tipp: 'Setze g = b / A in die Abbildungsgleichung ein.', fallen: [{ wert: f * A, hinweis: 'Es ist b = f · (A + 1), nicht f · A.' }, { wert: g, hinweis: 'Das ist die Gegenstandsweite.' }], weg: [`$b = A \\cdot g = ${A}g$`, `$\\frac{1}{f} = \\frac{1}{g} + \\frac{1}{b} = \\frac{A + 1}{b}$`, `$b = f \\cdot (A+1) = ${f}\\,\\text{cm} \\cdot ${A + 1} = ${b}\\,\\text{cm}$`] }; },
        () => { const [f, g] = z.aus([[10, 5], [10, 8], [12, 8], [6, 4], [15, 10], [20, 12]]), b = (f * g) / (f - g); return { art: 'zahl', frage: `Ein Gegenstand steht ${g} cm vor einer Sammellinse mit $f = ${f}\\,\\text{cm}$. Wie weit ist das virtuelle Bild von der Linse entfernt? Gib den Betrag an.`, sym: '|b|', wert: b, einheit: 'cm', tol: 0.01, fallen: [{ wert: (f * g) / (f + g), hinweis: 'Rechne 1/b = 1/f minus 1/g. Das Ergebnis ist negativ.' }], weg: [`$\\frac{1}{b} = \\frac{1}{${f}\\,\\text{cm}} - \\frac{1}{${g}\\,\\text{cm}}$`, `$b = -${tz(b)}\\,\\text{cm}$`, 'Das Minus zeigt: Das Bild liegt auf der Gegenstandsseite.'] }; },
        { art: 'offen', frage: 'Leite mit dem Mittelpunktstrahl und dem Parallelstrahl die Abbildungsgleichung her.', muster: 'Mittelpunktstrahl: B/G = b/g. Parallelstrahl: hinter der Linse ähnliche Dreiecke, B/G = (b − f)/f. Gleichsetzen: b/g = b/f − 1. Durch b teilen: 1/f = 1/g + 1/b.', punkte: ['B/G = b/g', 'B/G = (b − f)/f', 'gleichsetzen und durch b teilen'] },
        () => { const f = z.aus([10, 15, 20, 25]); return { art: 'zahl', frage: `Gegenstand und Schirm sollen mit einer Linse ($f = ${f}\\,\\text{cm}$) ein gleich großes Bild ergeben. Wie weit sind Gegenstand und Schirm dann voneinander entfernt?`, sym: 'e', wert: 4 * f, einheit: 'cm', fallen: [{ wert: 2 * f, hinweis: 'Das ist nur g. Dazu kommt noch b.' }], weg: ['Gleich groß: $b = g$.', '$\\frac{1}{f} = \\frac{2}{g}$, also $g = b = 2f$.', `$e = g + b = 4f = ${4 * f}\\,\\text{cm}$`] }; },
      ] },
    { id: 'geraete', titel: 'Optische Geräte', text: 'Auge, Brille, Lupe, Mikroskop, Fernrohr',
      leicht: [
        { frage: 'Welche Linse hilft bei Kurzsichtigkeit?', richtig: 'eine Zerstreuungslinse', falsch: ['eine Sammellinse', 'eine ebene Glasplatte'] },
        { frage: 'Welche Linse eines Fernrohrs ist dem Gegenstand zugewandt?', richtig: 'das Objektiv', falsch: ['das Okular', 'die Augenlinse'] },
        { art: 'zuordnen', frage: 'Was passt zusammen?', paare: [['Lupe', 'Gegenstand innerhalb der Brennweite'], ['Fotoapparat', 'verkleinertes reelles Bild'], ['Beamer', 'vergrößertes reelles Bild'], ['Scheinwerfer', 'Lampe im Brennpunkt']] },
        { frage: 'Wie ändert das Auge seine Einstellung von fern auf nah?', richtig: 'Die Augenlinse wölbt sich stärker.', falsch: ['Die Netzhaut wandert nach hinten.', 'Die Augenlinse wird flacher.'] },
      ],
      mittel: [
        () => { const o = z.aus([60, 80, 90, 100, 120]), k = z.aus([1, 2, 4, 5]); return { art: 'zahl', frage: `Ein keplersches Fernrohr hat $f_\\text{Ob} = ${o}\\,\\text{cm}$ und $f_\\text{Ok} = ${k}\\,\\text{cm}$. Wie stark vergrößert es?`, sym: 'V', wert: o / k, einheit: '', st: 1, fallen: k === 1 ? [] : [{ wert: o * k, hinweis: 'Teile die Objektivbrennweite durch die Okularbrennweite.' }, { wert: o + k, hinweis: 'Das ist die Länge des Rohrs in cm.' }], weg: [`$V = \\frac{f_\\text{Ob}}{f_\\text{Ok}} = \\frac{${o}\\,\\text{cm}}{${k}\\,\\text{cm}} = ${tz(o / k)}$`] }; },
        () => { const f = z.aus([2.5, 5, 10, 12.5]); return { art: 'zahl', frage: `Eine Lupe hat $f = ${tz(f)}\\,\\text{cm}$. Wie stark vergrößert sie bei entspanntem Auge ($s_0 = 25\\,\\text{cm}$)?`, sym: 'V', wert: 25 / f, einheit: '', st: 1, fallen: f === 5 ? [] : [{ wert: f / 25, hinweis: 'V = s₀ / f.' }], weg: [`$V = \\frac{s_0}{f} = \\frac{25\\,\\text{cm}}{${tz(f)}\\,\\text{cm}} = ${tz(25 / f)}$`] }; },
        { art: 'reihenfolge', frage: 'Ordne den Lichtweg im Mikroskop.', folge: ['Lampe beleuchtet das Präparat', 'Objektiv', 'vergrößertes reelles Zwischenbild', 'Okular', 'Auge'] },
        { frage: 'Ein Fernrohr soll bei gleichem Okular stärker vergrößern. Was brauchst du?', richtig: 'ein Objektiv mit größerer Brennweite', falsch: ['ein Objektiv mit kleinerer Brennweite', 'ein Objektiv mit kleinerem Durchmesser'] },
      ],
      schwer: [
        () => { const V = z.aus([5, 8, 10, 12]), k = z.aus([4, 5, 6]), l = (V + 1) * k; return { art: 'zahl', frage: `Ein keplersches Fernrohr ist ${l} cm lang und vergrößert ${V}-fach. Welche Brennweite hat das Okular?`, sym: 'f_\\text{Ok}', wert: k, einheit: 'cm', fallen: [{ wert: l / V, hinweis: 'Die Länge ist f_Ob + f_Ok, also (V + 1) · f_Ok.' }, { wert: V * k, hinweis: 'Das ist die Brennweite des Objektivs.' }], weg: [`$f_\\text{Ob} = ${V} f_\\text{Ok}$ und $f_\\text{Ob} + f_\\text{Ok} = ${l}\\,\\text{cm}$`, `$${V + 1} f_\\text{Ok} = ${l}\\,\\text{cm}$, also $f_\\text{Ok} = ${k}\\,\\text{cm}$`] }; },
        { art: 'offen', frage: 'Beschreibe den Aufbau eines keplerschen Fernrohrs und erkläre seine Wirkung mit Lichtstrahlen.', muster: 'Objektiv mit großer Brennweite und Okular mit kleiner Brennweite, Abstand f_Ob + f_Ok. Parallele Strahlen eines fernen Punkts werden vom Objektiv in einem Punkt der Brennebene gesammelt (Zwischenbild). Vom Okular verlassen sie das Rohr wieder parallel, aber unter größerem Winkel zur Achse. Das Auge sieht den Gegenstand unter größerem Sehwinkel, umgekehrt.', punkte: ['zwei Sammellinsen mit gemeinsamer Brennebene', 'Zwischenbild', 'parallel, aber steiler am Auge', 'Bild steht auf dem Kopf'] },
        { frage: 'Jemand trägt eine Brille mit −2,5 dpt. Was stimmt?', richtig: 'Zerstreuungslinse mit f = −40 cm, gegen Kurzsichtigkeit', falsch: ['Sammellinse mit f = 40 cm, gegen Weitsichtigkeit', 'Zerstreuungslinse mit f = −2,5 m, gegen Kurzsichtigkeit'] },
        { art: 'offen', frage: 'Ein Opernglas ist ein galileisches Fernrohr. Vergleiche es mit dem keplerschen Fernrohr.', muster: 'Objektiv ist in beiden eine Sammellinse. Galilei hat als Okular eine Zerstreuungslinse, Kepler eine Sammellinse. Das galileische ist kürzer und zeigt aufrechte Bilder, hat aber ein kleines Gesichtsfeld. Das keplersche zeigt Bilder auf dem Kopf und hat ein reelles Zwischenbild.', punkte: ['Okular zerstreuend oder sammelnd', 'Länge', 'Bild aufrecht oder umgekehrt'] },
      ] },
  ],
};

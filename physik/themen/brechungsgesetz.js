import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const RAD = Math.PI / 180;
const sin = (w) => Math.sin(w * RAD);
const asin = (x) => Math.asin(x) / RAD;
const STOFFE = [['Wasser', 1.33], ['Plexiglas', 1.49], ['Kronglas', 1.52], ['Flintglas', 1.6], ['Diamant', 2.42]];

const SVG_FRONT = `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="system-ui" font-size="15" fill="var(--text)">
<rect x="0" y="110" width="360" height="110" fill="var(--z-wasser)" opacity=".45"/>
<path d="M0 110H360" stroke="var(--text)" stroke-width="2"/>
<g stroke="var(--z-orange)" stroke-width="3" fill="none"><path d="M41 52L110 110L164 200M145 22L250 110L286 170"/></g>
<g stroke="var(--z-blau)" stroke-width="2.5" stroke-dasharray="6 4" fill="none"><path d="M110 110L168 41M147 172L250 110"/></g>
<circle cx="110" cy="110" r="3.5"/><circle cx="250" cy="110" r="3.5"/>
<text x="93" y="126">A</text><text x="256" y="104">B</text><text x="170" y="34">C</text><text x="130" y="186">D</text>
<text x="131" y="101">α</text><text x="214" y="126">β</text>
<text x="222" y="66">c₁·Δt</text><text x="80" y="156">c₂·Δt</text><text x="176" y="102">d</text>
<text x="8" y="20">Stoff 1</text><text x="290" y="212">Stoff 2</text></svg>`;

export default {
  einstieg: 'Dein Videoanruf nach Übersee läuft als Folge von Lichtblitzen durch Glasfasern am Meeresboden. Damit das Licht unterwegs nicht seitlich verloren geht, muss man genau wissen, wie stark es an einer Grenzfläche knickt.',
  abschnitte: [
    { titel: 'Lichtgeschwindigkeit und Brechzahl', teile: [
      'Im Vakuum breitet sich Licht mit $c_0 = 299\\,792\\,458\\,\\text{m/s}$ aus, rund $3{,}00 \\cdot 10^8\\,\\text{m/s}$. In Stoffen ist es langsamer. Die **Brechzahl** $n$ gibt an, wievielmal so groß die Geschwindigkeit im Vakuum ist wie im Stoff.',
      { art: 'formel', tex: 'n = \\frac{c_0}{c}', groessen: [['n', 'Brechzahl', ''], ['c_0', 'Lichtgeschwindigkeit im Vakuum', 'm/s'], ['c', 'Lichtgeschwindigkeit im Stoff', 'm/s']] },
      { art: 'tabelle', kopf: ['Stoff', 'Brechzahl $n$', 'Lichtgeschwindigkeit'], zeilen: [['Vakuum', '1', '300 000 km/s'], ['Luft', '1,0003', 'fast wie im Vakuum'], ['Wasser', '1,33', '225 000 km/s'], ['Plexiglas', '1,49', '201 000 km/s'], ['Kronglas', 'etwa 1,52', '197 000 km/s'], ['Diamant', '2,42', '124 000 km/s']] },
      'Der Stoff mit der größeren Brechzahl heißt **optisch dichter**. Das hat nichts mit der Masse je Volumen zu tun.',
    ] },
    { titel: 'Reflexion, Brechung und Fermat', teile: [
      'Alle Winkel misst du zum **Lot**, der Senkrechten auf der Grenzfläche. Für das zurückgeworfene Licht gilt das **Reflexionsgesetz**: Einfallswinkel und Reflexionswinkel sind gleich groß, und beide Strahlen liegen mit dem Lot in einer Ebene.',
      'Der französische Mathematiker Pierre de Fermat fand eine Regel, aus der Geradeauslauf, Reflexion und Brechung folgen. Das **fermatsche Prinzip** sagt: Licht nimmt zwischen zwei Punkten den Weg, für den es am wenigsten Zeit braucht. Genauer gilt, dass sich die Laufzeit bei kleinen Änderungen des Weges praktisch nicht ändert; meist ist es die kürzeste Zeit.',
      'Das ist wie bei einer Rettungsschwimmerin, die schneller läuft als schwimmt: Sie läuft ein längeres Stück am Strand und schwimmt dafür ein kürzeres. Ihr schnellster Weg hat an der Wasserkante einen Knick.',
      { art: 'modul', laden: () => import('../module/brechungsgesetz-fermat.js'), titel: 'Der schnellste Weg', text: 'Verschiebe den Übergangspunkt, bis die Laufzeit am kleinsten ist. Vergleiche dann den Quotienten der Sinuswerte mit der Brechzahl.' },
    ] },
    { titel: 'Das Brechungsgesetz', teile: [
      { art: 'formel', tex: '\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2} = \\frac{n_2}{n_1}', groessen: [['\\alpha', 'Einfallswinkel im Stoff 1', '°'], ['\\beta', 'Brechungswinkel im Stoff 2', '°'], ['c_1, c_2', 'Lichtgeschwindigkeiten', 'm/s'], ['n_1, n_2', 'Brechzahlen', '']], text: 'Oft merkt man es sich als $n_1 \\cdot \\sin\\alpha = n_2 \\cdot \\sin\\beta$.' },
      { art: 'modul', laden: () => import('../module/brechungsgesetz-winkel.js'), titel: 'Sinus am Kreis', text: 'Verändere den Einfallswinkel und beobachte, was konstant bleibt. Kehre danach die Richtung des Lichts um.' },
      { art: 'beispiel', aufgabe: 'Licht trifft aus Luft mit $\\alpha = 45^\\circ$ auf Wasser. Wie groß ist $\\beta$?', schritte: ['$\\sin\\beta = \\frac{n_1}{n_2} \\cdot \\sin\\alpha = \\frac{1{,}00}{1{,}33} \\cdot 0{,}707 = 0{,}532$', '$\\beta = \\sin^{-1}(0{,}532) \\approx 32^\\circ$', 'Taschenrechner auf Grad (DEG) stellen.'] },
      { art: 'mehr', titel: 'Herleitung aus den Geschwindigkeiten', teile: [
        { art: 'bild', svg: SVG_FRONT, alt: 'Ein breites Lichtbündel trifft schräg auf die Grenzfläche. Die Lichtfront AC liegt in Stoff 1, die Front DB in Stoff 2.' },
        'Betrachte ein breites Bündel. Die gestrichelte Linie $AC$ ist seine Front, sie steht senkrecht auf den Strahlen. Der linke Rand ist bei $A$ schon an der Grenze, der rechte braucht noch die Zeit $\\Delta t$ von $C$ nach $B$. In dieser Zeit läuft das Licht am linken Rand im Stoff 2 von $A$ nach $D$.',
        'In den rechtwinkligen Dreiecken mit der gemeinsamen Seite $d = \\overline{AB}$ gilt $\\sin\\alpha = \\frac{c_1 \\Delta t}{d}$ und $\\sin\\beta = \\frac{c_2 \\Delta t}{d}$. Teilst du die Gleichungen durcheinander, bleibt $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c_1}{c_2}$.',
      ] },
      { art: 'mehr', titel: 'Grenzen des Strahlenmodells: Dispersion', teile: ['Die Brechzahl hängt ein wenig von der Farbe ab. Für Kronglas ist sie bei rotem Licht etwa 1,51, bei violettem etwa 1,53. Deshalb fächert ein **Prisma** weißes Licht in ein Spektrum auf. Das heißt **Dispersion**.', 'Das Strahlenmodell beschreibt den Weg eines Strahls, sagt aber nichts darüber, was eine Farbe ist und warum $n$ von ihr abhängt. Dafür braucht man das Wellenmodell. Bei Linsen führt die Dispersion zu farbigen Rändern.'] },
    ] },
    { titel: 'Totalreflexion', teile: [
      'Läuft Licht vom optisch dichteren in den dünneren Stoff, ist $\\beta$ größer als $\\alpha$. Beim **Grenzwinkel** $\\alpha_G$ erreicht $\\beta$ den Wert 90°. Ist der Einfallswinkel noch größer, gibt es keinen gebrochenen Strahl mehr: Das Licht wird vollständig reflektiert. Das ist die **Totalreflexion**.',
      { art: 'formel', tex: '\\sin\\alpha_G = \\frac{n_2}{n_1} \\quad (n_1 > n_2)', groessen: [['\\alpha_G', 'Grenzwinkel', '°'], ['n_1', 'Brechzahl des dichteren Stoffs', ''], ['n_2', 'Brechzahl des dünneren Stoffs', '']] },
      { art: 'tabelle', kopf: ['Übergang zur Luft aus', 'Grenzwinkel'], zeilen: [['Wasser', '48,8°'], ['Kronglas', '41,1°'], ['Diamant', '24,4°']] },
      'Weil der Grenzwinkel von Diamant so klein ist, wird Licht darin oft hin und her geworfen, bevor es austritt. Deshalb funkelt ein geschliffener Stein.',
    ] },
    { titel: 'Lichtleiter', teile: [
      'Eine **Glasfaser** besteht aus einem dünnen **Kern** und einem **Mantel** mit etwas kleinerer Brechzahl. Licht, das flach genug auf die Grenze trifft, wird immer wieder total reflektiert und folgt der Faser auch in Kurven.',
      { art: 'bild', src: 'bilder/brechungsgesetz.webp', breit: 310, alt: 'Büschel dünner Fasern, deren Enden blau und grün leuchten.',
        unterschrift: 'Das Licht tritt unten in die Fasern ein, folgt ihren Biegungen durch Totalreflexion und kommt fast nur an den Enden wieder heraus.',
        quelle: { titel: 'Blaue LED-Fiberglasleuchte', urheber: '4028mdk09', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Blaue_LED-Fiberglasleuchte.JPG', aenderung: 'verkleinert' } },
      { art: 'modul', laden: () => import('../module/brechungsgesetz-faser.js'), titel: 'Licht in der Faser', text: 'Vergrößere den Eintrittswinkel, bis Licht entweicht. Wie ändert sich diese Grenze, wenn der Mantel fast so stark bricht wie der Kern?' },
      'Glasfasern übertragen Daten als kurze Lichtblitze, meist mit Infrarotlicht. Sie schaffen sehr große Datenmengen je Sekunde, das Signal wird erst nach vielen Kilometern merklich schwächer, und elektrische Störungen machen ihnen nichts aus. Fast der gesamte Datenverkehr zwischen den Kontinenten läuft durch Seekabel mit Glasfasern.',
      'Für die Bewertung gehören auch die Nachteile dazu: Das Verlegen ist teuer, und wenige Kabel sind wichtige Schwachstellen, die durch Anker, Erdbeben oder Sabotage beschädigt werden können. In der Medizin leiten Faserbündel Licht und Bilder beim **Endoskop**.',
    ] },
  ],
  versuche: [
    { titel: 'Brechzahl messen', frage: 'Ist der Quotient aus $\\sin\\alpha$ und $\\sin\\beta$ wirklich konstant?',
      material: ['halbrunder Glas- oder Plexiglaskörper (Schulsammlung)', 'Lichtbox mit Spaltblende', 'Winkelscheibe oder Papier mit Winkeleinteilung', 'Taschenrechner oder Tabellenkalkulation'],
      sicherheit: 'Nicht in die Lichtquelle schauen. Lampen werden heiß. Einen Laser nur unter Aufsicht der Lehrkraft benutzen, nie in Augen oder auf spiegelnde Flächen richten.',
      schritte: ['Lege den Halbzylinder so auf die Scheibe, dass die Mitte der ebenen Seite im Mittelpunkt liegt.', 'Richte das Bündel auf diese Mitte und stelle $\\alpha$ von 10° bis 70° in Schritten von 10° ein.', 'Lies jeweils $\\beta$ ab. An der runden Seite tritt das Licht senkrecht aus und knickt dort nicht.', 'Trage $\\sin\\alpha$ über $\\sin\\beta$ auf und bestimme die Steigung der Ausgleichsgeraden.', 'Schicke das Licht nun durch die runde Seite ein und suche den Winkel, ab dem an der ebenen Seite nichts mehr austritt.'],
      beobachtung: 'Die Punkte liegen nahe an einer Ursprungsgeraden. Bei Plexiglas ist die Steigung ungefähr 1,5, der Grenzwinkel liegt bei etwa 42°. Kurz davor wird der gebrochene Strahl schwach und farbig.',
      auswertung: ['Die Steigung ist die Brechzahl des Körpers. Die Abweichungen kommen vor allem vom breiten Lichtbündel und vom Ablesen auf etwa 1° genau.', 'Kontrolle: $\\sin\\alpha_G = 1/n$ muss zum gemessenen Grenzwinkel passen.'] },
    { titel: 'Lichtleiter aus Wasser', frage: 'Kann Licht einer Kurve folgen?',
      material: ['durchsichtige Plastikflasche mit kleinem Loch nahe am Boden', 'Wasser', 'helle Taschenlampe', 'Wanne'],
      sicherheit: 'Kein Laser. Keine netzbetriebene Lampe in der Nähe von Wasser.',
      schritte: ['Halte das Loch zu und fülle die Flasche.', 'Verdunkle den Raum und leuchte von der Rückseite durch die Flasche genau auf das Loch.', 'Gib das Loch frei und halte einen Finger in den Strahl.'],
      beobachtung: 'Der Wasserstrahl leuchtet schwach, und auf dem Finger erscheint ein heller Fleck, auch dort, wo der Strahl schon nach unten gebogen ist. Ein Teil des Lichts geht unterwegs seitlich verloren.',
      auswertung: ['Ein Teil des Lichts trifft flach auf die Grenze zwischen Wasser und Luft und wird total reflektiert. So folgt es dem gebogenen Strahl.'] },
  ],
  merken: [
    { titel: 'Brechzahl', text: '$n = c_0/c$. Je größer $n$, desto langsamer ist das Licht im Stoff.' },
    { titel: 'Reflexion', text: 'Einfallswinkel und Reflexionswinkel sind gleich groß, gemessen zum Lot.' },
    { titel: 'Fermatsches Prinzip', text: 'Licht nimmt zwischen zwei Punkten den Weg, der die kürzeste Zeit braucht.' },
    { titel: 'Brechungsgesetz', text: '$n_1 \\sin\\alpha = n_2 \\sin\\beta$' },
    { titel: 'Totalreflexion', text: 'Nur vom dichteren zum dünneren Stoff und nur bei $\\alpha > \\alpha_G$ mit $\\sin\\alpha_G = n_2/n_1$.' },
    { titel: 'Lichtleiter', text: 'Kern mit größerer, Mantel mit kleinerer Brechzahl. Das Licht bleibt durch Totalreflexion im Kern.' },
  ],
  uebungen: [
    { id: 'gesetz', titel: 'Rechnen mit dem Brechungsgesetz', text: 'Winkel, Brechzahl und Geschwindigkeit bestimmen',
      leicht: [
        () => { const [s, n] = z.aus(STOFFE), a = z.schritt(40, 70, 5), b = asin(sin(a) / n); return { art: 'zahl', frage: `Licht trifft aus Luft unter $\\alpha = ${a}^\\circ$ auf ${s} ($n = ${tz(n, 2)}$). Wie groß ist der Brechungswinkel?`, sym: '\\beta', wert: b, einheit: '°', tol: 0.015, st: 1, fallen: [{ wert: a / n, hinweis: 'Teile nicht den Winkel durch n, sondern den Sinus.' }], weg: ['$\\sin\\beta = \\frac{\\sin\\alpha}{n}$', `$\\sin\\beta = \\frac{${tz(sin(a), 3)}}{${tz(n, 2)}} = ${tz(sin(a) / n, 3)}$`, `$\\beta \\approx ${tz(b, 1)}^\\circ$`] }; },
        () => { const [s, n] = z.aus(STOFFE), c = 300000 / n; return { art: 'zahl', frage: `Wie schnell ist Licht in ${s} mit $n = ${tz(n, 2)}$? Rechne mit $c_0 = 300\\,000\\,\\text{km/s}$.`, sym: 'c', wert: c, einheit: 'km/s', tol: 0.005, st: 0, fallen: [{ wert: 300000 * n, hinweis: 'Im Stoff ist Licht langsamer: durch n teilen.' }], weg: ['$c = \\frac{c_0}{n}$', `$c = \\frac{300\\,000\\,\\text{km/s}}{${tz(n, 2)}} \\approx ${tz(c, 0)}\\,\\text{km/s}$`] }; },
        { frage: 'Licht läuft schräg von Luft in Glas. Was gilt?', richtig: '$\\beta < \\alpha$', falsch: ['$\\beta > \\alpha$', '$\\beta = \\alpha$'], erkl: 'Im dichteren Stoff wird zum Lot hin gebrochen.' },
        { frage: 'Von welcher Linie aus misst man Einfalls- und Brechungswinkel?', richtig: 'vom Lot', falsch: ['von der Grenzfläche', 'vom reflektierten Strahl'] },
      ],
      mittel: [
        () => { const a = z.aus([30, 40, 50, 60]), [, n] = z.aus(STOFFE), b = Math.round(asin(sin(a) / n) * 10) / 10, w = sin(a) / sin(b); return { art: 'zahl', frage: `In einen unbekannten Stoff tritt Licht aus Luft ein. Gemessen: $\\alpha = ${a}^\\circ$, $\\beta = ${tz(b, 1)}^\\circ$. Bestimme die Brechzahl.`, sym: 'n', wert: w, einheit: '', tol: 0.01, st: 2, fallen: [{ wert: a / b, hinweis: 'Bilde den Quotienten der Sinuswerte, nicht der Winkel.' }, { wert: sin(b) / sin(a), hinweis: 'Umgekehrt: sin α steht im Zähler.' }], weg: ['$n = \\frac{\\sin\\alpha}{\\sin\\beta}$', `$n = \\frac{${tz(sin(a), 3)}}{${tz(sin(b), 3)}} \\approx ${tz(w, 2)}$`] }; },
        () => { const b = z.schritt(20, 35, 5), n = z.aus([1.33, 1.49, 1.52]), a = asin(n * sin(b)); return { art: 'zahl', frage: `Licht läuft aus einem Stoff mit $n = ${tz(n, 2)}$ in Luft. Der Einfallswinkel im Stoff ist ${b}°. Unter welchem Winkel tritt es aus?`, sym: '\\beta', wert: a, einheit: '°', tol: 0.015, st: 1, fallen: [{ wert: asin(sin(b) / n), hinweis: 'Beim Austritt in Luft wird vom Lot weg gebrochen. Hier ist n₁ die Brechzahl des Stoffs.' }], weg: ['$n \\cdot \\sin\\alpha = 1 \\cdot \\sin\\beta$', `$\\sin\\beta = ${tz(n, 2)} \\cdot ${tz(sin(b), 3)} = ${tz(n * sin(b), 3)}$`, `$\\beta \\approx ${tz(a, 1)}^\\circ$`] }; },
        () => { const s = z.aus([['Wasser', 1.33], ['Kronglas', 1.52], ['Diamant', 2.42]]), l = z.aus([3, 6, 9, 12]), t = (l * s[1]) / 0.3; return { art: 'zahl', frage: `Wie lange braucht Licht für ${l} m in ${s[0]} ($n = ${tz(s[1], 2)}$)? Rechne mit $c_0 = 3{,}00 \\cdot 10^8\\,\\text{m/s}$ und gib das Ergebnis in Nanosekunden an.`, sym: 't', wert: t, einheit: 'ns', tol: 0.01, st: 1, fallen: [{ wert: l / 0.3, hinweis: 'Das wäre die Zeit im Vakuum.' }, { wert: l / (0.3 * s[1]), hinweis: 'Im Stoff ist Licht langsamer, also dauert es länger.' }], weg: [`$c = \\frac{c_0}{n} = ${tz(3 / s[1], 3)} \\cdot 10^8\\,\\text{m/s}$`, `$t = \\frac{s}{c} = \\frac{${l}\\,\\text{m}}{${tz(3 / s[1], 3)} \\cdot 10^8\\,\\text{m/s}} \\approx ${tz(t, 1)}\\,\\text{ns}$`] }; },
      ],
      schwer: [
        () => { const a = z.schritt(30, 65, 5), na = 1.33, nb = z.aus([1.49, 1.52, 1.6]), w = asin(sin(a) / nb); const m = asin(sin(a) / na); return { art: 'zahl', frage: `Licht kommt aus Luft unter ${a}° auf eine Wasserschicht ($n = 1{,}33$), darunter liegt eine Glasplatte ($n = ${tz(nb, 2)}$) parallel dazu. Wie groß ist der Winkel zum Lot im Glas?`, sym: '\\gamma', wert: w, einheit: '°', tol: 0.01, st: 1, fallen: [{ wert: m, hinweis: 'Das ist erst der Winkel im Wasser.' }, { wert: asin(sin(m) / nb), hinweis: 'An der zweiten Grenze ist n₁ = 1,33, nicht 1.' }], weg: [`Luft zu Wasser: $\\sin\\beta = \\frac{${tz(sin(a), 3)}}{1{,}33} = ${tz(sin(a) / na, 3)}$`, `Wasser zu Glas: $\\sin\\gamma = \\frac{1{,}33}{${tz(nb, 2)}} \\cdot ${tz(sin(a) / na, 3)} = ${tz(sin(a) / nb, 3)}$`, `$\\gamma \\approx ${tz(w, 1)}^\\circ$. Die Wasserschicht ändert diesen Winkel nicht.`] }; },
        () => { const a = z.aus([40, 45, 50, 60]), d = z.aus([4, 6, 8, 10]), b = asin(sin(a) / 1.5), x = d * Math.tan(b * RAD); return { art: 'zahl', frage: `Ein Strahl trifft unter ${a}° auf eine ${d} cm dicke Glasplatte ($n = 1{,}50$). Wie weit ist der Austrittspunkt seitlich vom Lot am Eintrittspunkt entfernt?`, sym: 'x', wert: x, einheit: 'cm', tol: 0.015, st: 2, fallen: [{ wert: d * Math.tan(a * RAD), hinweis: 'Im Glas läuft der Strahl unter dem Brechungswinkel.' }, { wert: d * sin(b), hinweis: 'Im rechtwinkligen Dreieck gilt x = d · tan β.' }], weg: [`$\\sin\\beta = \\frac{${tz(sin(a), 3)}}{1{,}50}$, also $\\beta = ${tz(b, 1)}^\\circ$`, `$x = d \\cdot \\tan\\beta = ${d}\\,\\text{cm} \\cdot ${tz(Math.tan(b * RAD), 3)} = ${tz(x, 2)}\\,\\text{cm}$`] }; },
        { art: 'offen', frage: 'Erkläre mit dem fermatschen Prinzip, warum Licht beim Übergang von Luft in Wasser zum Lot hin geknickt wird.', muster: 'Im Wasser ist das Licht langsamer. Der schnellste Weg legt deshalb ein längeres Stück in Luft und ein kürzeres im Wasser zurück, als es auf der Geraden der Fall wäre. Dafür verläuft der Weg im Wasser steiler, also näher am Lot.', punkte: ['Licht ist im Wasser langsamer', 'kürzerer Weg im Wasser, längerer in Luft', 'dadurch Knick zum Lot hin'] },
        { frage: 'Ein Strahl tritt durch eine planparallele Platte hindurch in Luft. Wie verläuft er danach?', richtig: 'parallel zum einfallenden Strahl, aber seitlich versetzt', falsch: ['genau in Verlängerung des einfallenden Strahls', 'näher am Lot als der einfallende Strahl'] },
      ] },
    { id: 'total', titel: 'Totalreflexion und Lichtleiter', text: 'Grenzwinkel berechnen und Anwendungen erklären',
      leicht: [
        () => { const [s, n] = z.aus(STOFFE), g = asin(1 / n); return { art: 'zahl', frage: `Wie groß ist der Grenzwinkel der Totalreflexion beim Übergang von ${s} ($n = ${tz(n, 2)}$) in Luft?`, sym: '\\alpha_G', wert: g, einheit: '°', tol: 0.01, st: 1, fallen: [{ wert: 90 / n, hinweis: 'Zuerst 1 durch n rechnen, dann den Arkussinus nehmen.' }], weg: [`$\\sin\\alpha_G = \\frac{1}{${tz(n, 2)}} = ${tz(1 / n, 3)}$`, `$\\alpha_G \\approx ${tz(g, 1)}^\\circ$`] }; },
        { frage: 'Bei welchen Übergängen kann Totalreflexion auftreten?', richtig: ['Wasser in Luft', 'Glas in Wasser'], falsch: ['Luft in Wasser', 'Wasser in Glas'], erkl: 'Nur vom optisch dichteren in den dünneren Stoff.' },
        { frage: 'Welcher Teil einer Glasfaser hat die größere Brechzahl?', richtig: 'der Kern', falsch: ['der Mantel', 'beide sind gleich'], warum: { 'beide sind gleich': 'Dann gäbe es für das Licht gar keine Grenzfläche.' } },
        { art: 'luecken', frage: 'Setze ein.', text: 'Totalreflexion tritt auf, wenn das Licht aus dem optisch {dichteren} Stoff kommt und der Einfallswinkel {größer} als der Grenzwinkel ist. Dann gibt es keinen {gebrochenen} Strahl.', dazu: ['dünneren', 'kleiner', 'reflektierten'] },
      ],
      mittel: [
        () => { const n1 = z.aus([1.48, 1.5, 1.52, 1.6]), n2 = z.aus([1.4, 1.43, 1.46]), g = asin(n2 / n1); return { art: 'zahl', frage: `Eine Faser hat im Kern $n_1 = ${tz(n1, 2)}$ und im Mantel $n_2 = ${tz(n2, 2)}$. Berechne den Grenzwinkel.`, sym: '\\alpha_G', wert: g, einheit: '°', tol: 0.005, st: 1, fallen: [{ wert: asin(1 / n1), hinweis: 'Außen ist hier nicht Luft, sondern der Mantel.' }], weg: ['$\\sin\\alpha_G = \\frac{n_2}{n_1}$', `$\\sin\\alpha_G = \\frac{${tz(n2, 2)}}{${tz(n1, 2)}} = ${tz(n2 / n1, 3)}$`, `$\\alpha_G \\approx ${tz(g, 1)}^\\circ$`] }; },
        () => { const g = z.aus([38, 40, 45, 50]), n = 1 / sin(g); return { art: 'zahl', frage: `Für einen durchsichtigen Stoff misst du gegen Luft den Grenzwinkel ${g}°. Welche Brechzahl hat er?`, sym: 'n', wert: n, einheit: '', tol: 0.01, st: 2, fallen: [{ wert: sin(g), hinweis: 'sin α_G = 1/n, also n = 1 / sin α_G.' }], weg: [`$n = \\frac{1}{\\sin ${g}^\\circ} = \\frac{1}{${tz(sin(g), 3)}} \\approx ${tz(n, 2)}$`] }; },
        { frage: 'In einem rechtwinkligen Glasprisma ($n = 1{,}5$) trifft Licht innen unter 45° auf die schräge Fläche. Was passiert?', richtig: 'Es wird total reflektiert.', falsch: ['Es tritt fast vollständig aus.', 'Es wird genau an der Fläche entlang gebrochen.'], erkl: 'Der Grenzwinkel ist etwa 42°, und 45° ist größer.' },
        { frage: 'Dasselbe Prisma wird in Wasser getaucht. Was passiert mit dem Strahl an der schrägen Fläche?', richtig: 'Ein großer Teil tritt ins Wasser aus.', falsch: ['Er wird weiterhin total reflektiert.', 'Er läuft ungebrochen zurück.'], erkl: 'Gegen Wasser ist der Grenzwinkel etwa 62°.' },
      ],
      schwer: [
        () => { const n2 = z.aus([1.44, 1.45, 1.46, 1.47]), n1 = z.aus([1.48, 1.5]), w = asin(Math.sqrt(n1 * n1 - n2 * n2)); return { art: 'zahl', frage: `Faser: Kern $n_1 = ${tz(n1, 2)}$, Mantel $n_2 = ${tz(n2, 2)}$. Unter welchem größten Winkel zur Achse darf Licht aus Luft in die Stirnfläche eintreten, damit es im Kern bleibt?`, sym: '\\theta_{max}', wert: w, einheit: '°', tol: 0.015, st: 1, tipp: 'Erst den Grenzwinkel, dann den Winkel zur Achse, dann die Brechung an der Stirnfläche.', fallen: [{ wert: 90 - asin(n2 / n1), hinweis: 'Das ist der Winkel im Kern. An der Stirnfläche wird noch gebrochen.' }, { wert: asin(n2 / n1), hinweis: 'Das ist der Grenzwinkel an der Kernwand.' }], weg: [`$\\sin\\alpha_G = \\frac{${tz(n2, 2)}}{${tz(n1, 2)}}$, $\\alpha_G = ${tz(asin(n2 / n1), 2)}^\\circ$`, `Winkel zur Achse im Kern: $90^\\circ - \\alpha_G = ${tz(90 - asin(n2 / n1), 2)}^\\circ$`, `Stirnfläche: $\\sin\\theta = ${tz(n1, 2)} \\cdot \\sin ${tz(90 - asin(n2 / n1), 2)}^\\circ = ${tz(sin(w), 3)}$`, `$\\theta_{max} \\approx ${tz(w, 1)}^\\circ$`] }; },
        () => { const l = z.aus([3000, 4500, 6000, 7500]), t = (l * 1.48) / 300; return { art: 'zahl', frage: `Ein Seekabel ist ${de(l)} km lang, die Faser hat $n = 1{,}48$. Wie lange braucht ein Lichtsignal mindestens für die Strecke? Rechne mit $c_0 = 300\\,000\\,\\text{km/s}$ und antworte in Millisekunden.`, sym: 't', wert: t, einheit: 'ms', tol: 0.01, st: 1, fallen: [{ wert: l / 300, hinweis: 'Im Glas ist das Licht um den Faktor n langsamer.' }], weg: [`$c = \\frac{300\\,000}{1{,}48}\\,\\text{km/s} = ${tz(300000 / 1.48, 0)}\\,\\text{km/s}$`, `$t = \\frac{s}{c} \\approx ${tz(t / 1000, 4)}\\,\\text{s} = ${tz(t, 1)}\\,\\text{ms}$`] }; },
        { art: 'offen', frage: 'Beurteile die Bedeutung von Glasfasern für die weltweite Kommunikation. Nenne zwei Vorteile und eine Schwäche.', muster: 'Glasfasern übertragen sehr große Datenmengen mit geringer Dämpfung und sind unempfindlich gegen elektrische Störungen, deshalb läuft fast der gesamte Verkehr zwischen Kontinenten über sie. Schwächen sind der hohe Aufwand beim Verlegen und die Verwundbarkeit der Seekabel.', punkte: ['zwei Vorteile', 'eine Schwäche', 'ein abwägendes Urteil'] },
        { frage: 'Warum wird eine sehr scharf geknickte Glasfaser an der Knickstelle undicht?', richtig: 'Dort trifft Licht unter einem Winkel kleiner als der Grenzwinkel auf den Mantel.', falsch: ['Das Licht wird im Knick schneller.', 'Die Brechzahl des Glases wird dort eins.'] },
      ] },
  ],
};

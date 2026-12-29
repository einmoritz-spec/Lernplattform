import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const f = (frage, richtig, falsch, erkl) => ({ frage, richtig, falsch: falsch.map((x) => x[0]), warum: Object.fromEntries(falsch.filter((x) => x[1])), ...(erkl ? { erkl } : {}) });
const GM = 3.986e14; // Erde, m³/s²

export default {
  einstieg: 'Eine Fernsehschüssel zeigt immer auf denselben Punkt am Himmel, obwohl ihr Satellit mit etwa 3 km/s unterwegs ist. Warum bleibt er dort, und warum fällt er nicht herunter?',
  abschnitte: [
    { titel: 'Vom Weltbild zu den Gesetzen', teile: [
      'Lange galt das **geozentrische Weltbild**: Die Erde ruht in der Mitte, alles dreht sich um sie. Kopernikus veröffentlichte 1543 das **heliozentrische Weltbild** mit der Sonne in der Mitte. Galilei sah mit dem Fernrohr Monde, die den Jupiter umkreisen: Nicht alles dreht sich um die Erde. Johannes Kepler fand aus genauen Messungen von Tycho Brahe drei Gesetze.',
      { art: 'merke', titel: 'Keplersche Gesetze', text: '1. Die Planeten laufen auf **Ellipsen**, die Sonne steht in einem der beiden Brennpunkte.<br>2. Die Verbindungslinie Sonne–Planet überstreicht in gleichen Zeiten gleich große Flächen.<br>3. Die Quadrate der Umlaufzeiten verhalten sich wie die Kuben der großen Halbachsen: $\\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3}$.' },
      'Eine **Ellipse** ist ein gestreckter Kreis mit zwei **Brennpunkten**. Die halbe längste Achse heißt **große Halbachse** $a$. Aus dem 2. Gesetz folgt: Nahe der Sonne ist ein Planet schneller als fern von ihr.',
      { art: 'modul', laden: () => import('../module/kepler-ellipse.js'), titel: 'Ellipse und gleiche Flächen', text: 'Starte den Umlauf und verändere die Exzentrizität. Die gefärbten Flächen entstehen in gleichen Zeiten. Wo ist der Planet schnell?' },
      { art: 'irrtum', falsch: 'Im Sommer ist es warm, weil die Erde dann der Sonne am nächsten ist.', richtig: 'Die Erde ist Anfang Januar am sonnennächsten. Ihre Bahn ist fast ein Kreis. Die Jahreszeiten kommen von der Neigung der Erdachse.' },
    ] },
    { titel: 'Warum die Gesetze gelten', teile: [
      'Newton erkannte: Die Gravitation liefert die **Zentripetalkraft**, die einen Körper auf die Kreisbahn zwingt. Für eine Kreisbahn gilt deshalb:',
      { art: 'formel', tex: '\\gamma \\frac{M m}{r^2} = \\frac{m v^2}{r} \\quad \\Rightarrow \\quad v = \\sqrt{\\frac{\\gamma M}{r}}', groessen: [['v', 'Bahngeschwindigkeit', 'm/s'], ['M', 'Masse des Zentralkörpers', 'kg'], ['r', 'Bahnradius ab Mittelpunkt', 'm']] },
      'Die Masse $m$ des Satelliten kürzt sich heraus. Setzt man $v = \\frac{2 \\pi r}{T}$ ein, erhält man das 3. keplersche Gesetz mit dem Wert der Konstanten:',
      { art: 'formel', tex: '\\frac{T^2}{r^3} = \\frac{4 \\pi^2}{\\gamma M}', groessen: [['T', 'Umlaufzeit', 's'], ['r', 'Bahnradius, bei Ellipsen die große Halbachse', 'm']], text: 'Die Konstante hängt nur vom Zentralkörper ab. Es gilt für alle Planeten der Sonne, ebenso für alle Monde eines Planeten.' },
      'So kann man Himmelskörper wiegen: Aus Umlaufzeit und Radius eines Begleiters folgt $M = \\frac{4 \\pi^2 r^3}{\\gamma T^2}$.',
      { art: 'bild', src: 'bilder/kepler.webp', breit: 410, alt: 'Heller Jupiter vor schwarzem Himmel mit vier kleinen Lichtpunkten in einer Linie.',
        unterschrift: 'Jupiter mit seinen vier großen Monden, aufgenommen mit einem Teleobjektiv in Kyjiw (Monde nachträglich aufgehellt). Von Nacht zu Nacht stehen sie woanders.',
        quelle: { titel: 'Galilean Moons 2016-03-05 from Kyiv', urheber: 'Mpyat2', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Galilean_Moons_2016-03-05_from_Kyiv.jpg', aenderung: 'verkleinert' } },
      { art: 'tabelle', titel: 'Vier Monde des Jupiter', kopf: ['Mond', 'r in km', 'T in Tagen'], zeilen: [['Io', '421 800', '1,77'], ['Europa', '671 100', '3,55'], ['Ganymed', '1 070 400', '7,15'], ['Kallisto', '1 882 700', '16,69']] },
      { art: 'beispiel', aufgabe: 'Bestimme aus den Daten von Io die Masse des Jupiter.', schritte: ['$r = 4{,}218 \\cdot 10^8\\,\\text{m}$, $T = 1{,}769 \\cdot 86\\,400\\,\\text{s} = 1{,}528 \\cdot 10^5\\,\\text{s}$', '$M = \\frac{4 \\pi^2 r^3}{\\gamma T^2} \\approx 1{,}90 \\cdot 10^{27}\\,\\text{kg}$'] },
    ] },
    { titel: 'Satelliten und Bahnformen', teile: [
      'Die **1. kosmische Geschwindigkeit** ist die Geschwindigkeit für eine Kreisbahn dicht über der Erde. Dort liefert die Gewichtskraft die Zentripetalkraft:',
      { art: 'formel', tex: 'm g = \\frac{m v^2}{R} \\quad \\Rightarrow \\quad v_1 = \\sqrt{g R} \\approx 7{,}9\\,\\tfrac{\\text{km}}{\\text{s}}', groessen: [['g', 'Fallbeschleunigung, 9,81', 'm/s²'], ['R', 'Erdradius, 6,371 · 10⁶', 'm']] },
      { art: 'modul', laden: () => import('../module/kepler-kanone.js'), titel: 'Newtons Kanone', text: 'Ein Geschoss startet waagerecht in 400 km Höhe. Erhöhe die Startgeschwindigkeit. Ab wann fällt es nicht mehr auf die Erde, und wann kommt es nicht zurück?' },
      { art: 'tabelle', kopf: ['Start waagerecht nahe der Erde, ohne Luftwiderstand', 'Bahnform'], zeilen: [['$v < 7{,}9$ km/s', 'Stück einer Ellipse, Aufprall auf die Erde'], ['$v = 7{,}9$ km/s', 'Kreis'], ['$7{,}9$ km/s $< v < 11{,}2$ km/s', 'Ellipse'], ['$v = 11{,}2$ km/s (2. kosmische Geschwindigkeit)', 'Parabel, keine Rückkehr'], ['$v > 11{,}2$ km/s', 'Hyperbel']] },
      { art: 'tabelle', titel: 'Wichtige Umlaufbahnen', kopf: ['Bahn', 'Höhe', 'Umlaufzeit', 'Nutzung'], zeilen: [['niedriger Orbit (LEO)', 'einige hundert bis 2000 km', 'etwa 1,5 bis 2 h', 'ISS, Erdbeobachtung'], ['mittlerer Orbit (MEO)', 'etwa 20 000 bis 23 000 km', '12 bis 14 h', 'Navigation (GPS, Galileo)'], ['geostationär (GEO)', '35 786 km', '23 h 56 min', 'Fernsehen, Wettersatelliten wie Meteosat']] },
      'Ein **geostationärer Satellit** läuft in derselben Richtung und in derselben Zeit um, in der sich die Erde dreht. Er steht deshalb scheinbar still. Das geht nur über dem Äquator.',
    ] },
    { titel: 'Satelliten für Klima und Alltag', teile: [
      'Geostationäre Wettersatelliten sehen ständig dieselbe Erdhälfte und zeigen, wie Wolken ziehen. Satelliten auf niedrigen Bahnen über die Pole sehen nach und nach die ganze Erde, weil sie sich unter ihnen wegdreht, und das viel schärfer. Sie messen Meeresspiegel, Eisflächen, Waldverlust und Treibhausgase. Die Zwillingssatelliten der GRACE-Missionen bemerken an winzigen Änderungen ihres Abstands, wie viel Masse Grönlands Eis verliert.',
      'Für die Navigation senden Satelliten auf mittleren Bahnen Zeitsignale. Aus den Laufzeiten von mindestens vier Signalen berechnet dein Gerät seinen Ort.',
      { art: 'mehr', titel: 'Zum Recherchieren und Vorstellen', teile: [{ art: 'liste', punkte: ['Voyager 1 und 2: Reise zu den äußeren Planeten', 'Rosetta: Landung auf einem Kometen', 'Artemis: Rückkehr von Menschen zum Mond', 'Sentinel: europäische Erdbeobachtung im Programm Copernicus'] }] },
    ] },
  ],
  versuche: [
    { titel: 'Ellipse mit Faden zeichnen', frage: 'Wie entsteht eine Ellipse, und was ändert der Abstand der Brennpunkte?',
      material: ['Pappe als Unterlage', 'Blatt Papier', 'zwei Reißzwecken', 'etwa 30 cm Faden', 'Bleistift'],
      sicherheit: 'Vorsicht mit den Spitzen der Reißzwecken.',
      schritte: ['Stecke die Reißzwecken im Abstand von 6 cm durch das Papier in die Pappe.', 'Knote den Faden zu einer Schlaufe von etwa 24 cm Umfang und lege sie um beide Zwecken.', 'Spanne die Schlaufe mit dem Bleistift und führe ihn einmal herum.', 'Wiederhole mit 2 cm und mit 9 cm Abstand.'],
      beobachtung: 'Es entsteht jedes Mal eine geschlossene ovale Kurve. Bei 2 cm Abstand sieht sie fast wie ein Kreis aus, bei 9 cm ist sie deutlich gestreckt. Verrutscht der Faden am Stift, wird die Linie etwas unregelmäßig.',
      auswertung: ['Für jeden Punkt der Ellipse ist die Summe der Abstände zu den beiden Brennpunkten gleich, weil der Faden gleich lang bleibt. Die Planetenbahnen sind Ellipsen, die meisten aber fast Kreise.'] },
  ],
  merken: [
    { titel: '1. Gesetz', text: 'Planeten laufen auf Ellipsen mit der Sonne in einem Brennpunkt.' },
    { titel: '2. Gesetz', text: 'In gleichen Zeiten überstreicht die Verbindungslinie gleiche Flächen. Sonnennah ist der Planet schneller.' },
    { titel: '3. Gesetz', text: '$T^2 / a^3$ ist für alle Begleiter desselben Zentralkörpers gleich, nämlich $4\\pi^2/(\\gamma M)$.' },
    { titel: 'Kreisbahn', text: 'Die Gravitation ist die Zentripetalkraft: $v = \\sqrt{\\gamma M / r}$.' },
    { titel: 'Kosmische Geschwindigkeit', text: 'Mit $v_1 = \\sqrt{gR} \\approx 7{,}9$ km/s kreist ein Körper dicht über der Erde, ab 11,2 km/s verlässt er sie.' },
    { titel: 'Geostationär', text: 'In 35 786 km Höhe über dem Äquator steht ein Satellit scheinbar still.' },
  ],
  uebungen: [
    { id: 'bahnen', titel: 'Gesetze und Bahnen', text: 'Kepler, Weltbild, Satelliten',
      leicht: [
        f('Wo steht die Sonne bei einer Planetenbahn?', 'in einem Brennpunkt der Ellipse', [['im Mittelpunkt der Ellipse', 'Die Ellipse hat zwei Brennpunkte, die neben der Mitte liegen.'], ['auf der Ellipse selbst', 'Auf der Ellipse läuft der Planet.']]),
        f('Wo ist ein Planet am schnellsten?', 'am sonnennächsten Punkt', [['am sonnenfernsten Punkt', 'Dort ist die Verbindungslinie lang, der Planet legt pro Zeit weniger Weg zurück.'], ['überall gleich schnell', 'Das gilt nur auf einer Kreisbahn.']]),
        { art: 'zuordnen', frage: 'Welche Aussage gehört zu welchem keplerschen Gesetz?', paare: [['1. Gesetz', 'Form der Bahn'], ['2. Gesetz', 'Geschwindigkeit längs einer Bahn'], ['3. Gesetz', 'Vergleich verschiedener Bahnen']] },
        { art: 'zuordnen', frage: 'Welche Bahn passt zur Aufgabe?', paare: [['Fernsehsatellit', 'geostationär'], ['Raumstation ISS', 'niedriger Orbit'], ['Navigationssatellit', 'mittlerer Orbit']] },
        f('Was steht im heliozentrischen Weltbild in der Mitte?', 'die Sonne', [['die Erde', 'Das ist das geozentrische Weltbild.'], ['der Mond', 'Der Mond umläuft die Erde.']]),
        { art: 'reihenfolge', frage: 'Ordne nach der Umlaufzeit um die Sonne, die kürzeste zuerst.', folge: ['Merkur', 'Venus', 'Erde', 'Mars', 'Jupiter'] },
      ],
      mittel: [
        f('Warum fällt die ISS nicht auf die Erde?', 'Sie fällt ständig, aber an der Erde vorbei', [['In 400 km Höhe wirkt keine Gravitation', 'Die Feldstärke beträgt dort noch fast 9 m/s².'], ['Ihre Triebwerke tragen sie dauernd', 'Sie fliegt meist ohne Antrieb.'], ['Die Fliehkraft der Erde stößt sie ab', 'Es wirkt keine abstoßende Kraft auf die Station.']]),
        f('Zwei Satelliten auf derselben Kreisbahn, einer doppelt so schwer. Was gilt?', 'beide sind gleich schnell', [['der schwerere ist schneller', 'Die Satellitenmasse kürzt sich heraus.'], ['der schwerere ist langsamer', 'Die Satellitenmasse kürzt sich heraus.']]),
        f('Ein Satellit wechselt auf eine höhere Kreisbahn. Dort …', 'ist er langsamer und braucht länger', [['ist er schneller und braucht länger', 'v = √(γM/r) sinkt mit wachsendem r.'], ['ist er langsamer und braucht kürzer', 'Der Weg ist länger und er ist langsamer.'], ['ist er schneller und braucht kürzer', 'Weiter außen ist die Anziehung schwächer.']]),
        f('Warum kann ein geostationärer Satellit nicht ständig über Berlin stehen?', 'Seine Bahnmitte muss die Erdmitte sein', [['Berlin dreht sich zu schnell unter ihm weg', 'Berlin braucht für eine Drehung ebenso lange wie der Äquator.'], ['So weit nördlich wirkt keine Gravitation', 'Gravitation wirkt überall.'], ['Die Bahn müsste dafür viel tiefer liegen', 'Auch tiefer läge die Bahnebene durch die Erdmitte.']]),
        f('Ein Geschoss startet waagerecht mit 9 km/s dicht über der Erde (ohne Luft). Seine Bahn ist …', 'eine Ellipse', [['ein Kreis', 'Ein Kreis entsteht nur bei etwa 7,9 km/s.'], ['eine Parabel', 'Dafür sind etwa 11,2 km/s nötig.'], ['eine Hyperbel', 'Dafür sind mehr als 11,2 km/s nötig.']]),
        f('Für welche Körper hat T²/a³ denselben Wert?', 'für alle Monde desselben Planeten', [['für alle Monde aller Planeten', 'Der Wert hängt von der Masse des Zentralkörpers ab.'], ['für den Erdmond und die Erde', 'Sie haben verschiedene Zentralkörper.']]),
      ],
      schwer: [
        { art: 'offen', frage: 'Leite die 1. kosmische Geschwindigkeit her und erkläre jeden Schritt.', muster: 'Auf einer Kreisbahn dicht über der Erde ist der Radius etwa der Erdradius R. Die Gewichtskraft m·g ist die Zentripetalkraft m·v²/R. Die Masse kürzt sich: v = √(g·R) = √(9,81 m/s² · 6,371·10⁶ m) ≈ 7,9 km/s.', punkte: ['Gewichtskraft als Zentripetalkraft', 'Masse kürzt sich', 'v = √(gR)', 'etwa 7,9 km/s'] },
        { art: 'offen', frage: 'Vergleiche für die Klimaforschung einen geostationären Satelliten mit einem Satelliten auf niedriger Bahn über die Pole. Nenne je einen Vorteil und einen Nachteil.', muster: 'Geostationär: ständiger Blick auf dieselbe Region, gut für Wetterverläufe, aber große Entfernung und die Polgebiete sind kaum zu sehen. Niedrige Polbahn: scharfe Bilder und ganze Erde einschließlich Pole, aber jeder Ort wird nur ab und zu überflogen.', punkte: ['geostationär: dauernde Beobachtung', 'geostationär: Pole schlecht, weit weg', 'Polbahn: ganze Erde, hohe Auflösung', 'Polbahn: Ort nur zeitweise im Blick'] },
        f('Ein Komet läuft auf sehr lang gestreckter Ellipse. Wo verbringt er die meiste Zeit?', 'weit weg von der Sonne', [['nahe bei der Sonne', 'Dort ist er sehr schnell und rasch vorbei.'], ['überall gleich lange', 'Nach dem 2. Gesetz ändert sich seine Geschwindigkeit stark.']]),
        { art: 'offen', frage: 'Ein neuer Stern hat einen Planeten. Welche Messwerte brauchst du, um die Masse des Sterns zu bestimmen, und wie rechnest du?', muster: 'Man braucht die Umlaufzeit T und die große Halbachse r der Planetenbahn. Dann ist M = 4π²r³/(γT²), solange der Planet viel leichter als der Stern ist.', punkte: ['Umlaufzeit', 'Bahnradius', 'M = 4π²r³/(γT²)'] },
        f('Ein Raumschiff bremst auf einer Kreisbahn kurz ab. Was passiert?', 'Es kommt auf eine Ellipse, die nach innen führt', [['Es bleibt auf dem Kreis, nur langsamer', 'Zu jedem Radius passt nur eine Geschwindigkeit.'], ['Es steigt auf einen größeren Kreis', 'Ihm fehlt Geschwindigkeit, die Gravitation zieht es nach innen.'], ['Es fliegt geradlinig davon', 'Die Gravitation wirkt weiter.']]),
        { art: 'offen', frage: 'Stelle dar, was Galileis Beobachtung der Jupitermonde für den Streit um die Weltbilder bedeutete.', muster: 'Die Monde kreisen sichtbar um den Jupiter. Damit war widerlegt, dass alle Himmelskörper um die Erde kreisen. Es zeigte auch, dass ein bewegter Körper seine Monde mitnehmen kann. Allein bewiesen war das heliozentrische Weltbild damit noch nicht.', punkte: ['nicht alles kreist um die Erde', 'Argument gegen das geozentrische Weltbild', 'noch kein vollständiger Beweis'] },
      ] },
    { id: 'rechnen', titel: 'Bahnen berechnen', text: 'Geschwindigkeit, Umlaufzeit, Massen',
      leicht: [
        () => { const a = z.aus([4, 9, 16, 25]); const T = a * Math.sqrt(a); return { art: 'zahl', frage: `Ein Kleinplanet umläuft die Sonne auf einer Bahn mit großer Halbachse ${a} AE (Erde: 1 AE, 1 Jahr). Wie lange dauert ein Umlauf?`, sym: 'T', wert: T, einheit: 'Jahre', fallen: [{ wert: a, hinweis: 'Umlaufzeit und Halbachse sind nicht proportional.' }, { wert: a ** 3, hinweis: 'Zum Schluss noch die Wurzel ziehen.' }], weg: [`$\\left(\\frac{T}{1\\,\\text{a}}\\right)^2 = \\left(\\frac{a}{1\\,\\text{AE}}\\right)^3 = ${a}^3 = ${a ** 3}$`, `$T = \\sqrt{${a ** 3}}\\,\\text{a} = ${T}\\,\\text{a}$`] }; },
        () => { const h = z.aus([300, 500, 800, 1500, 20200]); const r = 6371 + h, v = Math.sqrt(GM / (r * 1000)) / 1000; return { art: 'zahl', frage: `Ein Satellit kreist in ${de(h, 0)} km Höhe um die Erde. Wie groß ist seine Bahngeschwindigkeit? (γ·M = 3,986·10¹⁴ m³/s², Erdradius 6371 km)`, sym: 'v', wert: v, einheit: 'km/s', st: 2, fallen: [{ wert: Math.sqrt(GM / (h * 1000)) / 1000, hinweis: 'Der Bahnradius zählt ab dem Erdmittelpunkt.' }], weg: [`$r = 6371\\,\\text{km} + ${h}\\,\\text{km} = ${tz(r / 1000)} \\cdot 10^6\\,\\text{m}$`, `$v = \\sqrt{\\frac{\\gamma M}{r}} = \\sqrt{\\frac{3{,}986 \\cdot 10^{14}}{${tz(r / 1000)} \\cdot 10^6}}\\,\\tfrac{\\text{m}}{\\text{s}} \\approx ${tz(v, 2)}\\,\\tfrac{\\text{km}}{\\text{s}}$`] }; },
      ],
      mittel: [
        () => { const h = z.aus([400, 800, 1400, 2000]); const r = (6371 + h) * 1000, T = 2 * Math.PI * Math.sqrt(r ** 3 / GM) / 60; return { art: 'zahl', frage: `Wie lange braucht ein Satellit in ${h} km Höhe für einen Erdumlauf, in Minuten? (γ·M = 3,986·10¹⁴ m³/s², Erdradius 6371 km)`, sym: 'T', wert: T, einheit: 'min', st: 1, fallen: [{ wert: T * 60, hinweis: 'Das sind Sekunden. Gefragt sind Minuten.' }], weg: [`$r = ${tz(r / 1e6)} \\cdot 10^6\\,\\text{m}$`, `$T = 2\\pi \\sqrt{\\frac{r^3}{\\gamma M}} \\approx ${tz(T * 60, 0)}\\,\\text{s} \\approx ${tz(T, 1)}\\,\\text{min}$`] }; },
        { art: 'zahl', frage: 'Der Mond umläuft die Erde in 27,32 Tagen im mittleren Abstand 384 400 km. Bestimme daraus die Erdmasse in 10²⁴ kg. (γ = 6,6743·10⁻¹¹ N·m²/kg², Mondmasse vernachlässigt)', sym: 'M', wert: 6.03, einheit: '·10²⁴ kg', st: 2, tol: 0.02, weg: ['$T = 27{,}32 \\cdot 86\\,400\\,\\text{s} = 2{,}360 \\cdot 10^6\\,\\text{s}$', '$M = \\frac{4\\pi^2 r^3}{\\gamma T^2} = \\frac{4\\pi^2 \\cdot (3{,}844 \\cdot 10^8)^3}{6{,}6743 \\cdot 10^{-11} \\cdot (2{,}360 \\cdot 10^6)^2}\\,\\text{kg} \\approx 6{,}03 \\cdot 10^{24}\\,\\text{kg}$', 'Der Wert liegt etwa 1 % über dem Tabellenwert, weil auch der Mond die Erde bewegt.'] },
      ],
      schwer: [
        () => { const [n, k] = z.aus([['Ein Satellit', 4], ['Eine Sonde', 9]]); const T1 = z.aus([2, 3, 5]); const T = T1 * k ** 1.5; return { art: 'zahl', frage: `${n} A kreist mit Radius r und Umlaufzeit ${T1} h um einen Planeten. Ein zweiter Körper B kreist mit dem Radius ${k}r um denselben Planeten. Wie lange braucht B?`, sym: 'T_B', wert: T, einheit: 'h', fallen: [{ wert: T1 * k, hinweis: 'Nach dem 3. keplerschen Gesetz gilt T² ~ r³.' }], weg: [`$T_B = T_A \\cdot \\sqrt{\\left(\\frac{r_B}{r_A}\\right)^3} = ${T1}\\,\\text{h} \\cdot \\sqrt{${k}^3} = ${T}\\,\\text{h}$`] }; },
        { art: 'zahl', frage: 'Berechne den Bahnradius eines geostationären Satelliten in km. Die Erde dreht sich in 86 164 s einmal, γ·M = 3,986·10¹⁴ m³/s².', sym: 'r', wert: 42164, einheit: 'km', st: 0, tol: 0.005, fallen: [{ wert: 35786, hinweis: 'Das ist die Höhe über der Oberfläche, gefragt ist der Radius ab Mittelpunkt.' }], weg: ['$r^3 = \\frac{\\gamma M \\cdot T^2}{4\\pi^2} = \\frac{3{,}986 \\cdot 10^{14} \\cdot 86\\,164^2}{4\\pi^2}\\,\\text{m}^3 \\approx 7{,}50 \\cdot 10^{22}\\,\\text{m}^3$', '$r \\approx 4{,}216 \\cdot 10^7\\,\\text{m} = 42\\,160\\,\\text{km}$'] },
        { art: 'zahl', frage: 'Europa umläuft den Jupiter in 3,551 Tagen mit dem Radius 671 100 km. Bestimme die Jupitermasse in 10²⁷ kg. (γ = 6,6743·10⁻¹¹ N·m²/kg²)', sym: 'M', wert: 1.90, einheit: '·10²⁷ kg', st: 2, weg: ['$T = 3{,}551 \\cdot 86\\,400\\,\\text{s} = 3{,}068 \\cdot 10^5\\,\\text{s}$', '$M = \\frac{4\\pi^2 r^3}{\\gamma T^2} = \\frac{4\\pi^2 \\cdot (6{,}711 \\cdot 10^8)^3}{6{,}6743 \\cdot 10^{-11} \\cdot (3{,}068 \\cdot 10^5)^2}\\,\\text{kg} \\approx 1{,}90 \\cdot 10^{27}\\,\\text{kg}$'] },
      ] },
  ],
};

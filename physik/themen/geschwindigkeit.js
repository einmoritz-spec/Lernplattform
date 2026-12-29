import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

export default {
  einstieg: 'Auf dem Schulweg überholt dich ein Fahrrad, und ein Bus zieht an beiden vorbei. Wer schneller ist, sieht man sofort, aber wie schnell, erfährt man erst aus Weg und Zeit.',
  abschnitte: [
    { titel: 'Was Bewegung ist', teile: [
      'Ein Körper **bewegt sich**, wenn er seinen Ort ändert. Ob das so ist, hängt davon ab, womit du vergleichst: dem **Bezugspunkt**. Sitzt du im fahrenden Zug, ruhst du gegenüber deinem Sitz und bewegst dich gegenüber dem Bahnsteig.',
      'Bewegungen haben verschiedene **Formen**. Sie richten sich nach der Bahn:',
      { art: 'tabelle', kopf: ['Bewegungsform', 'Bahn', 'Beispiel'], zeilen: [['geradlinig', 'gerade Linie', 'ein fallender Apfel'], ['krummlinig', 'Kurve', 'ein geworfener Ball'], ['Kreisbewegung', 'Kreis', 'die Spitze eines Uhrzeigers'], ['Schwingung', 'hin und her', 'eine Schaukel']] },
      'Außerdem unterscheidet man die **Bewegungsart**. Bei der **gleichförmigen** Bewegung bleibt das Tempo gleich, wie bei einer Rolltreppe. Bei der **ungleichförmigen** Bewegung wird der Körper schneller oder langsamer, wie ein Bus im Stadtverkehr.',
    ] },
    { titel: 'Weg, Zeit, Geschwindigkeit', teile: [
      'Die **Geschwindigkeit** $v$ gibt an, welchen **Weg** $s$ ein Körper in einer bestimmten **Zeit** $t$ zurücklegt.',
      { art: 'formel', tex: 'v = \\dfrac{s}{t}', groessen: [['v', 'Geschwindigkeit', 'm/s oder km/h'], ['s', 'Weg', 'm oder km'], ['t', 'Zeit', 's oder h']], text: '$5\\,\\frac{\\text{m}}{\\text{s}}$ heißt: in jeder Sekunde 5 Meter.' },
      { art: 'modul', laden: () => import('../module/geschwindigkeit-rennen.js'), titel: 'Wettrennen', text: 'Stelle zwei Geschwindigkeiten ein und drücke Start. Vergleiche die Abstände der Marken und die Wege nach gleicher Zeit.' },
      { art: 'beispiel', aufgabe: 'Eine Läuferin legt 100 m in 20 s zurück. Wie schnell ist sie?', schritte: ['$v = \\dfrac{s}{t}$', '$v = \\dfrac{100\\,\\text{m}}{20\\,\\text{s}} = 5\\,\\frac{\\text{m}}{\\text{s}}$'] },
      { art: 'mehr', titel: 'Weg oder Zeit berechnen', teile: ['Bei 5 m/s schafft die Läuferin in jeder Sekunde 5 m. In 30 s sind das $30 \\cdot 5\\,\\text{m} = 150\\,\\text{m}$. Für 400 m braucht sie so viele Sekunden, wie 5 m in 400 m passen: $400 : 5 = 80$, also 80 s.'] },
    ] },
    { titel: 'm/s und km/h', teile: [
      'Ein Meter pro Sekunde sind in einer Stunde 3600 m, also 3,6 km. Darum gilt:',
      { art: 'merke', text: '$1\\,\\frac{\\text{m}}{\\text{s}} = 3{,}6\\,\\frac{\\text{km}}{\\text{h}}$. Von m/s nach km/h malnehmen mit 3,6, von km/h nach m/s teilen durch 3,6.' },
      { art: 'tabelle', titel: 'Ungefähre Geschwindigkeiten', kopf: ['Wer oder was', 'km/h', 'm/s'], zeilen: [['Fußgänger', '5', '1,4'], ['Radfahrerin', '18', '5'], ['Auto in der Stadt', '50', '14'], ['ICE auf Schnellstrecke', '300', '83'], ['Schall in Luft', '1235', '343']] },
    ] },
    { titel: 'Momentan und im Durchschnitt', teile: [
      'Der Tacho zeigt, wie schnell du **in diesem Augenblick** bist. Das ist die **Momentangeschwindigkeit**. Die **Durchschnittsgeschwindigkeit** bekommst du, wenn du den ganzen Weg durch die ganze Zeit teilst, Pausen eingeschlossen.',
      { art: 'modul', laden: () => import('../module/geschwindigkeit-tacho.js'), titel: 'Fahrt mit Ampel', text: 'Starte die Fahrt und beobachte Tacho und Durchschnitt. Verlängere dann die Wartezeit, ohne das Fahrtempo zu ändern.' },
      { art: 'irrtum', falsch: 'Wer 2 km mit 10 km/h und 2 km mit 30 km/h fährt, hat im Durchschnitt 20 km/h.', richtig: 'Für die erste Hälfte braucht man 12 min, für die zweite 4 min. 4 km in 16 min sind 15 km/h. Die langsame Strecke dauert länger und zählt deshalb mehr.' },
    ] },
    { titel: 'Sicher im Straßenverkehr', teile: [
      'Bevor man bremst, vergeht etwa 1 s **Reaktionszeit**. In dieser Sekunde rollt ein Auto bei 50 km/h noch 14 m weiter, bei 30 km/h nur gut 8 m. Danach kommt erst der Bremsweg dazu. Deshalb gilt vor Schulen oft Tempo 30, und du schaust vor dem Überqueren auf beide Seiten, auch wenn ein Auto noch weit weg scheint.',
    ] },
  ],
  versuche: [
    { titel: 'Dein eigenes Tempo', frage: 'Wie schnell gehst und läufst du?',
      material: ['Maßband', 'Stoppuhr', 'Kreide oder zwei Gegenstände als Markierungen', 'eine zweite Person'],
      sicherheit: 'Nur auf einem Hof, Sportplatz oder Weg ohne Verkehr.',
      schritte: ['Markiert eine gerade Strecke von 20 m.', 'Gehe sie normal, die andere Person stoppt. Nimm ein paar Schritte Anlauf vor der Startlinie.', 'Wiederhole das im Laufschritt.', 'Messt jedes Tempo dreimal, bildet den Mittelwert und berechnet die Geschwindigkeit in m/s und km/h.'],
      beobachtung: 'Die drei Zeiten eines Durchgangs sind ähnlich, aber nicht gleich. Gehen dauert deutlich länger als Laufen.',
      auswertung: ['Normales Gehen liegt meist zwischen 1 und 1,5 m/s, das sind etwa 4 bis 5 km/h.'] },
    { titel: 'Gleichförmig oder nicht?', frage: 'Bleibt eine rollende Kugel gleich schnell?',
      material: ['Murmel oder kleiner Ball', 'glatter, ebener Boden', 'Maßband', 'Klebezettel', 'Handy mit Videoaufnahme'],
      schritte: ['Klebe alle 50 cm eine Marke auf den Boden.', 'Lass die Kugel mit leichtem Schubs rollen und filme von der Seite.', 'Spiele das Video langsam ab und notiere, wann die Kugel jede Marke erreicht.'],
      beobachtung: 'Die Zeiten zwischen den Marken werden nach und nach etwas länger, auf rauem Boden oder Teppich deutlich.',
      auswertung: ['Die Kugel wird durch die Reibung langsamer. Ihre Bewegung ist ungleichförmig, auf kurzen glatten Strecken aber fast gleichförmig.'] },
  ],
  merken: [
    { titel: 'Bewegung', text: 'Ortsveränderung gegenüber einem Bezugspunkt.' },
    { titel: 'Formen und Arten', text: 'Formen: geradlinig, krummlinig, Kreis, Schwingung. Arten: gleichförmig und ungleichförmig.' },
    { titel: 'Geschwindigkeit', text: '$v = \\dfrac{s}{t}$, Weg durch Zeit.' },
    { titel: 'Umrechnen', text: '$1\\,\\frac{\\text{m}}{\\text{s}} = 3{,}6\\,\\frac{\\text{km}}{\\text{h}}$' },
    { titel: 'Momentan und Durchschnitt', text: 'Momentangeschwindigkeit: jetzt (Tacho). Durchschnitt: ganzer Weg durch ganze Zeit.' },
    { titel: 'Verkehr', text: 'Während der Reaktionszeit rollt das Fahrzeug ungebremst weiter.' },
  ],
  uebungen: [
    { id: 'berechnen', titel: 'Geschwindigkeit berechnen', text: 'Weg, Zeit und Einheiten',
      leicht: [
        () => { const v = z.ganz(2, 12), t = z.aus([5, 10, 20, 30]), s = v * t; return { art: 'zahl', frage: `${z.aus(['Ein Hund läuft', 'Ein Roller fährt', 'Ein Boot fährt', 'Eine Radfahrerin fährt'])} ${s} m in ${t} s. Wie groß ist die Geschwindigkeit?`, gegeben: [['s', `${s} m`], ['t', `${t} s`]], sym: 'v', wert: v, einheit: 'm/s', tol: 0.005, fallen: [{ wert: t / s, hinweis: 'Weg durch Zeit, nicht Zeit durch Weg.' }, { wert: s * t, hinweis: 'Hier wird geteilt.' }], weg: ['$v = \\dfrac{s}{t}$', `$v = \\dfrac{${s}\\,\\text{m}}{${t}\\,\\text{s}} = ${v}\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
      ],
      mittel: [
        () => { const v = z.ganz(3, 15), t = z.aus([10, 20, 30, 60]); return { art: 'zahl', frage: `Ein Fahrzeug fährt gleichförmig mit ${v} m/s. Welchen Weg schafft es in ${t} s?`, sym: 's', wert: v * t, einheit: 'm', tol: 0.005, fallen: [{ wert: t / v, hinweis: 'In jeder Sekunde kommen dieselben Meter dazu, also malnehmen.' }], weg: [`In 1 s sind es ${v} m.`, `$${t} \\cdot ${v}\\,\\text{m} = ${v * t}\\,\\text{m}$`] }; },
        () => { const v = z.aus([5, 10, 15, 20, 25, 30]), k = +(v * 3.6).toFixed(1), um = z.aus([true, false]); return { art: 'zahl', frage: um ? `Rechne um: ${v} m/s in km/h.` : `Rechne um: ${de(k)} km/h in m/s.`, wert: um ? k : v, einheit: um ? 'km/h' : 'm/s', tol: 0.005, fallen: [{ wert: um ? v / 3.6 : k * 3.6, hinweis: 'Die Zahl in km/h ist immer größer als die in m/s.' }], weg: [um ? `$${v} \\cdot 3{,}6 = ${tz(k)}$, also ${de(k)} km/h` : `$${tz(k)} : 3{,}6 = ${v}$, also ${v} m/s`] }; },
        () => { const v = z.ganz(3, 9), s = v * z.aus([20, 30, 50, 100]); return { art: 'zahl', frage: `Wie lange braucht man für ${s} m bei ${v} m/s?`, sym: 't', wert: s / v, einheit: 's', tol: 0.005, tipp: `Wie oft passen ${v} m in ${s} m?`, fallen: [{ wert: s * v, hinweis: 'Teile den Weg durch den Weg pro Sekunde.' }], weg: [`In jeder Sekunde ${v} m.`, `$${s} : ${v} = ${s / v}$, also ${s / v} s`] }; },
      ],
      schwer: [
        () => { const v = z.aus([4, 5, 8]), km = z.aus([1.2, 2.4, 3.6, 4.8]), s = km * 1000, t = s / v; return { art: 'zahl', frage: `Der Schulweg ist ${de(km)} km lang. Wie viele Minuten brauchst du mit dem Rad bei ${v} m/s?`, sym: 't', wert: t / 60, einheit: 'min', tol: 0.01, fallen: [{ wert: t, hinweis: 'Das sind Sekunden. Gefragt sind Minuten.' }, { wert: km / v, hinweis: 'Rechne zuerst die Kilometer in Meter um.' }], weg: [`$${tz(km)}\\,\\text{km} = ${tz(s)}\\,\\text{m}$`, `$${tz(s)} : ${v} = ${tz(t)}$, also ${de(t)} s`, `$${tz(t)} : 60 = ${tz(t / 60)}$, also ${de(t / 60)} min`] }; },
        () => { const v1 = z.ganz(4, 7), t1 = z.aus([100, 200]), p = z.aus([50, 100]), s = v1 * t1 * 2, t = 2 * t1 + p; return { art: 'zahl', frage: `Mia fährt ${v1 * t1} m in ${t1} s, wartet ${p} s an einer Schranke und fährt noch einmal ${v1 * t1} m in ${t1} s. Wie groß ist ihre Durchschnittsgeschwindigkeit?`, sym: 'v', wert: s / t, einheit: 'm/s', tol: 0.02, fallen: [{ wert: v1, hinweis: 'Die Wartezeit gehört zur Gesamtzeit.' }], weg: [`Ganzer Weg: $${v1 * t1}\\,\\text{m} + ${v1 * t1}\\,\\text{m} = ${s}\\,\\text{m}$`, `Ganze Zeit: $${t1}\\,\\text{s} + ${p}\\,\\text{s} + ${t1}\\,\\text{s} = ${t}\\,\\text{s}$`, `$v = \\dfrac{${s}\\,\\text{m}}{${t}\\,\\text{s}} \\approx ${tz(s / t, 2)}\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
        () => { const km = z.aus([30, 45, 60, 90]), min = z.aus([20, 30]), v = (km / min) * 60; return { art: 'zahl', frage: `Ein Zug fährt ${km} km in ${min} Minuten. Wie groß ist seine Durchschnittsgeschwindigkeit in km/h?`, sym: 'v', wert: v, einheit: 'km/h', tol: 0.005, fallen: [{ wert: km / min, hinweis: 'Das sind Kilometer pro Minute. Eine Stunde hat 60 Minuten.' }], weg: [`${min} min sind $\\frac{1}{${60 / min}}$ Stunde.`, `In einer ganzen Stunde schafft er ${60 / min}-mal so viel: $${60 / min} \\cdot ${km}\\,\\text{km} = ${v}\\,\\text{km}$, also ${v} km/h.`] }; },
      ] },
    { id: 'verstehen', titel: 'Bewegungen beschreiben', text: 'Bezugspunkt, Formen, Verkehr',
      leicht: [
        { art: 'sortieren', frage: 'Welche Bewegungsform ist das?', gruppen: { geradlinig: ['ein Fahrstuhl', 'ein fallender Stein'], Kreisbewegung: ['eine Gondel am Riesenrad', 'die Flügelspitze eines Windrads'], Schwingung: ['ein Uhrpendel', 'eine gezupfte Saite'] }, erkl: 'Entscheidend ist die Bahn: gerade, im Kreis oder immer hin und her.' },
        { art: 'sortieren', frage: 'Gleichförmig oder ungleichförmig?', gruppen: { gleichförmig: ['eine Rolltreppe', 'der Sekundenzeiger einer gleitend laufenden Uhr'], ungleichförmig: ['ein anfahrender Zug', 'ein Ball, der senkrecht hochfliegt'] }, erkl: 'Gleichförmig heißt, dass sich das Tempo nicht ändert. Beim Anfahren und beim Hochfliegen ändert es sich.' },
        { art: 'zuordnen', frage: 'Ordne die Zeichen zu.', paare: [['$s$', 'Weg'], ['$t$', 'Zeit'], ['$v$', 'Geschwindigkeit']], erkl: 'Die Zeichen stammen von den lateinischen oder englischen Wörtern, etwa $v$ von velocitas.' },
        { frage: 'Was zeigt der Tacho am Fahrrad beim Fahren an?', richtig: 'die Momentangeschwindigkeit', falsch: ['die Durchschnittsgeschwindigkeit', 'die Zeit'], warum: { 'die Durchschnittsgeschwindigkeit': 'Die Durchschnittsgeschwindigkeit rechnet man über die ganze Fahrt, manche Fahrradcomputer zeigen sie zusätzlich.', 'die Zeit': 'Die Zeit zeigt die Uhr, nicht der Tacho.' }, erkl: 'Er bestimmt das Tempo immer aus einem sehr kurzen Stück, also für diesen Augenblick.' },
        { frage: 'Welche Angabe ist eine Geschwindigkeit?', richtig: '12 m/s', falsch: ['12 m', '12 s'], warum: { '12 m': 'Meter ist die Einheit eines Weges.', '12 s': 'Sekunde ist die Einheit einer Zeit.' }, erkl: 'Eine Geschwindigkeit sagt, welcher Weg in welcher Zeit geschafft wird, deshalb steht Meter durch Sekunde.' },
        { frage: 'Du sitzt im fahrenden Bus. Gegenüber wem ruhst du?', richtig: 'gegenüber der Person auf dem Nachbarsitz', falsch: ['gegenüber der Haltestelle', 'gegenüber einem Baum am Rand'], warum: { 'gegenüber der Haltestelle': 'Von der Haltestelle entfernst du dich, gegenüber ihr bewegst du dich.', 'gegenüber einem Baum am Rand': 'Der Abstand zum Baum ändert sich ständig.' }, erkl: 'Ruhe heißt, dass sich der Abstand und die Lage zum Bezugspunkt nicht ändern.' },
      ],
      mittel: [
        { frage: 'Wer ist schneller: A mit 10 m/s oder B mit 30 km/h?', richtig: 'A', falsch: ['B', 'beide gleich'], warum: { B: 'Vergleiche in derselben Einheit: 10 m/s sind 36 km/h.' }, erkl: 'Zum Vergleichen brauchst du dieselbe Einheit: 10 m/s sind 36 km/h.' },
        { frage: 'Zwei Kinder laufen 50 m. Ali braucht 9 s, Ben 10 s. Wer ist schneller?', richtig: 'Ali, weil er für denselben Weg weniger Zeit braucht', falsch: ['Ben, weil seine Zahl größer ist und eine größere Zahl mehr Tempo bedeutet', 'beide, weil der Weg gleich ist'], warum: { 'Ben, weil seine Zahl größer ist und eine größere Zahl mehr Tempo bedeutet': 'Die größere Zahl ist hier eine Zeit, und mehr Zeit bedeutet weniger Tempo.', 'beide, weil der Weg gleich ist': 'Gleicher Weg reicht nicht, entscheidend ist, wie lange man dafür braucht.' }, erkl: 'Bei gleichem Weg gilt: Wer weniger Zeit braucht, ist schneller.' },
        { frage: 'Ein Auto und ein Rad fahren 10 Minuten lang. Wer war schneller?', richtig: 'wer in dieser Zeit den längeren Weg schafft', falsch: ['wer die kürzere Zeit hat', 'das lässt sich nur sagen, wenn beide denselben Weg fahren'], warum: { 'wer die kürzere Zeit hat': 'Die Zeit ist bei beiden gleich, 10 Minuten.', 'das lässt sich nur sagen, wenn beide denselben Weg fahren': 'Gleiche Zeit ist genauso gut zum Vergleichen wie gleicher Weg.' }, erkl: 'Bei gleicher Zeit entscheidet allein der Weg.' },
        { art: 'reihenfolge', frage: 'Ordne von langsam nach schnell.', folge: ['Fußgänger', 'Radfahrerin', 'Auto in der Stadt', 'ICE auf Schnellstrecke', 'Schall in Luft'], erkl: 'Zum Vergleich: zu Fuß etwa 5 km/h, mit dem Rad 15 bis 20, in der Stadt 50, im ICE bis 300, Schall etwa 1200 km/h.' },
        { art: 'luecken', frage: 'Setze ein.', text: 'Bei einer {gleichförmigen} Bewegung legt ein Körper in gleichen Zeiten {gleiche} Wege zurück.', dazu: ['ungleichförmigen', 'verschiedene'], erkl: 'Daran erkennst du Gleichförmigkeit: Das Verhältnis von Weg zu Zeit bleibt immer gleich.' },
        { frage: 'Welche Bahn beschreibt ein schräg geworfener Ball?', richtig: 'eine gekrümmte Linie', falsch: ['eine gerade Linie', 'einen vollen Kreis'], warum: { 'eine gerade Linie': 'Dann dürfte der Ball nicht nach unten fallen.', 'einen vollen Kreis': 'Der Ball kommt nicht zum Abwurfort zurück.' }, erkl: 'Die Gewichtskraft zieht den Ball nach unten, während er gleichzeitig nach vorn fliegt. Deshalb biegt sich die Bahn.' },
      ],
      schwer: [
        { art: 'offen', frage: 'Tina sagt: „Die Fahrerin im Auto bewegt sich.“ Max sagt: „Sie bewegt sich nicht.“ Wie können beide recht haben?', muster: 'Gegenüber der Straße bewegt sie sich, weil sich ihr Ort dort ändert. Gegenüber dem Auto ruht sie. Man muss den Bezugspunkt nennen.', punkte: ['gegenüber der Straße bewegt', 'gegenüber dem Auto in Ruhe', 'Bezugspunkt nennen'], erkl: 'Ob etwas ruht oder sich bewegt, hängt vom Bezugspunkt ab.' },
        { art: 'zahl', frage: 'Ein Auto fährt mit 50 km/h. Die Reaktionszeit ist 1 s. Wie weit fährt es, bevor die Bremse wirkt? Runde auf ganze Meter.', wert: 14, einheit: 'm', tol: 0.03, fallen: [{ wert: 50, hinweis: 'Rechne erst km/h in m/s um.' }], weg: ['$50 : 3{,}6 \\approx 13{,}9$, also rund 14 m/s', 'In 1 s sind das rund 14 m.'] },
        { frage: 'Ein Kind rennt zwischen parkenden Autos auf die Straße, das Auto ist noch 10 m entfernt und fährt 50 km/h, Reaktionszeit 1 s. Was ist richtig?', richtig: 'Das Auto erreicht die Stelle, bevor die Bremse überhaupt wirkt.', falsch: ['Das Auto steht noch rechtzeitig, weil in der Reaktionszeit schon gebremst wird.', 'Die Reaktionszeit verkürzt den Weg.'], warum: { 'Das Auto steht noch rechtzeitig, weil in der Reaktionszeit schon gebremst wird.': 'In der Reaktionszeit ist der Fuß noch gar nicht auf der Bremse.', 'Die Reaktionszeit verkürzt den Weg.': 'Während der Reaktionszeit rollt das Auto weiter, der Anhalteweg wird also länger.' }, erkl: 'In 1 s Reaktionszeit fährt das Auto rund 14 m, ohne langsamer zu werden. Das ist mehr als der Abstand.' },
        { frage: 'Du fährst den Hinweg mit 20 km/h und denselben Weg zurück mit 10 km/h. Die Durchschnittsgeschwindigkeit ist …', richtig: 'kleiner als 15 km/h', falsch: ['genau 15 km/h', 'größer als 15 km/h'], erkl: 'Die langsame Rückfahrt dauert doppelt so lange und zählt deshalb mehr.', warum: { 'genau 15 km/h': 'Der Mittelwert der beiden Zahlen gilt nur, wenn du gleich lange in jedem Tempo fährst, nicht gleich weit.', 'größer als 15 km/h': 'Du bist länger langsam als schnell unterwegs, das zieht den Durchschnitt nach unten.' } },
        { art: 'offen', frage: 'Begründe eine Verhaltensregel für Radfahrende mit dem Weg während der Reaktionszeit.', muster: 'Zum Beispiel Abstand halten: Bremst vorn jemand, fahre ich während der Reaktionszeit ungebremst weiter, bei 5 m/s etwa 5 m. Diesen Abstand brauche ich mindestens.', punkte: ['eine Regel', 'Weg in der Reaktionszeit', 'Zahlenbeispiel oder Folge'], erkl: 'Die Regel folgt daraus, dass du in der Zeit bis zum Bremsen weiterrollst.' },
        { frage: 'Ein Sprinter läuft 100 m in 10 s. War er die ganze Zeit 10 m/s schnell?', richtig: 'Nein, am Start war er langsamer und später schneller als 10 m/s.', falsch: ['Ja, denn 100 m : 10 s sind 10 m/s, also zeigt das sein Tempo in jedem Augenblick.', 'Nein, er war immer schneller als 10 m/s.'], warum: { 'Ja, denn 100 m : 10 s sind 10 m/s, also zeigt das sein Tempo in jedem Augenblick.': 'Weg durch Zeit über den ganzen Lauf sagt nichts darüber, wie schnell er in einem einzelnen Moment war.', 'Nein, er war immer schneller als 10 m/s.': 'Am Start ist die Geschwindigkeit null, also sicher kleiner als 10 m/s.' }, erkl: '10 m/s ist nur der Durchschnitt über die ganze Strecke.' },
      ] },
  ],
};

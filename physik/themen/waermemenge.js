import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const kollektor = `<svg viewBox="0 0 360 230" role="img" aria-label="Sonnenkollektor mit Glasscheibe, dunkler Platte und Rohr. Eine Pumpe treibt die Flüssigkeit im Kreis zum Speicher.">
<g stroke="var(--z-gelb)" stroke-width="4" fill="none"><path d="M20 15l68 85M62 10l68 85M104 8l60 75"/></g>
<path d="M15 75H170V88H15z" fill="var(--z-himmel)" stroke="var(--linie-stark)"/>
<path d="M15 115H170V135H15z" fill="var(--z-nacht)"/>
<path d="M15 135H170V150H15z" fill="var(--z-braun)"/>
<g fill="none" stroke-width="7"><path d="M235 185H8V108H45" stroke="var(--z-blau)"/><path d="M45 108H205V60H275V105" stroke="var(--z-rot)"/><path d="M275 105c-30 8 30 20 0 30c-30 10 30 22 0 32c-12 6-18 18-40 18" stroke="var(--z-rot)"/></g>
<rect x="240" y="80" width="75" height="125" rx="14" fill="none" stroke="var(--text)" stroke-width="3"/>
<circle cx="140" cy="185" r="13" fill="var(--flaeche)" stroke="var(--text)" stroke-width="3"/><path d="M146 177L130 185l16 8z" fill="var(--text)"/>
<g fill="var(--text)" font-size="14" font-family="sans-serif"><text x="185" y="30">heiße Flüssigkeit</text><text x="50" y="170">dunkle Platte, Dämmung</text><text x="176" y="86">Glas</text><text x="115" y="215">Pumpe</text><text x="248" y="225">Speicher</text></g></svg>`;

export default {
  einstieg: 'An einem Sommertag ist der Sand am Strand glühend heiß, das Wasser daneben aber noch kühl, obwohl die Sonne auf beide gleich lange scheint. Verschiedene Stoffe brauchen für dieselbe Temperaturänderung verschieden viel Energie.',
  abschnitte: [
    { titel: 'Wärme und thermische Energie', teile: [
      'Die Teilchen eines Körpers bewegen sich ständig. Je höher die Temperatur ist, desto heftiger bewegen sie sich. Die Energie, die in dieser Bewegung und im Zusammenhalt der Teilchen steckt, heißt **innere Energie**. Den Anteil, der mit der Temperatur zusammenhängt, nennt man auch **thermische Energie** oder Wärmeenergie.',
      'Berühren sich ein warmer und ein kalter Körper, geht von selbst Energie vom warmen zum kalten über. Diese übertragene Energie heißt **Wärme** $Q$. Sie wird in Joule (J) oder Kilojoule (kJ) gemessen.',
      { art: 'irrtum', falsch: 'Ein kalter Körper gibt Kälte an einen warmen ab.', richtig: 'Übertragen wird Energie, und zwar vom warmen zum kalten Körper. Deine Hand fühlt sich am Eis kalt an, weil sie Energie abgibt.' },
      'Temperatur und Wärme sind also nicht dasselbe. Die Temperatur beschreibt einen Zustand, die Wärme einen Übergang. Ein Eimer lauwarmes Wasser kann mehr thermische Energie enthalten als eine Tasse heißer Tee.',
      'Für jede Betrachtung legst du fest, was dazugehört. Dieses abgegrenzte Stück heißt **thermodynamisches System**.',
      { art: 'tabelle', kopf: ['System', 'Durch die Grenze geht', 'Beispiel'], zeilen: [['offen', 'Stoff und Energie', 'Topf ohne Deckel'], ['geschlossen', 'nur Energie', 'fest verschlossene Flasche'], ['abgeschlossen', 'weder Stoff noch Energie', 'ideale Thermoskanne']] },
      'Gibt es innerhalb eines Systems Temperaturunterschiede, ist es im **Ungleichgewicht**. Dann fließt Wärme, bis überall dieselbe Temperatur herrscht. Diesen Endzustand nennt man **thermisches Gleichgewicht**. Eine wirklich perfekt abgeschlossene Kanne gibt es nicht, eine gute kommt dem aber nahe.',
    ] },
    { titel: 'Die Grundgleichung der Wärmelehre', teile: [
      'Wie viel Wärme du zum Erwärmen brauchst, hängt von drei Dingen ab: von der Masse $m$, von der Temperaturänderung $\\Delta T$ und vom Stoff. Der Einfluss des Stoffes steckt in der **spezifischen Wärmekapazität** $c$. Sie sagt, wie viel Energie nötig ist, um 1 kg des Stoffes um 1 K zu erwärmen.',
      { art: 'formel', tex: 'Q = c \\cdot m \\cdot \\Delta T', groessen: [['Q', 'zugeführte oder abgegebene Wärme', 'kJ'], ['c', 'spezifische Wärmekapazität', 'kJ/(kg·K)'], ['m', 'Masse', 'kg'], ['\\Delta T', 'Temperaturänderung', 'K']], text: 'Ein Temperaturunterschied von 1 K ist genauso groß wie ein Unterschied von 1 °C. Von 20 °C auf 50 °C ist $\\Delta T = 30\\,\\text{K}$.' },
      { art: 'tabelle', titel: 'Spezifische Wärmekapazität (gerundet)', kopf: ['Stoff', 'c in kJ/(kg·K)'], zeilen: [['Wasser', '4,19'], ['Ethanol', '2,4'], ['Speiseöl', 'etwa 2,0'], ['Aluminium', '0,90'], ['Glas', 'etwa 0,8'], ['Eisen', '0,45'], ['Kupfer', '0,39'], ['Blei', '0,13']] },
      { art: 'beispiel', aufgabe: 'Wie viel Wärme braucht man, um 1,5 kg Wasser von 20 °C auf 100 °C zu erwärmen?', schritte: ['$\\Delta T = 100\\,°\\text{C} - 20\\,°\\text{C} = 80\\,\\text{K}$', '$Q = 4{,}19\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}} \\cdot 1{,}5\\,\\text{kg} \\cdot 80\\,\\text{K} \\approx 503\\,\\text{kJ}$'] },
      { art: 'modul', laden: () => import('../module/waermemenge-erwaermen.js'), titel: 'Gleich stark heizen', text: 'Starte das Heizen für Wasser und danach für Eisen. Vergleiche, wie steil die Temperatur steigt, und verändere Masse und Leistung.' },
      'Wasser hat eine besonders große Wärmekapazität. Deshalb ist es ein guter **Wärmespeicher** (Wärmflasche, Heizung, Pufferspeicher) und ein gutes **Kühlmittel** (Automotor, Kraftwerk). In der Natur erwärmen sich Meere und große Seen langsam und kühlen langsam ab. Orte an der Küste haben deshalb mildere Winter und kühlere Sommer als Orte weit im Landesinneren.',
    ] },
    { titel: 'Wärmeaustausch und Mischen', teile: [
      'Damit Wärme fließt, braucht sie einen Antrieb: den Temperaturunterschied. Die Stoffe auf dem Weg hemmen den Fluss mehr oder weniger. Wie viel Wärme in jeder Sekunde übergeht, heißt **Wärmestrom**. Er ist wie der elektrische Strom im Stromkreis.',
      { art: 'tabelle', kopf: ['', 'Elektrischer Strom', 'Wärmestrom'], zeilen: [['Antrieb', 'Spannung', 'Temperaturunterschied'], ['Es strömt', 'Ladung', 'thermische Energie'], ['Hemmung', 'elektrischer Widerstand', 'Dämmung, Wärmewiderstand']] },
      { art: 'modul', laden: () => import('../module/waermemenge-mischen.js'), titel: 'Warm und kalt tauschen Wärme aus', text: 'Starte und beobachte den Wärmestrom. Tausche die Trennwand und verändere die Massen. Wovon hängt die Endtemperatur ab?' },
      'Nach dem **Energieerhaltungssatz** geht keine Energie verloren. Ist das System gut gedämmt, nimmt der kalte Körper genau die Wärme auf, die der warme abgibt. Diese Bilanz heißt auch Mischungsregel.',
      { art: 'formel', tex: 'Q_\\text{ab} = Q_\\text{auf}', text: 'Also $c_1 \\cdot m_1 \\cdot (T_1 - T_\\text{M}) = c_2 \\cdot m_2 \\cdot (T_\\text{M} - T_2)$. $T_\\text{M}$ ist die Mischungstemperatur, Körper 1 ist der warme.' },
      { art: 'beispiel', aufgabe: '1 kg Wasser mit 80 °C wird mit 3 kg Wasser mit 20 °C gemischt. Welche Temperatur stellt sich ein?', schritte: ['Bei gleichem Stoff kürzt sich $c$ heraus: $1 \\cdot (80 - T_\\text{M}) = 3 \\cdot (T_\\text{M} - 20)$.', '$80 - T_\\text{M} = 3\\,T_\\text{M} - 60$, also $140 = 4\\,T_\\text{M}$.', '$T_\\text{M} = 35\\,°\\text{C}$. Die Temperatur liegt näher am Wert der größeren Wassermenge.'] },
      'In echten Experimenten nimmt auch das Gefäß Wärme auf, und etwas geht an die Luft. Die gemessene Mischungstemperatur liegt bei warmen Mischungen deshalb meist etwas zu tief. Das ist eine **systematische Messabweichung**: Sie verschiebt jedes Ergebnis in dieselbe Richtung. **Zufällige Messabweichungen**, etwa beim Ablesen, streuen mal nach oben und mal nach unten. Sie werden kleiner, wenn du öfter misst und den Mittelwert bildest.',
    ] },
    { titel: 'Sonnenkollektor und Treibhaus', teile: [
      'Wärme wird durch Leitung, Strömung und Strahlung übertragen. Ein **Sonnenkollektor** nutzt alle drei, um Wasser mit Sonnenlicht zu erwärmen.',
      { art: 'bild', svg: kollektor, alt: 'Aufbau einer Anlage mit Sonnenkollektor', unterschrift: 'Schema einer Anlage mit Sonnenkollektor' },
      { art: 'liste', nummern: true, punkte: ['Sonnenstrahlung geht durch die Glasscheibe.', 'Die dunkle Platte nimmt die Strahlung auf und wird warm.', 'Die Wärme wird in die Flüssigkeit im Rohr geleitet (meist Wasser mit Frostschutzmittel).', 'Eine Pumpe bringt die warme Flüssigkeit zum Speicher, wo sie das Wasser erwärmt.', 'Glas und Dämmung halten die Verluste klein.'] },
      'Im **Treibhaus** (Gewächshaus) geht das Sonnenlicht durch das Glas. Boden und Pflanzen nehmen es auf, werden warm und erwärmen die Luft. Die warme Luft kann durch das Dach nicht wegströmen, und das Glas hält auch einen Teil der Wärmestrahlung zurück. Deshalb wird es innen wärmer als außen.',
      'Die Erdatmosphäre wirkt ähnlich, aber nicht durch eine Scheibe: Gase wie Wasserdampf, Kohlenstoffdioxid und Methan nehmen Wärmestrahlung der Erde auf und strahlen einen Teil zurück. Dieser **natürliche Treibhauseffekt** macht die Erde erst bewohnbar. Weil der Mensch zusätzliche Treibhausgase freisetzt, wird er stärker und das Klima wärmer. Sonnenkollektoren ersetzen Öl und Gas beim Heizen und helfen, weniger Kohlenstoffdioxid auszustoßen.',
    ] },
  ],
  versuche: [
    { titel: 'Mischungsexperiment', frage: 'Welche Temperatur hat die Mischung aus warmem und kaltem Wasser?',
      material: ['Messbecher', 'Thermometer (bis 100 °C)', 'zwei Becher und ein größeres Gefäß, am besten aus Styropor', 'warmes Leitungswasser, kaltes Wasser'],
      sicherheit: 'Nimm kein kochendes Wasser. Warmes Leitungswasser bis etwa 60 °C reicht.',
      schritte: ['Miss 200 ml kaltes und 200 ml warmes Wasser ab und bestimme beide Temperaturen.', 'Sage die Mischungstemperatur voraus.', 'Gieße beides in das große Gefäß, rühre um und miss sofort.', 'Wiederhole den Versuch mit 100 ml warmem und 300 ml kaltem Wasser.'],
      beobachtung: 'Bei gleichen Mengen liegt die Temperatur etwa in der Mitte. Bei 100 ml warm und 300 ml kalt liegt sie deutlich näher an der Temperatur des kalten Wassers. Die Messwerte sind oft etwas kleiner als berechnet.',
      auswertung: ['Die abgegebene Wärme ist so groß wie die aufgenommene. Ein kleiner Teil geht an Gefäß und Luft, deshalb liegt der Messwert etwas unter der Rechnung.'] },
    { titel: 'Metall gegen Wasser', frage: 'Speichern 200 g Eisen so viel Wärme wie 200 g Wasser?',
      material: ['etwa 200 g Eisenschrauben oder Muttern', 'Bindfaden oder kleines Sieb', 'zwei Becher', 'Thermometer', 'Küchenwaage', 'Topf mit heißem Wasser'],
      sicherheit: 'Heißes Wasser verbrüht. Lass eine erwachsene Person den Topf handhaben und fasse die Schrauben nicht an.',
      schritte: ['Fülle in beide Becher je 200 g kaltes Wasser und miss die Temperatur.', 'Lege die Schrauben für fünf Minuten in etwa 60 °C warmes Wasser.', 'Hebe sie heraus und gib sie in den ersten Becher.', 'Gib in den zweiten Becher 200 g Wasser aus dem warmen Topf.', 'Rühre um und miss in beiden Bechern.'],
      beobachtung: 'Die Schrauben erwärmen das kalte Wasser nur um wenige Grad. Das warme Wasser erwärmt es etwa bis zur Mitte zwischen beiden Temperaturen.',
      auswertung: ['Eisen hat eine etwa neunmal kleinere spezifische Wärmekapazität als Wasser. Bei gleicher Masse und gleicher Abkühlung gibt es nur etwa ein Neuntel so viel Wärme ab.'] },
    { titel: 'Zeitlicher Temperaturverlauf beim Abkühlen', frage: 'Kühlt heißes Wasser gleichmäßig schnell ab?',
      material: ['Tasse', 'Thermometer', 'Uhr', 'heißes Wasser aus dem Wasserkocher', 'Millimeterpapier'],
      sicherheit: 'Vorsicht beim Eingießen. Stelle die Tasse so hin, dass niemand sie umstoßen kann.',
      schritte: ['Gieße das Wasser in die Tasse und stelle das Thermometer hinein.', 'Lies 30 Minuten lang alle zwei Minuten die Temperatur ab.', 'Trage die Temperatur über der Zeit in ein Diagramm ein.'],
      beobachtung: 'Am Anfang sinkt die Temperatur schnell, später immer langsamer. Sie nähert sich der Raumtemperatur.',
      auswertung: ['Je größer der Unterschied zur Umgebung ist, desto größer ist der Wärmestrom. Mit sinkendem Unterschied wird der Antrieb kleiner.'] },
  ],
  merken: [
    { titel: 'Wärme', text: 'Wärme ist Energie, die aufgrund eines Temperaturunterschieds übergeht, von selbst immer vom wärmeren zum kälteren Körper.' },
    { titel: 'Systeme', text: 'Offen: Stoff und Energie gehen durch die Grenze. Geschlossen: nur Energie. Abgeschlossen: beides nicht.' },
    { titel: 'Grundgleichung', text: '$Q = c \\cdot m \\cdot \\Delta T$' },
    { titel: 'Wasser', text: 'Wasser hat mit $4{,}19\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}}$ eine große Wärmekapazität. Es speichert viel Wärme und kühlt gut.' },
    { titel: 'Mischen', text: 'In einem gut gedämmten System gilt $Q_\\text{ab} = Q_\\text{auf}$.' },
    { titel: 'Wärmestrom', text: 'Der Temperaturunterschied treibt ihn an, Dämmung hemmt ihn.' },
  ],
  uebungen: [
    { id: 'rechnen', titel: 'Mit der Grundgleichung rechnen', text: 'Wärme, Temperaturänderung, Masse und Mischen',
      leicht: [
        () => { const m = z.aus([1, 2, 3, 5]), d = z.schritt(10, 60, 10), q = +(4.19 * m * d).toFixed(1); return { art: 'zahl', frage: `${m} kg Wasser werden um ${d} K erwärmt. Wie viel Wärme ist nötig?`, gegeben: [['m', `${m} kg`], ['\\Delta T', `${d} K`], ['c', '4,19 kJ/(kg·K)']], sym: 'Q', wert: q, einheit: 'kJ', fallen: [{ wert: +(m * d).toFixed(1), hinweis: 'Du hast die spezifische Wärmekapazität vergessen.' }], weg: ['$Q = c \\cdot m \\cdot \\Delta T$', `$Q = 4{,}19 \\cdot ${m} \\cdot ${d}\\,\\text{kJ} = ${tz(q)}\\,\\text{kJ}$`] }; },
        { frage: 'Welche Gleichung ist die Grundgleichung der Wärmelehre?', richtig: '$Q = c \\cdot m \\cdot \\Delta T$', falsch: ['$Q = c \\cdot m : \\Delta T$', '$Q = m \\cdot \\Delta T : c$'] },
        { art: 'zuordnen', frage: 'Ordne jeder Größe ihre Einheit zu.', paare: [['$Q$', 'kJ'], ['$c$', 'kJ/(kg·K)'], ['$m$', 'kg'], ['$\\Delta T$', 'K']] },
        { art: 'zahl', frage: 'Wasser wird von 18 °C auf 43 °C erwärmt. Wie groß ist die Temperaturänderung in Kelvin?', sym: '\\Delta T', wert: 25, einheit: 'K', fallen: [{ wert: 298, hinweis: 'Ein Unterschied wird nicht mit 273 umgerechnet.' }], weg: ['$\\Delta T = 43\\,°\\text{C} - 18\\,°\\text{C} = 25\\,\\text{K}$'] },
      ],
      mittel: [
        () => { const m = z.schritt(200, 800, 100), a = z.aus([15, 20]), e = z.aus([60, 70, 80, 100]), d = e - a, q = 4.19 * (m / 1000) * d; return { art: 'zahl', frage: `Wie viel Wärme braucht man, um ${m} g Wasser von ${a} °C auf ${e} °C zu erwärmen? Rechne mit $c = 4{,}19\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}}$.`, sym: 'Q', wert: +q.toFixed(2), einheit: 'kJ', st: 1, fallen: [{ wert: +(q * 1000).toFixed(0), hinweis: 'Rechne die Masse zuerst in Kilogramm um.' }, { wert: +(4.19 * (m / 1000) * e).toFixed(2), hinweis: 'Du brauchst die Temperaturänderung, nicht die Endtemperatur.' }], weg: [`$m = ${tz(m / 1000)}\\,\\text{kg}$ und $\\Delta T = ${d}\\,\\text{K}$`, `$Q = 4{,}19 \\cdot ${tz(m / 1000)} \\cdot ${d}\\,\\text{kJ} \\approx ${tz(q, 1)}\\,\\text{kJ}$`] }; },
        () => { const [n, c] = z.aus([['Aluminium', 0.9], ['Eisen', 0.45], ['Wasser', 4.19], ['Kupfer', 0.39]]), m = z.aus([2, 4, 5]), d = z.schritt(10, 50, 5), q = +(c * m * d).toFixed(2); return { art: 'zahl', frage: `Ein ${m} kg schwerer Körper (${n}) nimmt ${de(q)} kJ Wärme auf. Um wie viel Kelvin steigt seine Temperatur? $c = ${tz(c)}\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}}$`, sym: '\\Delta T', wert: d, einheit: 'K', tipp: 'Stelle die Grundgleichung nach $\\Delta T$ um.', fallen: [{ wert: +(q / m).toFixed(3), hinweis: 'Du musst auch noch durch c teilen.' }], weg: ['$\\Delta T = \\dfrac{Q}{c \\cdot m}$', `$\\Delta T = \\dfrac{${tz(q)}\\,\\text{kJ}}{${tz(c)}\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}} \\cdot ${m}\\,\\text{kg}} = ${d}\\,\\text{K}$`] }; },
        () => { const m = z.ganz(2, 12), d = z.schritt(20, 60, 10), q = +(4.19 * m * d).toFixed(1); return { art: 'zahl', frage: `Ein Wärmespeicher gibt ${de(q)} kJ ab und kühlt dabei um ${d} K ab. Wie viel Wasser enthält er? $c = 4{,}19\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}}$`, sym: 'm', wert: m, einheit: 'kg', weg: ['$m = \\dfrac{Q}{c \\cdot \\Delta T}$', `$m = \\dfrac{${tz(q)}}{4{,}19 \\cdot ${d}}\\,\\text{kg} = ${m}\\,\\text{kg}$`] }; },
      ],
      schwer: [
        () => { const m1 = z.ganz(1, 3), m2 = m1 + z.ganz(1, 3), t2 = z.aus([10, 20]), k = z.ganz(5, 8), d = (m1 + m2) * k, t1 = t2 + d, tm = t2 + m1 * k; return { art: 'zahl', frage: `${m1} kg Wasser mit ${t1} °C werden mit ${m2} kg Wasser mit ${t2} °C gemischt. Das Gefäß ist gut gedämmt. Wie groß ist die Mischungstemperatur?`, sym: 'T_\\text{M}', wert: tm, einheit: '°C', fallen: [{ wert: (t1 + t2) / 2, hinweis: 'Die Mitte gilt nur bei gleichen Massen.' }], weg: ['$Q_\\text{ab} = Q_\\text{auf}$, und $c$ kürzt sich heraus.', `$T_\\text{M} = \\dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2} = \\dfrac{${m1} \\cdot ${t1} + ${m2} \\cdot ${t2}}{${m1 + m2}}\\,°\\text{C} = ${tm}\\,°\\text{C}$`] }; },
        () => { const m = z.schritt(1, 2, 0.5), p = z.aus([1, 2]), d = z.schritt(40, 80, 10), q = 4.19 * m * d, t = q / p; return { art: 'zahl', frage: `Ein Wasserkocher gibt in jeder Sekunde ${p} kJ Wärme an das Wasser ab. Wie lange braucht er, um ${de(m)} kg Wasser um ${d} K zu erwärmen? $c = 4{,}19\\,\\tfrac{\\text{kJ}}{\\text{kg}\\cdot\\text{K}}$`, wert: +t.toFixed(1), einheit: 's', st: 0, tipp: 'Berechne zuerst die nötige Wärme.', weg: [`$Q = 4{,}19 \\cdot ${tz(m)} \\cdot ${d}\\,\\text{kJ} = ${tz(q, 1)}\\,\\text{kJ}$`, `$t = ${tz(q, 1)}\\,\\text{kJ} : ${p}\\,\\tfrac{\\text{kJ}}{\\text{s}} \\approx ${tz(t, 0)}\\,\\text{s}$`] }; },
        { art: 'zahl', frage: 'Ein Eisenklotz (1 kg, 100 °C) wird in 1 kg Wasser von 20 °C gelegt. Welche Temperatur stellt sich ein, wenn keine Wärme verloren geht? $c_\\text{Eisen} = 0{,}45$ und $c_\\text{Wasser} = 4{,}19$, beides in kJ/(kg·K).', sym: 'T_\\text{M}', wert: 27.76, einheit: '°C', tol: 0.01, st: 1, fallen: [{ wert: 60, hinweis: 'Eisen und Wasser haben verschiedene Wärmekapazitäten.' }], weg: ['$0{,}45 \\cdot 1 \\cdot (100 - T_\\text{M}) = 4{,}19 \\cdot 1 \\cdot (T_\\text{M} - 20)$', '$45 - 0{,}45\\,T_\\text{M} = 4{,}19\\,T_\\text{M} - 83{,}8$', '$128{,}8 = 4{,}64\\,T_\\text{M}$, also $T_\\text{M} \\approx 27{,}8\\,°\\text{C}$'] },
      ] },
    { id: 'verstehen', titel: 'Wärme verstehen', text: 'Systeme, Wärmestrom, Speicher und Kollektor',
      leicht: [
        { frage: 'In welche Richtung geht Wärme von selbst?', richtig: 'vom wärmeren zum kälteren Körper', falsch: ['vom kälteren zum wärmeren Körper', 'vom größeren zum kleineren Körper'], warum: { 'vom größeren zum kleineren Körper': 'Auf die Temperatur kommt es an, nicht auf die Größe.' } },
        { art: 'zuordnen', frage: 'Ordne jedem Beispiel die Art des Systems zu.', paare: [['Kochtopf ohne Deckel', 'offen'], ['verschlossene Glasflasche', 'geschlossen'], ['ideal gedämmte, verschlossene Kanne', 'abgeschlossen']] },
        { frage: 'Welche Einheit hat die Wärme?', richtig: 'Joule', falsch: ['Grad Celsius', 'Kelvin', 'Watt'], warum: { 'Grad Celsius': 'Das ist eine Einheit der Temperatur.', Kelvin: 'Das ist eine Einheit der Temperatur.' } },
        { frage: 'Welcher Stoff braucht für 1 kg und 1 K die meiste Energie?', richtig: 'Wasser', falsch: ['Eisen', 'Kupfer', 'Blei'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Wärme fließt, solange es einen {Temperaturunterschied} gibt. Am Ende herrscht thermisches {Gleichgewicht}.', dazu: ['Druckunterschied', 'Ungleichgewicht'] },
        { frage: 'Was macht die dunkle Platte im Sonnenkollektor?', richtig: 'Sie nimmt Sonnenstrahlung auf und wird warm.', falsch: ['Sie spiegelt das Sonnenlicht in den Speicher.', 'Sie erzeugt elektrischen Strom.'], warum: { 'Sie erzeugt elektrischen Strom.': 'Das macht eine Solarzelle, kein Sonnenkollektor.' } },
      ],
      mittel: [
        { frage: 'Zwei Töpfe mit 1 l und 2 l Wasser stehen auf gleich starken Kochplatten. Beide werden eine Minute geheizt. Was stimmt?', richtig: 'Beide Wassermengen nehmen etwa gleich viel Wärme auf, der kleine Topf wird wärmer.', falsch: ['Beide Wassermengen werden gleich warm, weil gleich stark geheizt wird.', 'Der große Topf nimmt doppelt so viel Wärme auf.'], warum: { 'Beide Wassermengen werden gleich warm, weil gleich stark geheizt wird.': 'Dieselbe Energie verteilt sich auf verschieden viel Wasser.' } },
        { frage: 'Warum kühlt man Motoren oft mit Wasser?', richtig: 'Es nimmt viel Wärme auf, ohne sich stark zu erwärmen.', falsch: ['Es enthält Kälte, die es abgibt.', 'Es hat eine kleine spezifische Wärmekapazität.'] },
        { art: 'sortieren', frage: 'Was verstärkt den Wärmestrom durch eine Hauswand, was verringert ihn?', gruppen: { 'mehr Wärmestrom': ['kälteres Wetter draußen', 'höhere Zimmertemperatur'], 'weniger Wärmestrom': ['dickere Dämmung', 'Zimmer weniger heizen'] } },
        { frage: 'Ein Schüler misst beim Mischen immer eine etwas zu kleine Temperatur, weil der Becher Wärme aufnimmt. Was ist das?', richtig: 'eine systematische Messabweichung', falsch: ['eine zufällige Messabweichung', 'ein Verstoß gegen den Energieerhaltungssatz'], warum: { 'ein Verstoß gegen den Energieerhaltungssatz': 'Die Energie ist nicht weg, sie steckt im Becher und in der Luft.' } },
        { art: 'zuordnen', frage: 'Vergleiche Stromkreis und Wärmeleitung.', paare: [['Spannung', 'Temperaturunterschied'], ['elektrischer Strom', 'Wärmestrom'], ['elektrischer Widerstand', 'Dämmung']] },
        { art: 'reihenfolge', frage: 'Ordne den Weg der Energie in einer Anlage mit Sonnenkollektor.', folge: ['Sonnenlicht geht durch das Glas.', 'Die dunkle Platte wird warm.', 'Die Flüssigkeit im Rohr nimmt Wärme auf.', 'Die Pumpe bringt die Flüssigkeit zum Speicher.', 'Das Wasser im Speicher wird warm.'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, warum es an der Küste im Sommer meist kühler und im Winter milder ist als weit im Landesinneren.', muster: 'Wasser hat eine große spezifische Wärmekapazität. Das Meer erwärmt sich im Sommer nur langsam und nimmt dabei viel Wärme auf. Im Winter kühlt es langsam ab und gibt Wärme an die Luft ab.', punkte: ['große Wärmekapazität von Wasser', 'Meer nimmt im Sommer Wärme auf', 'Meer gibt im Winter Wärme ab'] },
        { frage: 'Gleich schwere Stücke aus Aluminium und Blei nehmen gleich viel Wärme auf. Was gilt?', richtig: 'Das Blei erwärmt sich rund siebenmal so stark.', falsch: ['Das Aluminium erwärmt sich rund siebenmal so stark.', 'Beide erwärmen sich gleich stark.'], erkl: '$0{,}90 : 0{,}13 \\approx 7$. Wer die kleinere Wärmekapazität hat, erwärmt sich stärker.' },
        { art: 'offen', frage: 'Tee in einer verschlossenen Thermoskanne ist nach zehn Stunden nur noch lauwarm. Ist der Energieerhaltungssatz verletzt?', muster: 'Nein. Die Kanne ist kein vollkommen abgeschlossenes System. Langsam geht Wärme durch Wand und Deckel an die Umgebung. Die Energie ist noch da, sie steckt jetzt in der Umgebung.', punkte: ['Kanne ist nicht perfekt abgeschlossen', 'Wärme geht an die Umgebung', 'Energie geht nicht verloren'] },
        { frage: 'Warum liegt im Sonnenkollektor eine Glasscheibe über der dunklen Platte?', richtig: 'Sie lässt Sonnenlicht durch und verringert die Wärmeverluste nach außen.', falsch: ['Sie verstärkt wie eine Lupe die Energie des Sonnenlichts.', 'Sie soll möglichst viel Sonnenlicht wieder nach außen spiegeln.'], warum: { 'Sie verstärkt wie eine Lupe die Energie des Sonnenlichts.': 'Energie kann nicht vermehrt werden.' } },
        { frage: 'Heißer Kaffee soll nach zehn Minuten möglichst kalt sein. Du hast etwas kalte Milch aus dem Kühlschrank. Wann gibst du sie besser dazu?', richtig: 'erst am Ende der zehn Minuten', falsch: ['gleich am Anfang', 'Der Zeitpunkt ist völlig egal.'], tipp: 'Wann ist der Wärmestrom an die Luft größer?', erkl: 'Ohne Milch ist der Kaffee länger sehr heiß, der Temperaturunterschied und damit der Wärmestrom an die Luft sind größer. Die Milch bleibt dabei im Kühlschrank.' },
        { art: 'offen', frage: 'Du misst die Mischungstemperatur fünfmal und erhältst 38,8 °C, 39,4 °C, 39,0 °C, 39,3 °C und 39,0 °C. Berechnet hattest du 40 °C. Deute das Ergebnis.', muster: 'Die Werte streuen um den Mittelwert 39,1 °C, das sind zufällige Abweichungen. Alle liegen unter 40 °C, das deutet auf eine systematische Abweichung hin, zum Beispiel weil Gefäß und Luft Wärme aufnehmen.', punkte: ['Mittelwert 39,1 °C', 'Streuung ist zufällig', 'alle zu tief: systematisch, Wärme an Gefäß und Umgebung'] },
      ] },
  ],
};

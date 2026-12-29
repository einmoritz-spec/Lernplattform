import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const I0 = 1e-12;
const pegel = {
  svg: `<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="var(--text)" text-anchor="middle">
  <rect x="20" y="42" width="46" height="24" fill="var(--z-violett)" opacity="0.45"/><rect x="66" y="42" width="220" height="24" fill="var(--z-gruen)" opacity="0.45"/><rect x="286" y="42" width="56" height="24" fill="var(--z-blau)" opacity="0.45"/>
  <text x="43" y="30">Infraschall</text><text x="176" y="30">Hörschall</text><text x="314" y="30">Ultraschall</text>
  <text x="66" y="86">16 Hz</text><text x="286" y="86">20 kHz</text><line x1="66" y1="40" x2="66" y2="70" stroke="var(--text)"/><line x1="286" y1="40" x2="286" y2="70" stroke="var(--text)"/>
  <text x="180" y="110" font-size="13" fill="var(--grau)">Frequenz (nicht maßstäblich)</text></svg>`,
  alt: 'Frequenzbereiche: Infraschall unter 16 Hz, Hörschall von 16 Hz bis 20 kHz, Ultraschall über 20 kHz.',
};

export default {
  einstieg: 'Beim Gewitter siehst du den Blitz sofort, den Donner hörst du erst Sekunden später. Und eine Hundepfeife ruft den Hund, obwohl du kaum etwas hörst.',
  abschnitte: [
    { titel: 'Wie Schall entsteht und läuft', teile: [
      'Jede Schallquelle schwingt: eine Saite, eine Membran, deine Stimmbänder. Die Schwingung drängt die Luftteilchen abwechselnd zusammen und auseinander. Diese Verdichtungen und Verdünnungen breiten sich als **Längswelle** aus. Am Ohr bringen sie das Trommelfell zum Schwingen.',
      { art: 'merke', text: '**Schall** ist eine mechanische Welle. Er braucht einen Stoff. Im Vakuum gibt es keinen Schall.' },
      'Die Druckschwankungen um den normalen Luftdruck heißen **Schalldruck**. Dazu kommen die Kenngrößen jeder Welle: Frequenz $f$, Wellenlänge $\\lambda$, Amplitude und Geschwindigkeit $c = \\lambda \\cdot f$.',
      { art: 'tabelle', titel: 'Schallgeschwindigkeit (Richtwerte)', kopf: ['Stoff', 'c in m/s'], zeilen: [['Luft, 0 °C', '331'], ['Luft, 20 °C', '343'], ['Wasser, 20 °C', '1480'], ['Stahl (langer Stab)', 'etwa 5100']] },
      'In Luft gilt näherungsweise $c \\approx 331{,}5 + 0{,}6 \\cdot \\vartheta$, mit $c$ in m/s und der Temperatur $\\vartheta$ in °C. Vom Luftdruck hängt die Geschwindigkeit bei gleicher Temperatur praktisch nicht ab.',
      { art: 'beispiel', aufgabe: 'Zwischen Blitz und Donner vergehen 6 s. Wie weit ist das Gewitter entfernt?', schritte: ['Das Licht braucht für diese Strecke nur Millionstel Sekunden.', '$s = c \\cdot t = 343\\,\\frac{\\text{m}}{\\text{s}} \\cdot 6\\,\\text{s} \\approx 2{,}1\\,\\text{km}$'] },
      { art: 'mehr', titel: 'Messverfahren für die Schallgeschwindigkeit', teile: [
        { art: 'liste', punkte: ['**Laufzeit:** Zwei Mikrofone im Abstand $s$ starten und stoppen eine elektronische Uhr. $c = \\frac{s}{\\Delta t}$.', '**Echo:** Schall läuft zur Wand und zurück, also $c = \\frac{2 s}{t}$.', '**Stehende Welle:** Abstand der Knoten messen ($\\frac{\\lambda}{2}$) und mit der bekannten Frequenz $c = \\lambda f$ rechnen, etwa im Resonanzrohr oder im kundtschen Rohr mit Korkmehl.', '**Phasenvergleich:** Ein Mikrofon am Oszilloskop wird verschoben, bis das Signal wieder im gleichen Takt wie das des Lautsprechers ist. Die Verschiebung ist $\\lambda$.'] },
      ] },
    ] },
    { titel: 'Töne, Klänge, Hörbereich', teile: [
      'Die **Frequenz** bestimmt die Tonhöhe, die **Amplitude** die Lautstärke. Was du hörst, lässt sich mit dem Mikrofon aufzeichnen und am Oszilloskop oder mit einer App ansehen.',
      { art: 'tabelle', kopf: ['Schallereignis', 'Bild der Schwingung', 'Beispiel'], zeilen: [['**Ton**', 'reine Sinusschwingung', 'Stimmgabel'], ['**Klang**', 'periodisch, aber nicht sinusförmig: Grundton und Obertöne', 'Gitarre, Gesang'], ['**Geräusch**', 'unregelmäßig', 'Rascheln, Verkehr'], ['**Knall**', 'kurzer, heftiger Ausschlag', 'platzender Ballon']] },
      { art: 'modul', laden: () => import('../module/schall-ton.js'), titel: 'Vom Ton zum Klang', text: 'Ändere Frequenz und Amplitude. Füge dann Obertöne hinzu: Was bleibt gleich, was ändert sich?' },
      'Die Obertöne haben die 2-, 3-, 4-fache Grundfrequenz. Ihre Stärke macht die **Klangfarbe** aus. Deshalb klingen Flöte und Geige beim selben Grundton verschieden.',
      { art: 'bild', src: 'bilder/schall.webp', breit: 400, alt: 'Schwarze quadratische Platte, auf der heller Sand ein symmetrisches Linienmuster bildet.',
        unterschrift: 'Chladni-Figur: Die Platte schwingt, und der Sand sammelt sich an den Knotenlinien, wo sie ruht. Jede Frequenz ergibt ein anderes Muster.',
        quelle: { titel: 'Chladni Plate Pattern 2', urheber: 'Revisorius', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Chladni_Plate_Pattern_2.jpg', aenderung: 'verkleinert' } },
      { art: 'bild', ...pegel },
      'Die Grenzen sind von Mensch zu Mensch verschieden. Mit dem Alter sinkt vor allem die obere. Elefanten verständigen sich auch mit **Infraschall**, Hunde und Fledermäuse hören **Ultraschall**.',
    ] },
    { titel: 'Lautstärke und Lärm', teile: [
      'Schall transportiert Energie. Die **Schallintensität** ist die Leistung je Fläche, durch die der Schall senkrecht hindurchgeht:',
      { art: 'formel', tex: '\\begin{gathered} I = \\frac{P}{A} \\\\ \\text{Punktquelle:}\\; I = \\frac{P}{4\\pi r^2} \\end{gathered}', groessen: [['I', 'Schallintensität', 'W/m²'], ['P', 'Schallleistung', 'W'], ['A', 'Fläche', 'm²'], ['r', 'Abstand von der Quelle', 'm']], text: 'Die zweite Formel gilt für eine kleine Quelle, die ohne Reflexionen gleichmäßig nach allen Seiten strahlt.' },
      'Das Ohr verarbeitet Intensitäten über viele Zehnerpotenzen. Darum benutzt man den **Schallintensitätspegel** in Dezibel:',
      { art: 'formel', tex: 'L = 10 \\cdot \\lg\\left(\\frac{I}{I_0}\\right)\\,\\text{dB}', groessen: [['L', 'Pegel', 'dB'], ['I_0', 'Bezugswert $10^{-12}$, etwa die Hörschwelle bei 1 kHz', 'W/m²']] },
      { art: 'merke', titel: 'Faustregeln', text: 'Zehnfache Intensität: +10 dB. Doppelte Intensität (zwei gleiche Quellen): +3 dB. Doppelter Abstand von einer Punktquelle: etwa −6 dB.' },
      { art: 'modul', laden: () => import('../module/schall-pegel.js'), titel: 'Abstand und Anzahl', text: 'Verdopple zuerst die Zahl der Quellen, dann den Abstand. Um wie viele Dezibel ändert sich der Pegel jedes Mal?' },
      { art: 'tabelle', titel: 'Ungefähre Pegel', kopf: ['Schallereignis', 'L'], zeilen: [['Flüstern', '30 dB'], ['Gespräch', '60 dB'], ['starker Straßenverkehr', '80 dB'], ['laute Disko', '100 dB'], ['Düsentriebwerk in der Nähe', '130 dB und mehr']] },
      'Lange Belastung ab etwa 85 dB schädigt die Haarzellen im Innenohr dauerhaft, sehr laute Knalle schon in einem Augenblick. In Betrieben muss ab einem Tagesmittel von 80 dB(A) Gehörschutz bereitgestellt werden, ab 85 dB(A) muss er getragen werden. Das „A“ steht für eine Bewertung, die der Empfindlichkeit des Ohres nachgebildet ist. Betroffen sind etwa Bau, Forst, Metallverarbeitung und Orchester.',
      { art: 'liste', punkte: ['**an der Quelle:** leisere Maschinen, Kapseln, Lautstärke senken', '**auf dem Weg:** Abstand, Schallschutzwände, schluckende Flächen', '**am Ohr:** Stöpsel oder Kapselgehörschutz, Pausen'] },
    ] },
    { titel: 'Ultraschall in Natur, Technik und Medizin', teile: [
      'Ultraschall hat kurze Wellenlängen. Er lässt sich gut bündeln und wird an kleinen Hindernissen reflektiert. Beim **Echolot** misst man die Zeit $t$ bis zum Echo:',
      { art: 'formel', tex: 's = \\frac{c \\cdot t}{2}', groessen: [['s', 'Entfernung zum Hindernis', 'm'], ['t', 'Zeit vom Aussenden bis zum Echo', 's']] },
      { art: 'liste', punkte: ['**Natur:** Fledermäuse und Delfine orten Beute mit Echos.', '**Technik:** Echolot auf Schiffen, Einparkhilfe, Prüfen von Schweißnähten, Reinigungsbäder.', '**Medizin:** Bei der **Sonografie** wird an Grenzen zwischen Geweben ein Teil des Ultraschalls reflektiert. Aus Laufzeit und Stärke der Echos entsteht ein Bild.'] },
      'Ultraschall kann Gewebe erwärmen und bei großer Intensität in Flüssigkeiten kleine Bläschen erzeugen. Die medizinische Untersuchung in der Schwangerschaft gilt nach heutigem Wissen bei sachgerechter Anwendung als unbedenklich. Trotzdem darf in Deutschland ein ungeborenes Kind nicht zu nicht medizinischen Zwecken („Babyfernsehen“) beschallt werden. Das ist Vorsorge: Einem möglichen Risiko stünde dabei kein medizinischer Nutzen gegenüber.',
      { art: 'mehr', titel: 'Dopplereffekt', teile: [
        'Fährt ein Martinshorn auf dich zu, klingt es höher, entfernt es sich, tiefer. Vor der bewegten Quelle sind die Wellenfronten zusammengedrängt. Für eine Quelle mit der Geschwindigkeit $v$ und einen ruhenden Hörer gilt:',
        { art: 'formel', tex: "f' = \\frac{f}{1 \\mp \\frac{v}{c}}", groessen: [["f'", 'gehörte Frequenz', 'Hz'], ['f', 'Frequenz der Quelle', 'Hz']], text: 'Minus beim Annähern, Plus beim Entfernen. In der Medizin misst man so mit Ultraschall die Fließgeschwindigkeit des Blutes.' },
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Schallgeschwindigkeit mit zwei Handys', frage: 'Wie schnell ist Schall in Luft?',
      material: ['zwei Smartphones mit der App phyphox (Funktion „Akustische Stoppuhr“)', 'ein Maßband', 'ein ruhiger Raum oder Schulhof', 'eine zweite Person'],
      sicherheit: 'Klatscht nicht direkt neben dem Ohr.',
      schritte: ['Legt die Handys 5 m voneinander entfernt auf den Boden und startet auf beiden die akustische Stoppuhr.', 'Person A klatscht neben Handy 1: Beide Uhren starten.', 'Kurz darauf klatscht Person B neben Handy 2: Beide Uhren stoppen.', 'Zieht die kürzere angezeigte Zeit von der längeren ab und wiederholt fünfmal.'],
      beobachtung: 'Die Zeitdifferenz liegt bei etwa 0,03 s. Daraus ergeben sich Werte um 340 m/s. Einzelne Messungen weichen um mehrere Prozent ab, vor allem wenn nicht dicht am Handy geklatscht wird oder Störgeräusche die Uhr auslösen.',
      auswertung: ['Handy 1 misst die Zeit zwischen den Klatschern plus die Laufzeit, Handy 2 dieselbe Zeit minus die Laufzeit. Die Differenz ist $\\Delta t = \\frac{2s}{c}$, also $c = \\frac{2 s}{\\Delta t}$. Die Reaktionszeit fällt heraus.'] },
    { titel: 'Klänge sichtbar machen', frage: 'Worin unterscheiden sich Ton und Klang?',
      material: ['Smartphone oder Computer mit Oszilloskop- oder Spektrum-App', 'eine Stimmgabel', 'ein Musikinstrument oder deine Stimme'],
      sicherheit: 'Halte die angeschlagene Stimmgabel nicht an Brille oder Zähne.',
      schritte: ['Schlage die Stimmgabel an und halte sie vor das Mikrofon.', 'Singe oder spiele denselben Ton.', 'Vergleiche Kurvenform, Periodendauer und Spektrum.'],
      beobachtung: 'Die Stimmgabel liefert fast eine Sinuskurve mit einer einzigen Spitze im Spektrum. Stimme oder Instrument zeigen eine zackigere, aber regelmäßig wiederholte Kurve mit mehreren Spitzen bei Vielfachen der Grundfrequenz. Raumgeräusche machen die Kurven etwas unruhig.',
      auswertung: ['Gleiche Periodendauer bedeutet gleiche Tonhöhe. Die zusätzlichen Spitzen sind die Obertöne, sie bestimmen die Klangfarbe.'] },
  ],
  merken: [
    { titel: 'Schall', text: 'Längswelle aus Verdichtungen und Verdünnungen, braucht einen Stoff. In Luft bei 20 °C etwa 343 m/s.' },
    { titel: 'Hörbereich', text: 'Etwa 16 Hz bis 20 kHz. Darunter Infraschall, darüber Ultraschall.' },
    { titel: 'Ton und Klang', text: 'Frequenz: Tonhöhe. Amplitude: Lautstärke. Obertöne: Klangfarbe.' },
    { titel: 'Intensität und Pegel', text: '$I = \\frac{P}{A}$ und $L = 10 \\lg\\frac{I}{I_0}\\,\\text{dB}$. Zehnfache Intensität sind 10 dB mehr.' },
    { titel: 'Lärmschutz', text: 'Dauerlärm ab etwa 85 dB schädigt das Gehör. Schutz an der Quelle, auf dem Weg und am Ohr.' },
    { titel: 'Echo', text: 'Hin und zurück: $s = \\frac{c\\,t}{2}$. So arbeiten Echolot und Sonografie.' },
  ],
  uebungen: [
    { id: 'ausbreitung', titel: 'Schall messen und orten', text: 'Laufzeit, Echo, Wellenlänge',
      leicht: [
        () => { const t = z.ganz(2, 12); return { art: 'zahl', frage: `Du hörst den Donner ${t} s nach dem Blitz. Wie weit ist der Blitz entfernt? Rechne mit c = 340 m/s.`, sym: 's', wert: 340 * t, einheit: 'm', einheiten: ['m', 'km'], fallen: [{ wert: 170 * t, hinweis: 'Der Donner läuft nur einmal, hier gibt es kein Echo.' }, { wert: 340 / t, hinweis: 'Weg ist Geschwindigkeit mal Zeit.' }], weg: [`$s = c \\cdot t = 340\\,\\frac{\\text{m}}{\\text{s}} \\cdot ${t}\\,\\text{s} = ${tz(340 * t)}\\,\\text{m}$`] }; },
        { frage: 'Warum ist im Weltraum keine Explosion zu hören?', richtig: 'Es fehlt ein Stoff, der die Schwingungen weitergibt.', falsch: ['Der Schall ist dort so schnell, dass man ihn verpasst.', 'Ohne Schwerkraft fällt der Schall nicht bis zum Ohr.', 'Die Kälte lässt jede Schallwelle sofort erstarren.'] },
        { art: 'sortieren', frage: 'Ordne nach dem Frequenzbereich.', gruppen: { Infraschall: ['5 Hz', '12 Hz'], Hörschall: ['50 Hz', '1 kHz', '15 kHz'], Ultraschall: ['40 kHz', '5 MHz'] } },
        { art: 'zuordnen', frage: 'Was bestimmt was?', paare: [['Frequenz', 'Tonhöhe'], ['Amplitude', 'Lautstärke'], ['Obertöne', 'Klangfarbe']], dazu: ['Laufzeit'] },
      ],
      mittel: [
        () => { const t = z.aus([0.2, 0.4, 0.6, 0.8, 1.2]); const s = +(740 * t).toFixed(1); return { art: 'zahl', frage: `Ein Echolot empfängt das Echo vom Meeresgrund nach ${de(t)} s. Wie tief ist das Wasser? (c = 1480 m/s)`, sym: 's', wert: s, einheit: 'm', fallen: [{ wert: 1480 * t, hinweis: 'Der Schall läuft hin und zurück.' }, { wert: 170 * t, hinweis: 'Im Wasser gilt die Schallgeschwindigkeit von Wasser.' }], weg: ['$s = \\frac{c \\cdot t}{2}$', `$s = \\frac{1480\\,\\text{m/s} \\cdot ${tz(t)}\\,\\text{s}}{2} = ${tz(s)}\\,\\text{m}$`] }; },
        () => { const f = z.aus([20, 40, 50, 80]); const l = +(343000 / (f * 1000)).toFixed(4); return { art: 'zahl', frage: `Eine Fledermaus ruft mit ${f} kHz. Wie groß ist die Wellenlänge in Luft (c = 343 m/s)?`, sym: '\\lambda', wert: l, einheit: 'mm', st: 2, fallen: [{ wert: (343 * f * 1000) / 1000, hinweis: 'Teile die Geschwindigkeit durch die Frequenz.' }, { wert: l * 1000, hinweis: 'Rechne kHz in Hz um.' }], weg: [`$\\lambda = \\frac{c}{f} = \\frac{343\\,\\text{m/s}}{${tz(f * 1000)}\\,\\text{Hz}}$`, `$\\lambda \\approx ${tz(l, 2)}\\,\\text{mm}$`] }; },
        { art: 'zahl', frage: 'Zwei Mikrofone stehen 1,50 m hintereinander. Ein Knall erreicht das zweite 4,36 ms nach dem ersten. Wie groß ist die Schallgeschwindigkeit?', sym: 'c', wert: 344, einheit: 'm/s', tol: 0.01, st: 0, fallen: [{ wert: 0.344, hinweis: 'Rechne Millisekunden in Sekunden um.' }, { wert: 688, hinweis: 'Der Schall läuft nur vom ersten zum zweiten Mikrofon, nicht zurück.' }], weg: ['$c = \\frac{s}{\\Delta t} = \\frac{1{,}50\\,\\text{m}}{0{,}00436\\,\\text{s}} \\approx 344\\,\\frac{\\text{m}}{\\text{s}}$'] },
        { frage: 'Die Luft wird wärmer. Ein Flötist spielt ohne Nachstimmen. Was passiert mit dem Ton?', richtig: 'Er wird etwas höher, weil der Schall in der Flöte schneller läuft.', falsch: ['Er wird etwas tiefer, weil warme Luft den Schall bremst.', 'Er bleibt gleich, weil nur die Länge der Flöte zählt.', 'Er wird lauter, die Tonhöhe kann sich nicht ändern.'] },
      ],
      schwer: [
        () => { const v = z.aus([15, 20, 25, 30]), f = z.aus([440, 500, 800]); const g = +(f / (1 - v / 340)).toFixed(1); return { art: 'zahl', frage: `Ein Rettungswagen fährt mit ${de(v * 3.6)} km/h auf dich zu. Sein Horn sendet ${f} Hz. Welche Frequenz hörst du? (c = 340 m/s)`, sym: "f'", wert: g, einheit: 'Hz', tol: 0.0012, st: 1, fallen: [{ wert: +(f / (1 + v / 340)).toFixed(1), hinweis: 'Beim Annähern steht im Nenner ein Minus.' }, { wert: +(f * (1 + v / 340)).toFixed(1), hinweis: 'Das ist die Formel für den bewegten Hörer. Hier bewegt sich die Quelle.' }], weg: [`$v = ${de(v * 3.6).replace(',', '{,}')}\\,\\frac{\\text{km}}{\\text{h}} = ${v}\\,\\frac{\\text{m}}{\\text{s}}$`, `$f' = \\frac{f}{1 - \\frac{v}{c}} = \\frac{${f}\\,\\text{Hz}}{1 - \\frac{${v}}{340}} \\approx ${tz(g, 1)}\\,\\text{Hz}$`] }; },
        { art: 'zahl', frage: 'Du rufst vor einer Felswand und hörst das Echo nach 1,8 s. Du gehst näher heran und hörst es nach 1,2 s. Wie viele Meter bist du gegangen? (c = 340 m/s)', sym: '\\Delta s', wert: 102, einheit: 'm', fallen: [{ wert: 204, hinweis: 'Das ist der Unterschied der Schallwege. Dein Weg ist halb so lang.' }, { wert: 306, hinweis: 'Das ist die erste Entfernung zur Wand, gefragt ist dein Weg.' }], weg: ['$s_1 = \\frac{340 \\cdot 1{,}8}{2}\\,\\text{m} = 306\\,\\text{m}$', '$s_2 = \\frac{340 \\cdot 1{,}2}{2}\\,\\text{m} = 204\\,\\text{m}$', '$\\Delta s = 306\\,\\text{m} - 204\\,\\text{m} = 102\\,\\text{m}$'] },
        { art: 'offen', frage: 'Ein Versuch liefert für 2,0 m Abstand nacheinander die Laufzeiten 5,7 ms, 5,9 ms, 5,8 ms, 6,6 ms und 5,8 ms. Werte die Messreihe aus.', muster: 'Der Wert 6,6 ms fällt heraus, vermutlich ein Messfehler. Der Mittelwert der übrigen vier ist 5,8 ms. Daraus folgt c = 2,0 m : 0,0058 s ≈ 345 m/s. Die Streuung von etwa 0,1 ms bedeutet rund 2 % Unsicherheit, der Tabellenwert 343 m/s liegt darin.', punkte: ['Ausreißer erkennen und begründet ausschließen', 'Mittelwert bilden', 'c ≈ 345 m/s', 'Unsicherheit angeben und mit Tabellenwert vergleichen'] },
        { art: 'offen', frage: 'Warum benutzt man für die Sonografie Frequenzen im Megahertzbereich und nicht hörbaren Schall?', muster: 'Die Auflösung ist durch die Wellenlänge begrenzt: Strukturen, die viel kleiner als λ sind, erkennt man nicht. In Gewebe (c ≈ 1500 m/s) ist λ bei 5 MHz etwa 0,3 mm, bei 1 kHz etwa 1,5 m. Höhere Frequenzen werden allerdings stärker gedämpft und dringen weniger tief ein.', punkte: ['Auflösung hängt von der Wellenlänge ab', 'λ = c : f ausrechnen oder abschätzen', 'Grenze: stärkere Dämpfung'] },
      ] },
    { id: 'pegel', titel: 'Intensität und Lärm', text: 'Dezibel, Abstand, Schutz',
      leicht: [
        { frage: 'Die Schallintensität verzehnfacht sich. Wie ändert sich der Pegel?', richtig: 'Er steigt um 10 dB.', falsch: ['Er verzehnfacht sich.', 'Er steigt um 1 dB.', 'Er verdoppelt sich.'] },
        { frage: 'Eine Maschine erzeugt 70 dB. Eine zweite gleiche läuft dazu. Welcher Pegel entsteht?', richtig: '73 dB', falsch: ['140 dB', '80 dB', '71 dB'] },
        { frage: 'Welche Maßnahme setzt an der Quelle an?', richtig: 'eine Kapsel um den Motor', falsch: ['Stöpsel im Ohr', 'eine Wand neben der Straße', 'weiter weg wohnen'] },
        { frage: 'Welche Einheit hat die Schallintensität?', richtig: 'W/m²', falsch: ['W', 'J/m', 'Hz'] },
        { art: 'reihenfolge', frage: 'Ordne von leise nach laut.', folge: ['Flüstern', 'Gespräch', 'starker Straßenverkehr', 'laute Disko', 'Düsentriebwerk in der Nähe'] },
      ],
      mittel: [
        () => { const n = z.ganz(4, 11); const L = 10 * (n); return { art: 'zahl', frage: `An einem Ort beträgt die Schallintensität $10^{${n - 12}}\\,\\frac{\\text{W}}{\\text{m}^2}$. Wie groß ist der Pegel?`, sym: 'L', wert: L, einheit: 'dB', fallen: [{ wert: n, hinweis: 'Vor den Logarithmus gehört der Faktor 10.' }, { wert: 10 * (12 - n), hinweis: 'Teile $I$ durch $I_0 = 10^{-12}\\,\\text{W/m}^2$.' }, { wert: 20 * n, hinweis: 'Bei Intensitäten steht der Faktor 10, nicht 20.' }].filter((x) => x.wert !== L), weg: [`$\\frac{I}{I_0} = \\frac{10^{${n - 12}}}{10^{-12}} = 10^{${n}}$`, `$L = 10 \\cdot \\lg 10^{${n}}\\,\\text{dB} = ${L}\\,\\text{dB}$`] }; },
        () => { const P = z.aus([0.01, 0.05, 0.1, 0.5]), r = z.aus([2, 4, 5, 10]); const I = P / (4 * Math.PI * r * r), L = +(10 * Math.log10(I / I0)).toFixed(1); return { art: 'zahl', frage: `Ein kleiner Lautsprecher im Freien gibt ${de(P)} W Schallleistung gleichmäßig nach allen Seiten ab. Wie groß ist der Pegel in ${r} m Abstand?`, sym: 'L', wert: L, einheit: 'dB', tol: 0.006, st: 1, fallen: [{ wert: +(10 * Math.log10(P / (r * r) / I0)).toFixed(1), hinweis: 'Die Kugeloberfläche ist $4\\pi r^2$.' }, { wert: +(10 * Math.log10(P / (4 * Math.PI * r) / I0)).toFixed(1), hinweis: 'Der Radius wird quadriert.' }], weg: [`$I = \\frac{P}{4\\pi r^2} = \\frac{${tz(P)}\\,\\text{W}}{4\\pi \\cdot (${r}\\,\\text{m})^2} \\approx ${tz(I * 1000, 4)} \\cdot 10^{-3}\\,\\frac{\\text{W}}{\\text{m}^2}$`, `$L = 10 \\lg\\frac{I}{I_0}\\,\\text{dB} \\approx ${tz(L, 1)}\\,\\text{dB}$`] }; },
        { art: 'zahl', frage: 'Eine Punktquelle erzeugt in 2 m Abstand 90 dB. Wie groß ist der Pegel in 20 m Abstand ohne Reflexionen und Dämpfung?', sym: 'L', wert: 70, einheit: 'dB', fallen: [{ wert: 80, hinweis: 'Zehnfacher Abstand bedeutet ein Hundertstel der Intensität.' }, { wert: 9, hinweis: 'Pegel darfst du nicht durch den Abstandsfaktor teilen.' }], weg: ['$I \\sim \\frac{1}{r^2}$: zehnfacher Abstand, $\\frac{1}{100}$ der Intensität', 'zweimal $-10\\,\\text{dB}$: $L = 90\\,\\text{dB} - 20\\,\\text{dB} = 70\\,\\text{dB}$'] },
        { frage: 'Ein Pegel sinkt von 90 dB auf 60 dB. Auf welchen Bruchteil ist die Intensität gesunken?', richtig: 'auf ein Tausendstel', falsch: ['auf ein Drittel', 'auf zwei Drittel', 'auf ein Dreißigstel'] },
      ],
      schwer: [
        () => { const n = z.aus([4, 5, 8, 20]), L1 = z.aus([60, 65, 70]); const L = +(L1 + 10 * Math.log10(n)).toFixed(1); return { art: 'zahl', frage: `Eine Geige erzeugt an deinem Platz ${L1} dB. Welchen Pegel erzeugen ${n} gleich laute Geigen?`, sym: 'L', wert: L, einheit: 'dB', tol: 0.004, st: 1, fallen: [{ wert: n * L1, hinweis: 'Es addieren sich die Intensitäten, nicht die Pegel.' }, { wert: +(L1 + 20 * Math.log10(n)).toFixed(1), hinweis: 'Bei unabhängigen Quellen addieren sich die Intensitäten: Faktor 10 vor dem Logarithmus.' }], weg: [`Die Intensität ist ${n}-mal so groß.`, `$L = ${L1}\\,\\text{dB} + 10 \\lg ${n}\\,\\text{dB} \\approx ${tz(L, 1)}\\,\\text{dB}$`] }; },
        { art: 'zahl', frage: 'Das Trommelfell hat etwa 0,6 cm² Fläche. Welche Schallleistung trifft es bei 100 dB? Gib das Ergebnis in Mikrowatt an.', sym: 'P', wert: 0.6, einheit: 'µW', fallen: [{ wert: 6000, hinweis: 'Rechne cm² in m² um: $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$.' }], weg: ['$I = I_0 \\cdot 10^{100/10} = 10^{-12} \\cdot 10^{10}\\,\\frac{\\text{W}}{\\text{m}^2} = 0{,}01\\,\\frac{\\text{W}}{\\text{m}^2}$', '$P = I \\cdot A = 0{,}01 \\cdot 0{,}6 \\cdot 10^{-4}\\,\\text{W} = 6 \\cdot 10^{-7}\\,\\text{W} = 0{,}6\\,\\text{µW}$'] },
        { art: 'offen', frage: 'In einer Werkstatt herrschen 95 dB(A). Ein Kollege sagt: „Gehörschutz mit 20 dB Dämmung bringt wenig, das ist ja nur ein Fünftel.“ Beurteile das.', muster: 'Dezibel sind logarithmisch. 20 dB weniger bedeuten ein Hundertstel der Intensität am Ohr. Statt 95 dB kommen etwa 75 dB an, das liegt unter den Auslösewerten. Der Schutz wirkt aber nur, wenn er richtig sitzt und durchgehend getragen wird.', punkte: ['logarithmische Skala', '20 dB sind Faktor 100 in der Intensität', '75 dB liegt unter 80 dB(A)', 'richtig und durchgehend tragen'] },
        { frage: 'Zwei Lautsprecher im Freien: A erzeugt in 1 m Abstand 80 dB, B ist gleich stark, aber du stehst 4 m entfernt. Was misst du bei B?', richtig: 'etwa 68 dB', falsch: ['etwa 20 dB', 'etwa 74 dB', 'etwa 76 dB'] },
      ] },
  ],
};

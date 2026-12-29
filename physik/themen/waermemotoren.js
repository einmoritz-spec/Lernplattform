import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const kreis = `<svg viewBox="0 0 360 260" role="img" aria-label="Kältekreislauf: Verdampfer innen, Kompressor, Verflüssiger außen, Drossel. Innen wird Wärme aufgenommen, außen abgegeben.">
<g fill="none" stroke-width="5"><path d="M90 85V40H180" stroke="var(--z-blau)"/><path d="M180 40H270V85" stroke="var(--z-rot)"/><path d="M270 175V220H180" stroke="var(--z-orange)"/><path d="M180 220H90V175" stroke="var(--z-tuerkis)"/></g>
<g fill="var(--flaeche)" stroke="var(--text)" stroke-width="2.5"><rect x="55" y="85" width="70" height="90" rx="8"/><rect x="235" y="85" width="70" height="90" rx="8"/><circle cx="180" cy="40" r="24"/><path d="M164 208l32 24v-24l-32 24z"/></g>
<path d="M171 29l22 11-22 11z" fill="var(--text)"/>
<g stroke="var(--z-rot)" stroke-width="4" fill="none"><path d="M8 130H50l-10-7m10 7l-10 7"/><path d="M310 130h42l-10-7m10 7l-10 7"/></g>
<g font-size="13" font-family="sans-serif" fill="var(--text)" text-anchor="middle"><text x="180" y="82">Kompressor</text><text x="180" y="252">Drossel</text><text x="90" y="126">Ver-</text><text x="90" y="142">dampfer</text><text x="270" y="126">Ver-</text><text x="270" y="142">flüssiger</text><text x="28" y="115">Wärme</text><text x="332" y="115">Wärme</text><text x="28" y="160">innen</text><text x="332" y="160">außen</text></g></svg>`;

export default {
  einstieg: 'Ein Auto fährt, weil in seinem Motor Benzin verbrennt. Die Rückwand eines Kühlschranks ist warm, obwohl er drinnen kühlt. In beiden Geräten wird Wärme gezielt weitergeleitet.',
  abschnitte: [
    { titel: 'Der Viertaktmotor', teile: [
      'Ein **Verbrennungsmotor** macht aus der Energie des Kraftstoffs Bewegung. Im **Zylinder** gleitet ein **Kolben**. Die **Pleuelstange** verbindet ihn mit der **Kurbelwelle**, die aus dem Auf und Ab eine Drehung macht. Ein **Einlassventil** und ein **Auslassventil** öffnen und schließen die Wege für die Gase.',
      'Ein **Takt** ist ein Weg des Kolbens von ganz oben nach ganz unten oder umgekehrt. Vier Takte bilden ein Arbeitsspiel. Die Kurbelwelle dreht sich dabei zweimal.',
      { art: 'bild', src: 'bilder/waermemotoren.webp', breit: 270, alt: 'Aufgeschnittener Automotor, in dem Kolben, Pleuel und Zahnräder sichtbar sind.',
        unterschrift: 'Ein aufgeschnittener Automotor auf einer Ausstellung: Suche den Kolben im Zylinder, darunter die Pleuelstange zur Kurbelwelle und oben die Ventile.',
        quelle: { titel: '2018 Twin Cities Auto Show (26868042428)', urheber: 'Greg Gjerdingen from Willmar, USA', lizenz: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:2018_Twin_Cities_Auto_Show_%2826868042428%29.jpg', aenderung: 'verkleinert' } },
      { art: 'modul', laden: () => import('../module/waermemotoren-viertakt.js'), titel: 'Vier Takte Schritt für Schritt', text: 'Drehe am Kurbelwinkel oder starte den Motor. Achte auf Ventile und Kolbenrichtung und vergleiche Otto- und Dieselmotor.' },
      { art: 'tabelle', kopf: ['Takt', 'Kolben', 'Einlass', 'Auslass'], zeilen: [['1. Ansaugen', 'nach unten', 'offen', 'zu'], ['2. Verdichten', 'nach oben', 'zu', 'zu'], ['3. Arbeiten', 'nach unten', 'zu', 'zu'], ['4. Ausstoßen', 'nach oben', 'zu', 'offen']] },
      'Nur im dritten Takt treibt das heiße Gas den Kolben an. Für die anderen drei Takte sorgen der Schwung des **Schwungrads** und bei mehreren Zylindern die anderen Zylinder. In echten Motoren öffnen und schließen die Ventile etwas vor oder nach den Umkehrpunkten, und gezündet wird kurz vor dem oberen Umkehrpunkt.',
      { art: 'tabelle', kopf: ['', 'Ottomotor', 'Dieselmotor'], zeilen: [['Angesaugt wird', 'Luft mit Benzin. Bei Direkteinspritzung nur Luft, das Benzin wird in den Zylinder gespritzt.', 'nur Luft'], ['Verdichtung auf etwa', 'ein Zehntel bis Zwölftel des Volumens', 'ein Sechzehntel bis Zwanzigstel des Volumens'], ['Zündung', 'Funke der Zündkerze', 'Kraftstoff wird in die heiße Luft gespritzt und entzündet sich selbst']] },
      'Beim schnellen Verdichten wird Arbeit am Gas verrichtet, deshalb wird es heiß. Beim Arbeitstakt dehnt sich das heiße Gas aus, verrichtet Arbeit und kühlt dabei ab. Das ist der erste Hauptsatz $\\Delta U = Q + W$.',
    ] },
    { titel: 'Dampfmaschine, Turbine und Wirkungsgrad', teile: [
      'In der **Dampfmaschine** verbrennt der Brennstoff außerhalb des Zylinders und erhitzt Wasser in einem Kessel. Der Dampf schiebt den Kolben. Im **Kondensator** wird der verbrauchte Dampf wieder zu Wasser.',
      { art: 'modell', id: 'dampfmaschine', titel: 'Dampfmaschine nach James Watt' },
      'In Kraftwerken treibt heute Dampf statt eines Kolbens eine **Turbine**, ein Rad mit vielen Schaufeln. Sie dreht einen Generator.',
      'Keine Wärmekraftmaschine kann die zugeführte Wärme vollständig in Bewegung umwandeln. Ein Teil muss immer als Abwärme an eine kältere Umgebung gehen. Welcher Anteil genutzt wird, gibt der **Wirkungsgrad** an.',
      { art: 'formel', tex: '\\eta = \\frac{E_\\text{nutz}}{E_\\text{zu}}', groessen: [['\\eta', 'Wirkungsgrad, oft in Prozent', ''], ['E_\\text{nutz}', 'nutzbare Energie', 'J'], ['E_\\text{zu}', 'zugeführte Energie', 'J']] },
      { art: 'tabelle', kopf: ['Maschine', 'Wirkungsgrad im Betrieb (grobe Werte)'], zeilen: [['Dampfmaschine nach Watt', 'nur wenige Prozent'], ['Ottomotor im Auto', 'bestenfalls etwa 35 bis 40 %, im Alltag oft um 25 %'], ['Dieselmotor im Auto', 'bestenfalls etwa 40 bis 45 %'], ['Kohlekraftwerk', 'etwa 35 bis 45 %']] },
      { art: 'modul', laden: () => import('../module/waermemotoren-energiefluss.js'), titel: 'Energieflussbild', text: 'Die Breite eines Bandes zeigt die Energie. Verändere beim Motor den Wirkungsgrad und vergleiche danach Kühlschrank und Wärmepumpe.' },
    ] },
    { titel: 'Kühlschrank und Wärmepumpe', teile: [
      'Von selbst fließt Wärme nur von warm nach kalt. Soll sie umgekehrt fließen, muss man Energie aufwenden. Genau das tun Kühlschrank und Wärmepumpe. In ihren Rohren läuft ein **Kältemittel** im Kreis, das schon bei sehr niedrigen Temperaturen siedet.',
      { art: 'bild', svg: kreis, alt: 'Kreislauf des Kältemittels im Kühlschrank', unterschrift: 'Schema des Kreislaufs. Blau: kühles Gas. Rot: heißes Gas. Orange: warme Flüssigkeit. Türkis: kalte Flüssigkeit mit etwas Gas.' },
      { art: 'liste', nummern: true, punkte: ['**Verdampfer** (innen): Das Kältemittel verdampft bei kleinem Druck und nimmt dabei Wärme aus dem Innenraum auf.', '**Kompressor**: Er drückt das Gas stark zusammen. Dabei wird es heiß, wärmer als die Umgebung.', '**Verflüssiger** (außen, hinten): Das heiße Gas gibt Wärme ab und kondensiert.', '**Drossel**: An einer Engstelle sinkt der Druck. Das Kältemittel wird sehr kalt und beginnt wieder im Verdampfer.'] },
      'Bei der **Wärmepumpe** liegt der Verdampfer draußen, in der Luft oder im Boden, und der Verflüssiger im Haus. Auch kalte Luft enthält noch innere Energie, die man ihr entziehen kann.',
      { art: 'formel', tex: 'Q_\\text{ab} = Q_\\text{auf} + W', groessen: [['Q_\\text{ab}', 'auf der warmen Seite abgegebene Wärme', 'kWh'], ['Q_\\text{auf}', 'auf der kalten Seite aufgenommene Wärme', 'kWh'], ['W', 'elektrische Energie für den Kompressor', 'kWh']] },
      'Bei der Wärmepumpe heißt $Q_\\text{ab} : W$ **Leistungszahl**. Oft liegt sie zwischen 3 und 4: Aus 1 kWh Strom und 2 bis 3 kWh Umweltwärme werden 3 bis 4 kWh Heizwärme. Energie entsteht dabei nicht neu.',
      { art: 'irrtum', falsch: 'Mit offener Kühlschranktür kann man die Küche kühlen.', richtig: 'Der Kühlschrank gibt hinten mehr Wärme ab, als er vorn aufnimmt, nämlich zusätzlich die elektrische Energie. Die Küche wird insgesamt wärmer.' },
    ] },
    { titel: 'Motoren und Umwelt', teile: [
      'Bei der Verbrennung von Benzin und Diesel entstehen vor allem Wasser und **Kohlenstoffdioxid** ($\\ce{CO2}$), ein Treibhausgas. Ein Liter Benzin ergibt etwa 2,3 kg davon, ein Liter Diesel etwa 2,65 kg.',
      'Außerdem entstehen Schadstoffe: Stickstoffoxide, giftiges Kohlenstoffmonoxid, unverbrannte Kohlenwasserstoffe und Ruß. Der **Katalysator** und Filter entfernen davon einen großen Teil. Das $\\ce{CO2}$ entfernen sie nicht.',
      { art: 'liste', punkte: ['Weniger Kraftstoff: leichtere Fahrzeuge, vorausschauend fahren, kurze Wege zu Fuß oder mit dem Rad.', 'Elektromotoren stoßen beim Fahren keine Abgase aus und haben Wirkungsgrade um 90 %. Wie klimafreundlich sie sind, hängt davon ab, wie Strom und Batterie hergestellt werden.'] },
    ] },
  ],
  versuche: [
    { titel: 'Wo gibt der Kühlschrank die Wärme ab?', frage: 'Welche Seite des Kühlschranks ist kalt, welche warm?',
      material: ['Kühlschrank zu Hause', 'Thermometer', 'deine Hand'],
      sicherheit: 'Ziehe den Kühlschrank nicht allein von der Wand und fasse keine Teile am Kompressor an, sie können heiß sein.',
      schritte: ['Miss die Temperatur in der Küche und im Kühlschrank.', 'Lege die Hand bei laufendem Kompressor an die Stellen, die du gut erreichst: Seitenwände, Rückwand oder Lüftungsgitter.'],
      beobachtung: 'Innen sind es einige Grad über 0 °C. Außen ist je nach Bauart die Rückwand, eine Seitenwand oder die Luft am Gitter spürbar warm. Bei manchen Geräten merkt man wenig.',
      auswertung: ['Die innen aufgenommene Wärme wird zusammen mit der Antriebsenergie außen an die Küche abgegeben.'] },
    { titel: 'Heiße Luftpumpe', frage: 'Kann man Luft nur durch Zusammendrücken erwärmen?',
      material: ['Fahrradluftpumpe'],
      sicherheit: 'Halte die Öffnung nur mit dem Finger zu und richte die Pumpe auf niemanden.',
      schritte: ['Fühle die Temperatur des Pumpenrohrs am unteren Ende.', 'Halte die Öffnung zu und pumpe 20-mal schnell und kräftig, lass dabei die Luft am Finger langsam entweichen.', 'Fühle wieder.'],
      beobachtung: 'Das untere Ende der Pumpe ist spürbar wärmer geworden. Ein Teil davon kommt auch von der Reibung des Kolbens.',
      auswertung: ['Beim Verdichten wird Arbeit an der Luft verrichtet, ihre innere Energie und Temperatur steigen. Im Dieselmotor ist das so stark, dass sich der Kraftstoff entzündet.'] },
  ],
  merken: [
    { titel: 'Vier Takte', text: 'Ansaugen, Verdichten, Arbeiten, Ausstoßen. Die Kurbelwelle dreht sich dabei zweimal, nur ein Takt treibt an.' },
    { titel: 'Otto und Diesel', text: 'Der Ottomotor zündet mit der Zündkerze. Im Dieselmotor entzündet sich der Kraftstoff in stark verdichteter, heißer Luft selbst.' },
    { titel: 'Wirkungsgrad', text: '$\\eta = E_\\text{nutz} : E_\\text{zu}$. Er ist immer kleiner als 1.' },
    { titel: 'Kühlschrank und Wärmepumpe', text: 'Mit Antriebsenergie wird Wärme von der kalten zur warmen Seite gebracht: $Q_\\text{ab} = Q_\\text{auf} + W$.' },
    { titel: 'Umwelt', text: 'Verbrennungsmotoren stoßen Kohlenstoffdioxid und Schadstoffe aus.' },
  ],
  uebungen: [
    { id: 'motor', titel: 'Motoren', text: 'Takte, Bauteile und Wirkungsgrad',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die Takte des Viertaktmotors.', folge: ['Ansaugen', 'Verdichten', 'Arbeiten', 'Ausstoßen'] },
        { art: 'zuordnen', frage: 'Was machen Kolben und Ventile?', paare: [['Ansaugen', 'Kolben geht nach unten, Einlass offen'], ['Verdichten', 'Kolben geht nach oben, beide zu'], ['Arbeiten', 'Kolben geht nach unten, beide zu'], ['Ausstoßen', 'Kolben geht nach oben, Auslass offen']] },
        { frage: 'In welchem Takt wird der Kolben vom heißen Gas angetrieben?', richtig: 'im Arbeitstakt', falsch: ['im Ansaugtakt', 'im Verdichtungstakt', 'in allen vier Takten'] },
        { frage: 'Wie oft dreht sich die Kurbelwelle in einem Arbeitsspiel aus vier Takten?', richtig: 'zweimal', falsch: ['einmal', 'viermal'], warum: { viermal: 'Ein Takt ist nur eine halbe Umdrehung.' } },
        { frage: 'Womit wird im Ottomotor gezündet?', richtig: 'mit der Zündkerze', falsch: ['nur durch die heiße Luft', 'mit einer offenen Flamme'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Die {Pleuelstange} verbindet den Kolben mit der {Kurbelwelle}. Sie macht aus der Auf-und-ab-Bewegung eine {Drehung}.', dazu: ['Zündkerze', 'Verbrennung'] },
      ],
      mittel: [
        () => { const zu = z.aus([200, 400, 500, 800]), n = z.aus([20, 25, 30, 35, 40]), nutz = (zu * n) / 100; return { art: 'zahl', frage: `Ein Motor erhält ${zu} MJ aus dem Kraftstoff und gibt ${de(nutz)} MJ als Bewegung ab. Wie groß ist der Wirkungsgrad in Prozent?`, sym: '\\eta', wert: n, einheit: '%', fallen: [{ wert: 100 - n, hinweis: 'Das ist der Anteil der Abwärme.' }], weg: [`$\\eta = \\dfrac{${tz(nutz)}}{${zu}} = ${tz(n / 100)} = ${n}\\,\\%$`] }; },
        { frage: 'Was saugt ein Dieselmotor im ersten Takt an?', richtig: 'nur Luft', falsch: ['nur Diesel', 'ein Gemisch aus Luft und Diesel'] },
        { art: 'sortieren', frage: 'Otto oder Diesel?', gruppen: { Ottomotor: ['Zündkerze', 'verbrennt Benzin'], Dieselmotor: ['Selbstzündung', 'höhere Verdichtung'] } },
        { frage: 'Bei einem Motor sind beide Ventile zu und der Kolben bewegt sich nach unten. Welcher Takt ist das?', richtig: 'Arbeiten', falsch: ['Ansaugen', 'Verdichten', 'Ausstoßen'] },
      ],
      schwer: [
        () => { const l = z.aus([4, 5, 6, 8]), n = z.aus([20, 25, 30]), e = 32 * l, nutz = (e * n) / 100; return { art: 'zahl', frage: `Ein Auto verbraucht ${l} l Benzin. 1 l liefert 32 MJ. Der Motor hat einen Wirkungsgrad von ${n} %. Wie viel Energie geht als Abwärme verloren?`, wert: +(e - nutz).toFixed(2), einheit: 'MJ', fallen: [{ wert: +nutz.toFixed(2), hinweis: 'Das ist die genutzte Energie.' }], weg: [`$E_\\text{zu} = ${l} \\cdot 32\\,\\text{MJ} = ${e}\\,\\text{MJ}$`, `$E_\\text{nutz} = ${tz(n / 100)} \\cdot ${e}\\,\\text{MJ} = ${tz(nutz)}\\,\\text{MJ}$`, `Abwärme: $${e}\\,\\text{MJ} - ${tz(nutz)}\\,\\text{MJ} = ${tz(e - nutz)}\\,\\text{MJ}$`] }; },
        () => { const km = z.aus([200, 300, 500]), v = z.aus([5, 6, 7, 8]), l = (km * v) / 100, m = l * 2.3; return { art: 'zahl', frage: `Ein Benzinauto verbraucht ${v} l auf 100 km. 1 l Benzin ergibt etwa 2,3 kg CO₂. Wie viel CO₂ entsteht auf ${km} km?`, wert: +m.toFixed(2), einheit: 'kg', st: 1, fallen: [{ wert: +(v * 2.3).toFixed(2), hinweis: 'Das gilt nur für 100 km.' }], weg: [`Verbrauch: $${km} : 100 \\cdot ${v}\\,\\text{l} = ${tz(l)}\\,\\text{l}$`, `$${tz(l)} \\cdot 2{,}3\\,\\text{kg} \\approx ${tz(m, 1)}\\,\\text{kg}$`] }; },
        { art: 'offen', frage: 'Warum braucht ein Einzylindermotor ein schweres Schwungrad?', muster: 'Nur im Arbeitstakt treibt das Gas den Kolben an. In den anderen drei Takten muss Energie aufgewendet werden. Das Schwungrad speichert Bewegungsenergie und hält die Drehung aufrecht.', punkte: ['nur ein Arbeitstakt von vier', 'Schwungrad speichert Bewegungsenergie', 'treibt die anderen Takte an'] },
        { art: 'offen', frage: 'Bewerte die Aussage: „Ein Auto mit Katalysator ist klimaneutral.“', muster: 'Das stimmt nicht. Der Katalysator wandelt giftige Stoffe wie Kohlenstoffmonoxid und Stickstoffoxide um. Kohlenstoffdioxid entsteht weiterhin und verstärkt den Treibhauseffekt.', punkte: ['Aussage falsch', 'Katalysator vermindert Schadstoffe', 'CO₂ bleibt'] },
      ] },
    { id: 'pumpe', titel: 'Kühlschrank und Wärmepumpe', text: 'Kreislauf und Energiebilanz',
      leicht: [
        { art: 'zuordnen', frage: 'Was passiert in welchem Bauteil?', paare: [['Verdampfer', 'Kältemittel nimmt Wärme auf'], ['Kompressor', 'Gas wird zusammengedrückt'], ['Verflüssiger', 'Kältemittel gibt Wärme ab'], ['Drossel', 'Druck sinkt']] },
        { frage: 'Wo gibt ein Kühlschrank Wärme ab?', richtig: 'außen an die Küche', falsch: ['innen an die Lebensmittel', 'nirgends, er vernichtet sie'] },
        { frage: 'Was treibt den Kompressor an?', richtig: 'elektrische Energie', falsch: ['die Kälte im Inneren', 'er läuft von selbst'] },
        { frage: 'Woher nimmt eine Wärmepumpe den größten Teil der Heizwärme?', richtig: 'aus der Umgebung: Luft, Boden oder Grundwasser', falsch: ['aus dem Stromnetz', 'aus einer Verbrennung im Gerät'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg des Kältemittels, beginnend im Verdampfer.', folge: ['Verdampfen im Innenraum', 'Verdichten im Kompressor', 'Kondensieren außen', 'Entspannen in der Drossel'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Von selbst fließt Wärme von {warm} nach {kalt}. Umgekehrt braucht man zusätzliche {Energie}.', dazu: ['Masse', 'trocken'] },
      ],
      mittel: [
        () => { const w = z.ganz(2, 8), k = z.aus([3, 3.5, 4]), ab = w * k; return { art: 'zahl', frage: `Eine Wärmepumpe braucht ${w} kWh Strom und hat die Leistungszahl ${de(k)}. Wie viel Wärme gibt sie ins Haus ab?`, sym: 'Q_\\text{ab}', wert: ab, einheit: 'kWh', fallen: [{ wert: ab - w, hinweis: 'Das ist nur die Wärme aus der Umgebung.' }], weg: [`$Q_\\text{ab} = ${tz(k)} \\cdot ${w}\\,\\text{kWh} = ${tz(ab)}\\,\\text{kWh}$`] }; },
        () => { const w = z.ganz(2, 5), auf = w * z.aus([2, 3]); return { art: 'zahl', frage: `Ein Kühlgerät entzieht dem Innenraum ${auf} kWh Wärme und braucht dafür ${w} kWh Strom. Wie viel Wärme gibt es an den Raum ab?`, sym: 'Q_\\text{ab}', wert: auf + w, einheit: 'kWh', fallen: [{ wert: auf - w, hinweis: 'Die elektrische Energie kommt dazu.' }, { wert: auf, hinweis: 'Auch die Antriebsenergie wird als Wärme abgegeben.' }], weg: [`$Q_\\text{ab} = Q_\\text{auf} + W = ${auf} + ${w} = ${auf + w}\\,\\text{kWh}$`] }; },
        { frage: 'Warum ist das Gas hinter dem Kompressor heiß?', richtig: 'Beim Verdichten wird Arbeit an ihm verrichtet.', falsch: ['Es wird von einer Heizung erwärmt.', 'Gase sind bei hohem Druck immer 100 °C heiß.'] },
      ],
      schwer: [
        () => { const ab = z.aus([9000, 12000, 15000]), k = z.aus([3, 4]), w = ab / k; return { art: 'zahl', frage: `Ein Haus braucht im Jahr ${ab} kWh Heizwärme. Die Wärmepumpe hat im Mittel die Leistungszahl ${k}. Wie viel Wärme kommt aus der Umgebung?`, sym: 'Q_\\text{auf}', wert: ab - w, einheit: 'kWh', tipp: 'Berechne zuerst den Strombedarf.', fallen: [{ wert: w, hinweis: 'Das ist der Strombedarf.' }], weg: [`Strom: $W = ${ab} : ${k} = ${w}\\,\\text{kWh}$`, `Umgebung: $Q_\\text{auf} = ${ab} - ${w} = ${ab - w}\\,\\text{kWh}$`] }; },
        { art: 'offen', frage: 'Warum heizt eine offene Kühlschranktür die Küche auf lange Sicht?', muster: 'Die innen entzogene Wärme wird hinten wieder an die Küche abgegeben, zusätzlich die elektrische Energie des Kompressors. Insgesamt kommt also Energie in den Raum.', punkte: ['entzogene Wärme kommt zurück', 'zusätzlich die elektrische Energie', 'Küche wird wärmer'] },
        { frage: 'Jemand sagt: „Eine Wärmepumpe mit Leistungszahl 4 hat 400 % Wirkungsgrad und erzeugt Energie.“ Was stimmt?', richtig: 'Sie erzeugt keine Energie, sie befördert Wärme aus der Umgebung ins Haus.', falsch: ['Sie erzeugt im Kompressor tatsächlich drei Viertel der Wärme ganz neu.', 'Eine Leistungszahl über 1 ist unmöglich.'] },
        { art: 'offen', frage: 'Erkläre, warum das Kältemittel im Verdampfer viel kälter sein muss als der Innenraum und im Verflüssiger wärmer als die Küche.', muster: 'Wärme geht von selbst nur von warm nach kalt. Damit das Kältemittel innen Wärme aufnimmt, muss es kälter als der Innenraum sein. Damit es außen Wärme abgibt, muss es wärmer als die Küche sein. Dafür sorgen Drossel und Kompressor.', punkte: ['Wärme fließt von warm nach kalt', 'innen kälter, außen wärmer', 'Drossel und Kompressor ändern Druck und Temperatur'] },
      ] },
  ],
};

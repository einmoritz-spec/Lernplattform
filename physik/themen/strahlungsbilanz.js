import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const f = (frage, richtig, falsch, erkl) => ({ frage, richtig, falsch: falsch.map((x) => x[0]), warum: Object.fromEntries(falsch.filter((x) => x[1])), ...(erkl ? { erkl } : {}) });
const SIG = 5.670e-8;
const svg = (b, h, inhalt) => `<svg viewBox="0 0 ${b} ${h}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="var(--text)">${inhalt}</svg>`;
// breiter Pfeil von (x|y1) nach (x|y2)
const fluss = (x, y1, y2, w, farbe) => { const d = Math.sign(y2 - y1); return `<polygon fill="${farbe}" points="${x - w / 2},${y1} ${x + w / 2},${y1} ${x + w / 2},${y2 - 10 * d} ${x + w / 2 + 5},${y2 - 10 * d} ${x},${y2} ${x - w / 2 - 5},${y2 - 10 * d} ${x - w / 2},${y2 - 10 * d}"/>`; };
const t = (x, y, s, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${extra}>${s}</text>`;
const budget = svg(360, 315,
  '<rect x="0" y="92" width="360" height="62" fill="var(--z-himmel)" opacity="0.3"/><rect x="0" y="256" width="360" height="14" fill="var(--z-braun)"/>' +
  '<line x1="178" y1="26" x2="178" y2="256" stroke="var(--linie-stark)" stroke-dasharray="4 4"/>' +
  fluss(35, 38, 252, 18, 'var(--z-gelb)') + t(35, 32, '340') +
  fluss(95, 150, 40, 8, 'var(--z-gelb)') + t(95, 32, '100') +
  t(95, 172, 'reflektiert') + t(141, 120, '80 bleiben') + t(141, 136, 'in der Luft') + t(100, 244, '160 am Boden') +
  fluss(205, 252, 172, 24, 'var(--z-rot)') + t(205, 290, '398') +
  fluss(258, 172, 252, 20, 'var(--z-rot)') + t(258, 290, '342') +
  fluss(318, 252, 172, 8, 'var(--z-blau)') + t(318, 290, '103') +
  fluss(224, 100, 40, 13, 'var(--z-rot)') + t(224, 32, '200') +
  fluss(292, 252, 40, 3, 'var(--z-rot)') + t(292, 32, '40') +
  t(90, 14, 'Sonnenlicht') + t(268, 14, 'Wärmestrahlung') +
  t(338, 113, 'Luft') + t(205, 308, 'Boden') + t(260, 308, 'zurück') + t(320, 308, 'Dampf') + t(20, 290, 'W/m²', 'text-anchor="start"'));

export default {
  einstieg: 'In der Sonne wird ein schwarzes Auto viel heißer als ein weißes. Und die Erde bekommt seit Milliarden Jahren Sonnenlicht, ohne immer heißer zu werden. Beides erklärt die Bilanz der Strahlung.',
  abschnitte: [
    { titel: 'Elektromagnetische Strahlung', teile: [
      'Licht ist ein kleiner Teil des **elektromagnetischen Spektrums**. Alle diese Strahlungen breiten sich im Vakuum mit Lichtgeschwindigkeit aus und transportieren Energie. Je kleiner die Wellenlänge, desto größer die Frequenz und desto mehr Energie trägt jede einzelne Portion.',
      { art: 'tabelle', kopf: ['Bereich, nach wachsender Energie', 'Wellenlänge ungefähr', 'Beispiel'], zeilen: [['Radiowellen', 'über 30 cm', 'Rundfunk'], ['Mikrowellen', '1 mm bis 30 cm', 'Mikrowellenherd, Mobilfunk'], ['Infrarot (IR)', '780 nm bis 1 mm', 'Wärmestrahlung'], ['sichtbares Licht', '380 bis 780 nm', 'Sehen'], ['Ultraviolett (UV)', '10 bis 380 nm', 'Sonnenbrand'], ['Röntgenstrahlung', 'etwa 0,01 bis 10 nm', 'Medizin'], ['Gammastrahlung', 'unter etwa 0,01 nm', 'Kernzerfall']] },
      'Trifft Strahlung auf Materie, kann dreierlei geschehen: **Reflexion** (zurückgeworfen), **Absorption** (aufgenommen, der Körper wird wärmer) und **Transmission** (hindurchgelassen). Außerdem sendet jeder Körper selbst Strahlung aus, er **emittiert**. Dunkle, matte Flächen absorbieren viel Licht, helle und spiegelnde wenig. Wer bei einer Wellenlänge gut absorbiert, emittiert dort auch gut.',
    ] },
    { titel: 'Das Stefan-Boltzmann-Gesetz', teile: [
      'Ein **schwarzer Körper** ist eine gedachte Fläche, die alle Strahlung absorbiert. Wie viel er abstrahlt, hängt nur von seiner Temperatur in **Kelvin** ab ($T = \\vartheta + 273{,}15$, in K).',
      { art: 'formel', tex: '\\frac{P}{A} = \\sigma \\cdot T^4', groessen: [['P', 'abgestrahlte Leistung', 'W'], ['A', 'Oberfläche', 'm²'], ['\\sigma', 'Stefan-Boltzmann-Konstante, 5,670 · 10⁻⁸', 'W/(m²·K⁴)'], ['T', 'absolute Temperatur', 'K']] },
      'Wegen der vierten Potenz wächst die Strahlung sehr stark: Bei doppelter Kelvintemperatur strahlt eine Fläche 16-mal so viel. Heiße Körper strahlen außerdem kurzwelliger. Die Sonne (rund 5800 K) strahlt vor allem sichtbares Licht und nahes Infrarot ab, die Erde (rund 288 K) nur unsichtbares Infrarot um 10 µm.',
    ] },
    { titel: 'Solarkonstante und Albedo', teile: [
      'Am Rand der Atmosphäre kommt auf jeden Quadratmeter, der senkrecht zur Sonne steht, die Leistung $S = 1361\\,\\text{W/m}^2$ an. Das ist die **Solarkonstante**. Die Erde fängt Licht mit ihrer Kreisscheibe $\\pi R^2$ auf, verteilt es aber über die viermal so große Oberfläche $4 \\pi R^2$. Im Mittel sind das $S/4 \\approx 340\\,\\text{W/m}^2$.',
      { art: 'bild', src: 'bilder/strahlungsbilanz.webp', breit: 410, alt: 'Die ganze Erde als blau-weiße Kugel mit Afrika und der Antarktis.',
        unterschrift: 'Die Erde am 7. Dezember 1972 von Apollo 17 aus: Helle Wolken und Eis werfen viel Sonnenlicht zurück, die dunklen Ozeane nehmen viel auf.',
        quelle: { titel: 'The Blue Marble, AS17-148-22726', urheber: 'Harrison Schmitt / Apollo 17', lizenz: 'gemeinfrei', url: 'https://commons.wikimedia.org/wiki/File:The_Blue_Marble%2C_AS17-148-22726.jpg', aenderung: 'verkleinert' } },
      'Ein Teil wird sofort zurückgeworfen. Der reflektierte Anteil heißt **Albedo** $\\alpha$.',
      { art: 'tabelle', kopf: ['Oberfläche', 'Albedo ungefähr'], zeilen: [['frischer Schnee', '0,8 bis 0,9'], ['Meereis', '0,5 bis 0,7'], ['Wüstensand', '0,3 bis 0,4'], ['Wald', '0,1 bis 0,2'], ['offenes Meer, Sonne hoch', 'unter 0,1'], ['Erde als Ganzes, mit Wolken', '0,30']] },
    ] },
    { titel: 'Strahlungsgleichgewicht', teile: [
      'Die Temperatur bleibt gleich, wenn die Erde ebenso viel Leistung abstrahlt, wie sie absorbiert. Das ist das **Strahlungsgleichgewicht**. Ohne Atmosphäre, aber mit derselben Albedo, gälte:',
      { art: 'formel', tex: '\\frac{S}{4} (1 - \\alpha) = \\sigma T^4', groessen: [['S', 'Solarkonstante', 'W/m²'], ['\\alpha', 'Albedo', ''], ['T', 'Gleichgewichtstemperatur', 'K']] },
      { art: 'beispiel', aufgabe: 'Welche Temperatur hätte die Erde ohne Treibhausgase bei unveränderter Albedo?', schritte: ['Absorbiert: $\\frac{1361}{4} \\cdot (1 - 0{,}30)\\,\\tfrac{\\text{W}}{\\text{m}^2} \\approx 238\\,\\tfrac{\\text{W}}{\\text{m}^2}$', '$T = \\sqrt[4]{\\frac{238}{5{,}670 \\cdot 10^{-8}}}\\,\\text{K} \\approx 255\\,\\text{K}$, also etwa −18 °C.', 'Gemessen sind im Mittel etwa 15 °C am Boden. Den Unterschied erklärt der Treibhauseffekt.'] },
      { art: 'modul', laden: () => import('../module/strahlungsbilanz-gleichgewicht.js'), titel: 'Wo stellt sich die Temperatur ein?', text: 'Verändere Albedo und Solarkonstante. Der Schnittpunkt der beiden Linien ist das Gleichgewicht. Starte dann mit einer kalten oder heißen Erde.' },
      { art: 'bild', svg: budget, alt: 'Energieflüsse zwischen Weltraum, Atmosphäre und Boden in Watt je Quadratmeter.', unterschrift: 'Der Strahlungshaushalt mit Atmosphäre, gerundete Jahresmittel nach dem Weltklimarat (IPCC, 2021). Links Sonnenlicht, rechts Wärme: 398 gibt der Boden ab, 342 kommen als Gegenstrahlung zurück, 103 tragen Verdunstung und warme Luft (blau) nach oben.' },
      'Oben gehen 100 W/m² als Licht und rund 240 W/m² als Wärmestrahlung hinaus, zusammen so viel, wie hereinkommt. Derzeit fehlt rund 1 W/m²: Die Erde nimmt etwas mehr auf, als sie abgibt, und erwärmt sich deshalb.',
    ] },
  ],
  versuche: [
    { titel: 'Die Solarkonstante am Schulort', frage: 'Wie viel Strahlungsleistung der Sonne kommt bei dir auf einem Quadratmeter an?',
      material: ['flache, außen mattschwarze Dose (zum Beispiel Fischdose)', 'klare Frischhaltefolie', 'Messzylinder', 'Wasser, etwas unter Lufttemperatur', 'digitales Thermometer', 'Styroporplatte', 'Stoppuhr', 'Lineal, Geodreieck und ein Stab für den Schatten', 'etwas schwarze Tinte'],
      sicherheit: 'Nie direkt in die Sonne schauen. An heißen Tagen Sonnenschutz tragen.',
      schritte: ['Miss den Durchmesser der Dose und berechne die Fläche der Wasseroberfläche.', 'Fülle eine gemessene Wassermenge mit einigen Tropfen Tinte ein, spanne die Folie darüber und stelle die Dose auf das Styropor.', 'Kühle das Wasser vorher so, dass es etwa 3 K unter der Lufttemperatur beginnt. Ende die Messung etwa 3 K darüber.', 'Miss bei wolkenlosem Himmel um die Mittagszeit die Temperatur jede Minute und rühre vorsichtig um.', 'Bestimme aus Stablänge und Schattenlänge den Höhenwinkel β der Sonne.', 'Berechne $\\frac{P}{A} = \\frac{c \\cdot m \\cdot \\Delta T}{t \\cdot A \\cdot \\sin\\beta}$ mit $c = 4{,}19$ kJ/(kg·K).'],
      beobachtung: 'Die Temperatur steigt ziemlich gleichmäßig. Die Ergebnisse liegen meist deutlich unter 1361 W/m², oft zwischen 500 und 900 W/m², und schwanken mit Dunst, Wind und Sorgfalt.',
      auswertung: ['Ein Teil des Lichts wird schon in der Atmosphäre zurückgeworfen und absorbiert, deshalb misst man am Boden höchstens etwa 1000 W/m² senkrecht zur Sonne. Weitere Verluste entstehen durch Reflexion an Folie und Dose, Wärmeabgabe und das Erwärmen der Dose selbst. Schätze ab, welcher Fehler am größten ist.'] },
    { titel: 'Schwarz und weiß in der Sonne', frage: 'Wie hängt die Erwärmung von der Farbe ab?',
      material: ['zwei gleiche Thermometer', 'je eine Tasche aus schwarzem und weißem Papier', 'Sonne oder eine starke Lampe', 'Uhr'],
      sicherheit: 'Eine Lampe wird heiß. Halte Abstand zum Papier.',
      schritte: ['Stecke jedes Thermometer in eine Papiertasche.', 'Lege beide nebeneinander gleich weit von der Lampe.', 'Lies 10 Minuten lang jede Minute ab.', 'Schalte die Lampe aus und miss weiter.'],
      beobachtung: 'Unter dem schwarzen Papier steigt die Temperatur schneller und höher, meist um einige Kelvin. Nach dem Ausschalten kühlt die schwarze Tasche auch etwas schneller ab, der Unterschied dabei ist aber klein.',
      auswertung: ['Schwarz absorbiert mehr sichtbares Licht, seine Albedo ist klein. Jede Tasche wird so warm, bis sie ebenso viel abgibt, wie sie aufnimmt.'] },
  ],
  merken: [
    { titel: 'Spektrum', text: 'Vom Radio über Infrarot, Licht und UV bis Gamma nimmt die Energie je Portion zu.' },
    { titel: 'Wechselwirkung', text: 'Strahlung wird reflektiert, absorbiert oder durchgelassen. Jeder Körper emittiert selbst.' },
    { titel: 'Stefan-Boltzmann', text: '$P/A = \\sigma T^4$ mit $T$ in Kelvin.' },
    { titel: 'Solarkonstante', text: '$S = 1361$ W/m². Auf die ganze Erde verteilt sind das im Mittel rund 340 W/m².' },
    { titel: 'Albedo', text: 'Anteil des reflektierten Lichts. Für die Erde etwa 0,30.' },
    { titel: 'Gleichgewicht', text: 'Die Temperatur bleibt gleich, wenn absorbierte und abgestrahlte Leistung gleich sind. Ohne Treibhausgase etwa −18 °C.' },
  ],
  uebungen: [
    { id: 'haushalt', titel: 'Strahlung und Bilanz', text: 'Spektrum, Absorption, Albedo',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne nach wachsender Energie je Portion.', folge: ['Radiowellen', 'Infrarot', 'sichtbares Licht', 'Ultraviolett', 'Röntgenstrahlung'], erkl: 'Mit der Frequenz wächst die Energie eines Lichtquants.' },
        { art: 'zuordnen', frage: 'Was passiert mit der Strahlung?', paare: [['Absorption', 'wird aufgenommen'], ['Reflexion', 'wird zurückgeworfen'], ['Transmission', 'geht hindurch'], ['Emission', 'wird ausgesendet']], erkl: 'Jeder Begriff beschreibt, was mit auftreffender Strahlung geschieht oder was ein Körper aussendet.' },
        f('Was gibt die Albedo an?', 'den reflektierten Anteil des Lichts', [['den absorbierten Anteil des Lichts', 'Der absorbierte Anteil ist 1 minus Albedo.'], ['die Temperatur einer Oberfläche', 'Die Albedo ist ein Anteil ohne Einheit.']], 'Weiße Flächen haben eine große Albedo, dunkle eine kleine.'),
        f('Welche Fläche hat die größte Albedo?', 'frischer Schnee', [['dunkler Wald', 'Wald absorbiert viel.'], ['offenes Meer', 'Wasser reflektiert bei hoher Sonne sehr wenig.'], ['schwarzer Asphalt', 'Dunkle Flächen reflektieren wenig.']], 'Frischer Schnee wirft bis zu etwa 90 % des Lichts zurück.'),
        f('Welche Strahlung gibt der Erdboden vor allem ab?', 'Infrarotstrahlung', [['sichtbares Licht', 'Nachts siehst du den Boden nicht leuchten.'], ['Ultraviolettstrahlung', 'Dafür ist er viel zu kalt.'], ['gar keine Strahlung', 'Jeder Körper strahlt.']], 'Bei Temperaturen um 15 °C liegt die Strahlung im Infraroten.'),
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Im Strahlungsgleichgewicht ist die {absorbierte} Leistung so groß wie die {abgestrahlte}. Dann bleibt die {Temperatur} gleich.', dazu: ['reflektierte', 'Masse'], erkl: 'Bei gleicher Aufnahme und Abgabe ändert sich die innere Energie nicht.' },
      ],
      mittel: [
        f('Warum wird im Mittel durch 4 geteilt: S/4?', 'Die Kugelfläche ist 4-mal die Querschnittsfläche', [['Nur ein Viertel des Lichts erreicht die Erde', 'S ist schon der Wert bei der Erde.'], ['Das Jahr hat vier verschiedene Jahreszeiten', 'Mit Jahreszeiten hat das nichts zu tun.'], ['Drei Viertel werden sofort zurückgeworfen', 'Die Albedo ist 0,30.']], 'Die Sonne trifft nur die Kreisscheibe $\\pi r^2$, abgestrahlt wird von der ganzen Kugel $4 \\pi r^2$.'),
        f('Die Kelvintemperatur eines Körpers verdoppelt sich. Er strahlt dann …', '16-mal so viel', [['doppelt so viel', 'Die Temperatur steht in der 4. Potenz.'], ['4-mal so viel', 'Es ist T⁴, nicht T².'], ['8-mal so viel', '2⁴ = 16.']], 'Die Strahlungsleistung wächst mit $T^4$, und $2^4 = 16$.'),
        f('Meereis schmilzt und offenes Wasser entsteht. Was folgt für diese Fläche?', 'Sie absorbiert mehr Strahlung', [['Sie reflektiert mehr Strahlung', 'Wasser ist dunkler als Eis.'], ['Sie absorbiert gleich viel wie zuvor', 'Die Albedo ändert sich stark.']], 'Wasser ist viel dunkler als Eis.'),
        f('Die Erde nimmt rund 1 W/m² mehr auf, als sie abgibt. Folge?', 'Vor allem die Ozeane erwärmen sich', [['Die Temperatur bleibt genau gleich', 'Dann müsste die Bilanz ausgeglichen sein.'], ['Die Sonne liefert bald weniger Energie', 'Die Bilanz der Erde ändert die Sonne nicht.']], 'Die Ozeane nehmen wegen ihrer Größe und Wärmekapazität den größten Teil auf.'),
        { art: 'sortieren', frage: 'Kurzwelliges Sonnenlicht oder langwellige Wärmestrahlung?', gruppen: { Sonnenlicht: ['wird an Wolken hell reflektiert', 'Maximum im sichtbaren Bereich'], Wärmestrahlung: ['sendet der Boden auch nachts aus', 'Maximum um 10 µm'] }, erkl: 'Die Sonne ist viel heißer als der Boden, deshalb strahlt sie bei kürzeren Wellenlängen.' },
        f('Im Winter fühlt sich eine klare Nacht oft kälter an als eine bewölkte. Warum?', 'Wolken strahlen Wärme zum Boden zurück', [['Wolken lassen die Kälte nicht herein', 'Kälte ist keine Strahlung.'], ['Wolken reflektieren nachts Sonnenlicht', 'Nachts kommt kein Sonnenlicht an.']], 'Ohne Wolken geht die Wärmestrahlung des Bodens weitgehend ins Weltall.'),
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, warum die Erde nicht immer heißer wird, obwohl ständig Sonnenlicht ankommt.', muster: 'Die Erde strahlt selbst Infrarot ab. Je wärmer sie ist, desto mehr, nämlich mit T⁴. Die Temperatur steigt nur so lange, bis abgestrahlte und absorbierte Leistung gleich sind.', punkte: ['Erde strahlt selbst ab', 'mehr bei höherer Temperatur', 'Gleichgewicht'], erkl: 'Ein Gleichgewicht stellt sich ein, weil die Abstrahlung mit der Temperatur sehr stark zunimmt.' },
        { art: 'offen', frage: 'Bei deiner Messung der Solarkonstanten kommt 700 W/m² heraus. Nenne drei Gründe für den Unterschied zu 1361 W/m².', muster: 'Reflexion und Absorption in der Atmosphäre, Reflexion an Folie und Dose, Wärmeverluste an die Umgebung, Erwärmung der Dose selbst, Dunst oder dünne Wolken.', punkte: ['Atmosphäre', 'Reflexion am Gerät', 'Wärmeverluste'], erkl: 'Die Solarkonstante gilt oberhalb der Atmosphäre und für eine Fläche senkrecht zur Sonne. Am Boden kommt weniger an.' },
        f('Zwei Planeten haben dieselbe Albedo. Planet B erhält die 16-fache Solarkonstante von A. Seine Gleichgewichtstemperatur in Kelvin ist …', 'doppelt so groß', [['16-mal so groß', 'T ist die vierte Wurzel aus der Leistung.'], ['4-mal so groß', 'Zieh die vierte Wurzel aus 16.'], ['genauso groß', 'Mehr Einstrahlung braucht mehr Abstrahlung.']], '$T$ wächst mit der vierten Wurzel der Einstrahlung.'),
        { art: 'offen', frage: 'Warum ist es im Sommer wärmer als im Winter, obwohl sich die Solarkonstante kaum ändert?', muster: 'Im Sommer steht die Sonne höher, dieselbe Strahlung verteilt sich auf weniger Bodenfläche, und die Tage sind länger. Die Ursache ist die geneigte Erdachse.', punkte: ['höherer Sonnenstand', 'längere Tage', 'geneigte Achse'], erkl: 'Entscheidend ist, wie steil die Strahlen auftreffen und wie lange sie scheinen, nicht wie nah die Sonne ist.' },
        { art: 'offen', frage: 'Jemand schlägt vor, alle Dächer weiß zu streichen, um die Erwärmung zu stoppen. Was kann das leisten und was nicht?', muster: 'Weiße Dächer haben eine größere Albedo, Häuser und Städte heizen sich weniger auf. Dächer sind aber nur ein winziger Teil der Erdoberfläche, die globale Albedo ändert sich kaum. Die Ursache, die Treibhausgase, bleibt.', punkte: ['örtlich kühler', 'kleiner Flächenanteil', 'Ursache bleibt'], erkl: 'Eine Maßnahme kann örtlich helfen und trotzdem die weltweite Bilanz kaum verändern.' },
        f('Warum setzt man im Stefan-Boltzmann-Gesetz nicht Grad Celsius ein?', 'Die Strahlung beginnt am absoluten Nullpunkt', [['Celsius ist eine ungenaue Einheit', 'Celsius ist genauso genau, hat aber einen anderen Nullpunkt.'], ['Kelvinschritte sind viel größer als Gradschritte', 'Ein Schritt von 1 K ist so groß wie 1 °C.']], 'Nur die absolute Temperatur hat bei null auch keine Strahlung.'),
      ] },
    { id: 'rechnen', titel: 'Mit Strahlung rechnen', text: 'Stefan-Boltzmann, Albedo, Gleichgewicht',
      leicht: [
        () => { const T = z.aus([250, 280, 300, 350, 400, 500]); const q = SIG * T ** 4; return { art: 'zahl', frage: `Wie viel Leistung strahlt ein schwarzer Körper bei ${T} K je Quadratmeter ab? (σ = 5,670·10⁻⁸ W/(m²·K⁴))`, sym: 'P/A', wert: q, einheit: 'W/m²', st: 0, fallen: [{ wert: SIG * T, hinweis: 'T wird mit 4 potenziert.' }, { wert: SIG * T * T, hinweis: 'Es ist T⁴, nicht T².' }], weg: [`$\\frac{P}{A} = \\sigma T^4 = 5{,}670 \\cdot 10^{-8} \\cdot ${T}^4\\,\\tfrac{\\text{W}}{\\text{m}^2} \\approx ${tz(q, 0)}\\,\\tfrac{\\text{W}}{\\text{m}^2}$`] }; },
        () => { const E = z.aus([200, 300, 400, 600, 800]), a = z.aus([0.1, 0.2, 0.4, 0.8]); return { art: 'zahl', frage: `Auf eine Fläche mit der Albedo ${de(a)} treffen ${E} W/m². Wie viel wird je Quadratmeter absorbiert?`, sym: 'q', wert: E * (1 - a), einheit: 'W/m²', fallen: [{ wert: E * a, hinweis: 'Das ist der reflektierte Anteil.' }], weg: [`$q = (1 - \\alpha) \\cdot E = ${tz(1 - a)} \\cdot ${E}\\,\\tfrac{\\text{W}}{\\text{m}^2} = ${tz(E * (1 - a))}\\,\\tfrac{\\text{W}}{\\text{m}^2}$`] }; },
      ],
      mittel: [
        () => { const q = z.aus([100, 200, 350, 500, 1000]); const T = (q / SIG) ** 0.25; return { art: 'zahl', frage: `Eine schwarze Platte strahlt je Quadratmeter ${q} W ab. Welche Temperatur in °C hat sie?`, sym: '\\vartheta', wert: T - 273.15, einheit: '°C', st: 0, tol: 0.03, fallen: [{ wert: T, hinweis: 'Das ist die Temperatur in Kelvin.' }], weg: [`$T = \\sqrt[4]{\\frac{P/A}{\\sigma}} = \\sqrt[4]{\\frac{${q}}{5{,}670 \\cdot 10^{-8}}}\\,\\text{K} \\approx ${tz(T, 1)}\\,\\text{K}$`, `$\\vartheta = ${tz(T, 1)} - 273{,}15 \\approx ${tz(T - 273.15, 0)}\\,^\\circ\\text{C}$`] }; },
        () => { const T = z.aus([300, 310]), A = z.aus([1.5, 1.8, 2]); const P = SIG * T ** 4 * A; return { art: 'zahl', frage: `Ein Körper mit ${de(A)} m² Oberfläche strahlt wie ein schwarzer Körper bei ${T} K. Welche Leistung gibt er durch Strahlung ab?`, sym: 'P', wert: P, einheit: 'W', st: 0, fallen: [{ wert: SIG * T ** 4, hinweis: 'Noch mit der Fläche multiplizieren.' }], weg: [`$P = \\sigma T^4 \\cdot A = 5{,}670 \\cdot 10^{-8} \\cdot ${T}^4 \\cdot ${tz(A)}\\,\\text{W} \\approx ${tz(P, 0)}\\,\\text{W}$`] }; },
        { art: 'zahl', frage: 'Ein 500 g Wasser fassendes schwarzes Gefäß mit 0,030 m² Fläche steht senkrecht zur Sonne. In 600 s steigt die Temperatur um 6,0 K. Welche Strahlungsleistung je m² wurde mindestens empfangen? (c = 4190 J/(kg·K))', sym: 'P/A', wert: 698, einheit: 'W/m²', st: 0, weg: ['$Q = c \\cdot m \\cdot \\Delta T = 4190 \\cdot 0{,}5 \\cdot 6\\,\\text{J} = 12\\,570\\,\\text{J}$', '$\\frac{P}{A} = \\frac{Q}{t \\cdot A} = \\frac{12\\,570}{600 \\cdot 0{,}030}\\,\\tfrac{\\text{W}}{\\text{m}^2} \\approx 698\\,\\tfrac{\\text{W}}{\\text{m}^2}$'] },
      ],
      schwer: [
        () => { const [name, S, a] = z.aus([['Mars', 586, 0.25], ['Venus', 2601, 0.76], ['Mond', 1361, 0.12], ['Merkur', 9083, 0.09]]); const T = (S * (1 - a) / 4 / SIG) ** 0.25; return { art: 'zahl', frage: `${name}: Solarkonstante ${S} W/m², Albedo ${de(a)}. Welche Gleichgewichtstemperatur in K ergibt sich ohne Treibhauseffekt?`, sym: 'T', wert: T, einheit: 'K', st: 0, tol: 0.01, fallen: [{ wert: (S * (1 - a) / SIG) ** 0.25, hinweis: 'Die Leistung verteilt sich auf die ganze Kugel: durch 4 teilen.' }, { wert: (S / 4 / SIG) ** 0.25, hinweis: 'Die Albedo fehlt.' }], weg: [`Absorbiert: $\\frac{${S}}{4} \\cdot (1 - ${tz(a)}) \\approx ${tz(S * (1 - a) / 4, 1)}\\,\\tfrac{\\text{W}}{\\text{m}^2}$`, `$T = \\sqrt[4]{\\frac{${tz(S * (1 - a) / 4, 1)}}{5{,}670 \\cdot 10^{-8}}}\\,\\text{K} \\approx ${tz(T, 0)}\\,\\text{K}$`] }; },
        () => { const a = z.aus([0.25, 0.29, 0.31, 0.35]); const T = (1361 * (1 - a) / 4 / SIG) ** 0.25; return { art: 'zahl', frage: `Angenommen, die Albedo der Erde wäre ${de(a)} statt 0,30. Welche Gleichgewichtstemperatur in K hätte die Erde dann ohne Treibhauseffekt? (S = 1361 W/m²)`, sym: 'T', wert: T, einheit: 'K', st: 1, tol: 0.004, fallen: [{ wert: (1361 * a / 4 / SIG) ** 0.25, hinweis: 'Absorbiert wird der Anteil 1 minus Albedo.' }], weg: [`$T = \\sqrt[4]{\\frac{1361 \\cdot (1 - ${tz(a)})}{4 \\cdot 5{,}670 \\cdot 10^{-8}}}\\,\\text{K} \\approx ${tz(T, 1)}\\,\\text{K}$`, 'Zum Vergleich: Bei 0,30 sind es etwa 255 K.'] }; },
        { art: 'zahl', frage: 'Die Sonne strahlt je Quadratmeter ihrer Oberfläche 63,2 MW ab. Wie heiß ist die Oberfläche in Kelvin, wenn man sie als schwarzen Körper betrachtet?', sym: 'T', wert: 5778, einheit: 'K', st: 0, tol: 0.01, weg: ['$T = \\sqrt[4]{\\frac{6{,}32 \\cdot 10^7}{5{,}670 \\cdot 10^{-8}}}\\,\\text{K} \\approx 5780\\,\\text{K}$'] },
      ] },
  ],
  quellen: [{ titel: 'IPCC, Sechster Sachstandsbericht, Arbeitsgruppe 1 (2021)', url: 'https://www.ipcc.ch/report/ar6/wg1/' }],
};

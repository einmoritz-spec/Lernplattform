import { z } from '../../gemeinsam/nawi/js/kern.js';

// Windrose: acht Richtungen, 0° = Norden, im Uhrzeigersinn
const R = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'];
const KURZ = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
const rose = (pfeil = null, namen = true) => ({ svg: `<svg viewBox="-40 0 440 240"><circle cx="180" cy="120" r="80" fill="none" stroke="var(--linie-stark)" stroke-width="2"/>${KURZ.map((k, i) => { const a = (i * Math.PI) / 4, x = Math.sin(a), y = -Math.cos(a); return `<line x1="180" y1="120" x2="${180 + 80 * x}" y2="${120 + 80 * y}" stroke="var(--linie-stark)" stroke-width="${i % 2 ? 1 : 2}"/>${namen ? `<text x="${180 + 100 * x}" y="${126 + 100 * y}" font-size="18" text-anchor="middle" fill="var(--text)">${k}</text>` : ''}`; }).join('')}${pfeil === null ? '' : `<line x1="180" y1="120" x2="${180 + 70 * Math.sin((pfeil * Math.PI) / 4)}" y2="${120 - 70 * Math.cos((pfeil * Math.PI) / 4)}" stroke="var(--z-blau)" stroke-width="7" stroke-linecap="round"/><circle cx="${180 + 70 * Math.sin((pfeil * Math.PI) / 4)}" cy="${120 - 70 * Math.cos((pfeil * Math.PI) / 4)}" r="10" fill="var(--z-blau)"/>`}</svg>`, alt: pfeil === null ? 'Windrose mit acht Himmelsrichtungen' : `Kreis mit Zeiger, ${pfeil * 45} Grad im Uhrzeigersinn von oben, oben ist Norden` });

export default {
  einstieg: 'Im dichten Nebel auf dem Meer sieht man weder Sonne noch Sterne. Eine kleine drehbare Nadel zeigt trotzdem, wo Norden ist.',
  abschnitte: [
    { titel: 'Der Kompass', teile: [
      'Ein **Kompass** enthält eine leicht drehbare **Magnetnadel**. Sie ist ein kleiner Dauermagnet. Ihr Nordpol, meist rot markiert, zeigt ungefähr nach Norden.',
      'Unter oder um die Nadel liegt die **Windrose** mit den Himmelsrichtungen: Norden, Osten, Süden und Westen, im Uhrzeigersinn. Dazwischen liegen Nordosten, Südosten, Südwesten und Nordwesten.',
      { art: 'bild', src: 'bilder/kompass.webp', breit: 560, alt: 'Alter runder Kompass aus Holz mit farbiger Windrose, daneben sein Deckel.',
        unterschrift: 'Ein alter Taschenkompass: Unter dem Glas siehst du die Windrose mit den Himmelsrichtungen.',
        quelle: { titel: '5 BUSSOLA GIUSEPPE CIMATO', urheber: 'Domenico mazzù', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:5_BUSSOLA_GIUSEPPE_CIMATO.jpg', aenderung: 'verkleinert' } },
      { art: 'bild', ...rose(), unterschrift: 'Windrose mit acht Richtungen' },
      { art: 'liste', nummern: true, punkte: ['Halte den Kompass waagerecht und fern von Eisen und Magneten.', 'Warte, bis die Nadel ruhig steht.', 'Drehe das Gehäuse, bis das N der Windrose unter der roten Spitze liegt. Das nennt man **einnorden**.', 'Lies ab, in welcher Richtung dein Ziel liegt.'] },
    ] },
    { titel: 'Die Erde ist ein Magnet', teile: [
      'Die Nadel dreht sich, weil die Erde selbst ein **Magnetfeld** hat. Es sieht ungefähr so aus, als steckte ein riesiger, etwas schräger Stabmagnet in ihr. In Wirklichkeit entsteht es durch strömendes flüssiges Eisen tief im Erdinneren.',
      'Ungleiche Pole ziehen sich an. Der Nordpol der Nadel zeigt nach Norden, also liegt dort im Norden ein **magnetischer Südpol**. Im Süden liegt ein magnetischer Nordpol.',
      { art: 'merke', text: 'Beim geografischen Nordpol der Erde liegt ein magnetischer Südpol.' },
      { art: 'modul', laden: () => import('../module/kompass-erde.js'), titel: 'Die Nadel rund um die Erde', text: 'Setze die Nadel an verschiedene Orte und blende den Modellmagneten aus und ein. Beachte, wie steil sie in der Nähe der Pole steht.' },
      'Die **geografischen Pole** sind die Stellen, um die sich die Erde dreht. Die **magnetischen Pole** liegen ein Stück daneben und wandern langsam, zurzeit der im Norden einige Dutzend Kilometer im Jahr. Deshalb zeigt die Nadel nicht genau zum geografischen Nordpol. Diese Abweichung heißt **Missweisung**. In Deutschland beträgt sie zurzeit nur wenige Grad, auf Wanderkarten ist sie oft angegeben.',
      { art: 'modell', id: 'erde-mond', stand: { magnet: true }, titel: 'Das Magnetfeld der Erde in 3D' },
      'Das Magnetfeld schützt uns auch: Es lenkt die meisten Teilchen ab, die von der Sonne kommen. Manche gelangen nahe den Polen in die Lufthülle und lassen sie als **Polarlicht** leuchten. Zugvögel und Meeresschildkröten können das Erdfeld zur Orientierung nutzen.',
    ] },
    { titel: 'Störungen erkennen', teile: [
      'Das Magnetfeld der Erde ist schwach. Ein Magnet oder ein Stück Eisen in der Nähe kann die Nadel leicht ablenken. Störer sind zum Beispiel Lautsprecher, Kopfhörer, Magnetverschlüsse, Autos, Geländer aus Stahl und Leitungen mit starkem Gleichstrom, etwa bei der Straßenbahn.',
      { art: 'modul', laden: () => import('../module/kompass-stoerung.js'), titel: 'Wie nah darf ein Magnet sein?', text: 'Schiebe den Gegenstand näher an den Kompass. Ab welchem Abstand ist der Fehler kleiner als 5 Grad? Die Stärken sind Beispielwerte.' },
      'So vermeidest du Fehler: Geh ein paar Schritte weg von Metall und Geräten, halte den Kompass waagerecht und miss an zwei Stellen. Zeigen beide dasselbe, kannst du dem Ergebnis trauen.',
    ] },
    { titel: 'Früher und heute', teile: [
      'In China nutzte man magnetisierte Nadeln schon vor rund tausend Jahren zur Orientierung. In Europa ist der Kompass seit etwa 1200 bekannt. Seeleute konnten nun auch bei bedecktem Himmel ihren Kurs halten. Das half beim Handel und bei den großen Entdeckungsfahrten. Der Engländer William Gilbert erklärte um 1600, dass die Erde selbst ein großer Magnet ist.',
      'Heute steckt in vielen Smartphones ein winziger **Magnetfeldsensor**, den eine Kompass-App ausliest. Zusammen mit dem Lagesensor zeigt sie Norden an. Die **Satellitenortung** (zum Beispiel GPS) bestimmt dagegen den Ort, nicht die Blickrichtung im Stand.',
      { art: 'tabelle', kopf: ['', 'Kompass', 'Kompass-App'], zeilen: [['braucht Strom', 'nein', 'ja'], ['Störung durch Magnete und Eisen', 'ja', 'ja, auch durch Teile der Hülle'], ['vor Gebrauch', 'waagerecht halten', 'oft kalibrieren, etwa durch Bewegen in einer Acht'], ['Vorteil', 'immer bereit, robust', 'zeigt Gradzahl, kann Missweisung einrechnen']] },
      'Für deine Recherche zur Geschichte des Kompasses: Nutze mindestens zwei verlässliche Quellen, etwa ein Museum oder ein Lexikon, und notiere sie.',
    ] },
  ],
  versuche: [
    { titel: 'Kompass aus einer Nadel', frage: 'Kann man selbst einen Kompass bauen?',
      material: ['Nähnadel aus Stahl', 'Magnet', 'dünne Korkscheibe', 'Schüssel aus Kunststoff oder Glas mit Wasser', 'Klebeband', 'gekaufter Kompass zum Vergleich'],
      sicherheit: 'Vorsicht mit der spitzen Nadel.',
      schritte: ['Streiche 30-mal mit dem Südpol eines Magneten vom Öhr zur Spitze über die Nadel.', 'Klebe die Nadel auf die Korkscheibe.', 'Lege den Kork auf das Wasser, fern von Magnet, Metalltisch und Handy.', 'Drehe die Nadel mit dem Finger weg und warte.', 'Vergleiche mit dem Kompass.'],
      beobachtung: 'Die Nadel dreht sich immer wieder in dieselbe Richtung, ungefähr von Norden nach Süden. Die Spitze zeigt nach Norden.',
      auswertung: ['Die Nadel ist magnetisiert und richtet sich im Erdmagnetfeld aus. Beim Streichen mit dem Südpol bis zur Spitze entsteht an der Spitze ein Nordpol, am Öhr ein Südpol.'],
    },
    { titel: 'Störquellen aufspüren', frage: 'Welche Gegenstände lenken den Kompass ab?',
      material: ['Kompass', 'Lineal', 'Schere, Kopfhörer, Holzstück, Trinkglas, Smartphone', 'Tabelle'],
      sicherheit: 'Bringe keine starken Magnete an Smartphone oder Uhren.',
      schritte: ['Lege den Kompass auf einen Holztisch und warte, bis die Nadel ruht.', 'Nähere jeden Gegenstand langsam von der Seite, also aus Osten oder Westen.', 'Miss den Abstand, bei dem sich die Nadel zum ersten Mal bewegt.', 'Schreibe die Werte in die Tabelle.'],
      beobachtung: 'Holz und Glas bewirken nichts. Schere, Kopfhörer und Smartphone lenken die Nadel ab, die Gegenstände mit Magneten schon aus größerem Abstand.',
      auswertung: ['Alles, was selbst magnetisch ist oder Eisen enthält, stört. Im Gelände hält man davon Abstand.'] },
  ],
  merken: [
    { titel: 'Kompass', text: 'Eine drehbare Magnetnadel, deren Nordpol ungefähr nach Norden zeigt.' },
    { titel: 'Erdmagnetfeld', text: 'Die Erde wirkt wie ein großer Magnet. Beim geografischen Nordpol liegt ein magnetischer Südpol.' },
    { titel: 'Missweisung', text: 'Magnetische und geografische Pole fallen nicht zusammen, darum weicht die Nadel etwas ab.' },
    { titel: 'Störungen', text: 'Magnete, Eisen und elektrische Geräte lenken die Nadel ab. Halte Abstand.' },
  ],
  uebungen: [
    { id: 'erde', titel: 'Magnet Erde', text: 'Pole, Nadel, Störungen',
      leicht: [
        { frage: 'Wohin zeigt der Nordpol einer Kompassnadel ungefähr?', richtig: 'nach Norden', falsch: ['nach Süden', 'zur Sonne', 'immer nach oben'] },
        { frage: 'Welcher Magnetpol liegt beim geografischen Nordpol der Erde?', richtig: 'ein magnetischer Südpol', falsch: ['ein magnetischer Nordpol', 'gar kein Pol'], warum: { 'ein magnetischer Nordpol': 'Dann würde er den Nordpol der Nadel abstoßen.' } },
        { art: 'sortieren', frage: 'Was stört den Kompass, was nicht?', gruppen: { stört: ['Lautsprecher', 'Stahlgeländer', 'Magnetverschluss'], 'stört nicht': ['Holzbank', 'Trinkglas', 'Papierkarte'] } },
        { frage: 'Was ist die Kompassnadel?', richtig: 'ein kleiner Dauermagnet', falsch: ['ein Stück Kupfer', 'ein kleiner Kreisel'] },
        { frage: 'Wer erklärte um 1600, dass die Erde ein großer Magnet ist?', richtig: 'William Gilbert', falsch: ['Christoph Kolumbus', 'Isaac Newton'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Die Abweichung der Nadel von der Richtung zum geografischen Nordpol heißt {Missweisung}.', dazu: ['Einnorden', 'Windrose'] },
      ],
      mittel: [
        { frage: 'Warum zeigt der Kompass nicht ganz genau zum geografischen Nordpol?', richtig: 'Magnetischer und geografischer Pol liegen nicht an derselben Stelle.', falsch: ['Die Erde dreht die Nadel mit.', 'Die Nadel ist immer verbogen.'] },
        { frage: 'Eine Kompass-App zeigt in der Handyhülle mit Magnetverschluss seltsame Werte. Was tust du?', richtig: 'Hülle abnehmen und die App neu kalibrieren', falsch: ['das Handy kräftig schütteln und der App glauben', 'den Magnetverschluss näher an das Handy drücken'] },
        { frage: 'Du hast in der Stadt neben einem Auto gemessen. Wie prüfst du das Ergebnis?', richtig: 'ein paar Schritte weggehen und noch einmal messen', falsch: ['den Kompass näher ans Auto halten', 'den Kompass senkrecht halten'] },
        { art: 'offen', frage: 'Warum war der Kompass für die Seefahrt so wichtig?', muster: 'Mit ihm fand man die Richtung auch nachts, bei Wolken und Nebel und ohne Küste in Sicht. So konnten Schiffe weite Strecken fahren, für Handel und Entdeckungen.', punkte: ['Richtung ohne Sonne und Sterne', 'weite Fahrten', 'Handel oder Entdeckungen'] },
        { art: 'offen', frage: 'Nenne je einen Vorteil des Kompasses und der Kompass-App.', muster: 'Der Kompass braucht keinen Strom und ist robust. Die App ist immer im Handy dabei, zeigt Grad an und kann die Missweisung einrechnen.', punkte: ['Vorteil Kompass', 'Vorteil App'] },
        { frage: 'Wo steht eine frei drehbare Magnetnadel fast senkrecht?', richtig: 'in der Nähe eines Magnetpols', falsch: ['am Äquator', 'nirgends'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, warum es beim geografischen Nordpol einen magnetischen Südpol geben muss.', muster: 'Der Nordpol der Nadel zeigt nach Norden, er wird also von dort angezogen. Angezogen wird nur der ungleiche Pol. Deshalb liegt im Norden ein magnetischer Südpol.', punkte: ['Nordpol der Nadel zeigt nach Norden', 'ungleiche Pole ziehen sich an', 'also Südpol im Norden'] },
        { frage: 'Die Feldlinien der Erde: In welche Richtung laufen sie außerhalb der Erde?', richtig: 'vom Süden nach Norden', falsch: ['vom Norden nach Süden', 'von West nach Ost'], tipp: 'Feldlinien laufen vom magnetischen Nordpol zum magnetischen Südpol.' },
        { frage: 'Ein Magnet liegt östlich vom Kompass, mit seinem Nordpol zum Kompass. Wohin wird die Nordspitze der Nadel gedreht?', richtig: 'nach Westen', falsch: ['nach Osten', 'Sie bleibt genau nach Norden.'], erkl: 'Der Nordpol des Magneten stößt den Nordpol der Nadel ab.' },
        { art: 'offen', frage: 'Eine Wandergruppe läuft nach Kompass und kommt ganz woanders an. Nenne drei mögliche Ursachen.', muster: 'Der Kompass lag neben einem Magneten oder Metall, er wurde schief gehalten, sodass die Nadel klemmte, oder er wurde nicht eingenordet. Auch die Missweisung kann bei langen Strecken etwas ausmachen.', punkte: ['Störquelle', 'falsche Haltung oder nicht gewartet', 'nicht eingenordet oder Missweisung'] },
      ] },
    { id: 'richtung', titel: 'Himmelsrichtungen', text: 'Ablesen und drehen',
      leicht: [
        () => { const i = z.ganz(0, 7); return { frage: 'Oben ist Norden. Wohin zeigt der Zeiger?', bild: rose(i, false), richtig: R[i], falsch: [R[(i + 2) % 8], R[(i + 4) % 8], R[(i + 6) % 8]] }; },
        { art: 'reihenfolge', frage: 'Ordne im Uhrzeigersinn, beginnend bei Norden.', folge: ['Norden', 'Osten', 'Süden', 'Westen'] },
        { frage: 'Was liegt genau gegenüber von Osten?', richtig: 'Westen', falsch: ['Norden', 'Süden'] },
        { frage: 'Wo geht die Sonne ungefähr auf?', richtig: 'im Osten', falsch: ['im Westen', 'im Norden'] },
      ],
      mittel: [
        () => { const i = z.ganz(0, 7), d = z.aus([2, 4, 6]); const n = (i + d) % 8; const t = d === 2 ? 'um 90° nach rechts' : d === 6 ? 'um 90° nach links' : 'um 180°'; return { frage: `Du schaust nach ${R[i]} und drehst dich ${t}. Wohin schaust du jetzt?`, richtig: R[n], falsch: [R[(n + 4) % 8], R[(n + 2) % 8], R[i]].filter((x, k, l) => x !== R[n] && l.indexOf(x) === k) }; },
        () => { const i = z.ganz(1, 7); return { art: 'zahl', frage: `Norden ist 0°, Osten 90°, im Uhrzeigersinn weiter. Wie viel Grad hat ${R[i]}?`, wert: i * 45, einheit: '°', tol: 0.001, fallen: i === 4 ? [] : [{ wert: 360 - i * 45, hinweis: 'Gezählt wird im Uhrzeigersinn, also rechtsherum.' }], weg: [`Von einer der acht Richtungen zur nächsten sind es 45°.`, `${R[i]} ist die ${i}. Richtung nach Norden: $${i} \\cdot 45° = ${i * 45}°$`] }; },
        { frage: 'Die rote Nadelspitze steht über dem W der Windrose. Was tust du zum Einnorden?', richtig: 'das Gehäuse drehen, bis das N unter der roten Spitze liegt', falsch: ['die Nadel mit dem Finger auf N schieben', 'nichts, dann ist Westen Norden'] },
      ],
      schwer: [
        () => { const i = z.ganz(0, 3) * 2, a = z.aus([2, 6]), b = z.aus([2, 4, 6]); const n = (i + a + b) % 8; const t = (d) => (d === 2 ? '90° nach rechts' : d === 6 ? '90° nach links' : 'eine halbe Drehung'); return { frage: `Du gehst nach ${R[i]}, biegst ${t(a)} ab und später noch einmal: ${t(b)}. In welche Richtung gehst du nun?`, richtig: R[n], falsch: [R[(n + 2) % 8], R[(n + 4) % 8], R[(n + 6) % 8]] }; },
        { art: 'offen', frage: 'Es ist Mittag, du hast keinen Kompass, aber die Sonne scheint. Wie findest du in Deutschland Norden? Schau nie direkt in die Sonne.', muster: 'Mittags steht die Sonne ungefähr im Süden. Mein Schatten zeigt dann ungefähr nach Norden. Während der Sommerzeit ist dieser Zeitpunkt erst gegen 13 Uhr.', punkte: ['Sonne mittags im Süden', 'Schatten zeigt nach Norden'] },
        { frage: 'Du gehst 100 m nach Norden, 100 m nach Osten und 100 m nach Süden. Wohin musst du, um zum Start zu kommen?', richtig: 'nach Westen', falsch: ['nach Osten', 'nach Norden', 'nach Süden'] },
      ] },
  ],
};

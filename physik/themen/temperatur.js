import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// Skala eines Flüssigkeitsthermometers zum Ablesen (−20 bis 50 °C)
const thermo = (T) => {
  const Y = (v) => 190 - (v + 20) * 2.4;
  let s = '';
  for (let v = -20; v <= 50; v += 2) s += `<line x1="180" y1="${Y(v)}" x2="${v % 10 ? 188 : 196}" y2="${Y(v)}" stroke="var(--text)" stroke-width="${v % 10 ? 1 : 2}"/>${v % 10 ? '' : `<text x="204" y="${Y(v) + 5}" font-size="14" fill="var(--text)">${de(v)}</text>`}`;
  return { svg: `<svg viewBox="0 0 360 232"><rect x="164" y="${Y(54)}" width="12" height="${206 - Y(54)}" rx="6" fill="var(--flaeche)" stroke="var(--linie-stark)" stroke-width="1.5"/><rect x="167" y="${Y(T)}" width="6" height="${204 - Y(T)}" fill="var(--z-rot)"/><circle cx="170" cy="212" r="14" fill="var(--z-rot)"/>${s}<text x="140" y="24" font-size="14" text-anchor="end" fill="var(--text)">°C</text></svg>`, alt: 'Ausschnitt eines Thermometers mit Skala in Schritten von 2 Grad' };
};
// Temperaturverlauf als Diagramm: punkte [[min, °C]]
const verlauf = (p, alt) => {
  const X = (t) => 46 + t * 29, Y = (v) => 190 - v * 1.6;
  let s = '';
  for (let v = 0; v <= 100; v += 20) s += `<line x1="46" y1="${Y(v)}" x2="336" y2="${Y(v)}" stroke="var(--linie-stark)" stroke-width="0.6"/><text x="40" y="${Y(v) + 5}" font-size="13" text-anchor="end" fill="var(--text)">${v}</text>`;
  for (let t = 0; t <= 10; t += 2) s += `<text x="${X(t)}" y="208" font-size="13" text-anchor="middle" fill="var(--text)">${t}</text>`;
  return { svg: `<svg viewBox="0 0 360 232">${s}<polyline points="${p.map(([t, v]) => `${X(t)},${Y(v)}`).join(' ')}" fill="none" stroke="var(--z-rot)" stroke-width="3"/>${p.map(([t, v]) => `<circle cx="${X(t)}" cy="${Y(v)}" r="4" fill="var(--z-rot)"/>`).join('')}<text x="8" y="14" font-size="13" fill="var(--text)">Temperatur in °C</text><text x="336" y="227" font-size="13" text-anchor="end" fill="var(--text)">Zeit in min</text></svg>`, alt };
};

const aufbau = `<svg viewBox="0 0 360 250"><rect x="171" y="14" width="18" height="190" rx="9" fill="var(--flaeche)" stroke="var(--text)" stroke-width="2"/><circle cx="180" cy="214" r="24" fill="var(--z-rot)" stroke="var(--text)" stroke-width="2"/><rect x="177" y="100" width="6" height="96" fill="var(--z-rot)"/><line x1="177" y1="26" x2="177" y2="100" stroke="var(--grau)" stroke-width="1"/><line x1="183" y1="26" x2="183" y2="100" stroke="var(--grau)" stroke-width="1"/>${[40, 60, 80, 100, 120, 140, 160].map((y) => `<line x1="189" y1="${y}" x2="201" y2="${y}" stroke="var(--text)" stroke-width="1.5"/>`).join('')}</svg>`;

export default {
  einstieg: 'Im Schwimmbad kommt dir das Becken nach der heißen Dusche kalt vor, nach der kalten Dusche warm. Dein Gefühl für warm und kalt täuscht leicht, deshalb misst man die Temperatur.',
  abschnitte: [
    { titel: 'Fühlen und messen', teile: [
      'Deine Haut merkt nicht, wie warm ein Körper genau ist. Sie spürt vor allem, ob sie gerade Wärme bekommt oder abgibt. Deshalb fühlt sich im selben Zimmer Metall kälter an als Holz, obwohl beide gleich warm sind.',
      'Wie warm oder kalt ein Körper ist, gibt die **Temperatur** an. Man misst sie mit einem **Thermometer**.',
      'Das **Flüssigkeitsthermometer** hat unten ein Vorratsgefäß mit einer gefärbten Flüssigkeit, oft Alkohol, darüber ein sehr dünnes Rohr (**Steigrohr**) und eine **Skala**. Wird die Flüssigkeit wärmer, dehnt sie sich aus und steigt im Rohr. Weil das Rohr so dünn ist, sieht man schon eine kleine Änderung des Volumens deutlich.',
      { art: 'bild', svg: aufbau, alt: 'Schema eines Flüssigkeitsthermometers: unten ein gefülltes Vorratsgefäß, darüber das dünne Steigrohr, rechts die Skala', unterschrift: 'Schema: Vorratsgefäß, Steigrohr und Skala' },
      { art: 'liste', nummern: true, punkte: ['Wähle ein Thermometer, dessen Messbereich passt. Ein Fieberthermometer darf nicht in kochendes Wasser.', 'Tauche das Vorratsgefäß ganz in den Stoff. Es soll Boden und Wand nicht berühren.', 'Warte, bis sich die Anzeige nicht mehr ändert.', 'Lies ab, während das Thermometer noch im Stoff ist. Schaue dabei waagerecht auf das Ende der Flüssigkeit.'] },
      { art: 'tabelle', kopf: ['Thermometer', 'Messbereich etwa', 'geeignet für'], zeilen: [['Fieberthermometer', '32 °C bis 43 °C', 'Körpertemperatur'], ['Zimmerthermometer', '−20 °C bis 50 °C', 'Raum und Wetter'], ['Laborthermometer', '−10 °C bis 110 °C', 'Wasser im Versuch'], ['Bratenthermometer', 'bis über 100 °C', 'Speisen im Ofen']] },
      { art: 'merke', titel: 'Gesund bleiben', text: 'Verlass dich bei Hitze, Kälte und Fieber nicht nur auf dein Gefühl. Miss die Temperatur. Prüfe Badewasser für kleine Kinder mit einem Thermometer. Bei Hitze viel trinken und Schatten suchen, bei Kälte mehrere Schichten anziehen.' },
    ] },
    { titel: 'Drei Skalen: Celsius, Kelvin, Fahrenheit', teile: [
      'Bei uns misst man in **Grad Celsius** (°C). Auf dieser Skala schmilzt Eis bei 0 °C und Wasser siedet bei 100 °C, jeweils bei normalem Luftdruck. Dazwischen liegen 100 gleich große Schritte.',
      'Kälter als etwa −273 °C kann nichts werden. Diese Grenze heißt **absoluter Nullpunkt**. Die **Kelvin-Skala** beginnt dort mit 0 K. Ihre Schritte sind genauso groß wie bei Celsius. Du rechnest: Temperatur in K = Temperatur in °C + 273.',
      'In den USA ist die **Fahrenheit-Skala** (°F) üblich. Dort schmilzt Eis bei 32 °F und Wasser siedet bei 212 °F.',
      { art: 'tabelle', kopf: ['', 'Celsius', 'Kelvin', 'Fahrenheit'], zeilen: [['absoluter Nullpunkt', '−273 °C', '0 K', '−459 °F'], ['Eis schmilzt', '0 °C', '273 K', '32 °F'], ['warmer Sommertag', '30 °C', '303 K', '86 °F'], ['dein Körper', '37 °C', '310 K', 'etwa 99 °F'], ['Wasser siedet', '100 °C', '373 K', '212 °F']] },
    ] },
    { titel: 'Teilchen und Ausdehnung', teile: [
      'Alle Stoffe bestehen aus winzigen Teilchen, die sich ständig bewegen. **Je höher die Temperatur, desto schneller und heftiger bewegen sich die Teilchen.**',
      'Bewegen sich die Teilchen heftiger, brauchen sie mehr Platz. Die Abstände zwischen ihnen werden größer. Deshalb dehnen sich die meisten Körper beim Erwärmen aus: Ihre **Länge** und ihr **Volumen** nehmen zu. Beim Abkühlen ziehen sie sich wieder zusammen.',
      { art: 'irrtum', falsch: 'Beim Erwärmen werden die Teilchen selbst größer.', richtig: 'Die Teilchen bleiben gleich groß. Nur ihre Abstände werden größer.' },
      { art: 'modul', laden: () => import('../module/temperatur-ausdehnung.js'), titel: 'Wie viel länger wird eine Stange?', text: 'Erwärme die Stange. Vergleiche dann Stahl und Aluminium und mache die Stange länger.' },
      'Die Änderung ist klein, aber mit großer Kraft verbunden. Brücken haben deshalb **Dehnungsfugen**, also Lücken, in die sich die Teile hinein ausdehnen können. Stromleitungen hängen im Sommer stärker durch als im Winter.',
      { art: 'bild', src: 'bilder/temperatur.webp', breit: 260, alt: 'Fahrbahnübergang aus zwei ineinandergreifenden Stahlkämmen auf einer Brücke.',
        unterschrift: 'Dehnungsfuge der Rheinbrücke bei Breisach: Die Stahlzähne greifen ineinander und lassen der Brücke Platz, sich im Sommer auszudehnen.',
        quelle: { titel: 'Dehnungsfuge', urheber: 'CrazyD', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Dehnungsfuge.jpg', aenderung: 'verkleinert' } },
      'Ein **Bimetall** besteht aus zwei fest verbundenen Streifen aus verschiedenen Metallen. Sie dehnen sich verschieden stark aus, darum biegt sich der Streifen beim Erwärmen. So können Schalter in manchen Bügeleisen den Strom ein- und ausschalten.',
      'Auch Flüssigkeiten und Gase dehnen sich aus, Gase besonders stark. Deshalb wird eine Flasche nie bis zum Rand gefüllt.',
    ] },
    { titel: 'Fest, flüssig, gasförmig', teile: [
      'Stoffe können **fest**, **flüssig** oder **gasförmig** sein. Das sind die **Aggregatzustände**. Beim **Schmelzen** wird ein Stoff flüssig, beim **Erstarren** wieder fest. Beim **Verdampfen** wird er gasförmig, beim **Kondensieren** wieder flüssig.',
      'Jeder Stoff hat seine eigene **Schmelztemperatur** und **Siedetemperatur**. Liegt die Temperatur darunter, dazwischen oder darüber, weißt du, in welchem Zustand er ist.',
      { art: 'tabelle', kopf: ['Stoff', 'schmilzt bei', 'siedet bei'], zeilen: [['Stickstoff', '−210 °C', '−196 °C'], ['Alkohol (Ethanol)', '−114 °C', '78 °C'], ['Quecksilber', '−39 °C', '357 °C'], ['Wasser', '0 °C', '100 °C'], ['Blei', '327 °C', '1749 °C'], ['Eisen', '1538 °C', 'etwa 2860 °C']], titel: 'bei normalem Luftdruck' },
      { art: 'modul', laden: () => import('../module/temperatur-teilchen.js'), titel: 'Teilchen bei verschiedenen Temperaturen', text: 'Ändere die Temperatur und beobachte die Teilchen. Finde eine Temperatur, bei der Wasser flüssig, Alkohol aber gasförmig ist.' },
      { art: 'beispiel', aufgabe: 'In welchem Zustand ist Alkohol bei 90 °C?', schritte: ['Alkohol schmilzt bei −114 °C und siedet bei 78 °C.', '90 °C liegt über der Siedetemperatur.', 'Alkohol ist dann gasförmig.'] },
    ] },
    { titel: 'Die Anomalie des Wassers', teile: [
      'Wasser macht eine Ausnahme. Kühlst du es ab, zieht es sich zunächst zusammen, aber nur bis **4 °C**. Kühlst du weiter, dehnt es sich wieder aus. Beim Gefrieren dehnt es sich noch einmal stark aus, um etwa ein Elftel. Dieses besondere Verhalten heißt **Anomalie des Wassers**.',
      { art: 'tabelle', titel: 'So viel Platz braucht 1 kg Wasser', kopf: ['Zustand', 'Volumen'], zeilen: [['Wasser von 10 °C', '1000,3 cm³'], ['Wasser von 4 °C', '1000,0 cm³'], ['Wasser von 0 °C', '1000,2 cm³'], ['Eis von 0 °C', 'etwa 1091 cm³']] },
      'Bei 4 °C braucht Wasser am wenigsten Platz. Dann ist es am schwersten für seine Größe und sinkt nach unten. Eis schwimmt oben.',
      { art: 'modul', laden: () => import('../module/temperatur-see.js'), titel: 'Ein tiefer See im Winter', text: 'Senke die Lufttemperatur langsam von Sommer auf Frost. Achte auf die Temperatur am Grund.' },
      'Das hat große Bedeutung. Ein tiefer See friert von oben zu, und das Eis hält die Kälte zum Teil ab. Unten bleibt das Wasser bei etwa 4 °C, sodass Fische überleben. Gefrierendes Wasser kann aber auch Schaden anrichten: Es sprengt Wasserleitungen und Flaschen und vergrößert Risse in Straßen und Felsen.',
    ] },
  ],
  versuche: [
    { titel: 'Täuscht dein Gefühl?', frage: 'Fühlt sich dasselbe Wasser für beide Hände gleich an?',
      material: ['drei Schüsseln', 'kaltes, lauwarmes und gut warmes Leitungswasser', 'Thermometer', 'Handtuch'],
      sicherheit: 'Das warme Wasser darf höchstens 40 °C haben. Prüfe es vorher mit dem Thermometer.',
      schritte: ['Fülle links kaltes, in die Mitte lauwarmes und rechts warmes Wasser ein.', 'Halte eine Hand ins kalte, die andere ins warme Wasser und warte eine Minute.', 'Tauche dann beide Hände gleichzeitig in die mittlere Schüssel.', 'Miss die Temperatur in allen drei Schüsseln.'],
      beobachtung: 'Der Hand aus dem kalten Wasser kommt das lauwarme Wasser warm vor, der anderen Hand kommt es kühl vor.',
      auswertung: ['Die Temperatur in der Mitte ist für beide Hände dieselbe. Die eine Hand nimmt dort Wärme auf, die andere gibt Wärme ab. Deshalb eignet sich die Haut nicht zum Messen.'] },
    { titel: 'Temperatur beim Abkühlen messen', frage: 'Wie ändert sich die Temperatur von heißem Wasser mit der Zeit?',
      material: ['Tasse', 'heißes Wasser', 'Thermometer bis 100 °C oder ein Temperaturfühler mit App', 'Uhr', 'kariertes Papier'],
      sicherheit: 'Heißes Wasser verbrüht. Lass eine erwachsene Person eingießen und stelle die Tasse sicher auf den Tisch. Halte sie fest, wenn das Thermometer darin steht.',
      schritte: ['Lege eine Tabelle mit den Spalten Zeit und Temperatur an.', 'Miss die Zimmertemperatur.', 'Stelle das Thermometer in das heiße Wasser und lies alle 2 Minuten ab, 20 Minuten lang.', 'Zeichne ein Diagramm: Zeit nach rechts, Temperatur nach oben. Mit einem Temperaturfühler kann das auch eine App oder ein Tabellenprogramm.'],
      beobachtung: 'Die Temperatur sinkt am Anfang schnell, später immer langsamer. Die Kurve wird flacher.',
      auswertung: ['Je größer der Unterschied zur Zimmertemperatur ist, desto schneller kühlt das Wasser ab. Es wird nicht kälter als das Zimmer, außer ein wenig durch Verdunsten.'] },
    { titel: 'Die Flasche im Eisfach', frage: 'Was macht Wasser beim Gefrieren?',
      material: ['kleine Plastikflasche mit Deckel', 'Wasser', 'wasserfester Stift', 'Gefrierfach'],
      sicherheit: 'Nimm keine Glasflasche, sie kann platzen und Scherben bilden.',
      schritte: ['Fülle die Flasche etwa bis vier Fünftel.', 'Markiere den Wasserstand und schraube den Deckel locker auf.', 'Stelle die Flasche aufrecht über Nacht ins Gefrierfach.', 'Vergleiche den Stand des Eises mit der Markierung.'],
      beobachtung: 'Das Eis reicht deutlich über die Markierung. Oft ist es in der Mitte nach oben gewölbt.',
      auswertung: ['Beim Gefrieren vergrößert Wasser sein Volumen. In einer randvollen, fest verschlossenen Flasche hätte das Eis keinen Platz.'] },
  ],
  merken: [
    { titel: 'Temperatur', text: 'Sie gibt an, wie warm oder kalt ein Körper ist, und wird mit dem Thermometer gemessen. Das Gefühl ist dafür nicht zuverlässig.' },
    { titel: 'Skalen', text: 'Celsius: Eis schmilzt bei 0 °C, Wasser siedet bei 100 °C. Kelvin = Celsius + 273. In Fahrenheit sind es 32 °F und 212 °F.' },
    { titel: 'Teilchen', text: 'Je höher die Temperatur, desto heftiger bewegen sich die Teilchen.' },
    { titel: 'Ausdehnung', text: 'Die meisten Körper werden beim Erwärmen länger und größer, beim Abkühlen kleiner.' },
    { titel: 'Aggregatzustände', text: 'Unter der Schmelztemperatur ist ein Stoff fest, über der Siedetemperatur gasförmig, dazwischen flüssig.' },
    { titel: 'Anomalie des Wassers', text: 'Wasser nimmt bei 4 °C am wenigsten Platz ein. Beim Gefrieren dehnt es sich aus, Eis schwimmt.' },
  ],
  uebungen: [
    { id: 'messen', titel: 'Thermometer und Skalen', text: 'Ablesen, auswählen, umrechnen',
      leicht: [
        () => { const T = z.schritt(-14, 44, 2); return { art: 'zahl', frage: 'Welche Temperatur zeigt das Thermometer?', bild: thermo(T), wert: T, einheit: '°C', tol: 0.001, tipp: 'Ein kleiner Strich sind 2 °C.', weg: [`Das Ende der Flüssigkeit steht bei $${tz(T)}\\,°\\text{C}$.`] }; },
        { art: 'beschriften', frage: 'Wie heißen die Teile des Flüssigkeitsthermometers?', bild: { svg: aufbau, alt: 'Schema eines Thermometers mit markierten Teilen' }, punkte: [{ x: 50, y: 86, name: 'Vorratsgefäß' }, { x: 50, y: 20, name: 'Steigrohr' }, { x: 54, y: 48, name: 'Skala' }] },
        { frage: 'Bei welcher Temperatur schmilzt Eis?', richtig: '0 °C', falsch: ['100 °C', '32 °C', '−273 °C'], warum: { '32 °C': '32 ist die Zahl auf der Fahrenheit-Skala.' } },
        { frage: 'Welches Thermometer passt, um Fieber zu messen?', richtig: 'eines von etwa 32 °C bis 43 °C mit feiner Skala', falsch: ['eines von −20 °C bis 50 °C mit 2-Grad-Schritten', 'ein Bratenthermometer bis 200 °C'], warum: { 'eines von −20 °C bis 50 °C mit 2-Grad-Schritten': 'Beim Fieber kommt es auf Zehntel Grad an.' } },
        { art: 'zuordnen', frage: 'Ordne die Temperaturen zu.', paare: [['Wasser siedet', '100 °C'], ['dein Körper', '37 °C'], ['Eis schmilzt', '0 °C'], ['absoluter Nullpunkt', '−273 °C']] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Wird die Flüssigkeit im Thermometer wärmer, dehnt sie sich {aus} und {steigt} im dünnen Rohr.', dazu: ['zusammen', 'sinkt'] },
      ],
      mittel: [
        () => { const c = z.ganz(-30, 90); return { art: 'zahl', frage: `Wie viel Kelvin sind ${de(c)} °C? Rechne mit 273.`, wert: c + 273, einheit: 'K', tol: 0.001, fallen: [{ wert: c - 273, hinweis: 'Von Celsius zu Kelvin wird addiert.' }], weg: [`$${tz(c)} + 273 = ${c + 273}$, also ${c + 273} K.`] }; },
        () => { const k = z.schritt(200, 400, 5); return { art: 'zahl', frage: `Wie viel Grad Celsius sind ${k} K? Rechne mit 273.`, wert: k - 273, einheit: '°C', tol: 0.001, fallen: [{ wert: k + 273, hinweis: 'Von Kelvin zu Celsius wird subtrahiert.' }], weg: [`$${k} - 273 = ${tz(k - 273)}$, also ${de(k - 273)} °C.`] }; },
        () => { const a = z.ganz(-12, -2), b = z.ganz(3, 18); return { art: 'zahl', frage: `Morgens waren es ${de(a)} °C, mittags ${b} °C. Um wie viel Grad ist es wärmer geworden?`, wert: b - a, einheit: '°C', tol: 0.001, fallen: [{ wert: b + a, hinweis: 'Zähle erst bis 0 °C und dann weiter.' }], weg: [`Von ${de(a)} °C bis 0 °C sind es ${-a} Grad.`, `Von 0 °C bis ${b} °C sind es ${b} Grad.`, `Zusammen $${-a} + ${b} = ${b - a}$ Grad.`] }; },
        { frage: 'Du misst die Temperatur von heißem Wasser. Was ist richtig?', richtig: 'Ablesen, während das Vorratsgefäß im Wasser ist', falsch: ['Herausnehmen und dann in Ruhe ablesen', 'Das Vorratsgefäß fest auf den Boden des Topfes drücken', 'Sofort beim Eintauchen ablesen'], warum: { 'Herausnehmen und dann in Ruhe ablesen': 'An der Luft ändert sich die Anzeige sofort.' } },
      ],
      schwer: [
        { art: 'offen', frage: 'Im Winter fühlt sich ein Fahrradlenker aus Metall viel kälter an als der Griff aus Gummi. Sind sie verschieden kalt? Erkläre.', muster: 'Beide haben dieselbe Temperatur wie die Luft, wenn sie lange draußen standen. Metall leitet die Wärme meiner Hand schnell weg, Gummi nur langsam. Die Haut spürt, wie schnell sie Wärme abgibt.', punkte: ['gleiche Temperatur', 'Metall nimmt der Hand schneller Wärme ab', 'Gefühl ist keine Messung'] },
        { frage: 'In einem Rezept aus den USA steht „Backofen auf 390 °F“. Was bedeutet das ungefähr?', richtig: 'etwa 200 °C', falsch: ['etwa 390 °C', 'etwa 100 °C', 'etwa 660 °C'], tipp: '212 °F sind 100 °C. 100 Celsius-Schritte sind 180 Fahrenheit-Schritte.', erkl: '390 °F liegen 358 Schritte über 32 °F. Das sind knapp 2-mal 180, also knapp 200 °C.' },
        { frage: 'Lies aus dem Diagramm ab: Nach welcher Zeit hat das Wasser 40 °C?', bild: verlauf([[0, 90], [2, 68], [4, 52], [6, 40], [8, 33], [10, 28]], 'Abkühlkurve: nach 0, 2, 4, 6, 8, 10 Minuten etwa 90, 68, 52, 40, 33, 28 Grad'), richtig: 'nach 6 Minuten', falsch: ['nach 4 Minuten', 'nach 8 Minuten', 'nach 40 Minuten'] },
        { frage: 'Sieh dir die Kurve an. Wann kühlt das Wasser am schnellsten ab?', bild: verlauf([[0, 90], [2, 68], [4, 52], [6, 40], [8, 33], [10, 28]], 'Abkühlkurve, die immer flacher wird'), richtig: 'in den ersten 2 Minuten', falsch: ['in den letzten 2 Minuten', 'Es kühlt immer gleich schnell ab.'], erkl: 'In den ersten 2 Minuten sinkt die Temperatur um 22 Grad, in den letzten nur um 5 Grad.' },
        { art: 'offen', frage: 'Draußen ist es im Sommer sehr heiß. Nenne zwei Gefahren für den Körper und was du dagegen tust.', muster: 'Der Körper kann überhitzen und viel Wasser verlieren. Ich trinke viel, bleibe im Schatten, trage eine Kopfbedeckung und mache Sport nicht in der Mittagshitze. Ich verlasse mich nicht nur auf mein Gefühl, sondern schaue auf das Thermometer.', punkte: ['eine Gefahr, zum Beispiel Hitzschlag oder Wassermangel', 'passende Maßnahmen', 'Temperatur messen'] },
        { art: 'reihenfolge', frage: 'Ordne die Temperaturen von der kältesten zur wärmsten.', folge: ['0 K', '−100 °C', '0 °F', '0 °C', '300 K', '100 °C'], erkl: '0 K sind −273 °C, 0 °F liegen unter dem Schmelzpunkt von Eis (32 °F), 300 K sind 27 °C.' },
      ] },
    { id: 'ausdehnung', titel: 'Ausdehnung und Anomalie', text: 'Teilchen, Längen, Wasser',
      leicht: [
        { frage: 'Was passiert mit den Teilchen, wenn ein Körper wärmer wird?', richtig: 'Sie bewegen sich heftiger und brauchen mehr Platz.', falsch: ['Sie werden größer.', 'Sie werden mehr.', 'Sie kommen zur Ruhe.'], warum: { 'Sie werden größer.': 'Die Teilchen selbst bleiben gleich, nur die Abstände wachsen.' } },
        { frage: 'Was macht eine Eisenstange beim Abkühlen?', richtig: 'Sie wird kürzer.', falsch: ['Sie wird länger.', 'Ihre Länge bleibt genau gleich.'] },
        { frage: 'Bei welcher Temperatur braucht eine Menge Wasser am wenigsten Platz?', richtig: '4 °C', falsch: ['0 °C', '100 °C', '−4 °C'], warum: { '0 °C': 'Zwischen 4 °C und 0 °C dehnt sich Wasser wieder aus.' } },
        { frage: 'Warum hat eine Brücke Dehnungsfugen?', richtig: 'Damit sie sich bei Wärme ausdehnen kann', falsch: ['Damit Regen ablaufen kann und sonst nichts', 'Damit sie leichter wird'] },
        { frage: 'Welche Stange wird beim gleichen Erwärmen am stärksten länger (gleiche Länge)?', richtig: 'Aluminium', falsch: ['Kupfer', 'Stahl'], tipp: 'Schau in die Simulation.' },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Eis hat ein {größeres} Volumen als das Wasser, aus dem es entstand. Deshalb {schwimmt} Eis.', dazu: ['kleineres', 'sinkt'] },
      ],
      mittel: [
        () => { const k = z.ganz(2, 6), L = 10 * k; return { art: 'zahl', frage: `Eine 10 m lange Stahlschiene wird beim Erwärmen um 40 Grad etwa 5 mm länger. Wie viel länger wird eine ${L} m lange Schiene bei derselben Erwärmung?`, wert: 5 * k, einheit: 'mm', fallen: [{ wert: 5, hinweis: 'Die längere Schiene dehnt sich auch mehr aus.' }], weg: [`Die Schiene ist $${L} : 10 = ${k}$-mal so lang.`, `Also: $${k} \\cdot 5\\,\\text{mm} = ${5 * k}\\,\\text{mm}$`] }; },
        { frage: 'Der Metalldeckel eines Glases klemmt. Warum hilft heißes Wasser über dem Deckel?', richtig: 'Der Deckel dehnt sich aus und sitzt lockerer.', falsch: ['Das Glas schrumpft.', 'Das Wasser macht das Metall weich.'] },
        { frage: 'Stromleitungen zwischen Masten: Wann hängen sie stärker durch?', richtig: 'im Sommer', falsch: ['im Winter', 'immer gleich stark'], erkl: 'Bei Wärme sind die Leitungen länger.' },
        { frage: 'Ein Bimetallstreifen aus Stahl und Kupfer wird erwärmt. Kupfer dehnt sich stärker aus. Wohin biegt er sich?', richtig: 'zur Stahlseite', falsch: ['zur Kupferseite', 'Er bleibt gerade und wird nur länger.'], tipp: 'Die längere Seite liegt außen am Bogen.', erkl: 'Kupfer wird länger und liegt außen. Der Bogen krümmt sich deshalb zum Stahl.' },
        { art: 'offen', frage: 'Warum soll man eine volle Glasflasche Wasser nicht ins Gefrierfach legen?', muster: 'Wasser dehnt sich beim Gefrieren aus. In der vollen Flasche ist kein Platz, das Eis drückt so stark gegen das Glas, dass es platzt.', punkte: ['Wasser dehnt sich beim Gefrieren aus', 'kein Platz', 'Flasche platzt'] },
        { art: 'sortieren', frage: 'Ausdehnung bei Erwärmung: Wo wird sie genutzt, wo muss man Platz für sie lassen?', gruppen: { 'wird genutzt': ['Flüssigkeitsthermometer', 'Bimetallschalter'], 'braucht Platz oder Spiel': ['Brücke', 'Stromleitung im Freien', 'volle Saftflasche'] } },
      ],
      schwer: [
        () => { const m = z.ganz(2, 5), g = z.aus([20, 60]); const w = +(1.2 * m * g / 10).toFixed(1); return { art: 'zahl', frage: `Eine 10 m lange Stahlstange wird bei 10 Grad Erwärmung 1,2 mm länger. Wie viel länger wird eine ${m * 10} m lange Stange, wenn sie um ${g} Grad wärmer wird?`, wert: w, einheit: 'mm', tol: 0.005, st: 1, fallen: [{ wert: +(1.2 * m).toFixed(1), hinweis: 'Die Temperatur steigt um mehr als 10 Grad.' }, { wert: +(1.2 * g / 10).toFixed(1), hinweis: 'Die Stange ist länger als 10 m.' }], weg: [`Länge: $${m * 10}\\,\\text{m}$ ist ${m}-mal so viel wie 10 m, das gibt $${m} \\cdot 1{,}2\\,\\text{mm} = ${tz(1.2 * m)}\\,\\text{mm}$ bei 10 Grad.`, `Erwärmung: ${g} Grad sind ${g / 10}-mal so viel wie 10 Grad.`, `$${g / 10} \\cdot ${tz(1.2 * m)}\\,\\text{mm} = ${tz(w)}\\,\\text{mm}$`] }; },
        { art: 'offen', frage: 'Warum überleben Fische im Winter in einem tiefen See? Erkläre mit der Anomalie des Wassers.', muster: 'Wasser von 4 °C ist am schwersten für seine Größe und sammelt sich unten. Kälteres Wasser bleibt oben und gefriert dort. Das Eis schwimmt und hält die Kälte zum Teil ab. Unten bleibt das Wasser flüssig.', punkte: ['4 °C warmes Wasser liegt unten', 'der See friert von oben zu', 'Eis schützt', 'unten flüssig'] },
        { frage: 'Angenommen, Wasser hätte keine Anomalie und Eis würde sinken. Was wäre im Winter anders?', richtig: 'Ein See könnte vom Grund her durchfrieren.', falsch: ['Der See würde gar nicht mehr gefrieren.', 'Das Eis läge weiterhin oben.'] },
        { frage: 'Warum entstehen nach dem Winter oft Löcher in Straßen?', richtig: 'Wasser in Rissen gefriert, dehnt sich aus und sprengt den Belag.', falsch: ['Eis zieht sich zusammen und saugt den Belag weg.', 'Die Kälte macht die Autos schwerer.'] },
      ] },
    { id: 'zustand', titel: 'Fest, flüssig, gasförmig', text: 'Aggregatzustände bestimmen',
      leicht: [
        { art: 'zuordnen', frage: 'Wie heißt der Vorgang?', paare: [['fest wird flüssig', 'Schmelzen'], ['flüssig wird fest', 'Erstarren'], ['flüssig wird gasförmig', 'Verdampfen'], ['gasförmig wird flüssig', 'Kondensieren']] },
        { frage: 'In welchem Zustand ist Wasser bei −8 °C?', richtig: 'fest', falsch: ['flüssig', 'gasförmig'] },
        { frage: 'In welchem Zustand ist Quecksilber bei 20 °C?', richtig: 'flüssig', falsch: ['fest', 'gasförmig'], tipp: 'Es schmilzt bei −39 °C und siedet bei 357 °C.' },
        { frage: 'In welchem Zustand ist Blei bei 100 °C?', richtig: 'fest', falsch: ['flüssig', 'gasförmig'], tipp: 'Blei schmilzt erst bei 327 °C.' },
        { art: 'sortieren', frage: 'In welchem Zustand sind die Stoffe bei 25 °C?', gruppen: { fest: ['Eisen', 'Blei'], flüssig: ['Quecksilber', 'Alkohol'], gasförmig: ['Stickstoff'] } },
        { frage: 'Wo bildet sich beim Duschen kondensiertes Wasser?', richtig: 'am kühlen Spiegel', falsch: ['im heißen Duschstrahl', 'im Wasserrohr'] },
      ],
      mittel: [
        () => { const [n, f, g] = z.aus([['Wasser', 0, 100], ['Alkohol', -114, 78], ['Quecksilber', -39, 357]]); const T = z.aus([-150, -80, -20, 40, 90, 200, 400]); const zu = T < f ? 'fest' : T < g ? 'flüssig' : 'gasförmig'; return { frage: `In welchem Zustand ist ${n} bei ${de(T)} °C? (schmilzt bei ${de(f)} °C, siedet bei ${g} °C)`, richtig: zu, falsch: ['fest', 'flüssig', 'gasförmig'].filter((x) => x !== zu), reihenfolge: ['fest', 'flüssig', 'gasförmig'] }; },
        { frage: 'Warum nimmt man für Außenthermometer im sehr kalten Winter lieber Alkohol als Quecksilber?', richtig: 'Quecksilber wird bei −39 °C fest, Alkohol erst bei −114 °C.', falsch: ['Alkohol siedet höher als Quecksilber.', 'Quecksilber dehnt sich bei Kälte aus.'] },
        { frage: 'Alkohol siedet bei normalem Luftdruck schon bei 78 °C. Trotzdem gibt es Alkoholthermometer bis 110 °C. Wie geht das?', richtig: 'Im verschlossenen Rohr steht er unter Druck und siedet erst höher.', falsch: ['Alkohol kann in einem Gefäß aus Glas überhaupt niemals sieden.', 'Über 78 °C wird der Alkohol fest und schiebt sich dann weiter hoch.'], erkl: 'Die Siedetemperatur in der Tabelle gilt für normalen Luftdruck. Bei höherem Druck siedet ein Stoff erst bei höherer Temperatur.' },
      ],
      schwer: [
        { art: 'offen', frage: 'Stickstoff wird auf −200 °C abgekühlt. In welchem Zustand ist er? Was passiert, wenn man ihn offen ins Zimmer stellt?', muster: 'Bei −200 °C liegt er zwischen −210 °C und −196 °C und ist flüssig. Im Zimmer ist es viel wärmer als −196 °C, er nimmt Wärme auf, siedet und wird gasförmig.', punkte: ['flüssig', 'nimmt Wärme aus der Umgebung auf', 'siedet bei −196 °C'] },
        { frage: 'Ein Gefäß enthält Eis und Wasser zusammen. Du rührst um. Welche Temperatur stellt sich ungefähr ein?', richtig: '0 °C', falsch: ['4 °C', '−10 °C', '50 °C'], erkl: 'Solange Eis und Wasser zusammen sind und sich ausgeglichen haben, sind es 0 °C.' },
        { art: 'offen', frage: 'Beschreibe mit dem Teilchenmodell, was beim Schmelzen von Eis passiert.', muster: 'Im Eis sitzen die Teilchen an festen Plätzen und zittern nur. Bei Wärmezufuhr zittern sie so heftig, dass sie ihre Plätze verlassen. Im flüssigen Wasser bleiben sie dicht beieinander, können sich aber aneinander vorbei bewegen.', punkte: ['fest: feste Plätze', 'Wärme: heftigere Bewegung', 'flüssig: Teilchen verschieben sich gegeneinander'] },
        { frage: 'Welcher Stoff ist bei 200 °C flüssig?', richtig: 'Quecksilber', falsch: ['Wasser', 'Blei', 'Alkohol'], warum: { Blei: 'Blei schmilzt erst bei 327 °C.' } },
      ] },
  ],
};

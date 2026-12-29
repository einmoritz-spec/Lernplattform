import { z, de } from '../../gemeinsam/nawi/js/kern.js';

const uebergaenge = `<svg viewBox="0 0 360 250" role="img" aria-label="Dreieck der Aggregatzustände fest, flüssig und gasförmig mit den Namen der Übergänge. Nach oben rechts wird Wärme zugeführt, zurück wird sie abgegeben.">
<g fill="var(--flaeche)" stroke="var(--linie-stark)" stroke-width="2"><rect x="130" y="10" width="100" height="36" rx="8"/><rect x="8" y="196" width="100" height="36" rx="8"/><rect x="252" y="196" width="100" height="36" rx="8"/></g>
<g fill="none" stroke-width="3"><g stroke="var(--z-rot)"><path d="M112 208H246l-10-6m10 6l-10 6"/><path d="M322 192L232 42l0 12m0-12l10 6"/><path d="M42 192L132 42l-10 6m10-6v12"/></g><g stroke="var(--z-blau)"><path d="M248 222H114l10-6m-10 6l10 6"/><path d="M218 50l86 144v-12m0 12l-10-6"/><path d="M142 50L58 194l10-6m-10 6v-12"/></g></g>
<g font-size="14" font-family="sans-serif" fill="var(--text)" text-anchor="middle"><text x="180" y="33" font-weight="bold">gasförmig</text><text x="58" y="219" font-weight="bold">fest</text><text x="302" y="219" font-weight="bold">flüssig</text>
<text x="180" y="197">schmelzen</text><text x="180" y="244">erstarren</text></g>
<g font-size="13" font-family="sans-serif" fill="var(--text)"><text x="283" y="90">verdampfen</text><text x="268" y="154" text-anchor="end">kondensieren</text><text x="4" y="90">sublimieren</text><text x="118" y="100">resublimieren</text></g></svg>`;

export default {
  einstieg: 'Ein Glas Eiswasser bleibt auch im warmen Zimmer lange bei etwa 0 °C, solange noch Eis darin schwimmt. Wohin geht die Wärme, die ständig hineinfließt?',
  abschnitte: [
    { titel: 'Zustände und Übergänge im Teilchenmodell', teile: [
      'Im **festen** Körper sitzen die Teilchen dicht an festen Plätzen und zittern dort. In der **Flüssigkeit** sind sie noch dicht beieinander, können aber aneinander vorbeigleiten. Im **Gas** fliegen sie weit voneinander entfernt durcheinander.',
      'Teilchen ziehen sich gegenseitig an. Um ihren Zusammenhalt zu lockern oder zu lösen, braucht man Energie. Beim umgekehrten Vorgang wird dieselbe Energie wieder frei.',
      { art: 'bild', svg: uebergaenge, alt: 'Die sechs Übergänge zwischen fest, flüssig und gasförmig', unterschrift: 'Rot: Wärme wird zugeführt. Blau: Wärme wird abgegeben.' },
      'Geht ein Stoff direkt von fest zu gasförmig über, heißt das **Sublimieren**, umgekehrt **Resublimieren**. So verschwindet Schnee bei trockener Kälte auch ohne zu tauen, und so wächst Reif.',
      { art: 'tabelle', titel: 'Aus dem Tafelwerk (bei normalem Luftdruck)', kopf: ['Stoff', 'Schmelztemperatur', 'Siedetemperatur'], zeilen: [['Wasser', '0 °C', '100 °C'], ['Ethanol', '−114 °C', '78 °C'], ['Quecksilber', '−39 °C', '357 °C'], ['Blei', '327 °C', 'etwa 1750 °C'], ['Eisen', '1538 °C', 'etwa 2860 °C']] },
    ] },
    { titel: 'Heizen von Eis bis Dampf', teile: [
      'Heizt du Eis gleichmäßig, steigt die Temperatur nicht einfach immer weiter. Während das Eis **schmilzt**, bleibt sie bei 0 °C. Während das Wasser **siedet**, bleibt sie bei 100 °C. Die zugeführte Wärme wird dann gebraucht, um die Teilchen aus ihrem Zusammenhalt zu lösen.',
      { art: 'modul', laden: () => import('../module/aggregatzustand-kurve.js'), titel: 'Temperatur-Zeit-Kurve von Wasser', text: 'Starte das Heizen oder spule vor. Vergleiche, wie lange Schmelzen und Sieden dauern, und verändere Masse und Heizleistung.' },
      { art: 'tabelle', titel: 'Wärme für 1 kg Wasser bei normalem Luftdruck (gerundet)', kopf: ['Vorgang', 'Wärme'], zeilen: [['Eis von −20 °C auf 0 °C erwärmen', '42 kJ'], ['Eis bei 0 °C schmelzen', '334 kJ'], ['Wasser von 0 °C auf 100 °C erwärmen', '419 kJ'], ['Wasser bei 100 °C verdampfen', '2257 kJ'], ['Dampf von 100 °C auf 120 °C erwärmen', '40 kJ']] },
      'Zum Verdampfen braucht man also viel mehr Energie als zum Schmelzen. Beim **Kondensieren** und **Erstarren** wird sie wieder frei. Deshalb verbrüht Wasserdampf von 100 °C die Haut stärker als gleich viel Wasser von 100 °C.',
      { art: 'irrtum', falsch: 'Wenn man beim Kochen die Herdplatte höher dreht, wird das Wasser heißer.', richtig: 'Siedendes Wasser bleibt im offenen Topf bei etwa 100 °C. Mehr Heizleistung lässt es nur schneller verdampfen.' },
      'Die Siedetemperatur hängt vom Druck ab. Im Schnellkochtopf ist der Druck höher, das Wasser siedet erst bei etwa 120 °C und das Essen wird schneller gar. Auf hohen Bergen ist der Luftdruck kleiner und Wasser siedet unter 100 °C.',
      { art: 'bild', src: 'bilder/aggregatzustand.webp', breit: 270, alt: 'Hohe Säule aus Wasser und Dampf schießt aus einem Becken.',
        unterschrift: 'Der Geysir Strokkur auf Island: In der Tiefe steht das Wasser unter hohem Druck und wird über 100 °C heiß. Sinkt der Druck, verdampft es schlagartig und schleudert das Wasser heraus.',
        quelle: { titel: '+Der aktivste Geysir Islands. 06', urheber: 'Holger Uwe Schmitt', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:%2BDer_aktivste_Geysir_Islands._06.jpg', aenderung: 'verkleinert' } },
    ] },
    { titel: 'Verdunsten und Kühlen', teile: [
      'Eine Pfütze verschwindet, ohne zu sieden. Beim **Verdunsten** verlassen Teilchen die Oberfläche einer Flüssigkeit schon unterhalb der Siedetemperatur. Es entkommen vor allem die schnellen. Zurück bleiben die langsameren, und die Flüssigkeit kühlt ab, wenn keine Wärme nachfließt.',
      'Du verdunstest schneller, wenn die Flüssigkeit wärmer ist, die Oberfläche groß ist, Wind weht und die Luft trocken ist.',
      { art: 'liste', punkte: ['Schweiß verdunstet und entzieht der Haut Wärme.', 'Ein feuchtes Tuch um eine Flasche hält sie kühl.', 'Hunde hecheln, damit auf der Zunge Wasser verdunstet.', 'Nach dem Baden frierst du im Wind besonders.'] },
      { art: 'frage', aufgabe: { frage: 'Warum frierst du mit nasser Badekleidung im Wind?', richtig: 'Das Wasser verdunstet und entzieht dabei deinem Körper Wärme.', falsch: ['Der nasse Stoff erzeugt Kälte.', 'Wind macht das Wasser auf der Haut sofort zu Eis.'] } },
    ] },
    { titel: 'Wasser in der Luft: Wetter', teile: [
      'In der Luft ist immer unsichtbarer **Wasserdampf**. Warme Luft kann mehr davon enthalten als kalte. Die **relative Luftfeuchtigkeit** sagt, wie viel Prozent der höchstmöglichen Menge gerade in der Luft sind. Bei 100 % ist die Luft gesättigt.',
      'Kühlt feuchte Luft ab, wird irgendwann die Sättigung erreicht. Diese Temperatur heißt **Taupunkt**. Kühlt die Luft weiter ab, kondensiert ein Teil des Wasserdampfs, am liebsten an Oberflächen oder an winzigen Staub- und Salzteilchen.',
      { art: 'tabelle', kopf: ['Erscheinung', 'Bedingung'], zeilen: [['Nebel', 'Feuchte Luft kühlt in Bodennähe unter den Taupunkt ab, es schweben winzige Tröpfchen.'], ['Wolke', 'Aufsteigende Luft kühlt ab, Wasserdampf kondensiert oder resublimiert in der Höhe.'], ['Tau', 'Boden und Pflanzen kühlen nachts unter den Taupunkt ab (über 0 °C).'], ['Reif', 'Oberflächen sind unter 0 °C, Wasserdampf resublimiert zu Eiskristallen.'], ['Regen', 'Tröpfchen oder schmelzende Eiskristalle werden so groß, dass sie fallen.'], ['Schnee', 'In kalten Wolken wachsen Eiskristalle und erreichen den Boden, ohne zu schmelzen.'], ['Hagel', 'In Gewitterwolken mit starken Aufwinden werden Eiskörner mehrmals hochgerissen. Unterkühlte Tröpfchen frieren daran fest, bis die Körner zu schwer sind.']] },
      { art: 'irrtum', falsch: 'Die weiße Wolke über dem Kochtopf ist Wasserdampf.', richtig: 'Wasserdampf ist unsichtbar. Sichtbar sind winzige Wassertröpfchen, die beim Abkühlen des Dampfes entstanden sind.' },
    ] },
  ],
  versuche: [
    { titel: 'Temperaturverlauf beim Schmelzen und Sieden', frage: 'Wie ändert sich die Temperatur, wenn man Eis gleichmäßig heizt?',
      material: ['Topf', 'Eiswürfel (zerstoßen) und wenig Wasser', 'Herdplatte', 'Kochthermometer', 'Löffel zum Rühren', 'Uhr'],
      sicherheit: 'Nur mit einer erwachsenen Person. Heißes Wasser und Dampf verbrühen. Das Thermometer darf den Topfboden nicht berühren.',
      schritte: ['Fülle das Eis in den Topf und miss die Temperatur.', 'Stelle die Platte auf eine mittlere Stufe und ändere sie nicht mehr.', 'Rühre um und lies jede Minute die Temperatur ab, bis das Wasser einige Minuten siedet.', 'Zeichne die Temperatur über der Zeit.'],
      beobachtung: 'Solange viel Eis da ist, bleibt die Temperatur nahe 0 °C. Danach steigt sie ziemlich gleichmäßig. Beim Sieden bleibt sie nahe 100 °C, je nach Höhenlage und Thermometer auch etwas darunter.',
      auswertung: ['Die waagerechten Abschnitte zeigen die Übergänge. Dort dient die Wärme nicht zum Erwärmen, sondern zum Schmelzen oder Verdampfen.'] },
    { titel: 'Kühlen durch Verdunsten', frage: 'Kann ein nasses Tuch kälter sein als die Zimmerluft?',
      material: ['zwei gleiche Thermometer', 'zwei Stücke Stoff oder Küchenpapier', 'Wasser mit Zimmertemperatur', 'Stück Pappe zum Fächeln'],
      schritte: ['Umwickle ein Thermometer mit trockenem, das andere mit nassem Stoff.', 'Lies nach zwei Minuten beide ab.', 'Fächle beiden einige Minuten Luft zu und lies wieder ab.'],
      beobachtung: 'Das nasse Thermometer zeigt weniger an als das trockene. Beim Fächeln sinkt seine Anzeige weiter. Das trockene ändert sich kaum.',
      auswertung: ['Beim Verdunsten wird dem Stoff Energie entzogen. Der Luftzug trägt den Wasserdampf weg, dadurch verdunstet mehr.'] },
    { titel: 'Tau und Reif selbst gemacht', frage: 'Woher kommt das Wasser außen am kalten Glas?',
      material: ['trockenes Trinkglas', 'leere, saubere Konservendose ohne scharfen Rand', 'Eiswürfel (zerstoßen)', 'Kochsalz', 'Wasser', 'Löffel'],
      sicherheit: 'Die Dose mit Salz und Eis wird weit unter 0 °C kalt. Fasse sie nicht mit nassen Fingern an.',
      schritte: ['Fülle das Glas mit Wasser und Eis, trockne es außen ab.', 'Fülle die Dose abwechselnd mit Eis und Salz (etwa drei Teile Eis, ein Teil Salz) und rühre.', 'Beobachte die Außenseiten einige Minuten.'],
      beobachtung: 'Am Glas bilden sich kleine Wassertropfen. An der Dose entsteht eine weiße Schicht aus Eiskristallen. In sehr trockener Luft dauert es länger.',
      auswertung: ['Die Luft an der Oberfläche kühlt unter den Taupunkt ab. Am Glas kondensiert der Wasserdampf (Tau), an der Dose unter 0 °C bildet sich Reif.'] },
  ],
  merken: [
    { titel: 'Zufuhr und Abgabe', text: 'Schmelzen, Verdampfen und Sublimieren brauchen Wärme. Erstarren, Kondensieren und Resublimieren geben Wärme ab.' },
    { titel: 'Konstante Temperatur', text: 'Während ein reiner Stoff schmilzt oder siedet, bleibt seine Temperatur gleich.' },
    { titel: 'Verdunsten', text: 'Flüssigkeiten verdunsten auch unter der Siedetemperatur und kühlen dabei.' },
    { titel: 'Siedetemperatur', text: 'Bei höherem Druck siedet Wasser erst über 100 °C, bei kleinerem schon darunter.' },
    { titel: 'Wetter', text: 'Kühlt feuchte Luft unter den Taupunkt ab, entstehen Tröpfchen oder Eiskristalle: Nebel, Wolken, Tau, Reif.' },
  ],
  uebungen: [
    { id: 'uebergang', titel: 'Übergänge und Kurven', text: 'Namen, Wärme und das Temperatur-Zeit-Diagramm',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne jedem Übergang seinen Namen zu.', paare: [['fest → flüssig', 'schmelzen'], ['flüssig → fest', 'erstarren'], ['flüssig → gasförmig', 'verdampfen'], ['gasförmig → flüssig', 'kondensieren']], dazu: ['sublimieren'] },
        { art: 'sortieren', frage: 'Wird dabei Wärme aufgenommen oder abgegeben?', gruppen: { 'nimmt Wärme auf': ['Butter schmilzt', 'Pfütze verdunstet', 'Wasser siedet'], 'gibt Wärme ab': ['Wasser gefriert', 'Dampf kondensiert am Spiegel', 'Wachs wird wieder fest'] } },
        { frage: 'Bei welcher Temperatur schmilzt Eis bei normalem Luftdruck?', richtig: '0 °C', falsch: ['−4 °C', '4 °C', '100 °C'] },
        { frage: 'Wie bewegen sich die Teilchen in einem Gas?', richtig: 'Sie fliegen mit großen Abständen durcheinander.', falsch: ['Sie zittern an festen Plätzen.', 'Sie stehen still.'] },
        { frage: 'Trockeneis verschwindet, ohne flüssig zu werden. Wie heißt das?', richtig: 'sublimieren', falsch: ['verdampfen', 'kondensieren'], warum: { verdampfen: 'Verdampfen geht von flüssig nach gasförmig.' } },
        { art: 'luecken', frage: 'Setze ein.', text: 'Solange Eis schmilzt, {bleibt} die Temperatur {gleich}. Die zugeführte Wärme lockert den {Zusammenhalt} der Teilchen.', dazu: ['steigt', 'doppelt', 'Durchmesser'] },
      ],
      mittel: [
        () => { const m = z.aus([2, 3, 4, 5]), [name, q] = z.aus([['Eis von 0 °C zu schmelzen', 334], ['Wasser von 100 °C vollständig zu verdampfen', 2257]]); return { art: 'zahl', frage: `Um 1 kg ${name}, braucht man ${q} kJ. Wie viel Wärme braucht man für ${m} kg?`, wert: q * m, einheit: 'kJ', fallen: [{ wert: q, hinweis: 'Das gilt nur für 1 kg.' }], weg: [`Die ${m}-fache Masse braucht die ${m}-fache Wärme.`, `$${m} \\cdot ${q}\\,\\text{kJ} = ${m * q}\\,\\text{kJ}$`] }; },
        { frage: 'Eiswasser mit vielen Eisstücken steht im warmen Zimmer. Welche Temperatur hat es nach fünf Minuten Umrühren?', richtig: 'etwa 0 °C', falsch: ['etwa 10 °C', 'Zimmertemperatur', 'unter −10 °C'], erkl: 'Die Wärme aus dem Zimmer schmilzt zuerst das Eis.' },
        { frage: 'In einem Temperatur-Zeit-Diagramm ist ein Stück waagerecht, obwohl weiter geheizt wird. Was passiert dort?', richtig: 'Der Stoff ändert seinen Aggregatzustand.', falsch: ['Die Heizung ist ausgefallen.', 'Der Stoff nimmt keine Energie mehr auf.'], warum: { 'Der Stoff nimmt keine Energie mehr auf.': 'Er nimmt weiter Energie auf, nur steigt die Temperatur nicht.' } },
        { art: 'reihenfolge', frage: 'Eis von −20 °C wird bis zum Dampf geheizt. Ordne.', folge: ['Das Eis wird wärmer.', 'Das Eis schmilzt bei 0 °C.', 'Das Wasser wird wärmer.', 'Das Wasser siedet bei 100 °C.', 'Der Dampf wird wärmer.'] },
        { frage: 'Welcher Stoff aus der Liste ist bei 20 °C flüssig? Ethanol schmilzt bei −114 °C und siedet bei 78 °C, Blei schmilzt bei 327 °C.', richtig: 'Ethanol', falsch: ['Blei', 'beide'] },
        { frage: 'Wie ändert sich die Kurve, wenn du doppelt so viel Eis mit derselben Heizleistung erhitzt?', richtig: 'Alle Abschnitte dauern doppelt so lange, die Temperaturen bleiben.', falsch: ['Alle Temperaturen liegen doppelt so hoch, die Zeiten bleiben gleich.', 'Nur das Sieden dauert länger.'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre mit Teilchen, warum die Temperatur beim Sieden nicht steigt, obwohl weiter geheizt wird.', muster: 'Die zugeführte Energie wird gebraucht, um die Teilchen gegen ihre Anziehung voneinander zu trennen. Sie macht die Teilchen in der Flüssigkeit im Mittel nicht schneller, deshalb bleibt die Temperatur gleich.', punkte: ['Teilchen ziehen sich an', 'Energie dient zum Lösen', 'mittlere Geschwindigkeit und Temperatur bleiben gleich'] },
        { frage: 'Warum kühlt ein Eiswürfel von 0 °C ein Getränk viel stärker als gleich viel Wasser von 0 °C?', richtig: 'Er entzieht dem Getränk zusätzlich die Wärme zum Schmelzen.', falsch: ['Eis von 0 °C ist kälter als Wasser von 0 °C.', 'Eis hat mehr Kälteteilchen.'] },
        { frage: 'Obstbauern besprühen blühende Bäume bei leichtem Frost mit Wasser. Warum schützt das die Blüten?', richtig: 'Beim Gefrieren gibt das Wasser Wärme ab, die Blüte bleibt nahe 0 °C.', falsch: ['Das Eis heizt die Blüte über Zimmertemperatur.', 'Wasser kann nicht gefrieren, wenn man ständig sprüht.'] },
        { art: 'offen', frage: 'Warum verbrüht man sich an Dampf von 100 °C schlimmer als an gleich viel Wasser von 100 °C?', muster: 'Der Dampf kondensiert auf der Haut und gibt dabei sehr viel Wärme ab. Danach kühlt das entstandene Wasser noch ab und gibt weitere Wärme ab.', punkte: ['Dampf kondensiert', 'dabei wird viel Wärme frei', 'danach kühlt das Wasser noch ab'] },
        () => { const m = z.aus([1, 2, 3]), p = z.aus([2, 3]), t = (334 * m) / p; return { art: 'zahl', frage: `Eine Heizung führt jede Sekunde ${p} kJ zu. Wie lange dauert es, ${m} kg Eis von 0 °C zu schmelzen? Für 1 kg braucht man 334 kJ.`, wert: +t.toFixed(1), einheit: 's', st: 0, weg: [`$Q = ${m} \\cdot 334\\,\\text{kJ} = ${m * 334}\\,\\text{kJ}$`, `$t = ${m * 334} : ${p}\\,\\text{s} \\approx ${de(t, 0)}\\,\\text{s}$`] }; },
        { frage: 'Du erwärmst einen festen, reinen Stoff. Bei 80 °C hat die Temperaturkurve ein waagerechtes Stück. Was folgt daraus?', richtig: 'Der Stoff schmilzt bei 80 °C.', falsch: ['Der Stoff ist Wasser.', 'Der Stoff kann nicht heißer als 80 °C werden.'] },
      ] },
    { id: 'wetter', titel: 'Verdunsten und Wetter', text: 'Kühlen, Luftfeuchtigkeit, Nebel und Hagel',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne die Wettererscheinungen zu.', paare: [['Nebel', 'Tröpfchen schweben in Bodennähe'], ['Tau', 'Tropfen an Gräsern'], ['Reif', 'Eiskristalle an Zweigen'], ['Hagel', 'Eiskörner aus Gewitterwolken']] },
        { frage: 'Was ist an der Luft über einer Teetasse sichtbar?', richtig: 'winzige Wassertröpfchen', falsch: ['Wasserdampf', 'heiße Luft'], warum: { Wasserdampf: 'Wasserdampf ist ein unsichtbares Gas.' } },
        { frage: 'Welche Luft kann mehr Wasserdampf enthalten?', richtig: 'warme Luft', falsch: ['kalte Luft', 'beide gleich viel'] },
        { art: 'sortieren', frage: 'Was beschleunigt das Trocknen der Wäsche, was bremst es?', gruppen: { beschleunigt: ['Wind', 'warme Luft', 'ausgebreitet aufhängen'], bremst: ['sehr feuchte Luft', 'zusammengeknüllt liegen lassen'] } },
        { frage: 'Wozu schwitzt du?', richtig: 'Der verdunstende Schweiß kühlt die Haut.', falsch: ['Der Schweiß ist kälter als der Körper und bleibt es.', 'Der Schweiß hält die Wärme in der Haut.'] },
        { frage: 'Wie heißt die Temperatur, bei der die Luft beim Abkühlen gesättigt ist?', richtig: 'Taupunkt', falsch: ['Siedepunkt', 'Nullpunkt'] },
      ],
      mittel: [
        { frage: 'Deine Brille beschlägt, wenn du im Winter ins warme Haus kommst. Warum?', richtig: 'Die warme, feuchte Luft kühlt an den kalten Gläsern unter den Taupunkt ab.', falsch: ['Die kalten Gläser geben Wasser ab, das vorher in ihnen gespeichert war.', 'Die warme Raumluft verdampft an den Gläsern zu kleinen Tröpfchen.'] },
        { frage: 'In welcher Nacht bildet sich am ehesten Reif?', richtig: 'klare, windstille Nacht mit Frost am Boden und feuchter Luft', falsch: ['bewölkte, windstille Nacht bei 10 °C und sehr feuchter Luft', 'stürmische Nacht mit sehr trockener Luft'], erkl: 'Bei klarem Himmel kühlt der Boden durch Abstrahlung besonders stark ab.' },
        { frage: 'Warum haben große Hagelkörner oft mehrere Eisschichten?', richtig: 'Starke Aufwinde tragen sie mehrmals durch die Wolke, wo Tröpfchen an ihnen festfrieren.', falsch: ['Sie rollen am Boden durch Pfützen, die nach und nach außen anfrieren.', 'Regen gefriert in der warmen Luft unter der Wolke.'] },
        { art: 'offen', frage: 'Erkläre, wie ein Tontopf voller Wasser das Wasser kühl hält.', muster: 'Wasser dringt durch die Poren nach außen und verdunstet dort. Dabei wird dem Topf und dem Wasser Wärme entzogen.', punkte: ['poröser Ton lässt Wasser nach außen', 'Verdunsten', 'entzieht Wärme'] },
        { art: 'reihenfolge', frage: 'So entsteht eine Wolke. Ordne.', folge: ['Die Sonne erwärmt den Boden.', 'Feuchte warme Luft steigt auf.', 'Die Luft kühlt in der Höhe ab.', 'Der Taupunkt wird unterschritten.', 'Wasserdampf kondensiert zu Tröpfchen.'] },
        { frage: '1 m³ Luft kann bei 20 °C höchstens etwa 17 g Wasserdampf enthalten. Sie enthält 8,5 g. Wie groß ist die relative Luftfeuchtigkeit?', richtig: '50 %', falsch: ['8,5 %', '100 %'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Warum ist schwüle Hitze anstrengender als trockene Hitze bei gleicher Temperatur?', muster: 'Bei schwüler Luft ist die Luftfeuchtigkeit hoch. Der Schweiß verdunstet nur langsam und kühlt den Körper schlecht.', punkte: ['hohe Luftfeuchtigkeit', 'Schweiß verdunstet schlecht', 'weniger Kühlung'] },
        { frage: 'Luft mit 100 % Luftfeuchtigkeit wird erwärmt, ohne dass Wasser dazukommt. Was passiert mit der relativen Luftfeuchtigkeit?', richtig: 'Sie sinkt.', falsch: ['Sie steigt.', 'Sie bleibt 100 %.'], erkl: 'Die warme Luft könnte mehr Wasserdampf enthalten, der Anteil vom Höchstwert wird also kleiner.' },
        { art: 'offen', frage: 'Im Winter ist die Luft in geheizten Zimmern oft sehr trocken, obwohl du mit Außenluft lüftest. Erkläre.', muster: 'Kalte Außenluft enthält nur wenig Wasserdampf. Wird sie im Zimmer erwärmt, könnte sie viel mehr aufnehmen. Der vorhandene Dampf ist dann nur ein kleiner Anteil, die relative Luftfeuchtigkeit ist niedrig.', punkte: ['kalte Luft enthält wenig Wasserdampf', 'erwärmte Luft kann mehr aufnehmen', 'relative Feuchte sinkt'] },
        { frage: 'Warum bildet sich Nebel oft an Herbstmorgen über Wiesen und Flüssen?', richtig: 'Nachts kühlt feuchte Luft stark ab und wird übersättigt.', falsch: ['Morgens siedet das Flusswasser.', 'Die Luft enthält morgens keine Staubteilchen.'] },
        { frage: 'Du gießt in einen Teller Wasser und in einen zweiten gleich viel Alkohol. Beide stehen im selben Zimmer, der Alkohol ist zuerst weg. Was stimmt?', richtig: 'Alkoholteilchen verlassen die Flüssigkeit leichter.', falsch: ['Der Alkohol siedet bei Zimmertemperatur.', 'Wasser verdunstet bei Zimmertemperatur nicht.'] },
        { art: 'offen', frage: 'Ein Autofahrer findet morgens Eis auf der Scheibe, obwohl die Lufttemperatur laut Wetterbericht +2 °C war und es nicht geregnet hat. Erkläre.', muster: 'In einer klaren Nacht strahlt die Scheibe Wärme ab und wird kälter als die Luft, unter 0 °C. Wasserdampf resublimiert an ihr zu Reif.', punkte: ['Scheibe kühlt durch Abstrahlung unter Lufttemperatur ab', 'unter 0 °C', 'Wasserdampf resublimiert zu Reif'] },
      ] },
  ],
};

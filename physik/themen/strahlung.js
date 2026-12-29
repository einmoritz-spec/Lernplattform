import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const n = (a, z_, s) => `$^{${a}}_{${z_}}\\text{${s}}$`;
// [A, Z, Mutter, Tochter]
const ALPHA = [[226, 88, 'Ra', 'Rn'], [238, 92, 'U', 'Th'], [241, 95, 'Am', 'Np'], [210, 84, 'Po', 'Pb'], [222, 86, 'Rn', 'Po'], [232, 90, 'Th', 'Ra'], [239, 94, 'Pu', 'U']];
const BETA = [[14, 6, 'C', 'N'], [90, 38, 'Sr', 'Y'], [137, 55, 'Cs', 'Ba'], [60, 27, 'Co', 'Ni'], [3, 1, 'H', 'He'], [131, 53, 'I', 'Xe'], [40, 19, 'K', 'Ca']];
const zerfall = (art) => () => {
  const [a, p, m, t] = z.aus(art === 'a' ? ALPHA : BETA);
  const da = art === 'a' ? a - 4 : a, dz = art === 'a' ? p - 2 : p + 1;
  const falsch = art === 'a' ? [n(a - 2, p - 2, t), n(a - 4, p - 4, t), n(a, p - 2, t)] : [n(a, p - 1, t), n(a - 1, p, t), n(a + 1, p + 1, t)];
  return { frage: `${n(a, p, m)} zerfällt unter Aussendung von ${art === 'a' ? 'Alphastrahlung' : 'Beta-minus-Strahlung'}. Welcher Kern entsteht?`, richtig: n(da, dz, t), falsch, erkl: art === 'a' ? 'Beim Alphazerfall sinkt A um 4 und Z um 2.' : 'Beim β⁻-Zerfall bleibt A gleich, Z steigt um 1.' };
};

export default {
  einstieg: 'In jedem Klassenzimmer tickt ein Zählrohr ab und zu, auch wenn weit und breit kein radioaktives Präparat liegt. Manche Atomkerne sind nicht stabil und senden Strahlung aus.',
  abschnitte: [
    { titel: 'Drei Strahlungsarten', teile: [
      'Ein instabiler Kern wandelt sich von selbst in einen anderen um und gibt dabei Energie als Strahlung ab. Das heißt **radioaktiver Zerfall** oder Spontanzerfall. Weder Wärme noch Druck noch chemische Reaktionen beeinflussen ihn merklich. Nuklide, die das tun, heißen **Radionuklide**.',
      { art: 'tabelle', kopf: ['', 'Alpha $\\alpha$', 'Beta minus $\\beta^-$', 'Gamma $\\gamma$'], zeilen: [['Was fliegt?', 'Heliumkern: 2 Protonen, 2 Neutronen', 'schnelles Elektron aus dem Kern', 'energiereiche elektromagnetische Strahlung'], ['Ladung', '$+2e$', '$-e$', 'keine'], ['Ionisierungsvermögen', 'sehr groß', 'mittel', 'gering'], ['Reichweite in Luft', 'wenige Zentimeter', 'bis zu einigen Metern', 'sehr groß, wird mit dem Abstand verdünnt'], ['Abschirmung', 'ein Blatt Papier', 'einige Millimeter Aluminium', 'dickes Blei oder Beton, nur Schwächung']] },
      '**Ionisieren** heißt: Die Strahlung schlägt Elektronen aus Atomen, zurück bleiben geladene Ionen. Wer stark ionisiert, verliert seine Energie auf kurzer Strecke und kommt deshalb nicht weit.',
      { art: 'modul', laden: () => import('../module/strahlung-abschirmung.js'), titel: 'Was hält die Strahlung auf?', text: 'Wähle eine Strahlungsart und eine Abschirmung und warte einige Sekunden Messzeit ab. Warum zeigt das Zählrohr auch bei dickster Abschirmung nie null?' },
    ] },
    { titel: 'Ablenkung in Feldern', teile: [
      'Geladene Teilchen werden in elektrischen und magnetischen Feldern abgelenkt. Im **elektrischen Feld** zieht es die positiven Alphateilchen zur negativen Platte und die Elektronen zur positiven. Im **Magnetfeld** wirkt eine Kraft quer zu Bewegung und Feld, für entgegengesetzte Ladungen in entgegengesetzte Richtungen. Gammastrahlung bleibt in beiden Feldern gerade.',
      { art: 'modul', laden: () => import('../module/strahlung-feld.js'), titel: 'Strahlen im Magnetfeld', text: 'Stärke das Feld von null an. Welche Strahlung wird wie stark und wohin abgelenkt?' },
      'Alphateilchen werden viel schwächer abgelenkt als Elektronen, obwohl ihre Ladung doppelt so groß ist. Sie sind rund 7000-mal schwerer.',
    ] },
    { titel: 'Zerfallsgleichungen', teile: [
      'In einer **Zerfallsgleichung** stehen links der Mutterkern, rechts Tochterkern und ausgesandte Teilchen. Die Summe der Massenzahlen und die Summe der Ladungszahlen sind auf beiden Seiten gleich.',
      { art: 'formel', tex: '\\alpha:\\; ^{A}_{Z}\\text{X} \\to \\;^{A-4}_{Z-2}\\text{Y} + \\;^{4}_{2}\\text{He}', groessen: [['A', 'Massenzahl', ''], ['Z', 'Kernladungszahl', '']], text: 'Beispiel: $^{226}_{88}\\text{Ra} \\to \\;^{222}_{86}\\text{Rn} + \\;^{4}_{2}\\text{He}$' },
      { art: 'formel', tex: '\\beta^-:\\; ^{A}_{Z}\\text{X} \\to \\;^{A}_{Z+1}\\text{Y} + \\;^{0}_{-1}\\text{e} + \\bar\\nu_e', groessen: [['\\bar\\nu_e', 'Antineutrino, ungeladen und fast masselos', '']], text: 'Im Kern wird ein Neutron zu einem Proton. Das Elektron entsteht erst dabei. Beispiel: $^{14}_{6}\\text{C} \\to \\;^{14}_{7}\\text{N} + \\;^{0}_{-1}\\text{e} + \\bar\\nu_e$' },
      'Beim **Gammazerfall** gibt ein angeregter Kern überschüssige Energie ab. $A$ und $Z$ bleiben gleich. Er folgt meist direkt auf einen Alpha- oder Betazerfall.',
      { art: 'mehr', titel: 'Beta plus und Zerfallsreihen', teile: ['Manche Kerne haben zu viele Protonen. Dann wird ein Proton zum Neutron, und ein **Positron** (positives Elektron) und ein Neutrino werden ausgesandt: $^{22}_{11}\\text{Na} \\to \\;^{22}_{10}\\text{Ne} + \\;^{0}_{+1}\\text{e} + \\nu_e$. Ein Positron trifft bald auf ein Elektron, beide verwandeln sich in Gammastrahlung.', 'Ist der Tochterkern wieder instabil, entsteht eine **Zerfallsreihe**. Uran-238 wird über viele Stufen mit 8 Alpha- und 6 Betazerfällen zum stabilen Blei-206.'] },
    ] },
    { titel: 'Nachweis und Nullrate', teile: [
      'Unsere Sinne nehmen diese Strahlung nicht wahr. Nachweisen kann man sie über ihre ionisierende Wirkung.',
      { art: 'bild', src: 'bilder/strahlung.webp', breit: 560, alt: 'Dunkle Kammer mit vielen kurzen, dicken weißen Nebelspuren.',
        unterschrift: 'Nebelkammer mit dem radioaktiven Gas Radon-220: Die kurzen, dicken Spuren stammen von Alphateilchen, die entlang ihres Weges viele Moleküle ionisieren.',
        quelle: { titel: 'Alpha radiation in a cloud chamber', urheber: 'Nuledo', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Alpha_radiation_in_a_cloud_chamber.jpg', aenderung: 'verkleinert' } },
      { art: 'tabelle', kopf: ['Gerät', 'So funktioniert es'], zeilen: [['Geiger-Müller-Zählrohr', 'Im gasgefüllten Rohr liegt eine hohe Spannung zwischen Draht und Wand. Ionisiert Strahlung das Gas, entsteht eine Elektronenlawine und damit ein kurzer Stromstoß, der gezählt wird.'], ['Nebelkammer', 'An den Ionen bilden sich in übersättigtem Dampf Tröpfchen. Man sieht Spuren: bei Alpha kurz und dick, bei Beta dünn und oft krumm.'], ['Dosimeter, Fotofilm', 'Strahlung schwärzt Film oder verändert einen Kristall oder Halbleiter. Die Wirkung summiert sich über die Zeit.']] },
      'Ohne Präparat zählt das Zählrohr trotzdem: den **Nulleffekt**. Er stammt aus natürlichen Quellen: Strahlung aus dem Weltall, radioaktive Stoffe in Boden und Baumaterial, das Gas **Radon** in der Luft und Kalium-40 in unserem Körper. Die Impulse je Zeit ohne Präparat heißen **Nullrate**. Bei Messungen zieht man sie ab.',
    ] },
    { titel: 'Anwendungen', teile: [
      { art: 'tabelle', kopf: ['Anwendung', 'Strahlung', 'Warum gerade sie'], zeilen: [['Dicke von Folien und Blechen prüfen', 'Beta oder Gamma', 'je dicker, desto weniger kommt durch'], ['Rauchmelder (Ionisationsmelder)', 'Alpha', 'ionisiert die Luft stark; Rauch verringert den Strom'], ['Medizinprodukte keimfrei machen', 'Gamma', 'durchdringt auch die Verpackung']] },
      'Wie die Medizin Strahlung nutzt, um Organe zu untersuchen und Tumoren zu bestrahlen, steht im Thema **Strahlung und Mensch**.',
      'Bei der Bestrahlung wird ein Gegenstand nicht selbst radioaktiv, wenn er mit Alpha-, Beta- oder Gammastrahlung aus Radionukliden bestrahlt wird. Rauchmelder mit radioaktivem Präparat sind in Wohnungen heute weitgehend durch optische Melder ersetzt.',
    ] },
  ],
  versuche: [
    { titel: 'Die Nullrate messen', frage: 'Wie viele Impulse zählt das Zählrohr ohne Präparat, und wie stark schwankt das?',
      material: ['Geiger-Müller-Zählrohr mit Zähler aus der Schulsammlung', 'Stoppuhr', 'Tabellenkalkulation'],
      sicherheit: 'Das dünne Fenster des Zählrohrs nicht berühren. Am Zähler liegt Hochspannung an: nichts öffnen.',
      schritte: ['Entferne alle Präparate aus dem Raum oder lass sie im Tresor.', 'Zähle zehnmal jeweils 60 s lang.', 'Berechne den Mittelwert und gib den größten und kleinsten Wert an.'],
      beobachtung: 'Die Impulse kommen unregelmäßig. Meist sind es einige zehn je Minute, je nach Zählrohr und Ort. Die zehn Werte sind deutlich verschieden, zum Beispiel zwischen 18 und 31.',
      auswertung: ['Die Schwankung ist kein Messfehler. Der Zerfall ist zufällig. Der Mittelwert über viele Messungen ist die Nullrate dieses Aufbaus.'] },
    { titel: 'Nebelkammer (Lehrerversuch)', frage: 'Kann man die Bahnen einzelner Teilchen sehen?',
      material: ['Diffusionsnebelkammer', 'Isopropanol', 'Trockeneis', 'starke Lampe'],
      sicherheit: 'Nur die Lehrkraft. Trockeneis verursacht Erfrierungen, Schutzhandschuhe und Lüften sind nötig. Isopropanol ist leicht entzündlich. Radioaktive Präparate dürfen nur befugte Lehrkräfte handhaben.',
      schritte: ['Der Filz wird mit Isopropanol getränkt, die Bodenplatte mit Trockeneis gekühlt.', 'Nach einigen Minuten wird die Kammer seitlich beleuchtet.', 'Beobachtet erst ohne, dann mit Präparat.'],
      beobachtung: 'Auch ohne Präparat erscheinen einzelne feine Spuren, die nach Sekunden verschwinden. Mit einem Alphapräparat sieht man viele kurze, kräftige, fast gerade Streifen.',
      auswertung: ['Die Teilchen selbst sieht man nicht, sondern die Tröpfchen an den Ionen entlang ihrer Bahn. Die Spuren ohne Präparat gehören zum Nulleffekt.'] },
  ],
  merken: [
    { titel: 'Zerfall', text: 'Instabile Kerne wandeln sich von selbst um und senden dabei Strahlung aus.' },
    { titel: 'Alpha, Beta, Gamma', text: 'Heliumkern, schnelles Elektron, elektromagnetische Strahlung. Das Durchdringungsvermögen nimmt in dieser Reihenfolge zu, das Ionisierungsvermögen ab.' },
    { titel: 'Felder', text: 'Alpha und Beta minus werden in entgegengesetzte Richtungen abgelenkt, Gamma gar nicht.' },
    { titel: 'Zerfallsgleichungen', text: 'Alpha: $A-4$, $Z-2$. Beta minus: $A$ gleich, $Z+1$. Gamma: nichts ändert sich.' },
    { titel: 'Nachweis', text: 'Zählrohr, Nebelkammer und Dosimeter nutzen die Ionisation.' },
    { titel: 'Nullrate', text: 'Die Zählrate ohne Präparat aus natürlichen Quellen. Sie wird von Messwerten abgezogen.' },
  ],
  uebungen: [
    { id: 'arten', titel: 'Strahlungsarten', text: 'Eigenschaften, Nachweis, Messwerte',
      leicht: [
        { art: 'sortieren', frage: 'Alpha, Beta oder Gamma?', gruppen: { Alpha: ['Heliumkern', 'von Papier gestoppt'], Beta: ['schnelles Elektron', 'von einigen Millimetern Aluminium gestoppt'], Gamma: ['elektromagnetische Strahlung', 'im Magnetfeld nicht abgelenkt'] } },
        { frage: 'Welche Strahlung ionisiert auf kurzer Strecke am stärksten?', richtig: 'Alpha', falsch: ['Beta', 'Gamma'], warum: { Gamma: 'Gamma kommt am weitesten, gerade weil es wenig ionisiert.' } },
        { frage: 'Welche Strahlung trägt keine Ladung?', richtig: 'Gamma', falsch: ['Alpha', 'Beta'] },
        { frage: 'Welche sind natürliche Quellen des Nulleffekts?', richtig: ['Strahlung aus dem Weltall', 'Radon', 'Kalium-40 im Körper'], falsch: ['das Licht der Deckenlampe'] },
        { art: 'zuordnen', frage: 'Welches Gerät macht was?', paare: [['Zählrohr', 'zählt einzelne Impulse'], ['Nebelkammer', 'zeigt Bahnspuren'], ['Dosimeter', 'summiert die Wirkung über Wochen']] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Zählrohr und Nebelkammer nutzen, dass die Strahlung Atome {ionisiert}. Die Zählrate ohne Präparat heißt {Nullrate}.', dazu: ['erwärmt', 'Halbwertszeit'] },
      ],
      mittel: [
        () => { const nul = z.schritt(18, 30, 2), netto = z.schritt(100, 600, 20), min = z.aus([2, 3, 5]); return { art: 'zahl', frage: `Mit Präparat zählst du in ${min} Minuten ${(netto + nul) * min} Impulse. Die Nullrate ist ${nul} je Minute. Wie groß ist die Zählrate, die vom Präparat stammt, in Impulsen je Minute?`, wert: netto, einheit: '1/min', tol: 0.001, st: 0, fallen: [{ wert: netto + nul, hinweis: 'Die Nullrate muss noch abgezogen werden.' }, { wert: (netto + nul) * min - nul, hinweis: 'Erst durch die Messzeit teilen, dann die Nullrate abziehen.' }], weg: [`Gesamtrate: $\\frac{${(netto + nul) * min}}{${min}\\,\\text{min}} = ${netto + nul}\\,\\frac{1}{\\text{min}}$`, `Ohne Nullrate: $${netto + nul} - ${nul} = ${netto}\\,\\frac{1}{\\text{min}}$`] }; },
        { frage: 'Ein Präparat: Papier ändert die Zählrate kaum, 5 mm Aluminium senken sie fast auf die Nullrate. Was sendet es vor allem aus?', richtig: 'Betastrahlung', falsch: ['Alphastrahlung', 'Gammastrahlung'] },
        { frage: 'Ein Präparat: Schon ein Blatt Papier senkt die Zählrate auf die Nullrate. Was sendet es aus?', richtig: 'Alphastrahlung', falsch: ['Betastrahlung', 'Gammastrahlung'] },
        { frage: 'Ein Magnetfeld zeigt in die Blattebene hinein. Alphateilchen fliegen auf dem Blatt nach oben. Wohin werden sie abgelenkt?', richtig: 'nach links', falsch: ['nach rechts', 'gar nicht', 'aus dem Blatt heraus'], warum: { 'nach rechts': 'So bewegen sich die negativen Elektronen.' } },
        { frage: 'Im elektrischen Feld zwischen zwei Platten werden Betateilchen (β⁻) abgelenkt. Wohin?', richtig: 'zur positiven Platte', falsch: ['zur negativen Platte', 'gar nicht'] },
        { frage: 'Ein Apfel wird mit Gammastrahlung bestrahlt, um Keime abzutöten. Ist er danach radioaktiv?', richtig: 'nein, er wird dadurch nicht radioaktiv', falsch: ['ja, er speichert die Strahlung', 'ja, für einige Tage'], erkl: 'Bestrahlung ist nicht dasselbe wie Verunreinigung mit radioaktiven Stoffen.' },
        { frage: 'Welche Eigenschaft nutzt man beim Sterilisieren verpackter Spritzen?', richtig: 'Gammastrahlung durchdringt die Packung', falsch: ['Alphastrahlung tötet Keime durch die Folie', 'Die Spritzen werden durch die Strahlung heiß', 'Die Spritzen werden selbst zu Strahlern'], warum: { 'Alphastrahlung tötet Keime durch die Folie': 'Alphastrahlung bleibt schon in der Verpackung stecken.', 'Die Spritzen werden durch die Strahlung heiß': 'Die Erwärmung reicht bei Weitem nicht.', 'Die Spritzen werden selbst zu Strahlern': 'Gammastrahlung macht die Spritzen nicht radioaktiv.' } },
      ],
      schwer: [
        { art: 'offen', frage: 'Plane ein Experiment, mit dem du herausfindest, ob ein Präparat Alpha-, Beta- oder Gammastrahlung aussendet.', muster: 'Zuerst die Nullrate messen. Dann das Zählrohr dicht vor das Präparat stellen (wenige cm) und nacheinander ohne Abschirmung, mit Papier, mit 5 mm Aluminium und mit Blei gleich lange messen. Von jedem Wert die Nullrate abziehen. Stoppt Papier: Alpha. Stoppt erst Aluminium: Beta. Bleibt ein Rest hinter Aluminium: Gamma. Nur befugte Lehrkräfte handhaben das Präparat.', punkte: ['Nullrate messen und abziehen', 'gleiche Messzeit und gleicher Abstand', 'Papier, Aluminium, Blei nacheinander', 'Schlussfolgerung je Ergebnis'] },
        { art: 'offen', frage: 'Ein Alphastrahler außerhalb des Körpers gilt als wenig gefährlich, eingeatmet als sehr gefährlich. Erkläre.', muster: 'Alphateilchen kommen in Luft nur wenige Zentimeter weit und durchdringen die abgestorbene äußere Hautschicht nicht. Im Körper geben sie ihre ganze Energie auf sehr kurzer Strecke in lebendem Gewebe ab, weil sie stark ionisieren.', punkte: ['geringe Reichweite, Haut schirmt ab', 'starkes Ionisierungsvermögen', 'im Körper trifft die Energie lebende Zellen'] },
        { frage: 'Warum eignet sich Alphastrahlung nicht, um die Dicke eines Stahlblechs zu messen?', richtig: 'Sie kommt durch das Blech gar nicht hindurch.', falsch: ['Sie geht ungeschwächt hindurch.', 'Sie wird vom Blech beschleunigt.'] },
        { frage: 'Du misst dreimal dieselbe Probe je 10 s: 41, 55 und 46 Impulse. Was folgt?', richtig: 'Das ist normale Streuung des zufälligen Zerfalls. Längeres Messen macht den Mittelwert verlässlicher.', falsch: ['Das Zählrohr ist defekt.', 'Die Aktivität hat in dieser Zeit stark zugenommen.'] },
        () => { const nul = z.aus([20, 24, 30]), t = z.aus([4, 5, 10]), netto = z.schritt(120, 400, 40), rest = netto / 4; return { art: 'zahl', frage: `Nullrate ${nul} je Minute. Ohne Abschirmung zählst du in ${t} Minuten ${(netto + nul) * t} Impulse, mit Bleiplatte ${(rest + nul) * t} Impulse. Welcher Anteil der Strahlung des Präparats kommt durch die Platte? Antworte in Prozent.`, wert: 25, einheit: '%', tol: 0.005, st: 0, fallen: [{ wert: ((rest + nul) / (netto + nul)) * 100, hinweis: 'Zuerst von beiden Werten den Nulleffekt abziehen.' }], weg: [`Raten: $${netto + nul}$ und $${rest + nul}$ je Minute.`, `Ohne Nullrate: $${netto}$ und $${rest}$ je Minute.`, `$\\frac{${rest}}{${netto}} = 25\\,\\%$`] }; },
        { frage: 'Ein Alphateilchen und ein Elektron aus radioaktiven Quellen durchlaufen dasselbe Magnetfeld. Warum ist die Bahn des Alphateilchens viel weniger gekrümmt?', richtig: 'Es hat einen viel größeren Impuls, die doppelte Ladung gleicht das nicht aus.', falsch: ['Es hat weniger Ladung als ein Elektron.', 'Magnetfelder wirken auf positive Teilchen schwächer.'] },
      ] },
    { id: 'gleichung', titel: 'Zerfallsgleichungen', text: 'Tochterkerne bestimmen',
      leicht: [
        zerfall('a'),
        { frage: 'Was ändert sich beim Gammazerfall?', richtig: 'weder Massenzahl noch Kernladungszahl', falsch: ['die Massenzahl sinkt um 1', 'die Kernladungszahl steigt um 1'] },
        { frage: 'Was passiert beim β⁻-Zerfall im Kern?', richtig: 'Ein Neutron wird zu einem Proton, ein Elektron entsteht.', falsch: ['Ein Elektron der Hülle wird herausgeschleudert.', 'Ein Proton wird zu einem Neutron, ein Elektron entsteht.'] },
        { frage: 'Welches Teilchen ist ein Alphateilchen?', richtig: n(4, 2, 'He'), falsch: [n(2, 4, 'He'), n(4, 4, 'Be')] },
      ],
      mittel: [
        zerfall('b'),
        zerfall('a'),
        () => { const [a, p, m] = z.aus([ALPHA[1], ALPHA[5]]); const was = z.aus(['Massenzahl', 'Kernladungszahl']); return { art: 'zahl', frage: `${n(a, p, m)} zerfällt nacheinander durch einen Alpha- und zwei β⁻-Zerfälle. Wie groß ist danach die ${was}?`, wert: was === 'Massenzahl' ? a - 4 : p, einheit: '', tol: 0.001, st: 0, fallen: was === 'Massenzahl' ? [{ wert: a - 6, hinweis: 'Elektronen ändern die Massenzahl nicht.' }] : [{ wert: p - 2, hinweis: 'Jeder β⁻-Zerfall erhöht Z um 1.' }], weg: [`Alpha: $A = ${a - 4}$, $Z = ${p - 2}$`, `Zweimal $\\beta^-$: $A = ${a - 4}$, $Z = ${p}$`] }; },
      ],
      schwer: [
        () => { const [a0, z0, m, a1, z1, t] = z.aus([[238, 92, 'U', 206, 82, 'Pb'], [232, 90, 'Th', 208, 82, 'Pb'], [235, 92, 'U', 207, 82, 'Pb'], [237, 93, 'Np', 209, 83, 'Bi']]), na = (a0 - a1) / 4, nb = z1 - (z0 - 2 * na); const was = z.aus(['Alphazerfälle', 'β⁻-Zerfälle']); return { art: 'zahl', frage: `In einer Zerfallsreihe wird aus ${n(a0, z0, m)} am Ende ${n(a1, z1, t)}. Wie viele ${was} finden statt?`, wert: was === 'Alphazerfälle' ? na : nb, einheit: '', tol: 0.001, st: 0, tipp: 'Nur Alphazerfälle ändern die Massenzahl.', weg: [`Alpha: $\\frac{${a0} - ${a1}}{4} = ${na}$`, `Danach wäre $Z = ${z0} - 2 \\cdot ${na} = ${z0 - 2 * na}$.`, `Bis $Z = ${z1}$ sind ${nb} β⁻-Zerfälle nötig.`] }; },
        { art: 'offen', frage: 'Stelle die Zerfallsgleichung für den β⁻-Zerfall von Strontium-90 ($Z = 38$) auf und erkläre, was im Kern geschieht. Tochterelement ist Yttrium (Y).', muster: '$^{90}_{38}\\text{Sr} \\to \\;^{90}_{39}\\text{Y} + \\;^{0}_{-1}\\text{e} + \\bar\\nu_e$. Ein Neutron wandelt sich in ein Proton um, dabei entstehen ein Elektron und ein Antineutrino, die den Kern verlassen.', punkte: ['A bleibt 90, Z wird 39', 'Elektron und Antineutrino', 'Neutron wird zu Proton'] },
        { frage: 'Welche Größen bleiben bei jedem Zerfall erhalten?', richtig: ['die Gesamtzahl der Nukleonen', 'die Gesamtladung'], falsch: ['die Zahl der Protonen', 'das chemische Element'] },
        zerfall('b'),
      ] },
  ],
};

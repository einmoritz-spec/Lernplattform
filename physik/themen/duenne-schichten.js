import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const schicht = {
  svg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="var(--text)">
  <rect x="20" y="80" width="250" height="60" fill="var(--z-wasser)" opacity="0.3"/><line x1="20" y1="80" x2="270" y2="80" stroke="var(--text)"/><line x1="20" y1="140" x2="270" y2="140" stroke="var(--text)"/>
  <line x1="70" y1="15" x2="115" y2="80" stroke="var(--text)" stroke-width="2.5"/><line x1="115" y1="80" x2="160" y2="15" stroke="var(--z-blau)" stroke-width="2.5"/>
  <polyline points="115,80 135,140 155,80 200,15" fill="none" stroke="var(--z-orange)" stroke-width="2.5"/>
  <text x="168" y="22" fill="var(--z-blau)">1</text><text x="208" y="22" fill="var(--z-orange)">2</text>
  <text x="282" y="50">n₁</text><text x="282" y="115">n (Schicht)</text><text x="282" y="175">n₂</text>
  <line x1="38" y1="82" x2="38" y2="138" stroke="var(--text)" stroke-width="1.5"/><text x="46" y="115">d</text>
  <text x="180" y="200" text-anchor="middle" font-size="13" fill="var(--grau)">schräg gezeichnet, damit man beide Strahlen sieht</text></svg>`,
  alt: 'Lichtstrahl auf eine dünne Schicht: Ein Teil wird an der Oberseite reflektiert, ein Teil erst an der Unterseite. Beide Reflexe überlagern sich.',
};

export default {
  einstieg: 'Seifenwasser ist farblos, und doch schillern Seifenblasen bunt. Brillengläser schimmern grünlich oder violett, obwohl nichts darauf gemalt ist. Die Farben entstehen durch Interferenz an hauchdünnen Schichten.',
  abschnitte: [
    { titel: 'Zwei Reflexe an einer dünnen Schicht', teile: [
      'Trifft Licht auf eine dünne Schicht, wird ein kleiner Teil schon an der Oberseite reflektiert (Strahl 1), ein weiterer erst an der Unterseite (Strahl 2). Beide stammen aus derselben Welle, sind also kohärent und interferieren.',
      { art: 'bild', ...schicht },
      'Ob sie sich verstärken, hängt von zwei Dingen ab.',
      '**Erstens** vom Umweg. Strahl 2 läuft bei senkrechtem Einfall zusätzlich $2d$ durch die Schicht. Dort ist die Wellenlänge nur $\\frac{\\lambda}{n}$. Man rechnet deshalb mit dem **optischen Gangunterschied** $2 \\cdot n \\cdot d$ und kann ihn mit der Vakuumwellenlänge vergleichen.',
      '**Zweitens** von **Phasensprüngen** bei der Reflexion. Sie entsprechen der Reflexion am festen und losen Seilende:',
      { art: 'merke', text: 'Wird Licht an einem **optisch dichteren** Stoff (größeres $n$) reflektiert, gibt es einen Phasensprung um $\\pi$, also eine halbe Wellenlänge. An einem optisch dünneren Stoff gibt es keinen.' },
      { art: 'tabelle', titel: 'Senkrechter Einfall, k = 0, 1, 2, …', kopf: ['Phasensprünge', 'Reflex verstärkt', 'Reflex geschwächt', 'Beispiel'], zeilen: [['genau einer', '$2nd = (k+\\frac12)\\lambda$', '$2nd = k\\lambda$', 'Seifenhaut in Luft'], ['keiner oder zwei', '$2nd = k\\lambda$', '$2nd = (k+\\frac12)\\lambda$', 'Vergütung auf Glas']] },
    ] },
    { titel: 'Farben an Seifenblasen und Ölfilmen', teile: [
      'In weißem Licht erfüllt eine Schicht mit bestimmter Dicke die Bedingung für Verstärkung nur für manche Wellenlängen. Andere werden geschwächt. Der Reflex ist deshalb farbig. Weil die Haut oben dünner ist als unten, siehst du farbige Streifen, die wandern, während die Flüssigkeit abläuft.',
      { art: 'bild', src: 'bilder/duenne-schichten.webp', breit: 310, alt: 'Seifenhaut in einem Drahtrahmen mit waagerechten bunten Streifen.',
        unterschrift: 'Eine frisch gezogene Seifenhaut: Unter dem Gewicht wird sie nach unten dicker, deshalb wechseln die Farben in waagerechten Streifen.',
        quelle: { titel: 'GenerationSoapFilm', urheber: 'Emmanuelle rio slr', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:GenerationSoapFilm.jpg', aenderung: 'verkleinert' } },
      { art: 'modul', laden: () => import('../module/duenne-schichten-film.js'), titel: 'Dicke und Farbe', text: 'Vergrößere die Dicke der Seifenhaut von null an und beobachte Kurve und Farbe. Schalte dann auf die Vergütung und suche die Dicke, bei der Grün kaum reflektiert wird.' },
      'Ist die Seifenhaut viel dünner als die Wellenlänge, bleibt nur der Phasensprung: Alle Farben löschen sich im Reflex aus, die Stelle wirkt schwarz. Kurz darauf platzt die Blase meist.',
      'Ist die Schicht viele Wellenlängen dick, werden so viele Wellenlängen zugleich verstärkt, dass das Auge Weiß sieht. Außerdem ist gewöhnliches Licht nur über wenige Mikrometer kohärent. Darum schillert eine Fensterscheibe nicht.',
      { art: 'mehr', titel: 'Schräger Blick', teile: [
        'Unter dem Einfallswinkel $\\alpha$ (in Luft) ist der optische Gangunterschied kleiner:',
        { art: 'formel', tex: '\\Delta s_{opt} = 2d \\cdot \\sqrt{n^2 - \\sin^2\\alpha}', groessen: [['d', 'Schichtdicke', 'm'], ['n', 'Brechzahl der Schicht (außen Luft)', ''], ['\\alpha', 'Einfallswinkel', '°']], text: 'Die Phasensprünge kommen wie oben dazu. Deshalb ändern sich die Farben, wenn du den Kopf bewegst.' },
      ] },
    ] },
    { titel: 'Entspiegeln: die Vergütung', teile: [
      'An einer Glasfläche werden etwa 4 % des Lichts reflektiert. Kameraobjektive haben viele Flächen, da gehen Licht und Kontrast verloren. Man bedampft sie mit einer Schicht, deren Brechzahl zwischen der von Luft und Glas liegt, oft Magnesiumfluorid ($n = 1{,}38$).',
      'Jetzt haben beide Reflexionen einen Phasensprung. Die Reflexe löschen sich am besten, wenn $2nd = \\frac{\\lambda}{2}$ ist:',
      { art: 'formel', tex: 'd = \\frac{\\lambda}{4n}', groessen: [['d', 'kleinste Dicke der Vergütung', 'm'], ['\\lambda', 'Wellenlänge im Vakuum', 'm'], ['n', 'Brechzahl der Schicht', '']] },
      'Man wählt $\\lambda$ um 550 nm (Grün), weil das Auge dort am empfindlichsten ist. Für Blau und Rot passt die Dicke schlechter, ihr Restreflex gibt dem Glas den violetten Schimmer. Ganz verschwindet auch Grün nicht, weil die beiden Reflexe nicht gleich stark sind.',
      { art: 'irrtum', falsch: 'Eine entspiegelnde Schicht verschluckt das reflektierte Licht.', richtig: 'Die Reflexe löschen sich durch Interferenz aus. Die Energie geht stattdessen mit dem durchgehenden Licht weiter.' },
    ] },
    { titel: 'Interferometer und Spektren', teile: [
      'Die Interferenz macht winzige Längen messbar, und Gitter zerlegen Licht so fein, dass man Stoffe an ihm erkennt.',
      { art: 'mehr', titel: 'Nur eA: Michelson-Interferometer', teile: [
        'Ein **Strahlteiler** (halbdurchlässiger Spiegel) teilt einen Laserstrahl. Beide Teile laufen zu je einem Spiegel, kommen zurück und überlagern sich auf einem Schirm. Verschiebt man einen Spiegel um $\\Delta x$, ändert sich ein Weg um $2\\,\\Delta x$. Bei jeder Änderung um $\\lambda$ wird die Mitte einmal von hell über dunkel wieder hell.',
        { art: 'formel', tex: '2 \\cdot \\Delta x = N \\cdot \\lambda', groessen: [['\\Delta x', 'Verschiebung des Spiegels', 'm'], ['N', 'Zahl der Wechsel von hell über dunkel zurück zu hell', ''], ['\\lambda', 'Wellenlänge im Arm', 'm']] },
        { art: 'modul', laden: () => import('../module/duenne-schichten-michelson.js'), titel: 'Spiegel verschieben', text: 'Verschiebe den Spiegel langsam und zähle, wie oft die Mitte hell wird. Vergleiche mit 2·Δx : λ. Die Verschiebung ist stark vergrößert gezeichnet.' },
        'So misst man Längenänderungen, Brechzahlen von Gasen oder Unebenheiten von Flächen. Gravitationswellendetektoren sind riesige Interferometer mit kilometerlangen Armen. Michelson und Morley fanden 1887 mit einem solchen Aufbau keinen messbaren Einfluss der Erdbewegung auf die Lichtgeschwindigkeit.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Spektren und Spektralanalyse', teile: [
        'Ein **Spektroskop** zerlegt Licht mit einem Gitter oder Prisma. Am Gitter wird Rot am stärksten abgelenkt, und die Ablenkung folgt $d \\sin\\alpha = k\\lambda$. Am Prisma wird Violett am stärksten abgelenkt, die Abstände hängen vom Glas ab.',
        { art: 'tabelle', kopf: ['Spektrum', 'Aussehen', 'Entstehung'], zeilen: [['kontinuierliches Emissionsspektrum', 'lückenloses Farbband', 'glühende feste Körper, Flüssigkeiten, sehr dichte Gase'], ['Linienemissionsspektrum', 'einzelne helle Linien auf Dunkel', 'angeregte dünne Gase und Dämpfe'], ['Absorptionsspektrum', 'dunkle Linien im Farbband', 'weißes Licht durchquert ein kühleres Gas, das bestimmte Wellenlängen aufnimmt']] },
        'Jedes Element hat seine eigenen Linien, und es nimmt genau die Wellenlängen auf, die es auch aussenden kann. Die **Spektralanalyse** erkennt so Stoffe, auch in weit entfernten Sternen. Die dunklen **Fraunhoferlinien** im Sonnenspektrum verraten Gase in der Sonnenatmosphäre. Natrium etwa zeigt eine gelbe Linie bei 589 nm, Wasserstoff Linien bei 656, 486, 434 und 410 nm.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Seifenhaut im Rahmen', frage: 'Wie ändern sich die Farben, während die Haut abläuft?',
      material: ['Wasser mit Spülmittel und etwas Glycerin oder Zucker', 'ein Drahtring oder Rahmen', 'eine flache Schale', 'eine helle Fläche (weißer Himmel oder weißes Blatt unter einer Lampe)', 'ein dunkler Hintergrund'],
      sicherheit: 'Seifenlauge brennt in den Augen. Wische Spritzer auf, der Boden wird rutschig.',
      schritte: ['Tauche den Rahmen ein und halte ihn senkrecht.', 'Stelle dich so, dass sich die helle Fläche in der Haut spiegelt, dahinter Dunkles.', 'Beobachte ein bis zwei Minuten lang, was sich oben und unten tut.'],
      beobachtung: 'Es bilden sich waagerechte farbige Streifen, die langsam nach unten wandern und oben breiter werden. Oft erscheint oben ein dunkler, fast unsichtbarer Bereich, kurz bevor die Haut reißt. Zugluft wirbelt die Muster durcheinander, und manche Haut platzt schon vorher.',
      auswertung: ['Die Haut wird durch die Schwerkraft oben dünner: Keilform. Jede Dicke verstärkt andere Wellenlängen. Der dunkle Bereich ist viel dünner als die Wellenlänge.'] },
    { titel: 'Ölfilm auf Wasser', frage: 'Welche Farben zeigt ein sehr dünner Ölfilm?',
      material: ['eine dunkle Schale mit Wasser', 'ein Tropfen durchsichtiger Nagellack oder Speiseöl', 'Tageslicht', 'ein Streifen schwarzes Papier'],
      sicherheit: 'Lüfte bei Nagellack gut und halte ihn von Flammen fern. Entsorge den Film mit Papier im Restmüll, nicht im Ausguss.',
      schritte: ['Lass das Wasser zur Ruhe kommen.', 'Gib einen Tropfen aus geringer Höhe auf die Mitte.', 'Betrachte die Oberfläche schräg so, dass sich der Himmel darin spiegelt.', 'Mit Nagellack: Ziehe das Papier unter dem Film durch und lass es trocknen.'],
      beobachtung: 'Nagellack bildet einen hauchdünnen Film mit farbigen Ringen und Flecken, der auf dem Papier bunt bleibt. Speiseöl bildet oft nur dicke Tropfen, die nicht schillern.',
      auswertung: ['Nur sehr dünne, breit ausgelaufene Schichten zeigen Interferenzfarben. Die Farbe verrät Stellen gleicher Dicke, beim Kippen verschiebt sie sich.'] },
  ],
  merken: [
    { titel: 'Zwei Reflexe', text: 'An Ober- und Unterseite reflektiertes Licht interferiert. Optischer Gangunterschied bei senkrechtem Einfall: $2nd$.' },
    { titel: 'Phasensprung', text: 'Reflexion am optisch dichteren Stoff: Sprung um $\\pi$. Am dünneren: keiner.' },
    { titel: 'Seifenhaut', text: 'Ein Sprung: Verstärkung für $2nd = (k+\\frac12)\\lambda$. Sehr dünne Haut wirkt schwarz.' },
    { titel: 'Vergütung', text: 'Zwei Sprünge: Auslöschung des Reflexes für $d = \\frac{\\lambda}{4n}$.' },
    { titel: 'Nur eA', text: 'Michelson-Interferometer: $2\\Delta x = N\\lambda$. Linienspektren kennzeichnen Elemente.' },
  ],
  uebungen: [
    { id: 'schichten', titel: 'Dünne Schichten', text: 'Phasensprung, Farben, Vergütung',
      leicht: [
        { frage: 'Licht läuft in Luft und wird an Glas reflektiert. Was gilt?', richtig: 'Es gibt einen Phasensprung um π.', falsch: ['Es gibt keinen Phasensprung.', 'Die Frequenz halbiert sich.', 'Die Wellenlänge verdoppelt sich.'] },
        { frage: 'An der Unterseite einer Seifenhaut läuft Licht von Seifenwasser gegen Luft. Was passiert bei der Reflexion?', richtig: 'kein Phasensprung', falsch: ['Sprung um π', 'Sprung um π/2', 'es wird nichts reflektiert'] },
        { frage: 'Wie dick muss die dünnste Vergütung sein?', richtig: 'ein Viertel der Wellenlänge in der Schicht', falsch: ['eine halbe Wellenlänge in der Schicht', 'eine ganze Wellenlänge in der Schicht', 'so dick wie möglich'] },
        { art: 'sortieren', frage: 'Entstehen die Farben durch Interferenz an dünnen Schichten?', gruppen: { ja: ['schillernde Seifenblase', 'Ölfleck auf nasser Straße', 'Anlauffarben auf erhitztem Stahl'], nein: ['Regenbogen', 'rotes Buntglas', 'grünes Blatt'] } },
        { art: 'luecken', frage: 'Setze ein.', text: 'Bei einer dünnen Schicht interferiert das an der {Oberseite} reflektierte Licht mit dem an der {Unterseite} reflektierten. Beide sind {kohärent}.', dazu: ['unabhängig', 'Kante'] },
      ],
      mittel: [
        () => { const l = z.aus([480, 520, 550, 600, 640]), n = z.aus([1.3, 1.38, 1.45]); const d = +(l / (4 * n)).toFixed(1); return { art: 'zahl', frage: `Eine Vergütung mit n = ${de(n)} auf Glas (n = 1,52) soll den Reflex bei ${l} nm unterdrücken. Wie dick ist die dünnste Schicht?`, sym: 'd', wert: d, einheit: 'nm', st: 1, tol: 0.006, fallen: [{ wert: +(l / 4).toFixed(1), hinweis: 'In der Schicht ist die Wellenlänge um den Faktor n kürzer.' }, { wert: +(l / (2 * n)).toFixed(1), hinweis: 'Der Umweg $2d$ soll eine halbe Wellenlänge sein.' }], weg: ['$d = \\frac{\\lambda}{4n}$', `$d = \\frac{${l}\\,\\text{nm}}{4 \\cdot ${tz(n)}} \\approx ${tz(d, 1)}\\,\\text{nm}$`] }; },
        () => { const d = z.aus([95, 100, 105, 110, 115, 120, 130]), n = 1.33; const l = +(4 * n * d).toFixed(1); return { art: 'zahl', frage: `Eine Seifenhaut (n = 1,33) in Luft ist ${d} nm dick. Welche Wellenlänge wird im senkrechten Reflex am stärksten verstärkt?`, sym: '\\lambda', wert: l, einheit: 'nm', st: 0, tol: 0.006, fallen: [{ wert: +(2 * n * d).toFixed(1), hinweis: 'Diese Wellenlänge wird ausgelöscht: Vergiss den Phasensprung nicht.' }, { wert: 4 * d, hinweis: 'Die Brechzahl fehlt.' }], weg: ['Ein Phasensprung, $k = 0$: $2nd = \\frac{\\lambda}{2}$', `$\\lambda = 4nd = 4 \\cdot 1{,}33 \\cdot ${d}\\,\\text{nm} \\approx ${tz(l, 0)}\\,\\text{nm}$`] }; },
        { frage: 'Warum schimmert ein vergütetes Objektiv violett?', richtig: 'Grün wird kaum reflektiert, von Rot und Blau bleibt mehr Reflex übrig.', falsch: ['Die Schicht ist mit einem violetten Farbstoff eingefärbt, der etwas Licht zurückwirft.', 'Das Glas verschluckt fast alle Farben und wirft vor allem das violette Licht zurück.', 'In der dünnen Schicht wird aus dem grünen Licht neues violettes Licht erzeugt.'] },
        { frage: 'Eine Seifenhaut erscheint im Reflex an einer Stelle schwarz. Was sagt das?', richtig: 'Sie ist dort viel dünner als die Lichtwellenlänge.', falsch: ['Sie ist dort viel dicker als die Kohärenzlänge des Lichts.', 'Sie verschluckt an dieser Stelle das ganze einfallende Licht.', 'An dieser Stelle gibt es an keiner Grenzfläche einen Phasensprung.'] },
      ],
      schwer: [
        () => { const d = z.aus([350, 400, 450, 550]); const s = 2 * 1.33 * d; const ls = []; for (let k = 0; k < 9; k++) { const l = s / (k + 0.5); if (l >= 380 && l <= 780) ls.push(Math.round(l)); } const txt = (a) => a.map((x) => `${x} nm`).join(' und '); const null2 = []; for (let k = 1; k < 9; k++) { const l = s / k; if (l >= 380 && l <= 780) null2.push(Math.round(l)); } return { frage: `Eine Seifenhaut (n = 1,33, d = ${d} nm) in Luft wird senkrecht mit weißem Licht beleuchtet. Welche sichtbaren Wellenlängen (380 nm bis 780 nm) werden im Reflex maximal verstärkt?`, richtig: txt(ls), falsch: [txt(null2), txt([...ls, ...null2].sort((a, b) => b - a)), 'keine, der Reflex bleibt farblos'], erkl: 'Ein Phasensprung: Verstärkung für $\\lambda = \\frac{2nd}{k + 1/2}$.', weg: [`$2nd = ${tz(s, 0)}\\,\\text{nm}$`, `$\\lambda = \\frac{2nd}{k+\\frac12}$ für $k = 0, 1, 2, \\dots$, nur Werte im sichtbaren Bereich: ${txt(ls)}`] }; },
        { art: 'zahl', frage: 'Ein Ölfilm (n = 1,50) schwimmt auf Wasser (n = 1,33). Bei senkrechtem Blick wird 600 nm maximal verstärkt. Wie dick ist der Film mindestens?', sym: 'd', wert: 100, einheit: 'nm', fallen: [{ wert: 200, hinweis: 'Oben gibt es einen Phasensprung, unten nicht: $2nd = \\frac{\\lambda}{2}$.' }, { wert: 150, hinweis: 'Die Brechzahl des Öls fehlt.' }], weg: ['Reflexion Luft gegen Öl: Sprung. Öl gegen Wasser (dünner): kein Sprung.', '$d = \\frac{\\lambda}{4n} = \\frac{600\\,\\text{nm}}{4 \\cdot 1{,}50} = 100\\,\\text{nm}$'] },
        { art: 'offen', frage: 'Begründe, warum die Brechzahl der Vergütung zwischen der von Luft und Glas liegen sollte und warum der Reflex nicht für alle Farben verschwindet.', muster: 'Liegt n dazwischen, haben beide Reflexionen einen Phasensprung, und mit d = λ/(4n) sind die Reflexe gegenphasig. Damit sie sich auch fast auslöschen, müssen sie ähnlich stark sein, ideal ist n = Wurzel aus der Brechzahl des Glases. Die Dicke passt nur für eine Wellenlänge genau, für andere ist die Phasendifferenz nicht π.', punkte: ['beide Reflexionen mit Phasensprung', 'ähnlich starke Reflexe nötig', 'Dicke passt nur für eine Wellenlänge'] },
        { art: 'offen', frage: 'Warum zeigt eine Seifenhaut Farben, eine 4 mm dicke Fensterscheibe aber nicht?', muster: 'Bei der Scheibe ist der Gangunterschied etwa 12 mm, viel größer als die Kohärenzlänge von Tageslicht. Die beiden Reflexe haben keine feste Phasenbeziehung mehr. Außerdem lägen die verstärkten Wellenlängen so dicht, dass das Auge Weiß sähe.', punkte: ['Gangunterschied viel zu groß', 'Kohärenzlänge von weißem Licht sehr kurz', 'viele Wellenlängen gleichzeitig ergeben Weiß'] },
      ] },
    { id: 'geraete', titel: 'Interferometer und Spektren', text: 'Nur eA: Messen mit Interferenz',
      leicht: [
        { frage: 'Welches Bauteil teilt beim Michelson-Interferometer den Strahl?', richtig: 'ein halbdurchlässiger Spiegel', falsch: ['ein Polarisationsfilter', 'eine Sammellinse', 'ein Prisma'] },
        { art: 'zuordnen', frage: 'Welches Spektrum entsteht?', paare: [['Glühdraht einer Lampe', 'lückenloses Farbband'], ['leuchtende Natriumdampflampe', 'helle Einzellinien'], ['Sonnenlicht, fein zerlegt', 'Farbband mit dunklen Linien']], dazu: ['nur eine weiße Linie'] },
        { frage: 'Wie erkennt man Elemente durch Spektralanalyse?', richtig: 'an der Lage ihrer Linien', falsch: ['an der Helligkeit der Lampe', 'an der Breite des ganzen Farbbands', 'an der Lichtgeschwindigkeit im Gas'] },
        { frage: 'Welche Farbe wird von einem Prisma am stärksten abgelenkt, welche vom Gitter?', richtig: 'Prisma: Violett, Gitter: Rot', falsch: ['Prisma: Rot, Gitter: Violett', 'bei beiden Violett', 'bei beiden Rot'] },
      ],
      mittel: [
        () => { const l = z.aus([532, 589, 633, 650]), N = z.aus([100, 200, 500, 1000]); const x = +((N * l) / 2000).toFixed(2); return { art: 'zahl', frage: `Beim Verschieben eines Spiegels im Michelson-Interferometer zählst du ${N} Hell-Dunkel-Wechsel (λ = ${l} nm). Um wie viel wurde der Spiegel verschoben?`, sym: '\\Delta x', wert: x, einheit: 'µm', st: 1, tol: 0.005, fallen: [{ wert: 2 * x, hinweis: 'Das Licht läuft hin und zurück: $2\\Delta x = N\\lambda$.' }, { wert: x * 1000, hinweis: 'Rechne nm in µm um.' }], weg: ['$\\Delta x = \\frac{N \\lambda}{2}$', `$\\Delta x = \\frac{${N} \\cdot ${l}\\,\\text{nm}}{2} = ${tz(x * 1000, 0)}\\,\\text{nm} \\approx ${tz(x, 1)}\\,\\text{µm}$`] }; },
        { art: 'zahl', frage: 'Ein Spiegel wird um 25,3 µm verschoben, dabei zählt man 80 Hell-Dunkel-Wechsel. Wie groß ist die Wellenlänge?', sym: '\\lambda', wert: 632.5, einheit: 'nm', st: 0, tol: 0.006, fallen: [{ wert: 316, hinweis: 'Der Wegunterschied ist doppelt so groß wie die Verschiebung.' }], weg: ['$\\lambda = \\frac{2 \\Delta x}{N} = \\frac{2 \\cdot 25{,}3\\,\\text{µm}}{80} \\approx 633\\,\\text{nm}$'] },
        { frage: 'Ein Stern zeigt dunkle Linien genau bei den Wellenlängen, die Wasserstoff im Labor aussendet. Was folgt?', richtig: 'Zwischen dem heißen Inneren und uns liegt Wasserstoffgas, das dieses Licht aufnimmt.', falsch: ['Im Stern gibt es überhaupt keinen Wasserstoff, deshalb fehlt genau dessen Licht im Spektrum.', 'Wasserstoff im Weltall sendet dunkles Licht aus, das sich dem Sternenlicht überlagert.', 'Die Linien entstehen, weil die Lufthülle der Erde genau diese Wellenlängen zur Seite streut.'] },
      ],
      schwer: [
        { art: 'zahl', frage: 'In einem Arm eines Michelson-Interferometers steht eine 10,0 cm lange, zuerst leergepumpte Röhre. Wird Luft eingelassen, zählt man 92 Wechsel (λ = 633 nm, im Vakuum). Wie groß ist die Brechzahl der Luft minus 1? Gib den Wert in Zehntausendsteln an.', sym: '(n-1) \\cdot 10^4', wert: 2.91, einheit: '', st: 2, tol: 0.01, fallen: [{ wert: 5.82, hinweis: 'Das Licht läuft zweimal durch die Röhre.' }], weg: ['Der optische Weg ändert sich um $2 L (n-1) = N\\lambda$.', '$n - 1 = \\frac{92 \\cdot 633 \\cdot 10^{-9}\\,\\text{m}}{2 \\cdot 0{,}100\\,\\text{m}} \\approx 2{,}91 \\cdot 10^{-4}$'] },
        { art: 'offen', frage: 'Beschreibe den Aufbau eines Michelson-Interferometers und erkläre, warum es sehr empfindlich auf Längenänderungen reagiert.', muster: 'Laser, Strahlteiler, zwei Spiegel in senkrechten Armen und ein Schirm. Die beiden zurückkehrenden Teilstrahlen überlagern sich. Schon eine Verschiebung um λ/4, also rund 160 nm, ändert den Gangunterschied um λ/2 und macht aus hell dunkel.', punkte: ['Strahlteiler und zwei Spiegel', 'Überlagerung auf dem Schirm', 'λ/4 Verschiebung reicht für hell zu dunkel'] },
        { art: 'offen', frage: 'Eine Gasentladungslampe zeigt am Gitter (d = 2,00 µm) eine Linie 1. Ordnung bei 17,1°. Bestimme λ und erkläre, wie du das Element findest.', muster: 'λ = d·sin α = 2000 nm · 0,294 = 588 nm. Man vergleicht diese und weitere Linien mit Tabellen der Spektrallinien. Ein Wert um 589 nm passt zu Natrium. Sicher wird die Zuordnung erst, wenn mehrere Linien passen oder die Messung genau genug ist, denn auch andere Elemente haben Linien in der Nähe, etwa Helium bei 588 nm.', punkte: ['λ ≈ 588 nm', 'Vergleich mit Tabellenwerten', 'mehrere Linien nutzen und Messunsicherheit beachten'] },
        { frage: 'Im Michelson-Interferometer wird statt eines Lasers weißes Licht benutzt. Wann sieht man noch Interferenz?', richtig: 'nur wenn beide Arme fast auf Mikrometer gleich lang sind', falsch: ['bei jeder Armlänge genauso gut wie mit dem Laser', 'nie, weil weißes Licht nicht interferieren kann', 'nur wenn ein Arm doppelt so lang ist wie der andere'] },
      ] },
  ],
};

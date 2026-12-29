import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const EL = [['H', 'Wasserstoff', 1, 1], ['He', 'Helium', 2, 4], ['Li', 'Lithium', 3, 7], ['C', 'Kohlenstoff', 6, 14], ['N', 'Stickstoff', 7, 14], ['O', 'Sauerstoff', 8, 18], ['Na', 'Natrium', 11, 23], ['Al', 'Aluminium', 13, 27], ['Cl', 'Chlor', 17, 37], ['K', 'Kalium', 19, 40], ['Fe', 'Eisen', 26, 56], ['Co', 'Cobalt', 27, 60], ['Sr', 'Strontium', 38, 90], ['I', 'Iod', 53, 131], ['Cs', 'Caesium', 55, 137], ['Au', 'Gold', 79, 197], ['Pb', 'Blei', 82, 206], ['Ra', 'Radium', 88, 226], ['U', 'Uran', 92, 235], ['U', 'Uran', 92, 238]];
const sym = (a, z_, s) => `$^{${a}}_{${z_}}\\text{${s}}$`;

export default {
  einstieg: 'Ein Goldring wirkt massiv. Fast seine gesamte Masse steckt aber in Atomkernen, die zusammen nur einen winzigen Bruchteil seines Volumens ausfüllen.',
  abschnitte: [
    { titel: 'Kern und Hülle', teile: [
      'Ein Atom besteht aus einem **Atomkern** und einer **Atomhülle** aus Elektronen. Das Atom hat einen Durchmesser von etwa $10^{-10}\\,\\text{m}$, der Kern nur etwa $10^{-15}$ bis $10^{-14}\\,\\text{m}$. Trotzdem trägt der Kern mehr als 99,9 % der Masse.',
      'Herausgefunden hat das eine Arbeitsgruppe um Ernest Rutherford. Hans Geiger und Ernest Marsden schossen ab 1909 **Alphateilchen** (schnelle, positiv geladene Heliumkerne) auf eine sehr dünne Goldfolie. Fast alle flogen nahezu geradeaus hindurch, ganz wenige wurden stark abgelenkt oder prallten sogar zurück.',
      { art: 'modul', laden: () => import('../module/atomkern-rutherford.js'), titel: 'Rutherfords Streuversuch', text: 'Verändere den Zielabstand. Wie genau muss ein Alphateilchen zielen, damit es stark abgelenkt wird? Probiere auch Aluminium und mehr Energie.' },
      'Daraus folgte 1911: Ein Atom ist fast leer. Die positive Ladung und fast die ganze Masse sind in einem sehr kleinen Kern vereint. Nur wer nah an ihm vorbeifliegt, spürt eine große abstoßende Kraft.',
    ] },
    { titel: 'Protonen, Neutronen und die Symbolschreibweise', teile: [
      'Der Kern besteht aus **Nukleonen**: den positiv geladenen **Protonen** und den ungeladenen **Neutronen**.',
      { art: 'tabelle', kopf: ['Teilchen', 'Ort', 'Ladung', 'Masse'], zeilen: [['Proton', 'Kern', '$+1{,}602 \\cdot 10^{-19}\\,\\text{C}$', '$1{,}6726 \\cdot 10^{-27}\\,\\text{kg}$'], ['Neutron', 'Kern', '0', '$1{,}6749 \\cdot 10^{-27}\\,\\text{kg}$'], ['Elektron', 'Hülle', '$-1{,}602 \\cdot 10^{-19}\\,\\text{C}$', '$9{,}109 \\cdot 10^{-31}\\,\\text{kg}$']] },
      { art: 'formel', tex: '^{A}_{Z}\\text{X} \\qquad A = Z + N', groessen: [['X', 'Elementsymbol', ''], ['Z', 'Kernladungszahl: Anzahl der Protonen', ''], ['N', 'Neutronenzahl', ''], ['A', 'Massenzahl: Anzahl der Nukleonen', '']] },
      '$Z$ ist zugleich die **Ordnungszahl** im Periodensystem und legt das Element fest. Ein neutrales Atom hat ebenso viele Elektronen wie Protonen. Beispiel: $^{23}_{11}\\text{Na}$ hat 11 Protonen, $23 - 11 = 12$ Neutronen und 11 Elektronen. Man schreibt auch kurz Na-23.',
      { art: 'modul', laden: () => import('../module/atomkern-bauen.js'), titel: 'Kerne bauen', text: 'Halte die Protonenzahl fest und ändere die Neutronenzahl. Welche Kerne sind stabil?' },
    ] },
    { titel: 'Isotope', teile: [
      'Atome desselben Elements können verschieden viele Neutronen haben. Solche Atomsorten heißen **Isotope**. Sie haben das gleiche $Z$ und verschiedene $A$. Chemisch verhalten sie sich fast gleich, denn dafür ist die Hülle zuständig.',
      { art: 'tabelle', kopf: ['Isotop', 'Protonen', 'Neutronen', 'Eigenschaft'], zeilen: [['$^{1}_{1}\\text{H}$', '1', '0', 'stabil, der häufigste Wasserstoff'], ['$^{2}_{1}\\text{H}$ (Deuterium)', '1', '1', 'stabil'], ['$^{3}_{1}\\text{H}$ (Tritium)', '1', '2', 'radioaktiv'], ['$^{12}_{6}\\text{C}$', '6', '6', 'stabil'], ['$^{14}_{6}\\text{C}$', '6', '8', 'radioaktiv']] },
      'Eine Atomsorte mit bestimmtem $Z$ und $A$ heißt **Nuklid**. In der **Nuklidkarte** sind alle bekannten Nuklide nach $Z$ und $N$ geordnet. Isotope stehen dort in einer Reihe nebeneinander.',
      'Die Atommasse im Periodensystem ist ein Mittelwert über das natürliche Isotopengemisch. Chlor besteht zu etwa 76 % aus Cl-35 und zu 24 % aus Cl-37, daher die Angabe 35,45.',
      { art: 'irrtum', falsch: 'Alle Isotope sind radioaktiv.', richtig: 'Isotope sind nur Varianten eines Elements. Viele sind stabil, zum Beispiel C-12 und C-13.' },
    ] },
    { titel: 'Was den Kern zusammenhält', teile: [
      'Die Protonen stoßen sich elektrisch ab, und auf so kleinem Abstand ist diese Kraft sehr groß. Die Massenanziehung ist viel zu schwach dagegen. Zusammengehalten wird der Kern von der **Kernkraft**, auch starke Wechselwirkung genannt.',
      { art: 'liste', punkte: ['Sie wirkt anziehend zwischen allen Nukleonen, gleich ob Proton oder Neutron.', 'Sie ist bei kleinen Abständen viel stärker als die elektrische Abstoßung.', 'Sie reicht nur etwa $10^{-15}\\,\\text{m}$ weit, also praktisch nur bis zum Nachbarn.'] },
      'Jedes Proton stößt **alle** anderen Protonen ab, die Kernkraft wirkt aber nur auf Nachbarn. Große Kerne brauchen deshalb einen Überschuss an Neutronen, die Anziehung ohne Abstoßung beisteuern. Leichte stabile Kerne haben meist etwa $N \\approx Z$, schwere deutlich $N > Z$. Jenseits von Blei ($Z = 82$) gibt es keinen stabilen Kern mehr.',
    ] },
  ],
  versuche: [
    { titel: 'Eine verborgene Form erraten', frage: 'Wie kann man etwas untersuchen, das man nicht sieht?',
      material: ['großer Karton als Deckel, auf vier gleich hohen Klötzen', 'ein Gegenstand, der darunter liegt (Holzklotz, Dose), von einer zweiten Person gewählt', 'mehrere Murmeln', 'Papier als Unterlage und Stift'],
      schritte: ['Eine Person legt den Gegenstand verdeckt unter den Karton.', 'Rolle Murmeln aus vielen Richtungen flach darunter.', 'Zeichne für jede Murmel ein, wo sie hinein- und wo sie wieder herausrollt.', 'Skizziere aus den Bahnen Lage, Größe und Form und vergleiche dann.'],
      beobachtung: 'Viele Murmeln rollen ungehindert durch. Einige werden abgelenkt oder kommen zurück. Größe und ungefähre Form lassen sich nach vielen Würfen gut angeben, feine Ecken meist nicht.',
      auswertung: ['So wie hier schließt man beim Streuversuch aus den Ablenkungen auf etwas Unsichtbares. Ein Unterschied: Die Murmel berührt das Hindernis, das Alphateilchen wird schon ohne Berührung durch die elektrische Kraft abgestoßen.'] },
    { titel: 'Mittlere Masse eines Gemischs', frage: 'Warum ist die Atommasse im Periodensystem meist keine ganze Zahl?',
      material: ['15 gleiche kleine Muttern', '5 etwas schwerere Muttern', 'Küchenwaage mit 0,1 g Anzeige'],
      schritte: ['Wiege eine Mutter jeder Sorte.', 'Wiege alle 20 zusammen und teile durch 20.', 'Berechne den Mittelwert auch aus den Anteilen 75 % und 25 %.'],
      beobachtung: 'Der Mittelwert liegt zwischen den beiden Einzelmassen, näher bei der häufigeren Sorte. Keine einzelne Mutter hat genau diese Masse.',
      auswertung: ['Genauso ist 35,45 die mittlere Masse von Chloratomen, obwohl jedes Atom die Massenzahl 35 oder 37 hat.'] },
  ],
  merken: [
    { titel: 'Aufbau', text: 'Ein Atom hat einen winzigen, schweren, positiven Kern und eine Hülle aus Elektronen.' },
    { titel: 'Nukleonen', text: 'Protonen und Neutronen. $Z$ Protonen, $N$ Neutronen, $A = Z + N$.' },
    { titel: 'Symbol', text: '$^{A}_{Z}\\text{X}$: oben die Massenzahl, unten die Kernladungszahl.' },
    { titel: 'Isotope', text: 'Gleiches Element (gleiches $Z$), verschiedene Neutronenzahl.' },
    { titel: 'Kernkraft', text: 'Sehr stark, anziehend, aber nur über etwa $10^{-15}\\,\\text{m}$. Sie überwindet die Abstoßung der Protonen.' },
    { titel: 'Rutherford', text: 'Wenige stark abgelenkte Alphateilchen zeigen: Ladung und Masse sitzen in einem sehr kleinen Kern.' },
  ],
  uebungen: [
    { id: 'symbol', titel: 'Nuklide lesen', text: 'Protonen, Neutronen, Elektronen und Isotope',
      leicht: [
        () => { const [s, n, p, a] = z.aus(EL); const was = z.aus(['Protonen', 'Neutronen', 'Elektronen']), w = was === 'Neutronen' ? a - p : p; return { art: 'zahl', frage: `Wie viele ${was} hat ein neutrales Atom ${sym(a, p, s)}?`, wert: w, einheit: '', tol: 0.001, st: 0, fallen: was === 'Neutronen' ? [{ wert: a, hinweis: 'Das ist die Zahl aller Nukleonen. Zieh die Protonen ab.' }, { wert: p, hinweis: 'Das ist die Zahl der Protonen.' }].filter((x) => x.wert !== w) : a === p ? [] : [{ wert: a, hinweis: 'Oben steht die Massenzahl. Die Protonenzahl steht unten.' }], weg: [`${n}: $Z = ${p}$, $A = ${a}$`, was === 'Neutronen' ? `$N = A - Z = ${a} - ${p} = ${a - p}$` : was === 'Protonen' ? `Protonen: $Z = ${p}$` : `Neutrales Atom: so viele Elektronen wie Protonen, also ${p}.`] }; },
        { frage: 'Was legt fest, um welches Element es sich handelt?', richtig: 'die Zahl der Protonen', falsch: ['die Zahl der Neutronen', 'die Zahl der Nukleonen'] },
        { frage: 'Welche Teilchen gehören zu den Nukleonen?', richtig: ['Protonen', 'Neutronen'], falsch: ['Elektronen'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Isotope haben die gleiche Zahl an {Protonen}, aber verschieden viele {Neutronen}. Deshalb haben sie verschiedene {Massenzahlen}.', dazu: ['Ladungszahlen', 'Hüllen'] },
      ],
      mittel: [
        () => { const [s, n, p, a] = z.aus(EL.slice(2)); const r = sym(a, p, s); return { frage: `Ein Kern von ${n} hat ${p} Protonen und ${a - p} Neutronen. Welche Schreibweise ist richtig?`, richtig: r, falsch: [sym(a - p, p, s), sym(p, a, s), sym(a + p, p, s)], erkl: 'Oben steht A = Z + N, unten Z.' }; },
        { frage: 'Welche zwei Nuklide sind Isotope desselben Elements?', richtig: '$^{14}_{6}\\text{C}$ und $^{12}_{6}\\text{C}$', falsch: ['$^{14}_{6}\\text{C}$ und $^{14}_{7}\\text{N}$', '$^{3}_{1}\\text{H}$ und $^{3}_{2}\\text{He}$'], warum: { '$^{14}_{6}\\text{C}$ und $^{14}_{7}\\text{N}$': 'Gleiche Massenzahl, aber verschiedene Protonenzahl.' } },
        () => { const [p1, m1, m2, s] = z.aus([[76, 35, 37, 'Chlor'], [69, 63, 65, 'Kupfer'], [60, 69, 71, 'Gallium'], [80, 11, 10, 'Bor']]), m = (p1 * m1 + (100 - p1) * m2) / 100; return { art: 'zahl', frage: `${s} besteht zu ${p1} % aus Atomen mit der Massenzahl ${m1} und zu ${100 - p1} % aus Atomen mit ${m2}. Wie groß ist die mittlere Massenzahl?`, wert: m, einheit: '', tol: 0.002, st: 2, fallen: [{ wert: (m1 + m2) / 2, hinweis: 'Die häufigere Sorte zählt stärker. Gewichte mit den Anteilen.' }], weg: [`$\\bar A = ${tz(p1 / 100)} \\cdot ${m1} + ${tz((100 - p1) / 100)} \\cdot ${m2} = ${tz(m, 2)}$`] }; },
        { frage: 'Warum reagieren C-12 und C-14 chemisch fast gleich?', richtig: 'Sie haben die gleiche Elektronenhülle.', falsch: ['Sie haben die gleiche Masse.', 'Sie haben die gleiche Neutronenzahl.'] },
        { art: 'zuordnen', frage: 'Was ist was?', paare: [['$Z$', 'Zahl der Protonen'], ['$N$', 'Zahl der Neutronen'], ['$A$', 'Zahl der Nukleonen'], ['Nuklid', 'Atomsorte mit festem $Z$ und $A$']] },
      ],
      schwer: [
        () => { const [s, n, p, a] = z.aus(EL.slice(3)), m = a * 1.66e-27; return { art: 'zahl', frage: `Schätze die Masse eines Atoms ${sym(a, p, s)}. Rechne mit $1{,}66 \\cdot 10^{-27}\\,\\text{kg}$ je Nukleon und gib das Ergebnis in der Einheit $10^{-27}\\,\\text{kg}$ an.`, wert: a * 1.66, einheit: '· 10⁻²⁷ kg', tol: 0.01, st: 1, fallen: [{ wert: p * 1.66, hinweis: 'Auch die Neutronen haben Masse: nimm die Massenzahl.' }], weg: [`$m \\approx A \\cdot 1{,}66 \\cdot 10^{-27}\\,\\text{kg} = ${a} \\cdot 1{,}66 \\cdot 10^{-27}\\,\\text{kg} = ${tz(m / 1e-27, 1)} \\cdot 10^{-27}\\,\\text{kg}$`, 'Die Elektronen tragen weniger als 0,1 % bei.'] }; },
        () => { const d = z.aus([50, 100, 150, 200, 300]), aussen = d * 1e-4 * 1000; return { art: 'zahl', frage: `Ein Atomkern ist etwa 10 000-mal kleiner als sein Atom. Im Modell ist das Atom eine Kugel von ${d} m Durchmesser. Wie groß ist dann der Kern?`, wert: aussen, einheit: 'mm', tol: 0.001, fallen: [{ wert: aussen / 10, hinweis: 'Das ist die Angabe in cm. Gefragt sind mm.' }], weg: [`$${d}\\,\\text{m} : 10\\,000 = ${tz(d / 10000)}\\,\\text{m}$`, `Das sind $${tz(aussen)}\\,\\text{mm}$.`] }; },
        { art: 'offen', frage: 'Welche Beobachtungen machte man beim Streuversuch, und was folgt aus jeder über das Atom?', muster: 'Fast alle Alphateilchen fliegen nahezu geradeaus: Das Atom ist größtenteils leer. Sehr wenige werden stark abgelenkt oder zurückgeworfen: Es gibt ein sehr kleines Gebiet mit fast der ganzen Masse und der positiven Ladung, den Kern.', punkte: ['meist kaum Ablenkung, Atom fast leer', 'selten starke Ablenkung', 'kleiner, schwerer, positiver Kern'] },
        { art: 'offen', frage: 'Warum haben schwere stabile Kerne deutlich mehr Neutronen als Protonen?', muster: 'Die elektrische Abstoßung wirkt zwischen allen Protonen, die Kernkraft nur zwischen benachbarten Nukleonen. Neutronen tragen zur Anziehung bei, ohne abzustoßen, und vergrößern den Abstand der Protonen.', punkte: ['Abstoßung reicht weit', 'Kernkraft reicht kurz', 'Neutronen ziehen an, stoßen nicht ab'] },
        { frage: 'Ein Proton wird aus großer Entfernung auf einen Kern geschossen und kommt nur auf $10^{-13}\\,\\text{m}$ heran. Welche Kraft des Kerns spürt es?', richtig: 'praktisch nur die elektrische Abstoßung', falsch: ['vor allem die anziehende Kernkraft', 'gar keine Kraft, weil es den Kern nicht berührt'], erkl: 'Die Kernkraft reicht nur etwa ein Hundertstel so weit.' },
      ] },
    { id: 'kern', titel: 'Kernmodell und Kernkraft', text: 'Streuversuch, Größen und Kräfte',
      leicht: [
        { frage: 'Wo sitzt fast die ganze Masse eines Atoms?', richtig: 'im Kern', falsch: ['in der Hülle', 'gleichmäßig im ganzen Atom'] },
        { frage: 'Welche Ladung hat ein Atomkern?', richtig: 'positiv', falsch: ['negativ', 'keine'], warum: { keine: 'Die Neutronen sind ungeladen, die Protonen aber nicht.' } },
        { frage: 'Was schoss man beim rutherfordschen Streuversuch auf die Goldfolie?', richtig: 'Alphateilchen', falsch: ['Elektronen', 'Neutronen', 'Goldatome'] },
        { frage: 'Was geschah mit den meisten Teilchen an der Folie?', richtig: 'Sie flogen nahezu geradeaus hindurch.', falsch: ['Sie prallten zurück.', 'Sie blieben in der Folie stecken.'] },
        { frage: 'Welche Kraft hält die Nukleonen zusammen?', richtig: 'die Kernkraft', falsch: ['die Gravitationskraft', 'die elektrische Kraft', 'die magnetische Kraft'] },
        { frage: 'Zwischen welchen Teilchen wirkt die Kernkraft?', richtig: ['Proton und Proton', 'Proton und Neutron', 'Neutron und Neutron'], falsch: ['Elektron und Proton'] },
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Ordne die Größenordnungen zu.', paare: [['Durchmesser eines Atoms', '$10^{-10}\\,\\text{m}$'], ['Durchmesser eines Kerns', '$10^{-14}\\,\\text{m}$'], ['Masse eines Protons', '$10^{-27}\\,\\text{kg}$'], ['Masse eines Elektrons', '$10^{-30}\\,\\text{kg}$']] },
        { frage: 'Warum wird ein Alphateilchen nahe am Goldkern abgelenkt?', richtig: 'Beide sind positiv geladen und stoßen sich ab.', falsch: ['Der Kern zieht es mit der Kernkraft an.', 'Es stößt mit den Elektronen der Hülle zusammen.'], warum: { 'Es stößt mit den Elektronen der Hülle zusammen.': 'Ein Alphateilchen ist rund 7000-mal schwerer als ein Elektron und wird davon kaum abgelenkt.' } },
        { frage: 'Du gibst den Alphateilchen mehr Energie, der Zielabstand bleibt gleich. Was passiert mit dem Ablenkwinkel?', richtig: 'Er wird kleiner.', falsch: ['Er wird größer.', 'Er bleibt gleich.'], erkl: 'Schnellere Teilchen sind kürzer in der Nähe des Kerns.' },
        { frage: 'Statt Gold nimmst du Aluminium. Was passiert bei sonst gleichen Werten?', richtig: 'Die Ablenkung ist kleiner, weil der Kern weniger Protonen hat.', falsch: ['Die Ablenkung ist größer, weil Aluminium leichter ist.', 'Die Ablenkung ist gleich.'] },
        { art: 'sortieren', frage: 'Elektrische Abstoßung zwischen Protonen oder Kernkraft?', gruppen: { 'elektrische Kraft': ['wirkt nur zwischen geladenen Teilchen', 'reicht sehr weit', 'treibt die Protonen auseinander'], Kernkraft: ['wirkt auch auf Neutronen', 'reicht nur bis zum Nachbarn', 'hält den Kern zusammen'] } },
        { art: 'reihenfolge', frage: 'Ordne nach der Größe, das Kleinste zuerst.', folge: ['Proton', 'Goldkern', 'Goldatom', 'Dicke der Goldfolie'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Vor Rutherford stellte man sich das Atom als gleichmäßig positiv geladene Kugel mit eingelagerten Elektronen vor. Warum passt der Streuversuch nicht dazu?', muster: 'In einer gleichmäßig verteilten Ladung wäre die Kraft auf ein Alphateilchen überall klein, alle Teilchen würden nur wenig abgelenkt. Beobachtet werden aber auch sehr große Winkel. Dafür müssen Ladung und Masse auf kleinem Raum konzentriert sein.', punkte: ['verteilte Ladung gäbe nur kleine Ablenkungen', 'es gibt sehr große Ablenkungen', 'Ladung und Masse sind konzentriert'] },
        { frage: 'Warum nahm man eine sehr dünne Folie?', richtig: 'Damit jedes Teilchen möglichst nur an einem Kern stark abgelenkt wird und wieder herauskommt.', falsch: ['Damit möglichst viele Teilchen nacheinander an vielen Kernen abgelenkt werden und stecken bleiben.', 'Weil erst eine sehr dünne Goldschicht selbst Alphateilchen aussendet, die man dann zählen kann.'] },
        { frage: 'Ein Kern mit sehr vielen Protonen und ohne Neutronenüberschuss zerfällt. Warum?', richtig: 'Die weit reichende Abstoßung aller Protonen überwiegt die kurz reichende Kernkraft.', falsch: ['Die vielen Elektronen der Hülle ziehen die außen liegenden Protonen nach und nach aus dem Kern.', 'Die Kernkraft zwischen den Protonen schlägt bei sehr vielen Protonen in eine Abstoßung um.'] },
        { art: 'offen', frage: 'Beschreibe mit dem Periodensystem, wie der Kern von $^{56}_{26}\\text{Fe}$ aufgebaut ist und woher du die Angaben hast.', muster: 'Eisen hat die Ordnungszahl 26, also 26 Protonen. Die Massenzahl 56 ist die Zahl aller Nukleonen, also 56 − 26 = 30 Neutronen. Die Atommasse 55,85 im Periodensystem ist der Mittelwert über die Isotope.', punkte: ['26 Protonen aus der Ordnungszahl', '30 Neutronen aus A − Z', 'Atommasse ist ein Mittelwert'] },
        { frage: 'Ein Atom hätte 1 m Durchmesser. Sein Kern wäre dann etwa so groß wie …', richtig: 'ein kaum sichtbares Staubkorn (0,1 mm)', falsch: ['eine Murmel (1 cm)', 'ein Tennisball (7 cm)'], erkl: '1 m geteilt durch 10 000 ist 0,1 mm.' },
        { frage: 'Zwei Kerne haben dieselbe Massenzahl 40: Ar-40 ($Z = 18$) und Ca-40 ($Z = 20$). Was stimmt?', richtig: 'Ca-40 hat zwei Protonen mehr und zwei Neutronen weniger.', falsch: ['Sie sind Isotope.', 'Sie haben gleich viele Neutronen.'] },
      ] },
  ],
};

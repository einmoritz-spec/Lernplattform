import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const HC = 1239.8, H = 6.626e-34, ME = 9.109e-31, E1 = 13.6;
const En = (n) => -E1 / (n * n);

// Energiestufen des Wasserstoffatoms mit nummerierten Übergängen
function schema(pfeile, alt) {
  const Y = { 1: 190, 2: 112, 3: 70, 4: 46 }, W = { 1: '−13,6', 2: '−3,40', 3: '−1,51', 4: '−0,85' };
  let s = '<defs><marker id="aq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs><path d="M62 20H330" stroke="var(--grau)" stroke-width="1.5" stroke-dasharray="4 4"/><g font-size="14" fill="var(--text)"><text x="54" y="25" text-anchor="end">0 eV</text>';
  for (const n of [1, 2, 3, 4]) s += `<path d="M62 ${Y[n]}H330" stroke="var(--text)" stroke-width="2"/><text x="54" y="${Y[n] + 5}" text-anchor="end">${W[n]}</text><text x="336" y="${Y[n] + 5}">n = ${n}</text>`;
  pfeile.forEach(([a, b, name], i) => { const x = 95 + i * 70; s += `<path d="M${x} ${Y[a]}V${Y[b]}" stroke="var(--z-violett)" stroke-width="3" marker-end="url(#aq)"/><text x="${x + 8}" y="${(Y[a] + Y[b]) / 2 + 5}" font-weight="700">${name}</text>`; });
  return { svg: `<svg viewBox="0 0 380 205">${s}</g></svg>`, alt };
}

export default {
  einstieg: 'Eine Lampe mit Wasserstoffgas leuchtet rosa. Durch ein Gitter betrachtet, zerfällt das Licht nicht in ein Farbband, sondern in wenige scharfe Linien.',
  abschnitte: [
    { titel: 'Atommodelle und ihre Widersprüche', teile: [
      'Atome kann man nicht einfach ansehen. Man macht sich **Modelle** und prüft, ob sie zu den Versuchen passen. Passt ein Befund nicht, muss das Modell verbessert werden.',
      { art: 'tabelle', kopf: ['Modell', 'Idee', 'Was es nicht erklärt'], zeilen: [['Dalton, um 1808', 'Atome sind unteilbare Kugeln.', 'Aus Atomen lassen sich Elektronen herauslösen.'], ['Thomson, um 1904', 'Elektronen stecken in einer positiv geladenen Masse.', 'Einige α-Teilchen werden stark zurückgestreut (Rutherford).'], ['Rutherford, 1911', 'Kleiner positiver Kern, Elektronen umkreisen ihn.', 'Kreisende Ladungen müssten strahlen und in den Kern stürzen. Linienspektren bleiben rätselhaft.'], ['Bohr, 1913', 'Nur bestimmte Bahnen sind erlaubt. Beim Sprung wird ein Photon abgegeben oder aufgenommen.', 'Atome mit mehreren Elektronen, Stärke der Linien. Bestimmte Bahnen widersprechen der Unbestimmtheit.'], ['Quantenmechanisches Modell, ab 1925', 'Zustände mit festen Energien, Orte nur mit Wahrscheinlichkeiten.', 'Es ist das heute gültige Modell, aber wenig anschaulich.']] },
      'Bohrs Modell liefert die Energien des Wasserstoffatoms richtig. Seine Kreisbahnen gibt es jedoch nicht. Heute benutzt man das Bild der Bahnen nur noch als grobe Eselsbrücke.',
    ] },
    { titel: 'Energiestufen und Linienspektren', teile: [
      'Ein Atom kann nur ganz bestimmte Energien haben. Man sagt, die Energie ist **quantisiert**. Die tiefste Stufe heißt **Grundzustand**, die höheren heißen **angeregte Zustände**. Für Wasserstoff gilt:',
      { art: 'formel', tex: 'E_n = -\\frac{13{,}6\\,\\text{eV}}{n^2}', groessen: [['E_n', 'Energie der Stufe', 'eV'], ['n', 'Hauptquantenzahl 1, 2, 3, …', '']], text: 'Das Minuszeichen bedeutet: Man muss Energie zuführen, um das Elektron vom Kern zu trennen. Aus dem Grundzustand sind das 13,6 eV, die **Ionisierungsenergie**.' },
      'Beim Übergang in eine tiefere Stufe gibt das Atom ein Photon ab (**Emission**). Es kann ein Photon aufnehmen und in eine höhere Stufe kommen (**Absorption**), aber nur, wenn die Energie genau passt. Auch beim Stoß mit einem schnellen Elektron wird ein Atom angeregt.',
      { art: 'formel', tex: '\\Delta E = E_{oben} - E_{unten} = h \\cdot f = \\frac{h c}{\\lambda}', groessen: [['\\Delta E', 'Energie des Photons', 'J oder eV'], ['\\lambda', 'Wellenlänge der Spektrallinie', 'm']] },
      { art: 'modul', laden: () => import('../module/atommodell-niveaus.js'), titel: 'Übergänge im Wasserstoffatom', text: 'Halte die untere Stufe fest und erhöhe die obere. Beobachte, wie die Linien im Spektrum zusammenrücken. Wechsle dann zur Absorption.' },
      { art: 'tabelle', titel: 'Serien des Wasserstoffs', kopf: ['Serie', 'untere Stufe', 'Bereich'], zeilen: [['Lyman', '1', 'Ultraviolett'], ['Balmer', '2', 'sichtbar und nahes UV'], ['Paschen', '3', 'Infrarot']] },
      { art: 'tabelle', titel: 'Sichtbare Balmerlinien (Messwerte in Luft)', kopf: ['Übergang', 'Wellenlänge', 'Farbe'], zeilen: [['3 → 2', '656,3 nm', 'rot'], ['4 → 2', '486,1 nm', 'blaugrün'], ['5 → 2', '434,0 nm', 'blauviolett'], ['6 → 2', '410,2 nm', 'violett']], quelle: 'NIST Handbook of Basic Atomic Spectroscopic Data.' },
      'Jedes Element hat eigene Energiestufen und damit ein eigenes **Linienspektrum**, eine Art Fingerabdruck. Im Sonnenlicht fehlen bestimmte Wellenlängen: Gase in der äußeren Sonnenhülle absorbieren sie. Diese dunklen Linien heißen **Fraunhoferlinien**. Das diskrete Spektrum ist der Nachweis dafür, dass die Energie quantisiert ist.',
      { art: 'bild', src: 'bilder/atommodell.webp', breit: 550, alt: 'Einzelne helle senkrechte Linien in Blau, Türkis, Gelb und Rot auf dunklem Grund.',
        unterschrift: 'Das Spektrum von leuchtendem Helium: einzelne scharfe Linien statt eines durchgehenden Farbbandes.',
        quelle: { titel: 'HeliumSpectrumTechnion', urheber: 'Snamepi', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:HeliumSpectrumTechnion.jpg', aenderung: 'verkleinert' } },
      'Ein **Laser** nutzt aus, dass ein passendes Photon ein angeregtes Atom dazu bringen kann, ein zweites, gleiches Photon abzugeben (**induzierte Emission**). So entsteht Licht einer Wellenlänge im Gleichtakt.',
      { art: 'mehr', titel: 'Nur eA: Franck-Hertz-Versuch', teile: [
        'James Franck und Gustav Hertz zeigten 1914, dass auch Stöße nur Energieportionen übertragen. In einer Röhre mit Quecksilberdampf treten Elektronen aus einer geheizten Kathode aus und werden durch eine Spannung $U$ zu einem Gitter beschleunigt. Dahinter müssen sie gegen eine kleine Gegenspannung von etwa 1,5 V zur Anode laufen.',
        'Solange $eU$ kleiner als 4,9 eV ist, stoßen die Elektronen elastisch: Sie verlieren kaum Energie. Ab 4,9 eV können sie ein Quecksilberatom anregen, verlieren diese Energie und schaffen die Gegenspannung nicht mehr. Der Strom bricht ein. Bei 9,8 V reicht es für zwei Anregungen nacheinander, und so weiter.',
        { art: 'modul', laden: () => import('../module/atommodell-franckhertz.js'), titel: 'Franck-Hertz-Kurve', text: 'Erhöhe die Spannung und vergleiche die Lage der Stoßzonen mit den Einbrüchen der Kurve. Die Kurve ist ein vereinfachtes Modell.' },
        'Die angeregten Atome senden ultraviolettes Licht mit 253,7 nm aus. Das passt: $\\frac{1240\\,\\text{eV·nm}}{253{,}7\\,\\text{nm}} = 4{,}89\\,\\text{eV}$. In einer echten Röhre liegt das erste Maximum wegen der Kontaktspannung verschoben, der **Abstand** der Maxima beträgt aber 4,9 V.',
      ] },
    ] },
    { titel: 'Das quantenmechanische Atommodell', teile: [
      'Ein Elektron im Atom ist ein Quantenobjekt. Es hat keine Bahn. Für jeden Energiezustand lässt sich nur angeben, mit welcher Wahrscheinlichkeit man es wo nachweist. Die Darstellung dieser Verteilung heißt **Orbital**. Oft zeichnet man den Raum, in dem man das Elektron mit 90 % Wahrscheinlichkeit findet.',
      { art: 'modul', laden: () => import('../module/atommodell-orbital.js'), titel: 'Nachweisorte im Wasserstoffatom', text: 'Jeder Punkt steht für eine Messung an einem neuen Atom im selben Zustand. Das Bild zeigt einen Schnitt durch den Kern. Vergleiche die vier Orbitale und ihre Bildbreite.' },
      'Ein s-Orbital ist kugelförmig, ein p-Orbital hat zwei Keulen. Je höher die Energie, desto weiter reicht das Orbital meist nach außen und desto mehr Flächen ohne Nachweis (**Knotenflächen**) gibt es.',
      'An die Stelle der genauen Vorhersage der klassischen Physik tritt die **stochastische Vorhersagbarkeit**: Wo das Elektron beim nächsten Mal nachgewiesen wird, ist offen, die Verteilung ist genau berechenbar.',
      { art: 'mehr', titel: 'Nur eA: Quantenzahlen und Pauli-Prinzip', teile: [
        { art: 'tabelle', kopf: ['Quantenzahl', 'mögliche Werte', 'beschreibt vor allem'], zeilen: [['Hauptquantenzahl $n$', '1, 2, 3, …', 'Energie und Größe'], ['Nebenquantenzahl $l$', '0 bis $n - 1$ (s, p, d, f)', 'Form'], ['magnetische Quantenzahl $m$', '$-l$ bis $+l$', 'Ausrichtung im Raum'], ['Spinquantenzahl $m_s$', '$+\\frac12$, $-\\frac12$', 'Eigendrehimpuls des Elektrons']] },
        'Zu jedem $n$ gibt es $n^2$ Orbitale. Atome mit mehreren Elektronen sind schwerer zu berechnen, weil sich die Elektronen abstoßen. Dann hängt die Energie auch von $l$ ab. Das **Pauli-Prinzip** besagt: Zwei Elektronen eines Atoms stimmen nie in allen vier Quantenzahlen überein. Ein Orbital fasst also höchstens zwei Elektronen, eine Schale $2n^2$. Daraus ergibt sich der Aufbau des Periodensystems, den du aus der Chemie als Elektronenkonfiguration kennst.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Eindimensionaler Potenzialtopf', teile: [
        'Ein einfaches Modell: Ein Elektron ist auf einer Strecke der Länge $L$ zwischen unendlich hohen Wänden eingesperrt. Wie bei einer eingespannten Saite passen nur **stehende Wellen** hinein, mit Knoten an beiden Wänden:',
        { art: 'formel', tex: 'L = n \\cdot \\frac{\\lambda_n}{2}', groessen: [['n', 'Quantenzahl 1, 2, 3, …', ''], ['\\lambda_n', 'de-Broglie-Wellenlänge', 'm']] },
        'Mit $p = \\frac{h}{\\lambda}$ und $E = \\frac{p^2}{2 m_e}$ folgt:',
        { art: 'formel', tex: 'E_n = \\frac{h^2}{8\\, m_e L^2} \\cdot n^2', groessen: [['L', 'Breite des Topfs', 'm'], ['m_e', 'Elektronenmasse, $9{,}109 \\cdot 10^{-31}$', 'kg']] },
        { art: 'modul', laden: () => import('../module/atommodell-topf.js'), titel: 'Stehende Wellen im Topf', text: 'Erhöhe n und zähle die Knoten. Mache dann den Topf schmaler und beobachte die Energie.' },
        'Die Wellenfunktion ist $\\psi_n(x) \\sim \\sin\\frac{n \\pi x}{L}$. Ihr Quadrat zeigt, wo man das Elektron häufig findet. Die tiefste Energie ist nicht null: Ein eingesperrtes Teilchen kann nicht ruhen, denn dann wären Impuls und Ort zugleich bestimmt, gegen die Unbestimmtheitsrelation.',
        '**Grenzen:** Ein Atom ist dreidimensional, seine Wände sind nicht unendlich hoch, und die Anziehung des Kerns hängt vom Abstand ab. Deshalb wachsen die Energien im Topf mit $n^2$, beim Wasserstoff aber nähern sie sich wie $-\\frac{1}{n^2}$ der Null. Das Modell zeigt, warum Einsperren zu Energiestufen führt, liefert aber nur die Größenordnung. Gut passt es bei manchen langen Farbstoffmolekülen.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Spektren vergleichen', frage: 'Wodurch unterscheiden sich die Spektren verschiedener Lichtquellen?',
      material: ['Handspektroskop oder Beugungsgitter (Gitterfolie)', 'Glühlampe', 'Leuchtstofflampe oder Energiesparlampe', 'Spektralröhren mit Wasserstoff, Helium und Neon mit Netzgerät', 'weiße LED'],
      sicherheit: 'Spektralröhren liegen an Hochspannung und werden nur von der Lehrkraft bedient. Nie mit dem Spektroskop in die Sonne schauen.',
      schritte: ['Betrachte zuerst die Glühlampe durch das Gitter.', 'Betrachte die Spektralröhren nacheinander und zeichne die Linien.', 'Vergleiche mit Leuchtstofflampe und LED.'],
      beobachtung: 'Die Glühlampe zeigt ein lückenloses Farbband. Die Gase zeigen einzelne Linien, bei Wasserstoff deutlich rot und blaugrün, eine violette Linie ist schwach und oft schwer zu sehen. Die Leuchtstofflampe zeigt einzelne helle Linien auf schwachem Untergrund, die LED ein Band mit einem Maximum im Blauen.',
      auswertung: ['Atome im verdünnten Gas senden nur die Wellenlängen aus, die zu Abständen ihrer Energiestufen gehören.'] },
    { titel: 'Flammenfärbung', frage: 'Welche Farbe gibt Kochsalz einer Flamme?',
      material: ['Gasbrenner', 'Magnesiastäbchen', 'Kochsalz', 'Lithiumchlorid (Schulsammlung)', 'Handspektroskop'],
      sicherheit: 'Schutzbrille tragen, lange Haare zusammenbinden. Stäbchen wird sehr heiß.',
      schritte: ['Glühe das Stäbchen aus.', 'Nimm etwas Kochsalz auf und halte es in die rauschende Flamme.', 'Betrachte die Flamme durch das Spektroskop.', 'Wiederhole mit neuem Stäbchen und Lithiumchlorid.'],
      beobachtung: 'Kochsalz färbt die Flamme kräftig gelb, im Spektroskop liegt eine helle Linie im Gelben (die beiden Natriumlinien bei 589,0 und 589,6 nm sind nicht zu trennen). Lithium färbt karminrot. Schon Spuren von Natrium stören die anderen Proben.',
      auswertung: ['Die Hitze regt Atome an. Beim Zurückfallen geben sie Photonen ab, deren Energie zum Element gehört.'] },
  ],
  merken: [
    { titel: 'Energiestufen', text: 'Atome haben nur bestimmte Energien. Für Wasserstoff gilt $E_n = -\\frac{13{,}6\\,\\text{eV}}{n^2}$.' },
    { titel: 'Emission und Absorption', text: 'Ein Photon wird abgegeben oder aufgenommen, wenn $h f$ gleich dem Abstand zweier Stufen ist.' },
    { titel: 'Linienspektren', text: 'Jedes Element hat seine eigenen Linien. Sie weisen die Quantelung der Energie nach.' },
    { titel: 'Orbital', text: 'Ein Orbital veranschaulicht, wo das Elektron eines Zustands wahrscheinlich nachgewiesen wird. Es ist keine Bahn.' },
    { titel: 'Modelle', text: 'Atommodelle wurden verbessert, weil sie Befunden widersprachen.' },
    { titel: 'Nur eA', text: 'Franck-Hertz: Stoßanregung in Portionen von 4,9 eV bei Quecksilber. Potenzialtopf: $E_n = \\frac{h^2}{8 m_e L^2} n^2$. Pauli-Prinzip: höchstens zwei Elektronen je Orbital.' },
  ],
  uebungen: [
    { id: 'spektren', titel: 'Stufen und Linien', text: 'Energien und Wellenlängen berechnen',
      leicht: [
        () => { const n = z.aus([2, 3, 4, 5, 6]), e = En(n); return { art: 'zahl', frage: `Welche Energie hat das Wasserstoffatom in der Stufe $n = ${n}$?`, sym: `E_${n}`, wert: e, einheit: 'eV', st: 3, fallen: [{ wert: -E1 / n, hinweis: '$n$ steht im Quadrat.' }, { wert: -e, hinweis: 'Das Vorzeichen: Die gebundenen Zustände haben negative Energie.' }], weg: [`$E_${n} = -\\frac{13{,}6\\,\\text{eV}}{${n}^2} = ${tz(e, 3)}\\,\\text{eV}$`] }; },
        { frage: 'Welcher Übergang liefert das Photon mit der größten Energie?', bild: schema([[2, 1, 'A'], [3, 2, 'B'], [4, 3, 'C']], 'Energiestufen mit den Übergängen A von 2 nach 1, B von 3 nach 2 und C von 4 nach 3.'), richtig: 'A', falsch: ['B', 'C'], warum: { C: 'Die oberen Stufen liegen dicht beieinander.' } },
        { frage: 'Welcher Pfeil stellt eine Absorption dar?', bild: schema([[3, 2, 'A'], [1, 3, 'B'], [4, 1, 'C']], 'Drei Pfeile: A abwärts von 3 nach 2, B aufwärts von 1 nach 3, C abwärts von 4 nach 1.'), richtig: 'B', falsch: ['A', 'C'] },
        { frage: 'Wann entsteht ein Photon?', richtig: 'beim Übergang in eine tiefere Stufe', falsch: ['beim Übergang in eine höhere Stufe', 'während das Atom in einer Stufe bleibt'] },
        { frage: 'Wie sieht das Spektrum eines leuchtenden, verdünnten Gases aus?', richtig: 'einzelne helle Linien auf dunklem Grund', falsch: ['ein lückenloses Farbband', 'ein durchgehendes Farbband mit dunklen Linien'] },
        { art: 'zuordnen', frage: 'Ordne die Serien des Wasserstoffs zu.', paare: [['Übergänge nach n = 1', 'Lyman, Ultraviolett'], ['Übergänge nach n = 2', 'Balmer, vor allem sichtbar'], ['Übergänge nach n = 3', 'Paschen, Infrarot']] },
      ],
      mittel: [
        () => { const [n, m] = z.aus([[3, 2], [4, 2], [5, 2], [2, 1], [3, 1], [4, 3], [5, 3]]), d = En(n) - En(m), l = HC / d; return { art: 'zahl', frage: `Welche Wellenlänge hat das Licht beim Übergang von $n = ${n}$ nach $n = ${m}$ im Wasserstoffatom?`, sym: '\\lambda', wert: l, einheit: 'nm', st: 0, fallen: [{ wert: HC / -En(n), hinweis: 'Du brauchst die Differenz der beiden Stufen.' }, { wert: HC / -En(m), hinweis: 'Du brauchst die Differenz der beiden Stufen.' }], weg: [`$\\Delta E = E_${n} - E_${m} = ${tz(En(n), 3)}\\,\\text{eV} - (${tz(En(m), 3)}\\,\\text{eV}) = ${tz(d, 3)}\\,\\text{eV}$`, `$\\lambda = \\frac{hc}{\\Delta E} = \\frac{1240\\,\\text{eV·nm}}{${tz(d, 3)}\\,\\text{eV}} = ${tz(l, 0)}\\,\\text{nm}$`] }; },
        () => { const l = z.aus([254, 436, 546, 589, 633]), e = HC / l; return { art: 'zahl', frage: `Eine Spektrallinie hat ${l} nm. Wie weit liegen die beiden Energiestufen auseinander, in eV?`, sym: '\\Delta E', wert: e, einheit: 'eV', st: 2, fallen: [{ wert: l / HC, hinweis: '$\\Delta E = hc / \\lambda$.' }], weg: [`$\\Delta E = \\frac{1240\\,\\text{eV·nm}}{${l}\\,\\text{nm}} = ${tz(e, 2)}\\,\\text{eV}$`] }; },
        { frage: 'Ein Wasserstoffatom im Grundzustand wird von einem Photon mit 11,0 eV getroffen. Was geschieht?', richtig: 'Das Photon wird nicht absorbiert.', falsch: ['Das Atom geht nach n = 2 und behält 0,8 eV.', 'Das Atom geht nach n = 3.', 'Das Atom wird ionisiert.'], erkl: 'Die nächste Stufe braucht 10,2 eV, die übernächste 12,1 eV. Ein Photon wird nur ganz und passend absorbiert.' },
        { frage: 'Ein Elektron mit 11,0 eV stößt ein Wasserstoffatom im Grundzustand. Was kann passieren?', richtig: 'Das Atom wird nach n = 2 angeregt, das Elektron behält 0,8 eV.', falsch: ['Nichts, weil die Energie nicht genau passt.', 'Das Atom nimmt 11,0 eV auf.'], erkl: 'Ein stoßendes Elektron kann einen Teil seiner Energie behalten, ein Photon nicht.' },
        { frage: 'Welche Energie braucht man, um Wasserstoff aus dem Grundzustand zu ionisieren?', richtig: '13,6 eV', falsch: ['10,2 eV', '3,4 eV', '1,9 eV'] },
      ],
      schwer: [
        () => { const n = z.aus([3, 4, 5, 6]), l = HC / (En(n) - En(2)); return { art: 'zahl', frage: `Eine Linie der Balmerserie (untere Stufe 2) hat etwa ${de(l, 0)} nm. Aus welcher Stufe $n$ kommt der Übergang?`, sym: 'n', wert: n, einheit: '', tol: 0.02, st: 0, weg: [`$\\Delta E = \\frac{1240}{${de(l, 0)}}\\,\\text{eV} = ${tz(HC / l, 2)}\\,\\text{eV}$`, `$E_n = E_2 + \\Delta E = -3{,}40\\,\\text{eV} + ${tz(HC / l, 2)}\\,\\text{eV} = ${tz(En(n), 2)}\\,\\text{eV}$`, `$n^2 = \\frac{13{,}6}{${tz(-En(n), 2)}} \\approx ${n * n}$, also $n = ${n}$`] }; },
        () => { const n = z.aus([3, 4, 5, 6]), k = (n * (n - 1)) / 2; return { art: 'zahl', frage: `Wasserstoffatome werden bis zur Stufe $n = ${n}$ angeregt. Wie viele verschiedene Spektrallinien können beim Zurückkehren in den Grundzustand insgesamt entstehen?`, wert: k, einheit: '', tol: 0.01, st: 0, fallen: [{ wert: n - 1, hinweis: 'Auch Übergänge zwischen den Zwischenstufen zählen, und direkte Sprünge.' }], weg: [`Jedes Paar aus zwei der ${n} Stufen liefert eine Linie.`, `$\\frac{${n} \\cdot ${n - 1}}{2} = ${k}$`] }; },
        { art: 'offen', frage: 'Erkläre, warum das Sonnenspektrum dunkle Linien hat, obwohl die absorbierenden Atome die Energie gleich wieder abstrahlen.', muster: 'Atome in der äußeren Hülle absorbieren Photonen, deren Energie zu ihren Stufen passt, und gehen in angeregte Zustände. Beim Zurückfallen strahlen sie in beliebige Richtungen. In Richtung Erde fehlen deshalb die meisten Photonen dieser Wellenlängen.', punkte: ['nur passende Photonen werden absorbiert', 'Abstrahlung in alle Richtungen', 'in Blickrichtung fehlt Intensität'] },
        { art: 'offen', frage: 'Warum widersprechen Linienspektren dem Atommodell von Rutherford?', muster: 'Nach der klassischen Physik strahlt ein kreisendes Elektron ständig, verliert Energie, kreist auf immer engeren Bahnen und stürzt in den Kern. Dabei ändert sich die Frequenz stetig, das Spektrum wäre ein Band. Beobachtet werden stabile Atome und scharfe Linien.', punkte: ['kreisende Ladung strahlt', 'Atom wäre instabil', 'Spektrum wäre kontinuierlich', 'gemessen: Linien'] },
        { frage: 'Ein unbekanntes Gas sendet Linien aus, die man auch als dunkle Linien im Licht eines Sterns findet. Was folgt?', richtig: 'In der Hülle des Sterns gibt es dieses Element.', falsch: ['Der Stern besteht nur aus diesem Element.', 'Der Stern sendet diese Wellenlängen besonders stark aus.'] },
      ] },
    { id: 'modell', titel: 'Atommodelle und Orbitale', text: 'Modelle vergleichen, Wahrscheinlichkeiten deuten',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die Atommodelle nach ihrer Entstehung.', folge: ['Dalton', 'Thomson', 'Rutherford', 'Bohr', 'quantenmechanisches Modell'] },
        { art: 'zuordnen', frage: 'Welcher Befund passte nicht zum Modell?', paare: [['unteilbare Kugel', 'Elektronen lassen sich herauslösen'], ['Thomsons Modell', 'α-Teilchen werden stark abgelenkt'], ['Rutherfords Modell', 'Atome senden scharfe Linien aus']] },
        { frage: 'Was beschreibt ein Orbital?', richtig: 'wo man das Elektron mit welcher Wahrscheinlichkeit nachweist', falsch: ['die Bahn, auf der das Elektron kreist', 'die Oberfläche einer festen Schale', 'eine Wolke, über die die Ladung des Elektrons verschmiert ist und die man stückweise abtrennen kann'] },
        { frage: 'Welche Form hat ein s-Orbital?', richtig: 'kugelförmig', falsch: ['zwei Keulen', 'ein flacher Ring'] },
        { frage: 'Was liefert die Quantenphysik für den nächsten Nachweisort eines Elektrons im Atom?', richtig: 'eine Wahrscheinlichkeitsverteilung', falsch: ['die genauen Koordinaten', 'eine Kreisbahn'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Den tiefsten Energiezustand nennt man {Grundzustand}, höhere heißen {angeregte} Zustände.', dazu: ['ionisierte', 'Ruhezustand'] },
      ],
      mittel: [
        { frage: 'Warum ist das Bohrsche Modell aus heutiger Sicht nicht haltbar?', richtig: 'Eine genaue Bahn würde Ort und Impuls zugleich festlegen.', falsch: ['Es liefert für das Wasserstoffatom Energien, die nicht zu den Linien passen.', 'Es kennt keinen Atomkern.'] },
        { frage: 'Die Punktwolke eines 2s-Zustands zeigt einen Ring ohne Treffer. Was bedeutet er?', richtig: 'In diesem Abstand ist die Nachweiswahrscheinlichkeit null.', falsch: ['Dort sitzt eine undurchdringliche Wand.', 'Dort wurde zufällig noch nicht gemessen, mit mehr Messungen füllt er sich gleichmäßig.'] },
        { frage: 'Nur eA: Welche Quantenzahlen sind für $n = 2$ möglich?', richtig: 'l = 0 oder l = 1', falsch: ['l = 1 oder l = 2', 'nur l = 2', 'l = −1, 0, 1'] },
        { frage: 'Nur eA: Wie viele Elektronen passen nach dem Pauli-Prinzip in die Schale $n = 3$?', richtig: '18', falsch: ['8', '9', '32'] },
        { frage: 'Nur eA: Wie viele Orbitale mit $l = 1$ gibt es zu einem $n \\geq 2$?', richtig: '3', falsch: ['1', '2', '6'] },
        { art: 'offen', frage: 'Vergleiche Bahn und Orbital.', muster: 'Eine Bahn gibt zu jedem Zeitpunkt den Ort an. Ein Orbital gibt nur an, mit welcher Wahrscheinlichkeit man das Elektron an einem Ort nachweist. Es gehört zu einem Energiezustand und hat keine zeitliche Abfolge von Orten.', punkte: ['Bahn: bestimmter Ort zu jeder Zeit', 'Orbital: Wahrscheinlichkeit', 'gehört zu einem Energiezustand'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Zeige an der Geschichte der Atommodelle, wie Widersprüche zu Fortschritt führten.', muster: 'Die Entdeckung des Elektrons widerlegte die unteilbare Kugel und führte zu Thomsons Modell. Rutherfords Streuversuch passte nicht dazu und führte zum Kern-Hülle-Modell. Dessen Instabilität und die Linienspektren führten zu Bohr, dessen Grenzen zum quantenmechanischen Modell.', punkte: ['mindestens zwei Modellwechsel', 'jeweils der Befund, der nicht passte', 'was das neue Modell besser erklärt'], zeilen: 6 },
        { frage: 'Nur eA: Der Potenzialtopf wird halb so breit. Wie ändern sich die Energien?', richtig: 'Sie werden viermal so groß.', falsch: ['Sie werden doppelt so groß.', 'Sie halbieren sich.', 'Sie bleiben gleich.'] },
        { frage: 'Nur eA: Warum kann das Elektron im Potenzialtopf nicht die Energie null haben?', richtig: 'Dann wäre der Impuls genau null bei begrenztem Ort, gegen die Unbestimmtheitsrelation.', falsch: ['Weil die Wände des Topfs dem Elektron bei jedem Stoß neue Energie zuführen.', 'Weil Elektronen sich gegenseitig abstoßen.'] },
        { frage: 'Nur eA: Beim Franck-Hertz-Versuch mit Quecksilber liegen Maxima im Abstand 4,9 V. Was zeigt das?', richtig: 'Quecksilberatome nehmen beim Stoß eine feste Energieportion auf.', falsch: ['Die Elektronen haben nur bestimmte Geschwindigkeiten aus der Kathode.', 'Quecksilber wird bei 4,9 eV ionisiert.'] },
        () => { const n = z.aus([2, 3]), L = z.aus([0.5, 0.8, 1]), e = (H * H * n * n) / (8 * ME * (L * 1e-9) ** 2) / 1.602e-19; return { art: 'zahl', frage: `Nur eA: Ein Elektron ist im Potenzialtopf der Breite ${de(L)} nm im Zustand $n = ${n}$. Wie groß ist seine Energie in eV?`, sym: `E_${n}`, wert: e, einheit: 'eV', st: 2, fallen: [{ wert: e / n, hinweis: '$n$ steht im Quadrat.' }, { wert: e * 4, hinweis: 'Im Nenner steht $8 m_e L^2$.' }], weg: [`$E_${n} = \\frac{h^2}{8 m_e L^2} n^2$`, `$E_1 = \\frac{(6{,}626 \\cdot 10^{-34})^2}{8 \\cdot 9{,}109 \\cdot 10^{-31} \\cdot (${tz(L)} \\cdot 10^{-9})^2}\\,\\text{J} = ${tz(e / n / n, 3)}\\,\\text{eV}$`, `$E_${n} = ${n * n} \\cdot ${tz(e / n / n, 3)}\\,\\text{eV} = ${tz(e, 2)}\\,\\text{eV}$`] }; },
        () => { const L = z.aus([0.3, 0.5, 0.8, 1, 1.2]), e1 = (H * H) / (8 * ME * (L * 1e-9) ** 2) / 1.602e-19, l = HC / (3 * e1); return { art: 'zahl', frage: `Nur eA: In einem Topf der Breite ${de(L)} nm geht ein Elektron von $n = 2$ nach $n = 1$ ($E_1 = ${tz(e1, 3)}$ eV). Welche Wellenlänge hat das Photon?`, sym: '\\lambda', wert: l, einheit: 'nm', st: 0, fallen: [{ wert: HC / e1, hinweis: 'Die Differenz ist $E_2 - E_1 = 4 E_1 - E_1 = 3 E_1$.' }], weg: [`$\\Delta E = 3 E_1 = ${tz(3 * e1, 3)}\\,\\text{eV}$`, `$\\lambda = \\frac{1240\\,\\text{eV·nm}}{\\Delta E} = ${tz(l, 0)}\\,\\text{nm}$`] }; },
      ] },
  ],
  quellen: [{ titel: 'NIST Handbook: Wasserstofflinien', url: 'https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm' }, { titel: 'NIST Handbook: Quecksilberlinien', url: 'https://physics.nist.gov/PhysRefData/Handbook/Tables/mercurytable2.htm' }, { titel: 'NIST Handbook: Natriumlinien', url: 'https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable2.htm' }],
};

import { thema, w, m, z, r, n, l, f, g, o, zuf } from '../js/bauen.js';
export default thema({
  id: 'atombau', klasse: 7, bereich: 'stoffe', titel: 'Atombau und Periodensystem', kurz: 'Kern, Hülle und warum die Elemente so angeordnet sind',
  abschnitte: [
    { t: 'Kern und Hülle', x: 'Ein Atom hat einen winzigen **Kern** aus positiv geladenen **Protonen** und ungeladenen **Neutronen**. Um ihn herum bewegen sich negativ geladene **Elektronen** in der **Hülle**. Im Atom sind es gleich viele Protonen wie Elektronen, es ist nach außen neutral. Der Kern ist rund zehntausendmal kleiner als das Atom, enthält aber fast die ganze Masse.' },
    { t: 'Schalen und Energieniveaus', x: 'Die Elektronen besetzen Energieniveaus, im Modell als Schalen gezeichnet. Auf das erste passen 2, auf das zweite 8 Elektronen. Das dritte wird bis Argon mit 8 Elektronen besetzt. Die Elektronen auf dem äußersten Niveau heißen **Außenelektronen**.', modul: ['schalenmodell'] },
    { t: 'Das Periodensystem', x: 'Die Elemente sind nach der Zahl der Protonen geordnet, der **Ordnungszahl**. Eine Zeile heißt **Periode**: Ihre Nummer ist die Zahl der besetzten Energieniveaus. Eine Spalte heißt **Gruppe**: Elemente darin haben gleich viele Außenelektronen und ähnliche Eigenschaften.', modul: ['periodensystem'] },
    { t: 'Aus der Gruppe ablesen', x: 'In den Gruppen 1 und 2 stimmt die Zahl der Außenelektronen mit der Gruppennummer überein. In den Gruppen 13 bis 18 zieht man 10 ab: Chlor in Gruppe 17 hat 7 Außenelektronen. Helium ist die Ausnahme mit nur 2.' },
  ],
  merke: ['Ordnungszahl = Zahl der Protonen = Zahl der Elektronen im Atom.', 'Periode = Zahl der besetzten Energieniveaus.', 'Gleiche Gruppe = gleich viele Außenelektronen = ähnliche Eigenschaften.'],
  fehler: [['Elektronen kreisen wie Planeten um den Kern.', 'Schalen sind ein Modell für Energieniveaus. Feste Bahnen haben Elektronen nicht.'], ['Die Massenzahl gibt die Zahl der Neutronen an.', 'Die Massenzahl ist die Summe aus Protonen und Neutronen.']],
  aufgaben: [
    z(1, 'Ordne zu.', [['Proton', 'positiv, im Kern'], ['Neutron', 'ungeladen, im Kern'], ['Elektron', 'negativ, in der Hülle']]),
    zuf(1, (r) => { const e = r.element(1, 20); return n(1, `Wie viele Elektronen hat ein ${e.name}-Atom? Nutze das Periodensystem.`, e.z, '', `${e.name} hat die Ordnungszahl ${e.z}, also ${e.z} Protonen und im Atom ebenso viele Elektronen.`, 0); }),
    zuf(1, (r) => { const e = r.element(3, 18, (x) => x.hauptgruppe); return n(1, `Wie viele Außenelektronen hat ${e.name} (Gruppe ${e.gruppe})?`, e.hauptgruppe, '', e.gruppe > 2 ? `Gruppe ${e.gruppe}: ${e.gruppe} − 10 = ${e.hauptgruppe}.` : `In Gruppe 1 und 2 stimmt die Zahl mit der Gruppe überein.`, 0); }),
    zuf(2, (r) => { const e = r.element(3, 18, (x) => x.hauptgruppe), s = r.schalen(e.z); return w(2, `Ein Atom hat die Elektronenverteilung ${s.join(', ')}. Welches Element ist es?`, e.name, r.andere(e, 3, 3, 18), `${s.reduce((a, b) => a + b)} Elektronen, also Ordnungszahl ${e.z}.`); }),
    zuf(2, (r) => { const [s, z1, a] = r.aus([['Natrium', 11, 23], ['Chlor', 17, 35], ['Chlor', 17, 37], ['Kohlenstoff', 6, 14], ['Kohlenstoff', 6, 12], ['Uran', 92, 238], ['Eisen', 26, 56], ['Phosphor', 15, 31]]); return n(2, `Ein ${s}-Atom hat die Massenzahl ${a} und die Ordnungszahl ${z1}. Wie viele Neutronen enthält der Kern?`, a - z1, '', `${a} − ${z1} = ${a - z1}`, 0); }),
    w(2, 'Welches Element ähnelt Natrium am meisten?', 'Kalium', ['Magnesium', 'Neon', 'Chlor'], 'Beide stehen in Gruppe 1 und haben ein Außenelektron.'),
    z(2, 'Wie heißen die Gruppen?', [['Gruppe 1', 'Alkalimetalle'], ['Gruppe 2', 'Erdalkalimetalle'], ['Gruppe 17', 'Halogene'], ['Gruppe 18', 'Edelgase']]),
    w(3, 'Warum reagieren Edelgase fast nie?', 'Ihr äußeres Energieniveau ist voll besetzt.', ['Sie sind Gase.', 'Sie haben keine Elektronen.', 'Ihre Atome sind zu groß.']),
    o(3, 'Beim Versuch von Rutherford flogen fast alle positiv geladenen Teilchen gerade durch eine Goldfolie, einige wenige prallten zurück. Was folgt daraus?', 'Das Atom ist größtenteils leer, sonst wären viele Teilchen abgelenkt worden. Die wenigen zurückgeworfenen sind auf etwas sehr Kleines, Schweres und positiv Geladenes getroffen: den Atomkern.'),
    o(3, 'Innerhalb einer Periode werden die Atome von links nach rechts kleiner, obwohl Elektronen dazukommen. Erkläre.', 'Die neuen Elektronen kommen auf dasselbe Energieniveau. Gleichzeitig wächst die Zahl der Protonen. Der stärker geladene Kern zieht die Hülle enger an sich.'),
  ],
});

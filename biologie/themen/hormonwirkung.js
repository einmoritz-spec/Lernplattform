import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  camp: linien({ titel: 'cAMP in Leberzellen nach Zugabe von Adrenalin', modell: true, x: 'Zeit in min', y: 'cAMP in relativen Einheiten', reihen: [['ohne Zusatz', [[0, 10], [1, 80], [2, 100], [4, 60], [8, 25], [12, 12]]], ['mit Hemmstoff H', [[0, 10], [1, 90], [2, 130], [4, 120], [8, 90], [12, 70]]]] }),
  spritze: tabelle({ titel: 'Wirkung zweier Hormone auf Zellen je nach Ort der Zugabe', modell: true, kopf: ['Hormon', 'von außen', 'eingespritzt', 'cAMP steigt'], zeilen: [['X', 'Wirkung', 'keine', 'ja'], ['Y', 'Wirkung', 'Wirkung', 'nein']] }),
};
const B = begriffe([
  ['Peptidhormon', 'wasserlösliches Hormon aus Aminosäuren'],
  ['Steroidhormon', 'fettlösliches Hormon, das von Cholesterin abstammt'],
  ['second messenger', 'Botenstoff im Zellinneren, der das Signal weitergibt'],
  ['cAMP', 'häufiger second messenger, entsteht aus ATP'],
  ['Signalverstärkung', 'Ein Hormonmolekül löst den Umsatz sehr vieler Moleküle aus'],
  ['Hypothalamus', 'Teil des Zwischenhirns, der Nerven- und Hormonsystem verbindet'],
  ['ACTH', 'Hormon der Hypophyse, das die Nebennierenrinde anregt'],
  ['Transkriptionsfaktor', 'Protein, das die Ablesung eines Gens steuert'],
]);
const A = aussagen([
  'Steroidhormone können die Zellmembran durchqueren.',
  'Insulin bindet an einen Rezeptor in der Membran.',
  'Cortisol hemmt seine eigene Freisetzung.',
  'cAMP ist ein second messenger.',
  'Adrenalin wirkt schneller als Cortisol.',
], [
  ['Jedes Hormon dringt in die Zelle ein.', 'Wasserlösliche Hormone binden außen an einen Rezeptor. Eine Signalkette gibt das Signal innen weiter.'],
  ['Ein Hormon hat überall dieselbe Wirkung.', 'Die Zelle bestimmt die Antwort. Adrenalin verengt Gefäße der Haut und weitet die in arbeitenden Muskeln.'],
  ['Steroidhormone wirken innerhalb von Sekunden über cAMP.', 'Sie verändern vor allem die Transkription, das dauert Minuten bis Stunden.'],
  ['Bei Stress gibt zuerst die Nebennierenrinde Cortisol ab.', 'Zuerst wirkt Adrenalin aus dem Nebennierenmark, Cortisol folgt.'],
]);
export default {
  einstieg: 'Adrenalin bleibt draußen vor der Zelle, Cortisol geht hinein bis zur DNA.',
  abschnitte: [
    { titel: 'Zwei Wirkungswege', teile: [
      { art: 'bild', ...S.hormonwege, unterschrift: 'Peptidhormone wirken von außen, Steroidhormone im Inneren der Zelle.' },
      { art: 'tabelle', kopf: ['Merkmal', 'Peptidhormone und Adrenalin', 'Steroidhormone'], zeilen: [['Beispiele', 'Insulin, Glucagon, FSH, Adrenalin', 'Cortisol, Östrogen, Testosteron'], ['Löslichkeit', 'wasserlöslich', 'fettlöslich'], ['Rezeptor', 'in der Zellmembran', 'im Zellplasma oder Zellkern'], ['Weg', 'Signalkette, oft mit **second messenger** wie cAMP', 'Hormon-Rezeptor-Komplex wirkt als Transkriptionsfaktor'], ['Wirkung', 'schnell, kurz', 'langsam, länger']] },
      'Adrenalin ist kein Peptid, sondern ein Abkömmling der Aminosäure Tyrosin. Es wirkt aber ebenfalls über Membranrezeptoren. Insulin nutzt statt cAMP eine andere Signalkette.',
      '**Signalverstärkung:** Ein Hormonmolekül aktiviert viele cAMP-Moleküle, jedes aktiviert Enzyme, die viele Substrate umsetzen. Am Ende setzt eine Leberzelle Millionen Moleküle Glucose frei.',
      { art: 'merke', text: 'Wasserlösliche Hormone wirken über Rezeptoren der Membran und eine Signalkette, fettlösliche beeinflussen direkt die Genaktivität.' },
    ] },
    { titel: 'Nerven und Hormone arbeiten zusammen', teile: [
      { art: 'liste', nummern: true, punkte: ['Sinnesorgane melden eine Gefahr, das Gehirn bewertet sie.', '**Schnelle Achse:** Hypothalamus, Sympathikus, Nebennierenmark, **Adrenalin**.', '**Langsame Achse:** Hypothalamus gibt **CRH** ab, die Hypophyse **ACTH**, die Nebennierenrinde **Cortisol**.', 'Cortisol hemmt Hypothalamus und Hypophyse (**negative Rückkopplung**).'] },
      { art: 'tabelle', kopf: ['Eustress', 'Disstress'], zeilen: [['kurz, wird als Herausforderung bewertet', 'lang oder als Bedrohung bewertet'], ['steigert Leistung', 'schwächt Immunsystem, fördert Bluthochdruck, stört Schlaf']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Jedes Hormon dringt in die Zelle ein.', richtig: 'Wasserlösliche Hormone binden außen an einen Rezeptor. Eine Signalkette gibt das Signal innen weiter.' },
      { art: 'irrtum', falsch: 'Ein Hormon hat überall dieselbe Wirkung.', richtig: 'Die Zelle bestimmt die Antwort. Adrenalin verengt Gefäße der Haut und weitet die in arbeitenden Muskeln.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Wasserlösliche Hormone wirken über Rezeptoren der Membran und eine Signalkette, fettlösliche beeinflussen direkt die Genaktivität.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Welcher Hormontyp?', gruppen: { 'wirkt über Membranrezeptor': ['Insulin', 'Glucagon', 'Adrenalin'], 'wirkt im Zellinneren': ['Cortisol', 'Testosteron', 'Östrogen'] } },
        { art: 'reihenfolge', frage: 'Ordne die Wirkung von Adrenalin an der Leberzelle.', folge: ['Adrenalin bindet an den Rezeptor', 'cAMP entsteht', 'Enzyme werden aktiviert', 'Glykogen wird abgebaut', 'Glucose gelangt ins Blut'] },
        { frage: 'Welches Hormon hemmt am Ende der langsamen Stressachse deren Beginn?', richtig: 'Cortisol', falsch: ['Adrenalin', 'Insulin', 'Thyroxin'] },
        { frage: 'Wo liegt der Rezeptor eines Steroidhormons wie Cortisol?', richtig: 'im Zellplasma oder Zellkern', falsch: ['außen an der Zellmembran', 'in der Membran der Vesikel', 'im synaptischen Spalt'], erkl: 'Steroidhormone sind fettlöslich und gelangen durch die Membran in die Zelle.' },
        { art: 'zuordnen', frage: 'Ordne jedes Hormon seinem Bildungsort zu.', paare: [['CRH', 'Hypothalamus'], ['ACTH', 'Hypophyse'], ['Cortisol', 'Nebennierenrinde'], ['Adrenalin', 'Nebennierenmark'], ['Insulin', 'Bauchspeicheldrüse']] },
        { frage: 'Was ist typisch für Eustress?', richtig: ['Er ist meist von kurzer Dauer.', 'Er kann die Leistung steigern.'], falsch: ['Er schwächt auf Dauer die Abwehr.', 'Er stört über lange Zeit den Schlaf.'], erkl: 'Geschwächte Abwehr und gestörter Schlaf sind für lang anhaltenden Disstress kennzeichnend.' },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Ein Adrenalinmolekül führt zur Bildung von 100 cAMP. Jedes führt zur Aktivierung von 10 Enzymen, jedes Enzym setzt 1000 Glucosemoleküle frei. Wie viele Glucosemoleküle sind das?', wert: 1000000, einheit: 'Moleküle', tol: 0.001, weg: ['100 · 10 = 1000 Enzyme', '1000 · 1000 = 1 000 000'] },
        { frage: 'Wer lange Cortison (wirkt wie Cortisol) einnimmt, darf es nicht plötzlich absetzen. Warum?', richtig: 'Die eigene Bildung ist durch die Rückkopplung gedrosselt.', falsch: ['Cortison macht sofort müde.', 'Es bildet sich zu viel Adrenalin.', 'Die Leber speichert es für Jahre.'] },
        { frage: 'Koffein hemmt ein Enzym, das cAMP abbaut. Wie verändert das in hoher Dosis die Wirkung von Adrenalin?', richtig: 'Sie hält länger an.', falsch: ['Sie fällt aus.', 'Sie kehrt sich um.', 'Sie wird in den Zellkern verlagert.'] },
        { frage: 'Testosteron fördert den Muskelaufbau erst nach Tagen bis Wochen. Woran liegt das vor allem?', richtig: 'Es verändert die Genaktivität, neue Proteine entstehen erst allmählich.', falsch: ['Es bindet außen an die Membran und wirkt nur über cAMP-Moleküle.', 'Es ist wasserlöslich und gelangt deshalb nur langsam ins Blut.', 'Es wird erst im Muskel zu Adrenalin umgebaut und dann wirksam.'], erkl: 'Steroidhormone steuern über Transkriptionsfaktoren die Bildung neuer Proteine.' },
        { art: 'reihenfolge', frage: 'Ordne die langsame Stressachse.', folge: ['Gehirn bewertet die Lage', 'Hypothalamus gibt CRH ab', 'Hypophyse gibt ACTH ab', 'Nebennierenrinde gibt Cortisol ab', 'Cortisol hemmt den Hypothalamus'] },
        { frage: 'Ein Tumor der Nebennierenrinde bildet ungesteuert viel Cortisol. Welchen ACTH-Spiegel erwartest du?', richtig: 'einen niedrigen, weil Cortisol die Hypophyse hemmt', falsch: ['einen hohen, weil der Tumor mehr ACTH verbraucht', 'einen hohen, weil Cortisol die Hypophyse anregt', 'einen normalen, weil ACTH von Cortisol unabhängig ist'], erkl: 'Die negative Rückkopplung drosselt CRH und ACTH.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Insulin muss man spritzen, die Antibabypille mit Steroidhormonen kann man schlucken. Erkläre.', muster: 'Insulin ist ein Peptid. Verdauungsenzyme würden es in Aminosäuren spalten. Steroide werden nicht als Protein verdaut, sind fettlöslich und gelangen durch die Membranen der Darmzellen ins Blut.' },
        { art: 'offen', frage: 'Ein Hemmstoff der Transkription wird Leberzellen zugegeben. Wie verändert sich die Wirkung von Adrenalin, wie die von Cortisol? Begründe.', muster: 'Adrenalin aktiviert bereits vorhandene Enzyme über cAMP. Seine Wirkung bleibt zunächst erhalten. Cortisol wirkt über neue mRNA und neue Proteine. Ohne Transkription fällt seine Hauptwirkung aus.' },
        { frage: 'Das Gift der Cholerabakterien hält in Darmzellen das Protein, das cAMP-Bildung anschaltet, dauerhaft aktiv. Warum wirkt das so stark?', richtig: 'Die Zellen bilden ständig cAMP, ohne dass ein Hormon nötig ist.', falsch: ['Die Zellen bilden kein cAMP mehr, obwohl Hormone gebunden sind.', 'Die Zellen nehmen das Gift als Steroidhormon in den Zellkern auf.', 'Die Zellen bauen cAMP sofort ab, sodass die Signalkette endet.'], erkl: 'Das Signal wird nicht mehr abgeschaltet, und die Signalverstärkung läuft ununterbrochen.' },
        { frage: 'Bei einem Menschen ist die Hypophyse so geschädigt, dass sie kein ACTH mehr bildet. Welche Folgen erwartest du?', richtig: ['Die Nebennierenrinde bildet weniger Cortisol.', 'Der Hypothalamus wird weniger gehemmt.'], falsch: ['Das Nebennierenmark verliert sofort jede Funktion.', 'Der Cortisolspiegel steigt durch Rückkopplung an.'], erkl: 'Ohne ACTH fehlt der Anreiz für die Rinde. Wenig Cortisol bedeutet weniger Rückkopplung, die Adrenalinfreisetzung über den Sympathikus bleibt möglich.' },
        { art: 'offen', frage: 'Adrenalin verengt Blutgefäße in der Haut und weitet Gefäße in arbeitenden Muskeln. Erkläre, wie ein Hormon so verschiedene Wirkungen haben kann.', muster: 'Die Zielzellen besitzen verschiedene Rezeptortypen für Adrenalin. Diese sind mit verschiedenen Signalketten im Zellinneren gekoppelt. Deshalb kann dasselbe Signal in einer Zelle eine Kontraktion und in einer anderen eine Erschlaffung auslösen. Die Antwort bestimmt also die Zelle.', punkte: ['verschiedene Rezeptortypen', 'verschiedene Signalketten', 'Zielzelle bestimmt die Antwort'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Welchen Höchstwert erreicht cAMP ohne Zusatz?', wert: 100, einheit: 'Einheiten', tol: 0.03, weg: ['Der höchste Punkt ohne Zusatz liegt bei 100 Einheiten.'], bild: M.camp },
        { frage: 'Nach welcher Zeit ist cAMP ohne Zusatz am höchsten?', richtig: 'nach 2 Minuten', falsch: ['nach 1 Minute', 'nach 4 Minuten', 'nach 12 Minuten'], erkl: 'Die Kurve ohne Zusatz hat ihren Gipfel bei 2 Minuten.', bild: M.camp },
        { frage: 'Welches Hormon wirkt nur, wenn man es von außen zugibt?', richtig: 'Hormon X', falsch: ['Hormon Y', 'beide Hormone', 'keines von beiden'], erkl: 'Eingespritzt zeigt X keine Wirkung.', bild: M.spritze },
      ],
      mittel: [
        { frage: 'Welches Hormon ist vermutlich ein Steroidhormon?', richtig: 'Y, weil es auch im Zellinneren wirkt und cAMP nicht steigt.', falsch: ['X, weil es nur von außen wirkt und dabei cAMP steigt.', 'X, weil es im Zellinneren keinerlei Wirkung zeigt.', 'Beide, weil beide bei Zugabe von außen wirken.'], erkl: 'Steroidhormone durchqueren die Membran und binden an Rezeptoren im Inneren.', bild: M.spritze },
        { frage: 'Welches Enzym hemmt Stoff H am wahrscheinlichsten?', richtig: 'das Enzym, das cAMP abbaut', falsch: ['das Enzym, das cAMP bildet', 'das Enzym, das Glykogen aufbaut', 'das Enzym, das Adrenalin bildet'], erkl: 'Mit Hemmstoff bleibt cAMP länger und höher erhalten.', bild: M.camp },
        { art: 'zahl', frage: 'Um wie viele Einheiten liegt cAMP nach 8 Minuten mit Hemmstoff höher als ohne?', wert: 65, einheit: 'Einheiten', tol: 0.0462, weg: ['90 − 25 = 65 Einheiten'], bild: M.camp },
      ],
      schwer: [
        { art: 'offen', frage: 'Deute den Verlauf ohne Zusatz und begründe, warum der Abbau von cAMP für die Signalübertragung wichtig ist.', muster: 'cAMP steigt nach der Bindung von Adrenalin rasch an, weil es in der Signalkette gebildet wird. Danach sinkt es wieder, weil es abgebaut wird und die Bildung nachlässt. Ohne Abbau bliebe das Signal bestehen. So kann die Zelle schnell auf neue Hormonmengen reagieren.', punkte: ['schneller Anstieg', 'Abbau lässt cAMP sinken', 'Signal wird beendet', 'Regelbarkeit'], bild: M.camp },
        { frage: 'Warum zeigt Hormon X keine Wirkung, wenn man es in die Zelle einspritzt?', richtig: 'Die Bindungsstelle seines Rezeptors liegt außen an der Membran.', falsch: ['Sein Rezeptor liegt im Zellkern und ist dort schlecht erreichbar.', 'Es wird im Zellinneren sofort in das Hormon Y umgewandelt.', 'Es kann nur wirken, wenn es vorher cAMP von außen mitbringt.'], erkl: 'Ein Membranrezeptor erkennt das Hormon nur auf der Außenseite.', bild: M.spritze },
        { frage: 'Man gibt einen Hemmstoff der Transkription zu und prüft die schnelle Wirkung in den ersten Minuten sowie die späte Wirkung. Was erwartest du?', richtig: ['X wirkt in den ersten Minuten fast unverändert.', 'Die über Gene vermittelte Wirkung von Y fällt aus.'], falsch: ['X verliert sofort jede Wirkung auf die Zelle.', 'Y wirkt nun schneller, weil keine mRNA entsteht.'], erkl: 'X aktiviert vorhandene Enzyme. Y braucht für seine Hauptwirkung neue mRNA.', bild: M.spritze },
      ] },
  ],
};

import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Ein Adrenalinmolekül führt zur Bildung von 100 cAMP. Jedes führt zur Aktivierung von 10 Enzymen, jedes Enzym setzt 1000 Glucosemoleküle frei. Wie viele Glucosemoleküle sind das?', wert: 1000000, einheit: 'Moleküle', tol: 0.001, weg: ['100 · 10 = 1000 Enzyme', '1000 · 1000 = 1 000 000'] },
        { frage: 'Wer lange Cortison (wirkt wie Cortisol) einnimmt, darf es nicht plötzlich absetzen. Warum?', richtig: 'Die eigene Bildung ist durch die Rückkopplung gedrosselt.', falsch: ['Cortison macht sofort müde.', 'Es bildet sich zu viel Adrenalin.', 'Die Leber speichert es für Jahre.'] },
        { frage: 'Koffein hemmt ein Enzym, das cAMP abbaut. Wie verändert das in hoher Dosis die Wirkung von Adrenalin?', richtig: 'Sie hält länger an.', falsch: ['Sie fällt aus.', 'Sie kehrt sich um.', 'Sie wird in den Zellkern verlagert.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Insulin muss man spritzen, die Antibabypille mit Steroidhormonen kann man schlucken. Erkläre.', muster: 'Insulin ist ein Peptid. Verdauungsenzyme würden es in Aminosäuren spalten. Steroide werden nicht als Protein verdaut, sind fettlöslich und gelangen durch die Membranen der Darmzellen ins Blut.' },
        { art: 'offen', frage: 'Ein Hemmstoff der Transkription wird Leberzellen zugegeben. Wie verändert sich die Wirkung von Adrenalin, wie die von Cortisol? Begründe.', muster: 'Adrenalin aktiviert bereits vorhandene Enzyme über cAMP. Seine Wirkung bleibt zunächst erhalten. Cortisol wirkt über neue mRNA und neue Proteine. Ohne Transkription fällt seine Hauptwirkung aus.' },
        A.berichtige,
      ] },
  ],
};

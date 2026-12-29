import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  wachsen: linien({ titel: 'Durchschnittliches Wachstum pro Jahr', modell: true, x: 'Alter in Jahren', y: 'Zuwachs in cm pro Jahr', reihen: [['Mädchen', [[8, 6], [10, 6], [12, 8], [14, 4], [16, 1]]], ['Jungen', [[8, 6], [10, 5], [12, 6], [14, 9], [16, 4]]]] }),
};
const B = begriffe([
  ['Pubertät', 'Zeit, in der sich der Körper vom Kind zum Erwachsenen entwickelt'],
  ['Hormone', 'Botenstoffe, die mit dem Blut transportiert werden'],
  ['Eisprung', 'Freisetzen einer reifen Eizelle aus dem Eierstock'],
  ['Menstruation', 'Abbluten der Gebärmutterschleimhaut'],
  ['Zyklus', 'Zeit vom ersten Tag einer Blutung bis zum Tag vor der nächsten'],
  ['Hoden', 'Organe, in denen Spermienzellen entstehen'],
  ['Eierstöcke', 'Organe, in denen Eizellen reifen'],
  ['Stimmbruch', 'Tieferwerden der Stimme, weil der Kehlkopf wächst'],
]);
const A = aussagen([
  'Hormone lösen die Pubertät aus.',
  'Der Beginn der Pubertät ist bei jedem Menschen verschieden.',
  'In den Eierstöcken reifen Eizellen.',
  'Du darfst immer Nein sagen, wenn dich jemand gegen deinen Willen berühren will.',
  'Eine Schwangerschaft kann schon beim ersten Geschlechtsverkehr entstehen.',
], [
  ['Wer seine Tage hat, ist krank.', 'Die Menstruation ist ein normaler Vorgang. Starke Schmerzen sollte man aber ärztlich abklären lassen.'],
  ['Mit 13 müssen alle in der Pubertät gleich weit sein.', 'Unterschiede von mehreren Jahren sind normal.'],
  ['Ein Zyklus dauert bei allen genau 28 Tage.', 'Die Länge schwankt, oft liegt sie zwischen 24 und 38 Tagen.'],
  ['Pickel bekommt nur, wer sich nicht wäscht.', 'In der Pubertät bildet die Haut mehr Talg, deshalb entstehen Pickel auch bei guter Pflege.'],
  ['Spermienzellen entstehen in der Harnblase.', 'Sie entstehen in den Hoden.'],
]);
export default {
  einstieg: 'Was sich im Körper und in den Gefühlen verändert, und warum du über deinen Körper bestimmst.',
  abschnitte: [
    { titel: 'Alles verändert sich', teile: [
      'In der **Pubertät** wird aus einem Kind ein Erwachsener. **Hormone**, das sind Botenstoffe im Blut, lösen die Veränderungen aus. Bei Mädchen beginnt sie meist zwischen 8 und 13, bei Jungen zwischen 9 und 14 Jahren. Jeder Körper hat sein eigenes Tempo.',
      { art: 'tabelle', kopf: ['Bei allen', 'Eher bei Mädchen', 'Eher bei Jungen'], zeilen: [['Wachstumsschub', 'Brüste wachsen', 'Hoden und Penis wachsen'], ['Scham- und Achselhaare', 'Hüften werden breiter', 'Bartwuchs'], ['mehr Schweiß und Talg, Pickel', 'erste Regelblutung', 'Stimmbruch, erster Samenerguss']] },
      'Auch Gefühle ändern sich: Stimmungen schwanken, Freunde werden wichtiger, man verliebt sich vielleicht. In wen, in Jungen, Mädchen oder beide, ist bei Menschen verschieden, und auch wann.',
      { art: 'merke', text: 'Hormone steuern die Pubertät. Wann sie beginnt und wie schnell sie verläuft, ist bei jedem Menschen anders.' },
    ] },
    { titel: 'Die weiblichen Geschlechtsorgane', teile: [
      bild('frau', 'Innere weibliche Geschlechtsorgane und Harnblase'),
      'In den **Eierstöcken** reifen Eizellen. Die **Eileiter** führen zur **Gebärmutter**, die durch die **Scheide** (Vagina) mit außen verbunden ist. Außen liegt die **Vulva** mit Schamlippen und Klitoris.',
    ] },
    { titel: 'Die männlichen Geschlechtsorgane', teile: [
      bild('mann', 'Männliche Geschlechtsorgane und Harnblase'),
      'In den **Hoden** entstehen ab der Pubertät Spermienzellen. Sie reifen in den **Nebenhoden** und gelangen durch die **Spermienleiter** zur Harn-Spermien-Röhre im **Penis**. Vorsteherdrüse und Bläschendrüsen geben Flüssigkeit dazu.',
    ] },
    { titel: 'Zyklus und Menstruation', teile: [
      'Etwa einmal im Monat reift eine Eizelle. Gleichzeitig baut die Gebärmutter eine dicke Schleimhaut auf. Beim **Eisprung** verlässt die Eizelle den Eierstock. Wird sie nicht befruchtet, löst sich die Schleimhaut und fließt mit etwas Blut ab: die **Menstruation**. Ein Zyklus dauert vom ersten Tag der Blutung bis zum Tag vor der nächsten. Oft sind das 24 bis 38 Tage, am Anfang ist er meist unregelmäßig.',
    ] },
    { titel: 'Hygiene', teile: [
      'Wasche die äußeren Geschlechtsorgane täglich mit warmem Wasser. Bei Jungen gehört die Stelle unter der Vorhaut dazu, soweit sie sich ohne Schmerzen zurückschieben lässt. In die Scheide gehört keine Seife, sie reinigt sich selbst. Binden, Tampons oder Tassen regelmäßig wechseln.',
    ] },
    { titel: 'Mein Körper gehört mir', teile: [
      'Niemand darf dich gegen deinen Willen anfassen, Bilder von dir verlangen oder dir welche aufdrängen. Du darfst immer **Nein** sagen, auch zu Menschen, die du kennst. Hilfe zu holen ist kein Petzen. Kostenlos und ohne deinen Namen zu nennen: **Nummer gegen Kummer 116 111**.',
      'Körper und Rollenbilder in Filmen und sozialen Medien sind oft bearbeitet oder gestellt. Sie zeigen nicht, wie Menschen wirklich sind.',
      { art: 'merke', text: 'Du bestimmst über deinen Körper. Schuld hat nie das Opfer, sondern immer der Täter oder die Täterin.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Wer seine Tage hat, ist krank.', richtig: 'Die Menstruation ist ein normaler Vorgang. Starke Schmerzen sollte man aber ärztlich abklären lassen.' },
      { art: 'irrtum', falsch: 'Mit 13 müssen alle in der Pubertät gleich weit sein.', richtig: 'Unterschiede von mehreren Jahren sind normal.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Hormone steuern die Pubertät. Wann sie beginnt und wie schnell sie verläuft, ist bei jedem Menschen anders.', 'Du bestimmst über deinen Körper. Schuld hat nie das Opfer, sondern immer der Täter oder die Täterin.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('frau', 4),
        besch('mann', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('frau'),
        besch('mann'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('frau', 9, 3),
        besch('mann', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welche Aufgabe hat das Organ?', paare: [['Eierstock', 'Eizellen reifen'], ['Hoden', 'Spermienzellen entstehen'], ['Gebärmutter', 'hier wächst ein Kind heran'], ['Eileiter', 'leitet die Eizelle weiter']] },
        { frage: 'Was löst die Veränderungen in der Pubertät aus?', richtig: 'Hormone', falsch: ['Vitamine', 'Bakterien', 'viel Sport'] },
        { frage: 'Wie nennt man das Freisetzen einer reifen Eizelle aus dem Eierstock?', richtig: 'Eisprung', falsch: ['Menstruation', 'Befruchtung', 'Samenerguss'], erkl: 'Beim Eisprung verlässt die Eizelle den Eierstock und gelangt in den Eileiter.' },
        { frage: 'Welche Veränderungen treten in der Pubertät bei allen Jugendlichen auf?', richtig: ['ein Wachstumsschub', 'Haare unter den Achseln'], falsch: ['der erste Samenerguss', 'die erste Regelblutung'], erkl: 'Wachstum und Körperbehaarung betreffen alle. Samenerguss und Regelblutung betreffen jeweils nur ein Geschlecht.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Spermienzellen entstehen in den {Hoden}. Botenstoffe im Blut, die die Pubertät auslösen, heißen {Hormone}.', dazu: ['Eierstöcken', 'Vitamine'] },
        { frage: 'Wo wächst ein Kind vor der Geburt heran?', richtig: 'in der Gebärmutter', falsch: ['im Magen', 'im Eierstock', 'im Eileiter'] },
        { frage: 'In welchem der gezeigten Alter wachsen die Jungen im Durchschnitt am schnellsten?', richtig: 'mit 14 Jahren', falsch: ['mit 10 Jahren', 'mit 12 Jahren', 'mit 16 Jahren'], erkl: 'Die Linie der Jungen ist bei 14 Jahren mit 9 cm pro Jahr am höchsten.', bild: M.wachsen },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den Ablauf eines Zyklus ohne Befruchtung.', folge: ['Menstruation', 'Eizelle reift, Schleimhaut baut sich auf', 'Eisprung', 'Eizelle wandert durch den Eileiter', 'unbefruchtete Eizelle stirbt ab'] },
        { art: 'zahl', frage: 'Lena trägt den ersten Tag ihrer Blutung ein: 3. März und 31. März. Wie lang war dieser Zyklus?', wert: 28, einheit: 'Tage', tol: 0.001, weg: ['Vom 3. bis zum 30. März sind es 28 Tage. Der 31. März ist schon Tag 1 des nächsten Zyklus.'] },
        { frage: 'Welche Aussagen zur Hygiene stimmen?', richtig: ['Warmes Wasser reicht für die äußeren Geschlechtsorgane.', 'Tampons müssen regelmäßig gewechselt werden.'], falsch: ['Die Scheide soll innen mit Seife gewaschen werden.', 'Pickel kommen immer von mangelnder Hygiene.'] },
        { frage: 'Jemand im Chat, den du nicht kennst, möchte ein Foto von dir im Badeanzug. Was ist richtig?', richtig: 'nichts schicken, blockieren und einer Person erzählen, der du vertraust', falsch: ['nur ein Foto schicken', 'selbst zuerst eins verlangen', 'es niemandem erzählen, weil es peinlich ist'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg der Spermienzellen.', folge: ['Hoden', 'Nebenhoden', 'Spermienleiter', 'Harn-Spermien-Röhre im Penis'] },
        { frage: 'Bei einem Mädchen ist die Regelblutung im ersten Jahr mal nach 25, mal nach 40 Tagen gekommen. Wie ist das einzuordnen?', richtig: 'Am Anfang ist der Zyklus oft unregelmäßig.', falsch: ['Der Zyklus muss immer genau 28 Tage dauern.', 'Ein langer Zyklus bedeutet eine Schwangerschaft.', 'Die Pubertät ist damit schon abgeschlossen.'], erkl: 'In den ersten Jahren muss sich das Zusammenspiel der Hormone erst einspielen.' },
        { frage: 'Ein Junge merkt, dass seine Stimme kippt und er stärker schwitzt. Was passt dazu?', richtig: ['Sein Kehlkopf wächst gerade stärker.', 'Tägliches Waschen und frische Kleidung helfen.'], falsch: ['Er sollte die Stimme durch Schreien trainieren.', 'Er hat sich sicher eine Erkältung eingefangen.'], erkl: 'Stimmbruch und stärkeres Schwitzen sind normale Zeichen der Pubertät.' },
        { frage: 'Warum sind in einer 6. Klasse oft viele Mädchen größer als die Jungen?', richtig: 'Ihr Wachstumsschub beginnt im Durchschnitt früher.', falsch: ['Sie wachsen ihr ganzes Leben lang schneller.', 'Jungen wachsen vor 14 Jahren gar nicht.', 'Ihr Zuwachs bleibt bis 16 Jahre gleich hoch.'], erkl: 'Um 12 Jahre ist der Zuwachs der Mädchen im Durchschnitt am größten.', bild: M.wachsen },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Freund sagt: „Alle in meiner Klasse haben schon den Stimmbruch, mit mir stimmt etwas nicht.“ Was antwortest du ihm aus biologischer Sicht?', muster: 'Die Pubertät beginnt, wenn der Körper bestimmte Hormone bildet, und das ist bei jedem Menschen zu einer anderen Zeit. Bei Jungen liegt der Beginn meist zwischen 9 und 14 Jahren. Ein später Start ist meist normal und oft bei den Eltern ähnlich gewesen. Wer sich Sorgen macht, kann in der Kinderarztpraxis fragen.' },
        { art: 'offen', frage: 'In sozialen Medien siehst du nur makellose Haut und perfekte Körper. Nimm dazu Stellung.', muster: 'Viele Bilder sind ausgewählt, gestellt und mit Filtern bearbeitet. Mit ihnen wird oft Geld verdient. In der Pubertät bildet die Haut mehr Talg, Pickel sind normal. Der Vergleich ist also unfair und kann das Selbstbild verschlechtern. Es hilft, Bilder kritisch zu prüfen und Konten, die einen schlecht fühlen lassen, nicht mehr zu folgen.' },
        { frage: 'Ein Onkel, den du gern hast, will dich beim Umziehen fotografieren und sagt: „Das bleibt unser Geheimnis.“ Was ist richtig?', richtig: 'Nein sagen und es einer Vertrauensperson erzählen', falsch: ['mitmachen, weil er zur eigenen Familie gehört', 'schweigen, damit es in der Familie keinen Streit gibt', 'erst zustimmen und später das Bild löschen lassen'], erkl: 'Niemand darf Bilder von dir verlangen. Schlechte Geheimnisse darfst und sollst du weitersagen.' },
        { art: 'zahl', frage: 'Ayla hat ihre Blutung am 5. April, am 2. Mai und am 1. Juni begonnen. Wie viele Tage dauerte der längere der beiden Zyklen?', wert: 30, einheit: 'Tage', tol: 0.001, weg: ['Vom 5. April bis 2. Mai sind es 27 Tage', 'vom 2. Mai bis 1. Juni sind es 30 Tage', 'der längere Zyklus dauerte also 30 Tage'] },
        { art: 'offen', frage: 'In einer Werbung steht: „Echte Jungen sind stark und weinen nie, echte Mädchen sind immer hübsch.“ Nimm dazu Stellung.', muster: 'Die Werbung zeigt Rollenbilder und keine biologischen Tatsachen. Gefühle wie Traurigkeit haben alle Menschen, und in der Pubertät schwanken sie oft stark. Körper entwickeln sich sehr verschieden und in eigenem Tempo. Solche Sätze setzen unter Druck, jeder Mensch darf auf seine Weise Junge oder Mädchen sein.', punkte: ['Rollenbild statt Tatsache', 'Gefühle haben alle', 'Vielfalt und Druck'] },
        { frage: 'Welche Aussagen lassen sich mit dem Diagramm begründen?', richtig: ['Mit 16 Jahren wachsen Jungen im Durchschnitt stärker als Mädchen.', 'Der Schub der Jungen liegt später als der der Mädchen.'], falsch: ['Jedes einzelne Mädchen ist mit 12 Jahren größer als jeder Junge.', 'Mit 14 Jahren sind die Mädchen im Durchschnitt geschrumpft.'], erkl: 'Das Diagramm zeigt den jährlichen Zuwachs als Durchschnitt. Ein kleinerer Zuwachs ist kein Schrumpfen, und Einzelne weichen ab.', bild: M.wachsen },
        A.berichtige,
      ] },
  ],
};

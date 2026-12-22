/* Lesetexte mit Fragen auf drei Niveaus (angelehnt an die IGLU-Kompetenzstufen):
   n: 1 = Informationen finden, 2 = Zusammenhänge erschließen, 3 = Bewerten / eigene Meinung
   typ: "offen" (Antwort a), "mc" (Optionen o, richtige Option a = Index), "rf" (Aussage f, a = true/false) */
AB.LESETEXTE = [
{ id: "igel", titel: "Der Igel im Winter", art: "Sachtext", klasse: "2", text: `
Im Herbst frisst der Igel besonders viel. Er sucht Käfer, Regenwürmer und Schnecken. So legt er eine dicke Fettschicht an. Die braucht er für den Winter.

Wenn es kalt wird, baut sich der Igel ein Nest. Er versteckt sich gern in einem Laubhaufen oder unter einer Hecke. Dort rollt er sich zusammen und hält Winterschlaf.

Im Winterschlaf schlägt sein Herz ganz langsam. Auch sein Körper wird kühl. So braucht er nur wenig Energie. Erst im Frühling, wenn es wieder wärmer ist, wacht der Igel auf. Dann ist er sehr hungrig.`, fragen: [
  { n: 1, typ: "rf", f: "Der Igel frisst im Herbst besonders viel.", a: true },
  { n: 1, typ: "offen", f: "Wo baut der Igel gern sein Nest?", a: "In einem Laubhaufen oder unter einer Hecke." },
  { n: 1, typ: "mc", f: "Was frisst der Igel?", o: ["Käfer, Regenwürmer und Schnecken", "Gras und Heu", "nur Äpfel"], a: 0 },
  { n: 2, typ: "offen", f: "Warum frisst der Igel im Herbst so viel?", a: "Er braucht eine dicke Fettschicht für den Winterschlaf." },
  { n: 2, typ: "rf", f: "Im Winter sucht der Igel jeden Tag Futter.", a: false },
  { n: 2, typ: "offen", f: "Warum braucht der Igel im Winterschlaf nur wenig Energie?", a: "Sein Herz schlägt langsam und sein Körper wird kühl." },
  { n: 3, typ: "offen", f: "Sollte man im Herbst im Garten einen Laubhaufen liegen lassen? Begründe mit dem Text.", a: "Ja, weil Igel darin ihr Nest für den Winterschlaf bauen können." },
] },
{ id: "maulwurf", titel: "Der Maulwurf", art: "Sachtext", klasse: "2", text: `
Der Maulwurf lebt fast immer unter der Erde. Dort gräbt er lange Gänge. Seine Vorderpfoten sind breit wie Schaufeln. Damit schiebt er die Erde zur Seite.

Die Erde, die er nicht braucht, drückt er nach oben. So entstehen die Maulwurfshügel auf der Wiese.

Der Maulwurf hat sehr kleine Augen und sieht schlecht. Das macht ihm aber nichts aus. Mit seiner Nase riecht er sehr gut, und mit feinen Tasthaaren spürt er jede Bewegung.

Der Maulwurf frisst vor allem Regenwürmer, Insektenlarven und Schnecken. Pflanzenwurzeln frisst er nicht. Der Maulwurf steht unter Naturschutz.`, fragen: [
  { n: 1, typ: "offen", f: "Wo lebt der Maulwurf?", a: "Fast immer unter der Erde." },
  { n: 1, typ: "mc", f: "Womit gräbt der Maulwurf?", o: ["mit seinen breiten Vorderpfoten", "mit seiner Nase", "mit seinen Zähnen"], a: 0 },
  { n: 1, typ: "rf", f: "Der Maulwurf sieht sehr gut.", a: false },
  { n: 2, typ: "offen", f: "Wie entstehen Maulwurfshügel?", a: "Der Maulwurf drückt die Erde, die er nicht braucht, nach oben." },
  { n: 2, typ: "offen", f: "Wie findet der Maulwurf seine Nahrung, obwohl er schlecht sieht?", a: "Er riecht sehr gut und spürt Bewegungen mit seinen Tasthaaren." },
  { n: 2, typ: "rf", f: "Der Maulwurf frisst die Wurzeln von Gemüse.", a: false },
  { n: 3, typ: "offen", f: "Ein Gärtner ärgert sich über die Maulwurfshügel. Was könntest du ihm erklären?", a: "Der Maulwurf frisst keine Pflanzen, sondern Tiere wie Larven, und er steht unter Naturschutz." },
] },
{ id: "teich", titel: "Ein Tag am Teich", art: "Geschichte", klasse: "2", text: `
Ben und Lina gehen mit Opa zum Teich. Opa hat einen Kescher und ein Glas dabei. „Wir schauen nur, was im Wasser lebt“, sagt er. „Danach lassen wir alle Tiere wieder frei.“

Am Ufer quakt ein Frosch. Lina entdeckt im Wasser viele kleine schwarze Tiere mit einem Schwanz. „Das sind Kaulquappen“, erklärt Opa. „Aus ihnen werden einmal Frösche.“

Ben hält den Kescher ins Wasser. Er fängt einen Wasserläufer und eine kleine Schnecke. Die Kinder schauen sich die Tiere im Glas genau an. Dann schütten sie das Wasser mit den Tieren vorsichtig zurück in den Teich.`, fragen: [
  { n: 1, typ: "offen", f: "Mit wem gehen Ben und Lina zum Teich?", a: "Mit Opa." },
  { n: 1, typ: "mc", f: "Was hat Opa dabei?", o: ["einen Kescher und ein Glas", "eine Angel und einen Eimer", "ein kleines Boot"], a: 0 },
  { n: 1, typ: "rf", f: "Lina entdeckt Kaulquappen im Wasser.", a: true },
  { n: 2, typ: "offen", f: "Was wird aus Kaulquappen?", a: "Frösche." },
  { n: 2, typ: "rf", f: "Ben fängt einen Fisch.", a: false },
  { n: 2, typ: "offen", f: "Warum schütten die Kinder die Tiere vorsichtig zurück?", a: "Die Tiere leben im Teich und sollen nicht verletzt werden." },
  { n: 3, typ: "offen", f: "Stell dir vor, du bist am Teich. Welches Tier würdest du gern beobachten? Warum?", a: "" },
] },
{ id: "loewenzahn", titel: "Der Löwenzahn", art: "Sachtext", klasse: "3", text: `
Der Löwenzahn wächst fast überall: auf Wiesen, am Wegrand und sogar in Ritzen zwischen Pflastersteinen. Seinen Namen hat er von seinen Blättern. Sie haben einen gezackten Rand, der an die Zähne eines Löwen erinnert.

Die gelbe Blüte sieht aus wie eine einzige Blume. In Wirklichkeit besteht sie aus vielen winzigen Einzelblüten. Abends und bei Regen schließt sich die Blüte.

Nach einigen Tagen verblüht der Löwenzahn. Aus der Blüte wird eine weiße Kugel: die Pusteblume. Sie besteht aus vielen Samen, an denen kleine Schirmchen hängen. Der Wind trägt die Samen weit weg. Wo sie landen, kann ein neuer Löwenzahn wachsen.

Mit seiner langen Wurzel holt sich der Löwenzahn Wasser tief aus dem Boden. Deshalb übersteht er auch trockene Sommer.`, fragen: [
  { n: 1, typ: "offen", f: "Wo wächst der Löwenzahn? Nenne zwei Orte.", a: "Auf Wiesen, am Wegrand oder zwischen Pflastersteinen." },
  { n: 1, typ: "mc", f: "Woher hat der Löwenzahn seinen Namen?", o: ["von seinen gezackten Blättern", "von seiner gelben Farbe", "weil Löwen ihn fressen"], a: 0 },
  { n: 1, typ: "rf", f: "Die Blüte schließt sich abends.", a: true },
  { n: 2, typ: "offen", f: "Wie kommen die Samen an einen neuen Ort?", a: "Der Wind trägt sie mit ihren Schirmchen fort." },
  { n: 2, typ: "rf", f: "Eine Löwenzahnblüte ist eine einzige große Blüte.", a: false },
  { n: 2, typ: "offen", f: "Warum übersteht der Löwenzahn auch trockene Sommer?", a: "Seine lange Wurzel holt Wasser tief aus dem Boden." },
  { n: 3, typ: "offen", f: "Manche Menschen finden den Löwenzahn lästig, andere mögen ihn. Was denkst du? Begründe.", a: "" },
] },
{ id: "bienen", titel: "Wie Bienen Honig machen", art: "Sachtext", klasse: "3", text: `
In einem Bienenvolk leben im Sommer viele tausend Bienen. Fast alle davon sind Arbeiterinnen. Sie haben viele verschiedene Aufgaben.

Die älteren Arbeiterinnen fliegen hinaus und sammeln Nektar. Das ist ein süßer Saft in den Blüten. Sie saugen ihn mit ihrem Rüssel auf und tragen ihn in ihrem Honigmagen zum Bienenstock.

Dort geben sie den Nektar an andere Bienen weiter. Diese füllen ihn in die Waben. Die Waben sind kleine Zellen aus Wachs, die die Bienen selbst bauen. Mit ihren Flügeln fächeln die Bienen Luft über den Nektar. So verdunstet Wasser, und der Nektar wird dicker. Nach und nach wird daraus Honig.

Ist der Honig fertig, verschließen die Bienen die Waben mit einem Deckel aus Wachs. Den Honig brauchen sie als Vorrat für den Winter.`, fragen: [
  { n: 1, typ: "mc", f: "Was ist Nektar?", o: ["ein süßer Saft in den Blüten", "gelber Blütenstaub", "ein Teil der Wabe"], a: 0 },
  { n: 1, typ: "offen", f: "Woraus bauen die Bienen ihre Waben?", a: "Aus Wachs." },
  { n: 1, typ: "rf", f: "Die meisten Bienen in einem Volk sind Arbeiterinnen.", a: true },
  { n: 2, typ: "offen", f: "Warum fächeln die Bienen mit ihren Flügeln?", a: "Damit Wasser verdunstet und der Nektar dicker wird." },
  { n: 2, typ: "rf", f: "Die Bienen tragen den Nektar an ihren Beinen nach Hause.", a: false },
  { n: 2, typ: "offen", f: "Wozu brauchen die Bienen den Honig?", a: "Als Vorrat für den Winter." },
  { n: 3, typ: "offen", f: "Imkerinnen und Imker nehmen den Bienen Honig weg. Worauf müssen sie dabei achten? Begründe.", a: "Die Bienen brauchen genug Vorrat oder Ersatzfutter für den Winter." },
] },
{ id: "neu", titel: "Der leere Platz am Fenster", art: "Geschichte", klasse: "3", text: `
Als Aylin am Montag in die Klasse kam, war alles neu für sie. Sie kannte niemanden. Die anderen Kinder lachten und erzählten von ihrem Wochenende. Aylin setzte sich an den leeren Platz am Fenster und schaute auf ihre Schuhe.

In der Pause stand sie allein an der Mauer. Plötzlich rollte ein Ball vor ihre Füße. „Kannst du ihn zurückschießen?“, rief ein Junge. Aylin schoss den Ball so weit, dass alle staunten.

„Wow! Spielst du mit?“, fragte der Junge. Er hieß Mats. Aylin nickte. Nach der Pause setzte sich Mats neben sie. „Morgen spielen wir wieder“, flüsterte er. Aylin lächelte. Zum ersten Mal an diesem Tag freute sie sich auf den nächsten Morgen.`, fragen: [
  { n: 1, typ: "offen", f: "Wo setzte sich Aylin hin?", a: "An den leeren Platz am Fenster." },
  { n: 1, typ: "rf", f: "Aylin kannte schon viele Kinder in der Klasse.", a: false },
  { n: 1, typ: "mc", f: "Was passierte in der Pause?", o: ["Ein Ball rollte vor Aylins Füße.", "Aylin las ein Buch.", "Es fing an zu regnen."], a: 0 },
  { n: 2, typ: "offen", f: "Wie fühlte sich Aylin am Anfang? Woran erkennst du das?", a: "Unsicher oder einsam: Sie kannte niemanden und schaute auf ihre Schuhe." },
  { n: 2, typ: "offen", f: "Warum staunten die anderen Kinder?", a: "Weil Aylin den Ball sehr weit schoss." },
  { n: 2, typ: "offen", f: "Wie fühlte sich Aylin am Ende? Schreibe den passenden Satz aus dem Text ab.", a: "Zum ersten Mal an diesem Tag freute sie sich auf den nächsten Morgen." },
  { n: 3, typ: "offen", f: "Wie könntest du einem neuen Kind in deiner Klasse helfen? Schreibe deine Ideen auf.", a: "" },
] },
{ id: "hase", titel: "Der Hase und der Igel", art: "Geschichte", klasse: "3", quelle: "nach dem Märchen der Brüder Grimm", text: `
Eines Morgens ging der Igel auf dem Feld spazieren. Da traf er den Hasen. „Was machst du mit deinen krummen Beinen so früh hier draußen?“, spottete der Hase. Das ärgerte den Igel. „Ich wette, ich bin schneller als du“, sagte er.

Der Hase lachte, nahm die Wette aber an. Der Igel lief schnell nach Hause und holte seine Frau. Sie sah genauso aus wie er. Er stellte sie an das Ende des Ackers. Dann ging er selbst zum Anfang.

Der Hase rannte los, so schnell er konnte. Doch als er am Ende ankam, rief die Frau des Igels: „Ich bin schon da!“ Der Hase wollte es nicht glauben und rannte zurück. Am Anfang rief der Igel: „Ich bin schon da!“

So ging es hin und her, immer wieder. Am Ende war der Hase so erschöpft, dass er nicht mehr laufen konnte. Der Igel und seine Frau aber gingen zufrieden nach Hause.`, fragen: [
  { n: 1, typ: "offen", f: "Wer schließt eine Wette ab?", a: "Der Hase und der Igel." },
  { n: 1, typ: "rf", f: "Der Hase macht sich über die Beine des Igels lustig.", a: true },
  { n: 1, typ: "mc", f: "Wohin stellt der Igel seine Frau?", o: ["an das Ende des Ackers", "in den Wald", "an den Anfang des Ackers"], a: 0 },
  { n: 2, typ: "offen", f: "Wie gewinnt der Igel den Wettlauf?", a: "Seine Frau sieht genauso aus wie er und wartet am anderen Ende." },
  { n: 2, typ: "rf", f: "Der Igel läuft schneller als der Hase.", a: false },
  { n: 2, typ: "offen", f: "Warum will der Igel überhaupt um die Wette laufen?", a: "Weil der Hase ihn wegen seiner krummen Beine verspottet." },
  { n: 3, typ: "offen", f: "Hat der Igel fair gewonnen? Was meinst du? Begründe deine Meinung.", a: "" },
] },
{ id: "wasser", titel: "Das Wasser ist immer unterwegs", art: "Sachtext", klasse: "4", text: `
Das Wasser auf der Erde ist ständig unterwegs. Wenn die Sonne scheint, erwärmt sie das Wasser in Meeren, Seen und Flüssen. Auch auf dem Boden und auf Pflanzen liegt Wasser. Ein Teil davon verdunstet: Es wird zu unsichtbarem Wasserdampf und steigt mit der warmen Luft nach oben.

Hoch oben ist die Luft kalt. Der Wasserdampf kühlt ab, und es bilden sich winzige Wassertröpfchen. Viele Tröpfchen zusammen sehen wir als Wolke.

Werden die Tröpfchen größer und schwerer, fallen sie als Regen auf die Erde. Ist es sehr kalt, fällt Schnee.

Ein Teil des Regenwassers versickert im Boden und wird zu Grundwasser. Ein anderer Teil fließt in Bäche und Flüsse und schließlich wieder ins Meer. Das Wasser nimmt also verschiedene Wege. Weil es dabei immer wieder von vorn beginnt, spricht man vom Wasserkreislauf.`, fragen: [
  { n: 1, typ: "offen", f: "Was passiert mit dem Wasser, wenn die Sonne es erwärmt?", a: "Ein Teil verdunstet und wird zu Wasserdampf." },
  { n: 1, typ: "mc", f: "Woraus besteht eine Wolke?", o: ["aus vielen winzigen Wassertröpfchen", "aus Rauch", "aus Staub"], a: 0 },
  { n: 1, typ: "rf", f: "Wenn es sehr kalt ist, fällt Schnee.", a: true },
  { n: 2, typ: "rf", f: "Wasserdampf kann man gut sehen.", a: false },
  { n: 2, typ: "offen", f: "Was geschieht mit dem Regenwasser, das im Boden versickert?", a: "Es wird zu Grundwasser." },
  { n: 2, typ: "offen", f: "Warum spricht man von einem Wasserkreislauf?", a: "Weil das Wasser auf verschiedenen Wegen immer wieder von vorn beginnt." },
  { n: 3, typ: "offen", f: "Warum darf man kein Öl oder Gift in den Boden kippen? Nutze den Text für deine Begründung.", a: "Es versickert ins Grundwasser und gelangt so in den Wasserkreislauf." },
] },
];

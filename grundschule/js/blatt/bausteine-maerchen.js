/* Arbeitsblatt – Märchenrätsel: Inhalts- und Titelkarten zum Spiel „Wer wird Märchen(rätsel)könig?“.
   Texte wörtlich aus Heitmann (2008), Lernwerkstatt Märchen, Fabeln & Sagen (Kohl), S. 7–12; Druckfehler berichtigt
   (Schwefelhölzern, Der Hase und der Igel, „Am Ende“, „Männleins“; Kalif statt Sultan). Ausschneidebogen auf dem
   Papierraster: links die Inhaltskarte, rechts die passende Titelkarte – nur innen schneiden. */
(() => {
"use strict";
const { satz, txt, S, FARBE, PT, r2, baustein } = AB;
const esc = s => String(s ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
/* [id, Titel, Inhalt, Seite] */
const M = [
[
"aladin-und-die-wunderlampe",
"Aladin und die Wunderlampe",
"In einer chinesischen Stadt stellt sich ein hinterhältiger Zauberer einer Frau und deren Sohn als Onkel vor. Der Zauberer bringt den 15-jährigen Sohn dazu, in eine Höhle zu klettern, um einen Gegenstand herauszuholen.",
7
],
[
"ali-baba-und-die-vierzig-raeuber",
"Ali Baba und die vierzig Räuber",
"In Persien sieht ein Mann: Viele Verbrecher verstecken gestohlene Wertsachen in einem Berg. Der Anführer der Verbrecher sorgt mit den Worten: „Sesam, schließe dich!“ dafür, dass die Felsentür am Berg wieder zugeht.",
7
],
[
"aschenputtel",
"Aschenputtel",
"Ein Mädchen wird von ihren beiden Stiefschwestern und der Stiefmutter erniedrigt und verspottet. Tauben helfen dem Mädchen. Schließlich heiratet das Mädchen einen Königssohn.",
7
],
[
"die-bremer-stadtmusikanten",
"Die Bremer Stadtmusikanten",
"Vier Tiere, die Angst haben, von ihrem Besitzer getötet zu werden, schließen sich zusammen. Sie wollen in eine Stadt ziehen. Unterwegs verjagen sie Räuber aus einem Haus und bleiben dort.",
7
],
[
"bruederchen-und-schwesterchen",
"Brüderchen und Schwesterchen",
"Ein Geschwisterpaar flieht vor der bösen Stiefmutter. Als der Junge aus einer Quelle Wasser trinkt, wird er durch einen Fluch der Stiefmutter in ein Reh verwandelt. Als Tier führt der Junge einen jungen König zu seiner Schwester.",
7
],
[
"der-kleine-daeumling",
"Der kleine Däumling",
"Ein Holzfäller-Ehepaar hat 7 Söhne. Der jüngste Sohn ist sehr klein, schweigsam, aber schlau. In der Hungerszeit setzen die Eltern die 7 Kinder in einem Wald aus. Der jüngste Sohn rettet sich und seine Brüder mit einer List vor dem Tod durch einen Menschenfresser.",
7
],
[
"dornroeschen",
"Dornröschen",
"Eine 15-jährige Königstochter sticht sich an einer Spindel in den Finger und fällt in einen tiefen Schlaf. 100 Jahre später erwacht die Königstochter nach einem Kuss von einem Königssohn.",
8
],
[
"das-haessliche-junge-entlein",
"Das hässliche junge Entlein",
"Ein Tier kommt zur Welt. Es wird wegen seiner Größe und seines Aussehens von anderen Tieren der Umgebung gejagt und gebissen. Aus dem Tier wird schließlich ein schöner Schwan.",
8
],
[
"der-fischer-und-seine-frau",
"Der Fischer und seine Frau",
"Ein Ehepaar lebt am Meer. Eines Tages fängt der Ehemann einen Butt, der Wünsche der Ehefrau (z.B. ein Schloss besitzen) erfüllt. Die Ehefrau wünscht sich immer mehr.",
8
],
[
"frau-holle",
"Frau Holle",
"Ein fleißiges Mädchen gelangt, nachdem es in einen Brunnen gesprungen ist, auf eine Wiese. Das Mädchen muss die Betten machen. Am Ende ihrer Dienstzeit wird sie von einem Goldregen überschüttet und kehrt mit Gold nach Hause zurück.",
8
],
[
"der-froschkoenig",
"Der Froschkönig",
"Einer schönen Königstochter fällt eine Goldkugel in den Brunnen. Ein Tier gibt der Königstochter die Goldkugel zurück. Zuvor muss die Königstochter versprechen, mit dem Tier gemeinsam zu speisen und im Bett zu schlafen.",
8
],
[
"die-gaensemagd",
"Die Gänsemagd",
"Einer Kammerjungfrau gelingt es auf einer Reise, die Stelle einer Königstochter einzunehmen und diese zu erniedrigen. Dem sprechenden Pferd der Königstochter lässt die Kammerjungfrau den Kopf abschlagen, damit das Pferd den Rollentausch nicht verraten kann.",
8
],
[
"hans-im-glueck",
"Hans im Glück",
"Nach 7-jähriger Arbeit bekommt ein junger Mann einen Klumpen Gold als Lohn. Auf dem Weg nach Hause zu seiner Mutter tauscht der Mann das Gold gegen ein Pferd, das Pferd gegen eine Kuh, die Kuh gegen ein Schwein, ...",
9
],
[
"haensel-und-gretel",
"Hänsel und Gretel",
"Zwei von den Eltern ausgesetzte Kinder verirren sich in einem Wald. Die Kinder finden im Wald ein Haus, das von einer Hexe bewohnt wird. Die Hexe will die Kinder auffressen.",
9
],
[
"der-hase-und-der-igel",
"Der Hase und der Igel",
"Zwei Tiere treffen sich und vereinbaren einen Wettlauf. Das eine Tier wendet zusammen mit seiner Partnerin einen Trick an. Das andere Tier überanstrengt sich und stirbt.",
9
],
[
"das-kalte-herz",
"Das kalte Herz",
"Ein armer Köhler ist mit seinem Leben unzufrieden. Ein gütiger Waldgeist verschafft dem Köhler Reichtum. Aber schon bald hat der Köhler das ganze Geld ausgegeben. Der Köhler bekommt von einem bösen Waldgeist viel Geld, muss dafür jedoch ein bestimmtes Körperteil tauschen.",
9
],
[
"der-gestiefelte-kater",
"Der gestiefelte Kater",
"Einer von drei Söhnen eines Müllers erbt ein Tier. Das schlaue Tier hilft dem Sohn, ein Schloss zu bekommen, die Königstochter zu heiraten und zum Schluss selbst König zu werden. Das Tier wird Minister.",
9
],
[
"des-kaisers-neue-kleider",
"Des Kaisers neue Kleider",
"Ein Herrscher gibt sehr viel Geld für seine Garderobe aus. Oft am Tag wechselt er die Kleidung. Zwei Betrüger behaupten gegenüber dem Herrscher, prächtige Kleider anfertigen zu können, die nicht von Menschen gesehen werden können, die amtsuntauglich und sehr dumm sind.",
9
],
[
"kalif-storch",
"Kalif Storch",
"Ein Herrscher (Kalif) und sein Großwesir kaufen von einem Händler eine Dose mit schwarzem Pulver sowie ein Papier in lateinischer Sprache. Die beiden Männer schnupfen von dem Pulver und wagen es, sich nach einem Zauberspruch in zwei Vögel zu verwandeln.",
10
],
[
"koenig-drosselbart",
"König Drosselbart",
"Eine schöne, stolze Königstochter lehnt einen König wegen seines krummen Kinns als Bräutigam ab. Der abgewiesene König verkleidet sich als Bettler und als Reitersoldat (= Husar), um die Königstochter zu bestrafen und ihr Verhalten zu verbessern.",
10
],
[
"das-kleine-maedchen-mit-den-schwefelhoelzern",
"Das kleine Mädchen mit den Schwefelhölzern",
"Am letzten Tag des Jahres geht ein junges Mädchen mit nackten Füßen im Schneetreiben auf der Straße. Das Mädchen wagt nicht, nach Hause zu gehen, denn es hat nichts verkauft. In einer Ecke setzt sich das Mädchen nieder. Das Mädchen erfriert.",
10
],
[
"peterchens-mondfahrt",
"Peterchens Mondfahrt",
"Zwei Kinder möchten einem Maikäfer helfen, der nur fünf Beine hat. Zusammen mit dem Maikäfer machen sich die beiden Kinder auf eine weite Reise. Sie wollen ein Bein (zurück)holen, das dem Urgroßvater des Maikäfers vor langer Zeit abgeschlagen worden ist.",
10
],
[
"der-dicke-fette-pfannkuchen",
"Der dicke, fette Pfannkuchen",
"Mehrere – zuerst drei alte Frauen – wollen ihn fressen, da er so gut schmeckt. Aber er läuft immer weg. Erst von drei hungernden Kindern, die keine Eltern mehr haben, lässt er sich aufessen.",
10
],
[
"die-prinzessin-auf-der-erbse",
"Die Prinzessin auf der Erbse",
"Ein Prinz sucht eine Frau, es soll eine wirkliche Prinzessin sein. Die Frau, die sich vorstellt, muss einen Test machen. Sie muss auf 20 Decken und 20 Matratzen schlafen.",
10
],
[
"rapunzel",
"Rapunzel",
"Eine Zauberin schließt ein Mädchen in einem Turm ein, der nur durch ein kleines, hoch gelegenes Fenster betreten werden kann. Das Mädchen hat lange, prächtige Haare, an denen sich täglich die Zauberin zum Fenster hochzieht.",
11
],
[
"rotkaeppchen",
"Rotkäppchen",
"Ein kleines Mädchen will seine Großmutter besuchen, die in einem Haus im Wald wohnt. Unterwegs trifft das Mädchen einen Wolf. Der Wolf läuft zum Haus der Großmutter. Zuerst frisst der Wolf die Großmutter, später das kleine Mädchen.",
11
],
[
"rumpelstilzchen",
"Rumpelstilzchen",
"Ein kleines Männlein hilft einem Mädchen in großer Not, aus Stroh Gold zu spinnen. Beim dritten Mal verlangt das Männlein das erste Kind, das das Mädchen als spätere Königin zur Welt bringt. Später will das Männlein erst dann auf das Kind verzichten, wenn die Königin den Namen des Männleins weiß.",
11
],
[
"die-kleine-seejungfrau",
"Die kleine Seejungfrau",
"Sie lebt im Wasser und hat einen Fischschwanz. Im Alter von 15 Jahren rettet sie einem Menschen – einem schönen Prinzen – während eines Sturms auf dem Meer das Leben. Die Meeresbewohnerin sehnt sich zurück nach dem Prinzen, sowie danach, eine unsterbliche Seele zu bekommen.",
11
],
[
"schneeweisschen-und-rosenrot",
"Schneeweißchen und Rosenrot",
"Zwei Schwestern schließen Freundschaft mit einem Bären, dem die Mutter der beiden Mädchen Unterkunft bietet. Aus dem von einem Zwerg verzauberten Bären wird ein Königssohn, der eines der beiden Mädchen heiratet. Das andere Mädchen heiratet den Bruder des ehemaligen Bären.",
11
],
[
"schneewittchen",
"Schneewittchen",
"Eine schöne, hochmütige Königin will ihre Stieftochter wegen deren besonderer Schönheit töten (lassen). Die Stieftochter findet Unterkunft in einem kleinen Haus, in dem sieben Männlein wohnen. Die Stieftochter wird von der verkleideten Königin vergiftet.",
11
],
[
"das-tapfere-schneiderlein",
"Das tapfere Schneiderlein",
"Ein Mann erschlägt sieben Fliegen, die ihn beim Essen stören. Er stickt auf seinem Gürtel die Worte ein: „Sieben auf einen Streich“ und zieht in die Welt hinaus. Mit Tricks besiegt der Mann zwei Riesen und ein Einhorn.",
12
],
[
"sindbad-der-seefahrer",
"Sindbad der Seefahrer",
"In Bagdad lebt ein reicher Kaufmann. Er erzählt von seinen insgesamt sieben Reisen, auf denen er viele Abenteuer erlebt hat. Die erste Reise hat er nach Sumatra unternommen, die zweite Reise nach Ceylon ...",
12
],
[
"die-sterntaler",
"Die Sterntaler",
"Ein kleines Mädchen hat keine Eltern und keine Wohnung mehr. Es ist arm und verlässt die Heimat. Unterwegs verschenkt das Mädchen sein einziges Essen (Brot) und Kleidungsstücke. In der Nacht wird das fromme Mädchen belohnt.",
12
],
[
"tischchen-deck-dich",
"Tischchen deck dich",
"Ein Schneider hat drei Söhne. Der älteste Sohn geht bei einem Schreiner in die Lehre, der zweite Sohn bei einem Müller und der jüngste Sohn bei einem Drechsler. Am Ende der Lehrzeit bekommen die drei Söhne von ihren Lehrherren etwas Zauberhaftes geschenkt.",
12
],
[
"der-wolf-und-die-sieben-geisslein",
"Der Wolf und die sieben Geißlein",
"Ein Tier hat mehrere kleine Kinder. Während das Muttertier abwesend ist, werden sechs seiner Kinder von einem hungrigen anderen Tier gefressen. Das jüngste Kind versteckt sich in einem Uhrenkasten und wird nicht gefressen.",
12
],
[
"der-zwerg-nase",
"Der Zwerg Nase",
"Der 12-jährige Sohn einer Marktverkäuferin und eines Schusters wird von einer bösen Fee verzaubert. Sieben Jahre dient der Junge bei der bösen Fee als Eichhörnchen. Von Meerschweinchen erlernt er dabei die Kochkunst. Nach sieben Jahren kehrt der Junge klein und hässlich zu seinen Eltern zurück, wird aber von ihnen nicht erkannt.",
12
]
];
const TITEL = "#6b4a9a", FLAECHE = "#f4effa", RAND = "#c9b8e3";   // Farbfamilie Flieder, abschaltbar
const auswahl = d => { const l = (d.maerchen || []).filter(id => M.some(m => m[0] === id)); return l.length ? M.filter(m => l.includes(m[0])) : M; };
/* „Aladin und die Wunderlampe“ → „A _ _ _ _ _   u _ _   d _ _   W _ _ _ …“ */
const NB = "\u00a0";   // geschützte Leerzeichen: ein Wort bricht nie um, zwischen Wörtern ist eine deutliche Lücke
const luecken = t => t.split(" ").map(w => [...w].map((ch, i) => i === 0 ? ch : /[A-Za-zÄÖÜäöüß]/.test(ch) ? NB + "_" : ch).join("")).join(NB + NB + NB + " ");

const setz = (c, iw, inhalt, fs, o) => satz(inhalt, { fam: c.fam, size: fs, w: iw, x0: 0, y0: 0, lh: 1.3, farbe: o.farbe || FARBE.tinte, ...(o.mitte ? { align: "mitte" } : {}) });
/* größte Schrift (≤ o.max), mit der der Text in den Kasten passt */
function passt(c, w, h, inhalt, o) {
  const pad = Math.min(4, w * .04), iw = w - 2 * pad, ih = h - 2 * pad;
  for (let fs = o.max; fs >= 6; fs -= .25) if (setz(c, iw, inhalt, fs, o).h <= ih) return fs;
  return 6;
}
function textKarte(c, w, h, inhalt, o) {
  const pad = Math.min(4, w * .04), iw = w - 2 * pad, ih = h - 2 * pad;
  const t = setz(c, iw, inhalt, o.fs || passt(c, w, h, inhalt, o), o);
  return `<g transform="translate(${r2(pad)} ${r2(pad + Math.max(0, ih - t.h) / 2)})">${t.svg}</g>`;
}
function karte(d, c, m, seite, w, h, g) {
  const farbig = d.farbig !== false;
  let svg = farbig ? S.rect(1.2, 1.2, w - 2.4, h - 2.4, { fill: FLAECHE, farbe: "none", rx: 2.5 }) : "";
  if (d.kontrolle) {   // gleiches Zeichen auf beiden Karten eines Paares (Selbstkontrolle)
    const nr = M.indexOf(m) + 1;
    svg += txt(w - 4, h - 3.2, String(nr), { fam: c.fam, size: Math.max(6, c.size * .55), anchor: "rechts", farbe: farbig ? RAND : FARBE.grau });
  }
  if (seite === 0) return svg + textKarte(c, w, h, m[2], { fs: g.inhalt });
  const art = d.titel || "luecke";
  if (art === "voll") return svg + textKarte(c, w, h, `**${m[1]}**`, { fs: g.titel, mitte: true, farbe: farbig ? TITEL : FARBE.tinte });
  if (art === "luecke") return svg + textKarte(c, w, h, `**${luecken(m[1])}**`, { fs: g.titel, mitte: true, farbe: farbig ? TITEL : FARBE.tinte });
  /* beides: Lückentitel groß, darunter klein und kopfstehend der ganze Titel (zum Umklappen/Kontrollieren) */
  const oben = textKarte(c, w, h * .68, `**${luecken(m[1])}**`, { fs: g.titel, mitte: true, farbe: farbig ? TITEL : FARBE.tinte });
  const unten = textKarte(c, w, h * .32, m[1], { fs: g.klein, mitte: true, farbe: FARBE.grau });
  return svg + oben + `<g transform="rotate(180 ${r2(w / 2)} ${r2(h * .84)}) translate(0 ${r2(h * .68)})">${unten}</g>`;
}
const GR_CACHE = new Map();
baustein("maerchenraetsel", {
  blatt: () => AB.BOGEN_BLATT(),
  name: "Märchenrätsel", kat: "quiz", ohneBeispiel: true,
  such: "märchenrätsel märchen rätsel inhalt titel karten ausschneiden spiel memory märchenkönig grimm andersen hauff kohl",
  ic: "M4 3h7v8H4zM13 3h7v8h-7zM4 13h7v8H4zM13 13h7v8h-7zM6 6h3M6 8h3M15 7h3",
  neu: () => ({ anw: "", maerchen: [], titel: "luecke", kontrolle: false, farbig: true }),
  f: [
    { t: "eigen", k: "maerchen", l: "Märchen", html: d => { const an = d.maerchen?.length ? d.maerchen : M.map(m => m[0]);
      return `<div class="ab-klsp">${M.map(m => `<button class="${an.includes(m[0]) ? "an" : ""}" data-a="maerchen" data-id="${m[0]}">${esc(m[1])}</button>`).join("")}</div>`; } },
    { t: "wahl", k: "titel", l: "Titelkarte", o: [["luecke", "Anfangsbuchstaben"], ["beides", "Anfangsbuchstaben + Titel"], ["voll", "Ganzer Titel"]] },
    { t: "an", k: "kontrolle", l: "Kontrollzahl auf beiden Karten" },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
  ],
  aktion: { maerchen(d, ds) { const l = d.maerchen?.length ? d.maerchen : M.map(m => m[0]);
    d.maerchen = l.includes(ds.id) ? (l.length > 1 ? l.filter(x => x !== ds.id) : l) : [...l, ds.id];
    if (d.maerchen.length === M.length) d.maerchen = []; } },
  render(d, c) {
    const l = auswahl(d), zeilen = 6, cache = {}, art = d.titel || "luecke";
    let g = null;   // einheitliche Schriftgrößen für alle Karten (beim ersten Kasten bestimmt)
    /* kleinste passende Größe über alle Karten: jede Karte sucht nur unterhalb des bisherigen Minimums weiter (sonst je Karte Dutzende Probesätze) */
    const minPasst = (max, fn) => l.reduce((cap, m) => { const [inhalt, h, o] = fn(m); return passt(c, w0, h, inhalt, { ...o, max: cap }); }, max);
    let w0 = 0;
    const groessen = (w, h) => { const key = [c.fam, c.size, r2(w), r2(h), art, l.map(m => m[0]).join()].join("|"); if (GR_CACHE.has(key)) return GR_CACHE.get(key); w0 = w;
      const g2 = {
        inhalt: minPasst(Math.min(c.size * 1.25, 15), m => [m[2], h, {}]),
        titel: minPasst(c.size * 1.5, m => [`**${art === "voll" ? m[1] : luecken(m[1])}**`, art === "beides" ? h * .68 : h, { mitte: true }]),
        klein: minPasst(c.size * .8, m => [m[1], h * .32, { mitte: true }]) };
      if (GR_CACHE.size > 100) GR_CACHE.clear(); GR_CACHE.set(key, g2); return g2; };
    return AB.kartenBogen(c, d, 2, zeilen, l.length * 2, (i, w, h) => { g ||= AB.txPause(() => groessen(w, h));  /* Probesätze nicht als bearbeitbare Texte zählen */ const m = l[i >> 1], s = i & 1; return cache[i] ||= karte(d, c, m, s, w, h, g); });
  },
});
})();

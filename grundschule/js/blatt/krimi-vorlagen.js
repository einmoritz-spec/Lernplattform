/* Arbeitsblatt – eigene Krimi-Rätsel: Vorräte (Orte mit Räumen, Gegenstände, Gesuchtes, Muster, Aussehen der Figuren), Vorlagen und Eingangsprüfung.
   Kein Zugriff auf die Seite, läuft auch in Node (tools/test/krimi_test.js). */
(() => {
"use strict";
const node = typeof window === "undefined", Kr = node ? require("../../../krimi/js/zeichnen.js") : Krimi, Le = node ? require("../../../krimi/js/leute.js") : Leute, P = node ? require("./krimi-pruefen.js") : KrimiPruefen, Ke = node ? require("../../../krimi/js/kern.js") : Kern, FERTIG = () => node ? require("../../../krimi/js/faelle.js") : FAELLE;
const { M } = Kr;

/* ---------- Räume: Name | Wortlaut im Satz | Boden | Bodenton | Tapete (leer = draußen) | passende Gegenstände ---------- */
const r = t => t.trim().split("\n").map(z => { const [name, inn, boden, ton, tapete, dinge = ""] = z.split("|").map(q => q.trim()); return { name, in: inn, boden, ton, ...(tapete ? { tapete } : { aussen: 1 }), dinge: dinge.split(" ").filter(Boolean) }; });
const ORTE = {
  haus: { n: "Zuhause", welt: "hausschuh", raeume: r(`
    Küche|in der Küche|kacheln|#e8a24e|#ffb59e|herd kuehlschrank spuele tisch stuhl stuhl
    Wohnzimmer|im Wohnzimmer|holz|#b5652f|#ffd98a|sofa sessel fernseher regal teppich stehlampe pflanze klavier
    Kinderzimmer|im Kinderzimmer|teppichboden|#7a62b0|#b7a0f2|bett spielkiste sitzsack schaukelpferd schreibtisch kissen teppich
    Bad|im Bad|bad|#4f9fb3|#8fd6e6|wanne klo waschbecken pfuetze waeschekorb
    Flur|im Flur|flur|#a86f7c|#f7a7c0|garderobe kommode bank1 pflanze teppich
    Garten|im Garten|gras|#4f8c4a||baum busch beet bank pfuetze liege
    Schlafzimmer|im Schlafzimmer|teppichboden|#4b7f86|#8fd6e6|bett schrank kommode stehlampe teppich
    Keller|im Keller|hof|#7f8a78|#b9b2c9|waschmaschine waeschekorb waeschestaender regal kiste
    Dachboden|auf dem Dachboden|dielen|#8c5a3c|#d9a878|kiste matratze stehlampe schrank naehmaschine haengesessel
    Terrasse|auf der Terrasse|hof|#b98a4a||liege schirm tisch stuhl pflanze planschbecken
    Garage|in der Garage|hof|#6f7a86|#c3ccd6|kiste regal stadtrad matratze schubkarre`) },
  schule: { n: "Schule", welt: "schule", raeume: r(`
    Klassenraum|im Klassenraum|holz|#c98a3c|#ffd98a|tafel schultisch stuhl stuhl globus ranzen skelett
    Turnhalle|in der Turnhalle|halle|#c96f3c|#ffb59e|matte bank ballkiste kletterwand springseil basketballkorb
    Bücherei|in der Bücherei|teppichboden|#6f5a9c|#b7a0f2|regal regal sessel kissen teppich
    Schulküche|in der Schulküche|kacheln|#e8a24e|#ffb59e|herd spuele tisch hocker kuehlschrank
    Flur|im Flur|bad|#5b95a5|#f7a7c0|garderobe spind ranzen bank1 pflanze
    Schulhof|auf dem Schulhof|hof|#7f8a78||baum bank pfuetze hopse tischtennis papierkorb
    Musikraum|im Musikraum|dielen|#8c3f45|#e8b64c|klavier hocker podest trommel notenstaender
    Lehrerzimmer|im Lehrerzimmer|holz|#4b7f86|#8fd6e6|tisch stuhl sofa schrank pflanze
    Büro|im Büro|teppichboden|#4468a8|#8fb0ef|schreibtisch stuhl regal schrank
    Werkraum|im Werkraum|dielen|#6a5a8c|#c9b3e0|tisch hocker staffelei werkzeugwand regal
    Umkleide|in der Umkleide|kacheln|#c97f86|#f7a7c0|spind bank ranzen spind
    Leseecke|in der Leseecke|teppichboden|#7a62b0|#b7a0f2|kissen teppich regal sessel`) },
  zelt: { n: "Zeltplatz", welt: "zelt", raeume: r(`
    Wald|im Wald|gras|#2f6b52||tanne wegweiser baum stamm stein hochsitz
    See|auf dem See|wasser|#2f6f98||boot schilf reifen steg
    Wiese|auf der Wiese|gras|#4f8c4a||busch decke stein pfuetze
    Lagerplatz|auf dem Lagerplatz|sand|#b98a4a||feuer stamm kuehlbox klappstuhl laterne
    Gelbes Zelt|im gelben Zelt|zelt|#d08a3a|#f2872f|schlafsack laterne kissen ranzen
    Blaues Zelt|im blauen Zelt|zelt2|#4468a8|#5b8def|schlafsack laterne ranzen matratze
    Ufer|am Ufer|sand|#c79a4a||schilf stein klappstuhl kiste bank
    Spielplatz|auf dem Spielplatz|sand|#c98a4e||schaukel rutsche bank sandkasten baum`) },
  museum: { n: "Museum", welt: "museum", raeume: r(`
    Dinosaal|im Dinosaal|hof|#4b7f86|#5fa8a0|gerippe dinonest ausgrabung bank mammut absperrung
    Ritterkammer|in der Ritterkammer|dielen|#8c3f45|#b8434e|ruestung vitrine hocker ruestung
    Eingangshalle|in der Eingangshalle|flur|#c99a5c|#e8b64c|museumskasse garderobe bank pflanze podest
    Werkstatt|in der Werkstatt|holz|#6a5a8c|#8f7bb8|tisch kiste hocker lupenlampe restauriertisch
    Café|im Café|kacheln|#c97f86|#f7a7c0|tisch stuhl stuhl spuele
    Schatzkammer|in der Schatzkammer|teppichboden|#7a62b0|#b7a0f2|vitrine amphore podest teppich
    Skulpturengarten|im Skulpturengarten|gras|#3f7a4a||busch bank podest baum
    Archiv|im Archiv|holz|#7d5a3c|#c98a4e|regal regal schreibtisch stuhl`) },
  zirkus: { n: "Zirkus", welt: "zirkus", raeume: r(`
    Manege|in der Manege|sand|#c79a4a||podest trapez keulenkorb einrad trommel strohballen
    Zuschauerreihen|in den Zuschauerreihen|dielen|#a8434e|#d9606a|bank bank stuhl
    Wohnwagen|im Wohnwagen|teppichboden|#6f5a9c|#b7a0f2|bett kommode teppich
    Stallzelt|im Stallzelt|zelt|#d08a3a|#f2872f|strohballen fass kaefig
    Popcornbude|in der Popcornbude|kacheln|#e8a24e|#ffb59e|popcorn hocker kiste
    Kostümzelt|im Kostümzelt|zelt2|#4468a8|#5b8def|garderobe zauberkiste kostuempuppe hocker
    Festwiese|auf der Festwiese|gras|#4f8c4a||busch bank pfuetze ballonstand`) },
  bad: { n: "Schwimmbad", welt: "bad", raeume: r(`
    Becken|im Becken|wasser|#2f86b0||reifen luftmatratze startblock rettungsring
    Liegewiese|auf der Liegewiese|gras|#4f8c4a||liege schirm decke baum
    Umkleide|in der Umkleide|kacheln|#e8a24e|#ffb59e|spind bank spind
    Dusche|in der Dusche|bad|#4f9fb3|#8fd6e6|pfuetze waschbecken hocker
    Kiosk|am Kiosk|dielen|#c96f3c|#ffd98a|tisch stuhl eistruhe
    Strand|am Strand|sand|#c79a4a||liege schirm sandkasten
    Sprungturm|am Sprungturm|hof|#7f8a78||sprungbrett wasserrutsche bank rettungsring`) },
  schiff: { n: "Schiff", welt: "schiff", raeume: r(`
    Deck|auf dem Deck|dielen|#b5652f||mast fass kanone steuerrad fischernetz moewe
    Ausguck|im Ausguck|dielen|#c98a3c||turmfernrohr fass moewe
    Kombüse|in der Kombüse|kacheln|#e8a24e|#ffb59e|herd tisch stuhl fass
    Kajüte|in der Kajüte|teppichboden|#6f5a9c|#b7a0f2|haengematte bett schrank teppich
    Laderaum|im Laderaum|holz|#7d5a3c|#c98a4e|kiste fass haengematte
    Schatzkammer|in der Schatzkammer|teppichboden|#7a62b0|#b7a0f2|kiste amphore teppich
    Hafen|im Hafen|hof|#7f8a78||fass bank fischernetz moewe`) },
  hof: { n: "Bauernhof", welt: "baumhaus", raeume: r(`
    Stall|im Stall|dielen|#b5652f|#d9a878|strohballen melkschemel milchkanne schaf
    Scheune|in der Scheune|holz|#8c3f45|#d9606a|strohballen traktor kiste schubkarre
    Hof|auf dem Hof|hof|#7f8a78||pfuetze bank huehnerstall huhn baum
    Bauernküche|in der Bauernküche|kacheln|#e8a24e|#ffb59e|herd tisch stuhl schrank
    Weide|auf der Weide|gras|#4f8c4a||kuh melkschemel baum stein bienenstock
    Gemüsegarten|im Gemüsegarten|gras|#6b7f3a||beet vogelscheuche apfelkorb schubkarre
    Hofladen|im Hofladen|dielen|#c98a3c|#ffd98a|regal apfelkorb tisch hocker milchkanne
    Teich|am Teich|wasser|#2f6f98||schilf boot
    Baumhaus|im Baumhaus|dielen|#7d5a3c|#d9a878|kissen kiste teppich`) },
};
for (const k in Kr.ORTE) ORTE[k] ||= Kr.ORTE[k];   // weitere Orte aus krimi/js/vorrat-*.js
/* Der Ort steht vor der Frage: „In der Schule: Wer hat zu früh geläutet?“ (Wunsch von Moritz). baumhaus und nacht gibt es nur bei den von Hand gebauten Fällen */
const WO = { haus: "Zu Hause", schule: "In der Schule", zelt: "Auf dem Zeltplatz", museum: "Im Museum", zirkus: "Im Zirkus", bad: "Im Schwimmbad", schiff: "Auf dem Schiff", hof: "Auf dem Bauernhof", spielplatz: "Auf dem Spielplatz", familie: "Auf dem Familienhof", antarktis: "In der Antarktis", theater: "Im Theater", rummel: "Auf dem Rummel", burg: "Auf der Burg", zauber: "Im Zauberhaus", kairo: "In Kairo", nairobi: "In Nairobi", paris: "In Paris", stadt: "In der Kleinstadt", praxis: "In der Tierpraxis", tokio: "In Tokio", weltraum: "In der Raumstation", unterwasser: "In der Unterwasserwelt", winter: "Im Winterdorf", bahn: "Am Bahnhof", zoo: "Im Zoo", dschungel: "Im Dschungel", baumhaus: "Im Garten", nacht: "In der Schule" };
const mitOrt = (ort, titel) => Object.prototype.hasOwnProperty.call(WO, ort || "") ? `${WO[ort]}: ${titel}` : titel;
const ohneOrt = titel => { const w = Object.values(WO).find(q => titel.startsWith(q + ": ")); return w ? titel.slice(w.length + 2) : titel; };
const RAUM = {}; for (const o of Object.values(ORTE)) for (const q of o.raeume) RAUM[q.name.toLowerCase()] ||= q;
const TOENE = ["#e8a24e", "#b5652f", "#7a62b0", "#4f9fb3", "#a86f7c", "#4f8c4a", "#4468a8", "#c97f86", "#8c3f45", "#7f8a78", "#c79a4a", "#2f6f98"], TAPETEN = ["#ffb59e", "#ffd98a", "#b7a0f2", "#8fd6e6", "#f7a7c0", "#a9d6a0", "#8fb0ef", "#d9a878"];
const BODEN = { holz: "Parkett", dielen: "Dielen", kacheln: "Kacheln", bad: "Kleine Fliesen", teppichboden: "Teppichboden", flur: "Rauten", halle: "Hallenboden", zelt: "Zeltstoff", hof: "Pflaster", gras: "Gras", sand: "Sand", wasser: "Wasser" };
/* „im Baumhaus“, „auf der Wiese“ … aus dem Namen raten; der Wortlaut lässt sich ändern */
function wortlaut(name) {
  const n = String(name).trim(), l = n.toLowerCase(); if (RAUM[l]) return RAUM[l].in; if (!n) return "";
  const w = [[/(wiese|weide|terrasse|bühne|straße|insel|treppe|tribüne|burg|baustelle)$/, "auf der"], [/(platz|hof|dach|deck|balkon|berg|markt|turm|boden|steg)$/, "auf dem"], [/(ufer|strand|kiosk|teich|fluss|brunnen|bach|tor)$/, "am"], [/(reihen|toiletten|duschen)$/, "in den"],
    [/(küche|halle|kammer|bude|ecke|stube|hütte|scheune|garage|werkstatt|höhle|kabine|umkleide|dusche|schule|kirche|bibliothek|bücherei|bäckerei|gärtnerei|mensa|aula|sauna|kajüte|zelle|küste|diele|laube|villa|manege)$/, "in der"]].find(([re]) => re.test(l));
  const m = /^(\p{L}+?)e[srn]? (.+)$/u.exec(n); if (m && /^\p{Lu}/u.test(m[2]) && /^(Rote|Blaue|Gelbe|Grüne|Große|Kleine|Alte|Neue|Erste|Zweite|Dunkle|Geheime)/.test(m[1] + "e")) return `${w ? w[1] : "im"} ${m[1].toLowerCase()}en ${m[2]}`;
  return `${w ? w[1] : "im"} ${n}`;
}

/* ---------- Gegenstände in Gruppen ---------- */
const DINGE = [
  ["Zum Sitzen und Liegen", "stuhl hocker sessel sofa bank1 bank bett liege matratze schlafsack kissen teppich matte decke"], ["Möbel", "tisch schreibtisch regal schrank kommode fernseher klavier stehlampe pflanze garderobe spielkiste kiste"],
  ["Küche und Bad", "herd spuele kuehlschrank waschbecken klo wanne"], ["Schule", "tafel schultisch globus ranzen spind kletterwand skelett"], ["Draußen", "baum tanne busch beet stein stamm feuer pfuetze schilf boot reifen schirm"],
  ["Museum", "gerippe dino mammut dinonest ausgrabung museumskasse ruestung vitrine amphore absperrung"], ["Zirkus", "podest trapez einrad keulenkorb trommel zauberkiste popcorn kaefig strohballen"], ["Schiff", "mast kanone fass fischernetz moewe"], ["Schwimmbad", "sprungbrett wasserrutsche startblock rettungsring eistruhe"], ["Zeltplatz", "klappstuhl kuehlbox laterne steg wegweiser"], ["Bauernhof", "melkschemel milchkanne apfelkorb bienenstock"],
].map(([n, l]) => [n, l.split(" ").filter(k => M[k])]).concat(Object.values(Kr.ORTE).map(o => [o.n, o.dinge]));
const DEHNBAR = new Set(["teppich", "matte", "decke"]);   // Größe frei wählbar
const TEPPICH = [["#e0574f", "#fff2d8", "#f2c14e"], ["#5b8def", "#ffffff", "#a9c8ff"], ["#3aa6a0", "#fff2d8", "#bfe6dc"], ["#8f6fae", "#fff2d8", "#d9c3ee"], ["#6d9a4c", "#fff8e0", "#cfe3a8"], ["#d9772f", "#fff2d8", "#ffd23f"]];

/* ---------- Das Gesuchte: Zeichnungen in krimi/js/zeichnen.js und den vorrat-Dateien ---------- */
/* [Bild, Name, Der, dem, Titel, Geschichte, „Wer allein mit … war, …“, Ausrede am Ende] */
const OPFER = [
  ["kuchen", "Kuchen", "Der Kuchen", "dem Kuchen", "Wer hat vom Kuchen genascht?", "Auf dem Teller fehlt ein Stück. Und dann noch eins.", "hat genascht", "Ich musste doch prüfen, ob er schmeckt."],
  ["pizza", "Pizza", "Die Pizza", "der Pizza", "Wer hat die Pizza angebissen?", "Die Pizza ist gerade erst fertig, und schon fehlt eine Ecke.", "hat abgebissen", "Ich dachte, die Ecke wäre übrig."],
  ["eis", "Eis", "Das Eis", "dem Eis", "Wer hat das letzte Eis gegessen?", "In der Kühltruhe liegt nur noch eine leere Packung.", "hat das Eis gegessen", "Es wäre sowieso geschmolzen."],
  ["limo", "Limo", "Die Limo", "der Limo", "Wer hat die Limo ausgetrunken?", "Auf dem Tisch steht nur noch ein leeres Glas.", "hat sie ausgetrunken", "Sie wäre sonst warm geworden."],
  ["stockbrot", "Stockbrot", "Das Stockbrot", "dem Stockbrot", "Wer hat das Stockbrot verbrannt?", "Es riecht nach Feuer, und zwar nach zu viel Feuer.", "hat nicht aufgepasst", "Außen knusprig, innen auch."],
  ["teddy", "Teddy", "Der Teddy", "dem Teddy", "Wer hat den Teddy mitgenommen?", "Das Kissen ist leer. Der Teddy ist weg.", "hat ihn mitgenommen", "Ohne ihn kann ich nicht einschlafen."],
  ["hausschuh", "Hausschuh", "Der Hausschuh", "dem Hausschuh", "Wer hat den Hausschuh stibitzt?", "Ein Hausschuh ist noch da. Der andere fehlt.", "hat ihn stibitzt", "Er sah so gemütlich aus."],
  ["badehose", "Badehose", "Die Badehose", "der Badehose", "Wer hat die Glücksbadehose?", "Ohne die Glücksbadehose springt heute niemand vom Dreier.", "hat sie", "Sie bringt wirklich Glück. Jedenfalls bis eben."],
  ["brille", "Brille", "Die Brille", "der Brille", "Wer hat die Brille verlegt?", "Ohne Brille sieht der Fall ganz verschwommen aus.", "hat sie verlegt", "Ich wollte sie nur kurz aufsetzen."],
  ["schluessel", "Schlüssel", "Der Schlüssel", "dem Schlüssel", "Wer hat den Schlüssel eingesteckt?", "Die Tür ist zu, und der Schlüssel hängt nicht am Haken.", "hat ihn eingesteckt", "Er war die ganze Zeit in meiner Tasche."],
  ["buch", "Buch", "Das Buch", "dem Buch", "Wer hat das Buch versteckt?", "Das spannendste Buch fehlt, und zwar mitten im letzten Kapitel.", "hat es versteckt", "Ich wollte zuerst wissen, wie es ausgeht."],
  ["ball", "Ball", "Der Ball", "dem Ball", "Wer hat den Ball geholt?", "Gleich ist Anpfiff. Nur der Ball fehlt.", "hat ihn geholt", "Ich wollte noch schnell einen Elfmeter üben."],
  ["pokal", "Pokal", "Der Pokal", "dem Pokal", "Wer hat den Pokal versteckt?", "Gleich ist Siegerehrung, und der Pokal ist weg.", "hat ihn versteckt", "Ich wollte ihn nur noch schnell polieren."],
  ["glocke", "Glocke", "Die Glocke", "der Glocke", "Wer hat zu früh geläutet?", "Große Pause um halb neun. Da stimmt etwas nicht.", "hat geläutet", "Mein Magen hat gesagt, es ist Pause."],
  ["geschenk", "Geschenk", "Das Geschenk", "dem Geschenk", "Wer hat das Geschenk ausgepackt?", "Die Schleife ist ab, dabei ist der Geburtstag erst morgen.", "hat es ausgepackt", "Ich wollte nur die Schleife glatt ziehen."],
  ["krone", "Krone", "Die Krone", "der Krone", "Wer hat die Krone genommen?", "Das Samtkissen ist leer. Die Krone ist fort.", "hat sie genommen", "Sie steht mir einfach besser."],
  ["schatz", "Schatztruhe", "Die Schatztruhe", "der Schatztruhe", "Wer hat die Schatztruhe geöffnet?", "Das Schloss ist auf, und auf dem Boden liegt eine Goldmünze.", "hat sie geöffnet", "Sie war nur angelehnt. Ein bisschen."],
  ["knochen", "Knochen", "Der Knochen", "dem Knochen", "Wer hat den Dinoknochen?", "Gestern hatte der Dinosaurier noch alle Knochen.", "hat ihn", "Er war locker. Ich klebe ihn gleich wieder an."],
  ["papagei", "Käfig", "Der Käfig", "dem Käfig", "Wer hat den Papagei freigelassen?", "Der Käfig ist leer, und irgendwo ruft jemand „Schiffszwieback!“.", "hat die Tür aufgemacht", "Er hat ‚bitte‘ gesagt."],
  ["kaninchen", "Kaninchen", "Das Kaninchen", "dem Kaninchen", "Wer hat die Zylinder vertauscht?", "Aus dem Zylinder kommt ein Blumenstrauß. Geplant war etwas mit Ohren.", "hat die Zylinder vertauscht", "Im anderen Zylinder war es gemütlicher."],
].map(([ding, n, der, dem, titel, ein, tat, spruch]) => ({ ding, n, der, dem, titel, ein, tat, spruch })).concat(Kr.OPFER);

/* Was passt an welchen Ort? Was hier nicht steht (Kuchen, Limo, Ball …), kann überall verschwinden */
const NUR_IN = { stockbrot: "zelt", badehose: "bad", knochen: "museum", papagei: "schiff zoo dschungel", kaninchen: "zirkus zauber", glocke: "schule hof schiff", geschenk: "haus familie", hausschuh: "haus schule zelt schiff familie tokio", krone: "museum zirkus burg theater", schatz: "schiff museum burg zelt unterwasser", pokal: "schule spielplatz bad hof tokio museum" };
const sachenFuer = ort => { const hier = OPFER.filter(q => q.ort === ort || NUR_IN[q.ding]?.split(" ").includes(ort)); return { hier, sonst: OPFER.filter(q => !q.ort && !NUR_IN[q.ding]) }; };

/* ---------- Muster hinter den Figuren: Grundfarbe, zwei Kacheltöne, Muster ---------- */
const WELT = {
  kuchen: ["Apricot", "#f3d3bf", "#e9bda6", "karo"], zirkus: ["Zirkus", "#f3d0c6", "#e6b0a4", "streifen"], fest: ["Konfetti", "#f0d3dd", "#e2b9c8", "punkte"], nacht: ["Nacht", "#cdd1e8", "#b2b8d9", "stern"], schiff: ["Wellen", "#c9dce6", "#a7c5d5", "welle"], bad: ["Wasser", "#c8e3ea", "#a3d0dc", "welle"],
  museum: ["Rauten", "#cfe0d8", "#b5cfc6", "raute"], zelt: ["Blätter", "#cfdfc8", "#b1cba9", "blatt"], baumhaus: ["Wiese", "#dfe8c4", "#c6d5a0", "blatt"], schule: ["Linien", "#f3e2b4", "#e6cd8c", "linien"], hausschuh: ["Sand", "#e8d8c2", "#d6c0a2", "linien"],
};
for (const k in Kr.WELTEN) { const [n, , ...q] = Kr.WELTEN[k]; WELT[k] ||= [n, ...q]; }

/* ---------- Aussehen der Figuren ---------- */
const HAUT = ["#f6cfae", "#e5ad82", "#bd7f55", "#855339"], HAARE = ["#2b2030", "#4a2c26", "#7a4a2c", "#b5602f", "#ddb04f", "#cfc7cf"], KLEIDUNG = ["#c9474f", "#d9772f", "#dfa63c", "#6d9a4c", "#3e8e88", "#4d79b8", "#6f58a8", "#d98292", "#4a5578", "#f4f2ee"];
const FRISUR = { kurz: "Kurz", tolle: "Tolle", strubbel: "Strubbelig", scheitel: "Scheitel", locken: "Locken", afro: "Afro", bob: "Bob", lang: "Lang", zopf: "Zopf", zoepfe: "Zwei Zöpfe", dutt: "Dutt", hoch: "Hochgesteckt", tuch: "Kopftuch", glatze: "Glatze", hut: "Hut", post: "Postmütze", koch: "Kochmütze", zylinder: "Zylinder", welle: "Welle", kappe: "Kappe", muetze: "Bommelmütze", kranz: "Blumenkranz", perlen: "Zöpfe mit Perlen", stroh: "Strohhut", radhelm: "Fahrradhelm", taucher: "Taucherbrille", helm: "Bauhelm", feuer: "Feuerwehrhelm", kapitaen: "Kapitänsmütze", schiffchen: "Schiffchen", pirat: "Piratenhut", krone: "Krone", ritter: "Ritterhelm", hexe: "Hexenhut", astro: "Raumhelm", lockenlang: "Lange Locken", wuschel: "Wuschelkopf", schwanz: "Pferdeschwanz", dreads: "Dreadlocks", seite: "Seitenscheitel", flaum: "Babyflaum", busch: "Hut mit Krempe", dienst: "Dienstmütze", baske: "Baskenmütze", flieger: "Fliegermütze", narr: "Narrenkappe", clown: "Clownshaar", baecker: "Bäckermütze", bandana: "Kopftuch, hinten gebunden", matrose: "Matrosenmütze", badekappe: "Badekappe", hoererhaar: "Kopfhörer", waermer: "Ohrenwärmer", diadem: "Diadem", spitz: "Zauberhut", wache: "Helm der Burgwache", kapuze: "Pelzkapuze", labor: "Schutzbrille" };
const OBERTEIL = { shirt: "T-Shirt", kragen: "Hemd", hoodie: "Kapuzenpulli", rolli: "Rollkragen", latz: "Latzhose", trikot: "Trikot", jacke: "Strickjacke", umhang: "Umhang", fliege: "Fliege", arzt: "Kittel", post: "Uniform", koch: "Kochjacke", rolli2: "Rollkragen und Rollstuhl", ringel: "Ringelshirt", karo: "Karohemd", kleid: "Kleid mit Punkten", schal: "Schal", regen: "Regenjacke", schuerze: "Schürze", warn: "Warnweste", feuer: "Feuerwehrjacke", kapitaen: "Kapitänsjacke", pirat: "Piratenweste", koenig: "Königsmantel", ritter: "Kettenhemd", stern: "Sternenumhang", astro: "Raumanzug", forscher: "Forscherweste", kamera: "Weste mit Kamera", schwimm: "Schwimmweste", parka: "Parka", frack: "Frack", uniform: "Dienstjacke", ranger: "Hemd mit Abzeichen", schurz: "Hemd mit Schürze", clown: "Clownskostüm", narr: "Narrenkostüm", glitzer: "Glitzertrikot", massband: "Kleid mit Maßband", halstuch: "Hemd mit Halstuch", trainer: "Trainingsjacke", bad: "Badeanzug", muster: "Gemusterter Pulli", kittel: "Laborkittel", koller: "Festliche Jacke", spucktuch: "Lätzchen", ballkleid: "Ballkleid", schiene: "Weste der Bahn" };
const BART = { "": "Kein Bart", voll: "Vollbart", schnauz: "Schnauzbart", zwirbel: "Zwirbelbart" };
const LOOK = ["k", "h", "s", "o", "haar", "kl", "brille", "bart", "kette", "spross", "hoer", "klappe", "tier"];
const aussehen = w => w?.wie || Le.L[w?.b] || Le.L.ada;
function kopf(w, miene) { if (!w.wie) return Le.kopf(Le.L[w.b] ? w.b : "ada", miene); Le.L._eigen = { n: "", ...w.wie }; try { return Le.kopf("_eigen", miene); } finally { delete Le.L._eigen; } }
const BESETZUNG = Object.keys(Le.L), alleMit = b => BESETZUNG.filter(id => Le.L[id].n[0] === b);
/* Wer passt an welchen Ort? Die Listen stehen in krimi/js/leute-orte.js. Mit Ort kommen dessen Figuren zuerst */
const passend = ort => Object.prototype.hasOwnProperty.call(Le.ORT, ort || "") ? Le.ORT[ort] : [], nachBuchstabe = (b, ort) => { const l = passend(ort).filter(id => Le.L[id].n[0] === b); return [...l, ...alleMit(b).filter(id => !l.includes(id))]; };
const figur = b => ({ n: Le.L[b].n, r: Le.L[b].r, b, ...(Le.L[b].k ? { k: 1 } : {}) });
/* Namen zum Umbenennen, falls jemand eine freie Figur einem Buchstaben zuordnet */
const NAMEN = { A: "Arne", B: "Ben", C: "Clara", D: "Dana", E: "Erik", F: "Florian", G: "Gesa", H: "Hilde" };
const BUCHSTABEN = "ABCDEFGH";

/* ---------- Eingangsprüfung: macht aus beliebigen Daten einen Fall, der sich zeichnen und rechnen lässt ---------- */
const farbe = (v, sonst) => /^#[0-9a-f]{6}$/i.test(v) ? v : sonst, wort = (v, max, sonst = "") => typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").slice(0, max) : sonst, zahl = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, eigen = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
/* Eigene Wörter für die Hinweise, siehe WOERTER in krimi/js/kern.js. null: alles wie immer */
function woerterSauber(w) {
  if (!w || typeof w !== "object") return null; const an = Array.isArray(w.an) ? Ke.WOERTER.map(q => q.k).filter(k => w.an.includes(k)) : [...Ke.NORMAL], text = {};
  for (const q of Ke.WOERTER) if (q.t && w.text && eigen(w.text, q.k)) { const t = wort(w.text[q.k], 24).replace(/\s+/g, " ").trim(); if (t && t !== q.t[0]) text[q.k] = t; }
  const normal = w.neben !== "seite" && !Object.keys(text).length && an.join() === Ke.NORMAL.join(); return normal ? null : { ...(w.neben === "seite" ? { neben: "seite" } : {}), an, ...(Object.keys(text).length ? { text } : {}) };
}
function sauber(f) {
  if (!f || typeof f !== "object") f = {}; const karte = Array.isArray(f.karte) && zahl(f.karte.length, 4, 9) && f.karte.every(z => typeof z === "string" && z.length === f.karte.length && /^[A-Z.]+$/.test(z)) ? [...f.karte] : ["AABB", "AABB", "AABB", "AABB"], n = karte.length, R = {};
  for (const k of new Set(karte.join("").replace(/\./g, ""))) { const q = f.raeume?.[k] || {}, i = k.charCodeAt(0) - 65, name = wort(q.name, 24, "Raum " + k); R[k] = { name, in: wort(q.in, 40) || wortlaut(name), boden: eigen(Kr.BODEN, q.boden) ? q.boden : "holz", ton: farbe(q.ton, TOENE[i % 12]), ...(q.aussen ? { aussen: 1 } : { tapete: farbe(q.tapete, TAPETEN[i % 8]) }) }; if (Array.isArray(q.tafel) && q.tafel.every(v => typeof v === "number" && v >= -1 && v <= 10)) R[k].tafel = q.tafel.slice(0, 2); }
  const im = (x, y) => zahl(x, 0, n - 1) && zahl(y, 0, n - 1) ? karte[y][x] : ".", arr = v => Array.isArray(v) ? v : [];
  const tueren = arr(f.tueren).filter(t => Array.isArray(t) && (t[2] === "u" || t[2] === "r") && zahl(t[0], 0, n - 1) && zahl(t[1], 0, n - 1)).map(t => t.slice(0, 3)).filter(([x, y, a], i, l) => { const p = im(x, y), q = a === "u" ? im(x, y + 1) : im(x + 1, y); return p !== q && l.findIndex(t => t[0] === x && t[1] === y && t[2] === a) === i; });
  const fenster = arr(f.fenster).filter(t => Array.isArray(t) && im(t[0], t[1]) !== "." && im(t[0], t[1] - 1) !== im(t[0], t[1]) && !R[im(t[0], t[1])].aussen).map(t => [t[0], t[1]]);
  const dinge = arr(f.dinge).filter(d => Array.isArray(d) && eigen(M, d[0]) && zahl(d[1], 0, n - 1) && zahl(d[2], 0, n - 1)).slice(0, 81).map(([k, x, y, q]) => { const o = {}; if (q && typeof q === "object") { if (DEHNBAR.has(k)) { if (zahl(q.w, 1, 4)) o.w = q.w; if (zahl(q.h, 1, 4)) o.h = q.h; } if (Array.isArray(q.c) && q.c.length === 3 && q.c.every(c => farbe(c))) o.c = q.c.slice(); if (q.spiegel) o.spiegel = 1; } return Object.keys(o).length ? [k, x, y, o] : [k, x, y]; });
  const wer = {}, personen = []; for (const id of arr(f.personen)) { if (typeof id !== "string" || !/^[a-z]\w{0,15}$/.test(id) || wer[id] || personen.length > 9) continue; const w = f.wer?.[id] || {}, b = eigen(Le.L, w.b) ? w.b : eigen(Le.L, id) ? id : "ada", o = { n: wort(w.n, 16, Le.L[b].n), r: wort(w.r, 24, Le.L[b].r), b }; if (w.k ?? (w.n == null && Le.L[b].k)) o.k = 1;
    if (w.wie && typeof w.wie === "object") { const q = w.wie; o.wie = eigen(Le.TIER, q.tier) ? { tier: q.tier } : { h: farbe(q.h, HAUT[0]), s: farbe(q.s, HAARE[0]), o: farbe(q.o, KLEIDUNG[0]), haar: eigen(FRISUR, q.haar) ? q.haar : "kurz", kl: eigen(OBERTEIL, q.kl) ? q.kl : "shirt", ...(q.k ? { k: 1 } : {}), ...(farbe(q.brille) ? { brille: q.brille } : {}), ...(q.bart && eigen(BART, q.bart) ? { bart: q.bart } : {}), ...(q.kette ? { kette: 1 } : {}), ...(q.spross ? { spross: 1 } : {}), ...(q.hoer ? { hoer: 1 } : {}), ...(q.klappe ? { klappe: 1 } : {}) }; }
    wer[id] = o; personen.push(id); }
  const loesung = {}; for (const id of [...personen, "?"]) { const p = f.loesung?.[id]; if (Array.isArray(p) && zahl(p[0], 0, n - 1) && zahl(p[1], 0, n - 1)) loesung[id] = [p[0], p[1]]; }
  const hin = l => arr(l).filter(e => e && typeof e === "object").slice(0, 8).map(e => { const h = Array.isArray(e.h) && e.h.length < 5 && e.h.every(v => typeof v === "string" || Number.isInteger(v)) && (eigen(P.GRUPPE, e.h[0]) || e.h[0] === "zahl" || e.h[0] === "kinder") ? e.h.slice() : null, t = wort(e.t, 200); return { h, ...(t ? { t } : {}), ...(e.nur ? { nur: true } : {}) }; }).filter(e => e.h || e.t);
  const o = OPFER.find(q => q.ding === f.ding) || OPFER[0], woerter = woerterSauber(f.woerter);
  return { titel: wort(f.titel, 90, o.titel), ein: wort(f.ein, 240, o.ein), welt: eigen(WELT, f.welt) ? f.welt : "kuchen", ding: eigen(Kr.SACHE, f.ding) ? f.ding : "kuchen", der: wort(f.der, 40, o.der), dem: wort(f.dem, 40, o.dem), tat: wort(f.tat, 60, o.tat), spruch: wort(f.spruch, 120, o.spruch),
    karte, raeume: R, tueren, fenster, dinge, personen, wer, loesung, hinweise: Object.fromEntries(personen.map(id => [id, hin(f.hinweise?.[id])])), spuren: hin(f.spuren), schilder: !!f.schilder, ...(woerter ? { woerter } : {}) };
}

/* ---------- Fertige Fälle als Vorlage (ohne die Flunker-Regel, die der Baustein nicht kennt) ---------- */
const fertige = () => FERTIG().filter(f => !f.luege);
function ausFertig(f) {
  const q = JSON.parse(JSON.stringify(f)), h = {}; for (const id of q.personen) h[id] = q.hinweise[id].map(x => ({ h: x })); const spuren = [];
  for (const s of q.spuren || []) if (s[0] === "zahl" || s[0] === "kinder") spuren.push({ h: s }); else h[s[s.length - 1]].push({ h: s.slice(0, -1) });
  return sauber({ ...q, wer: Object.fromEntries(q.personen.map(id => [id, { ...figur(id), ...(q.rollen?.[id] ? { r: q.rollen[id] } : {}) }])), hinweise: h, spuren, schilder: !!q.schilder });
}
/* Der Flunkerfall der Seite krimi/ lässt sich hier nicht bauen, nur drucken. Erkannt wird er am unveränderten Inhalt, nie an einer Angabe im Blatt */
let flunker = null; const KENN = ["karte", "dinge", "personen", "loesung", "hinweise", "der", "tat"], gleich = (a, b) => KENN.every(k => JSON.stringify(a[k]) === JSON.stringify(b[k]));
const geflunkert = f => (flunker ||= FERTIG().filter(q => q.luege).map(ausFertig)).some(q => gleich(q, f));
const leute = (n, ort, zufall = Math.random) => { const p = [], wer = {}; for (const b of BUCHSTABEN.slice(0, n)) { const hier = passend(ort).filter(q => Le.L[q].n[0] === b), dort = hier.filter(q => !Le.REISENDE.includes(q)), l = ORTE[ort]?.reise && dort.length && zufall() < .6 ? dort : hier.length ? hier : alleMit(b), id = l[Math.floor(zufall() * l.length)]; p.push(id); wer[id] = figur(id); } return { personen: p, wer }; };
function leer(n = 6) { const h = Math.ceil(n / 2), q = ORTE.haus.raeume; return sauber({ karte: Array.from({ length: n }, () => "A".repeat(h) + "B".repeat(n - h)), raeume: { A: q[0], B: q[1] }, tueren: [[h - 1, Math.floor(n / 2), "r"]], ...leute(n - 1, "haus"), ...OPFER[0], titel: mitOrt("haus", OPFER[0].titel), welt: "kuchen" }); }

/* ---------- Ort würfeln: zusammenhängende Räume mit passenden Gegenständen ---------- */
function wuerfeln(ort, n) {
  const O = ORTE[ort] || ORTE.haus, z = m => Math.floor(Math.random() * m), misch = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = z(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const anz = Math.min(O.raeume.length, { 4: 3, 5: 4, 6: 4 + z(2), 7: 5 + z(2), 8: 6, 9: 6 + z(2) }[n] || 4);
  for (let versuch = 0; ; versuch++) {
    /* Rechtecke teilen, bis genug Räume da sind; danach einzelne Randstücke verschieben, damit nicht alles rechteckig ist */
    let l = [[0, 0, n, n]]; while (l.length < anz) { l.sort((a, b) => b[2] * b[3] - a[2] * a[3]); const [x, y, w, h] = l.shift(), quer = w === h ? z(2) : w > h; const m = quer ? w : h; if (m < 2) break; const t = Math.max(1, Math.min(m - 1, Math.round(m * (.35 + Math.random() * .3)))); quer ? l.push([x, y, t, h], [x + t, y, w - t, h]) : l.push([x, y, w, t], [x, y + t, w, h - t]); }
    const g = Array.from({ length: n }, () => Array(n).fill(0)); l.forEach(([x, y, w, h], i) => { for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) g[b][a] = i; });
    for (let i = 0; i < n; i++) { const x = z(n), y = z(n), [a, b] = [[1, 0], [-1, 0], [0, 1], [0, -1]][z(4)], v = g[y + b]?.[x + a], alt = g[y][x]; if (v === undefined || v === alt) continue; g[y][x] = v; const k = g.map(q => q.map(c => String.fromCharCode(65 + c)).join("")), zahl = c => k.join("").split(c).length - 1, A = String.fromCharCode(65 + alt), V = String.fromCharCode(65 + v); if (zahl(A) < 3 || teile(k, A) > 1 || teile(k, V) > 1) g[y][x] = alt; }
    const karte = g.map(q => q.map(c => String.fromCharCode(65 + c)).join("")), ks = [...new Set(karte.join(""))], wahl = misch(O.raeume).slice(0, ks.length).sort((a, b) => b.dinge.length - a.dinge.length), gr = ks.sort((a, b) => karte.join("").split(b).length - karte.join("").split(a).length), raeume = {}; gr.forEach((k, i) => { raeume[k] = wahl[i]; });
    const at = (x, y) => karte[y]?.[x], dinge = [], voll = {}, feld = k => { const q = []; karte.forEach((zl, y) => [...zl].forEach((c, x) => c === k && q.push([x, y]))); return q; };
    if (versuch < 60 && (gr.some(k => karte.join("").split(k).length - 1 < (n < 6 ? 3 : 4)) || !schilderPassen(karte, raeume))) continue;
    /* Einrichten: Hohes steht an der oberen Wand, Stühle am Tisch, Teppiche liegen frei. Jeder Raum bekommt etwas, worauf jemand sein kann, und nichts öfter als zweimal */
    const wo = {}, imPlan = {}, einmal = d => !/eine[mr]$/.test(Ke.DING[d]?.[3] || "einem");   // „neben dem Herd“ geht nur, wenn es einen einzigen gibt
    for (const k of gr) { const f = feld(k), soll = Math.max(2, Math.round(f.length * .45)), hat = {}, flach = d => !!M[d].flach; let zu = 0, i = 0;
      const vorrat = misch([...new Set(raeume[k].dinge)]).sort((a, b) => !M[a].s - !M[b].s), reihe = []; for (const d of vorrat) if (!M[d].s) reihe.push(d); vorrat.filter(d => M[d].s).forEach((d, j) => reihe.splice(j * 2, 0, d)); reihe.push(...misch(raeume[k].dinge));
      for (const d of reihe) { if (i >= soll) break; if ((imPlan[d] || 0) >= (einmal(d) ? 1 : 3)) continue; const w = M[d].w || 1, h = M[d].h || 1, frei = !!M[d].s; if (!frei && (zu + w * h) / f.length > .34) continue; if (w * h * 2 > f.length || (hat[d] || 0) > 1 || hat[d] && i < 3 && reihe.some(q => !hat[q])) continue;
        let top = null; for (const [x, y] of f) { let gut = Math.random() * 1.6, passt = true; for (let b = 0; b < h && passt; b++) for (let a = 0; a < w; a++) if (at(x + a, y + b) !== k || voll[(x + a) + "," + (y + b)]) { passt = false; break; } if (!passt) continue;
          const oben = at(x, y - 1) !== k, seite = at(x - 1, y) !== k || at(x + w, y) !== k, um = [[x - 1, y], [x + w, y], [x, y - 1], [x, y + h]].map(q => wo[q + ""]).filter(Boolean);
          if (raeume[k].aussen) gut += (seite || oben ? .6 : 0); else if (flach(d)) gut += (oben ? 0 : .7) + (seite ? 0 : .8); else if (/^(stuhl|hocker)$/.test(d)) gut += um.some(q => /tisch|klavier/.test(q)) ? 3 : 0; else if (/^tisch$/.test(d)) gut += (oben ? 0 : .8) + (um.some(q => /stuhl|hocker/.test(q)) ? 3 : 0); else gut += (oben ? 2.2 : 0) + (seite ? .8 : 0);
          if (um.includes(d)) gut -= 1.2; if (!top || gut > top.gut) top = { gut, x, y }; }
        if (!top) continue; const o = d === "teppich" ? { c: TEPPICH[z(TEPPICH.length)] } : null, pl = [top.x, top.y]; dinge.push(o ? [d, ...pl, o] : [d, ...pl]); for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) { voll[(pl[0] + a) + "," + (pl[1] + b)] = 1; wo[(pl[0] + a) + "," + (pl[1] + b)] = d; } hat[d] = (hat[d] || 0) + 1; imPlan[d] = (imPlan[d] || 0) + 1; if (!frei) zu += w * h; i++; } }
    const tueren = tuerenSetzen(karte), fenster = []; for (const k of gr) if (!raeume[k].aussen) { const q = misch(feld(k)).find(([x, y]) => y === 0); if (q) fenster.push(q); }
    const { hier, sonst } = sachenFuer(ort);   // was nur an diesen Ort gehört, kommt öfter dran
    const was = misch(hier.length && Math.random() < .7 ? hier : sonst)[0], f = sauber({ karte, raeume, tueren, fenster, dinge, ...leute(n - 1, ort), ...was, titel: mitOrt(ort, was.titel), welt: O.welt }); const l2 = P.aufstellen(f); if (l2 || versuch > 40) { return f; }
  }
}
/* Raumnamen, die sich im Plan nicht überdecken (Maße wie in krimi/js/zeichnen.js) */
function schilderPassen(karte, raeume) {
  const n = karte.length, gr = n > 7 ? 1.36 : n > 5 ? 1.16 : 1, l = []; for (const k in raeume) { let u = 0; karte.forEach((q, y) => q.includes(k) && (u = y)); const xs = [...karte[u]].flatMap((c, x) => c === k ? [x] : []), b = (raeume[k].name.length * 12.6 + 28) * gr, m = (xs[0] + xs[xs.length - 1] + 1) * 50; if (b > n * 100) return false; l.push([Math.max(6 + b / 2, Math.min(n * 100 - 6 - b / 2, m)), u, b]); }
  return l.every(([x, u, b], i) => l.slice(i + 1).every(([x2, u2, b2]) => u !== u2 || Math.abs(x - x2) > (b + b2) / 2 + 2));
}
/* Auf der Weltreise ist die gesuchte Figur immer jemand aus der Reisegruppe, nie jemand, der dort lebt */
function reisende(f, O) {
  if (!O?.reise || O.reise === 5) return; const im = id => f.karte[f.loesung[id][1]][f.loesung[id][0]], alt = f.personen.find(id => im(id) === im("?")); if (!alt || Le.REISENDE.includes(alt)) return;
  const l = Le.REISENDE.filter(id => Le.L[id].n[0] === Le.L[alt].n[0]), neu = l[Math.floor(Math.random() * l.length)]; f.personen[f.personen.indexOf(alt)] = neu; f.loesung[neu] = f.loesung[alt]; f.wer[neu] = figur(neu); f.hinweise[neu] = []; delete f.loesung[alt]; delete f.wer[alt]; delete f.hinweise[alt];
}
/* Ein ganzes Rätsel auf einmal: würfelt Plan, Aufstellung und Hinweise, bis die gewünschte Stufe genau getroffen ist. Findet sich keins, kommt das nächstliegende */
function raetsel(ort, n, stufe = 1, fein = 1, { zeit = 6000, wunsch = null, woerter = null } = {}) {
  const t0 = Date.now(); let ersatz = null;
  do { const f = wuerfeln(ort, n); if (woerter) f.woerter = woerter; const l = P.aufstellen(f); if (!l) continue; f.loesung = l; f.schilder = false; reisende(f, ORTE[ort]); if (wunsch && !wunsch(f)) continue; const e = P.ergaenze(f, stufe, { fein, behalten: false, zeit: stufe < 3 ? 250 : 900 }); if (!e) continue; f.hinweise = e.hinweise; const g = sauber(f); if (e.genau && P.befund(g).fertig) return { fall: g, stufe: e.stufe, fein: e.fein, genau: true }; const fern = Math.abs(e.stufe - stufe) + Math.abs((e.fein || fein) - fein) / 3; if ((!ersatz || fern < ersatz.fern) && P.befund(g).fertig) ersatz = { fall: g, stufe: e.stufe, fein: e.fein, genau: false, fern }; } while (Date.now() - t0 < zeit);
  return ersatz;
}
const teile = (karte, k) => { const n = karte.length, s = new Set(); karte.forEach((z, y) => [...z].forEach((c, x) => c === k && s.add(x + "," + y))); let t = 0; while (s.size) { t++; const st = [[...s][0]]; s.delete(st[0]); while (st.length) { const [x, y] = st.pop().split(",").map(Number); for (const q of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].map(String)) if (s.delete(q)) st.push(q); } } return n && t; };
/* so viele Türen, dass man durch alle Räume gehen kann, jede möglichst in der Mitte einer Wand */
function tuerenSetzen(karte) {
  const n = karte.length, w = {}, grp = {}, find = k => grp[k] === k ? k : find(grp[k]); for (const k of new Set(karte.join("").replace(/\./g, ""))) grp[k] = k;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const [a, b, r] of [[1, 0, "r"], [0, 1, "u"]]) { const p = karte[y][x], q = karte[y + b]?.[x + a]; if (q && p !== "." && q !== "." && p !== q) (w[[p, q].sort().join("")] ||= []).push([x, y, r]); }
  const t = []; for (const [k, l] of Object.entries(w).sort((a, b) => b[1].length - a[1].length)) { const a = find(k[0]), b = find(k[1]); if (a === b) continue; grp[a] = b; t.push(l[Math.floor(l.length / 2)]); } return t;
}
const V = { ORTE, WO, mitOrt, ohneOrt, RAUM, TOENE, TAPETEN, BODEN, wortlaut, DINGE, DEHNBAR, TEPPICH, OPFER, sachenFuer, WELT, HAUT, HAARE, KLEIDUNG, FRISUR, OBERTEIL, BART, aussehen, kopf, BESETZUNG, nachBuchstabe, passend, figur, NAMEN, BUCHSTABEN, sauber, woerterSauber, fertige, ausFertig, geflunkert, leer, leute, wuerfeln, raetsel, teile, tuerenSetzen };
if (typeof window !== "undefined") window.KrimiVorlagen = V; if (typeof module !== "undefined") module.exports = V;
})();

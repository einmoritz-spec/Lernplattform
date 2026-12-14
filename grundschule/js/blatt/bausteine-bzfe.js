/* Arbeitsblatt – Bildersätze aus BZfE-Material (CC BY-NC-SA 4.0): Obst und Gemüse (Zeichnungen aus „Mein Obst- und Gemüsetag“, AB 1 und 2)
   und Getreideprodukte (Fotos aus „Mein Getreidetag“). Die Bausteine selbst liefert „Bild und Wort“ (bausteine-bild.js). */
(() => {
"use strict";
const Z = "bilder/sachunterricht/obst-gemuese/zeichnungen/";
const it = s => s.split(";").map(e => { const [f, w, a] = e.split(","); return { f, w, a }; });
AB.bildsatz("obst-zeichnungen", {
  name: "Obst", ordner: Z, endung: ".webp", quelle: "Zeichnungen: BZfE, Mein Obst- und Gemüsetag, CC BY-NC-SA 4.0",
  items: it("apfel,Apfel,der;banane,Banane,die;kiwi,Kiwi,die;blaubeeren,Blaubeeren,die;grapefruit,Grapefruit,die;mirabelle,Mirabelle,die;wassermelone,Wassermelone,die;apfelsine,Apfelsine,die;traube,Traube,die;johannisbeeren,Johannisbeeren,die;birne,Birne,die;kirschen,Kirschen,die;aprikose,Aprikose,die;pflaume,Pflaume,die;erdbeere,Erdbeere,die;walnuss,Walnuss,die;zitrone,Zitrone,die;haselnuss,Haselnuss,die;himbeere,Himbeere,die;ananas,Ananas,die;mandarine,Mandarine,die;pfirsich,Pfirsich,der;brombeere,Brombeere,die;feige,Feige,die"),
});
AB.bildsatz("gemuese-zeichnungen", {
  name: "Gemüse", ordner: Z, endung: ".webp", quelle: "Zeichnungen: BZfE, Mein Obst- und Gemüsetag, CC BY-NC-SA 4.0",
  items: it("tomate,Tomate,die;paprika,Paprika,der;zwiebel,Zwiebel,die;kuerbis,Kürbis,der;chinakohl,Chinakohl,der;zuckermais,Zuckermais,der;radieschen,Radieschen,das;kohlrabi,Kohlrabi,der;feldsalat,Feldsalat,der;lauch,Lauch,der;zucchini,Zucchini,die;brokkoli,Brokkoli,der;kohl,Kohl,der;fenchel,Fenchel,der;aubergine,Aubergine,die;spinat,Spinat,der;pilz,Pilz,der;blumenkohl,Blumenkohl,der;gurke,Gurke,die;moehre,Möhre,die;salat,Salat,der;erbsen,Erbsen,die;sellerie,Sellerie,der;bohnen,Bohnen,die"),
});
AB.bildsatz("getreideprodukte", {
  name: "Getreideprodukte", ordner: "bilder/sachunterricht/getreide-brot/", endung: ".webp", quelle: "Fotos: BZfE, Mein Getreidetag, CC BY-NC-SA 4.0",
  items: it("baguette,Baguette,das;broetchen,Brötchen,das;croissant,Croissant,das;fladenbrot,Fladenbrot,das;haferflocken,Haferflocken,die;knaeckebrot,Knäckebrot,das;laugengebaeck,Laugengebäck,das;maisflocken,Maisflocken,die;mischbrot,Mischbrot,das;nudeln,Nudeln,die;popcorn,Popcorn,das;reis,Reis,der;semmelknoedel,Semmelknödel,der;toastbrot,Toastbrot,das;vollkornbroetchen,Vollkornbrötchen,das;vollkornbrot-grob,Vollkornbrot,das;vollkornnudeln,Vollkornnudeln,die;vollkornreis,Vollkornreis,der;weissbrot,Weißbrot,das"),
});

/* ---------- Bausteine nach Fach und Thema ---------- */
const BW = [["verbinden", "Bild und Wort verbinden", "M5 4.6a1.4 1.4 0 1 0 .01 0M19 16.6a1.4 1.4 0 1 0 .01 0M7.2 7.1C10.5 8.8 14 14 16.8 16"],
  ["beschriften", "Bilder beschriften", "M3 4h8v8H3zM14 7h7M3 17h18"], ["luecke", "Lückenwörter", "M4 12h3M10 12h4M17 12h3M4 16h16"],
  ["karten", "Memory-Kärtchen", "M3 5h8v10H3zM13 9h8v10h-8z"]];
const ein = satz => BW.map(([modus, name, ic]) => ({ name, typ: "bildwort", ic, d: { satz, modus, n: modus === "karten" ? 6 : 6, ...(modus === "karten" ? { kart: "paare" } : {}) } }));
AB.themenBausteine ||= [];
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "obst-gemuese", themaName: "Obst und Gemüse",
  eintraege: [...ein("obst-zeichnungen").map(e => ({ ...e, name: "Obst: " + e.name })), ...ein("gemuese-zeichnungen").map(e => ({ ...e, name: "Gemüse: " + e.name })),
    { name: "Der Weg der Möhre: Reihenfolge", typ: "ernte", ic: "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10", d: { modus: "reihe", was: "moehre" } },
    { name: "Richtig Hände waschen: Reihenfolge", typ: "ernte", ic: "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10", d: { modus: "reihe", was: "haende" } }] });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "getreide-brot", themaName: "Getreide und Brot",
  eintraege: ein("getreideprodukte") });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "trinken", themaName: "Trinken",
  eintraege: [{ name: "Durstlöscher sortieren", typ: "gruppen", ic: "M3 5h7v7H3zM14 5h7v7h-7zM3 14h7v6H3zM14 14h7v6h-7z", d: { vorlage: "durst", modus: "karten", n: 8 } }] });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "milch", themaName: "Milch",
  eintraege: [{ name: "Aus Milch wird Quark: Reihenfolge", typ: "ernte", ic: "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10", d: { modus: "reihe", was: "quark" } },
    { name: "Kühlschrank oder nicht?", typ: "gruppen", ic: "M3 5h7v7H3zM14 5h7v7h-7zM3 14h7v6H3zM14 14h7v6h-7z", d: { vorlage: "kuehl", modus: "tabelle", n: 8 } }] });
})();

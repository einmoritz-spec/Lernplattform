/* Schwierigkeitsstufen (leicht / mittel / knifflig) für „Fassungen“ – Bausteine aus verschiedenen Dateien, darum hier am Ende geladen.
   Es ändert sich nur, was fachlich die Schwierigkeit ausmacht (Hilfen, Umfang, Regelhaftigkeit); Text und Aufgabenart bleiben.
   Begründung je Baustein: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 5. */
(() => {
const S = (typ, leicht, mittel, knifflig) => { if (AB.B[typ] && !AB.B[typ].stufen) AB.B[typ].stufen = { leicht, mittel, knifflig }; };
/* Deutsch */
S("lueckentext", { speicher: true, extra: false, laenge: "passend" }, { speicher: true, extra: true, laenge: "gleich" }, { speicher: false, laenge: "gleich" });
S("buchstabensalat", { purzel: "silben", anfang: true }, { purzel: "buchstaben", anfang: true }, { purzel: "buchstaben", anfang: false });
S("reime", { modus: "verbinden" }, { modus: "ergaenzen" }, { modus: "finden" });
S("stolper", { liste: "leicht" }, { liste: "mittel" }, { liste: "schwer" });
S("rede", { modus: "zeichen", stellung: "vorne" }, { modus: "zeichen", stellung: "hinten" }, { modus: "zeichen", stellung: "gemischt" });
S("wortfeld", { vorgeben: true, strahlen: 6 }, { vorgeben: true, strahlen: 8 }, { vorgeben: false, strahlen: 8 });
S("zeitformen", { verben: "regel", gemischt: false }, { verben: "alle", gemischt: false }, { verben: "unregel", gemischt: true });
S("konjugieren", { verben: "regel" }, { verben: "alle" }, { verben: "unregel" });
S("lesetraining", { zwielaut: false, gemischt: false }, { zwielaut: false, gemischt: true }, { zwielaut: true, gemischt: true });
S("wortarten", { arten: ["N"] }, { arten: ["N", "V"] }, { arten: ["N", "V", "A"] });
S("lesetext", { niveaus: ["1"] }, { niveaus: ["1", "2"] }, { niveaus: ["2", "3"] });
S("umrisse", { speicher: true, mischen: false }, { speicher: true, mischen: true }, { speicher: false, mischen: true });
/* Sachunterricht: nur wo drei echte Stufen entstehen (sonst wirken Wortspeicher usw. nur in einzelnen Aufgabenarten) */
S("forscherbogen", { hilfen: true, wortspeicher: true }, { hilfen: false, wortspeicher: true }, { hilfen: false, wortspeicher: false });
S("karte", { sp: 4, zl: 4 }, { sp: 6, zl: 6 }, { sp: 8, zl: 8 });
})();

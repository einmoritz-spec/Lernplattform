/* Begründungen für die Nachbarschaftstabelle – nur belegte Aussagen.
   Familien: botanische Zuordnung; Zehrer: Lehnert u. a. 2016, Tab. 4 (S. 39); Gartenfibel S. 17.
   Paar-spezifische Gründe nur mit Quelle (Pflanzenschutzdienste, Gartenakademien). */
window.NACHBARN_INFO = window.NACHBARN_INFO || {};
Object.assign(window.NACHBARN_INFO, {
  familie: {
    Auberginen: "Nachtschattengewächse", Kartoffeln: "Nachtschattengewächse", Paprika: "Nachtschattengewächse", Tomaten: "Nachtschattengewächse",
    Blumenkohl: "Kreuzblütler", Kohl: "Kreuzblütler", Kohlrabi: "Kreuzblütler", "Radieschen/Rettich": "Kreuzblütler",
    Buschbohnen: "Hülsenfrüchte", Erbsen: "Hülsenfrüchte", Stangenbohnen: "Hülsenfrüchte",
    Chicorée: "Korbblütler", Endivien: "Korbblütler", Kopfsalat: "Korbblütler", Pflücksalat: "Korbblütler", Radicchio: "Korbblütler",
    Fenchel: "Doldenblütler", Möhren: "Doldenblütler", Petersilie: "Doldenblütler", Sellerie: "Doldenblütler",
    Gurken: "Kürbisgewächse", Zucchini: "Kürbisgewächse",
    Knoblauch: "Lauchgewächse", Lauch: "Lauchgewächse", Zwiebeln: "Lauchgewächse",
    Mangold: "Gänsefußgewächse", "Rote Bete": "Gänsefußgewächse", Spinat: "Gänsefußgewächse",
    Erdbeeren: "Rosengewächse", Feldsalat: "Baldriangewächse",
  },
  /* Tab. 4 (S. 39): [Einstufung, Begriff im Buch] */
  zehrer: {
    Auberginen: ["Starkzehrer"], Gurken: ["Starkzehrer"], Kartoffeln: ["Starkzehrer"], Kohl: ["Starkzehrer"], Blumenkohl: ["Starkzehrer", "Kohl"], Lauch: ["Starkzehrer"],
    Sellerie: ["Starkzehrer"], Tomaten: ["Starkzehrer"], Zucchini: ["Starkzehrer"],
    Fenchel: ["Mittelzehrer"], Knoblauch: ["Mittelzehrer"], Kohlrabi: ["Mittelzehrer"], Möhren: ["Mittelzehrer"], Paprika: ["Mittelzehrer"],
    "Radieschen/Rettich": ["Mittelzehrer", "Radieschen"], "Rote Bete": ["Mittelzehrer"], Kopfsalat: ["Mittelzehrer", "Salat"], Pflücksalat: ["Mittelzehrer", "Salat"],
    Spinat: ["Mittelzehrer"], Zwiebeln: ["Mittelzehrer"],
    Buschbohnen: ["Schwachzehrer", "Bohnen"], Stangenbohnen: ["Schwachzehrer", "Bohnen"], Erbsen: ["Schwachzehrer"], Feldsalat: ["Schwachzehrer"], Petersilie: ["Schwachzehrer", "Kräuter"],
  },
  /* Gartenfibel S. 17: [Satz, g/r] */
  gaf: {
    "Buschbohnen|Kartoffeln": ["Bohnen vertragen Kartoffeln", "g"], "Kartoffeln|Stangenbohnen": ["Bohnen vertragen Kartoffeln", "g"],
    "Buschbohnen|Sellerie": ["Bohnen vertragen Sellerie", "g"], "Sellerie|Stangenbohnen": ["Bohnen vertragen Sellerie", "g"],
    "Buschbohnen|Tomaten": ["Bohnen vertragen Tomaten", "g"], "Stangenbohnen|Tomaten": ["Bohnen vertragen Tomaten", "g"],
    "Buschbohnen|Zwiebeln": ["Bohnen vertragen keine Zwiebeln", "r"], "Stangenbohnen|Zwiebeln": ["Bohnen vertragen keine Zwiebeln", "r"],
    "Buschbohnen|Lauch": ["Bohnen vertragen keinen Lauch", "r"], "Lauch|Stangenbohnen": ["Bohnen vertragen keinen Lauch", "r"],
    "Buschbohnen|Fenchel": ["Bohnen vertragen keinen Fenchel", "r"], "Fenchel|Stangenbohnen": ["Bohnen vertragen keinen Fenchel", "r"],
    "Erdbeeren|Kopfsalat": ["Erdbeeren mögen Salat", "g"], "Erdbeeren|Pflücksalat": ["Erdbeeren mögen Salat", "g"],
    "Erdbeeren|Knoblauch": ["Erdbeeren mögen Knoblauch", "g"], "Erdbeeren|Radieschen/Rettich": ["Erdbeeren mögen Radieschen", "g"],
    "Erdbeeren|Kohl": ["Erdbeeren mögen keinen Kohl", "r"],
    "Kartoffeln|Spinat": ["Kartoffeln passen zu Spinat", "g"], "Kartoffeln|Kohlrabi": ["Kartoffeln passen zu Kohlrabi", "g"],
    "Kartoffeln|Tomaten": ["Kartoffeln passen weniger zu Tomaten", "r"], "Gurken|Kartoffeln": ["Kartoffeln passen weniger zu Gurken", "r"],
  },
  /* paar-spezifische, belegte Gründe: [Text, [[Quelle, URL], …]] */
  paar: {
    "Kartoffeln|Tomaten": ["Derselbe Pilz (Phytophthora infestans) verursacht bei Kartoffeln die Kraut- und Knollenfäule und bei Tomaten die Kraut- und Braunfäule. Er tritt zuerst an Kartoffeln auf und kann von dort auf Tomaten übergehen.",
      [["LfL Bayern", "https://lfl.bayern.de/mam/cms07/publikationen/daten/merkblaetter/tomaten-krankheiten-schaedlinge-lfl-merkblatt.pdf"], ["LfULG Sachsen", "https://publikationen.sachsen.de/bdb/artikel/13800/documents/16041"]]],
    "Möhren|Zwiebeln": ["Oft heißt es, der Duft halte Möhren- und Zwiebelfliege fern. Laut Bayerischer Gartenakademie klappt diese Abwehr nur in wenigen Fällen, und die Nährstoff- und Wasseransprüche passen nicht zusammen – sie empfiehlt die Kombination nicht.",
      [["LWG Bayern", "https://www.lwg.bayern.de/mam/cms06/gartenakademie/dateien/2104-2020.pdf"]]],
  },
  /* Max. Durchwurzelungstiefe in cm (Hauptentnahme): ALB Bayern, Beratungsblatt fgb2 „Beachtung der Durchwurzelungstiefe bei der Bewässerung“, Tab. 3, Stand 05/2025 – [cm, Begriff im Blatt] */
  wurzel: {
    Blumenkohl: [60], Buschbohnen: [60], Chicorée: [60], Erbsen: [60], Feldsalat: [15], Fenchel: [60], Gurken: [40], Kohlrabi: [30], Kohl: [60],
    Möhren: [60], Kopfsalat: [30], "Rote Bete": [60], Sellerie: [60], Stangenbohnen: [60], Spinat: [60], Zucchini: [60], Erdbeeren: [30],
    Kartoffeln: [60], Lauch: [60], "Radieschen/Rettich": [15, "Radieschen"], Zwiebeln: [60, "Sommerzwiebeln"],
  },
  /* Tab. 5 (S. 40): v = Vorkultur (wächst schnell), h = Hauptkultur – [Art, Begriff im Buch] */
  kultur: {
    Kohlrabi: ["v"], Kopfsalat: ["v"], Möhren: ["v"], "Radieschen/Rettich": ["v", "Radieschen"], Spinat: ["v"],
    Erbsen: ["h"], Buschbohnen: ["h", "Bohnen"], Stangenbohnen: ["h", "Bohnen"], Kartoffeln: ["h"], Kohl: ["h", "Kohlarten"], Zucchini: ["h"],
    Lauch: ["h"], Zwiebeln: ["h"], Tomaten: ["h"], Paprika: ["h"],
  },
  hoch: ["Stangenbohnen", "Tomaten"],
  niedrig: ["Kopfsalat", "Pflücksalat", "Feldsalat", "Radieschen/Rettich", "Erdbeeren", "Spinat"],
  alb: ["ALB Bayern", "https://www.dlg.org/fileadmin/downloads/Postitionspapier/Durchwurzelungstiefen.pdf"],
  fenchel: ["Khammassi u. a. 2022", "https://doi.org/10.1007/s42250-022-00571-6"],
  lwg: ["LWG Bayern", "https://www.lwg.bayern.de/mam/cms06/gartenakademie/dateien/2104-2020.pdf"],
});

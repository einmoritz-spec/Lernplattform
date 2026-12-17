/* Neue Euro-Banknoten (Entwurf „Flüsse und Vögel: Stark durch Vielfalt“, EZB-Rat 14.12.2026): Daten für Geld und „Schein und Wirklichkeit“.
   Vorderseite = Vogel in seiner Flusslandschaft, Rückseite = Gebäude einer EU-Institution.
   Alles belegt – nichts Eigenes:
   ezb   = EZB, Pressemitteilung „EZB wählt Design der neuen Euro-Banknoten aus“, 14.12.2026 (Motive, Institutionen, Landschaften)
   stz   = Stuttgarter Zeitung, „Neue Euro-Scheine: Welche Vögel kann man auch in Deutschland beobachten?“ (Lebensraum, Nahrung)
   nabu  = NABU, „Diese Vögel sind auf den neuen Euro-Scheinen“ (Besonderheiten)
   tpw   = Gretler, Tiere und Pflanzen am Wasser, 2023 (Größe und Foto der Vögel Eisvogel, Weißstorch, Säbelschnäbler, Basstölpel)
   Gebäude: strasbourg.eu, visit.brussels, designingbuildings.co.uk, EZB-Seite „Hauptgebäude“, curia.europa.eu, consilium.europa.eu, sip.gouvernement.lu
   foto = echtes Foto im Portal (nur wo es eine Quelle gibt); fehlt es, kleben/zeichnen die Kinder selbst (Rahmen im Baustein). */
(() => {
"use strict";
const TPW = "bilder/sachunterricht/tpw/voegel/";
AB.EURO_NEU = {
  stand: "14.12.2026",
  quelleSchein: "Entwurf der EZB (Atelier Goppel-Toperngpong), 2026",
  ordner: "bilder/geld/neu/",
  noten: [
    { wert: 5, farbe: "Grau", landschaft: "Gebirgsquelle",
      vogel: { name: "Mauerläufer", artikel: "der", latein: "Tichodroma muraria",
        lebensraum: "steile Felswände in den Alpen, im Winter auch tiefere Lagen", lq: "Stuttgarter Zeitung 2026",
        extra: ["Er klettert sehr gut und erklimmt auch die steilsten Felswände.", "Er ist nur in kargen Gegenden zu finden."], eq: "NABU 2026" },
      gebaeude: { name: "Louise-Weiss-Gebäude", inst: "Europäisches Parlament", ort: "Straßburg (Frankreich)",
        fakten: ["Der Plenarsaal hat 750 Plätze.", "Das Gebäude besteht aus drei Teilen: elliptischer Parlamentsflügel, runder Turm (60 m hoch) und Agora."], q: "Stadt Straßburg 2026" } },
    { wert: 10, farbe: "Rot", landschaft: "Wasserfall",
      vogel: { name: "Eisvogel", artikel: "der", latein: "Alcedo atthis", groesse: "17–20 cm", gq: "Gretler 2023, S. 112–113",
        foto: { src: "bilder/sachunterricht/voegel/eisvogel-maennchen-erfurt-bild.webp", w: 1280, h: 720, von: "Erfurt an der Gera, Männchen (eigenes Foto)" },
        fotoJung: { src: "bilder/sachunterricht/voegel/eisvogel-jungtier-erfurt-bild.webp", w: 1280, h: 720, von: "Erfurt an der Gera, Jungvogel (eigenes Foto)" },
        lebensraum: "fischreiche Flüsse, Bäche, Seen und Teiche, auch Gewässer in Stadtparks", lq: "Stuttgarter Zeitung 2026",
        extra: ["Er frisst kleine Fische.", "Er war Vogel des Jahres 2009."], eq: "Stuttgarter Zeitung 2026; NABU 2026" },
      gebaeude: { name: "Berlaymont-Gebäude", inst: "Europäische Kommission", ort: "Brüssel (Belgien)",
        fakten: ["Das Gebäude ist kreuzförmig, hat vier Flügel und 14 Stockwerke.", "Es wurde 1967 fertig. Der Name stammt von einem früheren Kloster, den „Dames du Berlaymont“."], q: "visit.brussels; designingbuildings.co.uk" } },
    { wert: 20, farbe: "Blau", landschaft: "Flusstal mit Bienenfresser-Schwarm",
      vogel: { name: "Bienenfresser", artikel: "der", latein: "Merops apiaster",
        lebensraum: "wärmebegünstigte Regionen, zum Beispiel am Kaiserstuhl bei Freiburg", lq: "Stuttgarter Zeitung 2026",
        extra: ["Er frisst fliegende Insekten.", "Im Winter zieht er ins südliche Afrika."], eq: "NABU 2026" },
      gebaeude: { name: "Hauptgebäude der EZB", inst: "Europäische Zentralbank", ort: "Frankfurt am Main (Deutschland)",
        fakten: ["Der Büroturm ist 185 m hoch; die alte Großmarkthalle daneben ist 250 m lang.", "Entworfen hat es das Wiener Büro COOP HIMMELB(L)AU; im November 2014 war es fertig."], q: "EZB 2026" } },
    { wert: 50, farbe: "Orange", landschaft: "gewundener Fluss",
      vogel: { name: "Weißstorch", artikel: "der", latein: "Ciconia ciconia", groesse: "95–110 cm", gq: "Gretler 2023, S. 84–85",
        foto: { src: TPW + "weissstorch.webp", w: 635, h: 326, von: "Thomas Gretler", q: "Gretler 2023, S. 84–85" },
        lebensraum: "offene Landschaften mit Feuchtwiesen, Weiden und Flussauen; Nester oft auf Hausdächern oder Schornsteinen", lq: "Stuttgarter Zeitung 2026",
        extra: ["Er war Vogel des Jahres 1994 und ist der Wappenvogel des NABU.", "In Deutschland brüten rund 15 000 Paare."], eq: "NABU 2026" },
      gebaeude: { name: "Gebäude des Gerichtshofs", inst: "Gerichtshof der Europäischen Union", ort: "Luxemburg (Kirchberg)",
        fakten: ["Das erste Gebäude, das Palais, wurde 1973 eingeweiht.", "Der Rocca-Turm (2019, 118 m) ist das höchste Gebäude Luxemburgs."], q: "curia.europa.eu" } },
    { wert: 100, farbe: "Grün", landschaft: "Flussmündung",
      vogel: { name: "Säbelschnäbler", artikel: "der", latein: "Recurvirostra avosetta", groesse: "42–46 cm", gq: "Gretler 2023, S. 90–91",
        foto: { src: TPW + "saebelschnaebler.webp", w: 635, h: 266, von: "Frank Hecker", q: "Gretler 2023, S. 90–91" },
        lebensraum: "Wattenmeer und Küstenregionen, vor allem an der Nordseeküste", lq: "Stuttgarter Zeitung 2026",
        extra: ["Er sucht im flachen Wasser kleine Krebstiere, Würmer und andere Wassertiere.", "Sein Schnabel ist nach oben gebogen."], eq: "Stuttgarter Zeitung 2026; NABU 2026" },
      gebaeude: { name: "Europa-Gebäude", inst: "Europäischer Rat und Rat der EU", ort: "Brüssel (Belgien)",
        fakten: ["Ein gläserner Kubus umgibt eine „Laterne“ aus Sitzungssälen; der Architekt heißt Philippe Samyn.", "Die Außenhaut besteht aus 3 750 recycelten Fensterrahmen aus der ganzen EU. Seit 2017 wird hier gearbeitet."], q: "Rat der EU; Dezeen 2016; Jan De Nul" } },
    { wert: 200, farbe: "Gelb", landschaft: "Meer mit hohen Wellen",
      vogel: { name: "Basstölpel", artikel: "der", latein: "Morus bassanus", groesse: "85–97 cm", gq: "Gretler 2023, S. 80–81",
        foto: { src: TPW + "basstoelpel.webp", w: 635, h: 355, von: "Thomas Gretler", q: "Gretler 2023, S. 80–81" },
        lebensraum: "über dem Meer; in Deutschland brütet er nur auf Helgoland", lq: "Stuttgarter Zeitung 2026",
        extra: ["Er stürzt sich aus der Luft ins Meer und fängt Fische.", "Seine Flügel spannen fast zwei Meter."], eq: "Stuttgarter Zeitung 2026" },
      gebaeude: { name: "Gebäude des Rechnungshofs", inst: "Europäischer Rechnungshof", ort: "Luxemburg (Kirchberg)",
        fakten: ["Er wurde im Oktober 1977 in Luxemburg eingerichtet und prüft die Einnahmen und Ausgaben der EU.", "Er arbeitet in mehreren Gebäuden (K1, K2, K3)."], q: "sip.gouvernement.lu; gouvernement.lu" } },
  ],
};
/* Alt gegen neu (Vergleich der Serien): Europa-Serie nach Bundesbank 2025, S. 4 und 6–9 */
AB.EURO_NEU.serien = {
  alt: { name: "Europa-Serie", vorne: "Fenster und Tore", hinten: "Brücken", art: "Es sind erfundene Beispiele jeder Stilepoche, keine bestimmten Bauwerke.", seit: { 5: "Mai 2013", 10: "September 2014", 20: "November 2015", 50: "April 2017", 100: "Mai 2019", 200: "Mai 2019" },
    groesse: { 5: "120 × 62 mm", 10: "127 × 67 mm", 20: "133 × 72 mm", 50: "140 × 77 mm", 100: "147 × 77 mm", 200: "153 × 77 mm" },
    stil: { 5: "Klassik", 10: "Romanik", 20: "Gotik", 50: "Renaissance", 100: "Barock und Rokoko", 200: "Eisen- und Glasarchitektur" }, q: "Bundesbank 2025, S. 4 und 6–9" },
  neu: { name: "Neue Serie", vorne: "ein Vogel in seiner Flusslandschaft", hinten: "ein echtes Gebäude einer EU-Institution", art: "Die Scheine sind noch Gestaltungsentwürfe.", seit: "voraussichtlich ab Anfang der 2030er Jahre", q: "EZB 2026" },
};
})();

/* Illustrationen der Themen: welche es gibt (Zeilen erzeugt von tools/themenbilder/bauen.py, Stilregeln: plan/THEMENBILDER.md).
   Themenbild.von(t) → { src, q } oder null: src randlos 16:9 für die Karte, q annähernd quadratisch für Handy und kleine Flächen.
   Fehlt eine Illustration, zeigt die App weiter t.bild und ohne t.bild das Symbol des Fachs (Themenbild.ersatz). Material und Arbeitsblätter behalten immer t.bild. */
(() => {
const DA = {
  // ---------- Mathematik ----------
  // eigene Zeile je Fach mit Abstand, damit sich gleichzeitige Änderungen nicht in die Quere kommen
  mathe: "brueche-komma daten-diagramme division ebene-figuren einmaleins einspluseins geld geodreieck-zirkel gewichte halbschriftlich hohlmasse koerper koerpernetze kombinatorik laengen muster-folgen orientierung-raum programmieren rechengesetze rechnen-bis-100 roemische-zahlen sachaufgaben schriftliche-addition schriftliche-division schriftliche-multiplikation schriftliche-subtraktion symmetrie teilbarkeit umfang-flaeche vergroessern-parkette wuerfelgebaeude zahlen-bis-20 zahlenmauern zahlenraum-100 zahlenraum-1000 zahlenraum-million zahlzerlegung zeit-uhr zufall zuordnungen",
  //
  // ---------- Deutsch ----------
  //
  deutsch: "adjektive anlaute beschreiben bilderbuch brief comics digital-schreiben doppelkonsonant-dehnung erstleseliteratur erzaehlen erzaehlung-schreiben fabeln-sagen gedichte gespraechsregeln grossschreibung handlungs-produktionsorientiert handschrift kinderbuch kleine-wortarten kreatives-schreiben lesen-lernen lesestrategien literarisches-gespraech literarisches-lernen maerchen medien nomen pronomen realistische-kinderliteratur rechtschreibstrategien s-laute sachtexte satzarten satzgefuege satzglieder satzzeichen schreibprozess sprachvielfalt szenisches-spiel verben vorlesen vortragen woerterbuch wortfamilien zuhoeren",
  //
  // ---------- Sachunterricht ----------
  //
  sachunterricht: "amphibien bach-fluss baeume berufe bionik bundesland-he bundesland-lsa bundesland-th demokratie deutschland energie erfindungen ernaehrung erste-hilfe experimentieren fahrrad feuer fische fotosynthese fruehblueher frueher-heute getreide-brot gewaesser gewaesser-erkunden haustiere hebel hilfe-institutionen insekten-bienen internet kinderrechte klassengemeinschaft kleintiere-im-wasser kochen koerper-sinne kompass konsum-werbung landwirtschaft lebensgeschichte lebensmittel-wertschaetzen licht-schatten luft magnetismus medien-nutzung meer-kueste mein-koerper milch muell nachhaltigkeit nahrungskette nutzpflanzen obst-gemuese ortsgeschichte pflanzen-wachstum plaene-karten pubertaet saeugetiere-am-wasser saison-region schall schmetterlinge schulweg schwimmen-sinken skelett-bewegung sonnensystem steine sternenhimmel stoffe strom teich-see tiere-winter tierspuren trinken vielfalt voegel wald wasser wasserpflanzen wasservoegel wetter wiese zaehne zeit-kalender",
  //
  // ---------- Schulgarten ----------
  //
  schulgarten: "aussaat-keimung bienenfreundlich blumen-zierpflanzen boden-kompost ernte-verwertung faerbe-faser-oelpflanzen forschen-im-garten gaertnern-ohne-garten garten-sinne gartenarten gartengeraete gartenjahr-klima gemueseanbau kletterpflanzen kraeuter-wildpflanzen lebensraeume-biotope nuetzlinge obst-beeren saatgut-vermehrung schulgarten-gestalten",
  //
  // ---------- Werken ----------
  //
  werken: "bohren-nageln-leimen buchbinden energie-kraftwerk fahrzeugbau falten-falzen fasern-faeden filzen foerdertechnik grafisch-programmieren holz-baum-brett kleisterpapier-schoepfen knoten-flechten konstruktionen messen-anreissen motor-getriebe naehen-sticken oberflaechen papier-sorten planen-orientierungshilfen praesentieren-bewerten roboterspiel-algorithmen saegen-feilen-schleifen schneiden-kleben stromkreis-modell ton weben werkraum-sicherheit",
  //
  // ---------- Musik ----------
  //
  musik: "bach band-welt bausteine begleiten formen genau-hoeren grundschlag-takt instrumente-bauen kanon klanggeschichten koerperklaenge komponisten konzert-theater lieder-jahr lieder-lernen lieder-welt musik-bewegung musik-erzaehlt musik-malen musik-medien musikland-thueringen noten-lesen notenwerte orchester orff sprechverse-rap stimme taenze tanz-erfinden tonleiter-dur-moll vortragszeichen",
  //
  // ---------- Kunst ----------
  //
  kunst: "abstrakte-kunst ausstellung-museum bauen-architektur bildaufbau bilder-betrachten collage-montage drucken farben-entdecken farben-herstellen farben-mischen farben-wirkung fotografie kunst-aus-thueringen land-art landschaft-jahreszeiten lebende-bilder malen-techniken masken-verkleiden plastisches-gestalten portraet punkt-linie-muster raeume-verwandeln schattentheater schrift-gestalten spielfiguren spuren-stempeln tiere-in-der-kunst trickfilm zeichnen-hinsehen",
  //
  // ---------- Englisch ----------
  //
  englisch: "classroom-english einkaufen englischsprachige-welt essen-trinken familie-freunde feste-im-jahr geburtstag-kalender gefuehle halloween haustiere-bauernhof hobbys-medien hoeren-sprechen kennenlernen kleidung koerper lesen-schreiben natur-umwelt reime-lieder schule sprache-entdecken stadt-wege storytelling uhr-tagesablauf weihnachten wetter-jahreszeiten wilde-tiere zahlen-farben zuhause",
  //
  // ---------- Unterricht gestalten (Klassenleben, Didaktik mit did-, Startseiten der Planung) ----------
  //
  gestalten: "abschluss begruessung beobachtungen bewegung did-aktivierung did-ausserschulisch did-begabung did-bewegung did-bilderbuch did-bne did-darstellungen did-daz did-diagnose did-differenzierung did-digital did-elternarbeit did-gespraech did-inklusion did-ki did-kooperativ did-lernstrategien did-methoden did-schulrecht did-sichern did-spiele did-sprache did-uebergaenge einstieg gruppen jahr jahreskreis klassenfuehrung kooperativ planung ruhe spiele tagesrituale vertretung",
  //
  // ---------- Referendariat (Stationen) ----------
  //
  referendariat: "ausbildung besuch bewerbung entwurf lehrprobe muendlich pruefung unterlagen",
};
const da = new Set(Object.entries(DA).flatMap(([f, l]) => l.split(" ").filter(Boolean).map(id => f + "/" + id)));
window.Themenbild = { von: t => { const k = t && t.fach + "/" + t.id; return da.has(k) ? { src: `bilder/themen/${k}.svg`, q: `bilder/themen/${k}-q.svg` } : null; }, ersatz: t => t.bild || `bilder/symbol-${t.fach}.svg` };
})();

"""Erzeugt js/blatt/lehrplan-hilfe.js: kurze Erklärungen zu den Lehrplan-Überschriften der Bausteinliste
im Arbeitsblatt-Editor (kleines „?“ hinter der Überschrift). Zusammengefasst nur aus den Lehrplänen im Portal;
q = Lehrplan-Abschnitte, aus denen die Seitenangaben („TH 2026 S. 13“) gebildet werden.

Schlüssel: "<fach>|<Bereich>" für die Bereiche (Mathe, Deutsch), "lb:<fach>|<Lernbereich>" für die grauen Lernbereich-Trenner (SU, SG).
Aufruf (im Ordner grundschule/): python3 tools/bereiche_bauen.py"""
import json

H = {}
def e(k, herkunft, kurz, punkte, q): H[k] = {"h": herkunft, "k": kurz, "p": punkte, "q": q}

# ---------- Mathematik (Thüringer Lehrplan 2026, KMK-Bildungsstandards) ----------
e("mathe|Zahlen", "Leitidee Zahl und Operation: Zahldarstellungen und Zahlbeziehungen verstehen",
  "Zahlen verstehen, darstellen und ordnen – bis 100 in Klasse 1/2, bis 1 000 000 in Klasse 4.",
  ["Stellenwertsystem: bündeln, Stellenwerte, Funktion der Null", "Zahlen verschieden darstellen und Darstellungen wechseln",
   "vergleichen, ordnen, Nachbarzahlen bestimmen", "Zahleigenschaften: gerade/ungerade, Teilbarkeit"],
  ["th26-m-2", "kmk-m-zo1"])
e("mathe|Rechnen", "Leitidee Zahl und Operation: Rechenoperationen verstehen und beherrschen",
  "Die vier Grundrechenarten verstehen und sicher rechnen.",
  ["Operationsverständnis: Handlung, Bild und Zahlensatz verbinden", "Einspluseins und Einmaleins aus Kernaufgaben ableiten und auswendig können",
   "mündlich, halbschriftlich und schriftlich rechnen", "Rechenwege vergleichen, Fehler finden, Rechengesetze nutzen"],
  ["th26-m-3", "kmk-m-zo2"])
e("mathe|Sachrechnen", "Leitidee Zahl und Operation: Rechenoperationen in Kontexten anwenden",
  "Rechnen in Sachsituationen.",
  ["passende Rechenoperation auswählen", "Sache und Rechnung aufeinander beziehen",
   "Hilfen nutzen: markieren, Skizze, Tabelle, Probieren", "runden und überschlagen"],
  ["th26-m-4", "kmk-m-zo3"])
e("mathe|Muster und Strukturen", "Leitidee Muster, Strukturen und funktionaler Zusammenhang",
  "Gesetzmäßigkeiten in Zahlen und Formen entdecken und nutzen.",
  ["Muster erkennen, beschreiben, fortsetzen, selbst entwickeln", "die Struktur benennen („stets das Doppelte“)",
   "Terme vergleichen, Zahlen durch verschiedene Terme ausdrücken", "funktionale Beziehungen: Menge – Preis, Tabellen, Proportionalität"],
  ["th26-m-7", "th26-m-8", "kmk-m-ms1", "kmk-m-ms2"])
e("mathe|Größen und Messen", "Leitidee Größen und Messen",
  "Geld, Länge, Zeit, Masse und Hohlmaße im Alltag.",
  ["vergleichen, schätzen, Stützpunktvorstellungen nutzen", "mit passenden Einheiten und Messgeräten messen",
   "Einheiten umrechnen und verschieden schreiben", "Sachaufgaben mit Größen lösen"],
  ["th26-m-11", "th26-m-12", "th26-m-13", "kmk-m-gm1", "kmk-m-gm2", "kmk-m-gm3"])
e("mathe|Raum und Form", "Leitidee Raum und Form",
  "Räumliches Vorstellungsvermögen, Körper und ebene Figuren.",
  ["orientieren: Lagebeziehungen, Wege, Pläne, Ansichten", "Körper und Figuren erkennen, benennen, untersuchen",
   "Umfang, Flächen- und Rauminhalt mit Einheiten bestimmen", "zeichnen, spiegeln, vergrößern, verkleinern"],
  ["th26-m-16", "th26-m-17", "th26-m-18", "kmk-m-rf1", "kmk-m-rf2", "kmk-m-rf3"])
e("mathe|Daten und Zufall", "Leitidee Daten und Zufall",
  "Daten erheben und darstellen, Chancen einschätzen.",
  ["befragen, beobachten, Strichliste und Tabelle", "Diagramme lesen und erstellen",
   "Kombinatorik: alle Möglichkeiten systematisch finden", "sicher, möglich, unmöglich – Chancen vergleichen"],
  ["th26-m-21", "th26-m-22", "kmk-m-dz1", "kmk-m-dz2"])

# ---------- Deutsch (Thüringer Lehrplan 2026, KMK-Bildungsstandards) ----------
e("deutsch|Sprechen und Zuhören", "Lernbereiche Sprechen und Zuhören",
  "Verständlich sprechen, verstehend zuhören, Gespräche führen.",
  ["zu und vor anderen sprechen: erzählen, berichten, vortragen", "mit anderen sprechen: Gesprächsregeln, aufeinander eingehen",
   "verstehend zuhören und nachfragen", "phonologische Bewusstheit: Laute, Silben, Reime"],
  ["th26-d-2", "th26-d-3", "th26-d-5", "th26-d-6", "kmk-d-sz1", "kmk-d-sz2", "kmk-d-sz3", "kmk-d-sz4"])
e("deutsch|Lesen und Schreiben lernen", "Schriftspracherwerb in den Lernbereichen Zuhören, Lesen und Schreiben",
  "Der Einstieg in die Schrift in der Schuleingangsphase.",
  ["Laute hören und unterscheiden, Silben schwingen", "Laute und Buchstaben zuordnen (Anlauttabelle)",
   "Laute zu Silben und Wörtern zusammenziehen", "Buchstaben im richtigen Bewegungsablauf schreiben"],
  ["th26-d-5", "th26-d-9", "th26-d-14"])
e("deutsch|Texte schreiben", "Lernbereich Schreiben: Texte planen, schreiben und überarbeiten",
  "Eigene Texte für Leser und Zwecke verfassen.",
  ["planen: Ideen sammeln und ordnen (z. B. Mindmap)", "formulieren: erzählen, beschreiben, informieren, appellieren",
   "überarbeiten, z. B. in der Schreibkonferenz", "auch digital schreiben"],
  ["th26-d-10", "th26-d-12", "kmk-d-sc3", "kmk-d-sc4", "kmk-d-sc5", "kmk-d-sc6"])
e("deutsch|Rechtschreiben", "Lernbereich Schreiben: Normgerecht und regelgeleitet schreiben",
  "Richtig schreiben und eigene Fehler finden.",
  ["Mitsprech-, Nachdenk- und Merkwörter unterscheiden", "Regeln: Groß- und Kleinschreibung u. a.",
   "Satzzeichen nutzen", "richtig abschreiben, kontrollieren, nachschlagen"],
  ["th26-d-11", "kmk-d-sc2"])
e("deutsch|Lesen", "Lernbereich Lesen",
  "Flüssig lesen und Texte verstehen.",
  ["Lesetechnik: Silben, Sichtwortschatz", "flüssig und sinngestaltend (vor)lesen",
   "Lesestrategien vor, während und nach dem Lesen", "Informationen finden und Texte erschließen"],
  ["th26-d-14", "th26-d-15", "kmk-d-le1", "kmk-d-le2", "kmk-d-le3", "kmk-d-le4"])
e("deutsch|Texte und Medien", "Lernbereich Sich mit Texten und anderen Medien auseinandersetzen",
  "Literarische Texte, Sachtexte und Medien erschließen und nutzen.",
  ["Textwissen: Gattungen wie Märchen, Fabel, Gedicht", "Texte erschließen, über Figuren sprechen",
   "im Medienangebot orientieren, recherchieren", "Texte präsentieren und vortragen"],
  ["th26-d-textwissen", "th26-d-medienangebot", "th26-d-mediennutzen", "th26-d-praesentieren", "kmk-d-tm1", "kmk-d-tm2", "kmk-d-tm3", "kmk-d-tm5"])
e("deutsch|Sprache untersuchen", "Lernbereich Sprache und Sprachgebrauch untersuchen",
  "Wörter, Sätze und Texte untersuchen, Fachbegriffe kennen.",
  ["Reihenfolge: experimentieren, betrachten, begründen, Fachbegriff", "Wortarten, Wortbausteine, Wortfamilien",
   "Satzglieder ermitteln, z. B. mit der Umstellprobe", "sprachliche Vielfalt: Dialekt, Mehrsprachigkeit"],
  ["th26-d-s0", "th26-d-experimentieren", "th26-d-betrachten", "th26-d-einsichten", "th26-d-fachwortschatz", "kmk-d-su1", "kmk-d-su2"])

# ---------- Heimat- und Sachkunde: Lernbereiche des Thüringer Lehrplans 2015 (graue Trenner) ----------
e("lb:sache|Lebewesen und Lebensräume", "Lernbereich (Heimat- und Sachkunde 2015)",
  "Mensch, Tiere und Pflanzen in ihren Lebensräumen.",
  ["Körper und Entwicklung des Menschen", "Tiere erforschen – Nutzen und Verantwortung",
   "Bäume, Sträucher und Pflanzen unterscheiden", "Wiese, Wald, Gewässer als Lebensräume"],
  ["th15-s-1", "th15-s-2", "th15-s-4", "th15-s-5", "th15-s-6"])
e("lb:sache|Natur und Technik", "Lernbereich (Heimat- und Sachkunde 2015)",
  "Erscheinungen der Natur und wie der Mensch sie nutzt.",
  ["Wetter beobachten und messen", "Wasser und Luft untersuchen",
   "Schall wahrnehmen und nutzen", "Stoffe und ihre Eigenschaften erkunden"],
  ["th15-s-7", "th15-s-8", "th15-s-9", "th15-s-10", "th15-s-11", "th15-s-12"])
e("lb:sache|Raum und Zeit", "Lernbereich (Heimat- und Sachkunde 2015)",
  "Sich in Räumen und in der Zeit orientieren.",
  ["Kreisläufe: Tag und Nacht, Jahreszeiten", "Zeit messen: Uhr, Kalender, Zeitleiste",
   "Schule als sozialer Lebensraum", "Heimat und Region im Wandel"],
  ["th15-s-14", "th15-s-15", "th15-s-17", "th15-s-18"])
e("lb:sache|Individuum und Gesellschaft", "Lernbereich (Heimat- und Sachkunde 2015)",
  "Der Einzelne in der Gemeinschaft.",
  ["Rechte, Pflichten und Regeln im Schulleben", "Berufe und ihr Wandel",
   "sicher im Straßenverkehr", "Polizei, Feuerwehr, Hilfsorganisationen; Medien kritisch nutzen"],
  ["th15-s-19", "th15-s-20", "th15-s-22", "th15-s-23"])

# ---------- Schulgarten: Lernbereiche des Thüringer Lehrplans 2026 ----------
e("lb:f:schulgarten|Garten als Kulturökosystem", "Lernbereich Garten als Kulturökosystem begreifen und gestalten",
  "Gärten als vom Menschen gestaltete Lebensräume verstehen und mitgestalten.",
  ["Gartenarten und ihre Funktionen", "Elemente des Schulgartens: Beete, Kompost, Hecke …",
   "Gestaltungsideen entwickeln und umsetzen"],
  ["th26-sg-1", "th26-sg-2"])
e("lb:f:schulgarten|Anbau, Pflege und Ernte", "Lernbereich Anbau, Pflege und Ernte von Kultur- und Wildpflanzen",
  "Gärtnerische Kulturtechniken nach den Prinzipien des biologischen Gartenbaus.",
  ["Gartengeräte sicher nutzen", "Beete anlegen, säen, pflanzen, pflegen",
   "Boden und Kompost", "Pflanzen beobachten, Arten kennen"],
  ["th26-sg-3", "th26-sg-4"])
e("lb:f:schulgarten|Ernteverwertung und Gartenprodukte", "Lernbereich Ernteverwertung und Gartenprodukte",
  "Ernte verarbeiten, haltbar machen und damit gestalten.",
  ["Speisen zubereiten und verkosten", "einkochen, trocknen, einlegen …",
   "Saatgut gewinnen und lagern", "nachhaltig einkaufen: saisonal, regional"],
  ["th26-sg-5", "th26-sg-6"])
e("lb:f:schulgarten|Gärtnerische Natur erfahren und schützen", "Lernbereich Gärtnerische Natur erfahren und schützen",
  "Natur im Garten mit allen Sinnen erleben und schützen.",
  ["Jahreslauf beobachten (Gartentagebuch)", "Wildtiere und Nützlinge kennen",
   "Lebensräume und Tierbehausungen anlegen", "Giftpflanzen erkennen"],
  ["th26-sg-7", "th26-sg-8"])

# ---------- Seitenangaben je Plan bündeln ----------
lp = json.load(open("daten/lehrplaene.json"))
K = {}
for land, v in lp.items():
    for key, p in v.items():
        for g in p["gruppen"]:
            for b in g["bereiche"]:
                for k in b["knoten"]: K[k["id"]] = (land, key, p, k)
KURZ = {"th": "TH", "he": "HE", "lsa": "LSA", "kmk": "KMK", "pr": "PR"}
for n, x in H.items():
    gr = {}
    for i in x["q"]:
        land, key, p, k = K[i]  # KeyError = falsche Abschnitts-ID
        s = int(k["seite"]); b = max(int(k.get("bis") or s), s)
        g = gr.setdefault((land, key), {"p": p, "s": set()})
        g["s"].update(range(s, b + 1))
    q = []
    for (land, key), g in gr.items():
        sp = []
        for s in sorted(g["s"]):
            if sp and s <= sp[-1][1] + 1: sp[-1][1] = s
            else: sp.append([s, s])
        txt = ", ".join(f"{a}–{b}" if b > a else str(a) for a, b in sp)
        p = g["p"]; name = KURZ[land] + (" " + p["fassung"] if p.get("fassung") else "")
        q.append({"l": name, "s": txt, "pdf": f"{land}|{key}|{sp[0][0]}" + (f"–{sp[0][1]}" if sp[0][1] > sp[0][0] else ""), "t": p["titel"] + (f" ({p['fassung']})" if p.get("fassung") else "")})
    x["q"] = q
with open("js/blatt/lehrplan-hilfe.js", "w") as f:
    f.write("/* automatisch erzeugt: tools/bereiche_bauen.py – Erklärungen zu den Lehrplan-Überschriften der Bausteinliste */\n")
    f.write("window.LP_HILFE = " + json.dumps(H, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(H), "Erklärungen")

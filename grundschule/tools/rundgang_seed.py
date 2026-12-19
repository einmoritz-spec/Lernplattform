"""Beispieldaten für die Rundgang-Bilder (Klasse 3a mit Stundenplan, Woche KW 51/2026 mit geplanten Stunden,
eine ausführlich geplante Sachunterricht-Stunde „Wie übersteht der Igel den Winter?“, eine Einheit, Jahresplan).
Nur für die Bildschirmfotos – wird per Playwright vor dem Laden in den localStorage geschrieben (tools/rundgang_bilder.py).
Datum der Aufnahmen: Donnerstag, 17.12.2026, 11:40 Uhr."""
import json, time

JETZT = "2026-12-17T11:40:00"
T = int(time.mktime(time.strptime(JETZT, "%Y-%m-%dT%H:%M:%S")) * 1000)
ZEITEN = [["08:00", "08:45"], ["08:50", "09:35"], ["09:55", "10:40"], ["10:45", "11:30"], ["11:50", "12:35"], ["12:40", "13:25"]]
KL = "k3a"

KLASSEN = {"aktiv": KL, "importiert": True, "liste": [{
    "id": KL, "name": "3a", "stufe": "3", "zeiten": [],
    "plan": {"1": ["deutsch", "mathe", "deutsch", "sachunterricht", "Sport", "Musik"],
             "2": ["mathe", "deutsch", "Englisch", "sachunterricht", "Kunst", "Kunst"],
             "3": ["mathe", "deutsch", "Sport", "schulgarten", "Religion / Ethik"],
             "4": ["mathe", "deutsch", "sachunterricht", "werken", "Englisch", "Sport"],
             "5": ["deutsch", "mathe", "Musik", "Religion / Ethik"]}}]}

_n = 0
def uid(p="r"):
    global _n; _n += 1; return f"{p}{_n:04d}"

def phase(name, minuten, lehrer="", kinder="", soz=(), methoden=(), medien=(), tz=()):
    return {"id": uid("ph"), "phase": name, "min": minuten, "lehrer": lehrer, "kinder": kinder, "soz": list(soz), "ort": "",
            "methoden": list(methoden), "medien": [{"name": m} for m in medien], "kommentar": "", "kommentarAp": "", "tz": list(tz)}

def stunde(titel, fach, thema, datum, nr, reflektiert=False, **mehr):
    p = {"id": uid("p"), "titel": titel, "thema": thema, "klasse": "3", "datum": datum, "beginn": ZEITEN[nr - 1][0], "dauer": 45,
         "ziele": [""], "bezug": None, "phasen": [phase("Einstieg", 5), phase("Erarbeitung", 20), phase("Sicherung", 15), phase("Reflexion", 5)],
         "vorlage": "standard", "material": "", "notizen": "", "sachanalyse": "", "lernvoraussetzungen": "", "einheit": "",
         "reflexion": {"module": ["kurz"], "werte": {"kurz.1": "Ging gut."} if reflektiert else {}}, "kl": KL, "std": nr, "fach": fach, "geaendert": T}
    p.update(mehr); return p

E1 = "e0001"
IGEL = stunde("Wie übersteht der Igel den Winter?", "sachunterricht", "sachunterricht/tiere-winter", "2026-12-17", 3, einheit=E1,
    grobziel="Die Kinder kennen Überwinterungsformen heimischer Tiere, indem sie Bildkarten den Formen zuordnen und ihre Wahl begründen.",
    kinderziel="Wie übersteht der Igel den Winter?",
    ziele=["Die Kinder untersuchen am Beispiel eines Tieres aus ihrem Nahraum dessen Lebensbedingungen, indem sie ihre Beobachtungen in einer Tabelle festhalten.",
           "Die Kinder können einen Versuch nach Anleitung durchführen."],
    zieleMeta=[{"id": "tz1"}, {"id": "tz2"}],
    phasen=[phase("Einstieg", 5, "Zeigt Foto eines Igels im Laub (stummer Impuls)", "äußern Vermutungen", ["kl"], ["Stummer Impuls"], ["Foto Igel"], ["tz1"]),
            phase("Erarbeitung", 20, "gibt Arbeitsauftrag, beobachtet und hilft", "führen den Handschuh-Versuch mit Fett und Eiswasser durch", ["ea", "pa"], ["Think-Pair-Share", "Versuch"], ["Timer"], ["tz1", "tz2"]),
            phase("Sicherung", 15, "moderiert", "präsentieren Ergebnisse", ["kl"], ["Präsentation", "Tafelbild entwickeln"], ["Tafel"], ["tz1"]),
            phase("Reflexion", 5, "fragt nach dem Lernzuwachs", "schätzen sich mit der Daumenprobe ein", ["kl"], ["Daumenprobe"])],
    reflexion={"module": ["A", "H"], "werte": {"A.1": "Viele wussten „Igel halten Winterschlaf“, kaum jemand kannte den Grund.", "A.3": 4,
                                               "H.2": "Fett isoliert – der Handschuh-Versuch hat überzeugt.", "H.3": 3}})

STUNDEN = [
    stunde("Winter-Gedichte vergleichen", "deutsch", "deutsch/gedichte", "2026-12-14", 1, True),
    stunde("Uhrzeiten ablesen", "mathe", "mathe/zeit-uhr", "2026-12-14", 2, True),
    stunde("Reimwörter sammeln", "deutsch", "deutsch/gedichte", "2026-12-14", 3, True),
    stunde("Der Ernährungskreis", "sachunterricht", "sachunterricht/ernaehrung", "2026-12-14", 4),
    stunde("Zeitspannen am Zahlenstrahl", "mathe", "mathe/zeit-uhr", "2026-12-15", 1, True),
    stunde("Gedicht auswendig lernen", "deutsch", "deutsch/gedichte", "2026-12-15", 2, True),
    stunde("Zucker in Getränken", "sachunterricht", "sachunterricht/ernaehrung", "2026-12-15", 4, True),
    stunde("Mit dem Kalender rechnen", "mathe", "mathe/zeit-uhr", "2026-12-16", 1, True),
    stunde("Ein Elfchen schreiben", "deutsch", "deutsch/gedichte", "2026-12-16", 2),
    stunde("Der Garten im Winter", "schulgarten", "schulgarten/gartenjahr-klima", "2026-12-16", 4, True),
    stunde("Zeitspannen berechnen", "mathe", "mathe/zeit-uhr", "2026-12-17", 1),
    stunde("Gedichte vortragen", "deutsch", "deutsch/gedichte", "2026-12-17", 2),
    IGEL,
]
EINHEITEN = [{"id": E1, "titel": "Tiere im Winter", "thema": "sachunterricht/tiere-winter", "fach": "sachunterricht", "klasse": "3", "kl": KL,
              "zeitraum": "", "phase": 2, "nav": True, "felder": {}, "anlass": [], "klafki": {}, "kompetenzen": [], "module": [], "fragen": {},
              "stunden": [IGEL["id"]], "geaendert": T}]

def eintrag(fach, thema, woche, wochen, einheit=None):
    x = {"id": uid("j"), "fach": fach, "thema": thema, "text": "", "woche": woche, "wochen": wochen}
    if einheit: x["einheit"] = einheit
    return x

JAHR = {"einst": {"land": "TH", "jahr": 2026}, "plaene": {f"TH-2026-3~{KL}": {"name": "3a", "t": T, "kl": KL, "termine": {"2026-12-14": "Weihnachtsfeier Fr"}, "eintraege": [
    eintrag("mathe", "mathe/halbschriftlich", "2026-11-30", 1),
    eintrag("mathe", "mathe/zeit-uhr", "2026-12-07", 2),
    eintrag("deutsch", "deutsch/gedichte", "2026-12-07", 2),
    eintrag("sachunterricht", "sachunterricht/ernaehrung", "2026-11-30", 3),
    eintrag("sachunterricht", "sachunterricht/tiere-winter", "2027-01-04", 4, E1),
    eintrag("schulgarten", "schulgarten/gartenjahr-klima", "2026-11-30", 4),
]}}}

def daten():
    return {"gsp.planung.klassen": KLASSEN, "gsp.planungen": STUNDEN, "gsp.einheiten": EINHEITEN, "gsp.jahresplaene": JAHR,
            "gsp.rundgang": True}

def init_script():
    """JS für page.add_init_script: schreibt die Daten nur beim allerersten Laden (Merker sessionStorage)."""
    d = json.dumps({k: json.dumps(v, ensure_ascii=False) for k, v in daten().items()}, ensure_ascii=False)
    return f"""try {{ if (!sessionStorage.getItem('rg.seed')) {{ const d = {d}; for (const k in d) localStorage.setItem(k, d[k]); sessionStorage.setItem('rg.seed', '1'); }} }} catch (e) {{}}"""

if __name__ == "__main__":
    print(json.dumps(daten(), ensure_ascii=False)[:500])

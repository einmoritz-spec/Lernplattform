#!/usr/bin/env python3
"""Baut aus inhalte/*.md und lehrplaene/*.md die JSON-Daten für das Grundschulportal.

Aufruf:  python3 tools/build.py
"""
import functools, html, json, os, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FAECHER = ["mathe", "deutsch", "sachunterricht", "schulgarten", "werken", "musik", "kunst", "englisch"]
ABSCHNITTE = {
    "sachinfo": "Sachinfo",
    "steckbriefe": "Steckbriefe",
    "lexikon": "Pflanzenlexikon",
    "fehler": "Typische Fehler",
    "kinder": "Für Kinder",
    "bilder": "Bilder",
    "werkzeug": "Werkzeug",
    "aufgaben": "Aufgaben",
    "versuche": "Versuche",
    "exkursion": "Exkursion",
    "rezepte": "Rezepte",
    "ideen": "Unterrichtsideen",
    "spiele": "Spiele und Methoden",
    "differenzierung": "Differenzierung",
    "wortschatz": "Wortschatz",
    "medien": "Bücher und Medien",
    "ziele": "Ziele und Vorgaben",
}
TITEL_ZU_KEY = {v.lower(): k for k, v in ABSCHNITTE.items()}
TITEL_ZU_KEY.update({"typische fehlvorstellungen": "fehler", "experimente": "versuche"})

FEHLER = []
ARTEN_WERKE = ("tpw", "wfd", "wgv", "kda", "tpf", "wbl", "wba", "wes", "wpi", "wst", "wsr", "wsm", "wtp")  # Werke mit Artdateien unter inhalte/arten/<werk>/*.md
ARTEN_BROWSER = []      # Werk des Arten-Browsers im gerade gebauten Abschnitt
ARTEN_FIBEL = {}        # werk -> thema -> Steckbriefe aus Broschüren, die im Browser mit erscheinen
REZEPTE = []          # alle :::rezept-Blöcke des Portals (für die Rezeptübersicht)
WORTSCHATZ_ALLE = []
AKTUELL = {}          # Thema, das gerade gebaut wird
REZEPT_GRUPPEN = ["Getränke", "Frühstück und Müsli", "Aufstriche und Dips", "Salate", "Gemüse und Obst", "Warme Gerichte", "Backen", "Süße Speisen"]
REZEPT_UEBERSICHT = '<div class="rezept-alle"></div>'
REIHE = {
    "englisch": "kennenlernen familie-freunde gefuehle koerper kleidung zuhause hobbys-medien zahlen-farben schule uhr-tagesablauf essen-trinken einkaufen stadt-wege wetter-jahreszeiten haustiere-bauernhof wilde-tiere natur-umwelt geburtstag-kalender halloween weihnachten feste-im-jahr englischsprachige-welt storytelling reime-lieder classroom-english hoeren-sprechen lesen-schreiben sprache-entdecken",
    "kunst": "farben-entdecken farben-mischen farben-wirkung farben-herstellen malen-techniken punkt-linie-muster zeichnen-hinsehen bildaufbau spuren-stempeln drucken schrift-gestalten collage-montage plastisches-gestalten land-art bauen-architektur raeume-verwandeln spielfiguren schattentheater masken-verkleiden lebende-bilder bilder-betrachten portraet tiere-in-der-kunst landschaft-jahreszeiten abstrakte-kunst kunst-aus-thueringen ausstellung-museum fotografie trickfilm",
    "musik": "stimme lieder-lernen lieder-jahr lieder-welt kanon sprechverse-rap koerperklaenge grundschlag-takt bausteine orff begleiten klanggeschichten instrumente-bauen genau-hoeren orchester musik-erzaehlt band-welt formen musik-bewegung taenze tanz-erfinden musik-malen notenwerte noten-lesen tonleiter-dur-moll vortragszeichen bach komponisten musikland-thueringen konzert-theater musik-medien",
    "werken": "werkraum-sicherheit planen-orientierungshilfen messen-anreissen praesentieren-bewerten papier-sorten falten-falzen schneiden-kleben kleisterpapier-schoepfen buchbinden fasern-faeden knoten-flechten filzen naehen-sticken weben holz-baum-brett saegen-feilen-schleifen bohren-nageln-leimen oberflaechen konstruktionen fahrzeugbau foerdertechnik ton stromkreis-modell energie-kraftwerk motor-getriebe roboterspiel-algorithmen grafisch-programmieren",
    "schulgarten": "gartenarten schulgarten-gestalten gartengeraete gaertnern-ohne-garten blumen-zierpflanzen kletterpflanzen boden-kompost aussaat-keimung gemueseanbau kraeuter-wildpflanzen obst-beeren faerbe-faser-oelpflanzen ernte-verwertung saatgut-vermehrung nuetzlinge bienenfreundlich lebensraeume-biotope garten-sinne forschen-im-garten gartenjahr-klima",
    "mathe": "zahlen-bis-20 zahlzerlegung einspluseins zahlenraum-100 rechnen-bis-100 einmaleins division rechengesetze zahlenraum-1000 halbschriftlich schriftliche-addition schriftliche-subtraktion roemische-zahlen zahlenraum-million schriftliche-multiplikation schriftliche-division teilbarkeit sachaufgaben orientierung-raum ebene-figuren koerper symmetrie wuerfelgebaeude koerpernetze geodreieck-zirkel umfang-flaeche vergroessern-parkette geld zeit-uhr laengen gewichte hohlmasse brueche-komma muster-folgen zahlenmauern zuordnungen programmieren daten-diagramme kombinatorik zufall",
    "deutsch": "gespraechsregeln erzaehlen zuhoeren szenisches-spiel vortragen anlaute handschrift schreibprozess erzaehlung-schreiben beschreiben brief kreatives-schreiben digital-schreiben rechtschreibstrategien grossschreibung doppelkonsonant-dehnung woerterbuch satzzeichen s-laute lesen-lernen vorlesen lesestrategien literarisches-lernen literarisches-gespraech handlungs-produktionsorientiert bilderbuch erstleseliteratur kinderbuch realistische-kinderliteratur maerchen fabeln-sagen gedichte comics sachtexte medien nomen satzarten verben adjektive wortfamilien pronomen kleine-wortarten satzglieder satzgefuege sprachvielfalt",
    "sachunterricht": "pflanzen-wachstum fotosynthese fruehblueher baeume tiere-winter voegel haustiere wiese insekten-bienen schmetterlinge wald tierspuren gewaesser teich-see bach-fluss meer-kueste gewaesser-erkunden saeugetiere-am-wasser wasservoegel amphibien fische kleintiere-im-wasser wasserpflanzen nahrungskette landwirtschaft nutzpflanzen koerper-sinne zaehne ernaehrung trinken obst-gemuese saison-region getreide-brot milch kochen mein-koerper erste-hilfe skelett-bewegung pubertaet experimentieren steine wetter wasser luft schwimmen-sinken magnetismus stoffe schall licht-schatten muell lebensmittel-wertschaetzen sonnensystem sternenhimmel feuer strom energie hebel schulweg plaene-karten fahrrad kompass deutschland bundesland-he bundesland-th bundesland-lsa zeit-kalender lebensgeschichte frueher-heute ortsgeschichte erfindungen bionik klassengemeinschaft kinderrechte berufe hilfe-institutionen konsum-werbung nachhaltigkeit vielfalt demokratie medien-nutzung internet",
}


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"<em>\1</em>", t)
    t = re.sub(r"`(.+?)`", r"<code>\1</code>", t)
    t = re.sub(r"(?<!\[)\[([^\[\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r"(?<!\[)\[([^\[\]]+)\]\((#/thema/[a-z]+/[a-z0-9-]+)\)", r'<a class="thema-link" href="\2">\1</a>', t)
    t = re.sub(r"\[\[art ([^\]|]+)(?:\|([^\]]+))?\]\]", art_link, t)
    t = re.sub(r"\[\[ohne Beleg\]\]", '<span class="ohnebeleg" data-tip="Im Fachbuch nicht belegt">ohne Beleg</span>', t)
    t = re.sub(r"\[\[(" + "|".join(["lkb", "mat"] + [k for k in _werke() if k not in ("lkb", "lkbm")]) + r")\s+([^\]]+)\]\]", quelle, t)
    t = re.sub(r"\[\[((?:" + "|".join(REIHEN) + r")(?:-\d{4})?-\d+)\s+([^\]]+)\]\]", heft_quelle, t)
    return t


@functools.lru_cache(maxsize=1)
def _hefte():
    """Kopf und Beiträge aller Hefte (zeitschriften/*.md) für Heft-Belege [[gsm-2024-1 9]]."""
    out = {}
    for pfad in (ROOT / "zeitschriften").glob("*.md"):
        kopf, rest = frontmatter(pfad.read_text(encoding="utf-8"), pfad.name)
        art = []
        for block in re.split(r"^## ", rest, flags=re.M)[1:]:
            zeilen = block.strip().split("\n"); teile = [x.strip() for x in zeilen[0].split("|")]
            them = next((liste(z[7:]) for z in zeilen if z.startswith("themen:")), [])
            art.append({"titel": teile[0], "seite": int(teile[1]), "themen": them, "autor": next((z[6:].strip() for z in zeilen if z.startswith("autor:")), "")})
        art.sort(key=lambda a: a["seite"])
        out[pfad.stem] = {"kopf": kopf, "artikel": art}
    return out


@functools.lru_cache(maxsize=None)
def _blaetter(hid):
    """Begleitmaterial eines Hefts: {"16": [[Nr., Titel, Datei, Seiten, Bytes], …]}"""
    p = ROOT / "heftmaterial" / f"{hid}.json"
    return {s: b["m"] for s, b in json.loads(p.read_text(encoding="utf-8")).items()} if p.exists() else {}


def blatt_finden(hid, ref):
    """„16:gluehlampe“ / „16:kartei#5“ / „16:*“ → (S. des Beitrags, Datei oder „*“, PDF-Seite, Titel) oder Fehlertext."""
    m = re.fullmatch(r"(\d+):([\w-]+|\*)(?:#(\d+))?", ref)
    if not m: return "Material-Beleg braucht das Blatt: [[gs-110 16:gluehlampe]], mit PDF-Seite 16:gluehlampe#2, alle Blätter 16:*"
    s, wort, seite = m.group(1), m.group(2), int(m.group(3) or 1)
    l = _blaetter(hid).get(s)
    if not l: return f"kein Material zu einem Beitrag auf S. {s}"
    if wort == "*": return s, "*", 1, ""
    t = [b for b in l if wort in b[2]]
    if len(t) != 1: return f"„{wort}“ passt auf {len(t)} Blätter"
    if seite > (t[0][3] or 1): return f"„{t[0][1]}“ hat nur {t[0][3]} S."
    return s, t[0][2], seite, t[0][1]


def heft_quelle(m):
    """[[gsm-2024-1 9]] / [[gsm-2024-1 9–10]] = gedruckte Seite eines Zeitschriftenhefts. Öffnet das Heft im Leser
    (js/app.js buchOeffne → zsOeffne); der Beitrag muss dem Thema zugeordnet sein (themen:), damit er unter „Quellen“ steht."""
    hid, ref = m.group(1), m.group(2).strip()
    h = _hefte().get(hid)
    s = int(re.match(r"\d+", ref).group(0)) if re.match(r"\d+", ref) else 0
    if not h:
        FEHLER.append(f"{AKTUELL.get('id', '?')}: [[{hid} {ref}]] – Heft unbekannt"); return ""
    a = ([x for x in h["artikel"] if x["seite"] <= s] or [None])[-1]
    if not a:
        FEHLER.append(f"{AKTUELL.get('id', '?')}: [[{hid} {ref}]] – Seite vor dem ersten Beitrag"); return ""
    if AKTUELL.get("id") and AKTUELL["id"] not in a["themen"]:
        FEHLER.append(f"{AKTUELL['id']}: [[{hid} {ref}]] – Beitrag „{a['titel'][:40]}“ ist dem Thema nicht zugeordnet (themen:)")
    k = h["kopf"]; reihe = REIHEN.get(k.get("reihe", ""), ("Heft",))[0]
    nur = bool(k.get("nur"))      # nur das Begleitmaterial vorhanden: Beleg ist ein Blatt daraus, [[gs-110 16:gluehlampe]]
    if nur and not a.get("autor"):
        FEHLER.append(f"{AKTUELL.get('id', '?')}: [[{hid} {ref}]] – „{a['titel'][:40]}“ braucht als Beleg eine Zeile „autor:“ (APA)")
    if nur:
        b = blatt_finden(hid, ref)
        if isinstance(b, str):
            FEHLER.append(f"{AKTUELL.get('id', '?')}: [[{hid} {ref}]] – {b}"); return ""
        seite, datei, pdf, titel = b
        tip = f"{reihe} {k.get('heftnr') or k.get('nr', '')}, Material zu „{a['titel']}“\n" + (f"öffnet das Blatt „{titel.strip('„“”')}“" if titel else "öffnet die Liste aller Blätter")
        return f'<a class="quelle" href="#" data-buch="{hid}|{seite}:{datei}{f"#{pdf}" if pdf > 1 else ""}" data-tip="{html.escape(tip)}">Material</a>'
    tip = f"{reihe} {k.get('heftnr') or k.get('nr', '')} · S. {ref}\n„{a['titel']}“\nöffnet das Heft auf S. {s}"
    return f'<a class="quelle" href="#" data-buch="{hid}|{s}" data-tip="{html.escape(tip)}">S. {ref}</a>'


@functools.lru_cache(maxsize=1)
def _arten_namen():
    idx = {}
    for a in baue_arten("tpw", still=True):
        for n in [a["name"], *a["alias"]]:
            idx[n.lower()] = a
    return idx


def art_link(m):
    """[[art Biber]] oder [[art Biber|Bibern]] -> Link, der den Steckbrief im Arten-Browser öffnet."""
    name, text = m.group(1).strip(), (m.group(2) or m.group(1)).strip()
    a = _arten_namen().get(name.lower())
    if not a:
        FEHLER.append(f"{AKTUELL.get('id', '?')}: [[art {name}]] – Art unbekannt"); return html.escape(text)
    ziel = "meer-kueste" if a["lr"] == ["M"] else "gewaesser"
    return f'<a class="art-link" href="#/thema/sachunterricht/{ziel}?art={a["id"]}" data-art="{a["id"]}">{html.escape(text)}</a>'


@functools.lru_cache(maxsize=1)
def _werke():
    try:
        return {b["id"]: b for b in json.load(open(ROOT / "daten" / "literatur.json", encoding="utf-8"))}
    except OSError:
        return {}


LINK_SVG = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'


def quelle(m):
    """[[lkb 23]] / [[wf 12–13]] = Buch S., [[mat 1.2]] = Material im Materialband, [[mat wkk:1]] = Material eines anderen Werks."""
    art, ref = m.group(1), m.group(2).strip()
    werke = _werke()
    for w in werke.values():   # Angaben für den Knopf „Quellen“ (APA) – Details: tools/quellen_pruefen.py
        if not w.get("apa"):
            FEHLER.append(f"literatur.json {w['id']}: Feld „apa“ fehlt (Quellen-Knopf, siehe plan/FACHBUCH_VORGEHEN.md)")
    if art == "mat":
        if ":" in ref:
            wid, nr = ref.split(":", 1)
            return f'<a class="quelle" href="#" data-buch="{wid}|{wid}:{nr}" data-tip="{html.escape(werke.get(wid, {}).get("kurz", wid))}">Mat. {nr}</a>'
        return f'<a class="quelle" href="#" data-buch="lkbm|{re.match(r"[\d.]+", ref).group(0)}" data-tip="Materialband">Mat. {ref}</a>'
    erste = re.match(r"\d+", ref).group(0)
    w = werke.get(art, {})
    name = "Handbuch" if art == "lkb" else w.get("kurz", art)
    if w.get("web"):
        dom = re.sub(r"^https?://(www\.)?([^/]+).*$", r"\2", w.get("pdf", ""))
        tip = f"{name}\nöffnet {'das PDF' if w.get('leser') or w.get('kopie') else 'die Webseite'} ({dom})" if dom else name
        return f'<a class="quelle web" href="#" data-buch="{art}|{erste}" data-tip="{html.escape(tip)}">{LINK_SVG}</a>'
    pdf = w.get("pdf", "")
    if w.get("kopie"):   # mit Code im Leser auf der Seite, sonst als Online-PDF
        ziel = f"öffnet das PDF auf S. {erste}"
    elif pdf.startswith("http"):
        ziel = "öffnet das Online-PDF"
    elif pdf or w.get("drive"):
        ziel = f"öffnet das PDF auf S. {erste}"
    else:
        ziel = "Buch (kein PDF hinterlegt)"
    tip = f"{name} · S. {ref}\n{ziel}"
    return f'<a class="quelle" href="#" data-buch="{art}|{erste}" data-tip="{html.escape(tip)}">S. {ref}</a>'


def rezept_daten(kopf, zeilen):
    """:::rezept Name [[mat mog:11]] [[mat mfj:31]] + Felder portionen, herd, jahreszeit, gruppe, zeit."""
    m = re.match(r"^(.*?)\s*((?:\[\[.+?\]\]\s*)*)$", kopf)
    name, belege = m.group(1).strip(), re.findall(r"\[\[mat\s+([a-z]+):([^\]\s]+)\]\]", m.group(2))
    if not belege:
        return None
    r = {"name": name, "quellen": [f"{w}:{n}" for w, n in belege], "gruppe": "", "portionen": "", "herd": "", "jahreszeit": "", "zeit": ""}
    for z in zeilen:
        mz = re.match(r"^(portionen|herd|jahreszeit|gruppe|zeit):\s*(.*)$", z.strip())
        if mz:
            r[mz.group(1)] = mz.group(2).strip()
        elif z.strip():
            FEHLER.append(f"{AKTUELL.get('id', '?')}: Rezept „{name}“: unbekannte Zeile {z.strip()[:30]}")
    if r["gruppe"] and r["gruppe"] not in REZEPT_GRUPPEN:
        FEHLER.append(f"{AKTUELL.get('id', '?')}: Rezept „{name}“: unbekannte Gruppe {r['gruppe']}")
    return r


def rezept_schluessel(name):
    n = name.lower().replace("der jahreszeit", "").replace("der saison", "")
    return re.sub(r"[^a-zäöüß]", "", n)


HERD_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M8 5v1.5M12 4v2.5M16 5v1.5"/></svg>'
PORTION_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="7"/><path d="M12 6v-2M3 13h2M19 13h2"/></svg>'


def rezept_karte(r, themen=None):
    erste = r["quellen"][0]; wid = erste.split(":")[0]
    werke = _werke()
    chips = []
    if r.get("herd") and r["herd"].lower() not in ("nein", "ohne", "ohne herd"):
        chips.append(f'<span class="rz-chip rz-herd">{HERD_SVG}{html.escape(r["herd"])}</span>')
    if r.get("gruppe") and themen is not None:
        chips.insert(0, f'<span class="rz-chip">{html.escape(r["gruppe"])}</span>')
    if r.get("portionen"):
        chips.append(f'<span class="rz-chip">{PORTION_SVG}{html.escape(r["portionen"])}</span>')
    if r.get("zeit"):
        chips.append(f'<span class="rz-chip">{html.escape(r["zeit"])}</span>')
    quellen = "".join(f'<a class="quelle" href="#" data-buch="{q.split(":")[0]}|{q}" data-tip="{html.escape(werke.get(q.split(":")[0], {}).get("titel", ""))}">{html.escape(werke.get(q.split(":")[0], {}).get("kurz", q))}</a>' for q in r["quellen"])
    th = ""
    if themen:
        th = "".join(f'<a class="rz-thema" href="#/thema/{f}/{t}">{html.escape(n)}</a>' for f, t, n in themen)
    jz = f'<small>{html.escape(r["jahreszeit"])}</small>' if r.get("jahreszeit") else ""
    ohne = ' data-ohne="1"' if r.get("herd", "").lower() in ("nein", "ohne", "ohne herd") else ""
    return (f'<div class="rezept" data-buch="{wid}|{erste}" data-gruppe="{html.escape(r.get("gruppe", ""))}"{ohne}>'
            f'<b>{html.escape(r["name"])}</b>{jz}{f"<div class=rz-chips>{chr(10).join(chips)}</div>" if chips else ""}'
            f'<div class="rz-quellen">{quellen}{th}</div></div>')


def rezept_raster(paare):
    """Ein durchgehendes Raster (keine Zwischenüberschriften je Gruppe – sonst viele halbleere Zeilen)."""
    return '<div class="rezept-raster">' + "".join(h for _, h in paare) + "</div>"


def _rezept_raster_alt(paare):
    reihenfolge = []
    for g, h in paare:
        if g not in [x[0] for x in reihenfolge]:
            reihenfolge.append((g, []))
        [x for x in reihenfolge if x[0] == g][0][1].append(h)
    out = ""
    for g, hs in reihenfolge:
        if g and len(reihenfolge) > 1:
            out += f'<h4 class="steck-gruppe">{html.escape(g)}</h4>'
        out += '<div class="rezept-raster">' + "".join(hs) + "</div>"
    return out


def rezept_uebersicht():
    """Alle Rezepte des Portals, gleiche Namen zusammengeführt, nach Gruppe geordnet, mit Filtern."""
    sammlung = {}
    for r in REZEPTE:
        k = rezept_schluessel(r["name"])
        if k not in sammlung:
            sammlung[k] = dict(r, quellen=list(r["quellen"]), themen=[])
        else:
            for q in r["quellen"]:
                if q not in sammlung[k]["quellen"]:
                    sammlung[k]["quellen"].append(q)
            for f in ("herd", "portionen", "jahreszeit", "zeit", "gruppe"):
                sammlung[k][f] = sammlung[k][f] or r[f]
        t = (r["fach"], r["thema"], r["titelThema"])
        if r["thema"] and t not in sammlung[k]["themen"]:
            sammlung[k]["themen"].append(t)
    liste_ = sorted(sammlung.values(), key=lambda r: (REZEPT_GRUPPEN.index(r["gruppe"]) if r["gruppe"] in REZEPT_GRUPPEN else 99, r["name"].lower()))
    gruppen = [g for g in REZEPT_GRUPPEN if any(r["gruppe"] == g for r in liste_)]
    filter_ = ('<div class="rezept-filter"><button class="rz-f" data-f="ohne">ohne Herd</button>'
               + "".join(f'<button class="rz-f" data-f="g:{html.escape(g)}">{html.escape(g)}</button>' for g in gruppen) + "</div>")
    karten = rezept_raster([(r["gruppe"], rezept_karte(r, [t for t in r["themen"] if t[1] != "kochen"] or [])) for r in liste_])
    return filter_ + karten, liste_
QUELLE_RE = re.compile(r'(?:\s*[,;]|\s+und)?\s?<a class="quelle" href="#" data-buch="([^"|]+)\|([^"]+)"[^>]*>(?!Mat\.)[^<]*</a>')
TEXT_TEILE = ("<p>", "<ul>", "<ol>", '<div class="merke">', '<table class="tab">', '<figure class="bild')


BELEG_NR = [0]
HEFT_ID = re.compile(r"^(?:" + "|".join(["gsm", "gm", "gd", "gs", "fm", "pg", "kk", "htw", "gsz", "bp"]) + r")(?:-\d{4})?-\d+$")   # Zeitschriftenheft (gsm-2024-1, gm-81) statt Buch-Kürzel
LI_RE = re.compile(r"<li>(.*?)</li>", re.S)


ABSCHNITT_KEY = [None]
KARTEN_ABSCHNITTE = ("fehler", "differenzierung")   # Listenpunkte werden in der App zu Karten (js/app.js themaListen)
EINTRAG_ABSCHNITTE = ("spiele", "ideen", "versuche")   # Aufzählungen aus einzelnen Spielen/Ideen: Angabe direkt am Eintrag (js/app.js eintraegeAnklickbar)
OBEN_MAX = 4   # mehr verschiedene Angaben in einem Abschnitt → Angaben bleiben klein am jeweiligen Absatz


def belege_oben(out):
    """Seitenangaben nicht hinter jeder Aussage: je Abschnitt (bis zur nächsten Zwischenüberschrift) sammeln
    und einmal klein hinter die Überschrift setzen; vor der ersten Überschrift oben rechts. „ohne Beleg“ bleibt im Text.
    Jede gesammelte Angabe merkt sich (data-ziele), aus welchem Absatz bzw. Listenpunkt sie stammt – beim Überfahren
    wird diese Stelle markiert.
    Ausnahmen: In Karten-Abschnitten (typische Fehler, Differenzierung) steht die Angabe klein auf der Karte selbst,
    bei Spielen, Unterrichtsideen und Versuchen am jeweiligen Listenpunkt (bei Versuchen nur mit fettem Titel, sonst ist es ein Arbeitsschritt);
    hat ein Abschnitt mehr als OBEN_MAX verschiedene Angaben, bleibt jede klein am Ende ihres Absatzes bzw. Listenpunkts."""
    segs, akt = [], [None, []]
    for i, h in enumerate(out):
        if h.startswith("<h4>"):
            segs.append(akt); akt = [i, []]
        akt[1].append(i)
    segs.append(akt)
    oben = None

    def neue_id():
        BELEG_NR[0] += 1
        return f"b{BELEG_NR[0]}"

    def anker(m):
        return re.sub(r'^(?:\s*[,;]|\s+und)?\s*', '', m.group(0))

    def zerlege(inhalt):
        """Text eines Absatzes/Listenpunkts ohne Seitenangaben + Zuordnung Angabe → Satz-ID.
        Stehen Angaben an mehreren Stellen, wird der Text vor jeder Angabe (seit der vorigen) als <span data-b> markiert,
        damit beim Überfahren genau diese Aussage hervorgehoben wird. Sonst (nur am Ende) gilt der ganze Absatz (None)."""
        ms = list(QUELLE_RE.finditer(inhalt))
        gruppen = []
        for m in ms:
            if gruppen and not inhalt[gruppen[-1][-1].end():m.start()].strip():
                gruppen[-1].append(m)
            else:
                gruppen.append([m])
        if len(gruppen) < 2:
            return QUELLE_RE.sub("", inhalt), [(anker(m), None) for m in ms]
        teile, zuord, pos = [], [], 0
        for g in gruppen:
            seg = inhalt[pos:g[0].start()]
            vor = len(seg) - len(seg.lstrip())
            sid = None
            if seg.strip() and ausgeglichen(seg):
                sid = neue_id()
                seg = seg[:vor] + f'<span class="beleg-s" data-b="{sid}">' + seg[vor:] + "</span>"
            teile.append(seg)
            zuord += [(anker(m), sid) for m in g]
            pos = g[-1].end()
        teile.append(inhalt[pos:])
        return "".join(teile), zuord

    def am_ende(inhalt, bid):
        text, zuord = zerlege(inhalt)
        ids = {}
        for a, sid in zuord:
            l = ids.setdefault(a, [])
            if (sid or bid) not in l:
                l.append(sid or bid)
        refs = [a.replace('<a class="quelle', f'<a data-ziele="{" ".join(v)}" class="quelle', 1) for a, v in ids.items()]
        return text.rstrip() + ' <span class="quellen-am">' + " ".join(refs) + "</span>"

    karten = ABSCHNITT_KEY[0] in KARTEN_ABSCHNITTE

    def ist_eintrag(liste, inhalt):
        """Listenpunkt ist ein eigenes Spiel bzw. eine eigene Idee (kein Arbeitsschritt)."""
        if ABSCHNITT_KEY[0] not in EINTRAG_ABSCHNITTE or not liste.startswith("<ul>"):
            return False
        return ABSCHNITT_KEY[0] != "versuche" or inhalt.lstrip().startswith("<strong>")

    for kopf, idx in segs:
        gesammelt = {}   # Anker-HTML -> [ids]
        anzahl = {re.sub(r'^(?:\s*[,;]|\s+und)?\s*', '', m.group(0)) for i in idx if out[i].startswith(TEXT_TEILE) for m in QUELLE_RE.finditer(out[i])}
        einzeln = len(anzahl) > OBEN_MAX

        def merke(text, bid):
            """Angaben sammeln (für die Überschrift) und den Text mit Satz-Markierungen zurückgeben."""
            neu, zuord = zerlege(text)
            for a, sid in zuord:
                gesammelt.setdefault(a, [])
                if (sid or bid) not in gesammelt[a]:
                    gesammelt[a].append(sid or bid)
            return neu

        for i in idx:
            if not out[i].startswith(TEXT_TEILE) or not QUELLE_RE.search(out[i]):
                continue
            if out[i].startswith(("<ul>", "<ol>")):
                def li_ersatz(mm, liste=out[i]):
                    inhalt = mm.group(1)
                    if not QUELLE_RE.search(inhalt):
                        return mm.group(0)
                    bid = neue_id()
                    if karten or einzeln or ist_eintrag(liste, inhalt):
                        return f'<li data-b="{bid}">' + am_ende(inhalt, bid) + "</li>"
                    return f'<li data-b="{bid}">' + merke(inhalt, bid) + "</li>"
                out[i] = LI_RE.sub(li_ersatz, out[i])
            elif einzeln and out[i].startswith("<p>") and out[i].endswith("</p>"):
                bid = neue_id()
                out[i] = f'<p data-b="{bid}">' + am_ende(out[i][3:-4], bid) + "</p>"
            else:
                bid = neue_id()
                out[i] = merke(out[i], bid)
                out[i] = re.sub(r"^<(\w+)", lambda mm: f'<{mm.group(1)} data-b="{bid}"', out[i], count=1)
        if not gesammelt:
            continue
        def schluessel(a):
            m = QUELLE_RE.search(a); w, r = m.group(1), m.group(2)
            z = re.match(r"\d+", r if HEFT_ID.match(w) else r.split(":")[-1])
            return (bool(HEFT_ID.match(w)), w, int(z.group(0)) if z else 0)   # Bücher vor Zeitschriftenheften
        refs = " ".join(a.replace('<a class="quelle', f'<a data-ziele="{" ".join(gesammelt[a])}" class="quelle', 1)
                        for a in sorted(gesammelt, key=schluessel))
        if kopf is None:
            oben = f'<div class="quellen-oben">{refs}</div>'
        else:
            out[kopf] = out[kopf][:-5] + refs + "</h4>"
    # alle Seitenangaben einer Überschrift (eigene + gesammelte) nach Werk und Seite ordnen
    A_RE = re.compile(r'\s*<a (?:data-ziele="[^"]*" )?class="quelle[^"]*" href="#" data-buch="([^"|]+)\|([^"]+)"[^>]*>.*?</a>', re.S)
    for i, h in enumerate(out):
        if not h.startswith("<h4>"):
            continue
        anker = list(A_RE.finditer(h))
        if len(anker) < 2:
            continue
        def sk(m):
            z = re.match(r"\d+", m.group(2) if HEFT_ID.match(m.group(1)) else m.group(2).split(":")[-1])
            return (bool(HEFT_ID.match(m.group(1))), m.group(1), int(z.group(0)) if z else 0)
        rumpf = A_RE.sub("", h)[:-5]
        # in einer Gruppe: passt sie nicht mehr hinter den Titel, rutscht sie geschlossen in die nächste Zeile
        out[i] = rumpf.rstrip() + ' <span class="h-q">' + " ".join(m.group(0).strip() for m in sorted(anker, key=sk)) + "</span></h4>"
    if oben:
        out.insert(0, oben)
    # mehrere Seitenangaben desselben Werks hintereinander: „S. 154, 156–157, 160“ statt „S. 154 S. 156–157 S. 160“
    for i, h in enumerate(out):
        if 'class="quelle' in h:
            out[i] = MATERIAL_FOLGE_RE.sub(material_folge, WERK_FOLGE_RE.sub(werk_folge, h))


AUSGEGLICHEN_TAG = re.compile(r"<(/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(/?)>")
LEER_TAGS = {"br", "img", "wbr", "hr", "input"}


def ausgeglichen(seg):
    """True, wenn alle HTML-Tags im Textstück paarweise auf- und zugehen (dann darf es in ein <span>)."""
    stapel = []
    for zu, name, selbst in AUSGEGLICHEN_TAG.findall(seg):
        name = name.lower()
        if selbst or name in LEER_TAGS:
            continue
        if not zu:
            stapel.append(name)
        elif not stapel or stapel.pop() != name:
            return False
    return not stapel


WERK_A = r'<a (?:data-ziele="[^"]*" )?class="quelle" href="#" data-buch="([^"|]+)\|[^"]*"[^>]*>S\. [^<]*</a>'
WERK_FOLGE_RE = re.compile(r"(?:" + WERK_A.replace("([^\"|]+)", "[^\"|]+") + r")(?:\s*" + WERK_A.replace("([^\"|]+)", "[^\"|]+") + r")+")


MATERIAL_A = r'<a (?:data-ziele="[^"]*" )?class="quelle" href="#" data-buch="[^"]*"[^>]*>Material</a>'
MATERIAL_FOLGE_RE = re.compile(MATERIAL_A + r"(?:\s*" + MATERIAL_A + r")+")


def material_folge(m):
    """Mehrere Blätter hintereinander: „Material 1 · 2 · 3“."""
    a = re.findall(r"<a [^>]*>Material</a>", m.group(0))
    return a[0].replace(">Material<", ">Material 1<") + "".join(x.replace('class="quelle"', 'class="quelle q-f"').replace(">Material<", f">{i}<") for i, x in enumerate(a[1:], 2))


def werk_folge(m):
    teile = re.findall(WERK_A.replace("([^\"|]+)", "(?:[^\"|]+)"), m.group(0))
    anker = re.findall(r'<a [^>]*>[^<]*</a>', m.group(0))
    werk = lambda a: re.search(r'data-buch="([^"|]+)\|', a).group(1)
    neu, vorher = [], None
    for a in anker:
        if vorher is not None and werk(a) == vorher:
            a = a.replace('class="quelle"', 'class="quelle q-f"', 1)
            a = re.sub(r">S\. ", ">", a, count=1)
            neu.append(a)
        else:
            neu.append((" " if neu else "") + a)
        vorher = werk(a)
    return "".join(neu)


STECK_AKT = []
STECK_ALLE = []
SPIEL_FELDER = ("bild", "kurz", "dauer", "gruppe", "material", "blatt")


MONATE = ["januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"]


def pflanzenfinder(zeilen):
    """:::pflanzenfinder … ::: – Pflanzentabellen (### Gruppe [[beleg]], Einleitung, Tabelle | Pflanze | Pollen | Nektar |
    Blütezeit | Licht | Topf | Hinweis |, „Hinweis zu * (Name): …“) als Daten für js/pflanzenfinder.js.
    Inhalt bleibt wörtlich; nur Blütezeit, Licht und Punkte werden zusätzlich maschinenlesbar abgelegt."""
    gruppen, pflanzen, g, text = [], [], None, []
    fuss = {}
    for z in zeilen:
        z = z.strip()
        if z.startswith("### "):
            m = re.match(r"^### (.*?)\s*((?:\[\[.+?\]\]\s*)*)$", z)
            g = {"t": m.group(1).strip(), "beleg": inline(m.group(2).strip()), "intro": ""}
            gruppen.append(g); text = []; continue
        if z.startswith("|"):
            if g is not None and text:
                g["intro"] = inline(" ".join(text)); text = []
            zellen = [x.strip() for x in z.strip("|").split("|")]
            if zellen[0] in ("Pflanze",) or re.match(r"^[\s:-]+$", zellen[0]):
                continue
            if len(zellen) != 7:
                FEHLER.append(f"Pflanzenfinder: Zeile mit {len(zellen)} Spalten: {z[:60]}"); continue
            name_l, pol, nek, bl, licht, topf, hinw = zellen
            mn = re.match(r"^\*\*(.+?)\*\*\s*(?:\*(.+?)\*)?\s*$", name_l)
            if not mn:
                FEHLER.append(f"Pflanzenfinder: Name nicht lesbar: {name_l}"); continue
            mb = re.findall(r"(" + "|".join(MONATE) + r")", bl.lower())
            if not mb:
                FEHLER.append(f"Pflanzenfinder: Blütezeit nicht lesbar: {bl}"); continue
            stern = hinw.rstrip().endswith("*")
            basis = hinw.rstrip().rstrip("*").rstrip()
            sp = ""
            ms = re.search(r"\s*Spezialisten:\s*(.+?)\.?\s*$", basis)
            if ms:
                sp, basis = ms.group(1), basis[:ms.start()].rstrip()
            pflanzen.append({"n": mn.group(1), "l": mn.group(2) or "", "g": len(gruppen) - 1,
                             "p": pol.count("●"), "k": nek.count("●"),
                             "b": [MONATE.index(mb[0]) + 1, MONATE.index(mb[-1]) + 1], "bt": bl,
                             "li": [int(w in [x.strip() for x in licht.split(",")]) for w in ("Sonne", "Halbschatten", "Schatten")],
                             "t": int(topf == "ja"),
                             "h": inline(basis),
                             "sp": [x.strip() for x in re.split(r",\s*", sp) if x.strip()], "stern": int(stern)})
            continue
        mf = re.match(r"^Hinweis zu \* \((.+?)\):\s*(.+)$", z)
        if mf:
            fuss[mf.group(1).strip()] = inline(mf.group(2)); continue
        if z and g is not None:
            text.append(z)
    if g is not None and text and not g["intro"]:
        g["intro"] = inline(" ".join(text))
    for pf in pflanzen:
        if pf["stern"]:
            name_kurz = re.sub(r"^\(.*?\)\s*", "", pf["n"])
            f = next((v for k, v in fuss.items() if re.sub(r"^\(.*?\)\s*", "", k) == name_kurz or k == pf["n"]), "")
            if not f:
                FEHLER.append(f"Pflanzenfinder: Hinweis zu * fehlt für {pf['n']}")
            pf["fuss"] = f
        del pf["stern"]
    js_ = json.dumps({"gruppen": gruppen, "pflanzen": pflanzen}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'<div class="pflanzenfinder"><script type="application/json">{js_}</script></div>'


def spiel_karte(kopf, zeilen):
    """:::spiel id | Titel [[hne 1–2]] – Felder (bild, kurz, dauer, gruppe, material, blatt …), danach Markdown mit ### Ziel, ### Ablauf …
    Raster-Karte mit Bild; der ganze Inhalt steckt in einem <template> und öffnet als Pop-up (js/app.js, spielAuf)."""
    m = re.match(r"^([a-z0-9-]+)\s*\|\s*(.*?)\s*((?:\[\[.+?\]\]\s*)*)$", kopf)
    if not m:
        FEHLER.append(f"{AKTUELL.get('id', '?')}: Spiel-Kopf ungültig: {kopf[:40]}"); return ""
    sid, titel, belege = m.group(1), m.group(2), m.group(3).strip()
    f, blatt, rumpf, im_kopf = {}, [], [], True
    for z in zeilen:
        mz = re.match(r"^(\w+):\s*(.*)$", z.strip()) if im_kopf else None
        if mz and mz.group(1) in SPIEL_FELDER:
            if mz.group(1) == "blatt":
                t = [x.strip() for x in mz.group(2).split("|")]
                try: blatt.append({"name": t[0], "typ": t[1], "d": json.loads(t[2]) if len(t) > 2 and t[2] else {}})
                except Exception: FEHLER.append(f"{AKTUELL.get('id', '?')}: Spiel {sid}: blatt-Zeile ungültig")
            else: f[mz.group(1)] = mz.group(2).strip()
            continue
        im_kopf = False; rumpf.append(z)
    chips = "".join(f'<span class="sp-chip sp-{k}">{html.escape(f[k])}</span>' for k in ("dauer", "gruppe", "material") if f.get(k))
    bild = f'<img src="bilder/{html.escape(f["bild"])}" alt="" loading="lazy">' if f.get("bild") else ""
    inhalt, _ = md("\n".join(rumpf))
    knoepfe = "".join(f'<button class="knopf sp-blatt" data-baustein="{html.escape(json.dumps({"typ": b["typ"], "d": b["d"]}, ensure_ascii=False))}">{html.escape(b["name"])}</button>' for b in blatt)
    detail = (f'<div class="sp-kopf">{bild}<div><h3>{html.escape(titel)}{inline(belege)}</h3><p class="sp-kurz">{inline(f.get("kurz", ""))}</p>'
              f'<div class="sp-chips">{chips}</div>{f"<div class=sp-knoepfe>{knoepfe}</div>" if knoepfe else ""}</div></div><div class="sp-inhalt">{inhalt}</div>')
    return (f'<button class="spiel" data-spiel="{sid}">{bild}<span class="sp-text"><b>{html.escape(titel)}</b>'
            f'<small>{inline(f.get("kurz", ""))}</small><span class="sp-chips">{chips}</span></span>'
            f'<template>{detail}</template></button>')


def md(text):
    """Kleines Markdown: Absätze, Listen, Zwischenüberschriften, Merkkästen, Bilder."""
    out, liste, para = [], None, []

    def flush_para():
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para.clear()

    def flush_liste():
        nonlocal liste
        if liste:
            tag, items = liste
            out.append(f"<{tag}>" + "".join(f"<li>{inline(i)}</li>" for i in items) + f"</{tag}>")
            liste = None

    bilder = []
    tabelle = []
    steck_puffer = []   # [(gruppe, html)] aufeinanderfolgende Steckbriefe
    steck_zeilen = None
    browser = [False]   # Abschnitt hat einen Arten-Browser: Steckbriefe erscheinen dort statt im Raster
    rezept_puffer = []  # [(gruppe, html)] aufeinanderfolgende Rezeptkarten
    nur_register = [False]
    rezept_zeilen = None
    spiel_zeilen = None
    spiel_puffer = []
    pf_zeilen = None

    def flush_spiel():
        if spiel_puffer:
            out.append('<div class="spiel-raster">' + "".join(spiel_puffer) + "</div>"); spiel_puffer.clear()

    def rezept(kopf, zeilen):
        r = rezept_daten(kopf, zeilen)
        if not r:
            FEHLER.append(f"{AKTUELL.get('id', '?')}: Rezept ohne Material-Verweis: {kopf[:40]}"); return
        r.update({"thema": AKTUELL.get("id", ""), "fach": AKTUELL.get("fach", ""), "titelThema": AKTUELL.get("titel", "")})
        REZEPTE.append(r)
        if not nur_register[0]:   # nach :::rezeptuebersicht nur registrieren (stehen schon in der Übersicht)
            rezept_puffer.append((r["gruppe"], rezept_karte(r)))

    def flush_rezept():
        if not rezept_puffer:
            return
        out.append(rezept_raster(rezept_puffer)); rezept_puffer.clear()

    def steckbrief(kopf, zeilen):
        m = re.match(r"^(.*?)\s*((?:\[\[.+?\]\]\s*)*)$", kopf)
        name, beleg = m.group(1).strip(), m.group(2).strip()
        bild = gruppe = art = latein = bildtitel = foto = foto_url = ""
        daten, absatz = [], ""
        for z in zeilen:
            mz = re.match(r"^([^:]{1,40}):\s*(.*)$", z.strip())
            if not mz:
                continue
            k, v = mz.group(1).strip(), mz.group(2).strip()
            if k == "bild": bild = v
            elif k == "gruppe": gruppe = v
            elif k == "Text": absatz = v
            elif k == "Art": art = v
            elif k == "Latein": latein = v
            elif k == "bildtitel": bildtitel = v
            elif k == "foto": foto, _, foto_url = (x.strip() for x in v.partition("|"))   # Nachweis: „Urheber, Lizenz, Fundort | Adresse“
            elif v: daten.append((k, v))
        img = kl = ""
        for i, b_ in enumerate([x.strip() for x in bild.split(",") if x.strip()]):
            stamm = b_.rsplit("/", 1)[-1].rsplit(".", 1)[0]
            if stamm.endswith("-blatt"):
                bt = name + " – Blätter und Früchte"
            elif i and stamm.replace("-", "") not in name.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss").replace(" ", ""):
                bt = stamm.replace("-", " ").capitalize()
            elif len(bild.split(",")) > 1 and stamm.replace("-", "") != name.lower().replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss").replace(" ", ""):
                bt = stamm.replace("-", " ").capitalize()
            else:
                bt = bildtitel if i == 0 and bildtitel else name
            bilder.append({"titel": bt, "src": "bilder/" + b_})
            img += f'<img class="steck-bild" src="bilder/{html.escape(b_)}" alt="{html.escape(name)}" loading="lazy">'
            if i == 0:
                kl = f'<img class="steck-klein" src="bilder/{html.escape(b_)}" alt="{html.escape(name)}" loading="lazy">'
        if img.count("<img") > 1:
            img = f'<div class="steck-bilder">{img}</div>'
        dl = "<dl>" + "".join(f"<dt>{html.escape(k)}</dt><dd>{inline(v)}</dd>" for k, v in daten) + "</dl>" if daten else ""
        p_ = f"<p>{inline(absatz)}</p>" if absatz else ""
        kopf_h = ((f'<span class="steck-art">{html.escape(art)}</span>' if art else "") + f'<b>{inline(name)}</b>'
                  + (f'<i class="steck-latein">{html.escape(latein)}</i>' if latein else ""))
        h = (f'<details class="steckbrief"><summary>{kl}<span class="steck-kopf">{kopf_h}</span>{inline(beleg)}</summary>'
             f'<div class="steck-inhalt"><div class="steck-schild">Steckbrief</div>{dl}<div class="steck-unten">{img}{p_}</div></div></details>')
        belege = re.findall(r"\[\[(\w+) ([^\]]+)\]\]", beleg)
        def beleg_kurz(wid, ref):   # Webquelle ohne Seite und nur mit der Stelle: „BZfE: Tempeh in der Küche“ → „BZfE“
            w_ = _werke().get(wid, {})
            k_ = w_.get("kurz", wid)
            return k_.split(": ")[0] if w_.get("web") else f"{k_} S. {ref}"
        # mit Webquellen alle Belege nennen, sonst wie bisher nur den ersten
        quelle_k = " · ".join(dict.fromkeys(beleg_kurz(*x) for x in (belege if any(_werke().get(w_, {}).get("web") for w_, _ in belege) else belege[:1])))
        # id schon hier (wie unten beim Thema), damit der Mini-Browser auf der Themenseite dieselben ids nutzt wie das Arbeitsblatt
        _sl = lambda t_: re.sub(r"[^a-z0-9]+", "-", t_.lower().translate(str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss"}))).strip("-")
        tid_ = AKTUELL.get("id", "")
        sid = f"{tid_}-" + _sl(name)
        if sid in {x["id"] for x in STECK_AKT}:
            sid = f"{tid_}-" + _sl(art + " " + name)
        masse = [list(webp_groesse(ROOT / "bilder" / x.strip())) for x in bild.split(",") if x.strip()]
        STECK_AKT.append({"id": sid, "masse": masse, "name": name, "art": art, "latein": latein, "gruppe": gruppe,
                          "bilder": [x.strip() for x in bild.split(",") if x.strip()],
                          "felder": [[k, re.sub(r"\s*\[\[[^\]]*\]\]", "", v)] for k, v in daten], "text": re.sub(r"\s*\[\[[^\]]*\]\]", "", absatz), **({"fotos": [foto]} if foto else {}),
                          "quelle": quelle_k, "url_": foto_url})   # url_: nur für den Arten-Browser, siehe unten
        steck_puffer.append((gruppe, h, {"id": sid, "name": name, "art": art, "latein": latein, "gruppe": gruppe,
            "bilder": [{"src": "bilder/" + x.strip(), "titel": (bildtitel if i == 0 and bildtitel else ""), "b": m_[0], "h": m_[1], **({"foto": foto, "url": foto_url} if foto and i == 0 else {})}
                       for i, (x, m_) in enumerate(zip([x for x in bild.split(",") if x.strip()], masse))],
            "felder": [[k, inline(v)] for k, v in daten], "text": inline(absatz), "beleg": inline(beleg)}))

    def flush_steck():
        """Freie Steckbriefe (aus Broschüren/Fibeln) als schlanker Mini-Browser statt als Kartenraster.
        Mit Arten-Browser im Abschnitt landen sie dort (Fibel-Steckbriefe)."""
        if not steck_puffer:
            return
        if browser[0]:
            steck_puffer.clear(); return
        daten_ = [x[2] for x in steck_puffer]
        js_ = json.dumps(daten_, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
        out.append(f'<div class="artenbrowser frei" data-werk="frei" data-thema="{html.escape(AKTUELL.get("id", ""))}">'
                   f'<script type="application/json">{js_}</script></div>')
        steck_puffer.clear()

    def flush_tabelle():
        if not tabelle:
            return
        zeilen = [[inline(z.strip()) for z in re.split(r"\|(?![^\[]*\]\])", r.strip().strip("|"))] for r in tabelle if not re.match(r"^\|[\s:|-]+\|$", r.strip())]
        kopf = zeilen[0]
        out.append('<table class="tab"><thead><tr>' + "".join(f"<th>{z}</th>" for z in kopf) + "</tr></thead><tbody>" +
                   "".join("<tr>" + "".join(f"<td>{z}</td>" for z in r) + "</tr>" for r in zeilen[1:]) + "</tbody></table>")
        tabelle.clear()

    for raw in text.split("\n"):
        line = raw.rstrip()
        s = line.strip()
        if pf_zeilen is not None:
            if s == ":::":
                out.append(pflanzenfinder(pf_zeilen)); pf_zeilen = None
            else:
                pf_zeilen.append(line)
            continue
        if s == ":::pflanzenfinder":
            flush_para(); flush_liste(); flush_tabelle(); flush_steck()
            pf_zeilen = []; continue
        if spiel_zeilen is not None:
            if s == ":::":
                spiel_puffer.append(spiel_karte(*spiel_zeilen)); spiel_zeilen = None
            else:
                spiel_zeilen[1].append(line)
            continue
        if s.startswith(":::spiel "):
            flush_para(); flush_liste(); flush_tabelle()
            spiel_zeilen = (s[len(":::spiel "):].strip(), []); continue
        if s and spiel_puffer:
            flush_spiel()
        if steck_zeilen is not None:
            if s == ":::":
                steckbrief(*steck_zeilen); steck_zeilen = None
            else:
                steck_zeilen[1].append(s)
            continue
        if rezept_zeilen is not None:
            if s == ":::":
                rezept(*rezept_zeilen); rezept_zeilen = None
            else:
                rezept_zeilen[1].append(s)
            continue
        if s == ":::rezeptuebersicht":
            flush_para(); flush_liste(); flush_tabelle(); flush_rezept()
            out.append(REZEPT_UEBERSICHT); nur_register[0] = True; continue
        if s.startswith(":::rezept"):
            flush_para(); flush_liste(); flush_tabelle(); flush_steck()
            rezept_zeilen = (s[len(":::rezept"):].strip(), []); continue
        if s and rezept_puffer:
            flush_rezept()
        if s.startswith(":::artenbrowser"):
            flush_para(); flush_liste(); flush_tabelle(); flush_steck()
            teile = s[len(":::artenbrowser"):].split()
            werk, filt = teile[0], {k: v.replace("_", " ") for k, v in (t.split("=", 1) for t in teile[1:] if "=" in t)}  # „_“ = Leerzeichen
            for w_ in werk.split("+"):   # mehrere Bücher: das erste führt, gleiche Arten werden ein Steckbrief (js/artenbrowser.js, ergaenze)
                if w_ not in ARTEN_WERKE:
                    FEHLER.append(f"Arten-Browser: unbekanntes Werk „{w_}“")
            browser[0] = True; ARTEN_BROWSER.append(werk.split("+")[0])
            out.append(f'<div class="artenbrowser" data-werk="{html.escape(werk)}" data-thema="{html.escape(AKTUELL.get("id", ""))}" '
                       f'data-filter="{html.escape(json.dumps(filt, ensure_ascii=False))}"></div>')
            continue
        if s.startswith(":::steckbrief"):
            flush_para(); flush_liste(); flush_tabelle()
            steck_zeilen = (s[len(":::steckbrief"):].strip(), []); continue
        if s and steck_puffer:
            flush_steck()
        if s.startswith("|"):
            flush_para(); flush_liste(); tabelle.append(s); continue
        flush_tabelle()
        m_img = re.match(r"^!\[(.*?)\]\((.+?)\)$", s)
        if not s:
            flush_para(); flush_liste(); continue
        if m_img:
            flush_para(); flush_liste()
            titel_b = m_img.group(1); gross = titel_b.endswith("{ganz}"); titel_b = titel_b.replace("{ganz}", "").strip()
            bilder.append({"titel": titel_b, "src": "bilder/" + m_img.group(2)})
            # Variante zum Beschriften: gleiche Datei mit „-leer“ daneben → Umschalter in der Bildleiste statt eigenem Bild
            pfad_b = Path(m_img.group(2)); leer_b = pfad_b.with_name(pfad_b.stem + "-leer" + pfad_b.suffix)
            leer_attr = ""
            if (ROOT / "bilder" / leer_b).exists():
                bilder.append({"titel": titel_b + " – zum Beschriften", "src": "bilder/" + leer_b.as_posix()})
                leer_attr = f' data-leer="bilder/{html.escape(leer_b.as_posix())}"'
            out.append(f'<figure class="bild{" gross" if gross else ""}"{leer_attr}><img src="bilder/{html.escape(m_img.group(2))}" alt="{html.escape(titel_b)}" loading="lazy"><figcaption>{inline(titel_b)}</figcaption></figure>')
            continue
        if s.startswith("### "):
            flush_para(); flush_liste()
            out.append("<h4>" + inline(s[4:]) + "</h4>"); continue
        if s.startswith("> "):
            flush_para(); flush_liste()
            out.append('<div class="merke">' + inline(s[2:]) + "</div>"); continue
        m_ol = re.match(r"^\d+\.\s+(.*)", s)
        if s.startswith("- ") or m_ol:
            flush_para()
            tag = "ol" if m_ol else "ul"
            item = m_ol.group(1) if m_ol else s[2:]
            if liste and liste[0] == tag:
                liste[1].append(item)
            else:
                flush_liste(); liste = (tag, [item])
            continue
        if liste and raw.startswith("  "):
            liste[1][-1] += " " + s; continue
        flush_liste(); para.append(s)
    flush_para(); flush_liste(); flush_tabelle(); flush_steck(); flush_rezept(); flush_spiel()
    if spiel_zeilen is not None:
        FEHLER.append("Spiel ohne Abschluss „:::“: " + spiel_zeilen[0])
    if rezept_zeilen is not None:
        FEHLER.append("Rezept ohne Abschluss „:::“: " + rezept_zeilen[0])
    if steck_zeilen is not None:
        FEHLER.append("Steckbrief ohne Abschluss „:::“: " + steck_zeilen[0])
    belege_oben(out)
    return "".join(out), bilder


def webp_groesse(pfad):
    """Breite, Höhe einer WebP-Datei aus dem Dateikopf (ohne Bildbibliothek)."""
    try:
        d = pfad.read_bytes()[:40]
    except OSError:
        return 0, 0
    art = d[12:16]
    if art == b"VP8X":
        return 1 + int.from_bytes(d[24:27], "little"), 1 + int.from_bytes(d[27:30], "little")
    if art == b"VP8L":
        b = int.from_bytes(d[21:25], "little")
        return 1 + (b & 0x3FFF), 1 + ((b >> 14) & 0x3FFF)
    if art == b"VP8 ":
        return int.from_bytes(d[26:28], "little") & 0x3FFF, int.from_bytes(d[28:30], "little") & 0x3FFF
    return 0, 0


ARTEN_META = ("id", "art", "alias", "stichwort", "latein", "gruppe", "untergruppe", "lebensraum", "kern", "bild", "fotos", "bildtitel",
              "familie", "bluete", "stand", "monate", "cm", "kasten", "kasten2", "giftig", "frei", "haerte", "weit", "dm", "fluegel")   # fluegel: orange (Flügelfarbe bei Schmetterlingen), weit: 8.2-8.5 min Regulus (Laufzeit des Lichts in s, min, h oder J, dahinter wovon), dm: 12756 (Durchmesser in km), frei: 1,3 (Nummern der freigestellten Fotos), haerte: 2.5-3 (Mohs, statt Lebensraum bei Steinen), monate: 3-10 (zu sehen von März bis Oktober), cm: 14-16 (Größe), kasten: Art des Merkkastens, giftig: ja oder eigener Text wie „Sehr giftig“, stichwort: nur für die Suche (Oberbegriffe, Teile), alias wird als „auch: …“ gezeigt


STEIN_GRUPPEN = ("Mineralien", "Edelsteine", "Gesteine", "Fossilien", "Sternbilder", "Sonnensystem", "Sterne und Galaxien", "Raumfahrt")   # ohne Lebensraum


def baue_arten(werk, still=False):
    """inhalte/arten/<werk>/*.md -> Liste der Arten. Kleingeschriebene Schlüssel sind Metadaten,
    großgeschriebene sind Steckbrief-Felder (in dieser Reihenfolge). „Erkennen“ und „Mehr“ nur im Browser."""
    arten = []
    gl = ROOT / "inhalte" / "arten" / "gleiche-bilder.md"   # Bilder, die in mehreren Büchern stehen (tools/arten_gleiche_bilder.py)
    gleich = {b: z.split(" = ")[0] for z in (gl.read_text(encoding="utf-8").split("\n") if gl.exists() else []) for b in z.split(" = ") if b}
    for p in sorted((ROOT / "inhalte" / "arten" / werk).glob("*.md")):
        block = None
        for raw in p.read_text(encoding="utf-8").split("\n"):
            z = raw.strip()
            if z.startswith(":::steckbrief"):
                m = re.match(r"^:::steckbrief\s+(.*?)\s*\[\[" + werk + r"\s+([^\]]+)\]\]\s*$", z)
                if not m:
                    FEHLER.append(f"{p.name}: Steckbrief ohne Beleg „{z}“"); block = None; continue
                block = {"name": m.group(1), "seiten": m.group(2), "meta": {}, "felder": []}
                continue
            if block is None:
                continue
            if z == ":::":
                mt = block["meta"]
                bilder = [x.strip() for x in mt.get("bild", "").split(",") if x.strip()]
                fotos = [x.strip() for x in mt.get("fotos", "").split(";")]
                titel = [x.strip() for x in mt.get("bildtitel", "").split(";")]
                bl, frei = [], {x.strip() for x in mt.get("frei", "").split(",")}
                for i, b in enumerate(bilder):
                    br, ho = webp_groesse(ROOT / "bilder" / b)
                    if not br and not still:
                        FEHLER.append(f"{p.name}: Bild fehlt „{b}“")
                    bl.append({"src": "bilder/" + b, "titel": titel[i] if i < len(titel) else "",
                               "foto": fotos[i] if i < len(fotos) else "", "b": br, "h": ho, **({"frei": True} if str(i + 1) in frei else {})})
                    if b in gleich: bl[-1]["wie"] = gleich[b]
                felder = [[k, v] for k, v in block["felder"] if k not in ("Erkennen", "Mehr")]
                fd = dict(block["felder"])
                a = {"id": mt.get("id") or f"{werk}-" + re.sub(r"[^a-z0-9]+", "-", block["name"].lower()), "name": block["name"],
                     "art": mt.get("art", ""), "alias": [x.strip() for x in mt.get("alias", "").split(",") if x.strip()],
                     "latein": mt.get("latein", ""), "gruppe": mt.get("gruppe", ""), "untergruppe": mt.get("untergruppe", ""),
                     "lr": [x.strip() for x in mt.get("lebensraum", "").split(",") if x.strip()], "kern": mt.get("kern") == "ja",
                     "seiten": block["seiten"], "bilder": bl, "felder": felder,
                     "erkennen": [x.strip() for x in fd.get("Erkennen", "").split("·") if x.strip()], "mehr": fd.get("Mehr", ""),
                     "familie": mt.get("familie", ""), "bluete": mt.get("bluete", ""), "fertig": mt.get("stand") == "fertig"}
                if mt.get("stichwort"):
                    a["stichwort"] = [x.strip() for x in mt["stichwort"].split(",") if x.strip()]
                if mt.get("haerte") and "-" not in mt["haerte"]: mt["haerte"] += "-" + mt["haerte"]
                for k in ("monate", "cm", "haerte"):   # Zahlenpaare für Monatsleiste, Größenvergleich und Härteleiste
                    if mt.get(k):
                        try: a[k] = [float(x) if "." in x else int(x) for x in mt[k].split("-")]; assert len(a[k]) == 2
                        except (ValueError, AssertionError): FEHLER.append(f"{p.name}: {a['name']}: {k} unverständlich „{mt[k]}“")
                if mt.get("weit"):
                    m = re.match(r"^([\d.]+)(?:-([\d.]+))? (s|min|h|J)(?: (.+))?$", mt["weit"])
                    if m: a["weit"] = [float(m[1]), float(m[2] or m[1]), m[3], m[4] or ""]
                    else: FEHLER.append(f"{p.name}: {a['name']}: weit unverständlich „{mt['weit']}“")
                if mt.get("fluegel"): a["fluegel"] = mt["fluegel"]
                if mt.get("dm"): a["dm"] = float(mt["dm"])
                for k in ("kasten", "kasten2"):
                    if mt.get(k): a[k] = mt[k]
                if mt.get("giftig"): a["giftig"] = "Giftig" if mt["giftig"] == "ja" else mt["giftig"]
                if not a["gruppe"] or not a["lr"] and a["gruppe"] not in STEIN_GRUPPEN:
                    FEHLER.append(f"{p.name}: {a['name']} ohne gruppe/lebensraum")
                arten.append(a); block = None
                continue
            mm = re.match(r"^([^:]{1,30}):\s*(.*)$", z)
            if not mm:
                continue
            k, v = mm.group(1).strip(), mm.group(2).strip()
            if k in ARTEN_META:
                block["meta"][k] = v
            elif v:
                block["felder"].append((k, v))
    ids = [a["id"] for a in arten]
    for d in {i for i in ids if ids.count(i) > 1}:
        FEHLER.append(f"Arten {werk}: doppelte id {d}")
    return arten


def plain(text):
    t = re.sub(r"!\[.*?\]\(.*?\)", "", text)
    t = re.sub(r"\[\[.*?\]\]", "", t)
    t = re.sub(r"[*#>`★=]", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def frontmatter(src, pfad):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", src, re.S)
    if not m:
        FEHLER.append(f"{pfad}: Kopf fehlt"); return {}, src
    kopf = {}
    for z in m.group(1).split("\n"):
        if ":" in z:
            k, v = z.split(":", 1); kopf[k.strip()] = v.strip()
    return kopf, m.group(2)


def liste(v):
    return [x.strip() for x in v.split(",") if x.strip()] if v else []


def _schluessel(text):
    """Vergleichsschlüssel: fetter Titel bzw. Text vor dem Doppelpunkt, ohne Satzzeichen."""
    m = re.match(r"\*\*(.+?)\*\*", text)
    k = m.group(1) if m else re.split(r"[:=]", text)[0]
    return re.sub(r"[^a-zäöüß0-9 -]", "", k.lower()).strip()


def pruefe_doppelt(pfad, titel, inhalt):
    """Verhindert doppelte Inhalte: gleiche Zwischenüberschriften, gleiche Listenpunkte
    und gleiche Absätze innerhalb eines Abschnitts. Neue Inhalte immer einarbeiten, nie anhängen."""
    if titel.lower() == "aufgaben":
        return
    # Spielkarten (:::spiel … :::) sind eigenständig: jede Karte für sich prüfen
    if ":::spiel " in inhalt:
        for i, block in enumerate(re.findall(r"^:::spiel .*?^:::$", inhalt, flags=re.M | re.S)):
            pruefe_doppelt(pfad, f"{titel} (Spiel {i + 1})", block.split("\n", 1)[1].rsplit(":::", 1)[0])
        inhalt = re.sub(r"^:::spiel .*?^:::$", "", inhalt, flags=re.M | re.S)
    gesehen = {}
    # Listenpunkte werden je Karte (### …) verglichen, Zwischenüberschriften im ganzen Abschnitt
    bloecke = re.split(r"^(?=### )", inhalt, flags=re.M)
    for art, muster, teile in (("Zwischenüberschrift", r"^### (.+)$", [inhalt]), ("Punkt", r"^- (.+)$", bloecke)):
        for bi, teil in enumerate(teile):
            for z in re.findall(muster, teil, flags=re.M):
                k = (art, bi, _schluessel(z))
                if not k[2]:
                    continue
                if k in gesehen:
                    FEHLER.append(f"{pfad.name} / {titel}: {art} doppelt – „{z.strip()[:50]}“")
                gesehen[k] = True
    absaetze = [a.strip() for a in re.split(r"\n\s*\n", inhalt) if a.strip() and not a.strip().startswith(("-", "#", "|", ">"))]
    for a in {x for x in absaetze if absaetze.count(x) > 1}:
        FEHLER.append(f"{pfad.name} / {titel}: Absatz doppelt – „{a[:50]}“")


def buchRefs(v):
    """buch: lkb 23–28 | wf 12–13 | mat 1.1–1.8 | mat wkk:1  ->  [{id, text, ref, mat}]"""
    out, werke = [], _werke()
    for teil in [x.strip() for x in v.split("|") if x.strip()]:
        m = re.match(r"^(\w+)\s+(.+)$", teil)
        if not m or (m.group(1) != "mat" and m.group(1) not in werke):
            FEHLER.append(f"buch: unverständlich „{teil}“"); continue
        art, rest = m.groups()
        if art == "mat":
            for r in [x.strip() for x in rest.split(",")] if ":" in rest else [rest]:
                if ":" in r:
                    wid, nr = r.split(":", 1)
                    out.append({"id": wid, "text": nr, "ref": r, "mat": True})
                else:
                    out.append({"id": "lkbm", "text": r, "ref": re.match(r"[\d.]+", r).group(0), "mat": True})
        else:
            out.append({"id": art, "text": rest, "ref": re.match(r"\d+", rest).group(0), "mat": False})
    return out


@functools.lru_cache(maxsize=1)
def _gwb():
    """Duden Grundschulwörterbuch (js/blatt/woerter/gwb.js): Wort -> (Trennung, Artikel, Mehrzahl/Verbform, Seite)."""
    t = (ROOT / "js/blatt/woerter/gwb.js").read_text(encoding="utf-8")
    d = json.loads(t[t.index("{", t.index("AB.GWB")):t.rindex("}") + 1])
    out = {}
    for w, tr, art, form, haupt, s in d["e"]:
        if haupt == -1 and w not in out:
            out[w] = (tr, art, form, s)
    return out


WS_ART = re.compile(r"^(der|die|das)\s+(.+)$")


def wortschatz_lesen(inhalt, pfad):
    """## Wortschatz – Zeilen „- [der|die|das] Wort: Erklärung [[werk S.]]“ oder nur „- Wort“, optional gegliedert mit „### Gruppe“.
    Zusätze hinter der Erklärung: {bild: pfad/ohne/bilder.webp} (sonst passendes Bild des Themas), {mz: Mehrzahl}.
    Artikel, Silbentrennung und Mehrzahl kommen – wenn vorhanden – aus dem Duden Grundschulwörterbuch (Beleg mit S.)."""
    out, gruppe = [], ""
    gwb = _gwb()
    for z in inhalt.split("\n"):
        z = z.strip()
        if z.startswith("### "):
            gruppe = z[4:].strip(); continue
        zusaetze = " ".join(re.findall(r"\{(?:bild|mz):[^}]*\}", z))
        nackt = re.sub(r"\s*\{(?:bild|mz):[^}]*\}", "", z)
        mm = (re.match(r"^-\s*(.+?):\s+(.+)$", nackt) or re.match(r"^-\s*([^:]+?):(.+)$", nackt)
              or re.match(r"^-\s*([^:\[]+?)\s*()$", nackt))      # nur das Wort: keine belegte Erklärung
        if not mm:
            if z: FEHLER.append(f"{pfad.name}: Wortschatz-Zeile nicht lesbar: {z[:50]}")
            continue
        wort, erkl = mm.group(1).strip(), (mm.group(2).strip() + " " + zusaetze).strip()
        e = {"wort": wort}
        a = WS_ART.match(wort)
        if a:
            e["art"], e["wort"] = a.group(1), a.group(2)
        for k, v in re.findall(r"\{(bild|mz):\s*([^}]+)\}", erkl):
            e[k] = ("bilder/" + v.strip()) if k == "bild" else v.strip()
        erkl = re.sub(r"\s*\{(?:bild|mz):[^}]*\}", "", erkl).strip()
        e["erkl"] = inline(erkl)
        if gruppe:
            e["gruppe"] = gruppe
        g = gwb.get(e["wort"])
        if g:
            tr, art, form, s = g
            # anderer Artikel = anderes Wort gleicher Schreibung (der Leiter / die Leiter): dann keine Duden-Angaben
            if not (art and e.get("art") and art != e["art"] and not art.startswith(e["art"])):
                e["gwb"] = {k: v for k, v in (("t", tr), ("a", art), ("f", form), ("s", s)) if v}
        if "[[" in erkl and "ohne Beleg" not in erkl and not re.search(r'class="quelle', e["erkl"]):
            FEHLER.append(f"{pfad.name}: Wortschatz „{e['wort']}“ – Beleg nicht erkannt")
        out.append(e)
    return out


def baue_thema(pfad, fach):
    src = pfad.read_text(encoding="utf-8")
    kopf, rumpf = frontmatter(src, pfad)
    tid = pfad.stem
    AKTUELL.clear(); AKTUELL.update({"id": tid, "fach": fach, "titel": kopf.get("titel", tid)})
    teile = re.split(r"^## (.+)$", rumpf, flags=re.M)
    abschnitte, aufgaben, wortschatz, bilder, volltext = [], [], [], [], []
    werkzeuge = liste(kopf.get("werkzeug", ""))
    for i in range(1, len(teile), 2):
        titel_roh = teile[i].strip()
        inhalt = teile[i + 1].strip()
        land = None
        m = re.match(r"^(.*?)\s*\[(he|th|lsa)\]$", titel_roh)
        if m:
            titel_roh, land = m.group(1), m.group(2)
        key = TITEL_ZU_KEY.get(titel_roh.lower())
        if not key:
            FEHLER.append(f"{pfad.name}: unbekannter Abschnitt „{titel_roh}“"); continue
        pruefe_doppelt(pfad, titel_roh, inhalt)
        volltext.append(plain(inhalt))
        if key == "aufgaben":
            for z in inhalt.split("\n"):
                z = z.strip()
                mm = re.match(r"^-\s*(★{1,3})\s*(.+)$", z)
                if not mm:
                    if z: FEHLER.append(f"{pfad.name}: Aufgabenzeile ohne ★: {z[:40]}")
                    continue
                frage, _, loes = mm.group(2).partition("=>")
                aufgaben.append({"niveau": len(mm.group(1)), "frage": inline(frage.strip()),
                                 "loesung": inline(loes.strip()), "land": land})
            continue
        if key == "wortschatz":
            wortschatz += wortschatz_lesen(inhalt, pfad)
            continue
        if key == "werkzeug":
            werkzeuge += [w for w in liste(inhalt.replace("\n", ",")) if w not in werkzeuge]
            continue
        STECK_AKT.clear(); ARTEN_BROWSER.clear()
        ABSCHNITT_KEY[0] = key
        h, b = md(inhalt)
        ABSCHNITT_KEY[0] = None
        _sl = lambda t: re.sub(r"[^a-z0-9]+", "-", t.lower().translate(str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss"}))).strip("-")
        _ids = set()
        for st in STECK_AKT:
            sid, url_ = st.pop("id"), st.pop("url_")
            STECK_ALLE.append({"id": sid, "thema": tid, "themaTitel": kopf.get("titel", tid), "fach": fach, **st})
            if ARTEN_BROWSER:
                ARTEN_FIBEL.setdefault(ARTEN_BROWSER[-1], {}).setdefault(tid, []).append({"id": sid, "beleg": st["quelle"], **{k: st[k] for k in ("name", "art", "latein", "gruppe", "bilder", "felder", "text")}, **({"foto": st["fotos"][0], "url": url_, "masse": st["masse"][:1]} if st.get("fotos") else {})})
        bilder += b
        abschnitte.append({"key": key, "titel": ABSCHNITTE[key], "land": land, "html": h})
    if not kopf.get("titel"):
        FEHLER.append(f"{pfad.name}: titel fehlt")
    # Wortschatz: passendes Bild des Themas (Bildtitel nennt das Wort), wenn keins angegeben ist
    _n = lambda x: re.sub(r"[^a-zäöüß]", "", x.lower())
    for e in wortschatz:
        if "bild" in e or len(e["wort"]) < 4:
            continue
        w = _n(e["wort"].split("(")[0])
        kand = [(re.split(r"[:,(–]", b.get("titel", ""))[0].strip(), b) for b in bilder]
        treffer = next((b for t, b in kand if w and _n(t) == w), None)
        if not treffer and w and e.get("art"):   # Nomen: Beispielbild einer Art, z. B. „Grasfrosch“ für „der Frosch“
            treffer = next((b for t, b in kand if " " not in t and _n(t).endswith(w) and len(_n(t)) > len(w) + 2), None)
        if treffer:
            e["bild"] = treffer["src"]
            if _n(treffer.get("titel", "")) != w: e["bt"] = treffer.get("titel", "")
    thema = {
        "id": tid, "fach": fach, "titel": kopf.get("titel", tid),
        "bereich": kopf.get("bereich", ""), "klassen": [int(k) for k in liste(kopf.get("klassen", ""))],
        "kurz": kopf.get("kurz", ""), "lehrplan": liste(kopf.get("lehrplan", "")),
        "bild": ("bilder/" + kopf["bild"]) if kopf.get("bild") else (bilder[0]["src"] if bilder else ""),
        "laender": liste(kopf.get("laender", "")),
        "werkzeuge": werkzeuge, "abschnitte": abschnitte, "aufgaben": aufgaben,
        "wortschatz": wortschatz, "bilder": bilder,
    }
    if kopf.get("buch"):
        thema["buch"] = buchRefs(kopf["buch"])
    # Zeitschriftenhefte, aus denen das Thema belegt ist ([[gsm-2022-5 7]]), als Chips neben den Büchern
    hb = {}
    material = set()     # Hefte, von denen es nur das Begleitmaterial gibt
    for hid, seiten in re.findall(r"\[\[((?:" + "|".join(REIHEN) + r")(?:-\d{4})?-\d+)\s+([^\]]+)\]\]", rumpf):
        if _hefte().get(hid, {}).get("kopf", {}).get("nur"):
            material.add(hid); hb.setdefault(hid, set()).add(int(seiten.split(":")[0])); continue
        for s in re.split(r"\s*,\s*", seiten.strip()):
            z = [int(x) for x in re.findall(r"\d+", s)]
            if z: hb.setdefault(hid, set()).update(range(z[0], (z[1] if len(z) > 1 else z[0]) + 1))
    if hb:
        def bereiche(zahlen):   # {2,3,4,5,7,20,21} -> "2–5, 7, 20–21"
            out, z = [], sorted(zahlen)
            a = b = z[0]
            for n in z[1:] + [None]:
                if n is not None and n == b + 1: b = n; continue
                out.append(str(a) if a == b else f"{a}–{b}")
                if n is not None: a = b = n
            return ", ".join(out)
        thema.setdefault("buch", [])
        for hid in sorted(hb, key=lambda h: [int(x) for x in h.split("-")[1:]]):
            thema["buch"].append({"id": hid, "text": "Material" if hid in material else bereiche(hb[hid]), "ref": "*" if hid in material else str(min(hb[hid])), "mat": hid in material, "heft": True})
    text = " ".join([thema["titel"], thema["kurz"], kopf.get("schlagworte", "")] + volltext
                    + [w["wort"] for w in wortschatz])
    meta = {k: thema[k] for k in ("id", "fach", "titel", "bereich", "klassen", "kurz", "lehrplan", "bild", "laender")}
    if kopf.get("feld"):
        meta["feld"] = thema["feld"] = kopf["feld"]
    if kopf.get("literatur"):
        meta["lit"] = kopf["literatur"]
    meta["n"] = len(aufgaben)
    meta["text"] = text
    meta["bilder"] = bilder
    return thema, meta


def baue_lehrplan(pfad):
    lp = {"gruppen": []}
    gruppe = bereich = knoten = block = None
    for z in pfad.read_text(encoding="utf-8").split("\n"):
        s = z.strip()
        if not s:
            continue
        ebene = (len(z) - len(z.lstrip(" "))) // 2
        if s.startswith("# "):
            lp["titel"] = s[2:]
        elif s.startswith("#### "):
            teile = [t.strip() for t in s[5:].split("|")]
            knoten = {"id": teile[0], "titel": teile[1], "seite": teile[2] if len(teile) > 2 else "", "bloecke": []}
            if len(teile) > 3 and teile[3]:
                knoten["bis"] = teile[3]   # letzte Seite des Abschnitts (tools/lp_bis.py)
            block = None
            bereich["knoten"].append(knoten)
        elif s.startswith("### "):
            bereich = {"titel": s[4:], "text": [], "knoten": []}; knoten = None; gruppe["bereiche"].append(bereich)
        elif s.startswith("## "):
            gruppe = {"stufe": s[3:], "bereiche": []}; knoten = bereich = None; lp["gruppen"].append(gruppe)
        elif gruppe is None and re.match(r"^\w+:", s):
            k, v = s.split(":", 1); lp[k.strip()] = v.strip()
        elif knoten is not None:
            if s.startswith("[") and s.endswith("]"):
                block = {"t": s[1:-1].strip(), "p": [], "l": []}; knoten["bloecke"].append(block)
            elif s.startswith("Grundwissen:"):
                knoten["bloecke"].append({"t": "Grundwissen", "p": [], "l": [x.strip() for x in s.split(":", 1)[1].split(";")]})
                block = None
            else:
                if block is None:
                    block = {"t": "", "p": [], "l": []}; knoten["bloecke"].append(block)
                mi = re.match(r"^!\[(.*?)\]\((.+?)\)$", s)
                mo = re.match(r"^(\d{1,2})\. (.+)$", s)
                if mi:
                    if block["l"] or block.get("o"):
                        block = {"t": "", "p": [], "l": []}; knoten["bloecke"].append(block)
                    if not (ROOT / "bilder" / mi.group(2)).exists():
                        FEHLER.append(f"{pfad.name}: Bild fehlt: {mi.group(2)}")
                    block.setdefault("i", []).append({"t": mi.group(1), "src": "bilder/" + mi.group(2)})
                elif mo:
                    if block["l"] or block.get("i"):
                        block = {"t": "", "p": [], "l": []}; knoten["bloecke"].append(block)
                    block.setdefault("o", []).append([int(mo.group(1)), mo.group(2)])
                elif s.startswith("- "):
                    if block.get("o"):
                        block = {"t": "", "p": [], "l": []}; knoten["bloecke"].append(block)
                    eintrag = re.sub(r"(\bd\. ?h|\bz\. ?B|\bu\. ?a|\bbzw|\busw|\betc)$", r"\1.", s[2:])
                    block["l"].append("\t" * min(ebene, 3) + eintrag)
                else:
                    if block["l"] or block.get("o"):
                        block = {"t": "", "p": [], "l": []}; knoten["bloecke"].append(block)
                    block["p"].append(s)
        elif bereich is not None:
            bereich["text"].append(s)
    return lp


REIHEN = {
    "gm": ("Grundschule Mathematik", "mathe"),
    "gd": ("Grundschule Deutsch", "deutsch"),
    "gs": ("Grundschule Sachunterricht", "sachunterricht"),
    "fm": ("Fördermagazin Grundschule", "foerder"),
    "pg": ("Praxis Grundschule", "fach"),
    "gsm": ("Grundschulmagazin", "fach"),
    "kk": ("KreativKlasse", "werken"),
    "htw": ("HTW Praxis", "werken"),
    "gsz": ("Die Grundschulzeitschrift", "fach"),
    "bp": ("bildung+", "fach"),
}
ARTEN = {"Grundlagen", "Unterrichtsidee", "Leistung & Beurteilung", "Eltern", "Knobelei", "Magazin"}


def baue_zeitschriften(themen_ids):
    """Liest zeitschriften/*.md (ein Heft pro Datei) und liefert die Hefte mit Artikeln."""
    hefte = []
    for pfad in sorted((ROOT / "zeitschriften").glob("*.md")):
        kopf, rest = frontmatter(pfad.read_text(encoding="utf-8"), pfad.name)
        reihe = kopf.get("reihe", "")
        if reihe not in REIHEN:
            FEHLER.append(f"{pfad.name}: unbekannte Reihe „{reihe}“"); continue
        heft = {"id": pfad.stem, "reihe": reihe, "reihenname": REIHEN[reihe][0], "nr": kopf.get("nr", ""),
                "heftnr": kopf.get("heftnr", ""), "jahr": kopf.get("jahr", ""), "titel": kopf.get("titel", ""),
                "drive": kopf.get("drive", ""), "versatz": int(kopf.get("versatz", "0") or 0), "artikel": []}
        if kopf.get("pdf"):      # mitgelieferte Lesefassung (Grundschulmagazin)
            heft["pdf"] = kopf["pdf"]
        if kopf.get("nur"):      # nur das Begleitmaterial vorhanden, kein Heft-PDF: je Beitrag Bezeichnung, Seiten („druck: -“ = unbekannt) und Themen
            heft["nur"] = 1
        for block in re.split(r"^## ", rest, flags=re.M)[1:]:
            zeilen = block.strip().split("\n")
            teile = [t.strip() for t in zeilen[0].split("|")]
            if len(teile) < 3:
                FEHLER.append(f"{pfad.name}: Kopfzeile „{zeilen[0][:40]}“ unvollständig"); continue
            a = {"titel": teile[0], "seite": int(teile[1]), "art": teile[2], "klassen": teile[3] if len(teile) > 3 else "",
                 "themen": [], "material": "", "text": ""}
            if a["art"] not in ({"Material"} if heft.get("nur") else ARTEN):
                FEHLER.append(f"{pfad.name}: unbekannte Art „{a['art']}“")
            text = []
            for z in zeilen[1:]:
                if z.startswith("themen:"):
                    a["themen"] = liste(z[7:])
                elif z.startswith("material:"):
                    a["material"] = z[9:].strip()
                elif z.startswith("autor:"):   # für das APA-Verzeichnis; „-“ = Beitrag ohne Autor:in
                    a["autor"] = z[6:].strip()
                elif z.startswith("rubrik:"):   # Rubrik im Heft (Grundschulmagazin: Basisbeitrag, Kurzserie, DaZ …)
                    a["rubrik"] = z[7:].strip()
                elif z.startswith("ziele:"):    # weitere Orte: fd:<fach> Fach-Extrabereich, kl:<kategorie>/<unter>, lv:<merkmal>, jk:<jahreszeit>
                    a["ziele"] = z[6:].split()
                elif z.startswith("ki:"):       # Abbildungen laut Heft KI-generiert → nicht in Galerie/Bausteine
                    a["ki"] = True
                elif z.startswith("kv:"):       # gedruckte Seiten der Kopiervorlagen
                    a["kv"] = [int(x) for x in re.findall(r"\d+", z[3:])]
                elif z.startswith("druck:"):   # gedruckte Seiten, falls sie von „seite“/„bis“ abweichen (z. B. 25–27)
                    a["druck"] = z[6:].strip()
                elif z.strip():
                    text.append(z.strip())
            a["text"] = inline(" ".join(text))
            for t in a["themen"]:
                if not t.startswith("didaktik:") and t not in themen_ids:
                    FEHLER.append(f"{pfad.name} / {a['titel'][:30]}: Thema „{t}“ unbekannt")
            heft["artikel"].append(a)
        heft["artikel"].sort(key=lambda a: (bool(heft.get("nur")) and a["titel"].startswith("Sonderheft "), a["seite"]))   # Beilage ohne Heft-PDF ans Ende
        seiten = [a["seite"] for a in heft["artikel"]]
        for i, a in enumerate(heft["artikel"]):
            nach = [s for s in seiten if s > a["seite"]]
            a["bis"] = (min(nach) - 1) if nach else (a["seite"] if a["art"] in ("Knobelei", "Eltern") else a["seite"] + 1)
            if heft.get("nur"):
                d = a.pop("druck", "-"); a["bis"] = int(re.findall(r"\d+", d)[-1]) if d != "-" else a["seite"]
                if d == "-": a["os"] = 1      # ohne Seitenangabe
        hefte.append(heft)
    hefte.sort(key=lambda h: (list(REIHEN).index(h["reihe"]), str(h["jahr"]), [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", h["id"])]))
    return hefte


def baue_buecherregal(themen_ids):
    """inhalte/buecherregal.md: ## Titel | Autor:in | Illustration | Jahr | Art | Altersangabe, dann „thema: id“ und eine Notiz mit [[Beleg]]."""
    pfad = ROOT / "inhalte" / "buecherregal.md"
    if not pfad.exists():
        return []
    AKTUELL.clear(); AKTUELL.update({"id": "buecherregal", "fach": "deutsch", "titel": "Bücherregal"})
    regal = []
    for block in re.split(r"^## ", pfad.read_text(encoding="utf-8"), flags=re.M)[1:]:
        kopfz, *rest = block.strip().split("\n")
        f = [x.strip() for x in kopfz.split("|")] + [""] * 6
        thema = ""
        notiz = []
        for z in rest:
            if z.startswith("thema:"):
                thema = z[6:].strip()
            elif z.strip():
                notiz.append(z.strip())
        if thema and thema not in themen_ids:
            FEHLER.append(f"Bücherregal „{f[0]}“: Thema „{thema}“ unbekannt")
        if "[[" not in " ".join(notiz):
            FEHLER.append(f"Bücherregal „{f[0]}“: Notiz ohne Beleg")
        AKTUELL["id"] = thema or "buecherregal"
        regal.append({"titel": f[0], "autor": f[1], "ill": f[2], "jahr": f[3], "art": f[4], "ab": f[5],
                      "thema": thema, "notiz": inline(" ".join(notiz))})
    return regal


def main():
    if not os.environ.get("LP_BAU"):   # Zeitschrifteninhalte liegen geschützt im Repo „lernplattform-privat“ → immer beide Fassungen bauen
        import bauen
        return bauen.main()
    daten = ROOT / "daten"
    (daten / "themen").mkdir(parents=True, exist_ok=True)
    index = []
    for fach in FAECHER:
        ziel = daten / "themen" / fach
        ziel.mkdir(parents=True, exist_ok=True)
        for alt in ziel.glob("*.json"):
            alt.unlink()
        for p in sorted((ROOT / "inhalte" / fach).glob("*.md")):
            thema, meta = baue_thema(p, fach)
            (ziel / f"{p.stem}.json").write_text(json.dumps(thema, ensure_ascii=False), encoding="utf-8")
            index.append(meta)
            for e in thema["wortschatz"]:
                WORTSCHATZ_ALLE.append({**e, "f": fach, "id": thema["id"], "ti": thema["titel"], "kl": thema["klassen"]})
    # Gesamt-Wortschatz (Burger „Wortschatz“): gleiche Wörter aus mehreren Themen zusammengeführt
    ws = {}
    for e in WORTSCHATZ_ALLE:
        k = e["wort"].lower()
        z = ws.setdefault(k, {"w": e["wort"], "t": []})
        for f in ("art", "gwb", "bild", "bt", "mz"):
            if f in e and f not in z: z[f] = e[f]
        z["t"].append({k2: e[k1] for k1, k2 in (("f", "f"), ("id", "id"), ("ti", "ti"), ("erkl", "e"), ("gruppe", "g"), ("kl", "kl")) if k1 in e})
    (daten / "wortschatz.json").write_text(json.dumps(sorted(ws.values(), key=lambda z: z["w"].lower()), ensure_ascii=False), encoding="utf-8")
    if REZEPTE:
        uebersicht, liste_ = rezept_uebersicht()
        for pf in (daten / "themen").glob("*/*.json"):
            txt = pf.read_text(encoding="utf-8")
            if json.dumps(REZEPT_UEBERSICHT)[1:-1] in txt:
                t = json.loads(txt)
                for a in t["abschnitte"]:
                    a["html"] = a["html"].replace(REZEPT_UEBERSICHT, '<div class="rezept-alle">' + uebersicht + "</div>")
                pf.write_text(json.dumps(t, ensure_ascii=False), encoding="utf-8")
        (daten / "rezepte.json").write_text(json.dumps(liste_, ensure_ascii=False), encoding="utf-8")
    lehrplaene = {}
    alle_ids = set()
    for p in sorted((ROOT / "lehrplaene").glob("*.md")):
        lp = baue_lehrplan(p)
        # mitgelieferte Lesefassung (lehrplaene/pdf/<datei>.pdf): „S.“-Links springen direkt dorthin; Seiten = gedruckte Seitenzahlen
        if (ROOT / "lehrplaene" / "pdf" / f"{p.stem}.pdf").exists():
            lp["pdf"] = f"lehrplaene/pdf/{p.stem}.pdf"
        schluessel = lp["fach"] + ("~" + lp["variante"] if lp.get("variante") else "")
        lehrplaene.setdefault(lp["land"], {})[schluessel] = lp
        for g in lp["gruppen"]:
            for b in g["bereiche"]:
                for k in b["knoten"]:
                    alle_ids.add(k["id"])
    for t in index:
        for lid in t["lehrplan"]:
            if lid not in alle_ids:
                FEHLER.append(f"{t['id']}: Lehrplan-Verweis „{lid}“ unbekannt")
    pos = {f: {t: i for i, t in enumerate(REIHE[f].split())} for f in REIHE}
    for t in index:
        if t["id"] not in pos[t["fach"]]:
            FEHLER.append(f"{t['id']}: fehlt in REIHE")
    index.sort(key=lambda t: (FAECHER.index(t["fach"]), pos[t["fach"]].get(t["id"], 999)))
    (daten / "arten").mkdir(exist_ok=True)
    werke = _werke()
    for werk in ARTEN_WERKE:
        arten = baue_arten(werk)
        (daten / "arten" / f"{werk}.json").write_text(json.dumps({"werk": werk, "kurz": werke.get(werk, {}).get("kurz", werk),
            "arten": arten, "fibel": ARTEN_FIBEL.get(werk, {})}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"Arten {werk}:", len(arten), "davon ausgearbeitet:", sum(a["fertig"] for a in arten))
        for a in arten:  # auch als Steckbriefe fürs Arbeitsblatt
            if not any(k != "Wusstest du" for k, _ in a["felder"]): continue   # nur Ergänzung zur selben Art in einem anderen Buch (wgv zu wfd)
            STECK_ALLE.append({"id": a["id"], "thema": werk, "themaTitel": werke.get(werk, {}).get("kurz", werk), "fach": "sachunterricht",
                               "werk": werk, "name": a["name"], "art": a["art"], "latein": a["latein"], "gruppe": a["gruppe"],
                               "bilder": [b["src"][len("bilder/"):] for b in a["bilder"]], "fotos": [b["foto"] for b in a["bilder"]],
                               "felder": [f for f in a["felder"] if f[0] != "Wusstest du"],
                               "text": dict(a["felder"]).get("Wusstest du", ""),
                               "lr": a["lr"], "quelle": werke.get(werk, {}).get("kurz", werk) + " S. " + a["seiten"]})
    (ROOT / "js" / "blatt" / "steckbrief-daten.js").write_text(
        "/* erzeugt von tools/build.py – nicht von Hand ändern */\nAB.STECKBRIEFE = " + json.dumps(STECK_ALLE, ensure_ascii=False) + ";\n", encoding="utf-8")
    # Suchtexte getrennt: Die App braucht sie erst, wenn die Suche aufgeht (index.json lädt bei jedem Start)
    (daten / "index-suche.json").write_text(json.dumps({t["fach"] + "/" + t["id"]: t.pop("text") for t in index}, ensure_ascii=False), encoding="utf-8")
    (daten / "index.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
    (daten / "buecherregal.json").write_text(json.dumps(baue_buecherregal({t["id"] for t in index}), ensure_ascii=False), encoding="utf-8")
    themen_ids = {t["id"] for t in index}
    hefte = baue_zeitschriften(themen_ids)
    sys.path.insert(0, str(ROOT / "tools" / "friedrich"))
    import volltext
    voll = volltext.alle(ROOT)
    for h in hefte:
        for a in h["artikel"]:
            if a["seite"] in voll.get(h["id"], ()):
                a["voll"] = 1
                vt = json.loads((daten / "volltext" / h["id"] / f"{a['seite']}.json").read_text(encoding="utf-8"))
                if not a.get("autor") and vt.get("autor"):
                    a["autor"] = vt["autor"]
                if vt.get("untertitel"):
                    a["ut"] = vt["untertitel"]
            if not a.get("autor") and not h.get("nur"):
                FEHLER.append(f"{h['id']} S. {a['seite']} „{a['titel'][:30]}“: Autor:in fehlt (für APA; „autor: -“ wenn ohne)")
    # Begleitmaterial (tools/heftmaterial/einbau.py): Liste je Heft und Anzahl je Beitrag für den Knopf
    for p in sorted(p for p in (ROOT / "heftmaterial").glob("*.json") if p.stem != "zuordnung"):
        l, h = json.loads(p.read_text(encoding="utf-8")), next((h for h in hefte if h["id"] == p.stem), None)
        if not h: FEHLER.append(f"heftmaterial/{p.name}: Heft fehlt"); continue
        for s in l:
            if not any(str(a["seite"]) == s for a in h["artikel"]): FEHLER.append(f"heftmaterial/{p.name}: kein Beitrag auf S. {s}")
        h["mat"] = {s: len(b["m"]) for s, b in l.items()}
        if h.get("nur"):      # Titel der Blätter als Kurztext, damit die Suche sie findet
            for a in h["artikel"]:
                a["text"] = html.escape(" · ".join(dict.fromkeys(m[1] for m in l.get(str(a["seite"]), {}).get("m", []) if not re.match(r"Track|.*\(Ton\)$|(Hörtext|Aufnahme) \d", m[1]))), quote=False)
        (daten / "heftmaterial").mkdir(exist_ok=True); (daten / "heftmaterial" / p.name).write_text(json.dumps(l, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (daten / "zeitschriften.json").write_text(json.dumps(hefte, ensure_ascii=False), encoding="utf-8")
    print("Hefte:", len(hefte), "Artikel:", sum(len(h["artikel"]) for h in hefte))
    (daten / "lehrplaene.json").write_text(json.dumps(lehrplaene, ensure_ascii=False), encoding="utf-8")
    zahl = {f: sum(1 for t in index if t["fach"] == f) for f in FAECHER}
    print("Themen:", zahl, "Aufgaben:", sum(t["n"] for t in index))
    sys.path.insert(0, str(ROOT / "tools"))
    import klassenleben   # Unterricht gestalten › Klassenleben (inhalte/klassenleben/*.md)
    klassenleben.BLATT = blatt_finden
    FEHLER.extend(klassenleben.main())
    import didaktik   # Grundlagen im Bereich Didaktik (inhalte/didaktik/*.md)
    ABSCHNITT_KEY[0] = None
    didaktik.main(ROOT, md, inline, frontmatter, AKTUELL, FEHLER)
    for f in FEHLER:
        print("  !", f)
    # Bilderindex für den Bildbrowser (Galerie, Bild einfügen) gleich mit erneuern
    import bildindex
    bildindex.main()
    import bildquellen   # Quellen der App-Bilder für die Zeile unten auf dem Arbeitsblatt
    bildquellen.main()
    return 1 if FEHLER else 0


if __name__ == "__main__":
    sys.exit(main())

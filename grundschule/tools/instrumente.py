#!/usr/bin/env python3
"""Sammlung „Instrumente“ (js/artenstimmen.js): echte Instrumente mit Foto und Hörbeispiel.
Fotos: gemeinfrei aus dem Metropolitan Museum of Art oder von Wikimedia Commons (bilder/musik/instrumente/).
Töne: tools/instrumentklaenge.py (klang/instrumente/). Vorhandene Fotos werden nicht neu geladen.
Aufruf:   python3 tools/instrumente.py
Erzeugt:  daten/arten/instrumente.json und die Einträge der Fotos in tools/bildquellen.json"""
import json, re, subprocess, sys, time, urllib.request, urllib.error, io
from pathlib import Path

W = Path(__file__).resolve().parent.parent
ORDNER = "musik/instrumente/"
MET = "https://www.metmuseum.org/art/collection/search/"
COMMONS = "https://commons.wikimedia.org/wiki/File:"
GRUPPEN = [["streicher", "Streicher"], ["holz", "Holzbläser"], ["blech", "Blechbläser"], ["schlag", "Schlagwerk"], ["zupf", "Zupfinstrumente"],
           ["tasten", "Tasten"], ["band", "Band"], ["welt", "Aus aller Welt"], ["orff", "Im Klassenzimmer"]]
# Aufnahmen: (Kennung, Urheber, Lizenz, Fundort)
ORCH = ("Versilian Studios, VSCO 2 CE", "CC0", "https://vis.versilstudios.com/vsco-community.html")
TONE = ("tonejs-instruments, N. Brosowsky", "CC BY 3.0", "https://github.com/nbrosowsky/tonejs-instruments")
PI = ("freesound.org über Sonic Pi", "CC0", "https://github.com/sonic-pi-net/sonic-pi/tree/dev/etc/samples")
DJ = ("Michi Henning", "CC0", COMMONS + "Djembe_accompaniment.ogg")

# Kennung | Name | Unterzeile | Gruppen | Ton | Foto (Kennung der Datei in bilder/musik/instrumente, leer = gleich der Kennung)
ARTEN = """
geige|Violine (Geige)|Streichinstrument|streicher|ORCH
bratsche|Viola (Bratsche)|Streichinstrument|streicher|ORCH
cello|Violoncello (Cello)|Streichinstrument|streicher|ORCH
kontrabass|Kontrabass|Streichinstrument|streicher band|ORCH
harfe|Harfe|Zupfinstrument|zupf streicher|ORCH
querfloete|Querflöte|Holzblasinstrument|holz|ORCH
oboe|Oboe|Holzblasinstrument mit doppeltem Rohrblatt|holz|ORCH
klarinette|Klarinette|Holzblasinstrument mit einfachem Rohrblatt|holz|ORCH
fagott|Fagott|Holzblasinstrument mit doppeltem Rohrblatt|holz|ORCH
saxophon|Saxophon|Holzblasinstrument mit einfachem Rohrblatt|holz band|TONE
horn|Horn|Blechblasinstrument|blech|ORCH
trompete|Trompete|Blechblasinstrument|blech band|ORCH
posaune|Posaune|Blechblasinstrument|blech|ORCH
tuba|Tuba|Blechblasinstrument|blech|ORCH
pauken|Pauken|Schlaginstrument|schlag|ORCH
triangel|Triangel|Schlaginstrument|schlag orff|ORCH
becken|Becken|Schlaginstrument|schlag orff|ORCH
grosse-trommel|Große Trommel|Schlaginstrument|schlag|ORCH
kleine-trommel|Kleine Trommel|Schlaginstrument|schlag|ORCH
holzblock|Holzblocktrommel|Schlaginstrument|schlag orff|ORCH
marimba|Marimba|Stabspiel|schlag orff|ORCH
fluegel|Klavier (Flügel)|Tasteninstrument|tasten band|TONE
keyboard|Keyboard|Elektronisches Tasteninstrument|tasten band|
schlagzeug|Schlagzeug|Schlaginstrumente für eine Person|band schlag|PI
egitarre|E-Gitarre|Zupfinstrument mit Verstärker|band zupf|TONE
ebass|E-Bass|Bassgitarre mit Verstärker|band zupf|TONE
gitarre|Akustische Gitarre|Zupfinstrument|zupf band|TONE
djembe|Djembe|Trommel aus Westafrika|welt schlag orff|DJ
tabla|Tabla|Trommeln aus Indien|welt schlag|PI
oud|Oud|Laute mit kurzem Hals|welt zupf|
saz|Saz (Bağlama)|Laute mit langem Hals|welt zupf|
sitar|Sitar|Zupfinstrument aus Indien|welt zupf|
nyonganyonga|Nyonganyonga|Instrument mit Metallzungen wie die Mbira|welt|
didgeridoo|Didgeridoo|Blasinstrument aus Nordaustralien|welt|
dudelsack|Dudelsack|Blasinstrument mit Windsack|welt|
schellentrommel|Schellentrommel|Schlaginstrument|orff schlag|
"""
# Datei der Hörbeispiele, wenn sie anders heißt als die Kennung
KLANG = {"fluegel": "klavier"}
# Neue Fotos: Kennung -> (Urheber, Lizenz, Seite, Bildadresse, Titel für den Nachweis)
NEU = {
    'egitarre': ('Stra2caster, bearbeitet von Atlantictire', 'gemeinfrei', 'https://commons.wikimedia.org/wiki/File:Fender_Stratocaster_004-2.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fender_Stratocaster_004-2.jpg/960px-Fender_Stratocaster_004-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', 'Fender Stratocaster'),
    'djembe': ('Niranjan Arminius', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Djembe_2_20231001.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Djembe_2_20231001.jpg/960px-Djembe_2_20231001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', 'Djembe'),
    'schlagzeug': ('Stephan Czuratis (Jazz-face)', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:2006-07-06_drum_set.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2006-07-06_drum_set.jpg/960px-2006-07-06_drum_set.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', 'Schlagzeug'),
    'keyboard': ('Cjp24', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Yamaha_PSR-220_(1).jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Yamaha_PSR-220_%281%29.jpg/960px-Yamaha_PSR-220_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', 'Keyboard Yamaha PSR-220'),
    'ebass': ('unbekannt', 'gemeinfrei', 'https://commons.wikimedia.org/wiki/File:Fender_Precision_Bass.jpg', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Fender_Precision_Bass.jpg/960px-Fender_Precision_Bass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', 'Fender Precision Bass'),
    'becken': ('The Metropolitan Museum of Art', 'gemeinfrei', 'https://www.metmuseum.org/art/collection/search/501931', 'https://images.metmuseum.org/CRDImages/mi/web-large/206094.jpg', 'Becken (Cymbals), Objekt 501931'),
    'grosse-trommel': ('The Metropolitan Museum of Art', 'gemeinfrei', 'https://www.metmuseum.org/art/collection/search/504262', 'https://images.metmuseum.org/CRDImages/mi/web-large/247113.jpg', 'Große Trommel (Bass Drum), Objekt 504262'),
    'kleine-trommel': ('The Metropolitan Museum of Art', 'gemeinfrei', 'https://www.metmuseum.org/art/collection/search/501206', 'https://images.metmuseum.org/CRDImages/mi/web-large/MUS671A.jpg', 'Kleine Trommel (Snare Drum), Objekt 501206'),
    'holzblock': ('The Metropolitan Museum of Art', 'gemeinfrei', 'https://www.metmuseum.org/art/collection/search/500613', 'https://images.metmuseum.org/CRDImages/mi/web-large/DP-13948-001.jpg', 'Holzblocktrommel (Nanbanzi), Objekt 500613'),
    'tabla': ('The Metropolitan Museum of Art', 'gemeinfrei', 'https://www.metmuseum.org/art/collection/search/500712', 'https://images.metmuseum.org/CRDImages/mi/web-large/midp89.4.166%20(2).jpg', 'Tabla, Objekt 500712'),
    'marimba': ('The Metropolitan Museum of Art', 'gemeinfrei', 'https://www.metmuseum.org/art/collection/search/505369', 'https://images.metmuseum.org/CRDImages/mi/web-large/MUS805A.jpg', 'Marimba, Objekt 505369'),
}
MET_NR = {"geige": 504515, "bratsche": 504403, "cello": 504404, "kontrabass": 503176, "harfe": 503991, "querfloete": 505093, "oboe": 506049, "klarinette": 504725, "fagott": 503615,
          "saxophon": 504626, "horn": 503607, "trompete": 503814, "posaune": 504686, "tuba": 631124, "pauken": 506174, "triangel": 501603, "fluegel": 503056, "gitarre": 503928,
          "oud": 656846, "saz": 500968, "sitar": 502150, "dudelsack": 503854, "nyonganyonga": 503679, "schellentrommel": 919103}


def hole(u):
    for _ in range(12):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "GrundschuleBilder/1.0 (Unterrichtsmaterial)"}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503):
                raise
            time.sleep(max(int(e.headers.get("retry-after") or 30), 5) + 1)
    sys.exit("Server antwortet nicht: " + u)


def foto(k):
    ziel = W / "bilder" / ORDNER / f"{k}.webp"
    if k in NEU:
        wer, lizenz, seite, adresse, _ = NEU[k]
        if not ziel.exists():
            from PIL import Image, ImageOps
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(hole(adresse)))).convert("RGB")
            im.thumbnail((1000, 1000), Image.LANCZOS)
            im.save(ziel, "WEBP", quality=82, method=6)
    elif k in MET_NR:
        wer, lizenz, seite = "The Metropolitan Museum of Art", "gemeinfrei", MET + str(MET_NR[k])
    else:
        return []
    return [{"n": f"{ORDNER}{k}.webp", "w": wer, "l": lizenz, "o": seite}] if ziel.exists() else []


def toene(k, ton):
    if not ton:
        return []
    wer, lizenz, seite = {"ORCH": ORCH, "TONE": TONE, "PI": PI, "DJ": DJ}[ton]
    n = KLANG.get(k, k)
    aus = []
    for datei, art in ((n, "So klingt es"), (n + "-tief-hoch", "Ein tiefer und ein hoher Ton")):
        p = W / "klang" / "instrumente" / f"{datei}.mp3"
        if p.exists():
            s = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True).stdout
            aus.append({"u": f"klang/instrumente/{datei}.mp3", "art": art, "s": round(float(s)), "w": wer, "l": lizenz, "o": seite})
    assert aus, "keine Aufnahme für " + k
    return aus


def main():
    arten = []
    for z in ARTEN.strip().splitlines():
        k, name, unter, gr, ton = z.split("|")
        f = foto(k)
        if not f:
            print("ohne Foto, ausgelassen:", k)
            continue
        arten.append({"name": name, "latein": unter, "g": gr.split(), "toene": toene(k, ton), "fotos": f})
    benutzt = {g for a in arten for g in a["g"]}
    (W / "daten/arten/instrumente.json").write_text(json.dumps({"titel": "Instrumente", "gruppen": [g for g in GRUPPEN if g[0] in benutzt], "arten": arten}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(len(arten), "Instrumente,", sum(bool(a["toene"]) for a in arten), "mit Ton")
    p = W / "tools/bildquellen.json"
    alt = p.read_text(encoding="utf-8")
    q = json.loads(alt)
    for k, (wer, lizenz, seite, adresse, titel) in NEU.items():
        if (W / "bilder" / ORDNER / f"{k}.webp").exists():
            museum = "metmuseum.org" in seite
            key = ("met-" if museum else "commons-inst-") + k
            q["werke"][key] = [f"{titel}, {wer}, {lizenz}" + (" (CC0)" if museum else ", commons.wikimedia.org"), f"{wer}, {lizenz}"]
            q["bilder"][f"{ORDNER}{k}.webp"] = key
    p.write_text(json.dumps(q, ensure_ascii=False, indent=1) + ("\n" if alt.endswith("\n") else ""), encoding="utf-8")
    subprocess.run([sys.executable, str(W / "tools/bildquellen.py")], check=True)


if __name__ == "__main__":
    main()

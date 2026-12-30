"""Vergleichsfotos einer Pflanze holen, nur zum Danebenlegen (nie in die App oder ins Repo).
   python3 fotos.py <zielordner> <id>=<lateinischer Name> ...   legt je Art bis zu neun Fotos und eine Übersicht <id>.jpg ab.
   Zuerst botanikus.de (dieselbe Datenbank wie js/pflanzenfotos.js), dann GBIF, sonst Wikimedia Commons. Wikimedia bremst (429): im Hintergrund laufen lassen, Vorhandenes wird übersprungen."""
import sys, os, re, json, time, subprocess, urllib.parse, html, tempfile, hashlib
from PIL import Image
def hol(url, ziel):
    for n in range(4):
        kopf = ziel + ".kopf"; code = subprocess.run(["curl", "-sL", "-m", "40", "-A", "Vergleichsfotos/1.0", "-D", kopf, "-w", "%{http_code}", "-o", ziel, url], capture_output=True, text=True).stdout
        k = open(kopf).read() if os.path.exists(kopf) else ""
        if os.path.exists(kopf): os.remove(kopf)
        if code == "200": return True
        if code != "429": return False
        m = re.search(r"retry-after:\s*(\d+)", k, re.I); time.sleep(int(m[1]) + 5 if m else 60)
    return False
ordner = sys.argv[1]; F = "tx_botanikusfoto_btoanikusfoto"; tmp = tempfile.mkdtemp()
def botanikus(name):
    z = os.path.join(tmp, "b.html"); L = []
    if not hol("https://botanikus.de/bilder-filme/foto-datenbank?" + urllib.parse.urlencode({F + "[searchterm]": name}), z): return L
    for k in open(z, encoding="utf8").read().split('<div class="col">')[1:]:
        lat = re.sub("<[^>]*>", " ", (re.search(r"<h4>(.*?)</h4>", k, re.S) or [0, ""])[1])
        if name.split()[0].lower() in lat.lower() and (len(name.split()) < 2 or name.split()[1].lower() in lat.lower()): L += ["https://botanikus.de" + urllib.parse.quote(html.unescape(u), safe="/%") for u in re.findall(r'<a class="lightbox"[^>]*?href="(/fileadmin/[^"]+)"', k)]
    return L
def wikimedia(name):
    z = os.path.join(tmp, "w.json"); q = urllib.parse.urlencode({"action": "query", "generator": "search", "gsrsearch": name + " filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 9, "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 960, "format": "json"})
    if not hol("https://commons.wikimedia.org/w/api.php?" + q, z): return []
    return [p["imageinfo"][0]["thumburl"] for p in sorted(json.load(open(z)).get("query", {}).get("pages", {}).values(), key=lambda p: p["index"]) if p.get("imageinfo")]
def gbif(name):
    z = os.path.join(tmp, "g.json")
    if not hol("https://api.gbif.org/v1/occurrence/search?" + urllib.parse.urlencode({"scientificName": name, "mediaType": "StillImage", "basisOfRecord": "HUMAN_OBSERVATION", "limit": 40}), z): return []
    return [f"https://api.gbif.org/v1/image/cache/1000x/occurrence/{o['key']}/media/{hashlib.md5(m['identifier'].encode()).hexdigest()}" for o in json.load(open(z))["results"] for m in o.get("media", [])[:1] if m.get("identifier")][::2]
for auftrag in sys.argv[2:]:
    id, name = auftrag.split("=", 1); z = os.path.join(ordner, id); os.makedirs(z, exist_ok=True)
    if len(os.listdir(z)) < 6:
        for quelle, wart in ((botanikus, .5), (gbif, .3), (wikimedia, 5)):
            n = len(os.listdir(z))
            if n >= 6: break
            for u in quelle(name)[:9 - n]:
                f = os.path.join(z, f"{n}.jpg")
                if hol(u, f):
                    try: b = Image.open(f).convert("RGB"); b.thumbnail((1100, 1100)); b.save(f, quality=88); n += 1
                    except Exception: os.remove(f)
                elif os.path.exists(f): os.remove(f)
                time.sleep(wart)
    B = [Image.open(os.path.join(z, f)).convert("RGB") for f in sorted(os.listdir(z))]
    if B:
        t = Image.new("RGB", (1500, 1000 if len(B) < 7 else 1500), "#444")
        for i, b in enumerate(B[:9]): b.thumbnail((494, 494)); t.paste(b, (i % 3 * 500 + 3, i // 3 * 500 + 3))
        t.save(os.path.join(ordner, id + ".jpg"), quality=85)
    print(id, len(B), flush=True)

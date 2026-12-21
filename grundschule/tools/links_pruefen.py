#!/usr/bin/env python3
"""Weblinks der Quellen auf Erreichbarkeit prüfen (braucht freies Internet, also am eigenen Rechner starten).

  python3 tools/links_pruefen.py              alle Weblinks aus daten/literatur.json
  python3 tools/links_pruefen.py pikas nabu   nur Adressen, die eines der Wörter enthalten

Bericht: links_bericht.txt (nicht einchecken). Rückgabewert 1, wenn Links tot sind."""
import collections, http.client, json, os, re, ssl, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from threading import Lock
from urllib.parse import quote, urlsplit

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KOPF = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36", "Accept": "*/*", "Accept-Language": "de"}
# Seiten, die „200“ melden, obwohl der Inhalt fehlt
FEHLSEITE = re.compile(r"seite (wurde )?(leider )?nicht gefunden|page not found|404[ -]?(page|not found|fehler)|fehler(seite)? 404|existiert leider|seite wurde abgeschaltet|abschaltung des|seite umgezogen", re.I)
sperre = collections.defaultdict(Lock)  # je Anbieter immer nur eine Anfrage

def adressen():
    lit = json.load(open(os.path.join(WURZEL, "daten", "literatur.json"), encoding="utf-8"))
    lit = lit if isinstance(lit, list) else lit.get("buecher") or list(lit.values())
    orte = collections.defaultdict(list)
    for b in lit:
        for u in {b.get("pdf") or "", (b.get("apa") or {}).get("url") or ""}:
            if u.startswith("http"): orte[u].append(b["id"])
    return orte

def pruefen(u):
    ziel = quote(u.split("#")[0], safe=":/?&=%#+,;@()!~*'$[]")
    with sperre[urlsplit(u).netloc]:
        for versuch in (1, 2):
            try:
                with urllib.request.urlopen(urllib.request.Request(ziel, headers=KOPF), timeout=30) as r:
                    art = r.headers.get("Content-Type", ""); text = r.read(60000)
                    if urlsplit(r.url).path in ("", "/") and urlsplit(ziel).path not in ("", "/") and not urlsplit(r.url).query:
                        return "ansehen", "leitet auf die Startseite um: " + r.url[:90]
                    if "html" in art:
                        titel = re.search(rb"<title[^>]*>(.*?)</title>", text, re.S | re.I)
                        h1 = re.search(rb"<h1[^>]*>(.*?)</h1>", text, re.S | re.I)
                        kopf = re.sub(r"<[^>]+>|\s+", " ", " ".join(m[1].decode("utf-8", "replace") for m in (titel, h1) if m))
                        if FEHLSEITE.search(kopf): return "tot", "Fehlerseite: " + kopf.strip()[:90]
                        if ".pdf" in u.lower(): return "ansehen", "Webseite statt PDF: " + kopf.strip()[:90]
                    return "ok", ""
            except urllib.error.HTTPError as e:
                if e.code in (404, 410): return "tot", f"HTTP {e.code}"
                if e.code < 500 or versuch == 2: return "ansehen", f"HTTP {e.code}"
            except (urllib.error.URLError, ssl.SSLError, OSError, ValueError, http.client.HTTPException) as e:
                if versuch == 2: return "ansehen", str(getattr(e, "reason", e))[:90]
            time.sleep(2)

def main():
    orte = adressen(); woerter = [w.lower() for w in sys.argv[1:]]
    liste = sorted(u for u in orte if not woerter or any(w in u.lower() for w in woerter))
    erg = {}
    with ThreadPoolExecutor(64) as pool:
        for n, (u, e) in enumerate(zip(liste, pool.map(pruefen, liste)), 1):
            erg[u] = e; print(f"\r{n}/{len(liste)}", end="", flush=True)
    zeilen = []
    for art, name in (("tot", "Tot"), ("ansehen", "Selbst öffnen (Seite lehnt das Skript ab oder antwortet nicht)")):
        t = [u for u in liste if erg[u][0] == art]; zeilen.append(f"{name}: {len(t)}")
        zeilen += [f"  {', '.join(orte[u])}: {u}\n      {erg[u][1]}" for u in t] + [""]
    zeilen.append(f"In Ordnung: {sum(e[0] == 'ok' for e in erg.values())} von {len(liste)}")
    text = "\n".join(zeilen); print("\n" + text)
    open(os.path.join(WURZEL, "links_bericht.txt"), "w", encoding="utf-8").write(text + "\n")
    sys.exit(any(e[0] == "tot" for e in erg.values()))

if __name__ == "__main__": main()

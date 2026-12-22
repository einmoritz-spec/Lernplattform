#!/usr/bin/env python3
"""Fertige Material-Dateien in den Cloudflare-Speicher „lernplattform-material“ (R2) laden. Anleitung: plan/HEFTMATERIAL_PLAN.md

  python3 tools/heftmaterial/hochladen.py --schluessel         Einmal-Schlüssel anlegen, zeigt nur dessen SHA-256 → als Secret UPLOAD_HASH beim Worker „lernplattform-privat“ setzen
  python3 tools/heftmaterial/hochladen.py gd-91 gd-90          hochladen (Prüfsumme wird verglichen); schon Geladenes wird übersprungen
  danach das Secret UPLOAD_HASH wieder löschen
"""
import hashlib, json, os, secrets, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ABLAGE = Path(os.environ.get("LP_MATERIAL") or Path(__file__).resolve().parents[4] / "lernplattform-material")
SERVER = os.environ.get("LP_SERVER", "https://lernplattform-privat.einmoritz.workers.dev")
GEHEIM, STAND = ABLAGE / ".schluessel", ABLAGE / ".geladen.json"


def main(args):
    ABLAGE.mkdir(exist_ok=True)
    if args == ["--schluessel"]:
        GEHEIM.write_text(secrets.token_hex(32)); GEHEIM.chmod(0o600)
        print(hashlib.sha256(GEHEIM.read_text().encode()).hexdigest()); return 0
    k, stand = GEHEIM.read_text(), json.loads(STAND.read_text()) if STAND.exists() else {}
    offen = [(p, hashlib.md5(p.read_bytes()).hexdigest()) for h in args for p in sorted((ABLAGE / h).iterdir()) if p.is_file()]
    offen = [(p, m) for p, m in offen if stand.get(f"{p.parent.name}/{p.name}") != m]
    def lade(x):
        p, md5 = x
        for versuch in range(3):
            try:
                r = urllib.request.Request(f"{SERVER}/grundschule/material/{p.parent.name}/{p.name}", data=p.read_bytes(), method="PUT", headers={"Authorization": "Bearer " + k, "User-Agent": "lernplattform-hochladen"})
                a = json.loads(urllib.request.urlopen(r, timeout=300).read())
                if a["md5"] == md5: return p, md5, ""
                fehler = "Prüfsumme"
            except Exception as e: fehler = str(e)[:120]
        return p, "", fehler
    gut = 0
    with ThreadPoolExecutor(4) as ex:
        for p, md5, fehler in ex.map(lade, offen):
            if fehler: print("  !", p.name, fehler)
            else: gut += 1; stand[f"{p.parent.name}/{p.name}"] = md5
    STAND.write_text(json.dumps(stand, indent=0)); print(f"{gut} von {len(offen)} Dateien geladen"); return gut != len(offen)


if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.exit(main(sys.argv[1:]))

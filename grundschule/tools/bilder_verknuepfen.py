#!/usr/bin/env python3
"""Verbindet die ausgelagerten Bildordner (Liste: .gitignore) mit dem Repo Lernplattform-Dateien, das neben diesem liegt (sonst LP_DATEIEN=/pfad).
Danach arbeiten Server, Tests und alle Bild-Werkzeuge wie gewohnt mit grundschule/bilder/<ordner>/, geschrieben wird aber ins andere Repo.

  python3 grundschule/tools/bilder_verknuepfen.py                                              im aktuellen main
  git fetch origin main; git show origin/main:grundschule/tools/bilder_verknuepfen.py | python3 -      im Hauptordner eines Zweigs von vor dem Umzug

Bei einem Zweig von vor dem Umzug (alles vorher committen, main NICHT selbst hineinmergen) zieht zuerst um, was der Zweig an Bildern geändert hat:
Neue und geänderte Dateien kommen ins andere Repo, Verzeichnisse (.json) werden Eintrag für Eintrag zusammengeführt, damit nichts von anderen verloren geht.
Dann entfernt es die Ordner hier, mergt main und verknüpft. Im anderen Repo danach selbst committen."""
import json, os, re, shutil, subprocess, sys
from pathlib import Path

def git(*a, roh=False, pruefen=True):
    r = subprocess.run(["git", *a], capture_output=True)
    if pruefen and r.returncode: sys.exit(f"git {' '.join(a)}: {(r.stderr or r.stdout).decode()}")
    return r.stdout if roh else r.stdout.decode().strip()
def inhalt(stand, p):
    r = subprocess.run(["git", "show", f"{stand}:{p}"], capture_output=True); return r.stdout if r.returncode == 0 else None

FEHLT = object()
def mische(basis, eigen, dort, wo, streit):
    """Drei Stände zusammenführen: Es gilt, was der Zweig gegenüber seiner Basis geändert hat, alles andere bleibt wie im Zielrepo"""
    if eigen is FEHLT and basis is FEHLT or eigen == basis: return dort
    if all(isinstance(x, dict) for x in (eigen, dort)):
        b = basis if isinstance(basis, dict) else {}; neu = {}
        for k in [*dort, *(k for k in eigen if k not in dort)]:
            v = mische(b.get(k, FEHLT), eigen.get(k, FEHLT), dort.get(k, FEHLT), f"{wo} {k}", streit)
            if v is not FEHLT: neu[k] = v
        return neu
    if dort is not FEHLT and dort != basis and dort != eigen: streit.append(wo)
    return eigen
FORMEN = [dict(separators=(",", ":")), {}, dict(indent=1), dict(indent=2), dict(indent=0), dict(separators=(",", ": "), indent=1)]
def schreibe(ziel, daten, vorbild):
    ende = "\n" if vorbild.endswith("\n") else ""; alt = json.loads(vorbild)
    form = next(({**f, "ensure_ascii": e} for e in (False, True) for f in FORMEN if json.dumps(alt, ensure_ascii=e, **f) + ende == vorbild), dict(separators=(",", ":"), ensure_ascii=False))
    ziel.write_text(json.dumps(daten, **form) + ende)

os.chdir(git("rev-parse", "--show-toplevel")); subprocess.run(["git", "fetch", "-q", "origin", "main"])
dateien = Path(os.environ.get("LP_DATEIEN", "../Lernplattform-Dateien")).resolve(); docs = dateien / "docs"
if not docs.is_dir(): sys.exit(f"Fehlt: {docs}. Repo Lernplattform-Dateien daneben klonen und auf den Stand von main bringen.")
regeln = Path(".gitignore").read_text() if Path(".gitignore").exists() else ""
regeln += "\n" + (inhalt("origin/main", ".gitignore") or b"").decode(); ordner = list(dict.fromkeys(re.findall(r"^/(grundschule/bilder/[a-z0-9_-]+)$", regeln, re.M)))
if not ordner: sys.exit("In main ist noch nichts ausgelagert.")

hier = git("ls-files", "--", *ordner)
if hier:
    if git("status", "--porcelain", "-uno") or git("ls-files", "--others", "--exclude-standard", "--", *ordner): sys.exit("Erst alles committen, auch neue Bilder.")
    basis = git("merge-base", "HEAD", "origin/main"); streit = []; n = 0
    if not git("ls-tree", basis, "--", *ordner): sys.exit("main ist schon hineingemergt, die Basis der Bilder ist nicht mehr zu erkennen. Den Merge zurücknehmen und noch einmal aufrufen.")
    if git("-C", str(dateien), "status", "--porcelain"): sys.exit(f"In {dateien} liegt Uncommittetes, bitte erst committen.")
    for z in git("-c", "core.quotepath=off", "diff", "--no-renames", "--name-status", basis, "HEAD", "--", *ordner).splitlines():
        art, p = z.split("\t"); ziel = docs / p; n += 1
        if art == "D": ziel.unlink(missing_ok=True); continue
        ziel.parent.mkdir(parents=True, exist_ok=True); eigen, alt = inhalt("HEAD", p), inhalt(basis, p); dort = ziel.read_bytes() if ziel.exists() else None
        if p.endswith(".json") and dort is not None and dort != alt:
            schreibe(ziel, mische(json.loads(alt) if alt else FEHLT, json.loads(eigen), json.loads(dort), p, streit), dort.decode())
        else:
            if dort is not None and dort != alt and dort != eigen: streit.append(p)
            ziel.write_bytes(eigen)
    print(f"{n} geänderte Dateien nach {dateien} übernommen, dort noch committen.")
    if streit: print("Von beiden Seiten geändert, es gilt der Stand dieses Zweigs, bitte ansehen:", *streit, sep="\n  ")
    git("rm", "-rq", "--", *ordner); git("commit", "-qm", "Bilder der Startseite nach Lernplattform-Dateien umgezogen")
    for o in ordner: shutil.rmtree(o, ignore_errors=True)
    m = subprocess.run(["git", "merge", "--no-edit", "origin/main"], capture_output=True, text=True)
    if m.returncode: print("Beim Mergen von main gibt es Konflikte im Code, bitte lösen und committen:\n" + m.stdout)

for o in ordner:
    l, z = Path(o), docs / o; z.mkdir(parents=True, exist_ok=True)
    if l.is_symlink(): l.unlink()
    elif l.exists(): sys.exit(f"{o} ist ein echter Ordner und nicht im Repo, bitte ansehen.")
    l.symlink_to(z); print("verknüpft", o)

#!/usr/bin/env python3
"""Baut das Grundschulportal in zwei Fassungen (Plan: plan/HEFTE_GESCHUETZT_PLAN.md):

  öffentlich   → dieses Repo (GitHub Pages), ohne Inhalte aus den Zeitschriften
  vollständig  → Repo „lernplattform-privat“ (privat), ausgeliefert nur mit Code über den Cloudflare-Worker

Quellen: inhalte/ hier + lernplattform-privat/quellen/grundschule/ (Themen mit Heft-Belegen, zeitschriften/*.md).
Im privaten Repo landen unter dateien/ nur die Dateien, die sich von der öffentlichen Fassung unterscheiden, und liste.json.

Aufruf (im Ordner grundschule/):
  python3 tools/bauen.py              Texte und Daten
  python3 tools/bauen.py --bilder     zusätzlich Titelseiten und Vorschaubilder erneuern (eigene Titelseite: --bilder gm-73=titel.jpg)
Ort des privaten Repos: neben diesem Repo oder in der Umgebungsvariable LP_HEFTE.
"""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

GS = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(GS / "tools"))
import hefte_trennen as trenner

PRIVAT = Path(os.environ.get("LP_HEFTE") or GS.parent.parent / "lernplattform-privat")
QUELLEN, DATEIEN = PRIVAT / "quellen" / "grundschule", PRIVAT / "dateien"
ZS = "zeitschriften"
ERZEUGT_JS = ["js/blatt/steckbrief-daten.js", "js/blatt/klassenleben-karten.js", "js/blatt/bildquellen-daten.js"]
# weitere geschützte Bilder (z. B. bilder/praxis/m01.webp) liegen in dateien/, geschützte Fassungen von Skripten in quellen/…/js/
PRIV_MAT = QUELLEN / "material.json"        # Material-Seiten aus geschützten Werken, kommen nur in die vollständige Fassung
EIGENE = [b["id"] for b in json.loads((GS / "daten" / "literatur.json").read_text(encoding="utf-8")) if str(b.get("pdf") or (b.get("teile") or [{}])[0].get("pdf")).startswith("buecher/")]
ENTFERNT = {}                                # Datei → geschützte Stücke, die in der öffentlichen Fassung fehlen müssen
PRIV_JS = [p.relative_to(QUELLEN).as_posix() for p in (QUELLEN / "js").rglob("*.js")]


def verlinken(von, nach, ohne=()):
    nach.mkdir(parents=True, exist_ok=True)
    for x in von.iterdir():
        if x.name not in ohne and not (nach / x.name).exists():
            (nach / x.name).symlink_to(x)


def einblenden(von, nach):
    """Geschützte Einzeldateien zu den öffentlichen dazulegen (Ordner, die nur verlinkt sind, werden dafür echte Ordner)."""
    for x in sorted(von.iterdir()):
        z = nach / x.name
        if not z.exists():
            z.symlink_to(x)
        elif x.is_dir() and x.name != ZS:
            if z.is_symlink():
                alt = z.resolve(); z.unlink(); verlinken(alt, z)
            einblenden(x, z)


def geschuetzt(k):
    """Bild (Pfad unter bilder/) gehört zu den geschützten"""
    return k.startswith(ZS + "/") or (DATEIEN / "grundschule" / "bilder" / k).exists()


def arbeitsordner(ziel, voll):
    """Ordner grundschule/ zusammenstellen: Bilder verlinkt, Texte und Daten als Kopie."""
    g = ziel / "grundschule"; g.mkdir(parents=True)
    verlinken(GS, g, {"tools", "inhalte", "daten", "js", "bilder", ZS, "__pycache__"})
    verlinken(GS.parent, ziel, {"grundschule", ".git"})
    for o in ("tools", "daten", "js"):
        shutil.copytree(GS / o, g / o, ignore=shutil.ignore_patterns("__pycache__"))
    for alt in ("themen", "volltext", "heftmaterial"):
        shutil.rmtree(g / "daten" / alt, ignore_errors=True)
    verlinken(GS / "bilder", g / "bilder", {"_v", ZS}); verlinken(GS / "bilder" / "_v", g / "bilder" / "_v", {ZS, "stand.json"})
    shutil.copytree(GS / "inhalte", g / "inhalte")
    (g / ZS).mkdir()
    mat = json.loads(PRIV_MAT.read_text(encoding="utf-8")) if PRIV_MAT.exists() else {}
    if voll and mat:
        m = g / "daten" / "material.json"; m.write_text(json.dumps({**json.loads(m.read_text(encoding="utf-8")), **mat}, ensure_ascii=False, indent=1), encoding="utf-8")
    for p in sorted((QUELLEN / "inhalte").rglob("*.md")):
        rel = p.relative_to(QUELLEN); t = p.read_text(encoding="utf-8"); (g / rel).parent.mkdir(parents=True, exist_ok=True)
        if voll: t = trenner.ohne_marke(t)
        else:
            t, weg = trenner.privates(t, geschuetzt, mat.__contains__)
            if weg: ENTFERNT[rel.as_posix()] = weg
            t = (trenner.klassenleben if rel.parts[1] == "klassenleben" else trenner.buecherregal if rel.name == "buecherregal.md" else trenner.trennen)(t)
        (g / rel).write_text(t, encoding="utf-8")
    if voll:
        shutil.rmtree(g / ZS); (g / ZS).symlink_to(QUELLEN / ZS)
        for o in ("bilder", "bilder/_v"):
            (DATEIEN / "grundschule" / o / ZS).mkdir(parents=True, exist_ok=True)
            (g / o / ZS).symlink_to(DATEIEN / "grundschule" / o / ZS)
        einblenden(DATEIEN / "grundschule" / "bilder", g / "bilder")
        if (QUELLEN / "heftmaterial").is_dir(): (g / "heftmaterial").symlink_to(QUELLEN / "heftmaterial")
        for r in PRIV_JS: shutil.copy(QUELLEN / r, g / r)
        if (QUELLEN / "druckmaterial.json").exists(): druckmaterial(g)
        n = QUELLEN / "nachschlagen.json"   # Wortbilder und Zuordnungen der Seite „Nachschlagen“ (js/nachschlagen.js)
        if n.exists(): (g / "daten" / "nachschlagen.json").write_text(json.dumps(json.loads(n.read_text(encoding="utf-8")), ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        c = DATEIEN / "grundschule" / "daten" / "cover.json"
        if c.exists(): shutil.copy(c, g / "daten" / "cover.json")
    else:
        (g / "daten" / "cover.json").write_text("{}\n", encoding="utf-8")
    return g


def druckmaterial(g):
    """„Zum Ausdrucken“ (plan/DRUCKMATERIAL.md): Angaben von Hand und Kartenrahmen zusammenlegen, nur in der vollständigen Fassung"""
    from druckmaterial import seiten, pruefen
    d = json.loads((QUELLEN / "druckmaterial.json").read_text(encoding="utf-8")); pruefen(d)
    k = json.loads((QUELLEN / "druckmaterial-karten.json").read_text(encoding="utf-8")); aus = []
    for m in d:
        teile = [[t[0], seiten(t[1]), *t[2:]] for t in m["teile"]]
        fehlt = [s for t in teile for s in t[1] if not (DATEIEN / "grundschule" / "druckmaterial" / m["id"] / f"{s}.webp").exists()]
        if m["id"] not in k or fehlt: sys.exit(f"Druckmaterial „{m['id']}“ ist nicht vorbereitet: python3 tools/druckmaterial.py <ordner>")
        aus.append({**{x: y for x, y in m.items() if x != "tafel"}, "teile": teile, **{x: y for x, y in k[m["id"]].items() if x != "mb"}})
    (g / "daten" / "druckmaterial.json").write_text(json.dumps(aus, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def lauf(g, *befehl):
    r = subprocess.run([sys.executable, *befehl], cwd=g, env={**os.environ, "LP_BAU": "1", "LP_HEFTE": str(PRIVAT.resolve())}, capture_output=True, text=True)
    print("   " + "\n   ".join((r.stdout + r.stderr).strip().split("\n")[-14:]))
    if r.returncode not in (0, 1) or "Traceback" in r.stderr:
        sys.exit("Bau abgebrochen – nichts geändert.")
    return r.returncode


def stand(g_voll, bilder):
    """Verzeichnis der Vorschaubilder (vorschau.js) für beide Fassungen; mit --bilder auch die Bilder selbst."""
    s_oef, s_priv = GS / "bilder" / "_v" / "stand.json", PRIVAT / "quellen" / "vorschau-stand.json"
    alles = {**json.loads(s_oef.read_text()), **(json.loads(s_priv.read_text()) if s_priv.exists() else {})}
    ziel = g_voll / "bilder" / "_v" / "stand.json"; ziel.write_text(json.dumps(alles))
    if bilder:
        lauf(g_voll, "tools/cover_erzeugen.py", *[k + "=" + os.path.abspath(v) for k, _, v in (a.partition("=") for a in sys.argv[1:]) if v]); lauf(g_voll, "tools/vorschau_erzeugen.py")
        alles = json.loads(ziel.read_text())
        js = lambda d: json.dumps(d, separators=(",", ":"), sort_keys=True)
        s_oef.write_text(js({k: v for k, v in alles.items() if not geschuetzt(k)}))
        s_priv.write_text(js({k: v for k, v in alles.items() if geschuetzt(k)}))
    def vorschau(ohne_hefte):
        d = {}
        for k in sorted(alles):
            if ohne_hefte and geschuetzt(k): continue
            o, _, n = k.rpartition("/"); d.setdefault(o, []).append(n)
        return "/* automatisch erzeugt: tools/bauen.py – Bilder, zu denen es unter bilder/_v/ eine kleine Vorschau gibt */\nwindow.VORSCHAU_DATEN=" + json.dumps({o: "|".join(n) for o, n in d.items()}, ensure_ascii=False, separators=(",", ":")) + ";\n"
    return vorschau


def git_sha(b):
    return hashlib.sha1(b"blob %d\0" % len(b) + b).hexdigest()


def schreiben(ziel, b):
    if ziel.exists() and ziel.read_bytes() == b: return
    ziel.parent.mkdir(parents=True, exist_ok=True); ziel.write_bytes(b)


def main():
    if not (QUELLEN / ZS).is_dir():
        sys.exit(f"Das private Repo „lernplattform-privat“ fehlt (gesucht: {PRIVAT}).\nBitte einmoritz-spec/lernplattform-privat neben dieses Repo klonen (oder LP_HEFTE setzen), sonst gehen Heftinhalte verloren.")
    falsch = [str(p.relative_to(GS)) for p in (GS / "inhalte").rglob("*.md") if trenner.HAT_HEFT.search(p.read_text(encoding="utf-8")) or re.search(rf"(?m)^quelle:.*(?<![\w-]){trenner.HEFT}\s", p.read_text(encoding="utf-8"))]
    if falsch:
        sys.exit("Diese Dateien enthalten Heft-Belege und gehören nach lernplattform-privat/quellen/grundschule/:\n  " + "\n  ".join(falsch))
    falsch = [str(p.relative_to(GS)) for p in (GS / "inhalte").rglob("*.md") if trenner.PRIVAT in (t := p.read_text(encoding="utf-8")) or any(geschuetzt(b) for b in re.findall(r"!\[[^\]]*\]\(([^)\s]+)", t))]
    if falsch:
        sys.exit("Diese Dateien enthalten Geschütztes ([[privat]] oder geschützte Bilder) und gehören nach lernplattform-privat/quellen/grundschule/:\n  " + "\n  ".join(falsch))
    doppelt = [str(p.relative_to(QUELLEN)) for p in (QUELLEN / "inhalte").rglob("*.md") if (GS / p.relative_to(QUELLEN)).exists()]
    if doppelt:
        sys.exit("Diese Dateien gibt es in beiden Repos (gültig ist nur die im privaten):\n  " + "\n  ".join(doppelt))
    with tempfile.TemporaryDirectory(prefix="lp-bau-") as t:
        voll, oeff = arbeitsordner(Path(t) / "voll", True), arbeitsordner(Path(t) / "oeffentlich", False)
        print("Vollständige Fassung"); f1 = lauf(voll, "tools/build.py")
        vorschau = stand(voll, "--bilder" in sys.argv)
        if "--bilder" in sys.argv: lauf(voll, "tools/build.py")   # Galerie mit den neuen Bildern
        print("Öffentliche Fassung"); f2 = lauf(oeff, "tools/build.py")
        for g in (voll, oeff): lauf(g, "tools/arten_themen.py")   # wo eine Art sonst noch vorkommt
        for g, ohne in ((voll, False), (oeff, True)):
            (g / "daten" / "vorschau.js").write_text(vorschau(ohne), encoding="utf-8")
        # „S.“ aus eigener Literatur ist ohne Code nur eine Angabe: Hinweis „öffnet das PDF …“ weglassen
        if EIGENE:
            hinweis = re.compile(r'(data-buch=\\?"(?:' + "|".join(EIGENE) + r')\|[^>]*?)\\nöffnet das PDF auf S\. \d+')
            for p in (oeff / "daten").rglob("*.json"):
                alt = p.read_text(encoding="utf-8"); neu = hinweis.sub(r"\1", alt)
                if neu != alt: p.write_text(neu, encoding="utf-8")
        # Gegenprobe: kein geschützter Satz (8 Wörter am Stück) in der öffentlichen Fassung
        if ENTFERNT:
            offen = set().union(*(trenner.folgen(p.read_text(encoding="utf-8")) for p in [*(oeff / "daten").rglob("*.json"), *(oeff / r for r in ERZEUGT_JS)] if p.name not in ("lehrplaene.json", "bilder.json")))
            treffer = [f"{d}: „… {f} …“" for d, l in ENTFERNT.items() for s in l for f in list(trenner.folgen(re.sub(r"(?m)^fotos: .*$", "", s)) & offen)[:1]]   # Fotonachweise sind nur Namen
            if treffer: sys.exit("Geschützter Text steht auch in der öffentlichen Fassung – [[privat]] ergänzen oder umformulieren:\n  " + "\n  ".join(treffer[:20]))
            print(f"   {sum(map(len, ENTFERNT.values()))} geschützte Stücke aus {len(ENTFERNT)} Dateien herausgenommen")
        rel = lambda g: {p.relative_to(g).as_posix() for p in (g / "daten").rglob("*") if p.is_file()} | set(ERZEUGT_JS) | set(PRIV_JS)
        a, b = rel(voll), rel(oeff)
        rest = [r for r in b if r.endswith((".json", ".js")) and re.search(rf'data-buch=\\?"{trenner.HEFT}\|', (oeff / r).read_text(encoding="utf-8"))]
        if rest: sys.exit("In der öffentlichen Fassung stehen noch Heft-Belege: " + ", ".join(rest[:8]))
        for r in b: schreiben(GS / r, (oeff / r).read_bytes())
        for p in (GS / "daten").rglob("*"):
            if p.is_file() and p.relative_to(GS).as_posix() not in b: p.unlink()
        for p in sorted((GS / "daten").rglob("*"), reverse=True):
            if p.is_dir() and not any(p.iterdir()): p.rmdir()
        nur = {r for r in a if r not in b or (voll / r).read_bytes() != (oeff / r).read_bytes()}
        for r in nur: schreiben(DATEIEN / "grundschule" / r, (voll / r).read_bytes())
        for p in [*(DATEIEN / "grundschule" / "daten").rglob("*"), *(DATEIEN / "grundschule" / "js").rglob("*")]:
            if p.is_file() and p.relative_to(DATEIEN / "grundschule").as_posix() not in nur: p.unlink()
    liste = []
    for p in sorted((DATEIEN / "grundschule").rglob("*")):
        if p.is_file():
            c = p.read_bytes(); liste.append([p.relative_to(DATEIEN).as_posix(), git_sha(c)[:12], len(c)])
    # Online-PDFs, die der Worker durchreicht („leser“ in literatur.json): nur diese Adressen ruft er ab
    extern = {b["id"]: b["pdf"].split("#")[0] for b in json.loads((GS / "daten" / "literatur.json").read_text(encoding="utf-8")) if b.get("leser")}
    schreiben(DATEIEN / "extern.json", json.dumps(extern, ensure_ascii=False, indent=0).encode())
    s = json.dumps(liste, ensure_ascii=False, separators=(",", ":")); st = hashlib.sha1(s.encode()).hexdigest()[:12]
    schreiben(DATEIEN / "liste.json", ('{"stand":"' + st + '","dateien":' + s + "}").encode()); schreiben(DATEIEN / "stand.json", ('{"stand":"' + st + '"}').encode())
    print(f"Fertig: {len(nur)} Daten-Dateien nur geschützt, zusammen {len(liste)} geschützte Dateien, {sum(x[2] for x in liste) / 1e6:.0f} MB")
    if len(liste) > 19000: print("  ! Cloudflare erlaubt höchstens 20.000 Dateien je Worker")
    return f1 or f2


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Hörbeispiele der Sammlung „Instrumente“ (tools/instrumente.py) aus einzeln aufgenommenen Tönen echter Instrumente zusammensetzen.
Alle Instrumente mit Tonhöhe spielen dieselbe Melodie (Beethoven, „Freude, schöner Götterfunken“, gemeinfrei), so lassen sich die Klangfarben vergleichen.

Quellen, alle frei (Ordner mit den entpackten npm-Paketen als erstes Argument):
  <ordner>/c           tiny-orchestra: Töne aus Versilian Studios Chamber Orchestra 2 CE, CC0
  <ordner>/s           supersonic-scsynth-samples: Schlagzeug und Tabla von freesound.org, CC0
  <ordner>/t/<name>    tonejs-instrument-<name>-mp3 (N. Brosowsky), CC BY 3.0
  <ordner>/djembe.ogg  „Djembe accompaniment“ von Michi Henning, Wikimedia Commons, CC0
Aufruf:   python3 tools/instrumentklaenge.py <ordner>       braucht ffmpeg und numpy
Erzeugt:  klang/instrumente/*.mp3"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np

SR = 44100
ZIEL = Path(__file__).resolve().parent.parent / "klang" / "instrumente"
Q = Path(sys.argv[1])
ORCH = Q / "c/package/samples"
MANIFEST = json.loads(next(ORCH.glob("*.json")).read_text())["instruments"]
HALB = {"C": 0, "Cs": 1, "D": 2, "Ds": 3, "E": 4, "F": 5, "Fs": 6, "G": 7, "Gs": 8, "A": 9, "As": 10, "B": 11}
# Abstand zum Grundton in Halbtönen, Länge in Vierteln
FREUDE = [(4, 1), (4, 1), (5, 1), (7, 1), (7, 1), (5, 1), (4, 1), (2, 1), (0, 1), (0, 1), (2, 1), (4, 1), (4, 1.5), (2, .5), (2, 2)]
VIERTEL = .5


def lade(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).astype(float)


STIMMUNG = {"harp": 25}     # die Harfenaufnahmen klingen durchweg etwa 25 Cent zu tief


def toene(name):
    """→ [(MIDI-Nummer, Datei, Verstimmung in Cent, Vorlauf in Sekunden)]"""
    if name in MANIFEST:
        return [(s["midi"], ORCH / s["file"], s.get("tune", 0) + STIMMUNG.get(name, 0), s.get("offset", 0)) for s in MANIFEST[name]["samples"] if s.get("vel", 1) == 1]
    aus = []
    for p in (Q / "t" / name / "package").glob("*.mp3"):
        m = re.fullmatch(r"([A-G]s?)(\d)", p.stem)
        aus.append((12 * (int(m[2]) + 1) + HALB[m[1]], p, 0, 0))
    return sorted(aus)


def ton(liste, midi, dauer, los):
    m, p, tune, ab = min(liste, key=lambda t: (abs(t[0] - midi), t[0]))
    x = lade(p)[int(ab * SR):]
    laut = np.abs(x) > .02 * np.abs(x).max()
    x = x[max(0, int(np.argmax(laut)) - 200):]
    f = 2 ** ((midi - m + tune / 100) / 12)
    n = min(int((dauer + los) * SR), int(len(x) / f) - 1)
    y = np.interp(np.arange(n) * f, np.arange(len(x)), x)
    halt, k = int(dauer * SR), int(los * SR)
    h = np.ones(n)
    if n > halt:
        h[halt:] = np.cos(np.linspace(0, np.pi / 2, k))[:n - halt] ** 2
    ende = min(400, n)
    h[-ende:] *= np.linspace(1, 0, ende)
    y *= h
    return y / (np.sqrt(np.mean(y[:int(.4 * SR)] ** 2)) + 1e-9) * .1    # Töne gleich laut


def mische(ereignisse, dauer):
    aus = np.zeros(int(dauer * SR))
    for t, y in ereignisse:
        a = int(t * SR)
        y = y[:max(0, len(aus) - a)]
        aus[a:a + len(y)] += y
    return aus


def schreibe(name, x):
    x = x / np.abs(x).max() * .8
    k = min(len(x), int(.25 * SR))
    x[-k:] *= np.linspace(1, 0, k)
    ZIEL.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-18:TP=-2:LRA=11", "-ar", str(SR), "-c:a", "libmp3lame", "-b:a", "80k", str(ZIEL / f"{name}.mp3")], input=x.astype(np.float32).tobytes(), check=True)
    print(name, round(len(x) / SR, 1), "s")


def melodie(name, quelle, grund, klingt):
    l, t, e = toene(quelle), .05, []
    for h, d in FREUDE:
        e.append((t, ton(l, grund + h, d * VIERTEL * .96, klingt)))
        t += d * VIERTEL
    schreibe(name, mische(e, t + klingt + .3))


def umfang(name, quelle, tief, hoch, klingt):
    """Tiefer Ton, dann hoher Ton"""
    l = toene(quelle)
    schreibe(name + "-tief-hoch", mische([(.05, ton(l, tief, 1.5, klingt)), (2.1 + klingt / 2, ton(l, hoch, 1.5, klingt))], 4 + 1.5 * klingt))


# Datei, Quelle, Grundton der Melodie, tiefer Ton, hoher Ton, Ausklang in Sekunden
MELODIE = [
    ("geige", "violins", 72, 55, 86, .12), ("bratsche", "violas", 60, 48, 79, .12), ("cello", "celli", 48, 36, 71, .14), ("kontrabass", "basses", 36, 28, 59, .14),
    ("harfe", "harp", 60, 28, 95, 1.2), ("querfloete", "flute", 72, 60, 93, .1), ("oboe", "oboe", 72, 58, 86, .1), ("klarinette", "clarinet", 60, 50, 86, .1), ("fagott", "bassoon", 48, 34, 72, .1),
    ("horn", "horn", 53, 33, 74, .14), ("trompete", "trumpet", 60, 53, 81, .12), ("posaune", "trombone", 48, 34, 65, .14), ("tuba", "tuba", 41, 29, 62, .14),
    ("glockenspiel", "glockenspiel", 84, 79, 103, 1.2), ("marimba", "marimba", 60, 41, 89, .6),
    ("saxophon", "saxophone", 60, 49, 81, .1), ("klavier", "piano", 60, 24, 96, .3), ("orgel", "organ", 60, 36, 81, .15),
    ("gitarre", "guitar-acoustic", 52, 40, 72, .3), ("egitarre", "guitar-electric", 60, 40, 79, .2), ("ebass", "bass-electric", 36, 28, 58, .15),
]


def rhythmus(name, schlaege, dauer, laut=None):
    """schlaege: [(Sekunde, Datei, Lautstärke)]"""
    schreibe(name, mische([(t, lade(p) * g) for t, p, g in schlaege], dauer))


def main():
    for d, q, g, tief, hoch, k in MELODIE:
        melodie(d, q, g, k)
        umfang(d, q, tief, hoch, k)
    o = lambda n: ORCH / n
    rhythmus("triangel", [(.05, o("triangle/hit1.mp3"), 1), (1.3, o("triangle/hit2.mp3"), 1), (2.5, o("triangle/muted1.mp3"), .8), (2.8, o("triangle/muted1.mp3"), .8), (3.1, o("triangle/hit1.mp3"), 1)], 6.4)
    rhythmus("becken", [(.05, o("cymbal/crash1.mp3"), 1), (3.6, o("cymbal/swell1.mp3"), 1)], 9.2)
    rhythmus("grosse-trommel", [(.05 + i * .8, o(f"bassdrum/hit{i % 2 + 1}.mp3"), 1) for i in range(5)], 5.4)
    kl = [0, .5, .75, 1, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3]
    rhythmus("kleine-trommel", [(.05 + t * .8, o(f"snare/hit{i % 2 + 1}.mp3"), 1 if t % 1 == 0 else .6) for i, t in enumerate(kl)] + [(3.1, o("snareRoll/roll1.mp3"), .8)], 6.1)
    rhythmus("holzblock", [(.05 + t * .5, o(f"woodblock/hit{i % 2 + 1}.mp3"), 1) for i, t in enumerate([0, 1, 1.5, 2, 3, 4, 4.5, 5, 5.5, 6])], 3.6)
    p, r = toene("timpani"), toene("timpaniRoll")
    schreibe("pauken", mische([(.05, ton(p, 48, 1.2, .5)), (.8, ton(p, 43, .5, .3)), (1.2, ton(p, 43, .5, .3)), (1.6, ton(p, 48, 1, .4)), (2.4, ton(r, 43, 2.4, .5)), (4.8, ton(p, 48, 2, 1))], 7.6))
    s = lambda n: Q / f"s/package/samples/drum_{n}.flac"
    e, b = [], .28                                                            # Rockrhythmus in Achteln, drei Takte und ein Schlusslauf
    for takt in range(3):
        for i in range(8):
            z = .05 + (takt * 8 + i) * b
            e.append((z, s("cymbal_closed"), .5 if i % 2 else .7))
            if i in (0, 4, 5): e.append((z, s("bass_hard"), 1))
            if i in (2, 6): e.append((z, s("snare_hard"), .9))
    z = .05 + 24 * b
    for i, n in enumerate(["snare_hard", "snare_hard", "tom_hi_hard", "tom_hi_hard", "tom_mid_hard", "tom_mid_hard", "tom_lo_hard", "tom_lo_hard"]):
        e.append((z + i * b / 2, s(n), .9))
    e += [(z + 4 * b, s("splash_hard"), .9), (z + 4 * b, s("bass_hard"), 1)]
    rhythmus("schlagzeug", e, z + 4 * b + 2.4)
    schreibe("tabla", lade(Q / "s/package/samples/loop_tabla.flac"))
    schreibe("djembe", lade(Q / "djembe.ogg"))


if __name__ == "__main__":
    main()

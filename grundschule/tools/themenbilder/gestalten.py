"""Bilder für „Unterricht gestalten“, aufgeteilt auf gestalten_a.py bis gestalten_e.py.
Nur einen Teil laden: GESTALTEN=a python3 tools/themenbilder/bauen.py gestalten"""
import importlib, os
for teil in os.environ.get("GESTALTEN", "abcde"): importlib.import_module("gestalten_" + teil)

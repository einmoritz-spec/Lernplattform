"""Ablageorte der Heftinhalte im privaten Repo „lernplattform-privat“ (neben diesem Repo oder LP_HEFTE)."""
import os
from pathlib import Path

PRIVAT = Path(os.environ.get("LP_HEFTE") or Path(__file__).resolve().parents[4] / "lernplattform-privat")


class Ort:
    """BASIS / "zeitschriften" → Quellen (Texte), alles andere (bilder, daten) → ausgelieferte Dateien."""
    def __truediv__(self, ordner):
        return PRIVAT / ("quellen" if ordner == "zeitschriften" else "dateien") / "grundschule" / ordner


BASIS = Ort()

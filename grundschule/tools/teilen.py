"""Teilt eine Sammeldatei (@@@ id) in einzelne Themen-Dateien auf."""
import sys, re
from pathlib import Path
quelle = Path(sys.argv[1]); fach = sys.argv[2]
ziel = Path(__file__).resolve().parent.parent / "inhalte" / fach
teile = re.split(r"^@@@ (\S+)\s*$", quelle.read_text(encoding="utf-8"), flags=re.M)
for i in range(1, len(teile), 2):
    (ziel / f"{teile[i]}.md").write_text(teile[i + 1].strip() + "\n", encoding="utf-8")
    print("  ", teile[i])
quelle.unlink()

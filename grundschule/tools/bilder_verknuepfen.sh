#!/usr/bin/env bash
# Verbindet die ausgelagerten Bildordner mit dem Repo Lernplattform-Dateien (liegt neben diesem Repo, sonst LP_DATEIEN=/pfad).
# Danach arbeiten Server, Tests und alle Bild-Werkzeuge wie gewohnt mit grundschule/bilder/<ordner>/, geschrieben wird aber ins andere Repo.
# Liegen in einem der Ordner noch eigene Dateien (etwa nach dem Zusammenführen eines älteren Zweigs), ziehen sie mit um.
# Deshalb in älteren Zweigen ZUERST main hineinmergen, sonst überschreibt der alte Stand neuere Bilder. Neuer Ordner: in .gitignore eintragen, dann erneut aufrufen.
set -euo pipefail
cd "$(dirname "$0")/../.."
ZIEL="$(realpath -m "${LP_DATEIEN:-../Lernplattform-Dateien}")/docs"
[ -d "$ZIEL" ] || { echo "Fehlt: $ZIEL (Repo Lernplattform-Dateien daneben klonen, main aktuell)"; exit 1; }
for o in $(sed -n 's#^/\(grundschule/bilder/[a-z0-9_-]*\)$#\1#p' .gitignore); do
  [ -L "$o" ] && { ln -sfn "$ZIEL/$o" "$o"; echo "verknüpft  $o"; continue; }
  mkdir -p "$ZIEL/$o"
  if [ -d "$o" ]; then
    n=$(find "$o" -type f | wc -l)
    m=$(git ls-tree -r --name-only origin/main -- "$o" 2>/dev/null | wc -l)
    [ "$m" -gt 0 ] && { echo "Halt: $o liegt in main noch hier, der Umzug ist noch nicht erfolgt"; exit 1; }
    git merge-base --is-ancestor origin/main HEAD || { echo "Halt: zuerst origin/main hineinmergen, $o enthält $n Dateien"; exit 1; }
    cp -a "$o/." "$ZIEL/$o/"; git rm -rq --cached --ignore-unmatch "$o"; rm -r "$o"; echo "umgezogen  $o ($n Dateien)"
  fi
  ln -s "$ZIEL/$o" "$o"; echo "verknüpft  $o"
done

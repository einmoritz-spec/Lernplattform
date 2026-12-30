#!/usr/bin/env bash
# Baut den Windows-Installer der Lernplattform (Mathe, Englisch, Grundschule).
# Aufruf aus dem Repo:  bash desktop/bauen.sh  [Version, z. B. 1.0.3]
# Ergebnis: desktop/dist/Lernplattform-Setup-<Version>.exe
set -euo pipefail
cd "$(dirname "$0")"
REPO="$(cd .. && pwd)"

# Version: Argument, sonst Datum (Jahr.MonatTag.StundeMinute) – jede neue exe ist höher als die alte,
# dann ersetzt der Installer die alte Fassung sauber.
VERSION="${1:-$(date +%Y).$(date +%-m%d).$((10#$(date +%H%M)))}"
node -e "const f='package.json',p=require('./'+f);p.version='$VERSION';require('fs').writeFileSync(f,JSON.stringify(p,null,2)+'\n')"

# 1) Symbol aus icon.svg
mkdir -p res
rsvg-convert -w 256 -h 256 "$REPO/icon.svg" -o icon.png
for s in 16 24 32 48 64 128 256; do rsvg-convert -w $s -h $s "$REPO/icon.svg" -o res/i$s.png; done
convert res/i16.png res/i24.png res/i32.png res/i48.png res/i64.png res/i128.png res/i256.png res/icon.ico
rm -f res/i*.png

# 2) Inhalte ohne Pläne, Werkzeuge, Doku und Tests nach web/ kopieren
rm -rf web && mkdir web
tar -C "$REPO" -cf - \
  --exclude='./.git' --exclude='./desktop' --exclude='*.md' --exclude='*.py' --exclude='__pycache__' \
  --exclude='./grundschule/plan' --exclude='./grundschule/tools' \
  --exclude='./mathe/tests' --exclude='./mathe/docs' --exclude='./mathe/package.json' \
  --exclude='./englisch/tools' --exclude='./sw.js' \
  . | tar -C web -xf -
# Zeitschrifteninhalte aus dem privaten Repo „lernplattform-privat“ (neben diesem Repo oder LP_HEFTE) – die exe damit nicht weitergeben
HEFTE="${LP_HEFTE:-$REPO/../lernplattform-privat}/dateien"
if [ -d "$HEFTE/grundschule" ]; then cp -r "$HEFTE/grundschule" web/; else echo "Ohne Zeitschriften (lernplattform-privat fehlt)"; fi
# Große Bilder der Startseite aus dem Repo „Lernplattform-Dateien“ (Ordner docs/, neben diesem Repo oder LP_DATEIEN)
find web -type l -delete
DATEIEN="${LP_DATEIEN:-$REPO/../Lernplattform-Dateien}/docs/grundschule"
[ -d "$DATEIEN" ] || { echo "Fehlt: $DATEIEN (Repo Lernplattform-Dateien daneben klonen)"; exit 1; }
cp -r "$DATEIEN" web/
echo "Inhalte: $(du -sh web | cut -f1)"

# 3) Programm packen (Electron, ohne Installer)
[ -d node_modules/electron-builder ] || npm install --no-audit --no-fund
rm -rf dist
npx electron-builder --win dir --x64 --publish never
Q=dist/win-unpacked
rm -f "$Q/resources/elevate.exe" "$Q/resources/app-update.yml"   # nicht gebraucht (elevate.exe = Admin-Helfer)

# 4) Inhalte neben das Programm legen; die Grundschul-Bilder kommen als eigenes Zip
#    (jede Datei muss unter 500 MB bleiben, sonst lässt sie sich nicht über den Chat schicken)
mkdir -p "$Q/resources/web"
tar -C web --exclude='./grundschule/bilder' --exclude='./grundschule/zeitschriften/pdf' -cf - . | tar -C "$Q/resources/web" -xf -
BILDER="dist/Lernplattform-Bilder-$VERSION.zip"
(cd web && zip -q -0 -r "../$BILDER" grundschule/bilder $([ -d grundschule/zeitschriften/pdf ] && echo grundschule/zeitschriften/pdf))

# 5) Installer mit NSIS (makensis, läuft nativ unter Linux)
{ echo "; automatisch erzeugt (ohne resources/web, das wird als Ganzes entfernt)"
  (cd "$Q" && find . -type f -not -path './resources/web/*' | sed 's|^\./||' | sort) | while read -r f; do echo "Delete \"\$INSTDIR\\${f//\//\\}\""; done
  (cd "$Q" && find . -mindepth 1 -type d -not -path './resources/web*' | sed 's|^\./||' | sort -r) | while read -r d; do echo "RMDir \"\$INSTDIR\\${d//\//\\}\""; done
} > dateien_weg.nsh
echo "File /r \"$Q/*\"" > dateien_rein.nsh
GROESSE_KB=$(( $(du -sk "$Q" | cut -f1) + $(du -skc web/grundschule/bilder web/grundschule/zeitschriften/pdf 2>/dev/null | tail -1 | cut -f1) ))
VI=$(echo "$VERSION" | awk -F. '{printf "%d.%d.%d.0", $1, $2, $3}')
makensis -V2 -DVERSION="$VERSION" -DVIVERSION="$VI" -DAUSGABE="dist/Lernplattform-Setup-$VERSION.exe" \
  -DBILDERZIP="Lernplattform-Bilder-$VERSION.zip" -DGROESSE_KB=$GROESSE_KB installer.nsi
rm -f dateien_weg.nsh dateien_rein.nsh
ls -la dist/*.exe dist/*.zip

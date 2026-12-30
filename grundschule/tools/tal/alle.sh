#!/bin/bash
# Rechnet und packt Bilder, eins nach dem anderen (zwei zugleich sprengen den Speicher): alle.sh [see-breit-sommer …], ohne Angabe alle 32. Vorhandene in $AUS bleiben, solange FEHLT=1 gesetzt ist
cd "$(dirname "$0")"; Z=../../bilder/tal; T=${TMP_TAL:-/tmp/tal}; mkdir -p $Z $T; declare -A G=([breit]=1.7 [tablet]=2.4 [hoch]=2.6 [flach]=1.6)
L=("$@"); [ ${#L[@]} = 0 ] && for j in sommer winter herbst fruehling; do for f in breit hoch flach tablet; do for o in wiese see; do L+=($o-$f-$j); done; done; done
for n in "${L[@]}"; do [ -n "$FEHLT" ] && [ -f $Z/$n-farbe.webp ] && continue; IFS=- read o f j <<< "$n"; python3 szene.py $o $f $j $T/$n ${G[$f]} 14 > $T/$n.log 2>&1 && python3 packen.py $T/$n $Z/$n && cp $T/$n-masse.json $T/masse-$o-$f.json && rm -f $T/$n-himmel.exr $T/$n-sonne.exr || tail -5 $T/$n.log; done

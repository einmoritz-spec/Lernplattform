cd /tmp/alpen; . v/bin/activate; export SP=14; lauf(){ for a in "$@"; do set -- $a; python nahsitz.py $1 $2 /tmp/alpen/ns-$1-$2.png 2>&1 | grep ">>\|Error"; done; }
lauf "fels sommer" "wand sommer" "zirbe sommer" "laerche sommer" "laerche herbst" "fichte sommer" & lauf "fels winter" "wand winter" "zirbe winter" "laerche winter" "fichte winter" & wait; echo FERTIG

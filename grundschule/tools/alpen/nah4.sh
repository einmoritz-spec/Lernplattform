# alle Sitzplätze: 10 Bildpunkte je cm und ganz nah mit 30 (-n)
cd /tmp/alpen; . v/bin/activate; export SP=${SP:-10}; lauf(){ for a in "$@"; do set -- $a; NAH=1 python nahsitz.py $1 $2 /tmp/alpen/ns-$1-$2-n.png 2>&1 | grep ">>\|Error"; NAH= python nahsitz.py $1 $2 /tmp/alpen/ns-$1-$2.png 2>&1 | grep ">>\|Error"; done; }
lauf "fels sommer" "fichte sommer" "zirbe sommer" "laerche sommer" "laerche herbst" "wand sommer" & lauf "fels winter" "fichte winter" "zirbe winter" "laerche winter" "wand winter" & wait; echo FERTIG

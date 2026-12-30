"""Schreibt die Maße aus szene.py (masse-<ort>-<format>.json) in js/szene-tal.js:  python3 eintragen.py [ordner=/tmp/tal]"""
import json, re, sys, glob, os
O = sys.argv[1] if len(sys.argv) > 1 else "/tmp/tal"; P = os.path.dirname(os.path.abspath(__file__)) + "/../../js/szene-tal.js"; s = open(P).read(); M = re.search(r"/\*MASSE\*/(.*?)/\*\*/", s)[1]
alt = json.loads(M); alt.update({os.path.basename(f)[6:-5]: json.load(open(f)) for f in glob.glob(O + "/masse-*.json")})
open(P, "w").write(re.sub(r"/\*MASSE\*/.*?/\*\*/", lambda _: "/*MASSE*/" + json.dumps(dict(sorted(alt.items())), separators=(",", ":")) + "/**/", s)); print(sorted(alt))

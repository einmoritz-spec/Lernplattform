"""Trägt die gemalten Bilder ein: Farben nach js/szene-bunt.js, Bilder und Plätze der Tiere (tiere.json) nach bilder/buntstift. Was nicht neu gemalt wurde, bleibt, wie es ist. python3 eintragen.py <ziel von malen.py>"""
import sys, os, re, json, glob, shutil
hier = os.path.dirname(os.path.abspath(__file__)); quelle, ziel = sys.argv[1], os.path.join(hier, '../../bilder/buntstift'); js = os.path.join(hier, '../../js/szene-bunt.js'); s = open(js).read()
F = dict(re.findall(r'"([^"]+)": "([^"]*)"', re.search(r'const FARBEN = \{(.*?)\};', s, re.S)[1])); T = json.load(open(ziel + '/tiere.json')) if os.path.exists(ziel + '/tiere.json') else {}
for f in sorted(glob.glob(quelle + '/_teile/*.json')):
    n = os.path.basename(f)[:-5]; d = json.load(open(f)); T[n] = d['tiere']
    if n.endswith('-pc'): F[n[:-3]] = ''.join(c[1:] for c in d['farben'])
for f in glob.glob(quelle + '/*.webp'): shutil.copy(f, ziel)
for f in glob.glob(ziel + '/*-t*.webp'):      # Ausschnitte, die es nicht mehr gibt
    n, i = re.fullmatch(r'(.+)-t(\d+)\.webp', os.path.basename(f)).groups() if re.search(r'-t\d+\.webp$', f) else (None, 0)
    if n in T and int(i) >= len(T[n]): os.remove(f)
json.dump(T, open(ziel + '/tiere.json', 'w'), separators=(',', ':'))
s = re.sub(r'const FARBEN = \{.*?\};', lambda m: 'const FARBEN = {' + ', '.join(f'"{k}": "{v}"' for k, v in F.items()) + '};', s, count=1, flags=re.S); open(js, 'w').write(s); print(len(F), 'Farbreihen,', len(T), 'Bilder,', sum(map(len, T.values())), 'Tiere')

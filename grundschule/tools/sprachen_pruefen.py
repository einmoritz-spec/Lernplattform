#!/usr/bin/env python3
"""Prüft, ob alle festen Texte auf Arbeitsblättern (Aufgabenstellungen, Forscherfragen, Erklärkästen,
Feedback-Sätze) in allen Sprachen übersetzt sind. Aufruf: python3 tools/sprachen_pruefen.py
Fehlende Sätze in js/blatt/sprachen-neu2.js (Format: Deutsch|en|uk|ar|tr|ru|fa|pl|ro|ps|ckb|kmr|ur) ergänzen."""
import re, glob, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
ALT = ["en","uk","ar","tr","ru","fa","pl","ro"]; NEU = ALT + ["ps","ckb","kmr","ur"]
norm = lambda s: re.sub(r"\s+", " ", s).strip()
wb = {}; reihe = []
for f in ["js/blatt/sprachen-1.js", "js/blatt/sprachen-2.js"]:
    for z in open(f, encoding="utf8").read().split("\n"):
        t = z.split("|")
        if len(t) == 9 and not t[0].strip().startswith("Reihenfolge"): k = norm(t[0]); reihe.append(k); wb[k] = set(ALT)
for c in ["ps","ckb","kmr","ur"]:
    roh = open(f"js/blatt/sprachen-{c}.js", encoding="utf8").read().split("`")[1].strip("\n").split("\n")
    if len(roh) != len(reihe): print(f"!! sprachen-{c}.js hat {len(roh)} Zeilen, erwartet {len(reihe)}")
    for i, z in enumerate(roh):
        if i < len(reihe) and z.strip(): wb[reihe[i]].add(c)
for f in glob.glob("js/blatt/sprachen-neu*.js"):
    for z in open(f, encoding="utf8").read().split("\n"):
        t = z.split("|")
        if len(t) == 13: wb.setdefault(norm(t[0]), set()).update(NEU)
ORDNUNG = re.compile(r"^(?:(?:Fall|Vergleichsstufe|Vergangenheitsform|Vergangenheit|Steigerungsstufe|Person|Stelle)\b|(?:und|oder|bis) \d+\.$)")
def teilen(x):
    l = []
    for t in re.split(r"(?<=[.?!])\s+", x):
        if l and ((re.search(r"\d\.$", l[-1]) and ORDNUNG.match(t)) or re.search(r"(?:^|\s)(?:d\. h|z\. B|u\. a|o\. Ä|u\. U|bzw|ca|evtl|ggf|vgl)\.$", l[-1]) or (re.search(r"(?:^|\s)[dzuo]\.$", l[-1]) and re.match(r"(?:h|B|a|Ä|U)\.", t))): l[-1] += " " + t
        else: l.append(t)
    return l
saetze = lambda x: [s for s in ([x] if "{" in x else []) + teilen(norm(x.replace("\\n", " "))) if s]
texte = set()
ohneM = lambda t: re.sub(r"\{c\|([^}]*)\}", r"\1", t.replace("**", ""))
for f in glob.glob("js/blatt/dre/*.js"):   # Duden „150 Rechenübungen“: Merkkästen (Titel, Text, weitere Absätze p) – Beispiele bleiben deutsch
    s = open(f, encoding="utf8").read()
    texte.update(ohneM(x) for x in re.findall(r'\btitel:\s*"([^"]+)"', s))
    texte.update(ohneM(x) for x in re.findall(r'\b(?:text|p):\s*"([^"]+)"', s) if not x.startswith("a)") and "\\n" not in x)
    texte.update(ohneM(x) for x in re.findall(r'const (?!QU\b)[A-Z0-9]+ = "([A-ZÄÖÜ][^"]{20,})"', s))
for f in glob.glob("js/blatt/*.js") + glob.glob("js/blatt/bwgs/*.js") + glob.glob("js/blatt/ssf/*.js") + glob.glob("js/blatt/mmg/*.js") + glob.glob("js/blatt/dre/*.js"):
    if "sprachen" in f: continue
    s = open(f, encoding="utf8").read()
    texte.update(re.findall(r'anw:\s*"([^"]+)"', s))
    if "/ssf/" in f: texte.update(re.findall(r'\btab\("([^"]+)"', s))   # ssf/blaetter.js: Tabellen-Aufgaben tab(anw, …)
    for m in re.finditer(r'[A-Z_]*(?:ANW|FRAGE)[A-Z_]*\s*=\s*[\[{](.*?)[\]}];', s, re.S):
        texte.update(x for x in re.findall(r'"([^"]{6,})"', m.group(1)) if x[0].isupper())
    texte.update(re.findall(r'text:\s*(?:d\s*=>\s*)?(?:[^"]*\?\s*)?"([A-ZÄÖÜ][^"]{8,}[.?!])"', s) if "erklaer" in f else [])
    if f.endswith("regeln-deutsch.js"):   # Merkkästen: Titel und Text (Beispiel bleibt deutsch)
        texte.update(re.findall(r'titel:\s*"([^"]+)"', s)); texte.update(re.findall(r'\btext:\s*"([^"]+)"', s))
    for m in re.finditer(r'BLUME_STUFEN\s*=\s*\[(.*?)\];', s, re.S): texte.update(re.findall(r'"(Ich[^"]+|Fast[^"]+)"', m.group(1)))
fehlt = {}
for t in sorted(texte):
    if t.startswith("Lea hat"): continue
    for s in saetze(t):
        weg = [c for c in NEU if c not in wb.get(s, set())]
        if weg: fehlt[s] = weg
# Zusätzlich im Browser: alle Bausteine, jede Auswahl (Aufbau usw.) und alle Themen-Bausteine wirklich erzeugen
# und deren Aufgabenstellungen prüfen – so fällt auch auf, was erst beim Erzeugen entsteht.
try:
    import subprocess, time, asyncio
    from playwright.async_api import async_playwright
    srv = subprocess.Popen(["python3", "-m", "http.server", "8799"], cwd="..", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1.5)
    JS = r"""()=>{
 const out=new Set(); const add=t=>{ if(typeof t==='string'&&t.trim()) out.add(t.trim()); };
 const B=AB.B;
 const probe=(typ,b)=>{ try{ const def=B[typ]; if(def.gen) def.gen(b); add(b.anw); add(b.frageText); if(def.anw!==undefined && typeof def.anw==='string') add(def.anw);}catch(e){} };
 for(const [typ,def] of Object.entries(B)){
   let basis; try{ basis={typ,...(def.neu?def.neu():{})}; }catch{continue}
   probe(typ, JSON.parse(JSON.stringify(basis)));
   for(const f of def.f||[]){
     if(!['wahl','katwahl'].includes(f.t)||!f.k) continue;
     let o; try{ o=typeof f.o==='function'?f.o(basis):f.o; }catch{continue}
     const werte = f.t==='katwahl' ? (o||[]).flatMap(g=>g[1]||[]) : (o||[]);
     for(const [v] of werte.slice(0,60)){ const b=JSON.parse(JSON.stringify(basis)); b[f.k]=v; delete b.anw; probe(typ,b); const b2=JSON.parse(JSON.stringify(basis)); b2[f.k]=v; probe(typ,b2); }
   }
   if(def.stufen) for(const st of Object.values(def.stufen)){ const b={...JSON.parse(JSON.stringify(basis)),...JSON.parse(JSON.stringify(st))}; delete b.anw; probe(typ,b); }
 }
 for(const t of AB.themenBausteine||[]) for(const e of (Array.isArray(t.eintraege)?t.eintraege:(typeof t.eintraege==='function'?t.eintraege():[]))){ const def=B[e.typ]; if(!def) continue; let b; try{ b={typ:e.typ,...(def.neu?def.neu():{}),...JSON.parse(JSON.stringify(e.d||{}))}; }catch{continue} add(b.anw); probe(e.typ,b); }
 /* feste Zeichentexte in Bausteinen (z. B. Pfeilbeschriftungen „kommt von“): als Liste AB.festeTexte angemeldet */
 for(const t of AB.festeTexte||[]) add(t);
 /* Wissen-Karten (Titel und Erklärung; Beispiele bleiben deutsch) und „Bist du fit?“-Teilaufgaben (Duden Textaufgaben) */
 const ohneVor=z=>AB.ohneVorsatz(z);
 for(const w of AB.TA_WISSEN||[]){ add(w[2]); for(const z of String(w[3]).split('\n')) add(ohneVor(z)); }
 for(const t of AB.TA_FIT||[]){ add(t[2]); for(const a of t[4]||[]) add(a[0]); }
 /* fertige Buchblätter (Duden 150 Rechenübungen): Aufträge und Merkkästen (Titel, Text, Absätze p) */
 const ohneM=t=>String(t||'').replace(/\{c\|([^}]*)\}/g,'$1').replace(/\*\*/g,'');
 for(const x of AB.DRE||[]) for(const a of x.aufgaben) add(a.d&&a.d.anw);
 for(const r of Object.values(AB.MREGELN||{})){ add(ohneM(r.titel)); add(ohneM(r.text)); for(const z of r.bsp||[]) if(z&&z.p) add(ohneM(z.p)); }
 for(const v of AB.VORLAGEN||[]){ let l=v.doc?.bs||v.bs; try{ if(typeof l==='function') l=l(); }catch{l=[]} for(const b of (Array.isArray(l)?l:[])) add(b.anw); }
 return [...out];
}"""
    async def lauf():
        async with async_playwright() as p:
            b = await p.chromium.launch(); pg = await b.new_page()
            await pg.goto("http://localhost:8799/grundschule/index.html#/arbeitsblatt"); await pg.wait_for_timeout(3000)
            texte = await pg.evaluate(JS)
            r = await pg.evaluate("""async (T)=>{ await AB.sprachDatenLaden(); const out={}; for(const t of T){ if(/^Lea hat/.test(t)) continue; for(const s of t.replace(/\\s+/g,' ').trim().split(/(?<=[.?!])\\s+/).reduce((l,x)=>{ if(l.length&&AB.satzZusammen(l[l.length-1],x)) l[l.length-1]+=' '+x; else l.push(x); return l; },[])){ const w=AB.SPRACHEN.map(x=>x[0]).filter(c=>{const u=AB.uebersetze(s,c); return !u||!u.voll;}); if(w.length) out[s]=w; } } return out; }""", texte)
            # Merkkästen und Merkplakate aus Themen, Sammlungen und Vorlagen: Zeilen, die nur teilweise übersetzt sind (Geschichten und Wörterlisten bleiben ganz deutsch)
            halb = await pg.evaluate(r"""()=>{ const B=AB.B, L=[]; const nimm=d=>{ if(!d) return; if(d.titel) L.push(d.titel); String(d.text||'').split('\n').forEach(z=>L.push(z)); };
              for(const t of AB.themenBausteine||[]) for(const e of (Array.isArray(t.eintraege)?t.eintraege:[])) if(['kasten','merkplakat'].includes(e.typ)) nimm(e.d);
              const ids=new Set(); for(const k of new Set(Object.values(B).map(d=>d.kat))){ let l=[]; try{ l=AB.bibExtra(k)||[]; }catch{} for(const g of l) for(const z of g.zeilen||[]) if(z.art==='sammlung') ids.add(z.id); }
              for(const id of ids){ let s; try{ s=AB.sammlung(id); }catch{ continue } for(const a of s?.ansichten||[]) for(const g of a.gruppen||[]) for(const it of g.items||[]) for(const x of (it.bs||[{typ:it.typ,d:it.d}])) if(['kasten','merkplakat'].includes(x.typ)) nimm(x.d); }
              const out={}; for(const z of L){ if(AB.zeilenUebersetzung(z,'en')) continue; const rest=AB.ohneVorsatz(z); const u=rest&&AB.uebersetze(rest,'en'); if(u&&!u.voll) out['(Merkkasten, teilweise) '+rest]=['en']; } return out; }""")
            r.update(halb)
            await b.close(); return r
    for s, w in asyncio.run(lauf()).items(): fehlt.setdefault(s, w)
    srv.terminate()
except ImportError:
    print("(Playwright fehlt – nur die Prüfung im Quelltext)")
for s, w in fehlt.items(): print(f"{s}  → fehlt: {', '.join(w)}")
print(f"{len(fehlt)} Sätze unvollständig" if fehlt else "Alles übersetzt.")

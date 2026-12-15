# Leistungsmessung: im Repo-Ordner "python3 -m http.server 8123" starten, dann "python3 grundschule/tools/leistung_messen.py [Szene …]"
# Braucht: pip install playwright psutil && playwright install chromium
import json, os, sys, time, psutil
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8123/"
SZENEN = [
    ("GS Start", "grundschule/#/"),
    ("GS Thema Mathe", "grundschule/#/thema/mathe/zahlen-bis-20"),
    ("GS Thema Wasservögel", "grundschule/#/thema/sachunterricht/wasservoegel"),
    ("GS Galerie", "grundschule/#/galerie"),
    ("GS Arbeitsblatt leer", "grundschule/#/arbeitsblatt"),
    ("Englisch Start", "englisch/"),
    ("Mathe Start", "mathe/"),
]
GERAETE = {
    "Desktop": dict(viewport={"width": 1440, "height": 900}),
    "Handy": dict(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True, has_touch=True),
}

def pss_summe():
    s = 0
    for c in psutil.Process().children(recursive=True):
        try:
            with open(f"/proc/{c.pid}/smaps_rollup") as f:
                for l in f:
                    if l.startswith("Pss:"):
                        s += int(l.split()[1])
        except Exception:
            pass
    return s / 1024

nur = sys.argv[1:] or None
erg = []
with sync_playwright() as p:
    for gname, gopt in GERAETE.items():
        for name, pfad in SZENEN:
            if nur and not any(n in name for n in nur):
                continue
            b = p.chromium.launch(args=["--enable-precise-memory-info"])
            ctx = b.new_context(service_workers="block", **gopt)
            pg = ctx.new_page()
            cdp = ctx.new_cdp_session(pg)
            cdp.send("Network.enable"); cdp.send("Performance.enable")
            if gname == "Handy":
                cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
            bytes_ = [0]; anz = [0]
            def fertig(e):
                bytes_[0] += e.get("encodedDataLength", 0); anz[0] += 1
            cdp.on("Network.loadingFinished", fertig)
            pss0 = pss_summe()
            t0 = time.time()
            pg.goto(BASE + pfad, wait_until="load")
            try:
                pg.wait_for_load_state("networkidle", timeout=60000)
            except Exception:
                pass
            dauer = time.time() - t0
            # einmal ganz durchscrollen, damit lazy-Bilder kommen
            pg.evaluate("""async () => { const h = () => document.scrollingElement.scrollHeight;
                for (let y = 0; y < h() && y < 40000; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } }""")
            try:
                pg.wait_for_load_state("networkidle", timeout=30000)
            except Exception:
                pass
            time.sleep(1.5)
            m = {x["name"]: x["value"] for x in cdp.send("Performance.getMetrics")["metrics"]}
            bild = pg.evaluate("""() => { let px = 0, n = 0; for (const i of document.images) if (i.complete && i.naturalWidth) { px += i.naturalWidth * i.naturalHeight; n++; } return [n, px]; }""")
            r = dict(geraet=gname, szene=name,
                     ladezeit_s=round(dauer, 1),
                     anfragen=anz[0], uebertragen_mb=round(bytes_[0] / 1e6, 1),
                     js_heap_mb=round(m["JSHeapUsedSize"] / 1e6, 1),
                     dom_knoten=int(m["Nodes"]),
                     bilder=bild[0], bilder_entpackt_mb=round(bild[1] * 4 / 1e6, 1),
                     ram_gesamt_mb=round(pss_summe(), 0))
            print(json.dumps(r, ensure_ascii=False), flush=True)
            erg.append(r)
            b.close()
json.dump(erg, open("leistung_messung.json", "w"), ensure_ascii=False, indent=1)

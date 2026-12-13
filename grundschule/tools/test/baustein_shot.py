"""Screenshots eines Bausteins im echten Editor.
Aufruf:  python3 tools/test/baustein_shot.py <typ> ['{"feld":wert}'] [ausgabe-praefix]
Voraussetzung: Server läuft  ->  cd /home/claude/Lernplattform && (setsid python3 -m http.server 8765 >/dev/null 2>&1 &)
Erzeugt: <praefix>-ganz.png, -halb.png (½ Breite), -loes.png (Lösungen an), -lh.png (Lesehilfe: Bögen+farbig, auch Anweisungen),
         -panel.png (Baustein gewählt, rechte Spalte) und meldet JS-Fehler sowie Überstand/Überlappung je Breite."""
import asyncio, json, sys
from playwright.async_api import async_playwright
typ = sys.argv[1]; extra = json.loads(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2] else {}; pre = sys.argv[3] if len(sys.argv) > 3 else f"/tmp/b-{typ}"
JS = r"""
async ([typ, extra, half, lh]) => {
  const B = AB.B, def = B[typ]; if (!def) return "unbekannter Typ " + typ;
  const mk = () => { const b = { id: "t" + Math.random().toString(36).slice(2, 7), typ, ...(def.neu ? JSON.parse(JSON.stringify(def.neu())) : {}) }; if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw; Object.assign(b, extra); def.gen?.(b); return b; };
  const b1 = mk(), b2 = mk(); if (half) { b2.bf = .5; delete b2.br; }
  const s = { schrift: "grundschrift", groesse: 15, lin: "2", titel: "Test " + def.name, kopf: { name: true, datum: true }, nummern: true, klasse: "2" };
  if (lh) { s.lh = { boegen: true, farbe: true, anw: true }; s.lhAb = "2"; }
  const d = await ABSpeicher.neu({ name: "Test " + def.name, s, bs: half ? [b2] : [b1], frei: [] });
  location.hash = "#/arbeitsblatt/" + d.id; return "ok";
}
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1.25)
        fehler = []; pg.on("pageerror", lambda e: fehler.append(str(e))); pg.on("console", lambda m: m.type == "error" and fehler.append(m.text))
        await pg.goto("http://localhost:8765/grundschule/#/arbeitsblatt"); await pg.wait_for_timeout(3000)
        for name, half, lh in [("ganz", False, False), ("halb", True, False), ("lh", False, True)]:
            r = await pg.evaluate(JS, [typ, extra, half, lh]); await pg.wait_for_timeout(1500)
            if r != "ok": print(r); break
            await pg.locator(".ab-seite").first.screenshot(path=f"{pre}-{name}.png")
            if name == "ganz":
                await pg.locator(".ab-schalt2").click(); await pg.wait_for_timeout(700)
                await pg.locator(".ab-seite").first.screenshot(path=f"{pre}-loes.png")
                await pg.locator(".ab-schalt2").click(); await pg.wait_for_timeout(400)
                await pg.locator("#abMitte").click(position={"x": 5, "y": 5}); await pg.keyboard.press("Tab"); await pg.wait_for_timeout(900)
                await pg.screenshot(path=f"{pre}-panel.png")
                print("Diagnose:", await pg.evaluate("JSON.stringify((window.AB._diag||[]).slice(0,10))"))
        print("Fehler:", (str(len(fehler)) + " – " + " | ".join(sorted(set(fehler))[:5])) if fehler else "keine")
        await b.close()
asyncio.run(main())

import asyncio, json, sys
from playwright.async_api import async_playwright
JS = r"""
async () => {
  const AB = window.AB, B = AB.B;
  const doc = { s: { schrift: "GS", groesse: 15, lin: "2" }, bs: [] };
  const { W } = AB.masse(doc.s); const cw = W - 28;
  const c0 = AB.ctxBasis(doc, false);
  const faelle = [];
  for (const d of Object.values(B)) if (!d.versteckt && !d.umbruch) faelle.push({ name: d.kat + ": " + d.name, typ: d.typ, d: {} });
  for (const t of AB.themenBausteine || []) t.eintraege.forEach(e => faelle.push({ name: t.fachName + "/" + t.themaName + ": " + e.name, typ: e.typ, d: e.d || {} }));
  const box = document.createElementNS("http://www.w3.org/2000/svg", "svg"); box.setAttribute("width", "2000"); box.setAttribute("height", "2000"); box.setAttribute("viewBox", "0 0 200 200"); box.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; document.body.appendChild(box);
  const erg = [];
  for (const f of faelle) {
    const def = B[f.typ]; if (!def) continue;
    let b;
    try { b = { id: "x", typ: f.typ, br: "1", ...(def.neu ? JSON.parse(JSON.stringify(def.neu())) : {}) }; if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw; Object.assign(b, JSON.parse(JSON.stringify(f.d))); if (def.gen) { AB.zufall && 0; def.gen(b); } } catch (e) { erg.push({ name: f.name, fehler: String(e) }); continue; }
    for (const fr of [1, .75, .5, 1/3, .25]) {
      const w = fr === 1 ? cw : (cw + 4) * fr - 4;
      AB._diag = [];
      let r; try { r = AB.rendere({ ...b, br: undefined, bf: fr }, AB.ctxBaustein(c0, b, w), 1); } catch (e) { erg.push({ name: f.name, fr, fehler: String(e) }); continue; }
      AB._diag = [];
      try { const cx = AB.ctxBaustein(c0, b, w), sk = r.autoSk || 1; AB.txPause(() => def.render(JSON.parse(JSON.stringify({ ...b, bf: fr })), { ...cx, w: cx.w / sk })); } catch {}
      const zerhackt = [...new Set(AB._diag)]; AB._diag = null;
      box.innerHTML = r.svg; let bb = null; try { bb = box.getBBox(); } catch {}
      const ueber = bb ? Math.max(0, bb.x + bb.width - w, -bb.x) : 0;
      const overlap = AB.ueberlappt(r.svg) ? ["ja"] : [];
      const ask = r.autoSk ? Math.round(r.autoSk*100) : 0; if (overlap.length || zerhackt.length || ask && ask < 90 || ueber > 1.5 || /Fehler in diesem Baustein/.test(r.svg)) erg.push({ name: f.name, fr: Math.round(fr * 100), zerhackt: zerhackt.slice(0, 4), ueber: Math.round(ueber), sk: ask || undefined, ov: overlap.length ? overlap : undefined, fehlerBaustein: /Fehler in diesem Baustein/.test(r.svg) || undefined });
    }
  }
  return { n: faelle.length, erg };
}
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1400,"height":1000})
        await pg.goto("http://localhost:8765/grundschule/#/arbeitsblatt"); await pg.wait_for_timeout(5000)
        await pg.evaluate("document.fonts.ready")
        r=await pg.evaluate(JS)
        json.dump(r, open(sys.argv[1],"w"), ensure_ascii=False, indent=0)
        print("Fälle:", r["n"], "Probleme:", len(r["erg"]))
        await b.close()
asyncio.run(main())

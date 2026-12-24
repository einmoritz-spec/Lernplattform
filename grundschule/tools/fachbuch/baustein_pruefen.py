import asyncio, subprocess, time, sys, json
from playwright.async_api import async_playwright
typ=sys.argv[1]; out=sys.argv[2]
srv=subprocess.Popen(["python3","-m","http.server","8798","-d","/home/claude/Lernplattform/grundschule"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(bypass_csp=True, viewport={"width":1400,"height":1900})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8798/#/arbeitsblatt"); await pg.wait_for_function(f"window.ABEditor && window.AB && AB.B['{typ}']", timeout=20000)
        modi=await pg.evaluate("""async (t) => { const B=AB.B[t]; const fm=B.f.find(x=>x.k==='modus'); const modi=fm?fm.o.map(o=>o[0]):[null];
          const l=modi.map(m=>{const b={id:AB.uid(),typ:t,br:"1",...B.neu()}; if(m) b.modus=m; if(fm&&fm.gen){} B.gen(b); return b;});
          const d={name:"Pruef",erstellt:Date.now(),s:{titel:t,kopf:{name:true,datum:true},schrift:"grundschrift",groesse:15,format:"hoch",rand:14,lin:"2",nummern:true,seitenzahl:true},bs:l,frei:[]};
          await ABSpeicher.neu(d); return B.f.find(x=>x.k==='modus').o; }""", typ)
        print(json.dumps(modi,ensure_ascii=False))
        await pg.reload(); await pg.wait_for_timeout(3000)
        await pg.evaluate("document.querySelector('[data-band=loes]')?.click()"); await pg.wait_for_timeout(1200)
        n=await pg.evaluate("document.querySelectorAll('.ab-seite, .ab-blatt svg').length")
        els=await pg.query_selector_all('.ab-seite')
        if not els: els=await pg.query_selector_all('.ab-blatt svg')
        for i,e in enumerate(els):
            await e.scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
            await e.screenshot(path=out.replace('.png',f'_{i+1}.png'))
        print('seiten',n,errs)
        await b.close()
asyncio.run(main()); srv.terminate()

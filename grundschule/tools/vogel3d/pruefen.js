/* Prüfbild einer Art: node pruefen.js <id> [kleid] [--ziel bild.png] [--foto ordner]
   Backt die Art und zeichnet sie von allen Seiten, dazu Kopf groß, singend, putzend, fliegend und klein wie in der Landschaft.
   --nah zeigt nur den Kopf von sieben Seiten. --foto legt Vergleichsfotos daneben (Fotos nie ins Repo legen).
   Braucht Playwright mit Chromium. Falls „playwright“ nicht gefunden wird: NODE_PATH=$(npm root -g) davorsetzen. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright"), { backe } = require("./form.js");
const arg = process.argv.slice(2), wert = n => { const i = arg.indexOf(n); return i < 0 ? null : arg.splice(i, 2)[1]; }, ziel = wert("--ziel"), foto = wert("--foto"), nah = arg.includes("--nah"), alt = arg.includes("--ohne-backen"), [id, kleid] = arg.filter(x => !x.startsWith("--")), name = id + (kleid ? "-" + kleid : ""), aus = ziel || path.join(require("os").tmpdir(), name + (nah ? "-nah" : "") + ".png");
if (!alt) backe(id, kleid);
const W = 1800, H = 1290, K = (x, y, b, t, w, e, r, z, h) => ({ x, y, b, t, w, e, r, z, h }), KOPF = [1.9, 5.2, 0];
const FLUG = { schwirr: 0, fl: 1, fr: 1, sl: .35, sr: .35, schwanzf: .8, duck: -.3, flug: 1 };
const TAFEL = nah ? [[0, 5], [30, 5], [60, 8], [90, 5], [45, 35], [150, 15], [90, 60], [-30, 5]].map(([w, e], i) => K(i % 4 * 450, i < 4 ? 645 : 0, 450, 645, w, e, 17, "kopf")) :
  [K(0, 690, 700, 600, 0, 4, 40, "m"), K(700, 690, 550, 600, 42, 8, 40, "m"), K(1250, 690, 550, 600, 90, 6, 40, "m"), K(0, 330, 450, 360, 180, 10, 42, "m"), K(450, 330, 450, 360, 225, 22, 42, "m"), K(900, 330, 450, 360, 20, 80, 44, "m"), K(1350, 330, 450, 360, 15, 6, 17, "kopf"),
    K(0, 0, 450, 330, 20, 8, 46, "m", "singen"), K(450, 0, 450, 330, 20, 12, 46, "m", "putzen"), K(900, 0, 450, 330, 25, 12, 64, "m", "fliegen"), K(1350, 0, 300, 330, 60, 25, 64, "m", "strecken"), K(1650, 0, 150, 330, 10, 4, 150, "m")];
const SEITE = `<!doctype html><meta charset=utf8><body style="margin:0"><canvas id=c></canvas><script src="/vogel3d.js"></script><script src="/verhalten.js"></script><script>
window.bereit=(async()=>{const b=await(await fetch('/daten/${name}.bin')).arrayBuffer(),i=await createImageBitmap(await(await fetch('/federn.webp')).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
const c=document.getElementById('c');c.width=${W};c.height=${H};const gl=c.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false}),Z=Vogel3D,B=Z.bild(gl,b,i),a=B.art;window.B=B;
gl.clearColor(.42,.43,.42,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const zeit={singen:2.2,putzen:3,fliegen:3.1,strecken:1.3};
const lang=Math.max(0,a.schwanz.l+a.schwanz.spiess/3-1.4);for(const k of ${JSON.stringify(TAFEL)}){let h=Z.haltung();if(k.h){const L=Z.leben(5,{art:a});L.tu(k.h);for(let t=0;t<zeit[k.h];t+=1/60)h=L.weiter(1/60);h=Object.assign(Z.haltung(),h);}
const ko=[a.HALS[0]+(1.9-.95)*a.kopf,a.HALS[1]+.8*a.kopf,0],ch=Math.cos(a.haltung),sh=Math.sin(a.haltung),dx=ko[0]-a.HUEFTE[0],dy=ko[1]-a.HUEFTE[1],heb=(a.bein-1)*2.35;const z=k.z=='kopf'?[a.HUEFTE[0]+(a.HALS[0]-a.HUEFTE[0])*ch-(a.HALS[1]-a.HUEFTE[1])*sh+ko[0]-a.HALS[0]+.35,a.HUEFTE[1]+heb+(a.HALS[0]-a.HUEFTE[0])*sh+(a.HALS[1]-a.HUEFTE[1])*ch+ko[1]-a.HALS[1],0]:[(h.x||0)-.3-lang*1.7,3.1+heb*.5+(h.y||0),h.z||0],w=k.w*Math.PI/180+(k.h?h.dreh||0:0),e=k.e*Math.PI/180,r=k.r*(k.z=='kopf'?1:1+lang*.16),o=Z.v.p(z,[Math.sin(w)*Math.cos(e),Math.sin(e),Math.cos(w)*Math.cos(e)],r);
gl.enable(gl.SCISSOR_TEST);gl.scissor(k.x,k.y,k.b,k.t);B.zeichne(h,{V:Z.M.mal(Z.M.linse(.26,k.b/k.t,5,250),Z.M.blick(o,z)),auge:o},{x:k.x,y:k.y,w:k.b,h:k.t,vorher:()=>{}});}return a.name+', '+a.nF+' Federn, Fehler '+gl.getError();})();</script>`;
(async () => {
  const s = http.createServer((q, r) => { const u = q.url.split("?")[0]; if (u === "/") { r.setHeader("content-type", "text/html; charset=utf-8"); return r.end(SEITE); } try { r.end(fs.readFileSync(path.join(__dirname, { "/vogel3d.js": "../../js/vogel3d.js", "/verhalten.js": "../../js/vogel3d-leben.js" }[u] || u))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: W, height: H + (foto ? 420 : 0) } }); p.on("console", m => { if (!/Driver|404/.test(m.text())) console.log(m.text()); });
  await p.goto(`http://127.0.0.1:${s.address().port}/`); console.log(await p.evaluate(() => window.bereit));
  if (foto) await p.evaluate(async l => { const d = document.createElement("div"); d.style = "display:flex;height:420px;background:#333;gap:4px;margin-top:-4px"; document.body.append(d); for (const x of l) { const i = new Image(); i.style = "height:420px"; i.src = x; await i.decode(); d.append(i); } }, fs.readdirSync(foto).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).slice(0, 5).map(f => "data:image/jpeg;base64," + fs.readFileSync(path.join(foto, f)).toString("base64")));
  await p.screenshot({ path: aus }); console.log(aus); await b.close(); s.close();
})().catch(e => { console.error(e.message || e); process.exit(1); });

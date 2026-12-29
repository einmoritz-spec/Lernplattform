/* Übersicht: node uebersicht.js bild.png <id[:kleid]> ...   zeichnet fertig gebackene Arten nebeneinander, von der Seite und schräg von vorn */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const [, , aus, ...ids] = process.argv, S = Math.min(5, ids.length), B = 360, T = 300, W = S * B, H = Math.ceil(ids.length / S) * T;
const SEITE = `<!doctype html><meta charset=utf8><body style="margin:0;position:relative"><canvas id=c style="display:block"></canvas><script src="/vogel3d.js"></script><script>
window.bereit=(async()=>{const i=await createImageBitmap(await(await fetch('/federn.webp')).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=document.getElementById('c');c.width=${W};c.height=${H};const g=c.getContext('2d'),Z=Vogel3D;let n=0;
for(const id of ${JSON.stringify(ids.map(x => x.replace(":", "-")))}){const k=document.createElement('canvas');k.width=${B};k.height=${T};const gl=k.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false}),V=Z.bild(gl,await(await fetch('/daten/'+id+'.bin')).arrayBuffer(),i),a=V.art;gl.clearColor(.62,.67,.57,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const l=Math.max(0,a.schwanz.l+a.schwanz.spiess/3-1.4),z=[-.4-l*.9,3.1+(a.bein-1)*1.2,0],w=.32,r=43*(1+l*.16),o=Z.v.p(z,[Math.sin(w),.08,Math.cos(w)],r);V.zeichne(Z.haltung(),{V:Z.M.mal(Z.M.linse(.26,${B}/${T},5,250),Z.M.blick(o,z)),auge:o},{x:0,y:0,w:${B},h:${T},vorher:()=>{}});
const x=n%${S}*${B},y=Math.floor(n/${S})*${T};g.drawImage(k,x,y);g.fillStyle='#1c2216';g.font='600 17px sans-serif';g.fillText(a.name+(a.kleid?' ('+a.kleid+')':''),x+12,y+24);gl.getExtension('WEBGL_lose_context').loseContext();n++;}return n;})();</script>`;
(async () => {
  const s = http.createServer((q, r) => { const u = q.url.split("?")[0]; if (u === "/") { r.setHeader("content-type", "text/html; charset=utf-8"); return r.end(SEITE); } try { r.end(fs.readFileSync(path.join(__dirname, { "/vogel3d.js": "../../js/vogel3d.js", "/verhalten.js": "../../js/vogel3d-leben.js" }[u] || u))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: W, height: H } }); p.on("pageerror", e => console.log(e.message));
  await p.goto(`http://127.0.0.1:${s.address().port}/`); console.log(await p.evaluate(() => window.bereit), "Arten", aus); await p.screenshot({ path: aus }); await b.close(); s.close();
})().catch(e => { console.error(e.message || e); process.exit(1); });

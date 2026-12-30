/* Bilder für die Schilflandschaft: node bilder_schilf.js [id …]   ohne Liste alle Arten aus PF
   Anders als bilder.js sind alle Arten im selben Maßstab gerechnet (PM Bildpunkte je Meter), nichts ist vergrößert. Schreibt bilder/schilf/<id>.webp und index.json, je Art:
     v Fassung · b, h Zelle · u Bildpunkte unter dem Fuß (Wasserlinie) · pm Bildpunkte je Meter · s Zustände (Spalten) · n verschiedene Pflanzen · w Blickneigungen in Grad (Zeilen: erst alle n in der ersten Neigung, dann in der zweiten)
     m zwölf Zeichen, Zustand je Monat, „-“ = nicht zu sehen
   Zustände: a Austrieb, t Trieb, o blühend, z Blüte geschlossen (abends, Regen), f Frucht, h Herbst, w Winter */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const JS = path.join(__dirname, "../../js"), AUS = path.join(__dirname, "../../bilder/schilf"), IDX = path.join(AUS, "index.json"), PM = 300;
const Q = { a: { g: .5, b: 0 }, t: { g: .88, b: 0 }, o: {}, z: { auf: 0 }, f: { b: 0, v: 1, s: .3 }, h: { b: 0, v: 1, s: .6 }, w: { b: 0, v: 1, s: 1 } }, F = [12, 25], S = [12];
/* id: [Monate, Neigungen]. Blütezeiten nach den üblichen Floren, Herbst und Winter nach Fotos */
const PF = {
  seerose: ["---atooooh--", F], teichrose: ["---atoooohh-", F], wasserlinse: ["---atooooohh", F], froschbiss: ["----atooohh-", F], wasserknoeterich: ["----atooohh-", F],
  teichbinse: ["wwwatoooffhw", S], rohrkolben: ["wwwattooffhw", S], schmalrohrkolben: ["wwwattooffhw", S], schwanenblume: ["---attooofh-", S], pfeilkraut: ["----atooofh-", S], froschloeffel: ["ww-attooofhw", S], zaunwinde: ["----atooofh-", S],
  schwertlilie: ["---atoffffh-", S], blutweiderich: ["ww-attooofhw", S], sumpfdotterblume: ["--aoof------", S], vergissmeinnicht: ["---aooooo---", S],
};
const wahl = process.argv.slice(2), ids = Object.keys(PF).filter(i => !wahl.length || wahl.includes(i));
const SEITE = `<!doctype html><meta charset=utf8><script src="/pflanze3d.js"></script>${ids.map(i => `<script src="/pflanzen3d/${i}.js"></script>`).join("")}<script>
const c=document.createElement("canvas"),g=c.getContext("webgl2",{antialias:true,preserveDrawingBuffer:true,alpha:true}),P=Pflanze3D,Q=${JSON.stringify(Q)},FEIN=2,m=100/${PM};
/* Blick aus großer Entfernung: Vorn und hinten gilt derselbe Maßstab, die Perspektive macht die Landschaft */
const fern=(z,weite,px,neig,seite)=>{const a=weite/2/Math.tan(.015),auge=[z[0],z[1]+Math.sin(neig)*a,z[2]+Math.cos(neig)*a];return{auge,cmpx:weite/px,V:P.M.mal(P.M.linse(.03,seite,a*.8,a*1.2),P.M.blick(auge,z))};};
window.los=(id,S,N,neig)=>{const L=[];let x=0,o=0,u=0;for(let r=0;r<N;r++)S.forEach((k,s)=>{const b=P.baue(id,{...Q[k],monat:7,sorte:r,saat:11+r*13},1),G=b.grenzen;L.push({b,r,s});x=Math.max(x,-G[0],G[3]);for(const w of neig){const a=w*Math.PI/180;o=Math.max(o,G[4]*Math.cos(a)+Math.max(0,-G[2])*Math.sin(a));u=Math.max(u,G[5]*Math.sin(a)-Math.min(0,G[1])*Math.cos(a));}});
const W=Math.ceil(x*2.06/m)+6,U=Math.ceil(u*1.04/m)+3,H=Math.ceil(o*1.03/m)+3+U,blatt=document.createElement("canvas"),t=blatt.getContext("2d");blatt.width=W*S.length;blatt.height=H*N*neig.length;t.imageSmoothingQuality="high";c.width=W*FEIN;c.height=H*FEIN;if(g.drawingBufferWidth!==c.width)throw new Error("Zeichenfläche zu groß");
for(const {b,r,s} of L){const B=P.bild(g,b);neig.forEach((w,i)=>{const a=w*Math.PI/180,mitte=(H/2-U)*m,Z=fern([0,mitte*Math.cos(a),-mitte*Math.sin(a)],H*m,c.height,a,W/H);g.clearColor(0,0,0,0);g.bindFramebuffer(g.FRAMEBUFFER,null);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);B.zeichne(Z,{x:0,y:0,w:c.width,h:c.height});t.drawImage(c,s*W,(i*N+r)*H,W,H);});B.weg();}
return {i:{b:W,h:H,u:U,pm:${PM},s:S.join(""),n:N,w:neig},d:blatt.toDataURL("image/webp",.82).split(",")[1],f:g.getError()};};</script>`;
(async () => {
  const s = http.createServer((r, a) => { const u = r.url.split("?")[0]; if (u === "/") { a.setHeader("content-type", "text/html; charset=utf-8"); return a.end(SEITE); } if (u.endsWith(".js")) a.setHeader("content-type", "text/javascript; charset=utf-8"); try { a.end(fs.readFileSync(path.join(JS, u))); } catch { a.statusCode = 404; a.end(); } }).listen(0);
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); fs.mkdirSync(AUS, { recursive: true }); const I = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX)) : {}, rest = [...ids];
  await Promise.all([1, 2, 3].map(async () => { const p = await b.newPage(); p.on("pageerror", e => console.log("Fehler:", e.message)); await p.goto(`http://127.0.0.1:${s.address().port}/`);
    for (let id; id = rest.shift();) try { const [m, w] = PF[id], st = [...new Set(m.replace(/-/g, ""))], alle = "atozfhw".split("").filter(k => st.includes(k) || k === "z" && id === "seerose"), r = await p.evaluate(a => window.los(...a), [id, alle, 3, w]), d = Buffer.from(r.d, "base64"); if (m.length !== 12) throw new Error("zwölf Monate nötig"); fs.writeFileSync(path.join(AUS, id + ".webp"), d); I[id] = { v: require("crypto").createHash("md5").update(d).digest("hex").slice(0, 6), ...r.i, m }; console.log(id, Math.round(d.length / 1024) + " KB", r.i.b + "×" + r.i.h, r.i.s, r.f ? "GL-Fehler " + r.f : ""); } catch (e) { console.log("Fehler bei", id, e.message.split("\n")[0]); process.exitCode = 1; } }));
  fs.writeFileSync(IDX, "{\n" + Object.keys(PF).filter(i => I[i]).map(i => `${JSON.stringify(i)}:${JSON.stringify(I[i])}`).join(",\n") + "\n}\n"); await b.close(); s.close();
})();

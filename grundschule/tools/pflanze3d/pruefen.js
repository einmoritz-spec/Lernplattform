/* Prüfbild einer Pflanze: node pruefen.js <id> [--foto ordner] [--ziel bild.png] [--nah] [--q '{"b":0}']
   Zeichnet sie von vorn, schräg und von oben, die Blüte groß, Knospe und Frucht und klein wie auf der Startseite. --foto legt die Übersicht <ordner>/<id>.jpg daneben (Fotos nie ins Repo legen).
   --nah zeigt nur Blüte und Blatt sehr groß. Mehrere Arten nebeneinander: uebersicht.js. Fehlt „playwright“: NODE_PATH=$(npm root -g) davorsetzen. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const arg = process.argv.slice(2), wert = n => { const i = arg.indexOf(n); return i < 0 ? null : arg.splice(i, 2)[1]; }, ziel = wert("--ziel"), foto = wert("--foto"), extra = JSON.parse(wert("--q") || "{}"), nah = arg.includes("--nah"), id = arg.find(x => !x.startsWith("--"));
const JS = path.join(__dirname, "../../js"), W = 1800, H = 1200, aus = ziel || path.join(require("os").tmpdir(), id + (nah ? "-nah" : "") + ".png");
const SEITE = `<!doctype html><meta charset=utf8><body style="margin:0;background:#333"><div style="display:flex"><canvas id=c></canvas></div><script src="/pflanze3d.js"></script><script src="/pflanzen3d/${id}.js"></script><script>
window.los=()=>{const c=document.getElementById("c"),W=${W},H=${H};c.width=W;c.height=H;const g=c.getContext("webgl2",{antialias:true,preserveDrawingBuffer:true,alpha:false}),Z=Pflanze3D,a=Z.ARTEN["${id}"],q=${JSON.stringify(extra)},out=[];if(!a)throw new Error("Art fehlt");
g.clearColor(.50,.57,.37,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
const B=(o,fein=1)=>{const t=performance.now(),b=Z.baue("${id}",{...o,...q},fein),r=Z.bild(g,b);r.g=b.grenzen;r.b=b;r.ms=performance.now()-t;return r;};
const bild=(r,x,y,w,h,z,weite,gi,ne)=>{const e=1;r.zeichne(Z.kamera(z,weite,h,gi,ne,w/h),{x,y,w,h});};
const passt=(r,w,h)=>Math.max((r.g[4]-Math.min(0,r.g[1]))*1.08,2*Math.max(-r.g[0],r.g[3])*1.08*h/w),mitte=r=>[0,(r.g[4]+Math.min(0,r.g[1]))/2,0];
const voll=B({saat:7,b:1}),f=voll.b.blick||a.blick||[0,voll.g[4]*.85,0],fw=a.nah||voll.g[4]*.4;
const zelle=(x,y,w,h,fn)=>{g.enable(g.SCISSOR_TEST);g.scissor(x,y,w,h);fn(x,y,w,h);g.disable(g.SCISSOR_TEST);};
if(${nah}){zelle(0,0,900,H,(...v)=>bild(voll,...v,f,fw,.1,.25));zelle(900,0,900,H,(...v)=>bild(voll,...v,a.blatt||[0,voll.g[4]*.2,0],a.blattnah||fw,-.3,.5));}
else{zelle(0,400,700,800,(...v)=>bild(voll,...v,mitte(voll),passt(voll,700,800),0,.12));zelle(700,600,600,600,(...v)=>bild(voll,...v,f,fw,.25,.3));
const z2=B({saat:23,b:1,sorte:1});zelle(1300,600,500,600,(...v)=>bild(z2,...v,mitte(z2),passt(z2,500,600),.9,.35));
const st=[["Knospe",{b:0,g:.8}],["halb",{b:.5}],["zu",{auf:0}],["verblüht",{v:1,b:.6}],["Frucht",{b:0,s:.5,v:1,monat:9}]];st.forEach(([n,o],i)=>{const r=B({saat:7,...o});zelle(i*280,0,280,400,(...v)=>bild(r,...v,mitte(r),Math.max(passt(r,280,400),passt(voll,280,400)*.75),.1,.12));});
/* klein, wie auf der Startseite */const ho=a.h||voll.hoch,px=2*6.1*Math.sqrt(ho);for(let i=0;i<7;i++){const r=B({saat:31+i*7,klein:1,sorte:i},.4),w=60,h=200;const we=voll.hoch/px*h/1;zelle(1400+i*57,100,57,h,(...v)=>{const k=Z.kamera([0,we*.45,0],we,h,0,.12,57/h);r.zeichne(k,{x:v[0],y:v[1],w:57,h,einfach:1});});}
zelle(700,400,1100,200,(x,y,w,h)=>{for(let i=0;i<4;i++){const r=B({saat:51+i*7});bild(r,x+i*275,y,275,200,mitte(r),passt(r,275,200),i*1.57,.12);}});}
return "${id}: "+Math.round(voll.dreiecke/1000)+" Tsd. Dreiecke, gebaut in "+Math.round(voll.ms)+" ms, klein "+Math.round(B({klein:1},.4).dreiecke)+", Höhe "+voll.g[4].toFixed(1)+" cm, Fehler "+g.getError();};</script>`;
(async () => {
  const s = http.createServer((q, r) => { const u = q.url.split("?")[0]; if (u === "/") { r.setHeader("content-type", "text/html; charset=utf-8"); return r.end(SEITE); } if (u.endsWith(".js")) r.setHeader("content-type", "text/javascript; charset=utf-8"); try { r.end(fs.readFileSync(path.join(JS, u))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: W, height: H + (foto ? 800 : 0) } }); p.on("console", m => { if (!/Driver|favicon|404/.test(m.text())) console.log(m.text()); }); p.on("pageerror", e => console.log("Fehler:", e.message));
  try { await p.goto(`http://127.0.0.1:${s.address().port}/`); console.log(await p.evaluate(() => window.los()));
    if (foto) await p.evaluate(async x => { const i = new Image(); i.style = "height:800px;display:block;margin:0 auto"; i.src = x; await i.decode(); document.body.append(i); }, "data:image/jpeg;base64," + fs.readFileSync(path.join(foto, id + ".jpg")).toString("base64"));
    await p.screenshot({ path: aus }); console.log(aus); } finally { await b.close(); s.close(); }
})().catch(e => { console.error(e.message || e); process.exit(1); });

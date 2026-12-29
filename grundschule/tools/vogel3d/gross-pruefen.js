/* Prüfbild großer Vögel: node gross-pruefen.js <id> [kleid] [--ziel bild.png] [--foto ordner] [--nah] [--ohne-backen]
   Tafel: Seite, schräg, vorn, hinten, oben, Kopf, dazu die Haltungen aus art.posen und der Flug.
   node gross-pruefen.js --viele bild.png <id[:kleid]> ...   mehrere Arten nebeneinander, --pose name zeigt sie alle in dieser Haltung
   Fotos nie ins Repo legen. Falls „playwright“ fehlt: NODE_PATH=$(npm root -g) davorsetzen. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright"), { backe } = require("./gross.js");
const arg = process.argv.slice(2), wert = n => { const i = arg.indexOf(n); return i < 0 ? null : arg.splice(i, 2)[1]; }, ziel = wert("--ziel"), foto = wert("--foto"), viele = wert("--viele"), pose = wert("--pose"), tat = wert("--tat"), dauer = +(wert("--dauer") || 4), winkel = +(wert("--winkel") || 28), nah = arg.includes("--nah"), alt = arg.includes("--ohne-backen"), frei = arg.filter(x => !x.startsWith("--"));
const arten = viele ? frei : [frei.join(":")], namen = arten.map(x => x.replace(":", "-")), aus = viele || ziel || path.join(require("os").tmpdir(), namen[0] + (nah ? "-nah" : "") + ".png");
if (!alt) for (const a of arten) backe(...a.split(":"));
const flugtafel = arg.includes("--flug"); if (flugtafel) { arg.splice(arg.indexOf("--flug"), 1); }
const S = Math.min(6, namen.length), W = viele ? S * 330 : 1800, H = viele ? Math.ceil(namen.length / S) * 300 : 1290;
const SEITE = `<!doctype html><meta charset=utf8><body style="margin:0"><canvas id=c style="display:block"></canvas><script src="/vogel3d.js"></script><script src="/vogel3d-leben.js"></script><script src="/vogel3d-gross.js"></script><script>
window.bereit=(async()=>{const bild=await createImageBitmap(await(await fetch('/federn.webp')).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=document.getElementById('c');c.width=${W};c.height=${H};const g=c.getContext('2d'),Z=Vogel3D,aus=[],gr=[.46,.50,.44];
const FL={fl:1,fr:1,flug:1,faecher:.5,schwanz:0};
/* eine Ansicht: Ausschnitt aus dem Rahmen aller Punkte, damit jeder Vogel das Feld füllt */
function feld(B,cv,x,y,b,t,w,e,h0,was,text){const a=B.art,gl=B.gl0,h=Object.assign(Z.haltung(),h0);if(h.flug&&!h.fuss){const L=Math.hypot(a.KNIE[0]-a.FERSE[0],a.KNIE[1]-a.FERSE[1])+a.tarsus,F=a.flugbein,l=Math.hypot(...F)||1,g=a.tarsus>1.6||a.bau==='schwimmer';h.fuss=[1,-1].map(s=>[a.KNIE[0]+F[0]/l*L*(g?.97:.62),a.KNIE[1]+F[1]/l*L*.6+(g?.1:.15),s*a.KNIE[2]*.7,0,a.bau==='schwimmer'?.1:.8,a.bau==='schwimmer'?3:g?2.7:1.35]);}if(a.bau==='schwimmer'&&!h.flug&&was!=='kopf'&&!h0.land)h.wasser=1;w*=Math.PI/180;e*=Math.PI/180;
const [X,Y]=a.box,f=h.fl||h.fr?a.fluegel&&a.fluegel.spann||0:0;let z=[(X[0]+X[1])/2,(Y[0]+Y[1])/2,0],dx=X[1]-X[0],dy=Y[1]-Y[0],dz=4;if(h.wasser){dy=Y[1]+.6;z[1]=(Y[1]-.6)/2;}if(h0.posen){const u=Math.max(dx,dy);dx=u*1.25;dy=u;z=[z[0]+dx*.1,h.wasser?u*.18:u*.45,0];}if(f){z=[a.mitte[0],a.mitte[1],0];dz=f*2.15;dx=Math.max(dx,dy);dy=dx*.6;}
let br=Math.hypot(dx*Math.cos(w),dz*Math.sin(w)*.98),ho=Math.abs(dy*Math.cos(e))+Math.abs(Math.sin(e))*Math.hypot(dx*Math.sin(w),dz*Math.cos(w));if(was==='kopf'){z=B.kopfOrt;br=ho=was0(a)*1.25;}
const v=.26,r=Math.max(ho/(2*Math.tan(v/2)),br/(2*Math.tan(v/2)*b/t))*1.12+ (was==='kopf'?2:Math.max(dx,dz)/2),o=Z.v.p(z,[Math.sin(w)*Math.cos(e),Math.sin(e),Math.cos(w)*Math.cos(e)],r);
cv.width=b;cv.height=t;gl.viewport(0,0,b,t);gl.clearColor(...gr,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);B.zeichne(h,{V:Z.M.mal(Z.M.linse(v,b/t,Math.max(1,r-60),r+120),Z.M.blick(o,z)),auge:o},{x:0,y:0,w:b,h:t,vorher:()=>{}});g.drawImage(cv,x,y);if(text){g.fillStyle='#fff';g.font='600 15px sans-serif';g.fillText(text,x+8,y+18);}}
const was0=a=>Math.max(3.2,a.kopfmass||0);
const lade=async id=>{const cv=document.createElement('canvas');cv.width=cv.height=8;const gl=cv.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false}),B=Z.bild(gl,await(await fetch('/daten/'+id+'.bin')).arrayBuffer(),bild);B.gl0=gl;const a=B.art,K=a.KOPF||a.HALS[a.HALS.length-1],P=a.SPITZE||K;a.kopfmass=Math.hypot(P[0]-K[0],P[1]-K[1])*1.35+1.2;B.kopfOrt=[K[0]*.6+P[0]*.4,K[1]*.6+P[1]*.4,0];return[B,cv,gl];};
const alle=${JSON.stringify(namen)};
if(${!!viele}){let n=0;for(const id of alle){try{const[B,cv,gl]=await lade(id),p=${JSON.stringify(pose)},x=n%${S}*330,y=Math.floor(n/${S})*300;feld(B,cv,x,y,330,300,p==='flug'?35:${winkel},p==='flug'?-14:7,p==='flug'?FL:p&&B.art.posen[p]?{posen:{[p]:1},land:p==='land'}:{},'',id);aus.push(id+' '+B.art.nF+' '+gl.getError());gl.getExtension('WEBGL_lose_context').loseContext();}catch(f){aus.push(id+' FEHLER '+f.message);}n++;}return aus.join('\\n');}
const[B,cv,gl]=await lade(alle[0]),a=B.art;const F=(...k)=>feld(B,cv,...k);
if(${!!tat}){const L=Z.leben(5,{art:a,still:true}),n=12,D=${dauer};L.tu(${JSON.stringify(tat)});let h;for(let i=0;i<n;i++){for(let t=0;t<D/n;t+=1/60)h=L.weiter(1/60);const m={...h,x:0,z:0,dreh:0};const dr=Z.q.a(0,1,0,-h.dreh);m.y=h.flug?0:h.y;m.fuss=h.fuss.map(f=>{const o=Z.q.dreh(dr,[f[0]-h.x,0,f[2]-h.z]);return[o[0],f[1]-(h.flug?h.y:0),o[2],f[3]-h.dreh,f[4],f[5]];});F(i%4*450,Math.floor(i/4)*430,450,430,h.flug>.5?35:20,h.flug>.5?-12:8,{...m,posen:m.posen},'',(i+1)*D/n+' s '+L.tat);}}
else if(${nah}){[[0,5],[30,5],[60,8],[90,5],[45,35],[150,15],[90,60],[-30,5]].forEach(([w,e],i)=>F(i%4*450,Math.floor(i/4)*645,450,645,w,e,{},'kopf',''));}
else if(${flugtafel}){F(0,0,900,645,35,-14,FL,'','');F(900,0,900,645,20,70,FL,'','');F(0,645,900,645,0,0,FL,'','');F(900,645,900,645,10,-75,FL,'','');}
else{F(0,0,700,560,0,4,{},'','');F(700,0,550,560,42,8,{},'','');F(1250,0,300,560,90,6,{},'','');F(1550,0,250,280,15,6,{},'kopf','');F(1550,280,250,280,90,6,{},'kopf','');
F(0,560,360,340,180,10,{},'','');F(360,560,360,340,215,22,{},'','');F(720,560,360,340,20,80,{},'','oben');F(1080,560,360,340,35,-14,FL,'','flug');F(1440,560,360,340,90,8,{...FL,sl:.5,sr:.5},'','flug, Flügel hoch');
const ps=Object.keys(a.posen).filter(p=>p!=='flug').slice(0,5);ps.forEach((p,i)=>F(i*300,900,300,390,20,8,{posen:{[p]:1}},'',p));F(1500,900,300,390,20,75,FL,'','flug, oben');}
return a.name+', '+a.nF+' Federn, Bau '+a.bau+', Posen '+Object.keys(a.posen)+', Fehler '+gl.getError();})();</script>`;
(async () => {
  const s = http.createServer((q, r) => { const u = q.url.split("?")[0]; if (u === "/") { r.setHeader("content-type", "text/html; charset=utf-8"); return r.end(SEITE); } try { r.end(fs.readFileSync(path.join(__dirname, /^\/vogel3d.*js$/.test(u) ? "../../js" + u : u))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: W, height: H + (foto ? 420 : 0) } }); p.on("console", m => { if (!/Driver|404/.test(m.text())) console.log(m.text()); }); p.on("pageerror", e => console.log(e.message));
  await p.goto(`http://127.0.0.1:${s.address().port}/`); console.log(await p.evaluate(() => window.bereit));
  if (foto) await p.evaluate(async l => { const d = document.createElement("div"); d.style = "display:flex;height:420px;background:#333;gap:4px"; document.body.append(d); for (const x of l) { const i = new Image(); i.style = "height:420px"; i.src = x; await i.decode(); d.append(i); } }, fs.readdirSync(foto).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).slice(0, 5).map(f => "data:image/jpeg;base64," + fs.readFileSync(path.join(foto, f)).toString("base64")));
  await p.screenshot({ path: aus }); console.log(aus); await b.close(); s.close();
})().catch(e => { console.error(e.message || e); process.exit(1); });

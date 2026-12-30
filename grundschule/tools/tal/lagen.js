const { chromium } = require("../test/lebendig.js");const fs=require("fs");
(async()=>{const b=await chromium.launch(), aus={};
const G={breit:[1440,900,{}],tablet:[820,1180,{}],hoch:[390,844,{}],flach:[390,844,{}]};
for(const ort of ["see","wiese"])for(const f in G){const c=await b.newContext({viewport:{width:G[f][0],height:G[f][1]},serviceWorkers:"block",timezoneId:"Europe/Berlin",locale:"de-DE"}),p=await c.newPage();p.on("pageerror",e=>console.log(e.message));
await p.addInitScript(o=>localStorage.setItem("gsp.szene",JSON.stringify({ort:o})),ort);
await p.goto("http://localhost:8765/grundschule/index.html#/");await p.waitForSelector("#szHimmel.da",{state:"attached",timeout:60000});
const d=await p.evaluate(([f,dreh])=>{const T=SzGrund.tal;const F0=T.format;T.format=()=>({id:f,...T.FORMAT[f]});Szene.zeichne();const s=Szene.zustand(),k=s.s,X=[],K=s.tal,ab=s.hoch-K.H*k,n=v=>+((v-ab)/k).toFixed(2);for(let x=-K.W*.12;x<=K.W*1.121;x+=K.W/300)X.push(x);
const r={W:K.W,H:K.H,wl:n(s.wl),handy:!!K.held,X:X.map(x=>+x.toFixed(2)),h:[0,1,2,3].map(i=>X.map(x=>n(s.huegel(i,x*k)))),boden:X.map(x=>n(s.boden(x*k))),haus:s.haus(),baeume:SzGrund.randbaeume(s,SzGrund.wuerfel(91)).map(([x,h,q])=>[x/k,n(s.boden(x)+6-h),q]),sitze:s.sitze.map(p=>({x:p.x/k,y:n(p.y),h:p.h/k,b:p.b/k,neig:p.neig})),info:[s.breit,s.hoch,k,s.held]};
if(s.weg){r.weg=[];for(let y=s.weg.von;y<=s.hoch+10*k;y+=k){const w=s.weg(y);r.weg.push([n(y),w.x/k,w.b/k])}}return r},[f]);
console.log(ort,f,d.info,d.wl);aus[ort+"-"+f]=d;await c.close()}
fs.writeFileSync(process.argv[2],JSON.stringify(aus));await b.close()})()

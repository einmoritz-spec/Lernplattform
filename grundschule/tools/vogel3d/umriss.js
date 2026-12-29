/* Schneller Umriss ohne Federn, in Sitzhaltung: zeigt Nackenkerbe, Schulter und Rückenlinie in Sekunden, ohne zu backen.
   node umriss.js bild.png <id> ...   (unter jedem Namen: haltung, kopf, hals, nacken) */
const fs=require('fs'),path=require('path');const D=__dirname+'/',T=require('os').tmpdir()+'/';
let s=fs.readFileSync(D+'form.js','utf8');const i=s.indexOf('  const knochen =');let k=s.slice(0,i)+'\n return {g,rumpf,koerper,AUGE,AR,A,TEILE,SCHW,w0,HALS,kp}; }\nglobalThis.UM=backe;';
k=k.replace('require("../../js/vogel3d.js")','require("'+D+'../../js/vogel3d.js")').replace(/require\("\.\/grund\.js"\)/g,'require("'+D+'grund.js")').replace('path.join(__dirname, "arten"','path.join("'+D+'", "arten"');
fs.writeFileSync(T+'_umriss.js',k);require(T+'_umriss.js');
const ids=process.argv.slice(3),C=5,W=300,H=250;let o=`<svg xmlns="http://www.w3.org/2000/svg" width="${C*W}" height="${Math.ceil(ids.length/C)*H}"><rect width="100%" height="100%" fill="#dfe6d8"/>`;
ids.forEach((id,n)=>{const u=UM(id),h=(u.g.haltung||0)*Math.PI/180,c=Math.cos(h),q=Math.sin(h),S=26,ox=(n%C)*W+150,oy=(n/C|0)*H+215;let t='';
for(let y=-1;y<8.5;y+=.09)for(let x=-6;x<5.5;x+=.09){const X=x*c+(y-3)*q,Y=-x*q+(y-3)*c+3;/* gedreht um Mitte */if(u.rumpf([X,Y,0])<0)t+=`M${(ox+x*S).toFixed(1)} ${(oy-y*S).toFixed(1)}h2.5v-2.5h-2.5z`}
const e=u.AUGE,ex=(e[0])*c-(e[1]-3)*q,ey=e[0]*q+(e[1]-3)*c+3;o+=`<path d="${t}" fill="#445"/><circle cx="${ox+ex*S}" cy="${oy-ey*S}" r="4" fill="#fff"/><text x="${(n%C)*W+6}" y="${(n/C|0)*H+16}" font-size="14">${id} h${u.g.haltung} k${u.g.kopf} ${u.g.hals.map(x=>x.toFixed(2))} n${u.g.nacken.toFixed(2)}</text>`});
fs.writeFileSync(T+'umriss.svg',o+'</svg>');(async()=>{const b=await require('playwright').chromium.launch(),p=await b.newPage({viewport:{width:C*W,height:Math.ceil(ids.length/C)*H}});await p.goto('file://'+T+'umriss.svg');await p.screenshot({path:process.argv[2]});await b.close()})();

// Zeichenbibliothek für das Krimi-Rätsel: alles selbst gezeichnet, ein Feld = 100 × 100
const Krimi=(()=>{
let S,uid=0;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),
 zu=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join(''),
 mix=(a,b,t)=>{a=hex(a);b=hex(b);return zu(a.map((v,i)=>v+(b[i]-v)*t))},
 hell=h=>{const[r,g,b]=hex(h);return(.3*r+.59*g+.11*b)/255};
let ton=null,frei=0;
const matt=(h,t=.17)=>{const g=hell(h)*255,a=hex(h).map(v=>v+(g-v)*.1);return zu(a)};
const STILE={
 krimi:{ink:'#1c1520',f:h=>{const m=mix(matt(h),'#2a1c2c',.05);const n=ton?mix(m,ton,.13):m;return frei?mix(n,'#fff8ea',.17):n},wand:'#1c1520',sw:3},
 sw:{ink:'#222222',f:h=>{const g=Math.round(255*Math.min(1,.42+.68*hell(h)));return zu([g,g,g])},wand:'#222222',sw:3,hell:1}
};
const F=c=>c==='none'?c:S.f(c), O=()=>`stroke="${S.ink}" stroke-width="${S.sw}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(x,y,w,h,r,c,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${F(c)}" ${o?O():''}/>`,
 E=(x,y,a,b,c,o=1,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${F(c)}" ${o?O():''} ${t}/>`,
 P=(d,c,o=1,t='')=>`<path d="${d}" fill="${F(c)}" ${o?O():''} ${t}/>`,
 L=(d,c,w=S.sw)=>`<path d="${d}" fill="none" stroke="${c?F(c):S.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 SH=()=>'',
 G=(x,y,s,i)=>`<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`,
 // Kasten schräg von oben: Deckfläche (t hoch) und Vorderseite (v hoch)
 K=(x,y,w,t,v,oben,vorn,r=5)=>SH(x+w/2,y+t+v,w/2+3,7)+R(x,y,w,t+v,r,vorn)+R(x,y,w,t,r,oben);
const HOLZ='#e0a566',HOLZD='#b97a41',HOLZT='#8c5630';
const blatt=(x,y,w,l,a,c)=>`<path d="M0 0C${-w} ${-l*.35} ${-w*.7} ${-l*.85} 0 ${-l}C${w*.7} ${-l*.85} ${w} ${-l*.35} 0 0Z" transform="translate(${x} ${y}) rotate(${a})" fill="${F(c)}" ${O()}/>`;
// steht = hier kann jemand stehen, sitzen oder liegen
const M={
 stuhl:{n:'Stuhl',s:1,z:()=>SH(46,86,26,6)+R(24,60,7,27,3,HOLZT)+R(61,60,7,27,3,HOLZT)+R(22,14,48,46,12,HOLZ)+R(32,24,28,20,8,'#c98a4e')+R(19,48,54,22,9,'#f0614e')},
 hocker:{n:'Hocker',s:1,z:()=>SH(46,84,25,6)+L('M30 60L25 84M62 60L67 84',HOLZT,7)+E(46,54,28,15,'#ffd23f')},
 sessel:{n:'Sessel',s:1,z:()=>SH(48,88,38,6)+R(16,10,64,60,18,'#3aa6a0')+R(24,46,48,26,8,'#6fd0c6')+R(8,40,20,46,10,'#3aa6a0')+R(68,40,20,46,10,'#3aa6a0')+R(26,70,44,15,4,'#2b8883')},
 sofa:{n:'Sofa',s:1,w:2,z:()=>SH(100,88,90,7)+R(16,8,168,58,18,'#f0614e')+R(28,42,71,30,9,'#ff9080')+R(101,42,71,30,9,'#ff9080')+R(6,36,24,51,11,'#f0614e')+R(170,36,24,51,11,'#f0614e')+R(28,70,144,16,4,'#cc4637')+`<g transform="rotate(-14 48 42)">${R(34,26,30,28,8,'#ffd23f')}</g>`},
 bett:{n:'Bett',s:1,h:2,z:()=>SH(50,190,42,7)+R(8,4,84,34,12,HOLZD)+R(10,26,80,158,10,'#ffffff')+R(18,34,64,34,12,'#dff1ff')+R(8,78,84,104,10,'#5b8def')+R(8,78,84,20,8,'#a9c8ff')+[[28,120],[62,140],[32,162],[72,112]].map(([x,y])=>P(`M${x} ${y-8}l2.6 5.4 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.2 6-.8z`,'#ffd23f',0)).join('')},
 wanne:{n:'Badewanne',s:1,w:2,z:()=>SH(100,88,84,7)+R(26,74,14,14,4,'#e8b64c')+R(160,74,14,14,4,'#e8b64c')+R(8,22,184,58,29,'#ffffff')+R(20,30,160,34,17,'#7fd3f0')+[[36,40,11],[52,34,9],[48,48,10],[66,42,8],[150,50,10],[164,42,9]].map(([x,y,r])=>E(x,y,r,r,'#ffffff')).join('')+P('M176 28v-16q0-6-6-6h-8q-5 0-5 6v4','none')+G(112,30,.62,P('M4 22q-10-14 4-20 12-4 16 8 16-2 22-8 2 22-16 24-18 2-26-4z','#ffd23f')+P('M2 10l-12 3 12 4z','#f2872f')+E(10,8,2,2.4,'#33263f',0))},
 klo:{n:'Klo',s:1,z:()=>SH(46,88,26,6)+R(22,6,48,28,7,'#ffffff')+E(46,14,5,3,'#cfd8e6')+P('M26 34h40l-4 38q-1 14-8 14h-16q-7 0-8-14z','#ffffff')+E(46,46,25,17,'#ffffff')+E(46,47,15,9,'#9fd8ee')},
 waschbecken:{n:'Waschbecken',z:()=>SH(50,90,30,5)+R(24,0,52,34,12,'#c9ecfa')+L('M36 24l14-16M48 26l10-12','#ffffff',4)+R(41,62,18,28,4,'#e3e9f3')+R(12,42,76,26,12,'#ffffff')+E(50,52,26,8,'#9fd8ee')+P('M46 44v-8h10v4','none')},
 kuehlschrank:{n:'Kühlschrank',z:()=>K(16,2,68,14,76,'#eefaff','#c4e6ef',8)+L('M17 42h66')+L('M26 24v10M26 50v18','',5)+R(48,50,22,24,2,'#fffbe8')+L('M52 68l6-10 5 6 4-4','#f0614e',2.5)+E(59,50,3,3,'#f0614e')+E(64,28,4,4,'#ffd23f')},
 herd:{n:'Herd',z:()=>K(8,14,84,34,42,'#e8ecf5','#f5f7fb',7)+E(30,24,14,6,'#33263f')+E(70,38,13,6,'#33263f')+E(30,39,12,5,'#33263f')+[24,38,52,66,78].map(x=>E(x,55,3.4,3.4,'#f0614e')).join('')+R(20,63,60,20,5,'#5c5470')+L('M26 68h48','#e8ecf5',4)+R(54,8,34,22,6,'#f0614e')+E(71,9,18,6,'#ff9080')+E(71,6,3,3,'#33263f')},
 spuele:{n:'Spüle',z:()=>K(8,16,84,34,40,'#e9d3b2',HOLZ,6)+R(20,22,46,20,8,'#cfd8e6')+E(43,33,16,6,'#7fd3f0')+L('M43 22v-12q0-6 7-6 6 0 6 7','#7b7391',6)+L('M50 52v36')+E(43,68,2.6,2.6,'#33263f')+E(57,68,2.6,2.6,'#33263f')+R(74,22,9,16,3,'#6cc24a')},
 tisch:{n:'Tisch',z:()=>SH(50,88,40,7)+R(14,50,9,38,3,HOLZT)+R(77,50,9,38,3,HOLZT)+R(5,18,90,50,14,'#ffffff')+P('M6 54h88v8l-8 9-8-8-9 9-9-9-10 9-10-9-9 9-9-9-8 8-8-9z','#ff9080')+R(5,18,90,40,14,'#ffc7bb')},
 kuchentisch:{n:'Tisch',kl:'tisch',z:()=>M.tisch.z()+E(50,40,25,10,'#ffffff')+E(50,37,17,6,'#e4ebf5')+[[42,37,2.6],[50,35,2],[56,39,2.8],[48,40,1.8],[70,48,2.2],[78,44,2]].map(([x,y,r])=>E(x,y,r,r*.8,'#8c5630',0)).join('')+L('M24 48l12-6','#7b7391',4)},
 regal:{n:'Bücherregal',z:()=>K(8,0,84,10,82,HOLZ,HOLZT,5)+[[16,0],[44,1],[72,2]].map(([y,k])=>R(14,y,72,k==2?17:22,2,'#6b3f22')+[0,1,2,3,4,5].map(i=>{const h=[17,20,15,19,16,20][(i+k*2)%6]-(k==2?5:0);return i==4&&k==1?E(17+i*11+5,y+15,6,6,'#5b8def'):R(17+i*11,y+(k==2?16:21)-h,9,h,1.5,['#f0614e','#ffd23f','#3aa6a0','#5b8def','#f7a7c0','#6cc24a'][(i*2+k)%6])}).join('')).join('')},
 fernseher:{n:'Fernseher',z:()=>K(6,58,88,12,18,HOLZ,HOLZD,5)+R(44,50,12,10,2,'#5c5470')+R(12,4,76,48,7,'#33263f')+R(18,10,64,36,4,'#7fd3f0')+P('M18 46v-12l14-10 12 9 14-15 24 18v10z','#6cc24a')+E(70,18,5,5,'#ffd23f')},
 pflanze:{n:'Pflanze',z:()=>SH(50,90,24,6)+[[-62,38],[62,38],[-34,50],[34,50],[0,54]].map(([a,l],i)=>blatt(50,62,13,l,a,i%2?'#4aa84a':'#6cc24a')).join('')+P('M30 58h40l-5 32q-1 4-5 4h-20q-4 0-5-4z','#f2872f')+R(27,54,46,11,4,'#ffa75c')},
 stehlampe:{n:'Stehlampe',licht:1,z:()=>SH(50,90,24,6)+E(50,86,20,7,'#5c5470')+L('M50 84v-46','#5c5470',6)+P('M32 6h36l14 36h-64z','#ffd23f')+L('M42 10l-6 28M58 10l6 28','#fff0a8',3)},
 kommode:{n:'Kommode',z:()=>K(8,26,84,20,44,'#8fd6cf','#5fbcb4',6)+L('M9 67h82M50 47v42')+[[30,57],[70,57],[30,78],[70,78]].map(([x,y])=>E(x,y,3.4,3.4,'#ffd23f')).join('')+P('M60 32q-6-10 0-18h12q6 8 0 18z','#f7a7c0')+[-26,0,26].map((a,i)=>blatt(66,14,6,17,a,['#f0614e','#ffd23f','#f0614e'][i])).join('')},
 schreibtisch:{n:'Schreibtisch',z:()=>SH(50,90,42,6)+R(8,46,30,42,4,HOLZD)+L('M9 66h28')+E(23,57,3,3,'#ffd23f')+E(23,77,3,3,'#ffd23f')+R(82,46,9,42,3,HOLZT)+R(4,20,92,34,7,HOLZ)+`<g transform="rotate(-8 46 36)">${R(32,26,30,22,2,'#ffffff')}</g>`+L('M38 40l8-7 6 5 5-6','#5b8def',3)+E(80,42,11,4.5,'#f0614e')+L('M80 41l-4-22','#f0614e',5)+P('M62 20l16-14 9 13z','#f0614e')},
 spielkiste:{n:'Spielkiste',z:()=>E(34,34,15,15,'#f0614e')+L('M21 30q13 8 26 0','#ffffff',4)+G(50,8,.62,E(6,8,8,8,HOLZD)+E(38,8,8,8,HOLZD)+E(22,22,22,20,HOLZ)+E(22,29,9,7,'#f7dcb8')+E(22,26,3,2.4,'#33263f',0)+E(14,18,2.4,2.8,'#33263f',0)+E(30,18,2.4,2.8,'#33263f',0))+K(8,42,84,8,38,'#ffd23f','#ffd23f',6)+[[24,'#f0614e'],[50,'#5b8def'],[76,'#6cc24a']].map(([x,c])=>E(x,69,9,9,c)).join('')},
 klavier:{n:'Klavier',z:()=>K(4,8,92,16,64,'#7a4a36','#5e3626',5)+R(18,28,64,18,3,'#7a4a36')+R(28,26,20,16,1,'#ffffff')+R(50,26,20,16,1,'#ffffff')+R(6,50,88,16,3,'#ffffff')+[1,2,3,4,5,6,7].map(i=>L(`M${6+i*11} 51v14`,'',2)).join('')+[1,2,4,5,6].map(i=>R(3+i*11,50,6,9,1,'#33263f',0)).join('')},
 baum:{n:'Baum',z:()=>SH(50,90,30,7)+P('M41 56h18l5 34h-28z',HOLZT)+P('M50 2q20-2 25 14 20 4 17 22-2 18-22 18-9 10-20 8-14 4-22-8-20 0-21-19 0-16 17-20 6-15 26-15z','#6cc24a')+L('M30 24q8-8 18-7M62 40q8 0 12-6','#a6e07f',4)+[[30,40],[52,28],[68,22],[50,52],[74,44]].map(([x,y])=>E(x,y,5.5,5.5,'#f0614e')).join('')},
 tanne:{n:'Tanne',z:()=>SH(50,91,28,6)+R(43,74,14,18,3,HOLZT)+P('M50 36l38 42q-38 10-76 0z','#2f8a5b')+P('M50 18l31 36q-31 9-62 0z','#3aa06b')+P('M50-4l23 34q-23 8-46 0z','#52b981')},
 busch:{n:'Busch',z:()=>SH(50,86,40,7)+P('M10 70q-8-22 13-28 3-22 26-20 20-6 28 14 20 2 17 24-1 26-24 25h-42q-16 0-18-15z','#4aa84a')+[[28,58],[46,40],[66,50],[56,70],[78,66],[36,74]].map(([x,y])=>E(x,y,5,5,'#7a5bd0')).join('')},
 beet:{n:'Blumenbeet',z:()=>SH(50,86,44,6)+R(6,44,88,40,12,'#a5683a')+[[22,'#f0614e',26],[42,'#ffd23f',14],[62,'#f7a7c0',28],[80,'#ffd23f',18]].map(([x,c,y])=>L(`M${x} 66V${y}`,'#2f8a5b',5)+blatt(x,60,5,14,48,'#6cc24a')+[0,60,120,180,240,300].map(a=>`<circle cx="0" cy="-8" r="6" transform="translate(${x} ${y}) rotate(${a})" fill="${F(c)}" ${O()}/>`).join('')+E(x,y,5,5,'#fffbe8')).join('')},
 bank:{n:'Bank',s:1,w:2,z:()=>SH(100,88,86,6)+R(24,60,10,28,3,'#5c5470')+R(166,60,10,28,3,'#5c5470')+R(12,16,176,13,5,HOLZ)+R(12,33,176,13,5,HOLZ)+R(24,12,8,46,3,'#5c5470')+R(168,12,8,46,3,'#5c5470')+R(6,54,188,16,6,'#f0b878')},
 teppich:{n:'Teppich',s:1,flach:1,z:(o)=>{const w=(o.w||1)*100,h=(o.h||1)*100,c=o.c||['#5b8def','#ffd23f','#a9c8ff'];return R(7,12,w-14,h-22,16,c[0])+R(16,21,w-32,h-40,10,c[1])+R(24,29,w-48,h-56,7,c[2])}},
 decke:{n:'Picknickdecke',s:1,flach:1,z:(o)=>{const w=(o.w||1)*100,h=(o.h||1)*100;let s=R(8,10,w-16,h-18,6,'#ffffff');const nx=(o.w||1)*5,ny=(o.h||1)*5,a=(w-16)/nx,b=(h-18)/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if((i+j)%2==0)s+=R(8+i*a,10+j*b,a,b,0,'#f0614e',0);return s+`<rect x="8" y="10" width="${w-16}" height="${h-18}" rx="6" fill="none" ${O()}/>`}},
 schultisch:{n:'Schultisch',kl:'tisch',w:2,z:()=>SH(100,88,88,6)+[16,176].map(x=>R(x,50,8,38,3,'#7b7391')).join('')+R(6,22,188,38,8,'#f5cf94')+R(6,54,188,9,4,HOLZ)+`<g transform="rotate(-6 48 40)">${R(28,28,40,24,3,'#5b8def')}${R(34,33,28,8,2,'#ffffff')}</g>`+`<g transform="rotate(5 134 40)">${R(112,28,36,24,2,'#ffffff')}</g>`+L('M118 36h22M118 43h16','#7b7391',2.5)+L('M158 48l18-16','#f2872f',6)},
 tafel:{n:'Tafel',w:2,z:()=>R(8,2,184,64,6,HOLZD)+R(16,9,168,48,3,'#2f7a62')+`<text x="34" y="42" font-family="Andika" font-weight="700" font-size="25" fill="${F('#ffffff')}">1 + 1 =</text>`+L('M136 40q-6-18 8-20 10 0 12 10 12 2 8 12-4 6-28 -2','#ffd23f',4)+R(14,62,172,10,3,HOLZ)+R(126,58,22,8,2,'#ffffff')},
 globus:{n:'Globus',z:()=>K(14,54,72,16,20,HOLZ,HOLZD,5)+E(50,58,18,6,HOLZT)+L('M50 54v-6',HOLZT,7)+E(50,28,25,25,'#5b8def')+P('M36 12q12-6 16 2-2 8-9 8-2 9-10 8-6-10 3-18zM56 28q10-6 16 2-1 12-10 17-7-8-6-19z','#6cc24a')+L('M71 8q14 20-2 42',HOLZT,5)},
 ranzen:{n:'Schulranzen',z:()=>SH(50,88,30,6)+L('M40 22q10-14 20 0','',6)+R(22,20,56,68,14,'#5b8def')+R(30,56,40,28,7,'#a9c8ff')+P('M22 34q0-14 14-14h28q14 0 14 14v14h-56z','#ff9080')+R(33,42,8,14,2,'#ffd23f')+R(59,42,8,14,2,'#ffd23f')+E(50,33,6,6,'#ffd23f')},
 matte:{n:'Turnmatte',s:1,flach:1,z:(o)=>{const w=(o.w||1)*100;return R(6,18,w-12,68,8,'#3f6fc9')+R(6,14,w-12,62,8,'#5b8def')+L(`M${w/3} 16v58M${w*2/3} 16v58`,'#a9c8ff',4)}},
 feuer:{n:'Lagerfeuer',licht:1,z:()=>SH(50,84,40,9)+[[14,74],[30,84],[50,88],[70,84],[86,74]].map(([x,y])=>E(x,y,11,8,'#b9b4c7')).join('')+L('M26 78l46-14M74 78l-46-14','',14)+L('M26 78l46-14M74 78l-46-14',HOLZD,8)+P('M50 6q4 16 16 26 14 16 6 32-8 12-22 12t-22-12q-8-16 6-28 2 8 8 8-2-22 8-38z','#f2872f')+P('M52 36q2 10 10 16 6 12-2 18-8 6-18 0-8-8 0-18 2 4 5 4 0-12 5-20z','#ffd23f')},
 stamm:{n:'Baumstamm',s:1,w:2,z:()=>SH(100,80,88,8)+R(12,38,170,40,20,HOLZD)+L('M36 50h52M62 64h70M112 48h40',HOLZT,3)+E(178,58,14,20,'#f5cf94')+E(178,58,7,11,HOLZ)},
 schlafsack:{n:'Schlafsack',s:1,flach:1,z:(o)=>{const c=o.c||['#7a5bd0','#b7a0f2'];return R(18,8,60,82,26,c[0])+R(25,12,46,28,13,'#fffbe8')+P('M18 46q30-12 60 0v18q0 26-26 26h-8q-26 0-26-26z',c[1])+L('M64 46v34','',2.5)}},
 boot:{n:'Boot',s:1,w:2,z:()=>`<ellipse cx="100" cy="74" rx="94" ry="16" fill="${F('#ffffff')}" opacity=".45"/>`+P('M8 34q92 16 184 0-4 46-40 48h-104q-36-2-40-48z','#f0614e')+P('M8 34q92-18 184 0-92 18-184 0z',HOLZD)+R(56,28,14,13,2,'#f5cf94')+R(130,28,14,13,2,'#f5cf94')+L('M96 24l54 44','',10)+L('M96 24l54 44','#f5cf94',5)+E(154,71,13,7,'#f5cf94')},
 kiste:{n:'Kiste',z:()=>K(12,24,76,24,42,'#f0c184',HOLZ,4)+L('M14 60h72M14 76h72M28 50v38M72 50v38',HOLZT,3)+R(34,60,32,16,3,'#fffbe8')+L('M40 68h20','#f0614e',4)},
 stein:{n:'Fels',z:()=>SH(50,84,40,7)+P('M10 78q-2-26 16-40 16-22 38-12 24 8 28 40 2 16-10 18h-62q-10 0-10-6z','#b9b4c7')+L('M34 40q10-10 22-6M62 58l12 8','#ffffff',4)},
 schilf:{n:'Schilf',z:()=>[[26,-8,60],[42,3,76],[58,-3,64],[74,9,72]].map(([x,a,l])=>`<g transform="translate(${x} 88) rotate(${a})">${L(`M0 0v${-l}`,'#4aa84a',6)}${R(-6,-l-10,12,30,6,HOLZT)}</g>`).join('')+blatt(34,90,6,46,-24,'#6cc24a')+blatt(66,90,6,46,28,'#6cc24a')},
 dino:{n:'Gerippe',kl:'gerippe',w:3,h:2,z:()=>{const k='#f6ecd2';return R(8,158,284,34,6,'#8c5630')+R(8,158,284,12,4,'#c98a4e')+R(112,172,76,14,2,'#ffd23f')+L('M150 160V96M214 160V70','#5c5470',5)
  +L('M30 128Q70 60 138 74T224 62','',19)+L('M30 128Q70 60 138 74T224 62',k,12)+[[44,110],[58,94],[74,82],[92,75],[112,72],[132,74],[152,77],[172,76],[190,71],[206,66]].map(([x,y])=>L(`M${x} ${y-7}v-9`,'',8)+L(`M${x} ${y-7}v-8`,k,3.500)).join('')
  +[[128,44],[144,50],[160,50],[176,44]].map(([x,l])=>L(`M${x} 80q12 ${l/2} -4 ${l}`,'',9)+L(`M${x} 80q12 ${l/2} -4 ${l}`,k,4.500)).join('')
  +L('M112 80l16 34-16 26 14 14h18','',16)+L('M112 80l16 34-16 26 14 14h18',k,9)+L('M94 82l-2 36-16 20 10 17h16','',16)+L('M94 82l-2 36-16 20 10 17h16',k,9)+L('M186 82l10 18 12-6','',11)+L('M186 82l10 18 12-6',k,5.500)
  +P('M206 66q-2-34 26-44 34-10 52 10 10 12 2 22l-34 6-8 10q-26 8-38-4z',k)+P('M226 74q30 4 58-12l2 10q-22 20-52 16z',k)+E(236,38,9,10,'#33263f')+E(272,36,4,3,'#33263f')+L('M246 62l4 7 5-8 4 7 5-9 4 7 5-9 4 6','',2.500)}},
 ruestung:{n:'Ritterrüstung',z:()=>SH(50,90,28,6)+R(22,76,56,16,4,'#8c5630')+R(36,56,11,24,4,'#aeb9c9')+R(53,56,11,24,4,'#aeb9c9')+P('M30 30h40l-4 32h-32z','#cfd8e6')+E(27,38,9,10,'#aeb9c9')+E(73,38,9,10,'#aeb9c9')+L('M26 48l2 16M74 48l-2 16','',11)+L('M26 48l2 16M74 48l-2 16','#cfd8e6',5.500)+P('M35 28v-14q2-14 15-14t15 14v14q-15 8-30 0z','#cfd8e6')+L('M38 14h24M50 14v14','',3.500)+P('M50 0q-2-12 14-12 10 2 8 10-10-4-22 2z','#f0614e')+L('M82 86V6','#8c5630',5)+P('M82-4l7 14h-14z','#cfd8e6')},
 vitrine:{n:'Vitrine',z:()=>K(10,58,80,8,26,HOLZ,HOLZT,4)+R(14,8,72,54,4,'#cdeaf2')+P('M50 20l12 10-12 18-12-18z','#f0614e')+L('M38 30h24','',2.500)+R(34,48,32,10,3,'#7a5bd0')+L('M22 42l18-24M24 54l8-10','#ffffff',4)},
 amphore:{n:'Alte Vase',z:()=>SH(50,90,24,6)+L('M36 24q-20 4-10 24M64 24q20 4 10 24','',10)+L('M36 24q-20 4-10 24M64 24q20 4 10 24','#c9682f',4.500)+P('M38 12h24l-3 16q22 12 16 34-4 18-14 28h-22q-10-10-14-28-6-22 16-34z','#e07b3a')+R(34,6,32,9,4,'#c9682f')+L('M27 54l8-8 8 8 7-8 7 8 8-8 8 8','',3.500)+L('M30 66h40','',3)},
 bank1:{n:'Bank',kl:'bank',s:1,z:()=>R(16,58,9,30,3,'#5c5470')+R(75,58,9,30,3,'#5c5470')+R(8,16,84,13,5,HOLZ)+R(8,33,84,13,5,HOLZ)+R(16,12,8,46,3,'#5c5470')+R(76,12,8,46,3,'#5c5470')+R(5,54,90,16,6,'#f0b878')},
 pfuetze:{n:'Pfütze',s:1,flach:1,z:()=>P('M6 58Q4 40 28 40 36 26 58 32 70 24 84 34 98 42 92 56 96 72 74 74 60 86 40 78 10 80 6 58Z','#5fa9cc')+P('M16 58Q16 48 32 48 42 36 58 41 72 36 80 43 88 50 82 57 80 66 66 66 54 74 42 69 18 70 16 58Z','#8fcbe2',0)+L('M34 56q8-6 18 0t18 0M44 64q6-4 12 0','#ffffff',3.500)+E(20,86,4,2.500,'#5fa9cc')+E(86,80,5,3,'#5fa9cc')},
 matratze:{n:'Matratze',s:1,flach:1,z:()=>R(16,6,68,84,10,'#efe6d6')+R(24,12,52,22,9,'#ffffff')+P('M16 44q34 8 68 0v36q0 10-10 10H26q-10 0-10-10z','#c98a62')+L('M30 58v22M50 60v22M70 58v22','#e0b48e',4)},
 kissen:{n:'Kissen',s:1,flach:1,z:()=>P('M14 24q36 8 72 0-8 28 0 56-36-8-72 0 8-28 0-56z','#d9707c')+P('M28 36q22 4 44 0-4 16 0 32-22-4-44 0 4-16 0-32z','#e89aa2')+E(50,52,4,4,'#ffd23f')},
 liege:{n:'Liege',s:1,flach:1,z:()=>L('M22 70v18M78 70v18','',9)+R(18,6,64,78,8,'#f7efe0')+[0,1,2].map(i=>R(18,30+i*20,64,10,0,'#5fa3c4',0)).join('')+R(18,6,64,20,8,'#5fa3c4')+`<rect x="18" y="6" width="64" height="78" rx="8" fill="none" ${O()}/>`},
 reifen:{n:'Schwimmreifen',s:1,flach:1,z:()=>{let s=E(50,52,40,36,'#ffffff');for(let i=0;i<4;i++)s+=P('M-13-38Q0-42 13-38L7-18Q0-20-7-18Z','#e0574f',0,`transform="translate(50 52) scale(1 .9) rotate(${i*90})"`);return s+E(50,52,17,15,'#74bfe0')+`<ellipse cx="50" cy="52" rx="40" ry="36" fill="none" ${O()}/>`}},
 fass:{n:'Fass',s:1,z:()=>P('M22 20Q10 52 22 84Q50 94 78 84Q90 52 78 20Z','#b97a41')+L('M38 24Q32 54 38 88M62 24Q68 54 62 88',HOLZT,3)+L('M17 38Q50 48 83 38M17 68Q50 78 83 68','',8)+L('M17 38Q50 48 83 38M17 68Q50 78 83 68','#8f97a8',4)+E(50,20,28,11,HOLZ)+E(50,20,20,7,'#f0c184',0)},
 strohballen:{n:'Strohballen',s:1,z:()=>K(8,26,84,26,36,'#f2cf6b','#dfb044',6)+L('M30 26v62M70 26v62','#a83244',5)+L('M14 60l10 4M40 58l12 5M52 74l10-4M78 62l8 5M40 80l10 3M16 78l8-4M40 36l12 5M80 40l-8 4','#b98426',3)},
 podest:{n:'Podest',s:1,z:()=>P('M10 40v34q0 16 40 16t40-16V40z','#c9474f')+[18,42,66].map(x=>P(`M${x} ${x==42?55:51}l16 ${x==42?0:x<42?3:-3} -2 ${x==42?34:30}q-6 1-12 ${x==42?0:x<42?-3:3}z`,'#ffd23f',0)).join('')+E(50,40,40,15,'#f7efe0')+E(50,40,29,10,'#f2cf6b')},
 schrank:{n:'Schrank',z:()=>K(10,0,80,12,78,HOLZ,HOLZD,5)+R(17,18,31,64,3,HOLZ)+R(52,18,31,64,3,HOLZ)+E(43,50,3,4,'#ffd23f')+E(57,50,3,4,'#ffd23f')+L('M24 26h17M59 26h17','#f0c184',4)},
 spind:{n:'Spind',z:()=>K(12,0,76,10,80,'#7fb0ad','#5c9693',4)+R(18,16,30,68,2,'#6fa6a3')+R(52,16,30,68,2,'#6fa6a3')+L('M24 26h18M24 33h18M58 26h18M58 33h18','',3)+E(43,54,3,5,'#ffd23f')+E(57,54,3,5,'#ffd23f')},
 garderobe:{n:'Garderobe',z:()=>R(8,10,84,14,5,HOLZ)+[24,50,76].map(x=>L(`M${x} 24v8`,'',5)).join('')+P('M12 34q12-8 24 0l5 44H7z','#5b8def')+L('M24 36v40','',2.5)+P('M40 32h20l4 14-6 4v26H42V50l-6-4z','#e0574f')+P('M68 32q8-6 16 0l6 34H62z','#6cc24a')+R(14,82,72,8,3,HOLZT)},
 schirm:{n:'Sonnenschirm',z:()=>R(38,80,24,10,4,'#8f97a8')+R(47,40,6,44,2,'#f7efe0')+P('M4 46Q8 4 50 4T96 46Q84 38 73 46 61 38 50 46 39 38 27 46 16 38 4 46Z','#ffd23f')+P('M27 46Q28 12 50 4 72 12 73 46 61 38 50 46 39 38 27 46Z','#e0574f')+P('M40 42Q40 14 50 4 60 14 60 42 55 41 50 46 45 41 40 42Z','#fff6dc')},
 mast:{n:'Mast',z:()=>E(50,76,32,14,HOLZT)+E(50,72,27,11,HOLZ)+R(41,-4,18,78,6,HOLZD)+L('M46 4v62','#e9b98a',4)+L('M41 22h18M41 28h18M41 54h18M41 60h18','#f7efe0',4)+L('M59 24q18 14 16 46','',6)+L('M59 24q18 14 16 46','#f0c184',3)},
 kanone:{n:'Kanone',z:()=>P('M8 60h64l8 24H4z',HOLZD)+P('M20 38Q22 24 40 26L90 18Q97 30 92 42L42 62Q22 60 20 38Z','#5d6275')+P('M84 15l9-1q9 14 2 30l-9 2q6-16-2-31z','#7b8296')+L('M38 28q8 16 6 32','#7b8296',5)+E(16,42,6,6,'#5d6275')+[24,62].map(x=>E(x,78,13,13,HOLZ)+E(x,78,4,4,HOLZT)).join('')},
 popcorn:{n:'Popcornmaschine',z:()=>R(14,72,72,18,4,'#a83244')+R(18,20,64,54,3,'#d8eef4')+P('M20 72V56q8-10 14-4 6-10 14-2 8-9 14 0 10-6 18 6v16z','#fff2c4')+R(34,24,32,14,4,'#ffd23f')+L('M50 38v6','',4)+P('M8 22L18 4H82L92 22Z','#e0574f')+P('M28 22L33 4H44L42 22ZM58 22L56 4H67L72 22Z','#fff6dc',0)+L('M8 22L18 4H82L92 22Z')+E(28,82,4,4,'#ffd23f')+L('M44 82h30','#ffd23f',4)},
 kaefig:{n:'Käfig',z:()=>R(10,76,80,14,4,HOLZD)+R(12,14,76,64,3,'#6b5a4c')+R(16,60,68,16,2,'#e8c25c',0)+[24,37,50,63,76].map(x=>L(`M${x} 16v60`,'',7)+L(`M${x} 16v60`,'#c2cad6',3)).join('')+R(8,6,84,12,4,HOLZ)},
 gerippe:{n:'Gerippe',w:2,h:2,z:()=>`<g transform="translate(-4 6) scale(.68 .96)">${M.dino.z()}</g>`},
 absperrung:{n:'Absperrseil',z:()=>SH(50,86,40,5)+[14,86].map(x=>R(x-4,30,8,54,3,'#e8b64c')+E(x,28,8,7,'#ffd23f')+E(x,85,12,5,'#c98a2c')).join('')+L('M16 38q34 38 68 0','',13)+L('M16 38q34 38 68 0','#d63d4e',7)},
 katze:{n:'Katze',s:1,flach:1,z:()=>SH(46,80,30,5)+L('M70 70q22-4 14-26','',13)+L('M70 70q22-4 14-26','#f2a65a',7)+E(48,64,26,18,'#f2a65a')+P('M14 26l4-16 13 9h10l13-9 4 16q4 26-22 26t-22-26z','#f2a65a')+E(28,31,2.6,3.6,'#33263f',0)+E(44,31,2.6,3.6,'#33263f',0)+P('M33 37h6l-3 4z','#f0614e',0)+L('M36 41q-4 5-8 2M36 41q4 5 8 2','',2.2)+L('M48 48q6 8 2 14M60 50q6 8 2 14','#c97a34',4)}
};
// ---------- Böden ----------
const BODEN={
 holz:['#f3cf9d',(c)=>`<path d="M0 25H100M0 50H100M0 75H100M0 100H100M40 0V25M80 25V50M20 50V75M65 75V100" stroke="${c}" stroke-width="2" fill="none"/>`,'#d9a96c'],
 dielen:['#e9b98a',(c)=>`<path d="M0 0V100M33 0V100M66 0V100M0 30H33M33 70H66M66 15H100" stroke="${c}" stroke-width="2" fill="none"/>`,'#c98f58'],
 kacheln:['#fdf1d6',(c)=>`<path d="M0 0H50V50H0zM50 50H100V100H50z" fill="${c}"/>`,'#f9d9a0'],
 bad:['#d9f3f7',(c)=>`<path d="M0 0H100M0 25H100M0 50H100M0 75H100M0 0V100M25 0V100M50 0V100M75 0V100" stroke="${c}" stroke-width="2.4" fill="none"/>`,'#a5dbe6'],
 teppichboden:['#dccdf5',(c)=>[[15,18],[60,12],[85,45],[35,55],[12,85],[66,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`).join(''),'#bda5e8'],
 flur:['#f6ddd0',(c)=>`<path d="M0 50L50 0L100 50L50 100Z" fill="none" stroke="${c}" stroke-width="2.4"/>`,'#e5b9a3'],
 gras:['#b9e08a',(c)=>[[14,24],[58,14],[82,52],[34,62],[66,88],[10,92]].map(([x,y])=>`<path d="M${x-5} ${y-7}L${x} ${y}L${x+1} ${y-10}M${x} ${y}L${x+7} ${y-6}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`).join(''),'#7fb950'],
 sand:['#f7e0a6',(c)=>[[12,20],[44,10],[78,26],[28,50],[62,58],[90,74],[16,84],[50,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`).join(''),'#d6b265'],
 wasser:['#8fd4f0',(c)=>`<path d="M8 24q9-8 18 0t18 0M54 58q9-8 18 0t18 0M6 86q9-8 18 0t18 0" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,'#ffffff'],
 zelt:['#ffcf8f',(c)=>`<path d="M0 0L100 100M50 0L100 50M0 50L50 100" stroke="${c}" stroke-width="7" fill="none"/>`,'#ffdcae'],
 zelt2:['#b9d3ff',(c)=>`<path d="M0 0L100 100M50 0L100 50M0 50L50 100" stroke="${c}" stroke-width="7" fill="none"/>`,'#cfe0ff'],
 hof:['#d9d6e3',(c)=>`<path d="M0 50H100M0 100H100M50 0V50M0 50V100M100 50V100" stroke="${c}" stroke-width="2.4" fill="none"/>`,'#b9b4c7'],
 halle:['#f5c27a',(c)=>`<path d="M0 0V100M25 0V100M50 0V100M75 0V100" stroke="${c}" stroke-width="2" fill="none"/>`,'#dca055']
};
// ---------- Plan: Licht von links oben, Schlagschatten, gedämpfte Farben ----------
const zufall=n=>{let a=n*2654435761>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const n1=v=>Math.round(v*10)/10;
function boden(art,X,Y,z){// ein Feld Boden mit unregelmäßigen Tönen
 const[g,,d]=BODEN[art],t=(a)=>F(mix(g,d,a)),rc=(x,y,w,h,a,r=0)=>`<rect x="${n1(X+x)}" y="${n1(Y+y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" fill="${t(a)}"/>`,st=(p,a=1,w=2)=>`<path d="${p}" stroke="${F(mix(d,'#3a2230',.25))}" stroke-opacity="${a}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 let s=rc(0,0,100.5,100.5,.3);
 if(BODEN[art][3])s=BODEN[art][3]({X,Y,z,rc,st,t,F,d,n1,mix});else
 if(['holz','dielen','halle'].includes(art)){const auf=art!='holz',q=art=='halle'?25:33.34;for(let i=0;i*q<99;i++){const f=15+z()*70,a=z()*.75,b=z()*.75,p=i*q;s+=auf?rc(p,0,q,f,a)+rc(p,f,q,100-f,b):rc(0,p,f,q,a)+rc(f,p,100-f,q,b);
   s+=auf?st(`M${X+p} ${Y}v100M${X+p} ${n1(Y+f)}h${q}`,.55):st(`M${X} ${Y+p}h100M${n1(X+f)} ${Y+p}v${q}`,.55);const m=p+q*(.3+z()*.4),l=z()*50;s+=auf?st(`M${n1(X+m)} ${n1(Y+l)}q3 14 0 ${n1(14+z()*24)}`,.35,1.6):st(`M${n1(X+l)} ${n1(Y+m)}q14 3 ${n1(14+z()*24)} 0`,.35,1.6)}}
 else if(art=='kacheln'||art=='bad'||art=='zelt'||art=='zelt2'){const q=art=='bad'?25:50;if(art[0]=='z'){for(let i=0;i<4;i++)s+=rc(i*25,0,25.3,100.5,i%2?.05:.9);s+=st(`M${X} ${Y}v100M${X+25} ${Y}v100M${X+50} ${Y}v100M${X+75} ${Y}v100`,.3,1.6)}
  else for(let i=0;i<100/q;i++)for(let j=0;j<100/q;j++){const a=(art=='bad'?.15:(i+j)%2?.05:.85)+z()*.3;s+=rc(i*q+1,j*q+1,q-2,q-2,a,3)+`<path d="M${X+i*q+4} ${Y+j*q+q-5}v${9-q}h${q-9}" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>`}}
 else if(art=='flur'){s+=[[0,0],[100,0],[0,100],[100,100],[50,50]].map(([x,y])=>{const a=.1+z()*.35;return `<path d="M${X+Math.max(0,x-50)} ${Y+y}L${X+x} ${Y+Math.max(0,y-50)}L${X+Math.min(100,x+50)} ${Y+y}L${X+x} ${Y+Math.min(100,y+50)}Z" fill="${t(a)}"/>`}).join('')+st(`M${X} ${Y+50}l50-50 50 50-50 50z`,.5)+[[50,0],[0,50],[100,50],[50,100]].map(([x,y])=>`<path d="M${X+x-9} ${Y+y}l9-9 9 9-9 9z" fill="${F(mix(d,'#3a2230',.3))}" opacity=".55"/>`).join('')}
 else if(art=='hof'){for(let j=0;j<4;j++){let x=j%2?-14:0;while(x<100){const w=24+z()*20,l=Math.max(0,x),e=Math.min(100,x+w);if(e-l>5)s+=rc(l+1.5,j*25+1.5,e-l-3,22,z()*.9,6);x+=w}}}
 else if(art=='teppichboden'){for(let i=0;i<16;i++)s+=st(`M${n1(X+4+z()*88)} ${n1(Y+4+z()*92)}l${n1(4+z()*5)} ${n1(z()*4-2)}`,.4,2.6)}
 else if(art=='gras'){for(let i=0;i<3;i++)s+=`<ellipse cx="${n1(X+20+z()*60)}" cy="${n1(Y+20+z()*60)}" rx="${n1(12+z()*14)}" ry="${n1(8+z()*10)}" fill="${t(z()*.8)}"/>`;for(let i=0;i<11;i++){const x=n1(X+8+z()*84),y=n1(Y+14+z()*80);s+=st(`M${x-4} ${y-7}L${x} ${y}l1-10M${x} ${y}l6-7`,.5,2)}}
 else if(art=='sand'){for(let i=0;i<4;i++){const y=n1(Y+12+i*24+z()*10),x=n1(X+4+z()*30);s+=st(`M${x} ${y}q12-7 24 0t24 0`,.3,2.4)}for(let i=0;i<8;i++)s+=`<circle cx="${n1(X+z()*97)}" cy="${n1(Y+z()*97)}" r="${n1(1.2+z()*1.6)}" fill="${F(d)}"/>`}
 else if(art=='wasser'){s=rc(0,0,100.5,100.5,0).replace(/fill="[^"]*"/,`fill="${F('#74bfe0')}"`);for(let i=0;i<5;i++){const x=n1(X+4+z()*62),y=n1(Y+8+z()*84),w=n1(9+z()*8);s+=`<path d="M${x} ${y}q${w/2}-9 ${w} 0t${w} 0" stroke="#fff" stroke-opacity="${n1(.25+z()*.4)}" stroke-width="3" fill="none" stroke-linecap="round"/>`}}
 return S.hell?`<g opacity=".38">${s}</g>`:s}
function stein(n,x,y,q,id){const X=x*100+50,Y=y*100+46,i=id+n;
 if(n=='x')return `<path d="M${X-15} ${Y-15}l30 30m0-30l-30 30" stroke="#fffaf0" stroke-width="15" stroke-linecap="round" opacity=".8"/><path d="M${X-15} ${Y-15}l30 30m0-30l-30 30" stroke="${q.c||'#2b2030'}" stroke-width="8" stroke-linecap="round" opacity="${q.op||1}"/>`;
 const inh=q.inhalt||`<text x="0" y="24" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="62" fill="#fffaf0">?</text>`;
 return `<g transform="translate(${X} ${Y})"><circle cx="5" cy="7" r="43" fill="#1a0d22" opacity=".35"/><circle r="42" fill="${q.c}" stroke="${S.ink}" stroke-width="3"/><clipPath id="${i}"><circle r="35"/></clipPath><circle r="35" fill="${q.g||q.c}"/><g clip-path="url(#${i})">${inh}</g>${q.a?`<g transform="translate(27 28)"><circle r="19" fill="${q.c}" stroke="${S.ink}" stroke-width="3"/><text y="9.500" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="27" fill="#fff">${q.a}</text></g>`:''}</g>`}
// Wo die Namensschilder der Räume stehen: an einer Unterkante des Raums, notfalls oben, möglichst ohne Dinge, Türen oder andere Schilder zu verdecken
const schildBreite=(d,k)=>d.raeume[k].name.length*12.6+28+(d.schilder?.[k]==null?0:34);
function tafelPlatz(d,gr=d.karte.length>7?1.36:d.karte.length>5?1.16:1){
 const z=d.karte,n=z.length,W=z[0].length*100,at=(x,y)=>z[y]?.[x],ueber=(a,b,c,e)=>Math.max(0,Math.min(b,e)-Math.max(a,c)),alle={},wahl={};
 const kasten=(d.dinge||[]).map(([k,x,y,q={}])=>{const w=q.w||M[k].w||1,h=q.h||M[k].h||1;return[x*100+12,(x+w)*100-12,y*100+8,(y+h)*100-6]});
 for(const k in d.raeume){const b=schildBreite(d,k)*gr,grenze=x=>Math.max(6+b/2,Math.min(W-6-b/2,x)),l=[];let u=-1;z.forEach((q,y)=>{if(q.includes(k))u=y});if(u<0)continue;
  const xs=[...z[u]].flatMap((c,x)=>c===k?[x]:[]),fest=d.raeume[k].tafel,x0=grenze(fest?fest[0]*100:(xs[0]+xs.at(-1)+1)*50),y0=(fest?fest[1]:u+1)*100-7;l.push([x0,y0,0]);
  if(!fest)for(let y=0;y<n;y++)for(const oben of[0,1])for(let a=0;a<z[y].length;a++){const ok=x=>at(x,y)===k&&at(x,y+(oben?-1:1))!==k;if(!ok(a)||ok(a-1))continue;let e=a;while(ok(e+1))e++;
   for(let x=a*100;x<=(e+1)*100;x+=12.5){const m=grenze(x),yy=oben?y*100+16*gr+8:(y+1)*100-7,raus=Math.max(0,b-ueber(m-b/2,m+b/2,a*100-4,(e+1)*100+4));l.push([m,yy,raus*.9+(oben?34:0)+(u-y)*(oben?1:5)+Math.abs(m-(a+e+1)*50)*.06])}}
  alle[k]=l.map(([x,y,p])=>{const r=[x-b/2,x+b/2,y-15*gr,y+14*gr];let v=p;for(const q of kasten)v+=ueber(r[0],r[1],q[0],q[1])*ueber(r[2],r[3],q[2],q[3])/24;for(const[tx,ty,ta]of d.tueren||[])v+=ta==='u'?ueber(r[0],r[1],tx*100+22,tx*100+78)*(ueber(r[2],r[3],ty*100+93,ty*100+107)?.8:0):(ueber(r[0],r[1],tx*100+90,tx*100+110)&&ueber(r[2],r[3],ty*100+22,ty*100+78)?16:0);return{x,y,r,v}});wahl[k]=alle[k][0]}
 // reihum verbessern, vom üblichen Platz in der Mitte aus
 for(let i=0;i<4;i++)for(const k in alle){let gut=null,wert=1e9;for(const c of alle[k]){let v=c.v;for(const j in wahl)if(j!==k){const q=wahl[j].r,w=ueber(c.r[0]-5,c.r[1]+5,q[0],q[1]),h=ueber(c.r[2]-3,c.r[3]+3,q[2],q[3]);if(w&&h)v+=900+w}if(v<wert-.01){wert=v;gut=c}}wahl[k]=gut}
 return Object.fromEntries(Object.entries(wahl).map(([k,c])=>[k,[c.x,c.y]]))}
// Dinge an der Wand: erst wegrücken, und nur wenn gegenüber auch eine Wand ist, etwas kleiner (Abstände aus vorrat-masse.js)
const MASSE={},LUFT=8;
// Zwei Bilderstile: „neu“ (detailreich, neu-*.js) und „alt“ (schlicht, z in M). Was es neu nicht gibt, bleibt schlicht
const NEU={},MASSE_NEU={},bilder={stil:'neu'},istNeu=(n,o)=>(o.bilder||bilder.stil)!='alt'&&Object.prototype.hasOwnProperty.call(NEU,n);
function einpassen(n,x,y,q,at,masse=MASSE){const m=masse[n];if(!m)return'';const w=q.w||M[n].w||1,h=q.h||M[n].h||1,k=at(x,y),reihe=(l,f)=>Array.from({length:l},(_,i)=>f(i)).some(z=>z!==k),
  wand=[reihe(h,i=>at(x-1,y+i)),reihe(w,i=>at(x+i,y-1)),reihe(h,i=>at(x+w,y+i)),reihe(w,i=>at(x+i,y+h))],zu=wand.map((a,i)=>a?Math.max(0,LUFT-m[i]):0);if(!zu.some(Boolean))return'';
  const B=w*100-m[0]-m[2],H=h*100-m[1]-m[3],frei=i=>wand[i]?LUFT:Math.min(m[i],0),platz=(a,b,g)=>g-frei(a)-frei(b);
  const s=Math.min(1,platz(0,2,w*100)/B,platz(1,3,h*100)/H),lage=(a,b,g,gr)=>{let p=m[a]+(gr-gr*s)/2;if(wand[a])p=Math.max(p,LUFT);if(wand[b])p=Math.min(p,g-LUFT-gr*s);return p-m[a]*s};
  return` translate(${n1(lage(0,2,w*100,B))} ${n1(lage(1,3,h*100,H))}) scale(${+s.toFixed(3)})`}
function plan(d,o={}){
 S=STILE[o.stil||'krimi'];const id='k'+(++uid),z=d.karte.map(r=>[...r].map(k=>k=='.'?undefined:k)),nr=z.length,nc=z[0].length,W=nc*100,H=nr*100,r=d.raeume,at=(x,y)=>z[y]?.[x],aus=k=>k===undefined||r[k].aussen;
 const ink=S.ink,sig=[...(d.name||'')].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);let b='',form='';
 const rand=o.rand,tuer=(x,y,a)=>(d.tueren||[]).some(t=>t[0]==x&&t[1]==y&&t[2]==a);
 for(let y=0;y<nr;y++)for(let x=0;x<nc;x++){const k=at(x,y);if(!k)continue;form+=`M${x*100} ${y*100}h100v100h-100z`;ton=S.hell?null:r[k].ton||null;b+=boden(r[k].boden,x*100,y*100,zufall(sig+x*71+y*997))}
 // Rückwand mit Sockelleiste
 for(let y=0;y<nr;y++)for(let x=0;x<nc;x++){const k=at(x,y);if(!k||r[k].aussen||at(x,y-1)===k)continue;ton=r[k].ton||null;const t=F(r[k].tapete||'#ffe0c2'),X=x*100,Y=y*100,off=tuer(x,y-1,'u');
  const teil=(a,w)=>`<rect x="${X+a}" y="${Y}" width="${w}" height="26" fill="${mix(t,'#2a1c2c',.22)}"/>`+Array.from({length:Math.floor(w/20)},(_,i)=>`<rect x="${X+a+i*20+(i?0:0)}" y="${Y}" width="10" height="20" fill="${t}" opacity=".5"/>`).join('')+`<rect x="${X+a}" y="${Y+19}" width="${w}" height="7" fill="${mix(t,'#ffffff',.35)}"/><path d="M${X+a} ${Y+26.500}h${w}" stroke="${ink}" stroke-width="2"/>`;
  b+=off?teil(0,24)+teil(76,24):teil(0,100.4);
  if((d.fenster||[]).some(f=>f[0]==x&&f[1]==y))b+=R(X+26,Y+3,48,17,2,'#dff4ff')+L(`M${X+50} ${Y+4}v15`,'',2)}
 // Raster
 let g='';for(let y=0;y<nr;y++)for(let x=0;x<nc;x++){const k=at(x,y);if(!k)continue;if(at(x+1,y)===k)g+=`M${x*100+100} ${y*100}v100`;if(at(x,y+1)===k)g+=`M${x*100} ${y*100+100}h100`}
 // Wände
 let wd='',weich='';const seg=(x,y,a,off)=>{const X=x*100,Y=y*100;return a=='u'?(off?`M${X} ${Y+100}h22M${X+78} ${Y+100}h22`:`M${X} ${Y+100}h100`):(off?`M${X+100} ${Y}v22M${X+100} ${Y+78}v22`:`M${X+100} ${Y}v100`)};
 for(let y=-1;y<nr;y++)for(let x=-1;x<nc;x++){const k=at(x,y),u=at(x,y+1),h=at(x+1,y);
  if(x>=0&&k!==u)(k&&u&&aus(k)&&aus(u)?weich+=seg(x,y,'u'):wd+=seg(x,y,'u',tuer(x,y,'u')));
  if(y>=0&&k!==h)(k&&h&&aus(k)&&aus(h)?weich+=seg(x,y,'r'):wd+=seg(x,y,'r',tuer(x,y,'r')))}
 // Licht und Wandschatten
 if(S.hell)b+='<g>';else b+=`<g clip-path="url(#${id}c)"><path d="${wd}" transform="translate(9 10)" stroke="#1a0d22" stroke-opacity=".3" stroke-width="20" fill="none"/><path d="${wd}" stroke="#1a0d22" stroke-opacity=".5" stroke-width="42" fill="none" filter="url(#${id}b)"/>`;
 const mitte={};if(!S.hell)for(let y=0;y<nr;y++)for(let x=0;x<nc;x++){const k=at(x,y);if(k){const m=mitte[k]??=[0,0,0];m[0]+=x+.5;m[1]+=y+.5;m[2]++}}
 for(const k in mitte){const[mx,my,n]=mitte[k];b+=`<circle cx="${n1(mx/n*100)}" cy="${n1(my/n*100)}" r="${n1(Math.sqrt(n)*62)}" fill="url(#${id}l)"/>`}
 for(const[n,x,y]of d.dinge||[])if(!S.hell&&M[n].licht)b+=`<circle cx="${x*100+50}" cy="${y*100+45}" r="190" fill="url(#${id}w)"/>`;
 b+=`</g><path d="${g}" stroke="${ink}" stroke-width="2.200" stroke-opacity=".62" fill="none"/>`;
 const dinge=[...(d.dinge||[])].sort((a,b)=>(M[b[0]].flach||0)-(M[a[0]].flach||0)||(a[2]+(a[3]?.h||M[a[0]].h||1))-(b[2]+(b[3]?.h||M[b[0]].h||1)));
 const schon={};for(const[n,x,y,q={}]of dinge){ton=S.hell?null:r[at(x,y)]?.ton||null;frei=M[n].s?1:0;
  // Gleiche Bilder nur einmal zeichnen, danach verweisen: hält große Pläne klein. Umriss und Schatten bringen die neuen Bilder mit
  if(istNeu(n,o)){const s=JSON.stringify([n,ton,q]),da=schon[s];b+=`<g transform="translate(${x*100} ${y*100+(M[n].flach?2:1)})${einpassen(n,x,y,q,at,MASSE_NEU)}">${da?`<use href="#${da}"/>`:`<g id="${schon[s]='n'+(++uid)}">${NEU[n](q)}</g>`}</g>`;frei=0;continue}
  const flach=M[n].flach&&n!='katze',i=`<g transform="translate(${x*100} ${y*100+(flach?2:1)})${einpassen(n,x,y,q,at)}" filter="url(#${id}${flach?'t':'f'})">${M[n].z(q)}</g>`;b+=i;frei=0}
 const lin=(p,c,w)=>p?`<path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="square"/>`:'';ton=null;
 if(o.nur=='wand')b='';   // nur Wände, Türen und Schilder, als eigene Schicht über den ausgestrichenen Feldern
 b+=lin(weich,ink,8)+lin(wd,ink,11);
 for(const[x,y,a]of d.tueren||[])b+=a=='u'?R(x*100+24,y*100+93,52,14,3,'#c98a4e'):R(x*100+93,y*100+24,14,52,3,'#c98a4e');
 const zu=new Set();for(const[n,x,y,q={}]of d.dinge||[])if(!M[n].s)for(let i=0;i<(q.w||M[n].w||1);i++)for(let j=0;j<(q.h||M[n].h||1);j++)zu.add((x+i)+','+(y+j));
 if(o.kreise)for(let y=0;y<nr;y++)for(let x=0;x<nc;x++)if(at(x,y)&&!zu.has(x+','+y))b+=`<circle cx="${x*100+73}" cy="${y*100+68}" r="${o.kreis||17}" fill="#fff" fill-opacity=".92" stroke="${ink}" stroke-width="2.800"/>`;
 b+=o.unter||'';let sch='';const gr=nr>7?1.36:nr>5?1.16:1,tafeln=o.schilder===false?{}:tafelPlatz(d,gr);if(o.schilder!==false)for(const k in r){const p=tafeln[k];
  const t=r[k].name.toUpperCase(),za=d.schilder?.[k],w=t.length*12.6+28+(za==null?0:34);sch+=`<g transform="translate(${n1(p[0])} ${n1(p[1])}) scale(${gr})"><rect x="${-w/2+4}" y="-11" width="${w}" height="29" rx="4" fill="#120a16" opacity=".4"/><path d="M${-w/2+6} -15H${w/2-6}q0 6 6 6V8q-6 0-6 6H${-w/2+6}q0-6-6-6V-9q6 0 6-6z" fill="#fffaf0" stroke="${ink}" stroke-width="3.400"/><circle cx="${-w/2+9}" r="1.900" fill="${ink}"/><circle cx="${w/2-9}" r="1.900" fill="${ink}"/><text x="${za==null?0:-17}" y="7" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="19" letter-spacing=".4" fill="${ink}">${t}</text>${za==null?'':`<circle cx="${w/2-19}" r="19" fill="#f2c14e" stroke="${ink}" stroke-width="3.4"/><text x="${w/2-19}" y="9" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="26" fill="${ink}">${za}</text>`}</g>`}
 let fi='';for(const[n,x,y,q={}]of o.figuren||[])fi+=stein(n,x,y,q,id);
 const defs=`<clipPath id="${id}c"><path d="${form}"/></clipPath><filter id="${id}b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="15"/></filter>
 <radialGradient id="${id}l"><stop offset="0" stop-color="#fff6d8" stop-opacity=".34"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><radialGradient id="${id}w"><stop offset="0" stop-color="#ffdf80" stop-opacity=".75"/><stop offset="1" stop-color="#ffc060" stop-opacity="0"/></radialGradient>
 <filter id="${id}f" x="-15%" y="-15%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="erode" radius="3" result="k"/><feOffset in="SourceAlpha" dx="9" dy="8" result="o"/><feFlood flood-color="#1a0d22" flood-opacity=".36"/><feComposite in2="o" operator="in" result="s"/><feOffset in="k" dx="-9" dy="-6" result="i"/><feComposite in="k" in2="i" operator="out" result="e"/><feFlood flood-color="#2a1030" flood-opacity=".27"/><feComposite in2="e" operator="in" result="sch"/><feOffset in="k" dx="5" dy="5" result="j"/><feComposite in="k" in2="j" operator="out" result="h"/><feFlood flood-color="#fffbe6" flood-opacity=".33"/><feComposite in2="h" operator="in" result="li"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sch"/><feMergeNode in="li"/></feMerge></filter>
 <filter id="${id}t" x="-5%" y="-5%" width="112%" height="112%"><feOffset in="SourceAlpha" dx="3" dy="4" result="o"/><feFlood flood-color="#1a0d22" flood-opacity=".4"/><feComposite in2="o" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
 const schatten=o.schatten===false?'':`<path d="${form}" transform="translate(20 22)" fill="#1a0d22" opacity=".28"/>`;
 // o.um: Zeichnung um den Plan herum (links, oben, rechts, unten: Breite des Rands, hinten und vorn: Inhalt), siehe FestBilder.um
 const um={links:0,oben:0,rechts:0,unten:0,hinten:'',vorn:'',...o.um};
 return `<svg viewBox="${-16-um.links} ${-26-um.oben} ${W+42+um.links+um.rechts} ${H+56+um.oben+um.unten}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tatort-Plan ${d.name||''}"><defs>${defs}</defs>${um.hinten}${schatten}${b}${um.vorn}${sch}${fi}${o.extra||''}</svg>`}
// ---------- Notizplan ----------
function notiz(d,o={}){const nr=d.karte.length,nc=d.karte[0].length,at=(x,y)=>{const k=d.karte[y]?.[x];return k=='.'?undefined:k},zu=new Set(),i='#2b2030';let s='',w='',g='';
 for(const[n,x,y,q={}]of d.dinge)if(!M[n].s)for(let k=0;k<(q.w||M[n].w||1);k++)for(let j=0;j<(q.h||M[n].h||1);j++)zu.add((x+k)+','+(y+j));
 for(let y=0;y<nr;y++)for(let x=0;x<nc;x++){const k=at(x,y);if(!k)continue;const v=zu.has(x+','+y);s+=`<rect x="${x*100}" y="${y*100}" width="100" height="100" fill="${v?(o.sw?'#a8a8a8':'#a59ba6'):o.sw?'#ffffff':mix(d.raeume[k].ton||'#ffffff','#ffffff',.8)}"/>`}
 for(let y=-1;y<nr;y++)for(let x=-1;x<nc;x++){const k=at(x,y);if(x>=0){if(k!==at(x,y+1))w+=`M${x*100} ${y*100+100}h100`;else if(k)g+=`M${x*100} ${y*100+100}h100`}if(y>=0){if(k!==at(x+1,y))w+=`M${x*100+100} ${y*100}v100`;else if(k)g+=`M${x*100+100} ${y*100}v100`}}
 return `<svg viewBox="-8 -8 ${nc*100+16} ${nr*100+16}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Notizplan">${s}<path d="${g}" stroke="${i}" stroke-opacity=".5" stroke-width="3" fill="none"/><path d="${w}" stroke="${i}" stroke-width="10" stroke-linecap="square" fill="none"/>${(o.t||[]).map(([t,x,y,c])=>t=='x'?`<path d="M${x*100+33} ${y*100+33}l34 34m0-34l-34 34" stroke="${c||i}" stroke-width="8" stroke-linecap="round"/>`:`<text x="${x*100+50}" y="${y*100+76}" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="70" fill="${c||i}">${t}</text>`).join('')}</svg>`}
// ---------- Kuchen ----------
const knochen=()=>P('M20 60q-14-2-12-14 4-10 14-6 2-12 14-8 8 6 2 18l26 0q-8-14 4-18 12-2 14 8 12-2 12 8 0 12-14 12 10 8 2 16-12 8-20-6l-24 0q-8 14-18 8-10-8 0-18z','#fff6dc');
function kuchen(stueck){const st=(x)=>E(x,34,7,6.5,'#f0614e')+L(`M${x} 28q1-5 5-6`,'#2f8a5b',3);
 return SH(50,86,44,7)+E(50,78,46,11,'#ffffff')+P('M12 44v28q0 12 38 12t38-12v-28z','#f7d08a')+L('M13 60q0 11 37 11t37-11','#f0614e',6)+P('M12 44q0-14 38-14t38 14v8q-3 9-9 3-5-5-10 2-6 9-11 1-4-6-9 0-6 7-10-1-4-6-9 1-5 8-10 0-4-5-8-1L12 44z','#ffb3c8')+E(50,40,36,9,'#ffc9d8',0)+(stueck?'':st(28)+st(50)+st(72))}
const fx=i=>{const id='x'+(++uid);return `<defs><filter id="${id}" x="-15%" y="-15%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="erode" radius="3" result="k"/><feOffset in="k" dx="-9" dy="-6" result="i"/><feComposite in="k" in2="i" operator="out" result="e"/><feFlood flood-color="#2a1030" flood-opacity=".27"/><feComposite in2="e" operator="in" result="s"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="s"/></feMerge></filter></defs><g filter="url(#${id})">${i}</g>`};
const ding=(n,o={})=>{ton=null;frei=0;S=STILE[o.stil||'krimi'];const m=M[n],w=(o.w||m.w||1)*100,h=(o.h||m.h||1)*100;if(istNeu(n,o))return `<svg viewBox="-6 -16 ${w+12} ${h+20}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${m.n}">${NEU[n](o)}</svg>`;return `<svg viewBox="-4 -14 ${w+8} ${h+16}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${m.n}">${fx(m.z(o))}</svg>`};
const torte=(o={})=>{ton=null;S=STILE[o.stil||'krimi'];return `<svg viewBox="0 14 100 82" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kuchen">${kuchen()}</svg>`};
// ---------- Das Gesuchte, je im Feld 0 0 100 100 ----------
const SACHE={kuchen:()=>kuchen(),knochen:()=>`<g transform="translate(-1 -1) scale(1.04)">${knochen()}</g>`,
 limo:()=>L('M56 40L70 6h14','#ffffff',9)+L('M56 40L70 6h14','#e0574f',5)+P('M24 26h52l-6 62q-1 6-7 6H37q-6 0-7-6z','#e4f4f6')+P('M29 74h42l-1.500 14q-.5 5-6 5H36q-6 0-6.500-5z','#f2a03a',0)+E(50,74,21,4,'#ffc266',0)+L('M36 36l4 32','#ffffff',4)+E(50,26,26,5,'#f7fcfc'),
 hausschuh:()=>P('M8 70Q6 44 30 44 40 58 56 52 90 50 94 74 95 84 84 84H18Q9 84 8 70Z','#4f7fb5')+P('M50 53Q88 48 93 72 74 78 56 72 48 66 50 53Z','#3f69a8')+P('M8 66Q6 40 30 40 36 40 38 48 40 58 32 58 18 60 8 66Z','#f2ead8')+E(73,58,8,7,'#fffaf0')+R(8,80,88,9,4,'#5c4a42'),
 glocke:()=>E(50,86,9,8,'#c98a2f')+P('M50 12Q76 14 78 48 79 66 90 78 90 84 84 84H16Q10 84 10 78 21 66 22 48 24 14 50 12Z','#f2c14e')+P('M58 13Q76 18 78 48 79 66 90 78 90 84 84 84H66Q70 40 58 13Z','#d99f33',0)+L('M18 72h64','#c98a2f',4)+L('M34 32q-4 10-4 24','#fff2b8',5)+E(50,10,7,6,'#c98a2f'),
 teddy:()=>E(24,24,13,12,'#a8713f')+E(76,24,13,12,'#a8713f')+E(24,25,6,6,'#e3b98a',0)+E(76,25,6,6,'#e3b98a',0)+E(26,82,13,10,'#a8713f')+E(74,82,13,10,'#a8713f')+E(50,76,27,20,'#b97f4a')+E(50,40,35,30,'#b97f4a')+E(50,52,16,12,'#f0d3a8')+E(37,37,4,4.500,'#2b2030',0)+E(63,37,4,4.500,'#2b2030',0)+E(50,46,6,4,'#2b2030',0)+L('M50 50v5q-5 5-8 1M50 55q5 5 8 1','',2.500)+P('M50 70L34 63v15zM50 70l16-7v15z','#c4424c')+E(50,70,4,4,'#a02f3a'),
 stockbrot:()=>L('M8 92L88 14','',11)+L('M8 92L88 14','#8c5630',6)+P('M30 58q2-12 14-12 2-13 15-13 2-13 15-12 13 3 9 15 1 11-12 13-1 12-13 13-1 12-13 12-15-2-15-16z','#c98a4e')+P('M44 46q12 2 14 14M59 33q12 2 13 15','none')+P('M62 46q12-1 13-12 8 0 9 3-1 11-13 12-1 12-13 13-1 12-13 12-6 0-10-4 12-2 13-12 12-1 14-12z','#5a3a2a',0)+L('M20 34q-6-8 0-14t0-14M34 26q-5-6 0-11','#8a7f88',4),
 geschenk:()=>P('M14 44h72v42q0 6-6 6H20q-6 0-6-6z','#4f8fb5')+P('M62 44h24v42q0 6-6 6H62z','#3f78a0',0)+R(42,44,16,48,0,'#f2c14e')+P('M10 30l78-8 2 16-78 8z','#5fa3c4')+P('M42 27l16-2 2 16-16 2z','#f2c14e')+P('M50 26Q24 22 26 8 40 0 50 26ZM50 26Q78 16 72 4 56-2 50 26Z','#f2c14e')+E(50,25,6,5,'#d99f33'),
 pokal:()=>P('M22 22Q4 20 8 38 12 54 32 54M78 22Q96 20 92 38 88 54 68 54','none')+L('M22 22Q4 20 8 38 12 54 32 54M78 22Q96 20 92 38 88 54 68 54','',10)+L('M22 22Q4 20 8 38 12 54 32 54M78 22Q96 20 92 38 88 54 68 54','#f2c14e',5)+R(44,56,12,20,2,'#d99f33')+P('M22 12h56q2 48-28 50Q20 60 22 12Z','#f2c14e')+P('M62 12h16q2 48-28 50 14-12 12-50z','#d99f33',0)+E(50,12,28,5,'#fbe08a')+P('M50 24l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z','#fffaf0')+R(28,76,44,16,3,'#6b4a3a')+R(38,80,24,7,1,'#fbe08a',0),
 badehose:()=>P('M14 20h72l6 58q-18 8-34 4l-8-26-8 26q-16 4-34-4z','#e0574f')+[[28,40],[72,40],[22,64],[78,64],[50,40]].map(([x,y])=>P(`M${x} ${y-8}l2.500 5 5.500.8-4 3.900.9 5.500-4.900-2.600-4.900 2.600.9-5.500-4-3.900 5.500-.8z`,'#ffd23f',0)).join('')+P('M14 20h72l1 11H13z','#fffaf0')+L('M46 26q-8 12-4 18M54 26q8 10 6 16','#fffaf0',4)+L('M44 26h12','#c4424c',4),
 papagei:()=>L('M50 14V6','',5)+P('M14 82V46Q14 14 50 14T86 46V82Z','#5a4a50')+L('M22 58h40','#c98a4e',6)+[26,38,50].map((x,i)=>L(`M${x} ${[25,18,15][i]}V82`,'',7)+L(`M${x} ${[25,18,15][i]}V82`,'#f2c14e',3.500)).join('')+L('M14 82V46Q14 14 50 14T86 46V82','',10)+L('M14 82V46Q14 14 50 14T86 46V82','#f2c14e',5)+P('M62 40h24v42H62z','#fffaf0',0)+R(60,38,26,44,2,'#3a2d36')+P('M86 38l12 8v44l-12-8z','#f2c14e')+L('M92 46v36','',2.500)+R(6,80,82,13,4,'#d99f33')+P('M24 78Q34 62 46 74 36 82 24 78Z','#4f9f5a')+L('M28 76l12-4','#2f6e3c',2),
 kaninchen:()=>P('M36 44Q24 4 34 2 46 2 46 42ZM64 44Q76 4 66 2 54 2 54 42Z','#f7f1e6')+P('M38 38Q31 10 36 9 42 10 43 38ZM62 38Q69 10 64 9 58 10 57 38Z','#f0b0b4',0)+E(50,46,23,20,'#f7f1e6')+E(42,43,3.500,4,'#2b2030',0)+E(58,43,3.500,4,'#2b2030',0)+P('M46 50h8l-4 5z','#e0707c')+P('M26 62h48l-5 28q-19 7-38 0z','#3a3348')+P('M60 62h14l-5 28q-6 3-13 4z','#2a2436',0)+P('M27.500 68h45l-1.500 9h-42z','#c4424c',0)+E(50,62,36,7,'#3a3348')+E(34,60,7,5,'#f7f1e6')+E(66,60,7,5,'#f7f1e6')};
const sache=n=>{S=STILE.krimi;ton=null;frei=0;return SACHE[n]()};
// ---------- Weitere Vorräte (vorrat-*.js): Orte mit Räumen, Gegenstände, Böden, Gesuchtes, Muster. Aufbau: krimi/README.md ----------
const ORTE={},OPFER=[],WELTEN={},MUSTER={};
const stift={sw:()=>!!S.hell,R,E,P,L,G,K,F,O,HOLZ,HOLZD,HOLZT,blatt,mix};
const raumzeile=z=>{const[name,inn,boden,ton,tapete,dinge='']=z.split('|').map(q=>q.trim());return{name,in:inn,boden,ton,...(tapete?{tapete}:{aussen:1}),dinge:dinge.split(' ').filter(Boolean)}};
function dazu({dinge={},boeden={},orte={},sachen={},welten={},muster={}}){
 const doppelt=[[M,dinge],[BODEN,boeden],[MUSTER,muster],[WELTEN,welten],[ORTE,orte],[SACHE,sachen]].flatMap(([z,q])=>Object.keys(q).filter(k=>Object.prototype.hasOwnProperty.call(z,k)));
 if(doppelt.length)throw Error('Krimi-Vorrat, schon vergeben: '+doppelt.join(', '));
 const neu=Object.assign;
 neu(M,dinge);neu(BODEN,boeden);neu(MUSTER,muster);neu(WELTEN,welten);
 for(const k in orte)neu(ORTE,{[k]:{...orte[k],dinge:Object.keys(dinge).filter(d=>dinge[d].ort==k),raeume:orte[k].raeume.trim().split('\n').map(raumzeile)}});
 for(const k in sachen){neu(SACHE,{[k]:sachen[k].z});const[n,der,dem,titel,ein,tat,spruch]=sachen[k].t;OPFER.push({ding:k,n,der,dem,titel,ein,tat,spruch,ort:sachen[k].ort})}}
M.katze.ort=M.kuchentisch.ort='haus';M.dino.ort='museum';// stehen in keiner Raumliste, gehören aber zu diesen Orten
return{MASSE,MASSE_NEU,NEU,neu:o=>Object.assign(NEU,o),bilder,dazu,tafelPlatz,stift,ORTE,OPFER,WELTEN,MUSTER,plan,notiz,ding,torte,M,STILE,BODEN,mix,SACHE,sache,mit:(st,f)=>{S=STILE[st];ton=null;frei=0;return f()}}})();
// In Node gleich mit allen Vorräten, im Browser stehen sie als eigene Skripte hinter dieser Datei
if(typeof module!='undefined'){module.exports=Krimi;for(const d of require('fs').readdirSync(__dirname))if(/^(vorrat|neu)-.*\.js$/.test(d))require('./'+d)}

// Porträts der festen Besetzung: flächig, ohne Kontur, Licht von links. Kopfmitte 0,0.
const Leute=(()=>{
const H=['#f6cfae','#e5ad82','#bd7f55','#855339'],I='#2b2030';
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>{a=hx(a);b=hx(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.22)=>mx(c,'#3a1638',t),lt=(c,t=.25)=>mx(c,'#fff4dc',t);
const P=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`,L=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,E=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
const sp=f=>f(-1)+f(1);
// n Name, r Rolle, k Kind, h Haut, s Haarfarbe, o Kleidung
const L_={
 ada:{n:'Ada',r:'Kind',k:1,h:H[2],s:'#4a2c26',o:'#6f58a8',haar:'locken',kl:'latz'},
 alma:{n:'Alma',r:'Oma',h:H[0],s:'#cfc7cf',o:'#8f6fae',haar:'dutt',brille:'#7c2f45',kl:'jacke',kette:1},
 bela:{n:'Bela',r:'Kind',k:1,h:H[3],s:'#2b2030',o:'#dfa63c',haar:'afro',kl:'shirt'},
 berta:{n:'Berta',r:'Schulleiterin',h:H[1],s:'#33242a',o:'#4a5578',haar:'lang',brille:'#c9474f',kl:'kragen'},
 bruno:{n:'Bruno',r:'Opa',h:H[3],s:'#efe9e4',o:'#4d7a5c',haar:'hut',bart:'voll',kl:'kragen'},
 cem:{n:'Cem',r:'Kind',k:1,h:H[1],s:'#2f2329',o:'#c9474f',haar:'tolle',kl:'trikot'},
 carla:{n:'Carla',r:'Postbotin',h:H[2],s:'#2f2329',o:'#36598c',haar:'post',kl:'post'},
 caruso:{n:'Caruso',r:'Hund',tier:'hund'},
 dario:{n:'Dario',r:'Kind',k:1,h:H[2],s:'#2f2329',o:'#d9772f',haar:'kurz',kl:'hoodie'},
 doris:{n:'Doris',r:'Tierärztin',h:H[1],s:'#3e8e88',o:'#f4f2ee',haar:'tuch',kl:'arzt'},
 elif:{n:'Elif',r:'Kind',k:1,h:H[1],s:'#33242a',o:'#d98292',haar:'bob',kl:'kragen'},
 edda:{n:'Edda',r:'Bibliothekarin',h:H[3],s:'#2b2030',o:'#c98a2f',haar:'hoch',brille:'#d9a441',kl:'rolli'},
 finn:{n:'Finn',r:'Kind',k:1,h:H[0],s:'#ddb04f',o:'#4d79b8',haar:'strubbel',kl:'umhang'},
 fred:{n:'Fred',r:'Koch',h:H[0],s:'#b5602f',o:'#f7f1e6',haar:'koch',bart:'schnauz',kl:'koch'},
 fabius:{n:'Fabius',r:'Zauberer',h:H[0],s:'#2b2030',o:'#3b3050',haar:'zylinder',bart:'zwirbel',kl:'fliege'},
 greta:{n:'Greta',r:'Kind',k:1,h:H[0],s:'#7a4a2c',o:'#6d9a4c',haar:'zoepfe',brille:'#2b2030',kl:'rolli2'},
 goldi:{n:'Goldi',r:'Elster',tier:'elster'},
 hanna:{n:'Hanna',r:'Kind',k:1,h:H[0],s:'#c9642f',o:'#3e8e88',haar:'zopf',spross:1,kl:'shirt'},
 hugo:{n:'Hugo',r:'Hausmeister',h:H[0],s:'#8d8089',o:'#5d86ad',haar:'glatze',bart:'schnauz',kl:'latz'}
};
const HINT={// Haare hinter dem Kopf
 locken:s=>[[-24,-14],[-30,0],[-29,14],[-25,27],[24,-14],[30,0],[29,14],[25,27],[-14,-26],[2,-30],[16,-25]].map(([x,y])=>C(x,y,12,s)).join(''),
 afro:s=>[[-22,-16],[-27,-3],[22,-16],[27,-3],[-12,-28],[3,-32],[15,-26]].map(([x,y])=>C(x,y,12.5,s)).join('')+E(0,-14,29,24,s),
 dutt:s=>C(0,-36,11,s)+L('M-6-38q6-5 12 0',dk(s),1.8),hoch:s=>E(0,-39,15,13,s)+L('M-8-42q8-6 17 0M-9-36q9-5 18 0',lt(s,.2),1.8),
 bob:s=>P('M-31-2C-33-42 33-42 31-2L32 24Q32 30 25 30H-25Q-32 30-32 24Z',s),lang:s=>P('M-27-6C-30-42 30-42 27-6L32 44H-32Z',s),post:s=>P('M-26-6C-28-34 28-34 26-6L31 42Q18 47 14 40H-14Q-18 47-31 42Z',s),
 zopf:s=>P('M16-22C40-34 48-6 38 22 34 14 28 6 22-4Z',s)+P('M17-20l8-9 7 7-8 8z','#e0b04a'),
 zoepfe:s=>sp(a=>`<g transform="scale(${a} 1)">${[[27,10],[29,21],[29,32]].map(([x,y],i)=>E(x,y,7-i*.5,7.4,i%2?dk(s,.12):s)).join('')+P('M25 37h8l2 9q-6 4-12 0z',s)}${E(29,38.500,5,2.600,'#c9474f')}</g>`),
 tuch:s=>P('M-29 0C-32-42 32-42 29 0 30 24 34 34 38 44H-38C-34 34-30 24-29 0Z',s)};
const VOR={// Haare und Hüte vor dem Kopf
 locken:s=>[[-19,-17],[-8,-22],[4,-23],[15,-19],[22,-10]].map(([x,y])=>C(x,y,8.5,s)).join('')+P('M-28-15Q0-42 28-15L25-9Q0-34-25-9Z','#e0b04a'),
 afro:s=>P('M-25-5q-3-22 25-22t25 22q-5-9-12-11-13 4-26 0-7 2-12 11z',s),
 tolle:s=>P('M-25-1q-6-26 10-32 22-10 36 6 8 8 4 26-3-10-8-13-14 2-24-5-4 8-12 8-4 3-6 10z',s)+P('M-10-28q14-7 26 4-14-4-26-4z',lt(s,.22)),
 kurz:s=>P('M-25-1q-5-31 25-31t25 31q-2-10-7-14-18-4-36 0-5 4-7 14z',s),
 strubbel:s=>P('M-26 0q-5-22 4-28l-3-5q10 3 14-3 4 2 5 0 8-3 12 2 6-3 8-1l-2 6q14 8 9 29-4-8-7-15-4 6-9 7 1-5 0-8-6 8-16 9l2-6q-8 6-13 7-3 2-4 6z',s),
 bob:s=>P('M-28 2C-31-38 31-38 28 2L24-9Q0-14-24-9Z',s)+P('M-16-25q16-9 30 0-15-4-30 0z',lt(s,.2))+C(20,-16,4,'#e0b04a'),
 lang:s=>P('M-24 8C-30-38 30-38 24 8 22-6 14-16 2-23-8-16-20-10-24 8Z',s)+P('M7-26q10 4 13 14-6-7-13-14z',lt(s,.2)),
 zopf:s=>P('M-26 1C-32-38 32-38 26 1 24-6 21-11 16-15 6-10-8-14-13-20-14-12-23-8-26 1Z',s)+P('M-4-27q14 0 20 9-9-5-20-9z',lt(s,.25)),
 zoepfe:s=>P('M-26 1C-31-38 31-38 26 1 23-9 13-16 0-24-13-16-23-9-26 1Z',s)+L('M0-29V-23',dk(s),1.8),
 dutt:s=>P('M-23 0C-29-38 29-38 23 0 20-11 12-17 0-17S-20-11-23 0Z',s)+P('M-14-24q12-8 24-1-12-1-24 1z',lt(s,.4)),
 hoch:s=>P('M-23 0C-28-37 28-37 23 0 20-13 12-19 0-19S-20-13-23 0Z',s)+P('M-19-26q19-9 38 0l-2 6q-17-7-34 0z','#c9474f'),
 glatze:s=>sp(a=>`<g transform="scale(${a} 1)">${P('M18-12q9 2 8 18-5 2-6-4z',s)}</g>`),
 scheitel:s=>P('M-23 2Q-30-34 4-33 30-32 23 2 22-9 17-15 0-13-11-22-13-13-20-9-23 2Z',s)+P('M-6-28q14-2 21 8-10-4-21-8z',lt(s,.2)),
 hut:s=>sp(a=>P(`M${a*18}-10q${a*8} 4 ${a*5} 17-${0}0-${0}0 ${-a*5}-3z`,s))+P('M-19-14Q-21-44-8-42-1-37 6-42 20-45 19-14Z','#7a4f33')+P('M-19-14Q-19-20-18.500-24H18.700Q19.200-19 19-14Z','#c9474f')+E(0,-13,34,6.500,'#8f6040')+P('M0-19.500a34 6.500 0 0 1 0 13z','#6d4630'),
 zylinder:s=>sp(a=>P(`M${a*20}-10q${a*5} 4 ${a*3} 14l${-a*4}-4z`,s))+P('M-19-14L-22-52Q0-57 22-52L19-14Z','#3b3050')+P('M4-54q9 0 18 2L19-14H4z','#2b2240')+P('M-19.700-22l.7 8H19l.7-8z','#c9474f')+E(0,-13,31,5.500,'#463a5e'),
 post:s=>P('M-23 2q-2-14 4-18h38q6 4 4 18-3-8-7-12-16-4-32 0-4 4-7 12z',s)+P('M-23-14Q-34-33-20-38 0-46 20-38 34-33 23-14Z','#36598c')+P('M2-42q10 0 18 4 14 5 3 24H2z','#2b4873')+P('M-23-15Q0-23 23-15L24-9Q0-1-24-9Z','#2b2030')+C(0,-27,5,'#e0b04a'),
 koch:s=>P('M-23 3Q-26-18-18-20H18Q26-18 23 3 20-9 12-13-6-10-15-14-21-9-23 3Z',s)+P('M-20-18V-32Q-34-36-28-48-20-58-9-51 0-62 12-52 26-58 30-46 32-35 20-32V-18Q0-23-20-18Z','#f9f4ea')+P('M4-57q5 1 8 5 14-6 18 6 2 11-10 14v14q-7-2-14-3 6-18-2-36z','#dfd5cf')+L('M-10-42v12M4-44v14','#dfd5cf',2),
 tuch:s=>P('M-28 2C-32-40 32-40 28 2 27 14 22 26 0 32-22 26-27 14-28 2ZM-20-2C-20 14-12 24 0 25 12 24 20 14 20-2 19-15 11-19 0-19S-19-15-20-2Z',s,'fill-rule="evenodd"')+P('M5-31C24-28 30-14 28 2 27 14 22 26 0 32 14 24 22 14 22-2 21-16 14-24 5-31Z',dk(s,.2))};
const KLEID={
 rolli2:(o)=>P('M-37 80V38h7V80ZM37 80V38h-7V80Z','#5d566b')+L('M-46 37h14M46 37h-14','#2b2030',7)+P('M-13 35q13 10 26 0l4 3q-17 14-34 0z',lt(o,.35)),// Schultern ab y 34, Breite ±44
 shirt:(o,h)=>P('M-13 35q13 10 26 0l4 3q-17 14-34 0z',lt(o,.35)),
 trikot:(o)=>P('M-13 35l13 12 13-12 5 2-18 17-18-17z','#f7f1e6')+P('M-34 45l-7 30h9l7-32zM34 45l7 30h-9l-7-32z','#f7f1e6'),
 latz:(o)=>P('M-13 35q13 10 26 0l3 2q-16 13-32 0z',lt(o,.3))+P('M-25 41l8-3 4 20h26l4-20 8 3-3 40H-22z','#3d4f78')+C(-14,60,2.6,'#e0b04a')+C(14,60,2.6,'#e0b04a'),
 kragen:(o)=>P('M-14 32L0 47-14 56-22 38ZM14 32L0 47 14 56 22 38Z','#f7f1e6')+L('M0 48V80',dk(o),2),
 jacke:(o)=>P('M-13 34L0 62 13 34 18 37 6 80H-6L-18 37Z','#f7f1e6')+C(0,70,0,o),
 koch:(o)=>P('M-15 33Q0 46 15 33L16 41Q0 53-16 41Z','#c9474f')+L('M8 50V80','#cfc3c0',2)+[58,68].map(y=>C(-3,y,2.2,I)+C(14,y,2.2,I)).join(''),
 fliege:(o)=>P('M-13 34L0 74 13 34Z','#f7f1e6')+P('M-13 34L0 74-10 76-24 40ZM13 34L0 74 10 76 24 40Z',lt(o,.14))+P('M0 44l-11-6v13zM0 44l11-6v13z','#c9474f')+C(0,44.500,3,'#a83244'),
 umhang:(o)=>P('M-40 80C-42 48-24 38-14 34L-16 46C-26 54-30 66-30 80ZM40 80C42 48 24 38 14 34L16 46C26 54 30 66 30 80Z','#c9474f')+P('M-16 36Q0 50 16 36L15 45Q0 57-15 45Z','#a83244')+C(0,50,4,'#e0b04a'),
 post:(o)=>P('M-13 33L0 46-12 54-21 38ZM13 33L0 46 12 54 21 38Z',lt(o,.3))+L('M-26 42L20 82','#c98a2f',6),
 karo:(o)=>L('M-28 40V80M-16 42V80M16 42V80M28 40V80M-40 60H40M-42 72H42',lt(o,.28),3)+P('M-13 33L0 47-12 55-21 38ZM13 33L0 47 12 55 21 38Z',lt(o,.2))+L('M0 48V80',dk(o),2),
 rolli:(o)=>P('M-13 26Q0 33 13 26L15 42Q0 50-15 42Z',lt(o,.16))+L('M-13 34Q0 41 13 34',dk(o),1.8),
 arzt:(o)=>P('M-12 34L0 70 12 34Z','#5d86ad')+P('M-14 33L0 70-10 74-25 40ZM14 33L0 70 10 74 25 40Z','#ded7d3')+L('M-13 40Q-18 62-4 66M13 40Q18 54 15 62',I,2.6)+C(15,65,4.5,'#c9474f'),
 hoodie:(o)=>P('M-22 38Q-20 24-10 28H10Q20 24 22 38 12 54 0 54-12 54-22 38Z',dk(o,.18))+P('M-12 33Q0 48 12 33L10 28H-10Z',dk(o,.45))+L('M-7 52V66M7 52V64','#f7f1e6',2.4)};
function gesicht(p,m){const k=p.k,y=k?5:1,a=k?10.5:9.5,b=p.bart||p.haar=='tuch'?dk(p.haar=='tuch'?'#4a2c26':p.s,.1):p.s,hd=dk(p.h,.3);let v='';
 const br=['hut','dutt'].includes(p.haar)?dk(p.s,.3):b;
 if(p.spross)v+=[[-15,11],[-11,13],[-13,8],[15,11],[11,13],[13,8]].map(([x,z])=>C(x,z+1,1.1,'#c9834f')).join('');
 v+=E(-a-4,y+9,4.6,3.2,mx(p.h,'#d9484f',.3))+E(a+4,y+9,4.6,3.2,mx(p.h,'#c23a48',.38));
 if(m=='froh')v+=sp(s=>L(`M${s*a-4} ${y+1}q4-5 8 0`,I,2.6));
 else if(m?.startsWith('ertappt'))v+=sp(s=>E(s*a,y,5.6,6.2,'#fffaf0')+C(s*a+2.8,y+1,2.9,I));
 else v+=sp(s=>E(s*a,y,2.9,3.6,I)+C(s*a-1,y-1.3,.95,'#fff'));
 v+=m?.startsWith('ertappt')?L(`M${-a-5} ${y-12}l8-3M${a+5} ${y-12}l-8-3`,br,2.8):sp(s=>L(`M${s*a-4.500} ${y-9}q4.500-3.500 9 0`,br,k?2.3:2.8));
 v+=L(`M-1 ${y+3}q4 4 0 6`,hd,2);
 if(p.brille)v+=sp(s=>`<circle cx="${s*a}" cy="${y}" r="8.2" fill="#fff" fill-opacity=".22" stroke="${p.brille}" stroke-width="2.6"/>`)+L(`M-1.500 ${y-1}h3`,p.brille,2.6);
 const my=y+(k?14:15);
 if(p.bart=='voll')v+=P('M-23 2C-22 10-18 12-10 11-4 7 4 7 10 11 18 12 22 10 23 2 25 24 16 42 0 42S-25 24-23 2Z',p.s)+P('M4 8.500q4 1 6 2.500 8 1 13-9 2 40-23 40 12-14 4-33.500z',dk(p.s,.13));
 if(p.bart=='schnauz')v+=P(`M0 ${my-5}C6-${0} ${0} ${0} 14 ${my-1} 12 ${my+4} 4 ${my+3} 0 ${my}-4 ${my+3}-12 ${my+4}-14 ${my-1}-8 ${my-7}-4 ${my-6} 0 ${my-5}Z`.replace('C6-0 0 0','C4 '+(my-6)+' 8 '+(my-7)),p.s);
 if(p.bart=='zwirbel')v+=L(`M0 ${my-3}q-6 5-12 1-4-3-3-7M0 ${my-3}q6 5 12 1 4-3 3-7`,p.s,3.2);
 const z=p.bart?my+(p.bart=='voll'?2:6):my;
 if(m?.startsWith('ertappt'))v+=L(`M-6 ${z}q3-3 6 0t6 0`,I,2.4)+(m=='ertappt0'?'':[[-11,-1],[-14,3],[9,2],[12,-1],[4,6],[-6,6]].map(([x,q])=>C(x,z+q,1.8,'#8c5630')).join('')+E(-10,z+4,3.4,2.6,'#f3a5b5'));
 else v+=m=='froh'?P(`M-7.500 ${z-2}h15q-1 9-7.500 9t-7.500-9z`,'#7c2f45')+P(`M-6 ${z-2}h12v2.600h-12z`,'#fff'):L(`M-6 ${z}q6 5 12 0`,p.bart=='voll'?I:mx(I,'#8c2f45',.4),2.4);
 return v}
const TIER={
 hund:m=>P('M-34 80Q-32 34 0 34T34 80Z','#c98b52')+P('M-13 80Q-14 48 0 46 14 48 13 80Z','#f6e3c6')+P('M-17 33Q0 44 17 33L18 41Q0 52-18 41Z','#c9474f')+C(0,48,4.6,'#e0b04a')+P('M-26-4C-28-34 28-34 26-4 26 20 14 34 0 34S-26 20-26-4Z','#d99f63')+P('M1-27C22-26 27-14 26-4 26 20 14 34 1 34Q8 4 1-27Z',dk('#d99f63',.13))+P('M-5-26Q0-29 5-26L7-2Q0 6-7-2Z','#f6e3c6')+sp(a=>`<g transform="scale(${a} 1)">${P('M17-23C34-30 42-8 38 12 35 24 25 22 23 10Z','#7a4a2c')}</g>`)
  +E(0,15,16,13,'#f6e3c6')+P('M-7 6Q0 2 7 6 7 13 0 14-7 13-7 6Z',I)+(m=='froh'?sp(s=>L(`M${s*12-4}-4q4-5 8 0`,I,2.6)):sp(s=>E(s*12,-4,3.300,4,I)+C(s*12-1,-5.500,1.100,'#fff')))+L('M0 14V18M0 18Q-5 24-9 19M0 18Q5 24 9 19',I,2.2)+(m=='froh'?P('M-5 21q5 4 10 0 0 11-5 11t-5-11z','#e2707f'):''),
 elster:m=>P('M-36 80Q-34 30 0 28T36 80Z','#2b2a3d')+P('M-20 80Q-20 48 0 46T20 80Z','#f7f1e6')+P('M22 44Q38 54 36 80H24Z','#3f69a8')+P('M-25-2C-25-32 25-32 25-2 25 22 14 34 0 34S-25 22-25-2Z','#2b2a3d')+P('M4-24C20-22 25-14 25-2 25 22 14 34 4 34 18 14 16-8 4-24Z','#1f1d30')+sp(s=>C(s*10,-4,6.600,'#fffaf0')+C(s*10+(m?.startsWith('ertappt')?2.500:0),-3.500,3.200,I)+C(s*10-1,-5,1.100,'#fff'))+P('M-8 5Q0 0 8 5L0 23Z','#e8a53a')+P('M0 2.500Q5 2.500 8 5L0 23Z','#c98a2f')+P('M-4-23Q-12-34-3-39 0-33 3-38 9-32 4-23Z','#3f69a8')};
let nr=0;
function kopf(id,m){const p=L_[id];if(p.tier)return TIER[p.tier](m);
 const k=p.k,w=k?26:23,t=k?-25:-27,c=k?31:33,i='h'+(++nr),
  form=`M${-w}-4C${-w} ${t-6} ${w} ${t-6} ${w}-4C${w} ${k?16:18} ${k?15:13} ${c} 0 ${c}S${-w} ${k?16:18}${-w<0?'':' '}${-w}-4Z`;
 return (HINT[p.haar]?.(p.s)||'')
 +P('M-9 20H9V40Q0 48-9 40Z',dk(p.h,.2))
 +P(`M-${k?36:43} 80C-${k?37:44} 50-${k?28:32} 41-13 34Q0 44 13 34C${k?28:32} 41 ${k?37:44} 50 ${k?36:43} 80Z`,p.o)+P(`M13 34C${k?28:32} 41 ${k?37:44} 50 ${k?36:43} 80H16Q26 56 8 38Z`,dk(p.o,.16))
 +(KLEID[p.kl]?.(p.o,p.h)||'')
 +(p.haar=='tuch'?'':sp(s=>E(s*w,3,4.600,6.500,s>0?dk(p.h,.14):p.h)))
 +`<clipPath id="${i}"><path d="${form}"/></clipPath>`+P(form,p.h)+`<path d="M2-40Q9 0 2 40H40V-40Z" fill="${dk(p.h,.14)}" clip-path="url(#${i})"/>`
 +gesicht(p,m)+(VOR[p.haar]?.(p.s)||'')+(p.kette?sp(s=>C(s*23,12,2.800,'#f7f1e6')):'')}
const box=(id,m,x='')=>`<svg viewBox="-50 -60 100 130" xmlns="http://www.w3.org/2000/svg" ${x}>${kopf(id,m)}</svg>`;
return{L:L_,kopf,box}})();
if(typeof module!='undefined')module.exports=Leute;

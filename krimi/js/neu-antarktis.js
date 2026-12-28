/* Detailreiche Bilder: Antarktis. Gleiche Kennungen und Felder wie in vorrat-antarktis.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
const Go=(d,o={})=>f(d,MS,{v:gold(),s:.5,lw:1.7,...o});
const niet=(pts,r=2,c='#d6d2df')=>pts.map(([x,y])=>kugel(x,y,r,c,{lw:1})).join('');
const stiel=(d,c,w=2.2)=>l(d,lin(c),w+2.4)+l(d,c,w);
Kr.neu({
motorschlitten(){const b='#3f7fc8';
 return fert([el(54,90,44,5)],ro('M52 87H88Q97 87 96 76',ST,4.500)+ro('M76 68L80 84',EI,4)+ro('M66 70L72 84',EI,3)
  +f(rr(4,64,58,23,11),'#3a3445',{v:lg('#6a6480','#1f1a2a',0,1),s:.8,i:l([...Array(12)].map((_,i)=>`M${6+i*5} 84v4M${6+i*5} 63v3`).join(''),'#8a849c',2.200,.8)})+f(rr(10,69,46,13,6.500),'#1f1a2a',{s:.3,lw:1.300})+[17,33,49].map(x=>kugel(x,75.500,5,ST)).join('')
  +f('M4 52Q4 42 14 42 34 40 44 44L54 60V66H8Q4 60 4 52Z','#7a4a36',{s:.9,i:p('M4 54q26-6 50 0v14H4z','#2a1220',.4)})+f('M3 47Q6 38 18 39 34 37 42 42L44 48Q38 53 33 49 28 54 23 50 17 54 13 50 6 53 3 47Z','#f3e8d8',{s:.6,lw:1.800})
  +f('M58 34L69 6Q77 5 79 13L84 38Z','#cdeaf2',{v:lg('#f3fdff','#7fb6cc',.6,1),s:.6})+l('M66 30l6-16','#ffffff',2.600,.85)
  +f('M44 66L54 36Q60 30 70 32 90 38 96 58 97 71 86 73H50Q44 73 44 66Z',b,{s:1.200,v:rg([[0,'#b5dcf7'],[.4,b],[1,'#1c3f78']],.35,.15,.95),i:p('M44 64Q66 52 98 62V76H40Z','#f3f7fb',.9)+l('M44 64Q66 52 98 62','#d2484a',2.600)})+l('M58 42l10 2M57 46.500l10 2',lin(b),1.800,.8)
  +kugel(87,50,6.500,'#ffe48a',{v:rg([[0,'#ffffff'],[.55,'#ffe98a'],[1,'#d99a3a']],.4,.35,.8)})+l(el(87,50,6.500),ST,1.600)+ro('M60 38L47 25',EI,4)+ro('M50 29L42 22','#c4473f',4.500)
  +p('M82 86q4-4 8 0 5-3 8 2l1 4H80z','#f7fbff')+p('M2 90q4-5 9-1 5-3 8 3H1z','#f7fbff'))},
gasflaschen(){const t='#3aa6a0',o='#f28a3c';
 const flasche=(x,y,w,c,q)=>{const m=x+w/2,d=`M${x} 86V${y+16}Q${x} ${y} ${m} ${y}T${x+w} ${y+16}V86Q${x+w} 90 ${x+w-4} 90H${x+4}Q${x} 90 ${x} 86Z`;
  return f(rr(m-6,y-10,12,13,3),EI,{s:.4,lw:1.6,v:metall(['#4a4560','#a9a3c4','#5f5978','#2a2438'])})+f(rr(m+4,y-6,9,6,2),'#b9c5d6',{s:.2,lw:1.4,v:metall()})
  +f(el(m,y-12,11,4.500),MS,{v:gold(),s:.4,lw:1.6})+p(el(m,y-12,5.500,1.600),'#8a5a1a')+kugel(m,y-12,2,MS,{lw:.9})
  +f(d,c,{s:1.3,v:lg(hell(c,.35),dkl(c,.3),1,0),i:p(`M${x} ${q}h${w}v8H${x}z`,'#fff6dc')+l(`M${x} ${y+17}q${w/2} 6 ${w} 0`,dkl(c,.45),1.800,.8)+l(`M${x+6} ${y+22}V82`,hell(c,.65),3.600,.7)})};
 return fert([el(52,91,45,6)],
  flasche(17,18,31,t,38)+flasche(55,30,30,o,48)
  // Manometer
  +ro('M38 8q14-2 16 6','#8d9ab0',2.600)+f(el(58,18,10,10),'#b9c5d6',{s:.5,v:metall()})+p(el(58,18,7.200),'#fff8ea')+l('M53.500 19a4.500 4.500 0 0 1 9 0','#5a5570',1.200)+l('M58 19l4-4.500','#e0574f',1.800)+p(el(58,19,1.400),'#2a1a22')
  // Haltekette und Sockel
  +[0,1,2,3,4,5,6,7].map(i=>{const x=14+i*10.4,y=68+3*Math.sin(i/7*Math.PI);return l(el(x,y,i%2?6.500:6,i%2?1.500:3),'#3d3850',4.200)+l(el(x,y,i%2?6.500:6,i%2?1.500:3),'#c3cdde',1.900)}).join('')
  +f(rr(9,83,84,9,3),'#77728c',{s:.6,v:lg('#bdb8d0','#5a5570',0,1),i:l('M12 92l6-9M24 92l6-9M36 92l6-9M48 92l6-9M60 92l6-9M72 92l6-9M84 92l6-9','#f2c14e',3.500)})
  // vergessener Fäustling
  +`<g transform="rotate(12 86 72)">${f('M80 66H92Q95 76 92 82Q88 87 82 84Q80 83 81 78Q75 78 76 73Q78 70 81 73Z','#d9484a',{s:.5,lw:1.7,i:l('M79 80h15','#fdf0cf',2.200)})}${f(rr(80,61,12,7,2.500),'#fdf0cf',{s:.2,lw:1.4,i:l('M83 61v7M86 61v7M89 61v7','#c9b28a',1)})}</g>`)},
startballon(){const h='#f7f1e6';
 const huelle='M50-8C76-8 90 9 89 29C88 45 70 57 55 62H45C30 57 12 45 11 29C10 9 24-8 50-8Z';
 return fert([el(52,91,28,5)],
  f(huelle,h,{s:1.6,v:rg([[0,'#ffffff'],[.55,h],[.82,'#d9d2e4'],[1,'#a99fc4']],.34,.28,.8),i:l('M50-8Q22 12 45 62M50-8Q78 12 55 62M50-8V62','#b9aecb',1.400,.7)+l('M20 24q4-18 22-24','#ffffff',6,.95)+p(el(21,34,2.500,4),'#ffffff')+p('M89 29C88 45 70 57 55 62Q80 40 78 8Q89 16 89 29Z','#7a6a9a',.18)})
  // Flicken
  +`<g transform="rotate(16 68 31)">${f(rr(60,24,17,15,4),'#8fc8e4',{s:.35,lw:1.5})}${l('M58 28h4M58 35h4M75 28h4M75 35h4M65 22v4M72 22v4M65 37v4M72 37v4','#5a5570',1.200)}</g>`
  +f('M43 61H57L54 66L59 72H41L46 66Z','#e0574f',{s:.4,lw:1.6})+l('M45 66h10',lin('#e0574f'),2)
  +stiel('M46 71L37 79M54 71L63 79M50 72V78','#cfc4b2',1.600)
  // Messkasten
  +stiel('M66 80V67','#8d9ab0',2)+kugel(66,65,3.200,'#e0574f',{lw:1.2})
  +f(rr(31,77,38,16,4),'#f28a3c',{s:.8,i:p('M31 77h38v4H31z','#ffc79a',.8)})+f(el(41,86,5,5),'#8d9ab0',{s:.3,lw:1.4,v:metall()})+p(el(41,86,2.800),'#2a3a5a')+p(el(40,85,1),'#ffffff')+f(rr(50,83,14,7,2),'#fff6dc',{s:.2,lw:1.3})+l('M53 86.500h8','#3aa6a0',2.400)
  // Sandsack
  +stiel('M32 84Q20 80 17 80','#cfc4b2',1.600)+f('M11 82Q17 78 23 82L27 91Q27 94 22 94H11Q6 94 7 90Z','#d9b577',{s:.5,lw:1.700,i:l('M11 87h13',dkl('#d9b577',.45),1.300).replace('fill="none"','fill="none" stroke-dasharray="2.500 2"')})+l('M13 82q4 3 8 0',lin('#d9b577'),2.600))},
funkpult(){const b='#6a94d6';
 const schrank=x=>f(rr(x,57,58,34,4),b,{s:1,i:l(`M${x+3} 74h52`,lin(b),2)+l(`M${x+3} 76h52`,hell(b,.6),1.200,.7)})+[65,83].map(y=>f(rr(x+19,y-3,20,6,3),'#fff6dc',{s:.3,lw:1.4})).join('');
 return fert([el(101,92,96,6)],
  schrank(14)+schrank(128)+f(rr(72,57,56,6,1),'#4a4568',{s:.3})
  // Tischplatte mit Deckfläche
  +f('M14 38H186L196 51H4Z','#eef3f7',{s:.8,v:lg('#c9d4e0','#f7fbff',0,1)})+f(rr(3,50,194,9,3.500),'#b9c8d8',{s:.5})
  // Bildschirm
  +f(rr(38,37,18,7,2),EI,{s:.3,lw:1.5})+f(rr(17,-4,60,42,6),'#3f3552',{s:1})+f(rr(22,1,50,32,3),'#5cc4ea',{s:.5,lw:1.5,v:lg('#a8ecff','#3f9fd0',.3,1),i:l('M22 9h50M22 17h50M22 25h50M34 1v32M47 1v32M60 1v32','#e6fbff',.8,.45)+l('M24 22l8-10 7 9 7-13 8 15 7-7 9 4','#ffffff',2.800)+p(el(66,7,3),'#ffe36a')})+p(el(47,35.500,1.600),'#7ee07a')
  // Funkgerät
  +f(rr(83,6,66,36,5),'#7b8296',{s:1,v:lg('#a3aabe','#5f667c',.3,1),i:l('M87 37h58',hell(ST,.4),1.200,.6)})+f(el(100,23,11.500),'#fff6dc',{s:.4})+l('M91.500 25a9 9 0 0 1 17-1M93 18l2 2M100 15v3M107 18l-2 2','#5a5570',1.300)+l('M100 24l6-6','#e0574f',2.400)+kugel(100,24,2.200,EI,{lw:.8})
  +[[120,16,'#f2c14e'],[136,16,'#e0574f'],[120,30,'#3aa6a0'],[136,30,'#f2c14e']].map(([x,y,c])=>kugel(x,y,5,c,{lw:1.5})+l(`M${x} ${y-4}v3.500`,'#fff6dc',1.300)).join('')
  +ro('M142 6L152-9',ST,2.600)+kugel(153,-9,3,'#e0574f',{lw:1.1})
  // Mikrofon
  +f(el(170,45,14,4.500),EI,{s:.4})+ro('M170 43V34Q170 28 165 24',ST,3.600)+`<g transform="rotate(-35 162 18)">${f(rr(154,7,16,23,8),'#5c5470',{s:.6,i:l('M154 14h16M154 19h16M154 24h16M160 7v23','#a9a3c4',1.200,.8)})}${Go(rr(154,26,16,4,2),{s:.2,lw:1.2})}</g>`
  // Kopfhörer, Kabel, Knopf, Tasse
  +stiel('M100 42q-2 8 8 8t10-6','#3a3450',2)
  +l('M82 47Q82 31 96 31T110 47',lin(EI),7)+l('M82 47Q82 31 96 31T110 47','#8b84a8',3.800)+[82,110].map(x=>f(el(x,47,7,6),'#e0574f',{s:.4,lw:1.6})+p(el(x,47,3,2.600),'#8f2a35')).join('')
  +f(el(130,47,9,3.800),'#e0574f',{s:.4,lw:1.6})+p(el(128,46,3.500,1.300),'#ffb0a0')
  +l('M38 40q7 0 6 4t-6 3',lin('#f2c14e'),5)+l('M38 40q7 0 6 4t-6 3','#f2c14e',2.400)+f('M22 37h17l-2 12q-6 3-13 0z','#f2c14e',{s:.5,lw:1.7,i:l('M23 42h16','#fff6dc',2.400)})+f(el(30.500,37,8.500,2.800),'#7a4427',{s:.2,lw:1.4})+dampf(['M27 32q-3-4 0-7t0-7','M34 32q-3-4 0-7'],.7))},
pistenraupe(){const r='#e0574f',k='#4a4358';
 let stolle='';for(let i=0;i<13;i++)stolle+=`M${22+i*11} 59v5M${22+i*11} 87v5`;
 return fert([el(98,91,96,6)],
  // Heckaufbau und Auspuff
  ro('M46 44V16',EI,7)+f(rr(41,8,11,9,3),EI,{s:.3,lw:1.5,v:metall(['#4a4560','#a9a3c4','#5f5978','#2a2438'])})+dampf(['M45 4q-6-4-1-9'],.8)
  +f(rr(14,38,46,26,5),'#aeb9c9',{s:.9,v:lg('#d9e2ee','#8490a8',.2,1),i:l('M21 45v13M29 45v13M37 45v13M45 45v13',EI,3.400)})
  // Fahrerhaus
  +f('M52 66V16Q52 6 63 6H112Q122 6 126 14L140 40H158Q169 40 169 52V66Z',r,{s:1.6,v:lg(hell(r,.22),dkl(r,.22),.35,1),i:l('M54 48H100V62',dkl(r,.45),1.800,.8)+l('M56 10H108',hell(r,.7),2.600,.6)+l('M144 46v12M150 46v12M156 46v12',dkl(r,.5),2.600)})
  +glas('M60 14H86V38H60Z')+glas('M92 14H111Q116 14 118 18L129 38H92Z')
  +clip('M60 14H86V38H60Z',f(rr(64,22,13,20,5),'#5c5470',{s:.4,lw:1.5})+l('M80 40l6-14',lin(EI),3)+f(el(86,25,4,3),'#3a3450',{s:.2,lw:1.2}))
  +l('M63 24l9-7M95 30l13-13M101 34l8-8','#ffffff',2.600,.9)+f(rr(73,44,13,4,2),'#f2c14e',{s:.2,lw:1.2})
  // Schnee auf dem Dach, Warnlicht, Wimpel
  +f('M57 8Q60 2 68 4Q74-1 82 3Q90 0 96 4Q108 2 114 8Q108 11 100 9Q90 13 82 9Q70 12 57 8Z','#f7fbff',{s:.4,lw:1.6})
  +f(rr(78,-5,18,9,4.500),'#f2a63a',{s:.4,lw:1.6,v:rg([[0,'#fff0a0'],[1,'#e8862a']],.4,.3,.8)})+f(rr(75,2,24,4,2),EI,{s:.2,lw:1.3})+l('M72-3l-5-3M101-3l5-3',MS,2.400)
  +stiel('M122 14V-8','#c9c5da',1.800)+f('M123-9L139-5 123 0Z','#f2c14e',{s:.3,lw:1.4})
  // Kette
  +f(rr(9,60,155,31,15.500),k,{s:1,v:lg('#6a6480','#2a2438',0,1),i:l(stolle,'#8a849c',3.200,.9)})+f(rr(16,66,141,20,10),'#2a2438',{s:.4,lw:1.400})
  +[[28,9.500],[55,9],[84,9],[113,9],[144,10]].map(([x,q])=>f(el(x,76,q),ST,{v:metall(),s:.5,lw:1.6})+p(el(x,76,q*.55),'#4a4358')+kugel(x,76,q*.28,ST,{lw:.9})).join('')
  // Schiebeschild
  +ro('M160 68H178M156 52L178 62',EI,5.500)
  +f('M174 34Q196 42 197 91H183Q182 60 170 40Q170 34 174 34Z','#f2c14e',{s:1,i:l('M178 50l14-6M182 70l14-6M184 88l14-6',k,4.500)})+l('M183 90h13',ST,3)
  +f(el(161,51,4.500),'#fff0a8',{v:rg([[0,'#ffffff'],[1,'#f2c14e']]),s:.3,lw:1.5})
  +p('M186 92q4-8 9-3 5 1 3 5h-13z','#f7fbff')+p('M3 92q6-7 11-2 6-2 8 4H4z','#f7fbff'))},
werkzeugwand(){const br='#e6c88f',b='#5b8def';
 let loch='';for(let y=9;y<66;y+=9)for(let x=14;x<90;x+=9)loch+=el(x,y,1.500);
 const griff=(x,y,h,c)=>f(rr(x-4,y,8,h,3.500),c,{s:.4,lw:1.6,i:l(`M${x-1.500} ${y+4}v${h-9}`,hell(c,.6),1.600,.8)});
 return fert([el(52,91,45,5)],
  holz(rr(5,-4,90,74,6),br,5,-4,90,74,{s:1,i:p(loch,dkl(br,.55),.75)})+niet([[10,1],[90,1],[10,65],[90,65]],2,'#a9a4bc')
  // Hammer
  +holz(rr(19,14,8,28,3.500),HO,19,14,8,28,{quer:1,s:.5,lw:1.7})+f('M10 8Q10 4 14 5H32Q38 5 38 11V17Q38 21 32 20H16L8 18Q12 14 10 8Z','#aeb9c9',{s:.6,v:metall()})
  // Schraubenschlüssel
  +f('M46 4Q37 7 37 16Q38 24 46 26V52Q43 55 43 59Q45 66 52 66T61 59Q61 55 58 52V26Q66 24 67 16Q67 7 58 4V13Q58 18 52 18T46 13Z','#aeb9c9',{s:.8,v:metall(),i:p(el(52,59,3.400),'#4a4358')+l('M52 29v20','#66738c',2.200)})
  // Schraubendreher
  +ro('M78 30V9','#aeb9c9',3.600)+f('M75 3h6l-1 6h-4z','#8d9ab0',{s:.2,lw:1.4,v:metall()})+Go(rr(73,27,10,5,2),{s:.2,lw:1.3})+griff(78,31,24,'#e0574f')
  // Säge
  +`<g transform="rotate(9 90 40)">${f('M86 30h7l1 30-3-2 0 4-3-3-2 3z','#c3cdde',{s:.3,lw:1.4,v:metall()})}${f(rr(83,19,13,14,5),HD,{s:.4,lw:1.6})}${p(el(89.500,26,2.600,3.600),'#3a2028')}</g>`
  // Schubladen
  +f(rr(8,68,84,23,4),b,{s:1,i:l('M50 71v18',lin(b),2.200)})+[29,71].map(x=>f(rr(x-10,76,20,7,3),'#fff6dc',{s:.3,lw:1.4})).join('')+holz(rr(5,66,90,7,3),HD,5,66,90,7,{s:.4,lw:1.7})
  // Mütze am Haken
  +`<g transform="translate(-4 9) rotate(-12 28 49)">${f('M19 54Q18 40 28 40T37 54Z','#d9484a',{s:.6,lw:1.7,i:l('M20 49l4-3 4 3 4-3 4 3','#fdf0cf',1.800)})}${f(rr(17,52,22,7,3),'#fdf0cf',{s:.3,lw:1.5,i:l('M22 52v7M27 52v7M32 52v7','#c9b28a',1.100)})}${kugel(28,39,4.500,'#fdf0cf',{lw:1.3})}</g>`)},
eiskernregal(){const m='#6d8fb0',eis='#d9f0fa';
 // liegende Eisstange mit Schichten, rechts die Schnittfläche
 const kern=(x,y,w,extra='')=>f(`M${x+5} ${y}H${x+w}V${y+15}H${x+5}Q${x} ${y+15} ${x} ${y+7.500}T${x+5} ${y}Z`,eis,{s:.6,lw:1.7,v:lg('#ffffff','#8fc4e0',0,1),i:l([.22,.38,.67,.8].map((q,i)=>`M${n(x+w*q)} ${y}q${i%2?3:-3} 7.500 0 15`).join(''),'#7fb0d0',1.500,.85)+l(`M${x+6} ${y+3.500}H${x+w-8}`,'#ffffff',2.400,.95)+extra})+f(el(x+w,y+7.500,5,7.500),'#eafaff',{s:.3,lw:1.6})+l(el(x+w,y+7.500,2.300,3.600),'#7fb8d8',1.200);
 return fert([el(52,91,46,5)],
  f(rr(6,-3,88,94,7),m,{s:1.4,v:lg(hell(m,.3),dkl(m,.2),.6,1)})
  +[0,1,2].map(j=>{const y=4+j*28;return f(rr(12,y,76,25,3),'#33506e',{s:.5,lw:1.7,v:lg('#1f334c','#4a7090',0,1)})
   +(j==0?kern(16,y+6,62):j==1?kern(20,y+6,60,p(el(46,y+13.500,9,7),'#ffe9a0',.85))+f(stern(46,y+13.500,6.500),MS,{v:gold(),s:.3,lw:1.300}):kern(15,y+6,27)+kern(52,y+6,27))
   +f(rr(9,y+22,82,5,2),'#c3cdde',{s:.3,lw:1.5,v:metall()})+[27,50,73].map(x=>p(rr(x-5,y+23,10,3.200,1),x==50&&j==1?'#f2c14e':'#fff6dc')).join('')}).join('')
  // Reif und Eiszapfen
  +f('M5 0Q8-9 18-6Q28-11 40-6Q50-10 62-6Q76-11 86-6Q95-7 95 1Q92 5 88 1L85 11 81 2Q70 5 62 1L59 7 55 2Q42 5 30 1L27 13 22 2Q14 5 11 2L9 7Z','#f4fbff',{s:.5,lw:1.6,v:lg('#ffffff','#b9e0f2',0,1)})
  // Thermometer
  +f(rr(87,32,10,36,5),'#fff6dc',{s:.3,lw:1.5})+l('M92 37v24','#5b8def',2.800)+kugel(92,61,3.600,'#5b8def',{lw:1})+l('M89 40h2M89 46h2M89 52h2','#5a5570',1))},
salatregal(){const g='#6cc24a',gr='#dfe8ee';
 // Salatkopf: außen dunkle, innen helle gekräuselte Blätter
 const kraus=(x,y,a,b,k)=>{let d=`M${x+a} ${y}`;for(let i=1;i<=k;i++){const w=i/k*6.283,m=(i-.5)/k*6.283;d+=`Q${n(x+Math.cos(m)*a*1.3)} ${n(y+Math.sin(m)*b*1.3)} ${n(x+Math.cos(w)*a)} ${n(y+Math.sin(w)*b)}`}return d+'z'};
 const salat=(x,y,c)=>f(kraus(x,y-10,10,10.500,9),hell(c,.08),{s:.5,lw:1.7,v:rg([[0,hell(c,.3)],[1,dkl(c,.3)]],.4,.3,.8),i:l(`M${x} ${y}L${x-7} ${y-14}M${x} ${y}L${x+7} ${y-14}M${x} ${y}V${y-19}`,hell(c,.65),1.200,.8)})+f(kraus(x,y-11,5.500,6,7),hell(c,.45),{s:.3,lw:1.3,sa:.2})+l(`M${x-2} ${y-9}q-1-5 3-5t2 5`,dkl(c,.3),1.200);
 const fach=(y,j)=>f(rr(13,y,74,37,3),'#7a5b9c',{s:.7,lw:1.7,v:lg('#e8a0e0','#4f3a72',0,1),i:p(`M26 ${y+6}L14 ${y+37}H86L74 ${y+6}Z`,'#ffd0f4',.25)})
  +f(rr(20,y+2,60,6,3),'#f7b8e8',{s:.3,lw:1.5,v:lg('#ffffff','#f08ad8',0,1)})
  +[26,50,74].map((x,i)=>salat(x,y+30,j&&i==1?'#8fca48':i==1?'#86cc50':g)+(j&&i==1?[[45,y+23],[56,y+26],[52,y+15]].map(([a,b])=>kugel(a,b,4,'#e0574f',{lw:1.3})+p(`M${a-2.500} ${b-3.500}l2.500 1.500 2.500-1.500-1 3h-3z`,'#3f7a3b')).join(''):'')).join('')
  +f(rr(14,y+29,72,10,3),'#ffffff',{s:.5,lw:1.7,v:lg('#ffffff','#bccada',0,1),i:l(`M20 ${y+35.500}h60`,'#8fa2bc',1.300,.7)});
 return fert([el(52,91,44,5)],
  [13,78].map(x=>f(rr(x,83,9,9,2),EI,{s:.4,lw:1.6})).join('')
  +f(rr(7,-5,86,91,6),gr,{s:1.2,v:lg('#f7fbff','#aab8cc',.6,1)})
  +fach(1,0)+fach(44,1)
  +niet([[10,-1],[90,-1],[10,82],[90,82]],1.800,'#a9b6c8')
  // Marienkäfer und Schildchen
  +kugel(24,17,3.600,'#d9483a',{lw:1.2})+l('M24 14v7','#2a1a22',.9)+p(el(22.500,17,.8)+el(25.800,18,.8),'#2a1a22')
  +stiel('M79 75V62','#c98545',2)+f(rr(72,54,14,10,2.500),'#f2c14e',{s:.3,lw:1.4})+p('M79 56q4 3 0 6-4-3 0-6z','#3f7a3b'))},
messmast(){const r='#e0574f';
 const napf=(x,y,m)=>f(`M${x-7} ${y}q0-8 7-8t7 8q-7 3-14 0z`,'#f2c14e',{s:.4,lw:1.6})+p(el(x+(m?1:-1),y,5,1.800),'#8a5a1a');
 return fert([el(52,90,34,5)],
  stiel('M50 34L15 86M50 34L85 86','#8d9ab0',1.800)+[15,85].map(x=>f(`M${x-5} 89l2-7h6l2 7z`,EI,{s:.3,lw:1.4})).join('')
  +ro('M50 66L33 88M50 66L67 88',ST,4)
  +f(rr(45,8,10,80,4),'#f7f1e6',{s:.8,v:lg('#ffffff','#b9b0c4',1,0),i:[18,38,58,78].map(y=>p(`M44 ${y}h12v10H44z`,r)).join('')+p('M51 8h5v80h-5z','#3a1440',.18)})
  // Ausleger mit Windrad und Windfahne
  +ro('M22 14H76',ST,4.500)+ro('M22 14V3',ST,3.200)+ro('M12 1H32M22 1V-5',ST,2.200)+napf(11,3)+napf(33,3,1)+napf(22,-3)+kugel(22,2,3.500,EI,{lw:1.3})
  +ro('M50 9V-4',ST,3)+f('M36-5L46-9V-1Z','#f2c14e',{s:.3,lw:1.4})+ro('M44-5H68',ST,2.600)+f('M62-5L72-11.500H84L78-4 84 4H72Z','#5b8def',{s:.6,i:l('M70-9h9M70-1h9','#c9dcff',1.400)})+kugel(50,-5,3,r,{lw:1})
  // Eiszapfen
  +[[31,8],[38,12],[63,10],[70,7]].map(([x,h])=>f(`M${x-2.800} 16h5.600L${x} ${16+h}Z`,'#e6f8ff',{s:.2,lw:1.200})).join('')
  // Messkasten und Solarplatte
  +f('M55 37L80 29 86 46 61 54Z','#3a5a9a',{s:.6,v:lg('#7fa8e8','#2a3f70',.6,1),i:l('M63 34.500l6 17M72 32l6 17M58 45.500l25-8','#c9dcff',1.100,.8)})
  +f(rr(32,53,36,24,4),'#f7f1e6',{s:.9,i:p('M32 53h36v6H32z','#c9bfd0',.7)+l('M55 64h9M55 68h9M55 72h9','#8a84a0',1.800)})+f(el(43,67,6.500),'#d9f3fa',{s:.2,lw:1.500})+l('M43 67l3.500-3.500',r,1.800)+kugel(43,67,1.300,EI,{lw:.6})+kugel(38,56.500,1.600,'#3aa6a0',{lw:.8})+kugel(45,56.500,1.600,'#f2c14e',{lw:.8})
  +f('M30 90Q34 80 43 83Q50 77 58 83Q68 80 71 90Q62 93 50 92T30 90Z','#f4fbff',{s:.6,lw:1.700,v:lg('#ffffff','#bcd8ee',0,1)}))},
eisberg(){const e='#e4f4fb';
 const berg='M7 76L13 50Q14 43 20 43L33 49 44 8Q47 3 52 7L67 27Q70 31 74 27L79 23Q83 22 84 28L95 76Q70 82 50 80T7 76Z';
 return `<g>`+verlauf(`<ellipse cx="50" cy="80" rx="54" ry="18" fill="${rg([[0,'#2f7fae'],[.7,'#4d9fc8',.92],[1,'#a5dcec',0]],.5,.5,.5)}"/>`)+fert([el(52,84,44,6)],
  f(berg,e,{s:1.5,v:lg('#ffffff','#a9d3e8',.45,1),i:p('M48 3L67 27 60 46 66 62 58 84H96L84 24 74 28 68 28Z','#7fb8d8',.55)+p('M84 24L86 52 96 80 98 20Z','#5a9ac4',.45)+p('M33 49L40 62 32 84H4L14 42 20 43Z','#b5dcee',.75)+p('M44 8L40 40 48 52 46 84H34L40 60 33 49Z','#ffffff',.6)
   +l('M33 49l7 13-5 13M67 27l-7 19 6 16-3 12M84 28l-4 17','#5f9fc4',1.800,.8)+l('M45 13l-7 26M17 48l-4 16','#ffffff',3.600,.95)+l('M50 28l5 8M22 62l8 6M74 58l7-3','#8fc4e0',1.500,.9)})
  // Schneehauben
  +f('M38 29L44 8Q47 3 52 7L66 26Q60 30 57 25Q53 33 49 26Q44 31 38 29Z','#ffffff',{s:.5,lw:1.6,v:lg('#ffffff','#d9eefa',0,1)})
  +f('M12 51Q14 42 21 43L33 49Q28 54 25 50Q21 56 17 51Z','#ffffff',{s:.3,lw:1.5})
  // Eiszapfen und Uferwellen
  +f('M2 80Q12 72 22 77T44 77T68 77T90 76T98 80Q92 90 50 91T2 80Z','#4d93b8',{s:.6,lw:1.700,v:lg('#8fd0e8','#2f6f96',0,1),i:l('M9 81q7-4 14 0M35 84q8-4 16 0M62 82q7-4 14 0','#ffffff',2.400,.95)+l('M48 89q7-3 13 0M20 87q4-2 8 0','#d9f4ff',1.600,.8)})
  // Fisch, der neugierig herausschaut
  +`<g transform="rotate(-24 82 80)">${f('M73 82Q72 68 82 68Q92 68 91 82Q82 86 73 82Z','#f28a3c',{s:.5,lw:1.700,i:l('M75 79q7 3 14 0','#ffc79a',2)})}${f('M74 74L68 69 70 79Z','#f28a3c',{s:.2,lw:1.300})}${auge(79,74,2.200)}${auge(86,74,2.200)}${l('M80 79q2.500 2 5 0',lin('#f28a3c'),1.200)}</g>`+l('M70 85q12 6 26-1','#e6fbff',2.400))+'</g>'},
polarzelt(){const c='#f28a3c';
 const form='M5 83Q7 36 30 18Q50 5 70 18Q93 36 95 83Q50 92 5 83Z';
 const tor='M27 85Q28 36 50 34Q72 36 73 85Q50 89 27 85Z';
 return fert([el(52,89,48,7)],
  stiel('M17 42L3 86M83 42L97 86','#e8c98a',1.600)+[3,97].map(x=>f(`M${x-2.500} 82h5l-1 9h-3z`,HD,{s:.2,lw:1.3})).join('')
  +f(form,c,{s:1.6,v:lg(hell(c,.3),dkl(c,.28),.7,1),i:l('M50 10Q20 30 17 86M50 10Q80 30 83 86',dkl(c,.45),3,.75)+l('M48 12Q18 32 14 82M52 12Q82 32 86 82',hell(c,.55),1.400,.7)+p('M50 10Q80 30 83 90L100 90 92 30Z','#3a1440',.16)+l('M22 30Q32 19 43 15','#ffe0b8',3.600,.8)})
  +f(tor,'#5c3347',{s:.9,v:rg([[0,'#ffcf7a'],[.45,'#a8605a'],[1,'#3f2038']],.45,.55,.65),i:f('M33 87Q33 66 50 66T67 87Z','#5b8def',{s:.6,lw:1.700,i:l('M36 74q14 6 28 0M34 81q16 6 32 0',dkl('#5b8def',.4),1.600)})+f(el(50,68,9,5),'#fff6dc',{s:.4,lw:1.400})})
  // zurückgeschlagene Eingangsklappe
  +f('M50 34Q30 36 27 85Q34 84 36 80Q34 58 50 34Z','#ffb070',{s:.7,lw:1.800,i:l('M45 42Q33 58 33 76',dkl(c,.3),1.500,.8)})
  +l(tor.replace('Q50 89 27 85Z',''),lin(c),5)+l(tor.replace('Q50 89 27 85Z',''),'#fff0cf',2.400)+kugel(33,62,2.800,MS,{lw:1.1})
  // Fähnchen
  +stiel('M50 12V-7','#c9c5da',2.200)+f('M51-9Q60-11 66-7T77-6L66-1Q58 2 51 0Z','#ffd23f',{s:.4,lw:1.500})+kugel(50,-8,2.600,MS,{lw:1})
  // Laterne
  +l('M75 70q6-10 12 0',lin(EI),4)+l('M75 70q6-10 12 0','#c9c5da',1.800)+f(rr(73,70,16,4,2),EI,{s:.2,lw:1.4})+f(rr(75,73,12,13,3),'#ffe9a0',{s:.3,lw:1.6,v:rg([[0,'#ffffff'],[.6,'#ffe07a'],[1,'#f2a63a']],.5,.5,.6)})+l('M81 74v11',lin(MS),1.200)+f(rr(72,85,18,5,2),EI,{s:.2,lw:1.4})
  +f('M2 90Q3 80 12 83Q18 78 24 85Q28 88 27 91Q14 94 2 90Z','#f4fbff',{s:.5,lw:1.600,v:lg('#ffffff','#bcd8ee',0,1)})+p('M90 91q2-6 7-3 3 2 1 4z','#f4fbff'))},
});
}

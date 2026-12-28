/* Detailreiche Bilder: Paris. Gleiche Kennungen und Felder wie in vorrat-paris.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
kuchentheke(){const c='#7f97c9';
 const hoern=(x,y,s,k='#e8a94e')=>`<g transform="translate(${x} ${y}) scale(${s})">${f('M-18 6Q-20-6-7-8 0-13 7-8 20-6 18 6 14 11 9 3 0 0-9 3-14 11-18 6Z',k,{s:.9,lw:3,i:l('M-8-7l3 11M0-11v12M8-7l-3 11',dkl(k,.4),2.200,.8)+l('M-13-4q5-4 9-4','#ffe7a8',2.400)})}</g>`;
 const macaron=(x,y,k)=>f(rr(x-8,y+2,16,5.500,2.700),k,{s:.3,lw:1.200})+p(el(x,y+2,7,1.300),'#fdf6e2')+f(rr(x-8,y-4,16,5.500,2.700),k,{s:.3,lw:1.200});
 const tart=x=>f(`M${x-11} 39H${x+11}L${x+8} 46H${x-8}Z`,'#e0a04e',{s:.4,lw:1.400,i:l(`M${x-6} 39v7M${x} 39v7M${x+6} 39v7`,'#a8662c',1.200,.6)})+p(el(x,39,10,3),'#fbe29a')+kugel(x-4,36,3.800,'#d9404a',{lw:1.100})+kugel(x+4,36,3.800,'#d9404a',{lw:1.100})+kugel(x,33,3.600,'#d9404a',{lw:1.100});
 let fl='';for(let x=20;x<186;x+=12)fl+=`M${x} 58v32`;
 return fert([el(104,91,96,6)],
  f(rr(20,86,160,7,2),'#4a4464',{s:.4})
  // Glasvitrine
  +f('M13 50V24Q13 6 33 6H167Q187 6 187 24V50Z','#dff1f3',{v:lg('#eef9fa','#b9d9e0',.3,1),s:.6,i:p('M13 30h174v3.500H13z','#8fb4c0')})
  +hoern(36,23,.95)+hoern(68,24,.85,'#d8904a')+macaron(98,21,'#f4a0bc')+macaron(117,21,'#a9d488')+macaron(136,21,'#9a6238')
  // Torte
  +'<g transform="translate(0 4)">'+f('M150 24V14Q150 10 164 10T178 14V24Q164 30 150 24Z','#fdf0e0',{s:.5,lw:1.500,i:p('M150 18q4 5 7 0t7 2 7-1 7-1V10H150z','#f4a0bc')})+kugel(164,9.500,3.800,'#d9404a',{lw:1.100})+l('M164 6q1-3 4-3','#3f7a3b',1.600)+'</g>'
  +hoern(34,44,.85,'#d8904a')+hoern(66,43,.95)+tart(101)+tart(131)
  +f('M148 47q-2-11 7-10 3-7 10-4 8-2 9 6 8 2 4 8z','#e0a04e',{s:.6,lw:1.500,i:l('M155 39l3 6M165 36l1 8M173 40l-3 6','#a8662c',1.600)})
  +l('M24 40L48 11M33 45L49 26','#ffffff',3.200,.6)+l('M13 50V24Q13 6 33 6H167Q187 6 187 24V50',ST,3)
  // Unterbau
  +f(rr(14,54,172,34,4),c,{s:1.200,i:l(fl,dkl(c,.3),1.200,.4)})
  +[46,100,154].map(x=>f(rr(x-22,63,44,21,4),hell(c,.28),{s:.6,lw:1.600})+l(`M${x-11} 73.500q11 9 22 0`,'#c98d2e',1.500)+f(stern(x,71,4),'#f2c14e',{s:.1,lw:.9})).join('')
  +f(rr(5,48,190,11,4),'#f4eee4',{v:lg('#ffffff','#d3cac4',.1,1),s:.7,i:l('M30 51q10 6 24 1M110 55q14-6 26-1','#b9aeb4',1,.7)})
  // Tischglocke
  +f(rr(167,47,20,4,2),HD,{s:.2,lw:1.400})+f('M169 47q0-11 8-11t8 11z','#e2ae48',{v:gold(),s:.5,lw:1.600})+kugel(177,35,2.600,MS,{lw:1}))},
metrositz(){const c='#3e8e88',h='#5fb3a9',niet=(x,y)=>kugel(x,y,2.600,ST,{lw:1});
 return fert([el(52,91,42,5)],
  f(rr(11,83,78,9,3.500),EI,{s:.6,i:[20,50,80].map(x=>p(el(x,87.500,2),'#2a2236')).join('')})
  +ro('M24 85V60M76 85V60',ST,6)+ro('M24 80L50 66 76 80',ST,4,0)
  +f(rr(14,-2,72,58,12),ST,{v:metall(),s:.8})+f(rr(19,3,62,48,9),c,{s:1.200,i:p('M19 3h62v10H19z',hell(c,.5),.3)})
  +[25,42,59].map((x,i)=>f(rr(x,11,16,34,8),h,{s:.8,lw:1.500,i:l(`M${x+8} 17v22`,dkl(h,.25),1.300,.7)})).join('')
  +niet(23,7)+niet(77,7)
  // Sitz zum Klappen
  +f(rr(7,50,8,18,3),ST,{v:metall(),s:.3,lw:1.600})+f(rr(85,50,8,18,3),ST,{v:metall(),s:.3,lw:1.600})
  +f('M16 50H84L91 65Q92 70 86 70H14Q8 70 9 65Z',h,{s:1,v:lg(hell(h,.35),h,0,1),i:l('M22 56H78M19 62H81',dkl(h,.35),2.200,.6)})+f(rr(9,67,82,9,4),dkl(c,.08),{s:.6})
  +niet(11,59)+niet(89,59)
  // vergessene Fahrkarte
  +`<g transform="rotate(-14 66 60)">${f(rr(57,55,19,10,1.500),'#f5c23c',{s:.3,lw:1.400,i:p('M57 58h19v3H57z','#8a5a1a',.7)})}</g>`)},
metroplan(){const r='#e0574f',b='#4a7fe0',y='#f2b93c',g='#57a874',h='#3b6a9c';
 const linie=(d,c)=>l(d,'#fdfaf0',7)+l(d,c,4.200);
 const halt=(x,y,k=3.200)=>f(el(x,y,k),'#ffffff',{s:.2,lw:1.500,k:1});
 return fert([el(52,91,36,5)],
  [20,72].map(x=>f(rr(x,58,8,30,2),EI,{s:.4,lw:1.700})+f(rr(x-5,84,18,8,3),EI,{s:.5,lw:1.700})).join('')
  +f(rr(5,-4,90,74,8),h,{s:1.200})+f(rr(11,11,78,53,3),'#fdf8ea',{s:.5,lw:1.500,i:p('M11 50Q30 40 46 47T89 36V44Q66 46 54 54T11 58Z','#a9dbea')+p(el(27,21,11,7),'#cde8b8')})
  +f(el(50,3.500,7),'#fdf8ea',{s:.2,lw:1.400})+l('M46.500 6.500V1l3.500 3.500L53.500 1v5.500',h,1.700)
  +linie('M17 22H38L56 40H83',r)+linie('M17 56H34L64 26H83',b)+linie('M48 16V32L36 44V58',y)+linie('M68 17V58',g)
  +[[17,22],[30,22],[83,40],[17,56],[83,26],[48,16],[36,58],[68,17],[68,58],[68,40]].map(([x,yy])=>halt(x,yy)).join('')+halt(48,32,4.500)+halt(49.500,40.500)+halt(68,26,4.500)
  // Ihr Standort
  +f('M36 40q-8-9-8-14a8 8 0 0 1 16 0q0 5-8 14z','#d9404a',{s:.5,lw:1.700})+p(el(36,26,3),'#ffffff')
  +l('M16 14l12 0','#ffffff',2,.8)
  // Kaugummi-Aufkleber
  +`<g transform="rotate(16 81 59)">${f(stern(81,59,8),'#f29fb8',{s:.3,lw:1.500})}${auge(78.500,58.500,1.400)}${auge(83.500,58.500,1.400)}${l('M79 62q2 2 4 0','#5a2a3a',1.100)}</g>`)},
buecherkasten(){const g='#3f7f5c',hg='#6cae83';
 const farb=['#e0574f','#f2c14e','#5b8def','#f4ead8','#8f6fae','#d9772f','#5fb0a6','#f29fb8'];
 const hoch=[29,23,31,26,30,24,29,25];
 let steine='M4 82H96M24 74v8M54 74v8M82 74v8M12 82v9M40 82v9M68 82v9';
 return fert([el(52,91,48,5)],
  f('M3 75Q3 72 6 72H94Q97 72 97 75V89Q97 92 94 92H6Q3 92 3 89Z','#d3c9b8',{s:1,i:l(steine,'#8f8272',1.600,.7)})
  // aufgeklappter Deckel
  +f('M8 36L17 -2Q18 -5 22 -5H78Q82 -5 83 -2L92 36Z',g,{s:1,i:p('M17 31L23 3H77L83 31Z',dkl(g,.4),.8)})
  // Bilder im Deckel
  +[[28,'#fdf0d8','#d9584a',-6],[45,'#bfe4f0','#57a874',3],[62,'#f8e2a0','#4a78d0',-2]].map(([x,a,k,w])=>`<g transform="rotate(${w} ${x+6} 12)">${f(rr(x,5,13,17,1),a,{s:.2,lw:1.300,i:p(`M${x} 22l5-9 4 5 2-3 3 7z`,k)+p(el(x+9,10,2),'#f2a02f')})}${f(rr(x+4,3,5,4,1),MS,{s:.1,lw:.9})}</g>`).join('')
  +ro('M13 50L19 8M87 50L81 8',ST,2.600,0)
  +p('M9 30h82v24H9z','#1d3328')+farb.map((c,i)=>{const x=11+i*9.800,t=52-hoch[i];return f(rr(x,t,9.200,32,1.500),c,{s:.4,lw:1.400,v:lg(hell(c,.3),dkl(c,.25),1,0),i:p(`M${x} ${t+4}h10v2.200h-10zM${x} ${t+9}h10v1.400h-10z`,hell(c,.7),.9)})}).join('')
  +f(rr(6,49,88,26,3),g,{s:1.100,i:l('M28 49v26M72 49v26',dkl(g,.4),1.600,.6)})+holz(rr(4,47,92,6.500,2.500),HO,4,47,92,6.5,{s:.4,lw:1.800})
  +[13,87].map(x=>f(rr(x-4,56,8,5,1.500),MS,{s:.2,lw:1.200})+f(el(x,71,2),MS,{s:.1,lw:.9})).join('')
  // Kunstdruck an der Klammer
  +`<g transform="rotate(-6 50 65)">${f(rr(37,54,27,21,1.500),'#fdf6e2',{s:.4,lw:1.500,i:p('M40 57h21v15H40z','#bfe4f0')+p('M40 72l7-9 5 5 4-3 5 7z','#4a78d0')+kugel(55,61,2.600,'#f2a02f',{lw:.8})})}${f(rr(48,51,5,7,1),HD,{s:.1,lw:1.100})}</g>`)},
hausboot(){const h='#3f5f8f',cr='#fbf0d6',ro_='#d9584a';
 const welle=y=>`M4 ${y}q12-7 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0`;
 const fenster=x=>f(rr(x-2,23,22,21,9),'#8f5429',{s:.3,lw:1.500})+glas(rr(x+1,26,16,15,7),'#d9f6fb','#5f9ab8')+l(`M${x+9} 26v15`,'#8f5429',2)+l(`M${x+4} 37l5-7`,'#ffffff',2,.8);
 const ring=x=>f(el(x,70,9),'#fbf3e4',{s:.5,lw:1.700,i:p(`M${x-3} 60h6v8h-6zM${x-3} 72h6v10h-6zM${x-11} 67h8v6h-8zM${x+3} 67h9v6h-9z`,'#d9584a')})+f(el(x,70,3.600),h,{s:.2,lw:1.400});
 const topf=(x,c)=>f(`M${x-7} 45h14l-2 10h-10z`,'#c9713f',{s:.4,lw:1.500})+[[-5,42],[5,42],[0,37]].map(([a,b])=>kugel(x+a,b,5.500,'#6cae4a',{lw:1.300})).join('')+[[-4,39],[5,40],[1,35]].map(([a,b])=>kugel(x+a,b,2.400,c,{lw:.9})).join('');
 return fert([el(102,90,94,5)],
  f(rr(62,1,9,16,2),EI,{s:.4,lw:1.600})+f(rr(60,-1,13,5,2),'#d9584a',{s:.2,lw:1.400})+[[72,-5,3.500],[81,-6,4.500]].map(([x,y,r])=>kugel(x,y,r,'#eef3fb',{lw:1.200,s:.3})).join('')
  +f(rr(32,18,108,40,4),cr,{s:.9,i:l('M32 49h108','#c9b08a',1.400)+p('M32 18h108v7H32z','#5a3320',.2)})
  +f('M24 19Q26 9 36 9H136Q146 9 148 19Q150 22 145 22H27Q22 22 24 19Z',ro_,{s:.8,i:l('M30 14H142',hell(ro_,.5),1.800,.8)})
  +[42,70,98].map(fenster).join('')+f('M124 28q0-5 6-5t6 5v26h-12z','#3f7f96',{s:.6,lw:1.700})+kugel(127,42,1.800,MS,{lw:.9})+f(el(130,33,3.500),'#d9f6fb',{s:.2,lw:1.200})
  +ro('M149 41H186M152 41V54M168 41V54M184 41V50',ST,2.600,0)+topf(160,'#e0574f')+topf(177,'#f29fb8')
  // Wimpel und Wäsche
  +l('M140 11Q164 24 190 13','#7a5a48',1.400)+[[147,15,'#f2b93c'],[156,18,'#5b8def'],[165,18.500,'#d9584a']].map(([x,y,c])=>f(`M${x} ${y}h8l-4 10z`,c,{s:.2,lw:1.200})).join('')+f('M174 17h5v10q4 0 6 3-3 4-8 3t-3-6z','#f4a0bc',{s:.3,lw:1.300,i:l('M174 21h5','#fdf6e2',2)})+ro('M190 13V52',HD,2.600,0)
  +holz('M3 53Q4 50 8 50H186L197 42Q199 62 188 74 180 86 164 87H30Q7 84 3 53Z',h,3,42,196,45,{s:1.300,i:p('M0 76H200v14H0z','#8f3a3a')+l('M0 76H200','#fdf0d8',2.400)})
  +holz('M2 52Q3 49 8 49H186L198 40 197 48 188 57H5Z',HO,2,40,196,17,{s:.4,lw:1.700})
  +ring(46)+ring(76)+[112,128,144].map(x=>glas(el(x,66,5),'#d9f6fb','#5f9ab8')+l(el(x,66,5),MS,2)).join('')
  +l(welle(88),lin('#8fd0e6'),6.500)+l(welle(88),'#e6f8fc',3.400))},
segelbecken(){const c='#cfc5b4',w='#58b0d6';let fu='';for(let i=0;i<9;i++)fu+=`M${10+i*10} 60v26`;
 const boot=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${p(el(4,14,24,5),'#123a5a',.35)}${ro('M0 6V-38',HO,2.600,0)}${f('M-3-36V3H-21Q-8-12-3-36Z',a,{s:.8,lw:2,i:l('M-20-6H0M-14-16H0','#ffffff',2,.6)})}${f('M4-32V3H22Q16-14 4-32Z',b,{s:.8,lw:2})}${f('M0-44L12-40 0-36Z','#d2484a',{s:.3,lw:1.500})}${f('M-25 6H25Q22 18 12 19H-12Q-22 18-25 6Z','#c4473f',{s:.7,lw:2.200,i:l('M-24 9.500H24','#fff3d0',2.600)})}</g>`;
 return fert([el(54,84,46,10)],f('M4 58V68Q4 91 50 91T96 68V58Z',dkl(c,.1),{s:1.100,i:l(fu,'#7a6a6a',1.500,.55)+l('M4 74Q8 88 50 88T96 74','#7a6a6a',1.200,.4)})+f(el(50,57,46,23),c,{s:.8,v:lg('#f3ecdd','#bdb09c',.4,1),i:l([...Array(16)].map((_,i)=>{const a=i*.3927;return`M${n(50+Math.cos(a)*36)} ${n(57+Math.sin(a)*17)}L${n(50+Math.cos(a)*47)} ${n(57+Math.sin(a)*24)}`}).join(''),'#8a7a74',1.200,.6)})
  +f(el(50,58,37,17),w,{v:lg('#2f7aa8','#a5e0f0',.3,1),s:.8,i:p(el(50,49,40,12),'#123a5a',.28)+l('M20 62q6-5 12 0t12 0M56 70q6-5 12 0t10-2M66 52q5-4 10 0','#ffffff',1.900,.75)})+boot(36,46,.95,'#f3c35a','#fbf3e2')+boot(69,57,.68,'#7fa8e8','#fbf3e2')+p(el(20,74,3,1.500),'#e0a83a'))},
parkstuhl(){const g='#86c295',d='#4f8a68';const rohr=(p_,w=6)=>ro(p_,g,w);
 return fert([el(52,89,40,6)],
  ro('M30 62L24 80M70 62L76 80',dkl(g,.3),4.500,0)
  +rohr('M24 58V16Q24 2 50 2T76 16V58')
  +[36,45.500,55,64.500].map((x,i)=>rohr(`M${x} ${i%3?5:8}V49`,3.600)).join('')+rohr('M25 18Q50 12 75 18',4)+rohr('M25 49H75',4)
  // Sitz aus Latten
  +f('M20 54H80L90 70Q91 74 86 74H14Q9 74 10 70Z',hell(g,.35),{s:.8,v:lg(hell(g,.55),hell(g,.1),0,1),i:l('M17 60H83M13.500 66.500H86.500',dkl(g,.4),2,.7)})
  +rohr('M11 72H89',5)
  +ro('M17 73L13 89M83 73L87 89',g,6)+ro('M15 82Q50 74 85 82',dkl(g,.2),3.500,0)
  // Armlehnen
  +[[1,0],[-1,100]].map(([m,o])=>`<g transform="translate(${o} 0) scale(${m} 1)">${rohr('M25 39H15Q6 39 7 48L12 72',5.500)}${holz(rr(5,35,21,7,3),HO,5,35,21,7,{s:.3,lw:1.500})}</g>`).join('')
  +[13,87].map(x=>f(el(x,90,4,2.500),EI,{s:.2,lw:1.200})).join('')
  // Herbstblatt auf dem Sitz
  +`<g transform="translate(58 66) rotate(64)">${blatt(0,0,7,17,0,'#e8913a')}</g>`+l('M58 66l-4 3','#8a4a1a',1.800))},
schornstein(){const z='#e9dcc4',rot='#d98a5a';
 const rohrk=(x,y,w=17)=>f(`M${x-w/2} 46L${x-w/2+2} ${y}H${x+w/2-2}L${x+w/2} 46Z`,rot,{s:.8,v:lg(hell(rot,.3),dkl(rot,.25),1,0),i:l(`M${x-w/2} ${y+10}H${x+w/2}`,hell(rot,.5),2,.8)})+f(rr(x-w/2-1,y-5,w+2,8,3),'#b9683f',{s:.4,lw:1.800})+p(el(x,y-3.500,w/2-3,1.800),'#3a2030');
 let fugen='';for(let j=0,y=59;y<90;y+=9,j++){fugen+=`M12 ${y}H88`;for(let x=22+(j%2)*10;x<88;x+=20)fugen+=`M${x} ${y}v-9`}
 return fert([el(52,91,44,5)],
  dampf(['M24 9q-7-5 0-10t-1-8'])+rohrk(24,18)+rohrk(50,7,18)+rohrk(76,20)
  +f(rr(12,48,76,43,3),z,{s:1.200,i:l(fugen,'#a8957a',1.600,.75)+[[24,60,20],[54,69,20],[14,78,16]].map(([x,y,w])=>p(`M${x} ${y}h${w-4}v7h${4-w}z`,'#c99a72',.45)).join('')+p('M12 52h76v7H12z','#5a4030',.22)})
  +f(rr(5,41,90,12,3.500),'#cfc6b8',{s:.7,i:l('M34 43v8M66 43v8','#8f8272',1.400,.6)})
  // Taube auf dem Sims
  +l('M71 35v7M78 35v7',lin('#e8804a'),4)+l('M71 35v7M78 35v7','#e8804a',2)+f('M58 37L66 27Q70 23 76 23Q73 9 84 9Q93 9 92 19Q95 34 82 37Q70 41 66 34L55 40Z','#a9a4c4',{s:.8,i:p('M75 24q8 5 17-1v7q-9 5-17-1z','#4f9a94',.6)})+f('M63 31Q72 24 82 29 76 39 66 35L56 40Z','#8d88ac',{s:.3,lw:1.500})+f('M91 14l8 3.500-8 3.500z','#e3a93c',{s:.2,lw:1.300})+auge(85,15.500,2.500)
  // Grasbüschel in der Fuge
  +l('M18 91l-3-9M20 91v-12M23 91l3-8','#5d9a4c',2.600)+kugel(20,78,3,'#f2c14e',{lw:1}))},
mobile(){const dr='#33304a';
 const faden=d=>l(d,dr,1.800);
 const form=(d,c,o={})=>f(d,c,{s:.8,lw:2,...o});
 return fert([el(52,91,28,5)],
  '<g transform="translate(0 3.700) scale(.96)">'+f('M28 91Q30 80 50 80T72 91Q50 95 28 91Z',EI,{s:.8})+ro('M50 83V18',EI,4)
  +ro('M14 25Q50 -1 86 17',dr,3)+faden('M14 25V42M86 17V36M62 9V5')+ro('M70 46Q84 36 96 48',dr,2.400,0)+faden('M84 36V42M70 46V56M96 48V60')
  +kugel(50,11,4.500,MS)
  // rote Blattform
  +form('M14 40Q29 48 26 62 23 75 10 77 -1 70 3 57 6 48 14 40Z','#d9584a',{i:l('M14 44Q15 60 10 76M14 56l8-5M13 65l8-4M13 55l-7-4','#f9b0a4',1.600,.85)})
  // gelber Mond
  +form('M68 55Q52 60 58 72 66 82 79 74 66 74 64 67 62 60 68 55Z','#f2c14e')+auge(65,67,1.800)
  // blauer Tropfen
  +form('M96 57Q104 70 102 74A7 7 0 0 1 90 74Q88 70 96 57Z','#5b8def')+p(el(93,72,1.800,2.600),'#ffffff',.7)
  // Stern und Fisch
  +form(stern(86,27,10),'#3aa6a0')+`<g transform="translate(38 38)">${faden('M0-27V-7')}${form('M-12 0Q-3-11 8-3L15-8V8L8 3Q-3 11-12 0Z','#8f6fae')}${auge(-6,-1.500,1.700)}</g>`
  +p(el(50,18,2),'#ffffff',.6)+'</g>')},
turmmodell(){const h='#c49468',d='#7a4e34';
 const strebe=pts=>l(pts,dkl(h,.45),2.200);
 return fert([el(52,91,42,5)],
  holz(rr(11,80,78,12,3),HD,11,80,78,12,{s:.6})+holz('M15 76H85L89 83H11Z',hell(HD,.2),11,76,78,7,{s:.3,lw:1.600})+f(rr(39,84,22,5,1.500),MS,{v:gold(),s:.2,lw:1.200})
  // Beine mit Bogen
  +holz('M36 55H64Q68 70 82 80H63Q61 65 50 65T37 80H18Q32 70 36 55Z',h,18,55,64,25,{s:.8})+strebe('M37 58l-4 14M37 58l7 7M33 72l-8 6M63 58l4 14M63 58l-7 7M67 72l8 6')+l('M37 79Q39 65 50 65T63 79',dkl(h,.4),2)
  +holz('M42 33H58L64 55H36Z',h,36,33,28,22,{s:.7})+strebe('M43 36l19 17M57 36L38 53M41 44h18')
  +holz('M46.500 4H53.500L58 33H42Z',h,42,4,16,29,{s:.6})+strebe('M47 9l8 9-10 8 11 6M53 9l-8 9 10 8-11 6')
  +holz(rr(29,53,42,7,2),dkl(h,.12),29,53,42,7,{s:.3,lw:1.700})+l([32,37,42,47,52,57,62,67].map(x=>`M${x} 53v-3`).join('')+'M31 50H69',lin(h),1.600)
  +holz(rr(37,31,26,6,2),dkl(h,.12),37,31,26,6,{s:.3,lw:1.700})+holz(rr(43,3,14,5,1.500),d,43,3,14,5,{s:.2,lw:1.500})
  +f('M46 3Q46-3 50-3T54 3Z',h,{s:.3,lw:1.400})+ro('M50-3V-9',d,2,0)+kugel(50,-9,2.400,MS,{lw:1})
  // Bauklebstoff vergessen
  +`<g transform="rotate(68 80 74)">${f(rr(75,66,10,17,3),'#f4ead8',{s:.4,lw:1.500,i:p('M75 71h10v6H75z','#5b8def')})}${f('M77 66l1-6h4l1 6z','#d9584a',{s:.2,lw:1.300})}</g>`)},
sitzwuerfel(){const a='#c5b6e6',b='#8a78b8',c='#6f58a8';
 const naht=d=>`<path d="${d}" fill="none" stroke="${F('#fdf6e2')}" stroke-width="1.400" stroke-dasharray="3 3.500" stroke-linecap="round" opacity=".85"/>`;
 return fert([el(52,89,44,7)],
  f('M9 30Q8 28 13 30L50 45V89Q50 93 45 91L14 78Q9 76 9 71Z',b,{s:1,v:lg(hell(b,.15),dkl(b,.1),0,1),i:naht('M14 38L45 51V84L14 71Z')})
  +f('M91 30Q92 28 87 30L50 45V89Q50 93 55 91L86 78Q91 76 91 71Z',c,{s:1,v:lg(c,dkl(c,.22),0,1),i:naht('M86 38L55 51V84L86 71Z')})
  +f('M9 30Q9 26 14 24L45 12Q50 10 55 12L86 24Q91 26 91 30T86 35L55 47Q50 49 45 47L14 35Q9 33 9 30Z',a,{s:1.100,v:rg([[0,hell(a,.5)],[.6,a],[1,dkl(a,.2)]],.35,.3,.9),i:naht('M17 30L50 17 83 30 50 43Z')})
  +f(el(50,30,5,2.800),b,{s:.3,lw:1.400})
  +l('M50 49V89',hell(b,.3),2,.8)
  // Anhänger-Schlaufe und Flicken
  +f('M87 46q11 0 10 9t-9 7v-5q4 1 4-3t-5-3z','#f2b93c',{s:.3,lw:1.500})
  +`<g transform="translate(29 62) skewY(20)">${f(rr(-10,-9,20,18,3),'#f2b93c',{s:.4,lw:1.500})}${f(stern(0,0,6.500),'#fdf6e2',{s:.1,lw:1})}</g>`)},
});
}

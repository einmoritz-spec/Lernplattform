/* Detailreiche Bilder: Alltag. Gleiche Kennungen und Felder wie in vorrat-alltag.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
// Bälle, Tropfen und gestreiftes Seil
const fussball=(x,y,r)=>{let d='',z='';for(let i=0;i<5;i++){const w=-Math.PI/2+i*1.2566,c=Math.cos(w),q=Math.sin(w);d+=`${i?'L':'M'}${n(x+c*r*.4)} ${n(y+q*r*.4)}`;z+=`M${n(x+c*r*.4)} ${n(y+q*r*.4)}L${n(x+c*r*.72)} ${n(y+q*r*.72)}`;
  z+=`M${n(x+c*r*.72)} ${n(y+q*r*.72)}L${n(x+Math.cos(w+.45)*r)} ${n(y+Math.sin(w+.45)*r)}M${n(x+c*r*.72)} ${n(y+q*r*.72)}L${n(x+Math.cos(w-.45)*r)} ${n(y+Math.sin(w-.45)*r)}`}
 return kugel(x,y,r,'#eef1f6',{v:rg([[0,'#ffffff'],[.6,'#eef1f6'],[1,'#9aa3bd']],.32,.28,.85),i:l(z,'#8d8aa6',1.2)+p(d+'Z','#3a2f48')})};
const korbball=(x,y,r)=>kugel(x,y,r,'#e8812f',{i:l(`M${x-r} ${y}h${2*r}M${x} ${y-r}v${2*r}M${x-r*.7} ${y-r*.72}q${r*.75} ${r*.72} 0 ${r*1.44}M${x+r*.7} ${y-r*.72}q${-r*.75} ${r*.72} 0 ${r*1.44}`,'#5a2a20',1.6)});
const tropfen=(x,y,s=1)=>f(`M${x} ${y-5*s}q${4*s} ${5*s} ${3*s} ${7*s}a${3.2*s} ${3.2*s} 0 0 1 ${-6*s} 0q${-s} ${-2*s} ${3*s} ${-7*s}z`,'#8fd8f4',{s:.25,lw:1.1});
const seil=(d,c,c2,w=5)=>ro(d,c,w,0)+`<path d="${d}" fill="none" stroke="${F(c2)}" stroke-width="${w*.9}" stroke-dasharray="3 6"/>`+l(d,'#fff3cf',w*.18,.6);
const schraube=(x,y,r=2.4)=>kugel(x,y,r,ST,{lw:1.1,s:.2});
Kr.neu({
schaukel(){const c='#3aa6a0',bein=(a,b,w)=>ro(`M${a} 8L${b} 87`,c,w),fuss=x=>f(rr(x-7,84,14,7,3),EI,{s:.4,lw:1.6});
 const kette=x=>ro(`M${x} 14V60`,'#e2b878',2.6,0)+l(`M${x} 17V58`,'#8f5429',1.4,.7).replace('/>',' stroke-dasharray="1.5 4.5"/>')+l(el(x,15,3.2,3.2),EI,2.4);
 return fert([el(50,90,46,5)],
  ro('M19 8L29 79',dkl(c,.3),4.5)+ro('M81 8L71 79',dkl(c,.3),4.5)+bein(15,8,6.5)+bein(85,92,6.5)+fuss(8)+fuss(92)
  +ro('M10 48L22 46',c,3.5,0)+ro('M90 48L78 46',c,3.5,0)
  +f(rr(4,1,92,15,7),c,{s:.9,i:l('M12 12h76',dkl(c,.4),1.6,.6)})+schraube(11,8.5,3)+schraube(89,8.5,3)+f(stern(50,8.5,6),'#ffd23f',{s:.3,lw:1.3})
  +kette(34)+kette(66)
  +f('M29 57H71L76 66H24Z','#ff8a78',{s:.6,i:l('M30 61h40','#ffd0c4',1.6,.8)})+f(rr(24,65,52,9,3.5),'#d94a3c',{s:.7})+schraube(34,61,2.6)+schraube(66,61,2.6)
  // Schleife am Seil
  +f('M66 34Q57 26 56 34T66 36Q73 45 76 38T66 34Z','#f7a7c0',{s:.35,lw:1.3})+ro('M65 36l-4 10M67 36l4 9','#f7a7c0',2.2,0)+kugel(66,35,3,'#e86a96',{lw:1.1}))},
rutsche(){const b='#5b8def',g='#ffd23f',r='#e4574a';
 return fert([el(54,90,48,5)],
  ro('M67 62V88',EI,6)+f(rr(60,84,15,7,3),EI,{s:.3,lw:1.5})
  +ro('M34 84V14Q34 1 24 -1',dkl(b,.25),5)
  +[36,50,64,77].map(y=>f(rr(9,y,27,7,2.5),'#a9c8ff',{s:.5,lw:1.6,i:l(`M13 ${y+2}h18`,'#ffffff',1.3,.8)})).join('')
  // Rutschbahn: hintere rote Wange, breite gelbe Bahn, vordere Wange
  +ro('M29 17H46C64 19 66 55 82 62Q88 65 96 65',dkl(r,.12),5)
  +f('M28 18H46C63 20 65 56 81 63Q87 66 98 66V80Q78 83 69 74C54 60 54 38 38 35H28Z',g,{s:.8,v:lg('#ffe88a','#eaa728',.6,1),i:l('M38 23C57 25 57 56 75 70','#fffbe0',4,.9)+l('M82 73h10','#fffbe0',3,.8)})
  +f('M28 32H40C56 35 55 58 70 72Q78 81 98 78V86Q74 91 62 79C48 65 48 46 34 43H28Z',r,{s:.8})
  +ro('M10 87V14Q10 -3 22 -3Q30 -3 30 8V20',b,6.5)+f(rr(3,84,14,7,3),EI,{s:.3,lw:1.5})
  +f(rr(22,28,14,9,3),b,{s:.4,lw:1.6})+schraube(29,32.5)+schraube(10,40,2)+schraube(10,68,2)
  +blatt(83,76,6,15,70,'#d98a2e'))},
sandkasten(){const h=HO,sand='#f6d98e';
 const brett=(x,y,w,h_,q)=>holz(rr(x,y,w,h_,3),h,x,y,w,h_,{quer:q,s:.7});
 let k='';[[24,27],[34,23],[74,26],[79,44],[24,48],[40,77],[68,78],[22,72],[56,70],[47,24],[66,54]].forEach(([x,y],i)=>k+=p(el(x,y,i%3?1.1:1.6),'#b98a45',.7));
 return fert([rr(6,11,90,83,9)],
  f(rr(9,14,82,77,8),dkl(HD,.1),{s:.8})
  +f(rr(14,15,72,66,3),sand,{v:lg('#e3b968',sand,.3,.6),s:.5,i:k+l('M20 66q7-5 14 0t13 0M58 24q6 4 12 0','#c99c52',1.8,.8)})
  +brett(5,6,90,13)+brett(5,73,90,13)+brett(5,17,13,58,1)+brett(82,17,13,58,1)
  +[[5,6],[76,6],[5,71],[76,71]].map(([x,y])=>f(`M${x} ${y+2}h19v15h-6l-13-11z`.replace('z','z'),hell(h,.12),{k:0,s:.01})).join('')
  +[[11,12],[89,12],[11,79],[89,79]].map(([x,y])=>schraube(x,y,2.6)).join('')
  // Sandburg
  +p(el(39,66,22,6),'#b98a45',.35)
  +f('M19 66L23 48H30V55H33V36H49V55H52V48H59L63 66Q41 72 19 66Z','#ecc570',{s:.9,i:l('M22 60h38','#c99c52',1.4,.8)})
  +f('M31 37V30H36V33H39V30H43V33H46V30H51V37Z','#f2cf7e',{s:.35,lw:1.5})+p('M37 66v-7q4-6 8 0v7z','#9a6a32')+p(el(26,54,2,2.6),'#9a6a32')+p(el(56,54,2,2.6),'#9a6a32')
  +ro('M41 30V19',HD,1.8,0)+f('M42 19l14 4-14 6z','#5cb85c',{s:.35,lw:1.4})
  // Eimer mit Henkel und Schaufel
  +l('M59 47Q59 32 70 32T81 47',lin(EI),4.5)+l('M59 47Q59 32 70 32T81 47','#b9c5d6',2)
  +f('M58 46H82L78 68Q70 72 62 68Z','#e4574a',{s:.8,i:p('M58 54h24v6H58z','#ffd23f')})+f(el(70,46,12,4),'#ff8a78',{s:.3,lw:1.5})+p(el(70,46.5,8,2.2),'#e3b968')
  +ro('M70 76L84 66','#5b8def',3.6)+f('M71 72Q62 72 60 80Q68 86 75 78Z','#5b8def',{s:.5,lw:1.6})
  +f('M27 79q-7-3-4-9 5-5 10 0 2 7-6 9z','#f7a7c0',{s:.35,lw:1.3,i:l('M26 78l-2-8M27 78v-10M28 78l3-8','#c9607f',1)}),1)},
wippe(){const c='#3aa6a0',g='#ffd23f',griff=q=>ro(`M${q*50} -6V-25`,'#5b8def',5)+ro(`M${q*50-9} -27H${q*50+9}`,'#5b8def',4)+kugel(q*50-10,-27,4,'#e4574a',{lw:1.4})+kugel(q*50+10,-27,4,'#e4574a',{lw:1.4});
 const sitz=q=>f(rr(q*76-18,-15,36,10,5),'#e4574a',{s:.6,i:l(`M${q*76-12} -11h24`,'#ffc2b8',1.6,.8)})+ro(`M${q*90} -12V-23`,'#e4574a',4);
 const reifen=x=>f(`M${x-16} 91Q${x-15} 72 ${x} 72T${x+16} 91Z`,'#4b4560',{s:.7,i:l(`M${x-9} 80l-3 8M${x} 77v9M${x+9} 80l3 8`,'#8f86a8',2.4)})+p(el(x,88,5,4),'#2a1626');
 return fert([el(101,91,96,5)],
  reifen(21)+reifen(180)
  +f('M76 90L91 46H109L124 90Z',c,{s:1,i:l('M86 76h28',dkl(c,.45),3,.8)})+f(rr(72,85,56,7,3),dkl(c,.25),{s:.4})
  +`<g transform="translate(100 49) rotate(-9)">${griff(-1)+griff(1)+holz(rr(-94,-7,188,14,6),g,-94,-7,188,14,{s:.8,i:l('M-86 -3H86','#fff6bf',2,.8)})+sitz(-1)+sitz(1)
   +[-62,-38,38,62].map(x=>schraube(x,1,2)).join('')
   // Marienkäfer auf dem Brett
   +f('M16-7a7 7 0 0 1 14 0z','#e4574a',{s:.3,lw:1.3})+p(el(31,-9,3),'#2a1a22')+l('M23 -14v7','#2a1a22',1.2)+p(el(20,-10,1.4),'#2a1a22')+p(el(26.5,-11,1.4),'#2a1a22')}</g>`
  +kugel(100,49,9,'#fff3cf')+schraube(100,49,3.5))},
klettergeruest(){const rot='#e4574a',bl='#5b8def',ge='#ffd23f';
 const knoten=a=>a.map(([x,y])=>kugel(x,y,4.6,'#f4f1ea',{lw:1.5})).join('');
 return fert([el(50,90,48,6)],
  // hintere Streben
  ro('M16 82Q14 22 50 10Q86 22 84 82',dkl(bl,.3),4)+ro('M18 56Q50 40 82 56M30 28Q50 20 70 28',dkl(ge,.25),3.6)+ro('M50 10V76',dkl(rot,.25),4)
  +ro('M32 89Q22 30 50 9',bl,5.5)+ro('M68 89Q78 30 50 9',bl,5.5)
  +ro('M12 56Q50 71 88 56',ge,5)+ro('M23 30Q50 43 77 30',ge,5)
  +ro('M7 88Q6 10 50 8Q94 10 93 88',rot,6.5)
  +knoten([[12,56],[30,62],[70,62],[88,56],[23,30],[35,35],[65,35],[77,30]])
  +[7,32,68,93].map(x=>f(rr(x-7,84,14,8,3),EI,{s:.3,lw:1.5})).join('')
  +f(el(50,9,13,7),ge,{s:.6})+f(stern(50,8,5.5),'#ff8a4a',{s:.2,lw:1.1})
  // vergessener Handschuh
  +`<g transform="translate(64 38) rotate(12)">${f('M-6 0H6L7 13Q7 20 0 20T-7 13L-12 9Q-13 4-8 5L-6 7Z','#7cc25a',{s:.5,lw:1.5})}${f(rr(-7,-3,14,6,2),'#fff3cf',{s:.3,lw:1.3})}</g>`)},
trampolin(){const b='#5b8def';let feder='',nah='';
 for(let i=0;i<22;i++){const a=i*Math.PI/11,c=Math.cos(a),q=Math.sin(a);feder+=`M${n(50+31*c)} ${n(40+15*q)}L${n(50+40*c)} ${n(40+20*q)}`}
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,c=Math.cos(a),q=Math.sin(a);nah+=`M${n(50+39*c)} ${n(40+19.5*q)}L${n(50+49*c)} ${n(40+27*q)}`}
 const bein=(x,y,y2)=>ro(`M${x} ${y}V${y2}`,ST,4.5)+f(rr(x-5,y2-3,10,7,3),EI,{s:.3,lw:1.4});
 return fert([el(50,89,46,6)],
  bein(31,56,77)+bein(69,56,77)+bein(13,52,85)+bein(87,52,85)+ro('M13 76Q31 84 31 74M87 76Q69 84 69 74',ST,3.4)
  +f('M3 40V48C3 62 24 72 50 72S97 62 97 48V40Z',dkl(b,.2),{s:1,i:l('M18 56v11M34 62v10M50 64v10M66 62v10M82 56v11',dkl(b,.55),1.5,.7)})
  +f(el(50,40,47,25),b,{s:1,i:l(nah,dkl(b,.45),1.4,.8)})
  +f(el(50,40,39,19.5),'#2f2840',{s:.4,k:0,li:.2})+l(feder,'#e8ecf5',2.2)
  +f(el(50,40,31,15),'#544c6c',{s:.8,v:rg([[0,'#7b7391'],[1,'#3a3254']],.4,.35,.75),i:l(el(50,40,26,11.5),'#8f86a8',1.2,.7)})
  +f(stern(50,40,11),'#ffd23f',{s:.35,lw:1.3})
  // vergessene Ringelsocke am Rand
  +`<g transform="translate(78 47) rotate(-18)">${f('M-4-6H5V8L11 12Q15 19 7 20L-3 14Q-5 12-4 8Z','#fdf0cf',{s:.4,lw:1.4,i:p('M-6-1h14v4H-6zM-6 6h14v4H-6z','#e4574a')})}${f(rr(-5,-9,11,5,2),'#e4574a',{s:.2,lw:1.2})}</g>`)},
fussballtor(){const w='#eef1f6';let netz='',quer='';
 for(let i=0;i<=11;i++){const a=14+i*15.6,b=28+i*13.1;netz+=`M${n(a)} 11L${n(b)} 74`}
 for(const[y,d]of[[24,4],[38,6],[52,6],[65,4]])quer+=`M${n(14+14*(y-11)/63)} ${y}Q100 ${y+d} ${n(186-14*(y-11)/63)} ${y}`;
 const gras=x=>f(`M${x-9} 92l3-9 3 6 3-10 3 10 4-7 2 10z`,'#6cc24a',{s:.3,lw:1.3});
 return fert([el(101,89,96,6)],
  f('M12 9H188L172 76H28Z','#cfdde6',{v:lg('#e8f2f6','#aabbc8',0,1),s:.6,k:0,i:l(netz+quer,'#7d8298',1.5,.9)})
  +f('M12 9L28 76L12 86Z','#aebdcb',{s:.4,k:0,i:l('M12 24L19 40M12 40L24 60M12 56L27 72M12 72L20 80M12 40L19 40M12 60L24 60M12 76L22 40','#7d8298',1.2,.8)})
  +f('M188 9L172 76L188 86Z','#aebdcb',{s:.4,k:0,i:l('M188 24L181 40M188 40L176 60M188 56L173 72M188 72L180 80M188 40L181 40M188 60L176 60M188 76L178 40','#7d8298',1.2,.8)})
  +ro('M12 86L28 76H172L188 86',ST,4)
  +ro('M11 88V9Q11 6 15 6H185Q189 6 189 9V88',w,8)
  +[[11,30],[11,58],[189,30],[189,58]].map(([x,y])=>f(rr(x-4.5,y,9,11,2),'#e4574a',{s:.3,k:0})).join('')
  +gras(11)+gras(189)+fussball(146,73,16))},
basketballkorb(){const or='#f2872f';
 return fert([el(52,91,42,5)],
  f(rr(44,34,10,50,3),ST,{v:metall(),s:.5})+f('M28 90L32 80Q33 77 37 77H61Q65 77 66 80L70 90Z',EI,{s:.7,i:l('M35 82h28',hell(EI,.4),1.6,.8)})+schraube(35,86)+schraube(63,86)
  +f(rr(7,-9,86,49,6),'#f4f6fb',{v:lg('#ffffff','#c9d6e8',.6,1),s:.9,i:l('M14 6L28 -5M14 16L40 -5M74 34L87 23','#ffffff',3,.9)})
  +l('M34 30V9H66V30','#d94a3c',4)+schraube(13,-3)+schraube(87,-3)+schraube(13,34)+schraube(87,34)+f(stern(79,11,8),'#5b8def',{s:.3,lw:1.3})
  +f(rr(41,30,18,11,3),dkl(or,.2),{s:.4,lw:1.5})
  +p(el(50,40,19,5),'#3a2030')+l('M31 41L40 66M40 45L50 64M50 46L60 66M60 45L69 41M69 41L60 66M60 45L50 64M50 46L40 66M40 45L31 41M36 55Q50 61 64 55M40 65Q50 70 60 65','#8d8aa6',4)+l('M31 41L40 66M40 45L50 64M50 46L60 66M60 45L69 41M69 41L60 66M60 45L50 64M50 46L40 66M40 45L31 41M36 55Q50 61 64 55M40 65Q50 70 60 65','#ffffff',2)
  +ro('M30 39Q31 47 50 47T70 39',or,4)+l('M31 39Q34 34 50 34T69 39',lin(or),4)+l('M31 39Q34 34 50 34T69 39',or,2)
  +korbball(81,75,15))},
springseil(){const d='M24 68C28 50 54 50 72 40S97 14 74 7S14 2 9 25S22 44 40 48S72 54 76 68';
 const griff=(x,a)=>`<g transform="translate(${x} 68) rotate(${a})">${f(rr(-5,-4,10,8,2),ST,{v:metall(),s:.3,lw:1.4})}${f('M-6 3H6L8 24Q8 29 0 29T-8 24Z','#e4574a',{s:.7,i:p('M-9 8h18v6h-18z','#ffd23f')+l('M-7 19h14M-7 22.5h14',dkl('#e4574a',.45),1.2,.8)+l('M-3.5 4v21','#ffffff',1.8,.55)})}</g>`;
 return fert([el(23,86,11,4),el(77,86,11,4)],
  `<g transform="translate(0 -5)">`+seil(d,'#f6d98e','#e4574a',5.5)+griff(24,16)+griff(76,-16)
  // Gänseblümchen
  +`<g transform="translate(72 40)">${[0,1,2,3,4,5,6].map(i=>`<g transform="rotate(${i*51.4})">${f('M-3-3Q-5-12 0-13Q5-12 3-3Z','#fffaf0',{s:.2,lw:1.1})}</g>`).join('')}${kugel(0,0,4.5,'#ffc93c',{lw:1.2})}</g>`+'</g>',1)},
wackelente(){const g='#ffd23f',o='#f2872f';
 const ring=(y,v)=>ro(`M${36+v} ${y}Q50 ${y-6} ${64+v} ${y}`,dkl(ST,.3),3.4,0),vorn=(y,v)=>ro(`M${36+v} ${y}Q50 ${y+10} ${64+v} ${y-4}`,ST,4.2);
 return fert([el(50,91,38,5)],
  f(rr(21,82,58,10,4),EI,{s:.6,i:l('M28 85h44',hell(EI,.35),1.4,.8)})+schraube(27,87)+schraube(73,87)
  +ring(68,0)+ring(75,0)+ring(82,0)+vorn(68,0)+vorn(75,0)+vorn(81,0)+f(rr(32,58,36,8,3),EI,{s:.4,lw:1.6})
  +f('M6 30Q17 39 29 36Q40 32 52 36Q60 34 56 25C50 2 66-8 76-6C91-4 94 14 85 24Q96 40 86 52Q78 63 60 62H36C14 62 5 48 6 30Z',g,{v:rg([[0,'#fff29a'],[.5,g],[1,'#d98f1c']],.45,.2,.9),s:1.4})
  +f('M17 41Q32 56 53 41Q53 56 38 57T17 41Z','#f6b42c',{s:.8,i:l('M26 50q10 3 20-4M32 54q8 1 14-4','#b97a16',1.4,.6)})
  // Sattel
  +f('M31 33Q42 38 54 34L58 44Q44 52 30 45Z','#e4574a',{s:.6,i:l('M33 43q11 5 22-1','#fff3cf',1.4,.9).replace('/>',' stroke-dasharray="3 3"/>')})
  +f('M87 8Q101 9 100 16Q94 23 86 20Z',o,{s:.4,lw:1.7,i:l('M87 15q6 2 12 0',dkl(o,.5),1.3)})
  +auge(76,7,3.8)+p(el(79,18,4,2.6),'#ff8a78',.65)
  +f('M63 -6Q62 -12 68 -10Q70 -14 73 -7Z',g,{s:.3,lw:1.4})
  +ro('M59 31L80 27',"#5b8def",4)+kugel(60,31,5,'#5b8def')+kugel(81,26.5,5,'#5b8def'))},
tunnel(){const gr='#6cc24a',ge='#ffd23f';
 const teil=(x,c,h)=>f(`M${x} ${14}H${x+17}C${x+30} 14 ${x+32} 34 ${x+32} 52S${x+30} 90 ${x+17} 90H${x}Z`,c,{s:1,v:lg(hell(c,.35),dkl(c,.28),.15,1)});
 return fert([el(52,90,46,6)],
  teil(64,gr)+teil(50,ge)+teil(36,gr)+l('M84 18Q94 34 93 52T84 86M69 18Q79 34 79 52T69 86M55 18Q65 34 65 52T55 86',dkl(gr,.45),2,.55)
  +f(el(32,52,29,39),'#a6e07f',{v:lg('#cdf2a0','#5fae46',.5,1),s:1.1})+f(el(32,53,21,31),'#3a2848',{v:rg([[0,'#1c1028'],[.65,'#33223f'],[1,'#6a5180']],.55,.42,.65),s:.3,lw:1.8,li:.2,
   i:l('M22 28Q48 30 48 54T22 80',hell('#5c5470',.12),2,.6)+l('M24 37Q40 38 40 54T24 71',hell('#5c5470',.05),1.6,.55)+f('M9 70Q32 58 55 70V90H9Z','#9a7fb0',{k:0,s:.5,i:l('M15 75q17-8 34 0',hell('#9a7fb0',.35),2,.8)})})
  +[[32,17],[9,35],[9,70],[32,87],[55,70],[55,35]].map(([x,y])=>schraube(x,y,2.4)).join('')
  // Schnecke obendrauf
  +f('M62 15Q61 9 66 10L84 11Q90 12 86 16Q74 19 62 15Z','#f4c98a',{s:.4,lw:1.4})+l('M65 11L62 2M69 11L69 2',lin('#f4c98a'),3)+l('M65 11L62 2M69 11L69 2','#f4c98a',1.4)+kugel(62,1,2.6,'#f4c98a',{lw:1})+kugel(69,1,2.6,'#f4c98a',{lw:1})+p(el(62,1,1.2),'#2a1a22')+p(el(69,1,1.2),'#2a1a22')
  +kugel(80,4,9,'#e8815a',{i:l('M80 4m-1 1a2.5 2.5 0 1 1 4-1a5 5 0 1 1-9 1','#8f3a2a',1.6)}))},
tischtennis(){const gr='#2f9a68',w='#f4f1ea';
 const bein=(x,y)=>ro(`M${x} 58V${y}`,EI,7)+f(el(x,y+2,6,4.5),'#3a2f48',{s:.3,lw:1.4})+p(el(x,y+2,2),ST);
 const schlaeger=(x,y,a,c)=>`<g transform="translate(${x} ${y}) scale(1 .78) rotate(${a})">${p(el(2,1,15,16),'#14402f',.4)}${holz(rr(-4.5,9,9,20,3),HO,-4.5,9,9,20,{quer:1,s:.4,lw:1.6})}${f(el(0,-3,14,15),HO,{s:.3})}${f(el(0,-3.5,11.5,12.5),c,{s:.9,i:l('M-7-9q4-5 10-5',hell(c,.7),2,.8),lw:1.4})}</g>`;
 let netz='';for(let y=8;y<=50;y+=6)netz+=`M94 ${y}H106`;netz+='M98 4V52M102 4V52';
 return fert([el(101,89,92,6)],
  bein(46,73)+bein(154,73)+ro('M36 70L164 70',EI,4)+bein(30,86)+bein(170,86)
  +f('M8 57H192V68Q192 71 188 71H12Q8 71 8 68Z','#23665c',{s:.7,i:l('M12 61h176',w,2,.7)})
  +f('M28 8H172L192 57H8Z',gr,{v:lg('#5cc48c','#247a55',.3,1),s:.9,i:p('M46 8L20 57H48L72 8ZM124 8L112 57H124L136 8Z','#ffffff',.1)+l('M33 13H167L184 52H16ZM24 32H176',w,2.8)})
  +schlaeger(50,32,52,'#e4574a')+schlaeger(152,34,-52,'#4a7fe0')+p(el(80,45,7,3),'#1d5a40',.55)+kugel(78,37,7,'#f7f4ec')
  +p('M101 52L116 50L112 12L101 6Z','#14402f',.28)
  +f('M94 3H106V52H94Z','#eef1f6',{v:lg('#ffffff','#c5cfdd',0,1),s:.3,lw:1.8,i:l(netz,'#8d8aa6',1.2,.9)})+l('M94 3H106','#ffffff',3.4)
  +ro('M100 2V6',EI,4)+ro('M100 49V58',EI,5)+kugel(100,1,4,ST)+f(rr(94,54,12,8,2),EI,{s:.3,lw:1.4}))},
hopse(){const ziff={1:'M-5-6L2-11V12',2:'M-7-5Q-6-11 1-11 9-10 7-2L-7 12H8',3:'M-7-9Q0-15 6-9 9-2-1-1 10 0 7 8 0 15-8 8',4:'M4 12V-12L-9 5H9',5:'M7-12H-5L-6-2Q7-5 7 5 4 15-8 10',6:'M5-12Q-8-4-7 5-4 13 2 12 9 10 7 3 2-4-7 4'};
 const z=(t,x,y,c)=>`<g transform="translate(${x} ${y})">${l(ziff[t],lin(c),9)}${l(ziff[t],'#fffaf0',4.6)}</g>`;
 const platte=(x,y,c,t)=>{let k='';for(let i=0;i<9;i++)k+=p(el(x+5+(i*13)%27,y+5+(i*19+3)%26,1.1),'#ffffff',.55);
  return f(rr(x,y,36,35,5),c,{s:.8,i:k+l(rr(x+4,y+4,28,27,3),'#fffaf0',1.6,.75).replace('/>',' stroke-dasharray="11 3"/>')})+z(t,x+18,y+17.5,c)};
 return fert([rr(35,50,36,140,6),rr(17,85,72,35,6),el(83,164,12,9)],
  f('M13 45C13-3 87-3 87 45Z','#8fb4f7',{s:1,i:l('M19 40C19 4 81 4 81 40','#fffaf0',1.6,.75).replace('/>',' stroke-dasharray="11 3"/>')})+z(6,50,27,'#8fb4f7')
  +platte(32,46,'#f2a0bd',5)+platte(14,82,'#ffd23f',3)+platte(50,82,'#6cc24a',4)+platte(32,118,'#ff9f52',2)+platte(32,154,'#8fb4f7',1)
  // Wurfstein und Kreide
  +f('M74 158Q78 147 89 151Q97 158 91 166Q81 172 74 167Q70 162 74 158Z','#a9a4b8',{s:.8,i:p(el(81,157,3,2),'#7b7391',.7)+p(el(86,163,1.6),'#e8ecf5')})
  +l('M13 180q6-6 10-1t8-4','#fffaf0',2.4,.9)+`<g transform="translate(17 162) rotate(-32)">${f(rr(-5,-13,10,27,3),'#ffd23f',{s:.5,lw:1.6,i:p('M-6-3h12v11h-12z','#e4574a')})}</g>`,1)},
trinkbrunnen(){const st='#c3bdcf',was='#7fd3f0';
 return fert([el(52,91,36,6)],
  f(rr(20,80,60,12,4),dkl(st,.14),{s:.7,i:l('M50 81v10',dkl(st,.4),1.4)})
  +f('M36 50H64Q62 66 69 81H31Q38 66 36 50Z',st,{s:1,i:l('M44 54q0 14-5 24M56 54q0 14 5 24',dkl(st,.35),1.8,.7)+p('M30 76q10-6 14 6H30z','#6cae4a',.85)})
  +kugel(50,68,5,'#e4574a')
  +f('M7 36H93Q91 57 66 61H34Q9 57 7 36Z','#cfd8e6',{s:1.2,i:l('M14 47q36 12 72 0',dkl('#cfd8e6',.3),1.8,.8)})
  +f(el(50,35,44,12),'#e8ecf5',{s:.6})+f(el(50,36,35,8),was,{v:lg('#4aa8d0','#c4eefa',0,1),s:.5,lw:1.6,i:l('M26 37q6 3 13 0M56 40q8 2 15-2','#ffffff',1.4,.9)+l(el(40,37,7,2.2),'#ffffff',1.2,.8)})
  +f(rr(68,22,10,17,3),ST,{v:metall(),s:.3,lw:1.6})+ro('M73 24V16Q73 9 65 8',ST,6)+f(rr(65,20,16,6,2),'#ffd23f',{s:.3,lw:1.4})
  +l('M63 8C48 2 40 14 38 34',lin(was),7.5)+l('M63 8C48 2 40 14 38 34',was,4.2)+l('M60 6.5C50 4 43 11 41 22','#ffffff',1.5,.95)
  +tropfen(32,26,.8)+tropfen(48,28,.7)
  // Spatz auf dem Rand
  +`<g transform="translate(17 28)">${l('M-2 6v5M5 6v5','#8f5429',2)}${f('M-11-6L-16-14Q-6-12-4-6Z','#8f5429',{s:.3,lw:1.3})}${f('M-10-3Q-8 9 3 8Q13 7 12-3Q14-13 5-13Q-2-13-3-6Q-7-7-10-3Z','#b9793f',{s:.5,lw:1.6,i:f('M0 0Q4 10 12 2L10-3Z','#f5dcb0',{k:0,s:.01})})}${f('M-8-1Q-1-4 4 2Q-2 6-8-1Z','#8f5429',{s:.2,lw:1.1})}${f('M11-8l7 2-7 4z','#f2a22f',{s:.2,lw:1.2})}${auge(6,-7,2.2)}</g>`)},
papierkorb(){const gr='#6cc24a';
 let latten='';for(let i=0;i<5;i++){const a=23+i*13.6,b=29+i*10.5;latten+=f(`M${a-4} 38H${a+4}L${n(b+3.4)} 82H${n(b-3.4)}Z`,gr,{s:.5,lw:1.5})}
 const knuell=(x,y,r)=>f(`M${x-r} ${y}L${x-r*.6} ${y-r*.8}L${x+r*.1} ${y-r}L${x+r*.8} ${y-r*.6}L${x+r} ${y+r*.2}L${x+r*.4} ${y+r*.9}L${x-r*.6} ${y+r*.7}Z`,'#f7f6f1',{s:.6,lw:1.7,i:l(`M${x-r*.6} ${y-r*.3}l${r*.6} ${r*.3} ${r*.4}-${r*.6}M${x} ${y}l${r*.6} ${r*.4}`,'#a9a4b8',1.4)});
 return fert([el(51,91,34,6)],
  f('M16 30H84L77 87Q76 91 72 91H28Q24 91 23 87Z','#2c6b47',{s:.8})+latten
  +f('M22 80H78L77 87Q76 91 72 91H28Q24 91 23 87Z','#4aa84a',{s:.5})
  +f(el(50,27,39,9),'#4aa84a',{s:.5})+f(el(50,27,32,5.5),'#1f4a35',{k:0,s:.3})
  +knuell(36,16,14)+knuell(52,21,9)
  // Zeichnung im Papier
  +l('M29 15l5-6 5 6v6h-10z','#e4574a',1.8)
  +f('M57 26Q55 2 68 1L71 6Q65 12 68 25Z','#ffd23f',{s:.5,lw:1.7})
  +f('M11 27C11 33 17 36 50 36S89 33 89 27L87 36C85 42 70 43 50 43S15 42 13 36Z','#5cb85c',{s:.6})
  +f('M67 4Q84 4 90 20Q95 34 89 52Q82 40 82 28Q80 14 66 10Z','#ffd23f',{s:.6,lw:1.7,i:l('M72 7q12 6 14 20t2 20','#c99318',1.4,.8)})+f('M68 6Q78 14 73 34Q66 22 62 9Z','#ffe57a',{s:.4,lw:1.6})+f(rr(62,0,8,7,2),'#8f6a2a',{s:.2,lw:1.3}))},
ballkiste(){const b='#5b8def';
 const rad_=x=>kugel(x,85,8,'#4b4560')+kugel(x,85,3,ST,{lw:1});
 return fert([el(51,91,44,5)],
  kugel(50,16,15,'#ffd23f',{i:l('M36 12q14 11 28 0M37 24q13-10 26 0','#fffaf0',3)})+korbball(73,30,18)+fussball(28,30,18)
  +rad_(21)+rad_(79)
  +f('M7 44H93L88 80Q87 84 82 84H18Q13 84 12 80Z',b,{s:1.3,i:[26,42,58,74].map(x=>f(rr(x-4.5,56,9,22,4.5),'#3a62b8',{s:.4,lw:1.4,li:.2})).join('')})
  +f(rr(3,39,94,13,5),'#a9c8ff',{s:.8,i:l('M9 43h82','#ffffff',1.8,.8)})+schraube(9,46,2.2)+schraube(91,46,2.2)
  // Stern-Aufkleber
  +`<g transform="rotate(-10 50 46)">${f(stern(50,46,9),'#ffd23f',{s:.3,lw:1.4})}</g>`)},
waschmaschine(){const w='#e9edf6';let locher='';for(let i=0;i<10;i++){const a=i*.628;locher+=p(el(50+13*Math.cos(a),61+12*Math.sin(a),1.3),'#3f7f9a',.5)}
 return fert([el(52,91,44,6)],
  f(rr(14,85,13,8,3),EI,{s:.3,lw:1.5})+f(rr(73,85,13,8,3),EI,{s:.3,lw:1.5})
  +f('M12 16L17 3H83L88 16Z','#f4f6fc',{s:.6,i:l('M22 7h56','#c3cbdc',1.4)})
  +f(rr(10,15,80,73,7),w,{v:lg('#ffffff','#bfc8dc',.55,1),s:1.3})
  +l('M11 36H89',lin(w),2)+l('M12 38.5H88','#ffffff',1.4,.9)
  +f(rr(16,20,26,11,3),'#a9c8ff',{s:.4,lw:1.6,i:l('M19 25.5h20',dkl('#a9c8ff',.35),1.6,.8)+l('M29 21v9',dkl('#a9c8ff',.35),1.2,.7)})
  +kugel(57,26,5.5,'#ffd23f')+l('M57 21.5v4',lin('#ffd23f'),1.6)+kugel(73,26,4,'#e4574a')+kugel(83,26,2.6,'#6cc24a',{lw:1})
  +f(el(50,61,27,25.5),ST,{v:metall(),s:.6})+f(el(50,61,20,19),'#3f7f9a',{v:lg('#2f5f80','#8fd8f0',0,1),s:.8,i:locher
   +p('M26 66q8-8 16-1t16-1 16 0V84H26Z','#5cc0e4',.85)
   +f('M33 68q4-12 16-8t18-2q2 16-6 20H38Z','#f2a0bd',{k:0,s:.5,i:l('M36 70q10 6 26-4','#c9607f',1.6,.7)})
   +`<g transform="rotate(24 56 56)">${f('M50 46h10v11l8 4q3 8-5 8l-13-7z','#ffd23f',{s:.4,lw:1.5,i:p('M50 46h10v4H50z','#e4574a')})}</g>`})
  +l('M34 56q2-9 12-12','#ffffff',3.6,.85)+l('M65 70q-3 5-8 7','#ffffff',2,.6)
  +[[38,66,2.4],[44,50,1.8],[62,52,1.4]].map(([x,y,r])=>l(el(x,y,r),'#ffffff',1.2)).join('')
  +f(rr(73,52,8,19,4),'#c3cbdc',{s:.4,lw:1.6}))},
waeschekorb(){const h='#d9a066';let flecht='';
 for(let r=0;r<4;r++)for(let i=0;i<10;i++){const x=9+i*9+(r%2)*4.5,y=51+r*10;flecht+=f(rr(x,y,8,8.6,3),r%2^i%2?h:hell(h,.18),{s:.35,lw:1,li:.6})}
 return fert([el(51,91,44,6)],
  f(el(50,45,45,10),dkl(h,.45),{s:.5})
  +f('M12 46C6 24 22 18 34 26C40 10 58 12 62 22C76 12 90 26 88 46Z','#f7f4ec',{s:1,i:l('M18 34q8-4 14 2M70 24q8 4 10 12','#b9b4c7',1.6,.7)})
  +f('M29 46C24 28 34 16 48 18Q60 18 62 30Q54 36 56 46Z','#5b8def',{s:.9,i:l('M36 24q10-4 18 2M36 32q8 4 16 0',hell('#5b8def',.45),2,.8)})
  +f('M60 46C56 30 62 20 72 20L84 25Q92 34 86 46Z','#e4574a',{s:.9,i:l('M62 30q12-6 28 4M60 39q14-6 28 2','#fdf0cf',3)})
  +f('M9 46H91L85 87Q84 91 79 91H21Q16 91 15 87Z',dkl(h,.25),{s:.3,i:flecht})
  +[24,42,60,77].map(x=>l(`M${x} 50L${n(50+(x-50)*.88)} 89`,lin(h),2.8)+l(`M${x-.8} 50L${n(49.2+(x-50)*.88)} 89`,hell(h,.3),1)).join('')
  +f(rr(4,40,92,12,6),'#f0c184',{s:.8,i:Array.from({length:12},(_,i)=>l(`M${9+i*7.6} 52l7-12`,'#b97f48',2.2,.75)).join('')})
  +f(rr(38,55,24,10,5),'#8f5429',{s:.4,lw:1.6,i:p(rr(42,57.5,16,5,2.5),'#3a2030')})
  // Ringelsocke über dem Rand
  +f('M13 36Q19 33 24 37L23 58Q30 62 28 69Q22 74 16 68Q12 64 13 58Z','#6cc24a',{s:.5,lw:1.7,i:p('M10 44h18v5H10zM10 53h18v5H10z','#fdf0cf')}))},
waeschestaender(){const me='#c3c8da';
 const klammer=(x,y,c,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${f(rr(-3.5,-9,7,17,2.5),c,{s:.4,lw:1.4})}${l('M-3-2h6',lin(ST),1.8)}</g>`;
 return fert([el(50,90,45,5)],
  ro('M24 20L78 87',dkl(me,.25),4)+ro('M76 20L22 87',dkl(me,.25),4)+ro('M14 24L68 87M86 24L32 87',me,4.6)+kugel(50,66,3.5,EI)
  +[[68,88],[32,88],[78,87],[22,87]].map(([x,y])=>f(rr(x-5,y-2,10,6,3),EI,{s:.2,lw:1.4})).join('')
  +ro('M6 4L2 13M94 4L98 13',me,4)+ro('M4 13H96',me,4.2)
  // T-Shirt, Handtuch, Socke
  +f('M11 14H37L49 27L42 35L38 31V59Q31 62 24 59T10 59V31L6 35L-1 27Z','#e4574a',{s:1,i:l('M17 14q7 9 14 0',dkl('#e4574a',.4),2.4)+l('M14 31v24M35 33l-1 22',dkl('#e4574a',.35),1.5,.5)+f(stern(24,38,9),'#ffd23f',{s:.3,lw:1.2})})
  +f('M50 13H72V52Q66 55 61 52T50 53Z','#8fd6cf',{s:.9,i:p('M50 33h22v7H50z','#ffffff',.9)+p('M50 43h22v3H50z','#3aa6a0')+l('M56 16v14M65 18v12',dkl('#8fd6cf',.3),1.4,.6)})
  +l('M53 56v4M58 55v5M63 55v4M68 55v5',lin('#8fd6cf'),1.6)
  +f('M77 13H91V39Q91 50 80 53Q73 57 69 52Q67 46 74 43L77 40Z','#ffd23f',{s:.8,i:p('M75 20h18v6H75zM75 30h18v5H75z','#3aa6a0')+p(el(72,52,5,5),'#e4574a')})
  +klammer(15,13,'#5b8def')+klammer(33,13,'#5b8def')+klammer(52,12,'#e4574a',-6)+klammer(69,12,'#e4574a',5)+klammer(84,12,'#6cc24a'))},
staffelei(){const bild=rr(14,9,72,54,3);
 return fert([el(50,91,42,5)],
  ro('M50 20V84',dkl(HD,.15),6)
  +holz('M39 -8H47L17 91H8Z',HO,8,-8,39,99,{quer:1,s:.5})+holz('M53 -8H61L92 91H83Z',HO,53,-8,39,99,{quer:1,s:.5})
  +holz(rr(44,-11,12,22,4),HD,44,-11,12,22,{quer:1,s:.5})+schraube(50,-4,3)
  +f(bild,'#fffbe8',{s:.8,i:f(rr(19,14,62,44,1),'#a9dcf0',{k:0,s:.01,i:f('M19 48q14-16 30-4q14-16 32-2v20H19Z','#6cc24a',{s:.6,lw:1.3,i:l('M24 52q8-6 16-2M54 50q8-6 18-2','#3f8a3a',1.8,.6)})
    +kugel(68,25,8,'#ffd23f',{k:0})+l('M68 12v3M55 25h3M59 16l2 2M77 16l-2 2M80 26h-3','#eaa728',2.2)
    +f('M31 49V37H47V49Z','#f7e3b4',{s:.4,lw:1.3})+f('M28 38L39 27L50 38Z','#e4574a',{s:.4,lw:1.3})+p(rr(36,41,6,8,1),'#8f5429')
    +p('M24 22q2-5 8-3q3-5 9-1q6 0 4 5H25Z','#ffffff')})})
  +[[17,12],[83,12]].map(([x,y])=>kugel(x,y,2.6,'#e4574a',{lw:1})).join('')
  +holz(rr(7,62,86,11,3),HD,7,62,86,11,{s:.7,i:l('M12 65h76',hell(HD,.35),1.6,.7)})
  // Pinsel, Farbtöpfe und ein Klecks
  +[[20,'#e4574a'],[33,'#ffd23f'],[46,'#5b8def']].map(([x,c])=>f(rr(x-5,55,10,9,2),'#e8ecf5',{s:.3,lw:1.4})+f(el(x,55,5,2.4),c,{s:.2,lw:1.1})).join('')
  +ro('M57 60L78 55',"#f2a0bd",3.4)+f('M77 52L84 52Q90 53 87 57L79 59Z','#5b8def',{s:.3,lw:1.3})+f(rr(75,52,5,7.5,1),ST,{v:metall(),s:.2,lw:1})
  +f('M62 71Q70 68 74 72Q73 75 71 75V81Q68 84 66 80V75Q60 75 62 71Z','#5b8def',{s:.3,lw:1.3}))},
naehmaschine(){const t='#3aa6a0';
 return fert([el(51,91,46,6)],
  holz(rr(11,64,10,28,3),HD,11,64,10,28,{quer:1,s:.5})+holz(rr(80,64,10,28,3),HD,80,64,10,28,{quer:1,s:.5})
  +holz('M10 52H90L96 63H4Z',HO,4,52,92,11,{s:.5})+holz(rr(4,62,92,12,3),HD,4,62,92,12,{s:.6})+kugel(62,68,2.8,MS)
  // Garnrolle
  +l('M45 14V-1',lin(ST),3)+f(rr(38,0,15,13,2),'#f2a0bd',{s:.4,lw:1.6,i:l('M38 3h15M38 6h15M38 9h15','#c9607f',1.1,.8)})+f(rr(35,-3,21,5,2),HO,{s:.3,lw:1.4})+f(rr(35,11,21,5,2),HO,{s:.3,lw:1.4})
  +f('M14 24Q14 15 25 15H74Q87 15 87 28V57H64V37H34V47H16Q14 47 14 43Z',t,{s:1.4,v:lg(hell(t,.3),dkl(t,.22),.3,1),i:l('M20 21H72',hell(t,.7),3,.85)+l('M38 30q6-4 12 0t12 0',"#ffd23f",1.8)+[0,1,2].map(i=>p(el(70+i*5,48,1.4),'#ffd23f')).join('')})
  +f(rr(13,52,77,9,4),'#8fd6cf',{s:.5})
  +kugel(75,27,7,'#fffbe8')+l('M75 27l3-4',lin(t),1.6)
  +f(rr(86,23,11,22,4),'#ffd23f',{s:.6,i:l('M87 29h9M87 34h9M87 39h9','#b9871f',1.5,.8)})
  +f(rr(20,46,9,5,1),ST,{v:metall(),s:.2,lw:1.2})+l('M24 50V57',lin(ST),3)+l('M24 50V56','#e8ecf5',1.2)
  +l('M46 9Q28 14 26 28L24 50','#e86a96',2)
  // Stoff mit Tupfen läuft unter der Nadel
  +f('M2 58Q14 50 38 57L42 62Q41 76 43 82Q33 88 25 81Q15 90 3 83Q6 72 2 58Z','#e4574a',{s:.9,i:[[11,66],[24,63],[36,70],[18,76],[32,80],[8,80]].map(([x,y])=>p(el(x,y,3),'#fffbe8')).join('')+l('M5 60Q18 55 39 61','#fffbe8',1.4).replace('/>',' stroke-dasharray="3 3"/>')})
  // Nadelkissen-Tomate
  +l('M72 48L68 41M78 48L82 40M75 48V39',lin(ST),1.6)+kugel(68,41,2.4,'#ffd23f',{lw:1})+kugel(82,40,2.4,'#5b8def',{lw:1})+kugel(75,39,2.4,'#fffbe8',{lw:1})
  +kugel(75,52,7.5,'#e4574a')+f('M69 46l6 3 6-3-4 5h-4z','#6cc24a',{s:.2,lw:1}))},
sitzsack(){const c='#7a5bd0';
 return fert([el(51,90,48,7)],
  f('M27 14L17 -1Q27 4 33 1Q38 6 45 -1L42 15Z','#5f45ab',{s:.5})
  +f('M24 13C34 7 46 8 51 17C56 34 70 39 82 42C96 47 97 62 96 72C96 89 82 91 60 90H26C6 90 3 80 4 66C5 44 8 24 24 13Z',c,{v:rg([[0,'#b79cf2'],[.55,c],[1,'#4a3394']],.34,.3,.85),s:1.5,i:l('M31 13C16 32 14 66 25 90M30 14C38 36 34 70 52 90M50 68C68 76 82 72 96 64','#4a3394',2,.7)+l('M34 13C19 32 17 66 28 90M33 14C41 36 37 70 55 90',hell(c,.5),1.4,.6)})
  // Sitzmulde
  +f('M42 25C50 38 60 44 76 45C92 48 94 60 82 67C68 74 50 68 43 57C37 46 37 33 42 25Z','#a78ce8',{v:rg([[0,'#8566cc'],[.6,'#a78ce8'],[1,'#c9b2fa']],.55,.45,.6),s:.8,i:l('M50 52q10 10 24 8M56 44q4 6 12 8',dkl(c,.3),1.8,.55)})
  +f(rr(29,8,18,8,3),'#ffd23f',{s:.3,lw:1.6})
  +l('M14 40Q17 28 25 21','#ffffff',4,.5)
  // Flicken
  +`<g transform="rotate(9 76 78)">${f(rr(66,70,21,17,3),'#ffd23f',{s:.4,lw:1.6,i:l(rr(69,73,15,11,1),'#8f6a1f',1.3).replace('/>',' stroke-dasharray="3 2.5"/>')})}</g>`
  // aufgeschlagenes Buch
  +`<g transform="translate(20 62) rotate(-12)">${f('M-13-7Q-6-11 0-6Q6-11 13-7V10Q6 6 0 11Q-6 6-13 10Z','#e4574a',{s:.4,lw:1.6})}${f('M-11-8Q-5-11 0-6Q5-11 11-8V7Q5 4 0 8Q-5 4-11 7Z','#fffaf0',{s:.3,lw:1.2,i:l('M0-6V8M-8-4l5 1M-8 0l5 1M3-3l5-1M3 1l5-1','#a9a4b8',1.1)})}</g>`)},
haengesessel(){const k='#e8b878';let flecht='',rand='';
 for(let i=-6;i<12;i++)flecht+=`M${i*10} 8L${i*10+60} 82M${i*10+60} 8L${i*10} 82`;
 for(let i=0;i<34;i++){const a=i*Math.PI/17;rand+=`M${n(46+31*Math.cos(a-.09))} ${n(46+33*Math.sin(a-.09))}L${n(46+36*Math.cos(a+.09))} ${n(46+37*Math.sin(a+.09))}`}
 return fert([el(54,91,42,5)],
  ro('M20 88H84M84 88C104 28 92 -9 62 -8Q47 -8 46 7',EI,6)+f(rr(12,84,20,9,4),EI,{s:.4,lw:1.6})+f(rr(74,83,20,10,4),EI,{s:.4,lw:1.6})
  +l(el(46,7,3.6,4),ST,3)+ro('M46 9L44 15',"#8f5429",3,0)
  +f(el(46,46,37,38),k,{v:rg([[0,hell(k,.35)],[1,dkl(k,.25)]],.35,.3,.85),s:1,i:l(rand,'#a8703c',2)})
  +f(el(46,47,28,30),'#7d4d2c',{v:rg([[0,'#b9813f'],[1,'#5a3420']],.45,.6,.65),s:.9,i:l(flecht,'#d9a466',1.6,.6)})
  +l(el(46,47,29.5,31.5),'#f4d29c',3.5)
  // Sitzpolster und Kissen
  +f('M16 58Q46 45 76 58Q76 79 46 79T16 58Z','#3aa6a0',{s:1,i:l('M20 62Q46 74 72 62','#fdf0cf',1.6,.9).replace('/>',' stroke-dasharray="4 3"/>')+[32,46,60].map(x=>kugel(x,73,2.2,'#2b8883',{lw:1})).join('')})
  +`<g transform="rotate(-12 38 48)">${f('M27 38Q38 42 50 38Q46 49 50 61Q38 57 26 61Q30 49 27 38Z','#ffd23f',{s:.8,i:l('M24 45h30M24 54h30','#e4574a',2.6)})}</g>`
  // Plüschhase
  +`<g transform="translate(60 53)">${f('M-6-5Q-12-24-4-22Q0-18-1-6ZM2-6Q4-24 11-20Q13-14 7-4Z','#f4ede0',{s:.3,lw:1.4})}${f(el(1,3,10,9),'#f4ede0',{s:.5,lw:1.6})}${auge(-3,1,1.9)}${auge(5,1,1.9)}${p(el(1,6,1.8,1.3),'#e86a96')}</g>`)},
kaufladen(){const h=HO,rot='#e4574a',w='#fffaf0';
 let dach='';for(let i=0;i<6;i++){const a=14+i*12,b=2+i*16;dach+=p(`M${a} -8H${a+12}L${b+16} 20H${b}Z`,i%2?w:rot)}
 let zacken='';for(let i=0;i<6;i++){const b=2+i*16;zacken+=f(`M${b} 19H${b+16}V23Q${b+8} 33 ${b} 23Z`,i%2?w:rot,{s:.4,lw:1.6})}
 const apfel=(x,y,c)=>kugel(x,y,6.5,c,{lw:1.5})+l(`M${x} ${y-5}q0-4 3-5`,'#6a3f22',1.6);
 const glas_=(x,c)=>f(rr(x,29,13,15,3),'#dff1f8',{s:.3,lw:1.4,i:[[3,39],[9,40],[6,35]].map(([a,b])=>p(el(x+a,b,2.8),c)).join('')})+f(rr(x+1,26,11,5,2),HD,{s:.2,lw:1.2});
 return fert([el(51,91,47,6)],
  f(rr(14,20,72,42,2),'#f7dcb8',{s:.5,i:p('M14 20h72v14H14z','#b97f48',.35)})
  +holz(rr(14,43,72,5,1),HD,14,43,72,5,{s:.3,lw:1.4})+glas_(20,'#5b8def')+glas_(36,'#e86a96')
  +f('M54 43Q52 34 58 33H68Q74 34 72 43Z','#f0c184',{s:.4,lw:1.4,i:l('M58 35l3 4M64 35l3 4','#b97f48',1.5)})
  +holz(rr(8,20,8,42,2),HD,8,20,8,42,{quer:1,s:.4})+holz(rr(84,20,8,42,2),HD,84,20,8,42,{quer:1,s:.4})
  +apfel(22,56,rot)+apfel(34,57,rot)+apfel(28,49,rot)+apfel(66,57,'#6cc24a')+apfel(78,56,'#6cc24a')+apfel(72,49,'#6cc24a')
  // Waage
  +f('M41 52H59L57 56H43Z',ST,{v:metall(),s:.3,lw:1.3})+f(rr(46,55,8,7,1),'#5b8def',{s:.3,lw:1.3})+f(el(50,50,6,3),'#ffd23f',{s:.2,lw:1.2})
  +holz('M6 60H94L97 67H3Z',hell(h,.2),3,60,94,7,{s:.4})+holz(rr(5,66,90,25,4),h,5,66,90,25,{s:1,i:l('M35 66v25M65 66v25',lin(h),1.8)})
  +f(stern(50,78.5,9),'#ffd23f',{s:.35,lw:1.4})+kugel(20,78,3,MS)+kugel(80,78,3,MS)
  +f('M14 -8H86L98 20H2Z',rot,{s:.6,i:dach})+zacken+f(rr(12,-11,76,6,3),'#ff9080',{s:.4,lw:1.6}))},
schaukelpferd(){const c='#d99a5e',m='#ffd23f',b='#5b8def';
 const bein=(d,x,y,w,h,k)=>holz(d,k,x,y,w,h,{quer:1,s:.6});
 return fert([el(50,92,45,4)],
  `<g transform="translate(2.5 2) scale(.95)">`+ro('M17 48C-1 46 -2 62 8 74',m,9,0)+ro('M18 50C8 56 8 66 16 72',dkl(m,.1),6,0)+l('M14 49C3 50 2 62 8 70',hell(m,.6),1.6)
  +ro('M7 72Q48 96 93 72',dkl(b,.3),5,0)
  +bein('M28 56L38 58L31 85H20Z',20,56,18,29,dkl(c,.25))+bein('M62 58L70 55L82 83L72 86Z',62,55,20,31,dkl(c,.25))
  // Körper, Hals und Kopf
  +holz('M12 50C10 38 24 37 36 42Q48 45 56 36L62 16Q65 4 76 6L78 -5L86 7C92 12 95 22 99 28Q102 37 92 38Q84 38 78 34C78 44 80 54 74 60C62 68 30 68 20 64C12 62 12 56 12 50Z',c,10,-5,92,72,{s:1.2})
  +f('M88 24Q99 26 99 32Q99 38 91 38Q84 36 84 31Q84 26 88 24Z','#f2cfa4',{k:0,s:.3})+p(el(93,30,1.7,2),'#5a3420')+l('M86 34q4 3 8 1',lin(c),1.6)
  +f('M75 4C58-2 52 8 53 16C45 20 46 28 50 30C43 36 46 46 54 45C61 42 60 34 58 32C66 28 65 20 63 18C70 14 76 12 75 4Z',m,{s:.8,i:l('M70 5Q58 8 56 18M58 20Q48 28 52 34M57 34Q50 40 53 43','#c98a1f',1.6,.8)})
  +auge(81,17,3.4)+p(el(83,25,3.6,2.4),'#ff8a78',.65)
  +bein('M19 58Q26 66 33 63L27 87H15Z',15,58,19,29,c)+bein('M59 63Q68 66 75 58L86 85L75 88Z',59,58,27,30,c)
  +l('M76 30L94 24M93 25L92 37','#e4574a',3.4)+l('M93 26Q70 26 58 40','#e4574a',2.2)+kugel(92,26,3,MS,{lw:1})
  // Satteldecke und Sattel
  +f('M24 41Q38 46 54 40L57 58Q40 68 23 58Z','#e4574a',{s:.8,i:l('M24 53q16 8 32-1','#ffd23f',3)+[30,40,50].map(x=>p(el(x,x==40?49:48,2),'#fffaf0')).join('')})
  +f('M27 41Q27 32 33 33Q40 39 46 35Q51 32 53 40Q40 47 27 41Z','#8f5429',{s:.5,lw:1.7})
  +[[21,81],[79,81]].map(([x,y])=>kugel(x,y,3,MS,{lw:1.2})).join('')
  +ro('M4 73Q48 104 96 73',b,6.5)+kugel(4,73,4.4,b)+kugel(96,73,4.4,b)+'</g>')},
planschbecken(){const fa=['#ffd23f','#6cc24a','#5b8def','#e4574a','#ffd23f','#6cc24a','#5b8def','#f2a0bd'],was='#7fd3f0';
 let ringe='';fa.forEach((c,i)=>{const a=i*Math.PI/4,b=a+Math.PI/4,q=(w,rx,ry)=>`${n(50+rx*Math.cos(w))} ${n(50+ry*Math.sin(w))}`;
  ringe+=f(`M${q(a,47,42)}A47 42 0 0 1 ${q(b,47,42)}L${q(b,32,28)}A32 28 0 0 0 ${q(a,32,28)}Z`,c,{s:.8,v:lg(hell(c,.3),dkl(c,.15),.5,1)})});
 return fert([el(52,53,47,42)],
  ringe+l(el(50,50,39.5,35),'#ffffff',3,.45)+l('M14 38Q20 18 42 11','#ffffff',4,.9)+l('M66 87Q80 80 86 68','#ffffff',2.6,.6)
  +f(el(50,50,32,28),was,{v:lg('#3fa9d8','#b9ecfa',.4,1),s:1.2,li:.3,i:l('M26 40q5-4 10 0t10 0M54 70q5-4 10 0t8-1M24 62q4-3 8 0','#ffffff',2.4,.9)})
  // Schiffchen
  +f('M37 53H70L63 65H46Z','#fffaf0',{s:.5,lw:1.7,i:p('M36 58h36v3H36z','#e4574a')})+l('M53 53V32',lin(HO),3)+f('M55 33L68 50H55Z','#fffaf0',{s:.3,lw:1.5})+f('M51 36V50H40Z','#e4574a',{s:.3,lw:1.5})+f('M53 32l9 3-9 3z','#ffd23f',{s:.1,lw:1})
  +l('M33 67q10 4 22 3','#ffffff',2,.8)
  // Quietscheente
  +`<g transform="translate(66 34) scale(.9)">${f('M-10-1Q-9 9 2 9Q12 9 12-2L7 1Q6-2 3-2Q7-6 6-9Q4-15-2-14Q-8-12-6-6Q-6-2-10-1Z','#ffd23f',{s:.5,lw:1.5})}${f('M-7-9l-7 1 6 4z','#f2872f',{s:.1,lw:1.1})}${auge(-2,-8,1.6)}</g>`
  // Ventil
  +f(el(50,89,4,3),'#fffaf0',{s:.2,lw:1.3}),1)},
huehnerstall(){const h='#e8b878',rot='#e4574a';
 let ziegel='';for(let r=0;r<4;r++)for(let i=0;i<9;i++)ziegel+=l(`M${i*13+(r%2)*6.5-4} ${9+r*8}q6.5 7 13 0`,dkl(rot,.4),1.6,.75);
 return fert([el(52,91,44,5)],
  holz(rr(14,72,9,20,2),HD,14,72,9,20,{quer:1,s:.4})+holz(rr(77,72,9,20,2),HD,77,72,9,20,{quer:1,s:.4})
  +holz(rr(10,30,80,49,3),h,10,30,80,49,{quer:1,s:1,i:p('M10 34h80v7H10z',dkl(HD,.2),.4)+l('M23 30v49M36 30v49M51 30v49M66 30v49M80 30v49',dkl(h,.45),1.4,.7)})
  +holz(rr(8,74,84,7,2),HD,8,74,84,7,{s:.4})
  // Tür mit Henne
  +f('M19 76V55Q19 40 34 40T49 55V76Z',HD,{s:.6})+p('M23 76V56Q23 44 34 44T45 56V76Z','#2f1d2c')
  +f('M25 76Q22 66 28 62Q25 46 35 47Q45 47 42 58Q48 66 42 76Z','#f7f4ec',{s:.6,lw:1.6,i:l('M29 68q5 4 10-1','#c3bccc',1.4)})+f('M30 49q-2-7 3-5q2-5 5-1q5-1 2 6z',rot,{s:.2,lw:1.2})+auge(32,55,1.8)+auge(39,55,1.8)+f('M33 58h6l-3 6z','#f2a22f',{s:.1,lw:1.1})
  +p('M19 76h30l-3-4H22z','#f2cf6a')
  // Fenster mit Blumenkasten
  +f(rr(57,45,26,20,2),'#fffaf0',{s:.3,lw:1.7})+f(rr(60,48,20,14,1),'#8fd0ec',{s:.4,lw:1.2,i:l('M63 60l9-11','#ffffff',2.4,.8)})+l('M70 48v14M60 55h20','#fffaf0',2.4)
  +[[60,66,'#f2a0bd'],[68,65,'#ffd23f'],[76,66,'#f2a0bd'],[81,65,'#ffd23f']].map(([x,y,c])=>kugel(x,y,3.6,c,{lw:1.1})).join('')+f(rr(55,66,30,7,2),'#5b9a4a',{s:.3,lw:1.5})
  // Hühnerleiter
  +holz('M24 76H46L36 92H9Z',HO,9,76,37,16,{s:.4})+l('M21 80h21M17 84h22M13 88h23',lin(HO),2.8)+l('M21 79h21M17 83h22M13 87h23',hell(HO,.35),1.2)
  // Dach
  +f('M1 35L18 3H82L99 35Q50 31 1 35Z',rot,{s:1.2,i:ziegel})+f(rr(13,-3,74,10,5),'#ff9080',{s:.5,i:l('M20 -.5h56','#ffd0c4',1.6,.8)})
  // Ei im Stroh
  +f('M57 89q0-11 7-11t7 11q-7 4-14 0z','#fff1dc',{s:.4,lw:1.5})+l('M52 91l12-4 11 5M55 86l8 5 14-3',lin('#e2ae48'),3.6)+l('M52 91l12-4 11 5M55 86l8 5 14-3','#f2cf6a',1.8))},
huhn(){const w='#f7f5ef',rot='#e4574a',o='#f2992f';
 const fuss=x=>ro(`M${x} 74V88M${x} 88h10M${x} 88l-6 3M${x} 88l5 4`,o,3.4,0);
 return fert([el(50,91,34,5)],
  `<g transform="translate(4 1) scale(.95)">`+fuss(43)+fuss(59)
  // Schwanz
  +[[-52,'#d9d5df'],[-28,w],[-6,'#e8e4ea']].map(([a,c])=>`<g transform="translate(22 50) rotate(${a})">${f('M-7 4Q-13-24 0-34Q13-24 7 4Z',c,{s:.6,lw:1.8,i:l('M0 0V-26','#b9b4c7',1.4)})}</g>`).join('')
  +f('M8 42Q18 36 30 42Q44 50 54 38Q58 32 60 20Q64 6 77 6Q91 8 91 24Q92 36 90 48Q90 78 52 80C20 82 4 66 8 42Z',w,{v:rg([[0,'#ffffff'],[.6,w],[1,'#c4bdd2']],.55,.3,.8),s:1.4,i:l('M66 46q4 4 8 1M70 56q4 4 8 1M62 58q4 4 8 1M66 68q4 4 8 1','#b9b4c7',1.6,.7)})
  +f('M24 50Q42 40 62 50Q63 58 56 59Q57 66 48 66Q46 72 36 68Q24 64 24 50Z','#f0c184',{s:.9,i:l('M32 54q10 4 22 0M34 61q8 3 16 0','#b9793f',1.8,.75)})
  +f('M66 9Q60-4 70-1Q71-11 79-6Q86-10 87-1Q95 1 86 11Q76 5 66 9Z',rot,{s:.5,lw:1.8})
  +f('M88 19L102 25L88 31Z','#ffd23f',{s:.3,lw:1.6,i:l('M88 25h11','#c9891f',1.3)})+f('M85 31Q94 34 91 42Q89 47 85 42Q82 36 85 31Z',rot,{s:.3,lw:1.5})
  +auge(79,20,3.8)+p(el(75,29,4.4,3),'#ff8a78',.6)
  // Küken
  +`<g transform="translate(83 77)">${l('M-3 9v5M4 9v5',lin(o),2.4)}${kugel(0,4,9,'#ffd23f')}${kugel(3,-6,7,'#ffd23f')}${auge(5,-7,1.6)}${f('M9-6l6 2-6 3z',o,{s:.1,lw:1})}</g>`+'</g>')},
schaf(){const wo='#f7f1e6',k='#6d6480';
 const bein=(x,y,c)=>f(rr(x-5,62,10,y-62,4),c,{s:.4,lw:1.6})+f(rr(x-5.5,y-6,11,7,2.5),'#2f2840',{s:.2,lw:1.4});
 const wolke=(m,c,o={})=>{let d='';m.forEach(([x,y],i)=>{const[a,b]=m[(i+1)%m.length],r=n(Math.hypot(a-x,b-y)*.62);d+=`${i?'':`M${x} ${y}`}A${r} ${r} 0 0 1 ${a} ${b}`});return f(d+'Z',c,o)};
 const locke=(x,y,s=1)=>l(`M${x} ${y}a${5*s} ${5*s} 0 1 0 ${9*s} ${-2*s}a${3*s} ${3*s} 0 1 0 ${-4*s} ${1*s}`,'#c4b8ac',1.6,.85);
 return fert([el(48,91,40,5)],
  `<g transform="translate(0 4.5) scale(.95)">`+bein(31,87,dkl(k,.25))+bein(65,87,dkl(k,.25))+bein(21,92,k)+bein(55,92,k)
  +wolke([[11,62],[4,48],[10,34],[20,24],[34,16],[50,19],[62,28],[70,44],[70,62],[58,72],[42,75],[26,72]],wo,{v:rg([[0,'#ffffff'],[.6,wo],[1,'#cbbfb4']],.4,.25,.85),s:1.4,i:locke(14,44)+locke(30,30,1.1)+locke(26,57)+locke(44,44,.9)+locke(40,64)+locke(52,28,.8)})
  +f('M59 34Q44 29 43 38Q47 46 62 42Z',k,{s:.4,lw:1.7,i:p('M57 36Q47 34 47 38Q50 42 58 40Z','#e8a0b0')})+f('M88 34Q103 29 104 38Q100 46 85 42Z',k,{s:.4,lw:1.7,i:p('M90 36Q100 34 100 38Q97 42 89 40Z','#e8a0b0')})
  +f('M57 36Q58 24 74 24T91 36Q93 52 84 64Q74 72 64 64Q55 52 57 36Z',k,{v:rg([[0,'#8f86a8'],[1,'#544a68']],.4,.3,.8),s:1})
  +wolke([[59,31],[61,20],[72,15],[84,19],[89,31],[81,30],[74,34],[66,30]],wo,{s:.6,i:locke(70,24,.6)})
  +auge(66,43,3.8)+auge(82,43,3.8)+p(el(62,52,3.6,2.4),'#f2a0bd',.8)+p(el(86,52,3.6,2.4),'#f2a0bd',.8)+f('M70 52q4-3 8 0l-4 5z','#f2a0bd',{s:.1,lw:1.1})+l('M74 57v3M68 59q3 4 6 1q3 3 6-1','#2a1a30',1.6)
  // Halsband mit Glöckchen
  +ro('M63 66Q74 73 85 66','#e4574a',3.4,0)+f('M70 72h8l2 8H68Z','#ffd23f',{s:.3,lw:1.4})+kugel(74,81,2,HD,{lw:1})
  // Gänseblümchen
  +`<g transform="translate(94 82)">${l('M0 0Q-2 5 1 10','#4f9a4a',2.6)}${[0,1,2,3,4,5].map(i=>`<g transform="rotate(${i*60})">${f(el(0,-5,2.6,4),'#fffaf0',{s:.1,lw:1})}</g>`).join('')}${kugel(0,0,3,'#ffd23f',{lw:1})}</g>`+'</g>')},
kuh(){const w='#f7f5ef',sch='#34283f',ro_='#f2a0bd';
 const bein=(x,y,c)=>f(rr(x,54,16,y-54,5),c,{s:.6,lw:1.8})+f(rr(x-.5,y-10,17,11,3),'#4b4560',{s:.4,lw:1.6,i:l(`M${x+8} ${y-7}v7`,'#2a1a30',1.4)});
 return fert([el(104,91,90,6)],
  `<g transform="translate(0 -1.5)">`+ro('M184 30C199 34 196 52 193 64',w,4.6)+f('M193 58Q204 70 194 82Q184 72 193 58Z',sch,{s:.5,lw:1.6})
  +bein(86,86,'#d5d0dc')+bein(156,86,'#d5d0dc')
  +f('M124 66Q140 58 158 66Q160 82 141 82T124 66Z',ro_,{s:.6})+f(rr(130,78,6,9,3),ro_,{s:.2,lw:1.4})+f(rr(146,78,6,9,3),ro_,{s:.2,lw:1.4})
  +f('M54 32Q58 17 82 18Q120 24 164 16Q190 14 190 40V54Q188 74 166 73H82Q58 74 54 52Z',w,{v:lg('#ffffff','#ded9e4',.25,1),s:1.4,i:p('M94 14Q112 12 130 18Q140 36 122 44Q108 52 100 40Q86 40 90 28Q90 20 94 14ZM164 76Q152 58 162 46Q172 34 184 42L196 38V76ZM76 74Q74 62 86 60Q98 62 96 74Z',sch)})
  +bein(66,93,w)+bein(168,93,w)
  // Kopf
  +f('M31 9Q18 6 22-7Q28-2 40 3Z','#f5cf94',{s:.4,lw:1.7})+f('M65 9Q78 6 74-7Q68-2 56 3Z','#f5cf94',{s:.4,lw:1.7})
  +f('M27 14Q4 6 4 20Q10 33 30 26Z',sch,{s:.5,i:p('M22 17Q10 14 10 20Q14 26 24 23Z',ro_)})+f('M69 14Q92 6 92 20Q86 33 66 26Z',sch,{s:.5,i:p('M74 17Q86 14 86 20Q82 26 72 23Z',ro_)})
  +f('M24 18Q26 2 48 2T72 18Q76 36 68 56H28Q20 36 24 18Z',w,{v:rg([[0,'#ffffff'],[.65,w],[1,'#c4bdd2']],.4,.25,.85),s:1.2,i:p('M52 0Q70 2 76 14Q78 34 66 36Q52 36 52 22Q48 10 52 0Z',sch)})
  +f('M40 4q1-10 8-7q7-5 8 6q-8 6-16 1z',w,{s:.3,lw:1.5})
  +auge(36,23,4.4)+kugel(61,23,6,'#ffffff',{lw:1})+auge(61,23.5,4.2)
  +f(el(48,48,26,15),ro_,{v:rg([[0,'#ffd0dc'],[.6,ro_],[1,'#c9708c']],.4,.3,.85),s:1})+p(el(39,44,3.4,4.4),'#a8486a')+p(el(57,44,3.4,4.4),'#a8486a')+l('M38 55q10 6 20 0','#8f3a58',2.4)
  // Halsband mit Glocke
  +ro('M30 62Q48 74 68 62','#e4574a',5.5,0)+f('M42 70h12l4 15H38Z','#ffd23f',{v:gold(),s:.6})+kugel(48,86,3,HD,{lw:1.2})+l('M42 80h12','#9a6420',1.6)
  // Blume im Maul
  +l('M65 53Q76 52 82 46','#4f9a4a',2.8)+[0,1,2,3,4].map(i=>`<g transform="translate(83 44) rotate(${i*72})">${f(el(0,-5,3.4,4.4),'#ffd23f',{s:.1,lw:1.1})}</g>`).join('')+kugel(83,44,3,'#e8812f',{lw:1})
  +`<g transform="translate(112 8)">${f('M-8 8Q-10-2 0-1Q10-2 9 8Z','#5b8def',{s:.3,lw:1.4})}${f('M8 6l12-5-3 9z','#ffd23f',{s:.1,lw:1.2})}${kugel(-4,-4,6,'#5b8def')}${auge(-6,-5,1.6)}${f('M-10-4l-6 2 6 3z','#f2992f',{s:.1,lw:1})}</g>`+'</g>')},
traktor(){const rot='#e4574a',ge='#ffd23f';
 const reifen=(x,y,r,zz)=>{let st='';for(let i=0;i<zz;i++){const a=i*360/zz;st+=`<g transform="translate(${x} ${y}) rotate(${a})">${l(`M-3 ${-r+2}L3 ${-r+7}`,'#8f86a8',4.4)}</g>`}
  return f(el(x,y,r),'#463d5c',{s:1.2,i:st})+f(el(x,y,r*.6),ge,{v:rg([[0,'#ffe98a'],[.6,ge],[1,'#c98f1f']],.35,.3,.8),s:.8})+l(el(x,y,r*.43),'#c98f1f',2)+kugel(x,y,r*.22,rot,{lw:1.4})+[0,1,2,3,4].map(i=>p(el(x+r*.33*Math.cos(i*1.257),y+r*.33*Math.sin(i*1.257),1.5),'#8f6a1f')).join('')};
 return fert([el(104,91,92,6)],
  ro('M148 40V2',EI,8)+f(rr(140,-4,16,10,3),'#4b4560',{s:.4})+[[152,-6,3.4],[163,-7,4.4]].map(([x,y,r])=>kugel(x,y,r,'#e8edf6',{s:.3,lw:1.2})).join('')
  +f('M54 6H114L121 46H54Z','#cdeaf6',{v:lg('#eefaff','#8cc4e0',.6,1),s:.6,i:l('M62 34L84 8M72 40L98 10','#ffffff',4,.7)+f('M70 46V30Q72 24 80 24V46Z','#4b4560',{s:.3,lw:1.4})})
  +ro('M54 8V46M113 8L121 46',EI,5)+l('M100 46L104 30',lin(EI),3.4)+l(el(102,28,9,4),lin(EI),4)+l(el(102,28,9,4),'#8f86a8',1.6)
  +f(rr(46,-6,76,13,5),dkl(rot,.12),{s:.7,i:l('M52-2h62',hell(rot,.5),2,.85)})+f(rr(60,-11,9,7,3),'#ff9a30',{s:.2,lw:1.4})
  +f('M36 48Q36 40 50 40H116L124 34H176Q188 34 188 48V70H36Z',rot,{s:1.4,v:lg(hell(rot,.28),dkl(rot,.2),.2,1),i:l('M128 39h46',hell(rot,.65),3,.85)+l('M124 34v36',dkl(rot,.4),2)+l('M134 47h24M134 54h24M134 61h24',dkl(rot,.45),3.4)+l('M84 56h32',ge,3.4)})
  +f(rr(171,42,15,13,5),'#fff3c0',{v:rg([[0,'#ffffff'],[1,ge]]),s:.3,lw:1.8})+f(rr(180,62,12,12,3),EI,{s:.4})
  +f(rr(90,66,48,9,3),EI,{s:.4,lw:1.7})
  +f('M18 58Q20 22 56 22T94 58L84 60Q80 33 56 33T30 60Z',dkl(rot,.08),{s:.8})
  +reifen(56,60,32,12)+reifen(157,72,20,9)
  // Strohhalm-Büschel und Vögelchen
  +l('M22 84l-12 7M25 86l-6 7M20 82l-14 3','#e2ae48',2.6)
  +`<g transform="translate(166 27)">${l('M-2 5v5M4 5v5',lin('#e8812f'),2)}${f('M-7-1l-10-5 4 9z','#3f6fc9',{s:.2,lw:1.2})}${kugel(0,0,8,'#5b8def')}${auge(3,-2,1.8)}${f('M7-1l6 2-6 3z','#f2992f',{s:.1,lw:1})}</g>`)},
vogelscheuche(){const b='#5b8def',st='#f2cf5a',huete='#c98545';
 const stroh=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${l('M0 0L14-7M0 0L16 0M0 0L13 8M0 0L9-10M0 0L9 10',lin(st),4.6)}${l('M0 0L14-7M0 0L16 0M0 0L13 8M0 0L9-10M0 0L9 10',st,2.4)}</g>`;
 return fert([el(50,91,28,5)],
  holz(rr(45,60,10,32,3),HD,45,60,10,32,{quer:1,s:.5})
  +f('M29 91Q37 82 50 83T71 91Q50 94 29 91Z','#b9854a',{s:.5,lw:1.7})
  +stroh(16,46,180)+stroh(84,46,0)+holz(rr(10,42,80,8,3),HD,10,42,80,8,{s:.4})
  +[37,44,50,57,64].map((x,i)=>l(`M${x} 76l${(i-2)*3} 10`,lin(st),4.6)+l(`M${x} 76l${(i-2)*3} 10`,st,2.4)).join('')
  +f('M14 38L36 36H64L86 38V55L70 54L73 80L64 75L57 81L50 76L43 81L36 75L27 80L30 54L14 55Z',b,{s:1.2,i:l('M22 38v18M78 38v18M38 36v46M62 36v46M27 66h46M14 47h16M70 47h16',hell(b,.45),2,.55)+l('M50 46V76',dkl(b,.5),1.8)})
  +[52,61,70].map(y=>kugel(50,y,2.2,'#ffd23f',{lw:1})).join('')
  // Flicken
  +`<g transform="rotate(-8 61 63)">${f(rr(55,57,13,12,2),'#ffd23f',{s:.3,lw:1.4,i:l(rr(57,59,9,8,1),'#8f6a1f',1.1).replace('/>',' stroke-dasharray="2.5 2"/>')})}</g>`
  +f(el(50,25,18,17),'#f5cf94',{v:rg([[0,'#ffe9bd'],[1,'#d9a466']],.38,.35,.75),s:.8,i:l('M34 30q4 2 4 6M66 30q-4 2-4 6','#b98a4a',1.2,.7)})
  +auge(43,23,3)+auge(57,23,3)+f('M47 27h6l-3 7z','#f2872f',{s:.1,lw:1.1})+l('M41 33q9 8 18 0','#6a3a2a',2.2)+l('M44 33.5v3M50 35.5v3M56 33.5v3','#6a3a2a',1.3)+p(el(37,30,3.6,2.4),'#ff8a78',.6)+p(el(63,30,3.6,2.4),'#ff8a78',.6)
  +f('M32 38Q50 46 68 38L70 46Q62 50 56 48L61 60L50 55L46 48Q36 48 30 45Z','#e4574a',{s:.6,i:[[38,44],[52,46],[62,43],[55,54]].map(([x,y])=>p(el(x,y,1.6),'#fffaf0')).join('')})
  // Strohhut
  +stroh(32,17,165)+stroh(68,17,15)
  +f('M22 15Q50 5 78 15Q82 20 72 20Q50 14 28 20Q18 20 22 15Z',huete,{s:.6})+f('M32 14Q34 -8 50 -8T68 14Q50 9 32 14Z',huete,{s:1,i:l('M34 -1q16 5 32 0M33 5q17 5 34 0M41 -6l-3 16M50 -8v18M59 -6l3 16',dkl(huete,.35),1.2,.55)})
  +l('M33 10Q50 5 67 10','#e4574a',5)+kugel(63,8,4,'#f2a0bd',{lw:1.2})+p(el(63,8,1.4),'#ffd23f')
  // Rabe auf dem Arm
  +`<g transform="translate(82 32)">${l('M-2 6v5M4 6v5',lin('#f2a22f'),2.2)}${f('M6 0l13 6-5 4-10-4z','#3f3656',{s:.3,lw:1.3})}${f('M-8-6Q-7-14 1-13Q8-12 7-4Q13 0 10 6Q2 10-6 5Q-10 0-8-6Z','#574c74',{s:.6,lw:1.7,i:f('M-1 0Q8-2 11 6Q4 8-1 0Z','#3f3656',{k:0,s:.2})})}${auge(-2,-7,2.2)}${f('M-7-8l-9 3 9 3z','#f2a22f',{s:.2,lw:1.1})}</g>`)},
mikroskop(){const t='#3aa6a0',me='#4b4560';
 return fert([el(51,91,45,5)],
  holz(rr(10,72,10,20,3),HD,10,72,10,20,{quer:1,s:.5})+holz(rr(80,72,10,20,3),HD,80,72,10,20,{quer:1,s:.5})
  +holz('M10 62H90L96 75H4Z',HO,4,62,92,13,{s:.6})+holz(rr(4,74,92,11,3),HD,4,74,92,11,{s:.6})
  // Fuß und Stativbogen
  +f('M28 70Q29 62 38 61H74Q83 62 84 70Q56 74 28 70Z',me,{s:.8,i:l('M36 66h40',hell(me,.35),1.6,.8)})
  +f('M62 62C76 52 76 26 54 18L60 6C92 14 96 48 78 64Z',t,{s:1.2,v:lg(hell(t,.4),dkl(t,.22),.8,.3)})
  +f(rr(22,46,50,8,3),me,{s:.5,lw:1.8})+f(rr(34,42,24,5,1.5),'#cdeef8',{s:.2,lw:1.2})+p(el(46,44.5,4,1.6),'#e86a96')+l('M28 46l6-4M62 42l6 5',ST,2.6)
  +`<g transform="translate(46 20) rotate(14)">${f(rr(-7,-27,14,9,3),me,{s:.4,lw:1.6})+f(el(0,-27,8,3.4),'#2f2840',{s:.2,lw:1.4})+f(rr(-9,-19,18,30,4),t,{s:1,v:lg(hell(t,.45),dkl(t,.25),1,0),i:p('M-9-4h18v6h-18z','#ffd23f')})+f(rr(-7,10,14,6,2),ST,{v:metall(),s:.3,lw:1.5})+f('M-5 16H5L3 24H-3Z',ST,{v:metall(),s:.3,lw:1.5})}</g>`
  +kugel(73,34,9,'#ffd23f',{v:gold()})+l(el(73,34,5.5,5.5),'#9a6420',1.6)+kugel(73,34,2.4,me,{lw:1})
  +f(el(46,60,8,3),'#8fd8f4',{s:.3,lw:1.4})+l('M41 59.5h6','#ffffff',1.4)
  // Blatt zum Untersuchen und Marienkäfer
  +blatt(26,70,8,23,-72,'#6cc24a')+f('M10 62a6 6 0 0 1 12 0q-6 4-12 0z','#e4574a',{s:.3,lw:1.3})+p(el(9,61,2.6),'#2a1a22')+l('M16 56v8','#2a1a22',1.1)+p(el(13.5,60,1.2),'#2a1a22')+p(el(19,60,1.2),'#2a1a22')
  +f(rr(72,63,16,5,1.5),'#cdeef8',{s:.2,lw:1.2}))},
schubkarre(){const g='#6cc24a';
 return fert([el(50,91,46,5)],
  holz('M27 58L35 58L30 89H21Z',HD,21,58,14,31,{quer:1,s:.5})+holz('M43 58L51 56L47 89H38Z',HO,38,56,13,33,{quer:1,s:.5})+ro('M23 84L45 82',HD,3.4,0)
  +holz('M4 27L11 24L68 62L84 71L80 77L60 68Z',HO,4,24,80,53,{s:.5})
  // Rad
  +f(el(79,74,17,17),'#4b4560',{s:1,i:[0,1,2,3,4,5,6,7].map(i=>`<g transform="translate(79 74) rotate(${i*45})">${l('M-2-15l4 3','#8f86a8',3)}</g>`).join('')})+f(el(79,74,10,10),'#ffd23f',{s:.5})+[0,1,2,3].map(i=>l(`M79 74l${n(8*Math.cos(i*1.571+.8))} ${n(8*Math.sin(i*1.571+.8))}`,'#a97a1c',2.4)).join('')+kugel(79,74,3.4,'#e4574a',{lw:1.2})
  +f(el(56,24,41,11),dkl(g,.45),{s:.8,v:lg('#1f5238','#3f8a5b',0,1)})
  +f('M15 24Q33 38 56 36Q80 37 97 24L82 56Q79 62 72 62H42Q34 62 31 56Z',g,{s:1.4,v:lg(hell(g,.3),dkl(g,.25),.3,1),i:l('M24 36Q55 48 88 36',dkl(g,.4),2,.7)+l('M32 42l6 12','#e2fbc8',4,.9)+[[38,56],[56,57],[74,56]].map(([x,y])=>p(el(x,y,2.2),dkl(g,.55))).join('')})
  +l('M15 24C16 38 96 38 97 24',lin(g),7.5)+l('M15 24C16 38 96 38 97 24',hell(g,.15),4.2)
  +ro('M45 62L58 70L79 74',EI,4)
  +f('M-1 27L5 20L17 28L11 35Z','#e4574a',{s:.4,lw:1.7})+l('M6 25l-3 5M10 28l-3 5',dkl('#e4574a',.4),1.4)
  // vergessener Arbeitshandschuh
  +`<g transform="translate(75 29) rotate(-14)">${f('M-7-2Q-8-6-4-5V-9Q-1-12 0-7Q2-13 5-8Q9-11 9-5L10 8Q4 14-5 10L-12 5Q-12 0-7 2Z','#ffd23f',{s:.4,lw:1.5})}${f(rr(-6,9,14,7,2),'#e4574a',{s:.2,lw:1.3})}</g>`)},
deckenhoehle(){const b='#5b8def';
 const pfosten=x=>holz(rr(x,-5,10,50,4),HD,x,-5,10,50,{quer:1,s:.6})+kugel(x+5,-5,6.5,HO);
 const klammer=(x,y,c)=>f(rr(x-4,y-8,8,16,3),c,{s:.4,lw:1.5})+l(`M${x-3} ${y}h6`,lin(ST),1.8);
 return fert([el(50,90,50,6)],
  pfosten(5)+pfosten(85)
  +f('M7 14Q50 30 93 14L99 88Q50 93 1 88Z',b,{s:1.4,v:lg(hell(b,.2),dkl(b,.22),.35,1),i:l('M18 20q-6 30-10 66M33 26q-2 20-12 40M67 26q2 20 12 40M82 20q6 30 10 66',dkl(b,.4),2.4,.55)+l('M22 22q-5 24-8 48M78 22q5 24 8 48',hell(b,.45),2.4,.5)})
  +[[17,45,7],[84,42,6],[11,72,5.5],[87,70,7.5]].map(([x,y,r])=>f(stern(x,y,r),'#ffd23f',{s:.3,lw:1.3})).join('')
  // Eingang mit warmem Licht
  +f('M50 30Q46 62 20 89H80Q54 62 50 30Z','#4a3552',{v:rg([[0,'#ffd98a'],[.45,'#c9814f'],[1,'#3f2a4a']],.62,.72,.6),s:.6,k:0,li:.1})
  +f('M50 29Q46 60 20 89Q11 90 10 85Q34 74 36 58Q45 46 50 29Z','#a9c8ff',{s:.9,i:l('M47 40Q39 66 20 85','#6f8fd0',1.8,.7)})+f('M50 29Q54 60 80 89Q89 90 90 85Q66 74 64 58Q55 46 50 29Z','#a9c8ff',{s:.9,i:l('M53 40Q61 66 80 85','#6f8fd0',1.8,.7)})
  +ro('M35 59l4 6M65 59l-4 6','#ffd23f',3.6,0)
  // Kissen, Teddy und Taschenlampe
  +f('M28 74Q50 68 72 74Q68 82 73 91Q50 87 27 91Q32 82 28 74Z','#f2a0bd',{s:1,i:l('M30 79q20-3 40 0M29 86q21-3 43 0','#fffaf0',1.6,.8)})
  +kugel(43,61,4.6,'#c98a52')+kugel(57,61,4.6,'#c98a52')+kugel(50,68,10.5,'#c98a52')+f(el(50,71.5,5.6,4.4),'#f7dcb8',{s:.2,lw:1.1})+auge(46,66,1.9)+auge(54,66,1.9)+p(el(50,70,2,1.4),'#3a2430')+l('M47 73q3 2 6 0','#3a2430',1)
  +`<g transform="translate(77 84) rotate(-20)">${f(rr(-2,-4,16,9,3),'#e4574a',{s:.4,lw:1.5})}${f('M-2-4L-8-7V7L-2 5Z','#ffd23f',{s:.3,lw:1.4})}${p(el(6,-1,2,1.4),'#fff3cf')}</g>`
  // Leine mit Klammern und Wimpeln
  +l('M10 17Q50 34 90 17',lin('#f2cf8e'),4.4)+l('M10 17Q50 34 90 17','#f2cf8e',2)
  +[[22,22.5,'#e4574a'],[36,26,'#ffd23f'],[64,26,'#6cc24a'],[78,22.5,'#ff9f52']].map(([x,y,c])=>f(`M${x-7} ${y-1}L${x+7} ${y+1}L${x} ${y+15}Z`,c,{s:.4,lw:1.5})).join('')
  +klammer(10,17,'#e4574a')+klammer(90,17,'#6cc24a')+klammer(50,26,'#ffd23f'))},
aquarium(){const w='#4fb0d8';
 const fisch=(x,y,s,m=1)=>`<g transform="translate(${x} ${y}) scale(${s*m} ${s})">${f('M12 0Q20-9 24-7 21 0 24 7 20 9 12 0Z','#ef7a2c',{s:.4,lw:1.500})}${f('M-3-8Q2-14 8-9L7-5Z','#ef7a2c',{s:.3,lw:1.300})}${f('M-16 0Q-10-10 0-10 10-9 14 0 10 9 0 10-10 10-16 0Z','#f58a34',{s:.6,lw:1.700,i:p('M-7-11Q-3 0-7 11L-1 11Q3 0-1-11Z','#ffffff')+p('M6-11Q9 0 6 11L10 11Q13 0 10-11Z','#ffffff')+l('M-7-11Q-3 0-7 11M-1-11Q3 0-1 11M6-11Q9 0 6 11','#3a1c1c',1,.8)})}${auge(-10.500,-1.500,2)}</g>`;
 return fert([rr(10,86,86,8,4)],holz('M9 64h82v24q0 3-3 3H12q-3 0-3-3z',HO,9,64,82,28,{s:.8})+l('M50 67v22',lin(HO),1.700)+f(rr(14,69,32,17,2),dkl(HO,.08),{s:.4,lw:1.500})+f(rr(54,69,32,17,2),dkl(HO,.08),{s:.4,lw:1.500})+kugel(42,77,2.200,MS)+kugel(58,77,2.200,MS)
  +f(rr(7,2,86,62,5),w,{v:lg('#c9f1fa','#1f6fa3',0,1,w),s:.9,i:p('M7 11q10-4 20 0t22 0 22 0 24 0V0H7z','#eafaff',.85)+p('M22 10L10 60H26L36 10ZM52 10L48 60H66L62 10Z','#ffffff',.16)
   +p('M4 56Q24 48 46 54T96 52V66H4Z','#e8cf98')+p('M4 60Q24 53 46 58T96 57V66H4Z','#c9a562',.8)
   +l('M18 58Q12 48 18 40T16 24M25 58Q31 48 25 40T28 30',lin('#4aa05a'),5)+l('M18 58Q12 48 18 40T16 24M25 58Q31 48 25 40T28 30','#6cc06a',2.800)
   +l('M76 56V42M76 50L69 43V37M76 47L83 41V34M83 41L87 38',lin('#e0607c'),6)+l('M76 56V42M76 50L69 43V37M76 47L83 41V34M83 41L87 38','#ef8a9c',3.400)
   +f('M40 57Q40 50 47 50T54 57Z','#9a94a8',{s:.4,lw:1.500})})
  +fisch(55,30,.95)+fisch(33,46,.5,-1)+[[36,20,2.600],[34,13,1.800],[38,27,1.500],[66,14,1.700]].map(([x,y,q])=>l(el(x,y,q),'#ffffff',1.300,.95)).join('')
  +l('M13 9V48M18 8V22','#ffffff',2.600,.65)+f(rr(5,0,90,7,3),'#4a4458',{s:.4,lw:1.800})+f(rr(5,61,90,5,2),'#4a4458',{s:.3,lw:1.700}))},
});
}

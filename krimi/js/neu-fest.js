/* Detailreiche Bilder: Fest. Gleiche Kennungen und Felder wie in fest-orte.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
rentier(){const c='#a87048',h='#c9a06a';const gew=d=>ro(d,h,5.500);
 return fert([el(54,94,30,5)],gew('M37 34Q15 30 13 4M23 25L7 22M16 14L28 4')+gew('M63 34Q85 30 87 4M77 25L93 22M84 14L72 4')
  +f('M26 72Q50 60 74 72L82 92Q50 99 18 92Z',dkl(c,.2),{s:.8})
  +[1,-1].map(m=>`<g transform="translate(50 0) scale(${m} 1)">${f('M17 41Q32 30 41 34 42 50 20 53Z',dkl(c,.08),{s:.7,i:p('M21 44Q31 37 38 37 37 46 22 49Z','#e8b8a4',.85)})}</g>`).join('')
  +f('M29 42Q50 24 71 42L66 74Q50 90 34 74Z',c,{s:1.100,v:rg([[0,hell(c,.4)],[.5,c],[1,dkl(c,.42)]],.4,.15,.9),i:l('M42 40l-2 5M47 37v5M53 37v5M58 40l2 5M36 60l-1 5M64 60l1 5',dkl(c,.6),1.500,.5)})
  +f('M41 35Q44 25 50 29 56 24 60 35 54 34 51 40 47 34 41 35Z',hell(c,.35),{s:.5,lw:1.700})
  +f(el(50,71,17,13),'#efd9b8',{s:.8,v:rg([[0,'#fff6e4'],[1,'#c9a37c']],.4,.2,.9)})+f('M42 63Q50 58 58 63 58 71 50 72 42 71 42 63Z','#3a2430',{s:.5,lw:1.500})+p(el(47,63.500,2.500,1.500),'#ffffff',.75)+l('M50 72v4M42 77q8 5 16 0','#6a3a30',1.900)
  +auge(39.500,52,4.700)+auge(60.500,52,4.700)+l('M33 47q5-5 11-2M67 47q-5-5-11-2','#4a2a22',2)+p(el(35,63,4,2.500),'#e58a7a',.4)+p(el(65,63,4,2.500),'#e58a7a',.4)
  +f('M59 84L72 81 77 98 65 100Z','#2f938d',{s:.6,lw:1.800,i:l('M60 91l16-3','#f3e2b8',2.800)})+f('M25 79Q50 94 75 79L79 88Q50 103 21 88Z','#2f938d',{s:.8,i:l('M33 82l-3 9M44 86l-1 9M56 86l1 9M67 82l3 9','#f3e2b8',2.800)})+kugel(50,95,4.500,MS))},
teekessel(){const k='#c96f3a',ku=(b=k)=>rg([[0,'#ffe0b8'],[.3,'#eb9a5c'],[.65,b],[1,'#6a2a20']],.3,.22,.9);
 return fert([rr(18,86,72,8,4)],dampf(['M92 22q-6-6 0-12t0-10','M84 18q-5-5 0-10'],.8)
  +f(rr(16,70,68,21,5),'#4a4458',{v:lg('#7a7490','#241e30',0,1),s:.8})+f(rr(35,75,30,12,2.500),'#2a1220',{s:.3,lw:1.500,v:lg('#ff9a3a','#a8302a',0,1)})+l('M41 87q-2-5 2-8 0 4 3 3 1-4 3-6 1 5 4 5 2-1 2-4 4 5 2 10','#ffe48a',1.900)+l('M35 81h30M45 75v12M55 75v12','#2a1a28',1.500,.8)+kugel(25,80,3,MS)+kugel(75,80,3,MS)
  +f(rr(20,66,60,6,2),'#3a3445',{s:.4,lw:1.700})+ro('M30 38Q50 0 70 38',HD,5.500)+f('M76 46Q86 42 92 27L100 32Q94 54 82 62Z',k,{s:.7,v:metall([k,'#ffd9ae',k,'#7a3324'])})
  +f('M23 40H77Q90 58 78 67H22Q10 58 23 40Z',k,{v:ku(),s:1.100,i:l('M14 58Q50 66 86 58','#7a3324',1.400,.5)})+l('M26 46q-6 7-2 13','#fff6e4',3.400,.85)+f(el(50,40,28,6),k,{s:.5,v:metall([k,'#ffe0b8',k,'#7a3324'])})+f('M30 38Q50 26 70 38 50 44 30 38Z',k,{s:.5,v:ku(),lw:1.800})+kugel(50,29,4.500,MS))},
postsack(){const c='#6f9462',brief=(x,y,a,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${f(rr(-13,-9,26,18,1.500),'#fbf1da',{s:.5,lw:1.700})}${l('M-12-8L0 2 12-8',lin('#e2cfa8'),1.500)}${kugel(0,2,2.800,'#c4413c',{lw:1})}</g>`;
 let web='';for(let i=0;i<15;i++)web+=`M${8+i*6} 20q-3 36 0 74`;for(let i=0;i<13;i++)web+=`M8 ${30+i*5}q42 6 84 0`;
 return fert([el(54,90,42,7)],brief(34,10,-24)+brief(66,9,20)+brief(50,5,-3)
  +f('M27 12Q38 20 50 15 62 20 74 12L68 30H32Z',hell(c,.12),{s:.7,i:l('M38 18l2 12M50 17v12M62 18l-2 12',dkl(c,.6),2,.4)})
  +f('M33 28Q9 48 9 72 10 92 50 92T91 72Q91 48 67 28Z',c,{s:1.400,v:rg([[0,hell(c,.45)],[.5,c],[1,dkl(c,.45)]],.35,.2,.9),i:l(web,dkl(c,.6),.8,.4)+l('M38 32q-8 12-10 24M50 33v14M62 32q8 12 10 22',dkl(c,.7),3,.28)})
  +l('M32 28Q50 36 68 28',lin(MS),7)+l('M32 28Q50 36 68 28',MS,4.400)+l('M36 28.500Q50 34 64 28.500','#fff0b8',1.300,.8)+l('M58 32q6 8 3 15M62 31q9 5 9 12',lin(MS),4)+l('M58 32q6 8 3 15M62 31q9 5 9 12',MS,2.200)
  +`<g transform="translate(46 66) rotate(-5)">${f(rr(-19,-13,38,26,2),'#fbf1da',{s:.7,lw:2})}${l('M-18-12L0 3 18-12M-18 12L-5-1M18 12L5-1',lin('#dcc79c'),1.700)}${kugel(0,3,5,'#c4413c',{lw:1.500})}${p(stern(0,3,2.800),'#ffd0b8',.9)}</g>`
  +`<g transform="translate(78 74) rotate(12)">${f(rr(-7,-7,14,14,1.500),'#d9a04a',{s:.4,lw:1.500})}${l('M-9-4h4M-9 3h4M9-3h-4M9 4h-4M-3-9v4M4-9v4M-3 9v-4M4 9v-4','#5a3a20',1.300)}</g>`)},
});
}

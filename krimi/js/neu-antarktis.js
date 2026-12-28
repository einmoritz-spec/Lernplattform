/* Detailreiche Bilder: Antarktis. Gleiche Kennungen und Felder wie in vorrat-antarktis.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
motorschlitten(){const b='#3f7fc8';
 return fert([el(54,90,44,5)],ro('M52 87H88Q97 87 96 76',ST,4.500)+ro('M76 68L80 84',EI,4)+ro('M66 70L72 84',EI,3)
  +f(rr(4,64,58,23,11),'#3a3445',{v:lg('#6a6480','#1f1a2a',0,1),s:.8,i:l([...Array(12)].map((_,i)=>`M${6+i*5} 84v4M${6+i*5} 63v3`).join(''),'#8a849c',2.200,.8)})+f(rr(10,69,46,13,6.500),'#1f1a2a',{s:.3,lw:1.300})+[17,33,49].map(x=>kugel(x,75.500,5,ST)).join('')
  +f('M4 52Q4 42 14 42 34 40 44 44L54 60V66H8Q4 60 4 52Z','#7a4a36',{s:.9,i:p('M4 54q26-6 50 0v14H4z','#2a1220',.4)})+f('M3 47Q6 38 18 39 34 37 42 42L44 48Q38 53 33 49 28 54 23 50 17 54 13 50 6 53 3 47Z','#f3e8d8',{s:.6,lw:1.800})
  +f('M58 34L69 6Q77 5 79 13L84 38Z','#cdeaf2',{v:lg('#f3fdff','#7fb6cc',.6,1),s:.6})+l('M66 30l6-16','#ffffff',2.600,.85)
  +f('M44 66L54 36Q60 30 70 32 90 38 96 58 97 71 86 73H50Q44 73 44 66Z',b,{s:1.200,v:rg([[0,'#b5dcf7'],[.4,b],[1,'#1c3f78']],.35,.15,.95),i:p('M44 64Q66 52 98 62V76H40Z','#f3f7fb',.9)+l('M44 64Q66 52 98 62','#d2484a',2.600)})+l('M58 42l10 2M57 46.500l10 2',lin(b),1.800,.8)
  +kugel(87,50,6.500,'#ffe48a',{v:rg([[0,'#ffffff'],[.55,'#ffe98a'],[1,'#d99a3a']],.4,.35,.8)})+l(el(87,50,6.500),ST,1.600)+ro('M60 38L47 25',EI,4)+ro('M50 29L42 22','#c4473f',4.500)
  +p('M82 86q4-4 8 0 5-3 8 2l1 4H80z','#f7fbff')+p('M2 90q4-5 9-1 5-3 8 3H1z','#f7fbff'))},
});
}

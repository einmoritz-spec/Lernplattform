/* Detailreiche Bilder: Alltag. Gleiche Kennungen und Felder wie in vorrat-alltag.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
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

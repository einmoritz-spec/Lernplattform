/* Detailreiche Bilder: Winter. Gleiche Kennungen und Felder wie in vorrat-winter.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
schneemann(){const w='#f1f5fa',sch=rg([[0,'#ffffff'],[.55,'#e6edf6'],[1,'#8fa3c4']],.35,.25,.85);const ast=d=>ro(d,HD,3.400);
 return fert([el(54,90,34,7)],ast('M26 54L8 40M13 44L4 45M13 44L12 34')+ast('M74 54L92 40M87 44L96 46M87 44L88 34')+f(el(50,71,32,22),w,{v:sch,s:1.500})+f(el(50,46,22,18),w,{v:sch,s:1.200})+f(el(50,23,18,16.500),w,{v:sch,s:1})
  +[[50,62],[50,72]].map(([x,y])=>kugel(x,y,2.900,'#3a3445')).join('')+p('M14 90q5-7 12-2 4-4 9 2zM70 91q6-7 13-1 4-2 6 1z','#f7fbff')
  +auge(43,20,2.900)+auge(57,20,2.900)+[[41,30],[45,32.500],[50,33.500],[55,32.500]].map(([x,y])=>p(el(x,y,1.300),'#2a2030')).join('')+p(el(37,27,3.500,2.300),'#f0a0a0',.6)+p(el(63,27,3.500,2.300),'#f0a0a0',.6)+f('M49 22.500L70 27 50 29.500Q46 26 49 22.500Z','#ef8a3a',{s:.4,lw:1.500,i:l('M56 23v3M61 25v3','#b5562a',1,.8)})
  +f('M58 42L68 40 72 64 60 66Z','#c4413c',{s:.6,lw:1.800,i:l('M58 50l13-2M59 58l13-2','#f3e2b8',3)})+l('M61 66l1 5M65 65.500l1 5M69 65l1 5',lin('#c4413c'),3.400)+l('M61 66l1 5M65 65.500l1 5M69 65l1 5','#e8695a',1.700)+f('M31 35Q50 44 69 35L71 42Q50 53 29 42Z','#c4413c',{s:.7,i:l('M36 36l-2 9M44 39l-1 9M56 39l1 9M64 36l2 9','#f3e2b8',3)})
  +f('M34-12H66L64 9H36Z','#3f3a52',{s:.9,v:metall(['#3f3a52','#8a84a4','#4a4460','#1f1a2a']),i:p('M30 1h40v6H30z','#2f938d')})+f(el(50,9,25,5),'#3f3a52',{s:.5,v:metall(['#3f3a52','#8a84a4','#4a4460','#1f1a2a'])})+blatt(62,3,3,10,38,'#5aa85a')+kugel(61,4,2,'#d2484a'))},
});
}

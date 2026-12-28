/* Detailreiche Bilder: Nairobi. Gleiche Kennungen und Felder wie in vorrat-nairobi.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
matatu(){const c='#7b52a8',o='#ef8a3a',y='#f3c044',d='M6 24Q6 10 20 10H154Q168 10 175 25L184 45Q195 47 195 58V79H6Z';
 const reif=x=>f(el(x,80,14),'#3a3445',{v:rg([[0,'#7a748a'],[.6,'#3a3445'],[1,'#17121e']],.4,.3,.8),s:.6})+f(el(x,80,7.500),ST,{v:metall(),s:.4,lw:1.500})+l([0,1,2,3,4].map(i=>`M${x} 80l${n(Math.cos(i*1.257)*5.500)} ${n(Math.sin(i*1.257)*5.500)}`).join(''),'#5a6680',1.500);
 return fert([rr(12,86,184,9,4)],
  f(rr(26,3,96,6,3),ST,{v:metall(),s:.3,lw:1.600})+f(rr(38,-8,32,13,2.500),'#b5673a',{s:.6,lw:1.700})+l('M46-8V5M62-8V5','#f0cf90',2)+f(rr(73,-5,24,10,4),'#2f938d',{s:.5,lw:1.700,i:l('M80-6v12M88-6v12','#f3e2b8',2)})+f('M100 5Q100-6 109-6T118 5Z','#d2584a',{s:.4,lw:1.600})
  +f(d,c,{s:1.400,v:lg(hell(c,.35),dkl(c,.3),.12,1),i:p('M0 60Q34 42 68 58T136 58 200 54V84H0Z',lg(hell(o,.2),dkl(o,.15),0,1))+p('M0 69Q34 52 68 67T136 67 200 63V84H0Z',lg(hell(y,.2),dkl(y,.2),0,1))+l('M0 60Q34 42 68 58T136 58 200 54','#fff3d0',2,.9)+p('M8 11h150v5H8z','#ffffff',.3)})
  +[18,49,80,111].map(x=>glas(rr(x,20,26,19,4),'#e4f8fc','#5f9ab8')+l(`M${x+6} 34l8-10M${x+13} 35l7-9`,'#ffffff',2.200,.75)).join('')+glas('M143 19H157Q163 19 166 25L175 43H143Z','#e4f8fc','#5f9ab8')+l('M150 38l8-13M159 39l5-8','#ffffff',2.400,.75)
  // Kopf der Fahrgäste als Schattenriss bleibt weg, dafür Vorhänge
  +[18,49].map(x=>clip(rr(x,20,26,19,4),p(`M${x} 20h26v5q-3 3-6.500 0-3 3-6.500 0-3 3-6.500 0-3 3-6.500 0z`,'#d2584a',.9))).join('')
  +l('M140 14V78M106 42V78',lin(c),1.500,.7)+f(rr(130,48,7,3,1.500),ST,{s:.2,lw:1.200})
  +f(stern(90,53,10),'#fff6dc',{s:.5,lw:1.700})+kugel(66,49,4.200,'#d2484a')+kugel(114,50,4.200,'#3aa69e')+f(stern(27,50,6),y,{s:.4,lw:1.400})
  +f(el(187,57,5,7),'#ffe9a0',{v:rg([[0,'#ffffff'],[.6,'#ffe48a'],[1,'#d99a3a']]),s:.4,lw:1.600})+f(rr(176,71,22,8,3),ST,{v:lg('#f7fbff','#7c8aa3',0,1),s:.4,lw:1.700})+f(rr(1,71,14,8,3),ST,{v:lg('#f7fbff','#7c8aa3',0,1),s:.4,lw:1.700})+f(rr(4,54,4.500,10,2),'#d2484a',{s:.2,lw:1.300})+reif(42)+reif(152)+f('M177 30q6-3 8 2v7q-6 1-7-3z','#4a4458',{s:.3,lw:1.500}))},
});
}

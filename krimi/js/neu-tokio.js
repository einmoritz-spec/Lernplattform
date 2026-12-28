/* Detailreiche Bilder: Tokio. Gleiche Kennungen und Felder wie in vorrat-tokio.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
ramentheke(){const schale=(x,ei)=>p(el(x+2,62,22,4),'#2a1220',.4)+dampf([`M${x-9} 34q-5-5 0-10t0-9`,`M${x+3} 33q-5-5 0-10t0-8`,`M${x+13} 35q-4-4 0-8`],.8)
  +f(`M${x-23} 43h46q-1 13-13 18l-1 2h-18l-1-2q-12-5-13-18z`,'#c43e38',{s:.8,i:l(`M${x-22} 49q3-4 6 0t6 0 6 0 6 0 6 0 6 0 6 0`,'#ffe3b0',1.500,.85)})+f(el(x,43,23,7.500),'#e8b85a',{s:.4,v:rg([[0,'#ffe9a8'],[1,'#c98a3a']])})+l(`M${x-17} 44q5-5 10 0t10 0M${x-14} 47q6-4 12 0t12-1M${x-12} 41q5-4 10-1`,'#fff0b8',1.800)
  +(ei?f(el(x+10,41,7,4.500),'#fffaf0',{s:.3,lw:1.400})+p(el(x+10,41,3.300,2.300),'#f08a2f'):f(el(x+10,41,6,4),'#fffaf0',{s:.3,lw:1.400})+l(`M${x+7} 41q2-3 4 0t3-1`,'#e0607c',1.600))+f(`M${x-15} 42V31l8-1v11z`,'#2f5a4a',{s:.3,lw:1.400})+l(`M${x-2} 40l2-1M${x-5} 38l2 1M${x+1} 43l2-1`,'#6cae55',2);
 return fert([rr(12,86,184,8,4)],p('M16 8h168v54H16z','#3a1f28',.28)+holz('M14 6h7v58h-7z',HD,14,6,7,58,{quer:1,s:.4})+holz('M179 6h7v58h-7z',HD,179,6,7,58,{quer:1,s:.4})
  +[0,1,2,3,4].map(i=>{const x=24+i*30.500,c=i%2?'#f3e8d2':'#34538f';return f(`M${x} 6h29.500v21q-7 4-15 2t-14.500 1z`,c,{s:.8,lw:1.800,i:l(`M${x+9} 8q-2 10 0 20M${x+20} 8q2 10 0 20`,dkl(c,.6),2.600,.25)+l(el(x+14.500,17,4.500),i%2?'#c43e38':'#f3e8d2',1.900,.95)})}).join('')
  +holz(rr(6,-1,188,9,4),HO,6,-1,188,9,{s:.6})
  +l('M187 7v5','#2a1620',2)+f('M178 13h18v3h-18zM178 33h18v3h-18z','#3a2d3a',{s:.2,lw:1.200})+f(el(187,24.500,10.500,10),'#d8453a',{v:rg([[0,'#ffb36a'],[.5,'#e2503c'],[1,'#8d1f2c']],.45,.45,.7),s:.6,i:l('M176 20q11 4 22 0M176 25q11 4 22 0M177 30q10 4 20 0','#7d1a24',1.100,.6)})
  +holz('M4 60H196L198 68Q198 71 195 71H5Q2 71 2 68Z',hell(HO,.12),2,60,196,11,{s:.7})+holz('M10 71H190V91H10Z',HD,10,71,180,20,{quer:1,s:.8,i:p('M10 71h180v6H10z','#2a1220',.4)+l('M40 71v20M70 71v20M100 71v20M130 71v20M160 71v20','#3a1c1c',1.800,.6)})
  +schale(52,1)+schale(112,0)+p(el(156,63,11,3),'#2a1220',.4)+l('M150 50L146 28M155 50V25M160 50L164 29',lin(HO),4.200)+l('M150 50L146 28M155 50V25M160 50L164 29','#e8bd84',2.200)+f('M145 44h21l-2 19h-17z','#2f938d',{s:.6,i:l('M144 50h23','#f3e2b8',2.400,.9)}))},
});
}

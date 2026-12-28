/* Detailreiche Bilder: Weltraum. Gleiche Kennungen und Felder wie in vorrat-weltraum.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
rakete(){const w='#eef1f6',r='#d5453f',zyl=(a,b,c,d)=>metall([a,b,c,d]);
 return fert([el(54,192,44,7)],f('M50 196Q34 184 34 164H66Q66 184 50 196Z','#f07a2a',{v:lg('#f6a43a','#d8432a',0,1),s:.7})+f('M50 184Q42 176 42 162H58Q58 176 50 184Z','#ffe9a0',{v:lg('#fffbe0','#ffd04a',0,1),k:0,s:.4})
  +[[14,186,13],[86,186,13],[32,190,12],[68,190,12],[50,193,10]].map(([x,y,q])=>f(el(x,y,q,q*.72),'#efeaf2',{v:rg([[0,'#ffffff'],[1,'#b9afc6']]),s:.7,lw:1.900})).join('')
  +f('M36 146H64L69 166H31Z','#4a4458',{v:metall(['#4a4458','#a5a1b8','#4a4458','#1f1a2a']),s:.7,i:l('M34 154h32M32 160h36','#1f1a2a',1.400,.6)})
  +f('M24 98Q4 114 4 150 4 158 10 154L31 138Z',r,{s:1})+f('M76 98Q96 114 96 150 96 158 90 154L69 138Z',dkl(r,.18),{s:1})
  +f('M50-8Q80 24 80 78 80 122 67 150H33Q20 122 20 78 20 24 50-8Z',w,{v:zyl('#c3c9d8','#ffffff','#e3e7ef','#8b93aa'),s:1.300,i:p('M10 46Q50 58 90 46V-12H10Z',metall([dkl(r,.12),hell(r,.55),r,dkl(r,.45)]))+l('M16 47Q50 59 84 47',lin(r),2)+p('M14 112Q50 124 86 112V128Q50 140 14 128Z',metall(['#1f6f6a','#8fe0d2','#2f938d','#155050']))+l('M14 112Q50 124 86 112M14 128Q50 140 86 128',lin('#2f938d'),1.800)+l('M23 60Q21 90 26 108M77 60Q79 90 74 108','#7f88a0',1.200,.6)})
  +p([[28,62],[27,76],[28,90],[30,104],[72,62],[73,76],[72,90],[70,104]].map(([x,y])=>el(x,y,1.400)).join(''),'#7f88a0')
  +f(el(50,80,18),MS,{v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420']),s:.7})+f(el(50,80,12.500),'#5fb4dc',{v:rg([[0,'#d8f6ff'],[.5,'#5fb4dc'],[1,'#1f4a78']],.35,.3,.8),s:.6})+l('M43 80q1-7 7-8','#ffffff',2.800,.9)+p([0,1,2,3,4,5,6,7].map(i=>el(50+Math.cos(i*.785)*15.300,80+Math.sin(i*.785)*15.300,1.200)).map(q=>q).join(''),'#7a4a1a')
  +f('M50 116Q58 130 57 160L50 168 43 160Q42 130 50 116Z',r,{s:.8})+l('M36 22Q42 10 48 4','#ffffff',3,.6)
  +`<g transform="translate(64 30) rotate(32)">${f(rr(-9,-4,18,8,3.500),'#f0cfa0',{s:.4,lw:1.500})}${p(rr(-3,-3,6,6,1),'#e0b07c')}</g>`)},
});
}

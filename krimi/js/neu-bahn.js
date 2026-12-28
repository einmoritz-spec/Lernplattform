/* Detailreiche Bilder: Bahn. Gleiche Kennungen und Felder wie in vorrat-winter.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
dampflok(){const g='#2f7a62',r='#c43e38',sw='#3b3548';
 const rd=(x,y,q)=>{let s='';for(let i=0;i<8;i++)s+=`M${x} ${y}L${n(x+Math.cos(i*.785)*q*.75)} ${n(y+Math.sin(i*.785)*q*.75)}`;return f(el(x,y,q),sw,{s:.6,v:metall(['#4a4458','#8a869c','#4a4458','#1f1a2a'])})+p(el(x,y,q*.76),'#2a1620')+l(s,dkl(r,.1),2.400)+l(el(x,y,q*.72),r,1.800)+kugel(x,y,q*.27,MS)};
 const kessel=lg(hell(g,.15),dkl(g,.55),0,1,g);
 return fert([rr(12,84,176,9,4)],
  [[154,2,7],[143,-3,8.500],[130,0,7],[166,6,4]].map(([x,y,q])=>f(el(x,y,q,q*.82),'#efeaf2',{v:rg([[0,'#ffffff'],[1,'#bdb4c8']]),s:.5,lw:1.700})).join('')
  +f('M140 33L137 14H163L160 33Z',sw,{v:metall(['#4a4458','#9a96ac','#4a4458','#1f1a2a']),s:.7})+f(rr(133,8,34,7.500,3),r,{s:.5})+f('M90 34Q90 20 102 20T114 34Z',MS,{s:.6,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420'])})
  +ro('M122 34V24',MS,3)+f('M117 28Q117 18 122.500 18T128 28L130 31H115Z',MS,{s:.4,lw:1.500})
  +f('M60 34H150Q156 34 156 40V70H60Z',g,{v:kessel,s:1,i:p('M60 38h96v5H60z','#ffffff',.3)+l('M76 48v14M108 48v14',hell(g,.4),1,.4)})
  +[80,118].map(x=>f(`M${x} 33h5v37h-5z`,MS,{s:.3,lw:1.400,v:lg('#ffe9a0','#96601f',0,1,'#e2ae48')})).join('')
  +f('M150 32H160Q172 34 172 51T160 70H150Z',sw,{v:lg('#6a6580','#1c1726',0,1,'#3b3548'),s:.8})+p([[156,38],[156,64],[165,42],[165,60]].map(([x,y])=>el(x,y,1.300)).join(''),'#a9a4ba')+kugel(174,46,7.500,'#f7d56a',{v:rg([[0,'#fffbe0'],[.5,'#ffe07a'],[1,'#c98a2f']],.4,.35,.8)})+l(el(174,46,7.500),MS,2)
  +f('M12 26H66V72H12Z',g,{s:.9,v:lg(hell(g,.18),dkl(g,.35),.4,1),i:l('M16 58h46M16 62h46',MS,1.300,.9)})+glas(rr(21,33,34,21,3))+l('M27 50l10-13M35 51l9-12','#ffffff',2.400,.8)+l(rr(21,33,34,21,3),MS,2)+l(rr(21,33,34,21,3),lin(MS),.7)
  +f('M4 27Q6 12 24 11H60Q74 12 75 27 40 23 4 27Z',r,{s:.9,i:p('M10 18Q16 13 26 13H60','#ffffff',.25)})
  +f(rr(8,68,164,9,2),r,{s:.5,i:l('M10 75h160',MS,1.200,.8)})
  +f('M168 72L190 90H160L162 72Z',MS,{s:.7,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420'])})+l('M167 76L166 89M172 78L173 89M178 82L181 89',lin(MS),1.700)
  +rd(32,79,13)+rd(63,79,13)+rd(94,79,13)+rd(142,82,9.500)+ro('M32 83H94',ST,3.600)+[32,63,94].map(x=>kugel(x,83,2.600,MS)).join('')+f(rr(108,68,24,13,3),sw,{s:.6,v:lg('#7a7590','#2a2436',0,1)}))},
});
}

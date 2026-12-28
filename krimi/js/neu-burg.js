/* Detailreiche Bilder: Burg. Gleiche Kennungen und Felder wie in vorrat-burg.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
zauberkessel(){const g='#4a4560',s='#7cc552';
 return fert([el(54,90,38,7)],[[28,-12],[72,12]].map(([x,a])=>`<g transform="rotate(${a} ${x} 82)">${f(rr(x-5,74,10,18,4),dkl(g,.2),{s:.6})}</g>`).join('')
  +`<g transform="rotate(28 74 20)">${holz(rr(70,-12,8,46,4),HO,70,-12,8,46,{quer:1,s:.6})}</g>`
  +f('M10 42Q2 72 24 84 50 94 76 84 98 72 90 42Z',g,{v:rg([[0,'#a9a3c4'],[.35,'#5f5978'],[1,'#231d33']],.28,.22,.9),s:1.500,i:p('M8 40h84v9Q50 62 8 49z','#120c1c',.45)})
  +f(el(50,38,44,13),g,{s:.7,v:metall(['#4a4560','#a9a3c4','#5f5978','#2a2438'])})+f(el(50,38,36,9),s,{s:.6,v:rg([[0,'#d9f58a'],[.6,s],[1,'#3f8a3a']],.4,.3,.8)})
  +f('M62 45Q74 46 80 42 83 50 80 58 76 64 73 56 71 50 68 54 64 58 62 45Z',s,{s:.6,lw:1.700})+kugel(34,30,9.500,s)+kugel(52,36,6,s)+kugel(58,20,6.500,s)+kugel(38,10,5,s)+kugel(64,3,3.500,s)+[[31,26,2.300],[56,18,1.700],[36.500,8.500,1.300]].map(([x,y,q])=>p(el(x,y,q),'#ffffff',.85)).join('')
  +f(el(9,56,5,8),MS,{s:.3,lw:1.500})+p(el(9,57,2.300,4.800),'#231d33')+f(el(91,56,5,8),MS,{s:.3,lw:1.500})+p(el(91,57,2.300,4.800),'#231d33')
  +f(stern(50,68,11.500),MS,{s:.5,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420'])}))},
thron(){const go=metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420']),G=(d,o={})=>f(d,MS,{v:go,s:.7,lw:1.900,...o}),r='#a8303f';
 const kn=[[41,26],[59,26],[50,35],[41,44],[59,44]];
 const arm=(x)=>G(rr(x,52,15,31,3),{i:l(`M${x+4} 58v20M${x+11} 58v20`,'#9a6420',1.300,.7)})+f(rr(x-1,46,17,10,5),r,{s:.5,lw:1.800})+kugel(x+7.500,49,5.500,MS);
 return fert([rr(8,86,92,8,4)],f('M6 84h88l3 5v4q0 2-2 2H5q-2 0-2-2v-4z','#9a94a8',{s:.6,i:l('M30 85v9M62 85v9M3 89h94','#5a5570',1.200,.5)})+f('M12 77h76l3 8H9z','#b9b3c6',{s:.5})
  +G('M22 74V22Q22 14 30 14 34 4 44 4L50-6 56 4Q66 4 70 14 78 14 78 22V74Z',{s:1.100})+kugel(24,13,5,MS)+kugel(76,13,5,MS)
  +f('M30 62V26Q30 18 38 17 44 12 50 12 56 12 62 17 70 18 70 26V62Z',r,{s:1,v:rg([[0,'#d9606a'],[.6,r],[1,'#5f1530']],.4,.2,.9),i:l('M32 17L59 44M41 8L68 35M32 35L59 62M68 17L41 44M59 8L32 35M68 35L41 62','#4a1028',1.500,.55)})+kn.map(([x,y])=>kugel(x,y,2,MS,{lw:1})).join('')
  +kugel(50,3.500,4.200,'#4a86d8')
  +G('M20 66h60v13H20z',{i:l('M24 72.500h52','#9a6420',1.300,.6)})+f('M24 57Q50 50 76 57L78 66Q50 72 22 66Z',hell(r,.1),{s:.8,i:p('M22 63q28 6 56 0v8H22z','#4a1028',.4)})+l('M23 66l-1 4M77 66l1 4',MS,3)
  +arm(11)+arm(74)+kugel(50,73,4,'#3fae7a')+kugel(36,73,2.200,'#d2484a')+kugel(64,73,2.200,'#d2484a'))},
});
}

/* Detailreiche Bilder: Nacht. Gleiche Kennungen und Felder wie in nacht-vorrat.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
kakaowagen(){const r='#b8404f',cr='#fbf3e2',D='M8 28L17 6H81L90 28Q82 36 75.500 28 69 36 62 28 55.500 36 49 28 42 36 36 28 29 36 22.500 28 15 36 8 28Z';
 const reif=x=>{let s='';for(let i=0;i<8;i++)s+=`M${x} 82l${n(Math.cos(i*.785)*7)} ${n(Math.sin(i*.785)*7)}`;return f(el(x,82,9.500),HO,{s:.5})+p(el(x,82,6.800),'#3a1a20')+l(s,HO,1.800)+kugel(x,82,2.800,MS)};
 return fert([rr(10,85,82,8,4)],ro('M84 58Q94 54 95 44',HO,4)+[18,77].map(x=>holz(`M${x} 24h5v34h-5z`,HD,x,24,5,34,{quer:1,s:.4,lw:1.700})).join('')+p('M22 28h56v28H22z','#3a1420',.5)
  +rg([[0,'#ffd98a',.7],[1,'#ffb84a',0]],.5,.5,.5).replace(/.*/,q=>`<ellipse cx="50" cy="40" rx="30" ry="18" fill="${q}"/>`)
  +dampf(['M68 42q-4-4 0-8t0-6'],.8)
  +ro('M37 47Q27 46 27 36',MS,4)+f(el(49,47,14,11.500),MS,{v:rg([[0,'#fff6c8'],[.4,'#e9b850'],[1,'#8d5a1e']],.32,.25,.85),s:.8})+f(rr(41,33.500,16,5,2.500),MS,{s:.3,lw:1.500})+kugel(49,32,3,MS)
  +f(rr(63,46,11,11,2.500),cr,{s:.5,lw:1.600,i:l('M62 52h14','#c4473f',2)})+p(el(68.500,46.500,4.500,1.500),'#6a3a24')
  +f('M12 60H86V78Q86 82 82 82H16Q12 82 12 78Z',r,{s:1,i:l('M12 78h74',MS,1.600,.9)+l('M31 60v22M67 60v22',dkl(r,.6),1.300,.5)})+f(rr(8,54,82,8,3),hell(r,.18),{s:.6})+f(stern(49,70.500,8.500),MS,{s:.4,lw:1.500,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420'])})+f(stern(22,70,4),MS,{s:.2,lw:1.200})+f(stern(76,70,4),MS,{s:.2,lw:1.200})
  +reif(26)+reif(72)
  +f(D,cr,{s:1.100,i:[[8,22.500,17,28],[36,49,38,49],[62,75.500,60,70]].map(([a,b,c,d])=>p(`M${a} 28L${c} 4H${d}L${b} 28V38H${a}Z`,r)).join('')+p('M6 24h88v14H6z','#3a1420',.16)})
  +ro('M24 6V2',MS,2)+l('M17 6H81',lin(MS),4)+l('M17 6H81',MS,2.200)+l('M84 32v4','#2a1620',1.600)+f(rr(80.500,35,7,9,2),'#ffe08a',{v:rg([[0,'#fffbe0'],[1,'#f0a83a']]),s:.3,lw:1.500}))},
uhrwerk(){const e='#6d7389';
 const saeule=x=>f(rr(x,10,12,66,3),e,{v:metall(['#5a6076','#c9cfde','#7a8096','#3a3e52']),s:.6,i:''})+kugel(x+6,20,2.300,MS)+kugel(x+6,66,2.300,MS);
 return fert([rr(12,87,182,8,4)],p('M22 16h156v60H22z','#2a1626',.3)
  +holz(rr(10,74,180,17,4),HD,10,74,180,17,{s:.8,i:l('M60 74v17M140 74v17','#3a1c1c',1.500,.5)})
  +rad(74,29,14,10,'#b9803a')+rad(127,33,13,10,'#8d94a8')
  +rad(50,49,26,14,'#9aa3b8')+rad(150,49,25,14,'#c9793f')
  +ro('M100 14V34',ST,5)+l(el(100,51,19),'#ffd76a',7,.22)+`<circle cx="100" cy="51" r="19" fill="none" stroke="${F('#ffe08a')}" stroke-width="2.800" stroke-dasharray="5.500 5.500" stroke-linecap="round"/>`+kugel(100,51,5,ST)
  +rad(123,70,11,9,MS)+rad(77,71,10,9,'#8d94a8')
  +saeule(16)+saeule(172)+f(rr(8,4,184,12,4),e,{v:lg('#d3d8e6','#4a5066',0,1,'#8a90a6'),s:.7})+[20,60,140,180].map(x=>kugel(x,10,2.500,MS)).join('')
  +f(rr(88,79,24,8,2),MS,{s:.4,lw:1.500,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420'])}))},
});
}

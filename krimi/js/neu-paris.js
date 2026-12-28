/* Detailreiche Bilder: Paris. Gleiche Kennungen und Felder wie in vorrat-paris.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
segelbecken(){const c='#cfc5b4',w='#58b0d6';let fu='';for(let i=0;i<9;i++)fu+=`M${10+i*10} 60v26`;
 const boot=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${p(el(4,14,24,5),'#123a5a',.35)}${ro('M0 6V-38',HO,2.600,0)}${f('M-3-36V3H-21Q-8-12-3-36Z',a,{s:.8,lw:2,i:l('M-20-6H0M-14-16H0','#ffffff',2,.6)})}${f('M4-32V3H22Q16-14 4-32Z',b,{s:.8,lw:2})}${f('M0-44L12-40 0-36Z','#d2484a',{s:.3,lw:1.500})}${f('M-25 6H25Q22 18 12 19H-12Q-22 18-25 6Z','#c4473f',{s:.7,lw:2.200,i:l('M-24 9.500H24','#fff3d0',2.600)})}</g>`;
 return fert([el(54,84,46,10)],f('M4 58V68Q4 91 50 91T96 68V58Z',dkl(c,.1),{s:1.100,i:l(fu,'#7a6a6a',1.500,.55)+l('M4 74Q8 88 50 88T96 74','#7a6a6a',1.200,.4)})+f(el(50,57,46,23),c,{s:.8,v:lg('#f3ecdd','#bdb09c',.4,1),i:l([...Array(16)].map((_,i)=>{const a=i*.3927;return`M${n(50+Math.cos(a)*36)} ${n(57+Math.sin(a)*17)}L${n(50+Math.cos(a)*47)} ${n(57+Math.sin(a)*24)}`}).join(''),'#8a7a74',1.200,.6)})
  +f(el(50,58,37,17),w,{v:lg('#2f7aa8','#a5e0f0',.3,1),s:.8,i:p(el(50,49,40,12),'#123a5a',.28)+l('M20 62q6-5 12 0t12 0M56 70q6-5 12 0t10-2M66 52q5-4 10 0','#ffffff',1.900,.75)})+boot(36,46,.95,'#f3c35a','#fbf3e2')+boot(69,57,.68,'#7fa8e8','#fbf3e2')+p(el(20,74,3,1.500),'#e0a83a'))},
});
}

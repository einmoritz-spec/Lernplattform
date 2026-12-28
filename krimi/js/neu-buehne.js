/* Detailreiche Bilder: Buehne. Gleiche Kennungen und Felder wie in vorrat-buehne.js. Anleitung: VORRAT.md */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js');if(typeof Krimi=='undefined')require('./neu-stift.js');
const{F,mix,lg,rg,metall,gold,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf}=Kr.fein;
Kr.neu({
karussellpferd(){const w='#f7efe4',m='#d9708c',go=(d,o={})=>f(d,MS,{s:.4,lw:1.400,...o});let dr='';for(let i=0;i<17;i++)dr+=`M46 ${-4+i*5.500}l7 3.500`;
 const bein=(d,h)=>f(d,w,{s:.6,lw:1.900})+f(h,MS,{s:.3,lw:1.500});
 return fert([el(54,90,36,6)],f(el(50,87,34,7),'#a8353f',{s:.6})+f(el(50,84,34,6.500),'#d2584a',{s:.5,i:l(el(50,84,27,4.300),MS,1.500)})
  +f('M46-8h7V84h-7z',MS,{s:.4,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420']),i:l(dr,'#8a5420',1.600,.8)})+kugel(49.500,-9,5,MS)
  +bein('M37 60Q36 70 42 74L37 83 31 80 34 75Q28 68 30 58Z','M31 79l7 4-3 5-7-3z')+bein('M56 60Q66 68 64 75L54 81 51 76 57 71 51 64Z','M50 75l4 7-5 3-4-6z')
  +f('M27 50Q11 43 9 58 3 68 9 80 13 74 15 70 14 76 17 79 19 68 24 64 29 60 30 54Z',m,{s:.7,i:l('M25 53Q13 50 12 64 9 70 10 76M27 57Q18 60 16 72',hell(m,.5),1.500,.8)})
  +f('M24 53Q25 41 40 42 52 45 57 38 60 24 71 17L72 9 78 15Q90 20 94 31 95 38 88 38 82 38 78 35 75 44 73 54 70 66 58 67 44 65 35 67 24 65 24 53Z',w,{s:1.100,v:lg('#ffffff','#d3c4c4',.5,1)})
  +bein('M27 58Q19 68 25 74L18 83 12 79 17 73Q13 62 24 52Z','M12 78l6 5-4 5-6-5z')+bein('M61 55Q75 54 82 61L80 75 73 75 74 66Q65 67 58 66Z','M72 74h9l0 6h-8z')
  +f('M72 11Q58 14 54 27 48 34 45 43 51 41 54 38 54 43 57 45 61 40 62 34 66 36 68 31 66 26 73 22 78 20 76 14Z',m,{s:.7,i:l('M70 14Q60 18 58 28 53 34 50 39M72 17Q65 22 63 30',hell(m,.5),1.500,.8)})
  +auge(80,25,2.700)+p(el(91,33,1,1.300),'#6a3a4a')+l('M86 37q3 0 5-2','#a86a6a',1.200)+l('M75 36Q80 28 90 27M76 19L80 34','#3a8f8a',2.500)+go(el(80,32,2.200))
  +f('M35 41Q47 46 57 39L62 56Q48 64 34 58Z','#2f938d',{s:.7,i:l('M36 55Q48 60 60 53',MS,2.200)+p(stern(47,51,4.500),'#ffe08a')})+f('M39 40Q46 44 54 38L55 43Q47 49 39 45Z','#d2584a',{s:.4,lw:1.600})+l('M66 46l5 6M64 51l5 6',MS,2.200)+kugel(67.500,49,2.300,'#5b8def')+f('M46-6h7V39h-7z',MS,{s:.4,k:0,v:metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420']),i:l(dr,'#8a5420',1.600,.8)})+l('M46-4V39M53-4V38',lin(MS),1.300))},
});
}

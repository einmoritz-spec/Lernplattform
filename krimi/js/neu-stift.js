/* Stift für die detailreichen Bilder (neu-*.js): Verläufe, Lichtkante, Kernschatten, farbige Innenlinien, weicher Schatten am Boden.
   Anleitung: krimi/VORRAT.md, Abschnitt „Detailreiche Bilder“ */
{
const Kr=typeof Krimi!='undefined'?Krimi:require('./zeichnen.js'),{stift}=Kr,{mix}=stift;let u=0,defs='';
// Farbe aus dem Raumton, aber kräftiger als bei den schlichten Bildern. Schwarz-Weiß mit eigenen Graustufen
const F=c=>stift.sw()?grau(c):mix(stift.F(c),c,.62);
const grau=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),L=(.3*v[0]+.59*v[1]+.11*v[2])/255,g=L<.2?.12+L*.5:L<.45?.22+(L-.2)*2.1:Math.min(1,.745+(L-.45)*.75),h=Math.round(g*255).toString(16).padStart(2,'0');return'#'+h+h+h};
const T='#22122a',n=v=>+v.toFixed(2);
const lg=(a,b,x=0,y=1,m)=>{const id='ng'+(++u);defs+=`<linearGradient id="${id}" x1="0" y1="0" x2="${x}" y2="${y}"><stop offset="0" stop-color="${F(a)}"/>${m?`<stop offset=".5" stop-color="${F(m)}"/>`:''}<stop offset="1" stop-color="${F(b)}"/></linearGradient>`;return`url(#${id})`};
const rg=(st,cx=.35,cy=.3,r=.8)=>{const id='ng'+(++u);defs+=`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${F(c)}"${a==null?'':` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`;return`url(#${id})`};
const metall=(l=['#8d9ab0','#f7fbff','#b9c5d6','#66738c'])=>{const id='ng'+(++u);defs+=`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".25">${l.map((c,i)=>`<stop offset="${[0,.28,.6,1][i]}" stop-color="${F(c)}"/>`).join('')}</linearGradient>`;return`url(#${id})`};
const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return`M${n(x+r)} ${n(y)}h${n(w-2*r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(h-2*r)}a${r} ${r} 0 0 1 ${-r} ${r}h${n(-(w-2*r))}a${r} ${r} 0 0 1 ${-r} ${-r}v${n(-(h-2*r))}a${r} ${r} 0 0 1 ${r} ${-r}z`};
const el=(x,y,a,b=a)=>`M${n(x-a)} ${n(y)}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0z`;
const hell=(c,t=.3)=>mix(c,'#fff3cf',t),dkl=(c,t=.3)=>mix(c,'#3a1440',t),lin=c=>mix(c,T,.68);
const l=(d,c,w=2,o=1)=>`<path d="${d}" fill="none" stroke="${F(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
const p=(d,c,o=1)=>`<path d="${d}" fill="${c.startsWith('url')?c:F(c)}"${o<1?` opacity="${o}"`:''}/>`;
const clip=(d,i)=>{const id='nc'+(++u);defs+=`<clipPath id="${id}"><path d="${d}"/></clipPath>`;return`<g clip-path="url(#${id})">${i}</g>`};
// Form mit Verlauf, Lichtkante links oben, Kernschatten rechts unten, farbiger Innenlinie
const f=(d,c,{v,i='',k=1,s=1,lw=2.2,li=.55,sa=.3}={})=>clip(d,p(d,v||lg(hell(c,.2),dkl(c,.17),.35,1))+i+`<path d="${d}" fill="none" stroke="${F(dkl(c,.7))}" stroke-width="${7*s}" opacity="${sa}" transform="translate(${-2.6*s} ${-2.6*s})"/>`+`<path d="${d}" fill="none" stroke="${F(hell(c,.8))}" stroke-width="${2.6*s}" opacity="${li}" transform="translate(${1.7*s} ${1.7*s})"/>`)+(k?l(d,lin(c),lw):'');
// Holz mit Maserung
const holz=(d,c,x,y,w,h,o={})=>{let g='';const q=o.quer;for(let i=0;i<(q?w:h)/5;i++){const a=2+i*5+(i*7%3),b=(i*5%4)-1.5;g+=q?`M${x+a} ${y}q${b} ${h/2} 0 ${h}`:`M${x} ${y+a}q${w/4} ${b} ${w/2} 0t${w/2} 0`}return f(d,c,{...o,i:l(g,dkl(c,.6),.9,.5)+(o.i||'')})};
const blatt=(x,y,w,len,a,c)=>{const d=`M0 0C${-w} ${-len*.3} ${-w*.75} ${-len*.82} 0 ${-len}C${w*.75} ${-len*.82} ${w} ${-len*.3} 0 0Z`,h=`M0 0C${w} ${-len*.3} ${w*.75} ${-len*.82} 0 ${-len}Z`;let r='';for(let i=1;i<5;i++)r+=`M0 ${-len*i*.18}l${-w*.5} ${-len*.1}M0 ${-len*i*.18}l${w*.5} ${-len*.1}`;
 return`<g transform="translate(${x} ${y}) rotate(${a})">${p(d,lg(hell(c,.28),dkl(c,.12),0,1))}${p(h,dkl(c,.5),.32)}${l(r,hell(c,.6),.8,.55)}${l(`M0 0V${-len*.92}`,hell(c,.65),1.5,.9)}${l(d,lin(c),1.9)}</g>`};
// Schatten am Boden (weich) + Umriss um die ganze Figur
const fert=(schatten,bild,flach)=>{const a='nq'+(++u),b='nq'+(++u),D=defs;defs='';const sw=stift.sw();
 return`<g data-neu="1"><defs>${D}<filter id="${a}" filterUnits="userSpaceOnUse" x="-30" y="-30" width="360" height="260" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${flach?1.6:3.2}"/></filter>
 <filter id="${b}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.15"/><feComponentTransfer result="o"><feFuncA type="linear" slope="9" intercept="-1.1"/></feComponentTransfer><feFlood flood-color="${sw?'#222':'#2a1526'}"/><feComposite in2="o" operator="in" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${a})" fill="${sw?'#222':'#1a0a1e'}" opacity="${sw?.28:.5}">${schatten.map(d=>`<path d="${d}"/>`).join('')}</g><g filter="url(#${b})">${bild}</g></g>`};
const HO='#c98545',HD='#8f5429',MS='#e2ae48';
const ST='#b9c5d6',EI='#5a5570';
// rundes Rohr: Rand, Farbe, Lichtlinie
const ro=(d,c,w=5,h=1)=>l(d,lin(c),w+3)+l(d,dkl(c,.12),w)+l(d,c,w*.7)+(h?`<g transform="translate(${-w*.14} ${-w*.18})">${l(d,hell(c,.65),w*.24,.85)}</g>`:'');
const dampf=(ds,o=.75)=>ds.map(d=>l(d,'#b5a9b8',5.2,o*.5)+l(d,'#ffffff',3.4,o)).join('');
const kugel=(x,y,r,c,o={})=>f(el(x,y,r),c,{v:rg([[0,hell(c,.65)],[.45,c],[1,dkl(c,.45)]],.32,.28,.85),s:Math.min(1,r/11),lw:1.8,...o});
const stern=(x,y,r)=>Array.from({length:10},(_,i)=>{const w=-Math.PI/2+i*Math.PI/5,s=i%2?r*.45:r;return`${i?'L':'M'}${n(x+Math.cos(w)*s)} ${n(y+Math.sin(w)*s)}`}).join('')+'Z';
const auge=(x,y,r=4)=>p(el(x,y,r,r*1.15),'#2a1a22')+p(el(x-r*.3,y-r*.4,r*.38),'#ffffff')+p(el(x+r*.35,y+r*.45,r*.2),'#ffffff',.7);
const glas=(d,a='#d9f3fa',b='#6fa9c4')=>f(d,a,{v:lg(a,b,.6,1),s:.5,lw:1.8,sa:.2});
// Zahnrad mit Speichen aus Metall
const rad=(x,y,r,z,c)=>{let d='';const q=Math.PI*2/z,a=r*.83;for(let i=0;i<z;i++)for(const[t,s]of[[-.31,a],[-.19,r],[.19,r],[.31,a]]){const v=(i+t)*q;d+=`${d?'L':'M'}${n(x+Math.cos(v)*s)} ${n(y+Math.sin(v)*s)}`}
 let sp='';for(let i=0;i<5;i++)sp+=`M${x} ${y}L${n(x+Math.cos(i*1.257+.4)*r*.64)} ${n(y+Math.sin(i*1.257+.4)*r*.64)}`;
 return f(d+'Z',c,{v:metall([dkl(c,.1),hell(c,.75),c,dkl(c,.5)]),s:Math.min(1,r/20),lw:1.8})+p(el(x,y,r*.63),'#2a1626')+l(el(x,y,r*.63),lin(c),1.6)+l(sp,lin(c),r*.2+2.6)+l(sp,c,r*.2)+l(sp,hell(c,.6),r*.06,.8)+f(el(x,y,r*.27),c,{v:rg([[0,hell(c,.7)],[1,dkl(c,.25)]]),s:.4,lw:1.5})+p(el(x,y,r*.09),'#2a1626')};
const gold=()=>metall(['#c98d2e','#fff0b0','#e2ae48','#9a6420']);
Kr.fein={F,gold,mix,lg,rg,metall,rr,el,hell,dkl,lin,l,p,clip,f,holz,blatt,fert,ro,dampf,kugel,stern,auge,glas,rad,n,HO,HD,MS,ST,EI,verlauf:i=>{const D=defs;defs='';return`<defs>${D}</defs>${i}`}};
}

/* Heranzoomen (js/nah.js): alles, was die Grafikkarte zeichnet (WebGL 2), von hinten nach vorn:
   Landschaft der Startseite (vergrößert, hinten weich) · Boden mit echter Perspektive (Wasser spiegelt, Wiese, Sand, Schnee) · Halme · Sitzplatz · Tier · unscharfe Halme ganz vorn.
   Räumliche Rechnung: f Brennweite, s Bildpunkte je cm beim Tier, (ax, ay) sein Fuß oder seine Wasserlinie, hy der Horizont. Daraus folgt die Höhe der Kamera
   hc = (ay − hy) / s. Ein Bodenpunkt in der Höhe y hat den Maßstab sy = (y − hy) / hc, er liegt dz = f / sy − f / s hinter dem Tier.
   Dieselbe Rechnung gilt vom ersten Bild (Startseite) bis zum letzten (ganz nah), deshalb fährt die Kamera wirklich über den Boden. */
window.NahBild = (() => {
"use strict";
const RAUSCH = `
float hs(vec2 p){uvec2 u=uvec2(ivec2(p)+ivec2(32768));u=u*uvec2(1597334673u,3812015801u);uint n=(u.x^u.y)*1597334673u;return float(n>>8)*(1./16777216.);}
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*n2(p)+.27*n2(p*2.07+7.3)+.15*n2(p*4.1+3.1)+.08*n2(p*8.3+1.7);}`;
const VQ = `#version 300 es
in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
/* Weichzeichnen: hinab und wieder hinauf */
const FAB = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 q;void main(){o=(texture(t,u)*4.+texture(t,u+q)+texture(t,u-q)+texture(t,u+vec2(q.x,-q.y))+texture(t,u+vec2(-q.x,q.y)))/8.;}`;
const FAUF = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 q;void main(){o=(texture(t,u+vec2(-2.*q.x,0))+texture(t,u+vec2(2.*q.x,0))+texture(t,u+vec2(0,2.*q.y))+texture(t,u+vec2(0,-2.*q.y))+2.*(texture(t,u+q)+texture(t,u-q)+texture(t,u+vec2(q.x,-q.y))+texture(t,u+vec2(-q.x,q.y))))/12.;}`;
/* Welt: Landschaft hinten und Boden */
const FW = `#version 300 es
precision highp float;precision highp int;out vec4 o;
uniform vec2 R,seite,ver,A;uniform float dehn,pr,k,wl,f,s,L,T,e,un,ein,art,luft,wind,glanz,schnee,uferab,zug,dir;uniform vec3 li,F1,F2,F3,sch;uniform vec2 G;uniform vec4 T4;uniform vec3 Tt;uniform float Tal,Tm;
uniform sampler2D bg,bg1,bg2,tier;${RAUSCH}
vec3 land(vec2 p,float b){vec2 u=abs((p-ver)/k/seite);u=clamp(1.-abs(1.-u),vec2(.001),vec2(.999));vec3 c=b<1.?mix(texture(bg,u).rgb,texture(bg1,u).rgb,clamp(b,0.,1.)):mix(texture(bg1,u).rgb,texture(bg2,u).rgb,clamp(b-1.,0.,1.));return c;}
vec4 dort(vec2 p,float m){vec2 u=(p-T4.xy)/T4.zw+.5;u.x=dir>0.?u.x:1.-u.x;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);return textureLod(tier,Tm>.5?vec2(u.x,1.-u.y):u,m)*vec4(Tt,1.)*Tal;}
/* kleine Wellen: Steigung quer und in die Tiefe, was kleiner als ein Bildpunkt ist, fällt weg */
vec2 welle(vec2 p,float px,float pz){vec2 g=vec2(0);float a=1.,q=1.;for(int i=0;i<5;i++){vec2 r=vec2(p.x*(.55+.1*float(i)),p.y)*q+vec2(T*(.10+.07*float(i)),-T*(.22+.12*float(i)))*(1.+.4*float(i));float h=.02,w=smoothstep(.9,.12,max(px,pz*.8)*q);if(w>0.){float n=n2(r);g+=vec2(n2(r+vec2(h,0))-n,n2(r+vec2(0,h))-n)/h*a*w;}a*=.62;q*=1.95;}return g;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/pr;float hy=wl*k+ver.y,W=R.x/pr,H=R.y/pr;vec3 c=land(p,un);
  if(luft>0.){/* Wolkenfetzen ziehen vorbei */vec2 q=vec2(p.x+dir*T*70.,p.y*2.6)/H;float w=smoothstep(.46,.86,fb(q*1.7+vec2(0,3)))*.55+smoothstep(.55,.9,fb(q*vec2(3.1,3.6)+vec2(dir*T*.10,9.)))*.25;c=mix(c,min(vec3(1.),mix(c,li*1.02+.03,.75)),w*luft*.62);}
  if(art>.5&&p.y>hy){
    float hc=(A.y-hy)/s,t=p.y-hy,sy=t/hc,X=(p.x-A.x)/sy,dz=f/sy-f/s,px=1./sy/L/pr*2.,pz=f/(sy*t)/L/pr*2.;vec2 q=vec2(X,dz)/L;
    /* am Anfang der Boden der Startseite, dann blendet der nahe Boden darüber */
    /* reicht er nicht bis zum Bildrand, wird er gedehnt */ vec3 alt=land(vec2(p.x,hy+(p.y-hy)*min(dehn,(seite.y-wl)*k/max(1.,H-hy))),un),b;
    float wasser=art<2.5?1.:0.,rand=0.;if(uferab>0.){float g=uferab+.5*(fb(vec2(q.x*.35,2.))-.5);rand=smoothstep(g-.05,g+.12+pz*.5,q.y);wasser=rand;}
    vec3 bw=vec3(0),bl=vec3(0);
    if(wasser>0.){
      vec2 n=welle(q*(art>1.5&&art<2.5?1.5:2.1),px*2.,pz*2.)*(.10+.22*wind);
      float r=length(vec2(q.x*.8,q.y*1.05));if(uferab<=0.){float z=0.;for(int i=0;i<3;i++){float ta=T*.42+float(i)*.37,al=fract(ta);float rr=.32+al*2.0;z+=sin((r-rr)*26.)*exp(-pow((r-rr)*7.,2.))*(1.-al)*smoothstep(0.,.18,al);}n+=normalize(q+1e-4)*z*.20*smoothstep(1.,.15,pz);}
      float nah=smoothstep(0.,.42,t/H),fre=mix(.95,.52,nah)-n.y*.55;vec2 sp=vec2(p.x+n.x*H*.20,hy-t*.94-n.y*H*.30*(.25+nah));sp.y=min(sp.y,hy-1.);
      vec3 hi=land(sp,max(un,.35));vec3 tf=mix(F1,F2,clamp(.45+n.y*1.2,0.,1.))*li;bw=mix(tf,hi,clamp(fre,.12,.96));bw*=1.+n.y*.35;
      vec4 ti=dort(vec2(p.x+n.x*L*s*.10,2.*A.y-p.y-n.y*L*s*(.05+.10*clamp((p.y-A.y)/(L*s),0.,1.))),1.2);if(p.y>A.y-L*s*.05&&uferab<=0.)bw=mix(bw,ti.rgb/max(ti.a,.01)*.80+tf*.10,ti.a*.72*smoothstep(1.35,.1,(p.y-A.y)/(L*s))*smoothstep(-.04,.03,(p.y-A.y)/(L*s)));
      if(uferab<=0.){float dk=exp(-pow(max(0.,length(vec2(q.x*1.7,q.y*3.2))-.62)*5.,2.));bw*=1.-.22*dk*zug;}
      float gx=(p.x-G.x)/(W*.10+t*.55),fu=smoothstep(.10,.34,n.y+n.x*.4+.10*n2(q*9.+T));bw+=sch*fu*exp(-gx*gx)*glanz*.75;bw+=(li*.5+.5)*pow(max(0.,n.y*2.1),3.)*.14;
      if(art>1.5&&art<2.5){float sm=smoothstep(.60,.80,fb(vec2(q.x*.8+T*.05,q.y*1.6-T*.12)))*smoothstep(.35,.75,n2(q*7.+T*.2));bw=mix(bw,li*.95+.05,sm*.35);}
    }
    if(wasser<1.){
      if(art<3.5){ /* Wiese */ float v=fb(q*vec2(1.3,.8)),v2=fb(q*vec2(7.,3.)+4.);bl=mix(F1*.62,F2,.25+.55*v)*(.72+.45*v2);bl=mix(bl,mix(F1,F2,.5),smoothstep(.3,1.6,pz));}
      else if(art<4.5){ /* Sand */ float ko=smoothstep(.09,.01,px),v=fb(q*vec2(.9,.7)),g=n2(q*vec2(95.,70.))*.6+n2(q*vec2(210.,150.))*.4,ri=sin((q.y*5.+1.6*fb(q*1.2)+q.x*.5)*6.28)*smoothstep(.5,.05,pz);bl=mix(F2,F1,.55+.5*(v-.5)+.09*ri)*(1.+(g-.5)*.34*ko);
        vec2 z=q*vec2(9.,7.),iz=floor(z);float w=hs(iz+7.),d=length((z-iz-.5-.3*(vec2(hs(iz),hs(iz+3.))-.5))*vec2(1.,1.5));if(w>.86){float ra=.10+.14*hs(iz+11.);float m=smoothstep(ra,ra-.05,d);bl=mix(bl,mix(vec3(.45,.40,.36),vec3(.93,.89,.82),hs(iz+5.))*(1.1-d*1.2),m*smoothstep(.25,.05,px*9.)*.85);}}
      else { /* Schnee */ float v=fb(q*vec2(.8,.9)),v2=fb(q*vec2(3.2,2.4)+2.),h=fb(q*vec2(.8,.9)+vec2(.03,.05));bl=mix(F2,F1,clamp(.62+(v-h)*9.+.35*(v2-.5),0.,1.));float gl=step(.9965,hs(floor(q*vec2(240.,160.))))*smoothstep(.03,.005,px);bl+=gl*.5;}
      bl*=li;if(uferab<=0.||q.y<uferab){float sd=exp(-pow(length(vec2((q.x-.03)*3.2,q.y*3.4)),2.)*1.1)+.55*exp(-pow(length(vec2((q.x-.16)*2.,q.y*2.6)),2.));bl*=1.-(art>4.5?.30:.46)*clamp(sd,0.,1.)*zug;}
      bl=mix(bl,land(vec2(p.x,hy+2.),2.),smoothstep(5.,40.,q.y)*.85);
    }
    b=mix(bl,bw,wasser);/* der Horizont liegt weit hinter der Schärfe: kein harter Strich */float eo=smoothstep(0.,1.,ein*2.2-length((p-A)*vec2(1.,1.5))/H*1.1);/* vom Tier aus nach außen */c=mix(alt,b,max(eo,step(.999,ein))*smoothstep(0.,1.+H*.05*e,t));
  }
  c+=(hs(gl_FragCoord.xy)-.5)*.008;vec2 v=(p/vec2(W,H)-.5);c*=1.-e*.20*smoothstep(.30,.95,dot(v,v)*2.1);o=vec4(c,1.);
}`;
/* ---------- Unschärfe wie bei einer lichtstarken Kamera (S.blende = Durchmesser der Öffnung in cm) ----------
   Dünne Linse: Ein Punkt mit dem Maßstab sy wird zu einer Scheibe mit dem Durchmesser blende · |s − sy|. Ganz hinten (sy = 0) sind das blende · s, beim Tier null, davor wächst sie wieder.
   Gemittelt wird über die Scheibe und in linearem Licht, helle Punkte zählen mehr (auf dem Film sind sie viel heller, als ein Bild es zeigen kann) und werden deshalb zu Lichtscheiben.
   Vier Schritte: FERN (Landschaft in halber Auflösung) → Scheiben → WELT ins Zwischenbild (Wasser spiegelt die unscharfe Landschaft) → Scheiben je nach Tiefe → WELT auf den Schirm, scharf nur in der Ebene des Tiers */
const FB = `#version 300 es
precision highp float;out vec4 o;uniform vec2 M,L0,L1,ver,seite;uniform float k;uniform sampler2D bg;void main(){vec2 p=L0+vec2(gl_FragCoord.x,M.y-gl_FragCoord.y)/M*L1,u=abs((p-ver)/k/seite);u=clamp(1.-abs(1.-u),vec2(.001),vec2(.999));o=vec4(texture(bg,u).rgb,1.);}`;
/* q Bildpunkte je Seitenpunkt, d größter Durchmesser in Seitenpunkten, tiefe 1 = Durchmesser je Zeile verschieden (Wasser), auge wie stark die Scheiben zum Rand hin zur Katzenaugenform werden, licht Gewicht der hellen Punkte */
const ZAHL = 160, FS_ = `#version 300 es
precision highp float;out vec4 o;uniform sampler2D t;uniform vec2 M;uniform float q,d,tiefe,ay,hy,auge,licht,lod;
float gr(float y){return tiefe<.5?d:max(0.,d*min(abs(1.-max(0.,y-hy)/(ay-hy)),1.25)-1.5);}
void main(){vec2 g=gl_FragCoord.xy,v=g/M*2.-1.;float y0=(M.y-g.y)/q,r=gr(y0)*.5*q;if(r<.6){o=textureLod(t,g/M,0.);return;}
  vec3 a=vec3(0);float n=0.;vec2 e=v*auge;for(int i=0;i<${ZAHL};i++){float f=sqrt((float(i)+.5)/${ZAHL}.),w=float(i)*2.39996323;vec2 k=f*vec2(cos(w),sin(w));float s=smoothstep(1.06,.98,length(k+e));if(s<=0.)continue;vec2 z=g+k*r;
    if(tiefe>.5)s*=clamp(gr((M.y-z.y)/q)*.5*q-f*r+1.5,0.,1.);if(s<=0.)continue;
    vec2 u=z/M;vec3 c=textureLod(t,u,lod*min(1.,r/8.)).rgb,m=textureLod(t,u,4.5).rgb;float h=max(0.,dot(c-m,vec3(.3,.5,.2)));s*=(1.+licht*h*h)*(.92+.16*f*f*f*f);a+=c*c*s;n+=s;}
  o=vec4(n>0.?sqrt(a/n):textureLod(t,g/M,0.).rgb,1.);}`;
const FWB = FW.replace(/vec3 land\(vec2 p,float b\)\{[^\n]*/, `uniform sampler2D LB,WB;uniform vec2 L0,L1;uniform float stufe,blende;
vec3 land(vec2 p,float b){vec2 u=abs((p-ver)/k/seite);u=clamp(1.-abs(1.-u),vec2(.001),vec2(.999));vec2 w=(p-L0)/L1;w=clamp(1.-abs(1.-abs(w)),vec2(.002),vec2(.998));return mix(texture(bg,u).rgb,texture(LB,vec2(w.x,1.-w.y)).rgb,smoothstep(1.5,7.,blende));}`)
  .replace("vec4 ti=dort", "float un2=blende*min(abs(1.-t/(A.y-hy)),1.25);if(stufe>.5)bw=mix(bw,texture(WB,vec2(p.x/W,1.-p.y/H)).rgb,smoothstep(1.2,4.5,un2));if(stufe>.5){vec4 ti=dort")
  .replace("smoothstep(-.04,.03,(p.y-A.y)/(L*s)));", "smoothstep(-.04,.03,(p.y-A.y)/(L*s)));}")
  .replace("bw+=sch*fu", "if(stufe<.5||un2<4.5)bw+=(1.-stufe*smoothstep(1.2,4.5,un2))*sch*fu").replace("bw+=(li*.5+.5)*pow", "bw+=(1.-stufe*smoothstep(1.2,4.5,un2))*(li*.5+.5)*pow")
  .replace("c+=(hs(gl_FragCoord.xy)-.5)*.008;", "if(stufe<.5){o=vec4(c,1.);return;}c+=(hs(gl_FragCoord.xy)-.5)*.008;");
/* Schneeflocken in der Luft: jede eine Scheibe, so groß wie ihre Unschärfe. i: Ort x, y (0..1), Abstand hinter dem Tier in Körperlängen, Größe in cm · j: Zufall */
const VK = `#version 300 es
in vec2 a;in vec4 i;in vec4 j;uniform vec2 W;uniform float s,f,L,T,blende,vorn,e;out vec2 u,m;out float al,ra;void main(){gl_Position=vec4(2.);if((i.z<0.)!=(vorn>.5))return;float sy=1./(i.z*L/f+1./s);if(sy<0.)return;
  float g=i.w*sy,d=blende*abs(1.-sy/s),r=.5*sqrt(g*g+d*d);vec2 R=W+2.*r,p=vec2(i.x+(j.x-.5)*T*.02,i.y+T*(7.+5.*j.y)*sy/W.y)*1.;p=fract(p)*R-r;p.x+=sin(T*(.5+j.z)+j.w*6.3)*2.2*sy;
  u=a;m=(p/W-.5)*2.;ra=r;al=e*clamp(g*g/(4.*r*r)*9.,.0,1.)*.8;al=min(al,mix(.62,vorn>.5?.10:.13,smoothstep(2.,15.,r)));gl_Position=vec4((p.x+a.x*(r+1.))/W.x*2.-1.,1.-(p.y+a.y*(r+1.))/W.y*2.,0.,1.);}`;
const FK = `#version 300 es
precision highp float;in vec2 u,m;in float al,ra;out vec4 o;uniform vec3 ton;uniform float pr,auge;void main(){float r=length(u),q=1./(ra*pr),a=smoothstep(1.,1.-q*2.5-.05,r)*smoothstep(1.,1.-q*2.5-.05,length(u+m*auge*vec2(1.,1.)*step(6.,ra)));a*=.85+.3*r*r*r;o=vec4(ton,1.)*a*al;}`;
/* Lichtpunkte, die zu Scheiben werden. i: x, y, Stärke, Zufall · j: Farbe, Art. Art 0 ein heller Punkt der Landschaft (Ort dort), 1 sein Spiegelbild im Wasser, 2 ein Glitzern auf dem Wasser (x, Abstand in Körperlängen) */
const VL = `#version 300 es
in vec2 a;in vec4 i;in vec4 j;uniform vec2 W,A,ver;uniform float s,f,L,T,blende,k,hy,sx;out vec2 u,m;out vec3 c;out float ra;void main(){gl_Position=vec4(2.);vec2 p;float r=blende*.5,st=i.z;
  if(j.w<1.5){p=ver+k*i.xy;st*=.93+.07*sin(T*(.6+i.w)+i.w*40.);if(j.w>.5){float t=(hy-p.y)/.94;p=vec2(p.x+sin(T*.9+i.w*50.)*2.,hy+t);st*=.42*(.75+.25*sin(T*(1.4+i.w)+i.w*90.))*smoothstep(1.,.55,t/(A.y-hy));}}
  else{float sy=1./(i.y*L/f+1./s);if(sy<0.)return;p=vec2(sx+i.x*W.x*(.30+.30*sy/s),hy+(A.y-hy)*sy/s);r*=min(abs(1.-sy/s),1.25);float q=sin(T*(.7+1.1*i.w)+i.w*77.);st*=smoothstep(.35,1.,q);}
  if(st<.01||r<.8)return;u=a;m=(p/W-.5)*2.;c=j.rgb*st*smoothstep(3.,22.,blende);ra=r;gl_Position=vec4((p.x+a.x*(r+1.))/W.x*2.-1.,1.-(p.y+a.y*(r+1.))/W.y*2.,0.,1.);}`;
const FL = `#version 300 es
precision highp float;in vec2 u,m;in vec3 c;in float ra;out vec4 o;uniform float pr;void main(){float q=min(.5,2./(ra*pr))+.03,r=length(u),a=smoothstep(1.,1.-q,r)*smoothstep(1.,1.-q,length(u+m*.32));o=vec4(min(c*a*(.80+.28*r*r*r*r),vec3(1.)),1.);}`;
/* Flache Bilder: Sitzplatz, Pflanze, kleines Bild vom Anfang, gerechnetes Tier, weiche Ebenen */
const VF = `#version 300 es
in vec2 a;uniform vec4 r;uniform vec2 W;uniform float dir,rot;out vec2 u;void main(){u=a*.5+.5;vec2 q=a*.5*r.zw;q.x*=dir;float c=cos(rot),s=sin(rot);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);vec2 p=r.xy+q;gl_Position=vec4(p.x/W.x*2.-1.,1.-p.y/W.y*2.,0.,1.);}`;
const FF = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform float al,um,lod,weht,zeit,saum;uniform vec3 ton;void main(){vec2 v=um>.5?vec2(u.x,1.-u.y):u;if(weht>0.){float h=1.-v.y;v.x+=weht*h*h*(sin(zeit*1.3+h*1.6)+.5*sin(zeit*2.9+h*3.));}vec4 c=textureLod(t,v,lod);if(lod<.01)c=texture(t,v);if(saum>0.)c*=smoothstep(0.,saum,u.x)*smoothstep(0.,saum,1.-u.x)*smoothstep(0.,saum,1.-u.y);o=vec4(c.rgb*ton,c.a)*al;}`;
/* Platte: eine Kachel oder die Suchleiste der Startseite als fester Körper, auf dem (oder an dem) der Vogel sitzt. Gerechnet wird in den Maßen der Seite, deshalb ist das erste Bild
   dasselbe wie dort und die Kante bleibt bei jeder Nähe scharf. q Ort auf dem Element, F Fuß des Vogels, sv Hälfte der sichtbaren Dicke, mat 0 Kachel, 1 Glas, 2 Karte, hn Schneehöhe */
const FQ = `#version 300 es
precision highp float;precision highp int;out vec4 o;
uniform vec2 R,A,F,G,sv,seite,ver;uniform float pr,z,ra,mat,e,un,k,L,sn,vor,nacht,seitlich;uniform vec3 li,a3,ton,sf;uniform vec4 tr;uniform sampler2D t,hn,bg,bg1,bg2;${RAUSCH}
vec3 land(vec2 p,float b){vec2 u=clamp((p-ver)/k/seite,vec2(.001),vec2(.999));return b<1.?mix(texture(bg,u).rgb,texture(bg1,u).rgb,clamp(b,0.,1.)):mix(texture(bg1,u).rgb,texture(bg2,u).rgb,clamp(b-1.,0.,1.));}
float rr(vec2 q){vec2 d=abs(q-G*.5)-G*.5+ra;return length(max(d,0.))+min(max(d.x,d.y),0.)-ra;}
float rand(float x){float d=min(x,G.x-x);return d<ra?ra-sqrt(max(0.,ra*ra-(ra-d)*(ra-d))):0.;}
float ho(float x){float u=x/G.x,d=1.6/G.x;return (texture(hn,vec2(u-d,.5)).r+2.*texture(hn,vec2(u,.5)).r+texture(hn,vec2(u+d,.5)).r)*.25;}
float relief(vec2 q){vec2 a=mat2(.8,.6,-.6,.8)*q,b=mat2(.28,.96,-.96,.28)*q,c=mat2(.96,-.28,.28,.96)*q;return n2(a*.32+3.)*1.1+n2(b*.83+1.)*.42+n2(c*2.1)*.16+n2(a*5.3)*.06;}
vec4 bild(vec2 q){vec2 u=(q-tr.xy)/tr.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return texture(t,u);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/pr,q=(p-A)/z+F,qf=q-sv;float px=1./(z*pr);vec3 l=normalize(vec3(-.42,.78,.52));
  float df=rr(qf),dm=df;for(int i=1;i<9;i++)dm=min(dm,rr(q-sv*(1.-float(i)*.25)));
  float da=clamp(.5-dm/px,0.,1.),fr=clamp(.5-df/px,0.,1.),nah=smoothstep(0.,.3,e);vec4 aus=vec4(0);
  vec2 g=vec2(rr(qf+vec2(.05,0))-rr(qf-vec2(.05,0)),rr(qf+vec2(0,.05))-rr(qf-vec2(0,.05)));g/=max(length(g),1e-4);
  vec3 weiss=mix(vec3(1),li,nah);
  if(vor<.5){
    /* Schatten in der Luft dahinter wie auf der Startseite */
    float s=mat<.5?.10*exp(-pow(max(0.,rr(q-vec2(0,7.))+9.)/13.,2.)):mat<1.5?.09*exp(-pow(max(0.,rr(q-vec2(0,9.))+10.)/16.,2.)):.08*exp(-pow(max(0.,rr(q-vec2(0,8.))+9.)/15.,2.));aus=vec4(vec3(.10,.14,.24)*s,s);
    if(dm<px){
      float rb=mat<.5?1.15:mat<1.5?.9:1.5,w=clamp(1.+df/rb,0.,1.);vec3 n=normalize(vec3(vec2(g.x,-g.y)*sin(w*1.45),cos(w*1.45))),h=normalize(l+vec3(0,0,1.));vec3 c;
      float quer=seitlich>.5?(q.y-F.y)/(.30*L):(q.x-F.x-.03*L)/(.12*L),ao=exp(-quer*quer);
      if(mat<.5||mat>1.5){
        vec4 b=bild(clamp(qf,vec2(.4),G-.4));vec2 inn=qf-g*max(0.,df+3.);vec4 rnd=bild(clamp(inn,vec2(.4),G-.4));/* Kachel aus Glas (a3.x): die Landschaft scheint durch */ if(mat<.5&&a3.x>.5){vec3 la=land(p,max(un,.9));b=vec4(b.rgb+la*(1.-b.a),1.);rnd=vec4(rnd.rgb+la*(1.-rnd.a),1.);}if(mat>1.5){b=vec4(mix(land(p,max(un,1.4)),ton,a3.x),1.);rnd=b;}
        c=b.rgb/max(b.a,.02);if(b.a<.5)c=rnd.rgb/max(rnd.a,.02);vec3 kante=rnd.rgb/max(rnd.a,.02);
        float hl=mix(1.,.80+.385*dot(n,l),nah);vec3 vorn=c*hl;
        /* Glasur: ganz schwache Spiegelung des Himmels, feine Unebenheit */
        float wol=fb(qf*.055+3.);vorn=mix(vorn,vorn+.10*(land(vec2(p.x,ver.y+wol*seite.y*k*.35),2.)-.35),nah*.55);vorn*=1.+nah*((n2(qf*7.)-.5)*.012+(n2(qf*23.)-.5)*.010);
        vorn+=pow(max(dot(n,h),0.),70.)*.42*w*nah*weiss;vorn*=1.-.30*nah*ao*exp(-max(-df,0.)/(.035*L));
        float u=clamp(df/max(2.*length(sv),1e-3),0.,1.);vec3 oben=kante*(seitlich>.5?.93:1.10)+.05*land(vec2(p.x,ver.y+seite.y*k*.2),2.);oben*=1.-.10*u;oben*=1.-.40*ao*(1.-.35*u);oben+=.10*smoothstep(.12,.0,u);
        c=mix(oben,vorn,fr)*mix(vec3(1),li,nah*.55);
      }else{
        /* Glas: am Rand bricht es das Licht, innen sieht man die Landschaft hindurch */
        float eb=clamp(1.+df/6.,0.,1.),bi=eb*eb*eb;vec3 d=land(p-g*bi*15.*z*nah,max(un*.9,.55*nah));vec2 ri=vec2(.342,.940);float tt=dot(qf-G*.5,ri)/(G.x*.342+G.y*.940)+.5,a=tt<.45?mix(a3.x,a3.y,tt/.45):mix(a3.y,a3.z,(tt-.45)/.55);
        d=mix(d,weiss,a);float ring=smoothstep(mix(1.,.32,nah),mix(.6,.14,nah),-df)*smoothstep(-px,0.,-df);d=mix(d,weiss,ring*a3.x*mix(1.,.35,nah));d=mix(d,weiss,(1.-nah)*a3.x*1.2*smoothstep(1.6,.2,-df)*max(0.,-g.y));
        float unten=smoothstep(.2,1.,g.y),licht=pow(max(dot(n,h),0.),48.)*w;d+=nah*weiss*(licht*.38+bi*.09*max(0.,-g.y)+bi*unten*.12+.055*exp(-pow((-df-4.6)/.45,2.))*max(0.,-g.y*.8+.1));d*=1.-nah*.16*bi*abs(g.x);d*=1.-nah*.10*exp(-pow((-df-2.9)/.8,2.));
        d*=1.-.20*nah*ao*exp(-max(-df,0.)/(.06*L));vec4 b=bild(qf);d=d*(1.-b.a)+b.rgb*mix(vec3(1),li,nah*.6);
        float u=clamp(df/max(2.*length(sv),1e-3),0.,1.);vec3 oben=mix(land(p-vec2(0,18.*z*nah),1.2),weiss,.30+.18*u);oben*=1.-.40*ao*(1.-.3*u);oben+=weiss*(.22*smoothstep(.14,0.,u)+.20*smoothstep(.84,1.,u));c=mix(oben,d,fr);
      }
      aus=mix(aus,vec4(min(c,vec3(1.)),1.),da);
    }
  }
  if(sn>.5){
    float h=ho(q.x)*step(0.,q.x)*step(q.x,G.x),fein=nah*(fb(vec2(q.x*.55,7.))-.5);h=h>.3?h+fein*1.1:0.;float T=rand(q.x),ob=T-h-sv.y*.6+.3,un1=T+sv.y+.3+min(1.,h/5.)*(1.2+1.5*nah*fb(vec2(q.x*.5,2.)));
    if(vor>.5)ob=max(ob,F.y-L*(.012+.030*n2(vec2(q.x*24./L,1.)))+max(0.,abs(q.x-F.x)-.10*L)*.10);
    float a=h>.3?smoothstep(-px,px,q.y-ob)*smoothstep(px,-px,q.y-un1):0.;if(vor>.5)a*=smoothstep(.34*L,.18*L,abs(q.x-F.x));
    if(vor<.5&&a<1.&&h>.3){float s=.24*smoothstep(3.6,0.,q.y-un1)*step(un1-1.,q.y)*da;aus.rgb*=1.-s;}
    if(a>0.){float v=clamp((q.y-(T-h-sv.y*.6))/(h+1.8+1.6*sv.y),0.,1.),bu=relief(q+vec2(.12,.16))-relief(q-vec2(.12,.16)),hs1=ho(q.x+1.)-ho(q.x-1.);
      vec3 hell=mix(sf,vec3(1),.55),tief=mix(sf,vec3(.57,.67,.82),.55);vec3 c=mix(hell,sf,smoothstep(0.,.45,v));c=mix(c,tief,smoothstep(.4,1.,v));c*=1.+nah*(clamp(bu*.55,-.11,.09)-hs1*.03);
      float ko=n2(q*26.);c*=1.+nah*(ko-.5)*.035;c+=nah*step(.9955,hs(floor(q*13.)))*smoothstep(.5,.1,length(fract(q*13.)-.5))*.4*(1.-v);float quer=(q.x-F.x)/(.15*L);c*=1.-.26*nah*exp(-quer*quer)*smoothstep(F.y-.10*L,F.y+.02*L,q.y);c+=.30*smoothstep(1.1,0.,q.y-(T-h-sv.y*.6))*(1.-.6*nacht)*(1.-nah*.6);
      c*=mix(vec3(1),min(vec3(1),li*1.05+.02),nah*nacht);aus=mix(aus,vec4(min(c,vec3(1.)),1.),a);}
  }
  if(aus.a<.002)discard;o=aus;
}`;
/* Halme: jeder ein schmaler, gebogener Streifen */
const VH = `#version 300 es
in vec2 a;in vec4 i;in vec4 j;uniform vec2 W;uniform vec2 A;uniform float hy,s,f,L,T,wuchs,wind,pr;out vec4 v;out float w;
void main(){float hc=(A.y-hy)/s,sy=1./(i.y*L/f+1./s);if(sy<0.||sy>s*7.){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 fu=vec2(A.x+i.x*L*sy,hy+hc*sy);float h=i.z*L*sy*wuchs,t=a.y,bo=i.w+wind*(.10+.10*sin(T*1.5+i.x*1.7+i.y*.9)+.05*sin(T*3.7+j.y*6.)),bx=j.z*L*sy,breit=max(bx,1.15/pr)*(1.-pow(t,2.2));
  vec2 p=fu+vec2(bo*h*t*t,-h*t*(1.-.22*abs(bo)*t));vec2 ta=normalize(vec2(2.*bo*t,-1.));p+=vec2(-ta.y,ta.x)*a.x*breit*.5;gl_Position=vec4(p.x/W.x*2.-1.,1.-p.y/W.y*2.,0.,1.);v=vec4(j.x,t,j.w,a.x);w=clamp(bx*pr/1.15,.25,1.);}`;
const FH = `#version 300 es
precision highp float;in vec4 v;in float w;out vec4 o;uniform vec3 li,F1,F2,F3;uniform float al;void main(){vec3 c=mix(F1*.42,mix(F2,F3,v.x),smoothstep(0.,.85,v.y));c*=.86+.30*v.z;c*=1.+.16*v.w;c+=F3*.20*smoothstep(.5,1.,v.y);float x=al*w*smoothstep(0.,.10,v.y);o=vec4(min(vec3(1.),c*li),1.)*x;}`;
/* Blütentupfer zwischen den Halmen */
const VP = `#version 300 es
in vec2 a;in vec4 i;in vec4 j;uniform vec2 W,A;uniform float hy,s,f,L,T,wuchs,wind;out vec2 u;out vec3 c;void main(){float hc=(A.y-hy)/s,sy=1./(i.y*L/f+1./s);if(sy<0.||sy>s*5.){gl_Position=vec4(2.);return;}float h=i.z*L*sy*wuchs;vec2 p=vec2(A.x+i.x*L*sy+wind*h*.10*sin(T*1.5+i.x*1.7),hy+hc*sy-h);p+=a*i.w*L*sy*wuchs*vec2(1.,.72);gl_Position=vec4(p.x/W.x*2.-1.,1.-p.y/W.y*2.,0.,1.);u=a;c=j.rgb;}`;
const FP = `#version 300 es
precision highp float;in vec2 u;in vec3 c;out vec4 o;uniform vec3 li;void main(){float r=length(u);if(r>1.)discard;vec3 q=mix(c*vec3(.95,.8,.5),c,smoothstep(.15,.4,r))*(1.05-.25*u.y-.1*r);float a=smoothstep(1.,.85,r);o=vec4(q*li,1.)*a;}`;
/* Tier: Kopf, Atem, Flügel, Schnabel und Gefieder bewegt die Grafikkarte. fed: [aufgeplustert, Wind, Federlänge, Schnabel offen], ge: Schnabelgelenk und Uhr des Windes.
   Aufplustern hebt nur Federn und Rumpf, Beine und Füße hängen nicht an der Mittellinie (bi < 0) und bleiben, wo sie sind */
const HAUT = `uniform vec3 Z[61];uniform vec3 dreh;uniform vec2 ii;uniform float mi,atem;uniform vec4 fed,ge;
mat3 dz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}mat3 dx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 dy(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
void haut(inout vec3 q,inout vec3 m,vec2 u,float e){if(mi>0.){q=mix(q,p2,mi);m=normalize(mix(m,nn2,mi));}if(bi<0.)return;
  if(fed.w>0.&&e>4.9&&e<6.9){mat3 K=dz(e<5.9?fed.w*.18:-fed.w);q=ge.xyz+K*(q-ge.xyz);m=K*m;}
  if(fed.x+fed.y>0.&&e>.9&&e<1.9){vec2 w=q.xy*.42/fed.z+vec2(ge.w*2.2,q.z*.4);float b=fed.y*max(0.,sin(w.x+1.3*sin(w.y*.8+ge.w))*sin(w.y*1.3-ge.w*.9)*.5+.18);q+=m*pow(clamp(u.x,0.,1.),1.4)*fed.z*(fed.x*.30+b)*(1.-.86*smoothstep(ii.y-4.,ii.y+2.,bi));}
  if(bi<ii.x)q+=m*atem*sin(clamp(bi/ii.x,0.,1.)*3.14159);float g=smoothstep(ii.x,ii.y,bi);if(g>0.){float b=min(bi,59.99);int k=int(b);vec3 c=bi<ii.y?mix(Z[k],Z[k+1],b-float(k)):Z[int(ii.y)];mat3 D=dy(dreh.x*g)*dx(dreh.z*g)*dz(dreh.y*g);q=c+D*(q-c);m=D*m;}}`;
const VT = `#version 300 es
precision highp float;layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;layout(location=4) in vec4 sa;layout(location=5) in vec3 mf;layout(location=6) in vec2 mw;layout(location=7) in vec4 x;layout(location=8) in float bi;layout(location=9) in vec3 p2;layout(location=10) in vec3 nn2;
uniform mat3 B,LB;uniform vec3 M0;uniform float cm,linie,pers,lid;out vec3 vn,vc,vm,vp;out vec4 vs,vl;out vec2 vu,vw;flat out float art,saat;out float gl,hoeh;${HAUT}
void main(){vec3 q=p,m=n;haut(q,m,uv,x.z);vec3 z=B*(q-M0);float w=1.-z.z*pers;gl_Position=vec4(z.xy*2./cm,-z.z/cm*.8*w,w);vn=B*m;vp=z;vc=c;vs=sa;vm=mf;vw=mw;if(lid>0.&&x.z>6.9&&x.z<7.9&&mw.x>.5)vw=vec2(2.+mix(mw.x-2.,-.72,lid),mw.y*(1.-lid));vu=uv;gl=x.x;saat=x.y;art=x.z;hoeh=q.y-linie;vec3 l=LB*(q-M0);vl=vec4(l.xy*1.5/cm,-l.z/cm*.8,1.);}`;
const VTS = `#version 300 es
precision highp float;layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=7) in vec4 x;layout(location=8) in float bi;layout(location=9) in vec3 p2;layout(location=10) in vec3 nn2;uniform mat3 LB;uniform vec3 M0;uniform float cm;out vec2 u;flat out float a;${HAUT}
void main(){vec3 q=p,m=n;haut(q,m,uv,x.z);vec3 l=LB*(q-M0);gl_Position=vec4(l.xy*1.5/cm,-l.z/cm*.8,1.);u=uv;a=x.z;}`;
/* Federn, die tief unter anderen liegen, gar nicht erst ausrechnen: spart den größten Teil der Arbeit. Verglichen wird mit der entferntesten von vier Nachbarstellen, damit an Kanten keine Löcher entstehen */
const VERDECKT = "{vec2 e=1.5/vec2(textureSize(tiefe,0)),w=gl_FragCoord.xy/zg;float z=max(max(texture(tiefe,w+e).r,texture(tiefe,w-e).r),max(texture(tiefe,w+vec2(e.x,-e.y)).r,texture(tiefe,w+vec2(-e.x,e.y)).r));if(gl_FragCoord.z>z+ta.w*.35/ta.y)discard;}";
/* Tiefe aus Sicht der Kamera, für die Verschattung in den Falten des Gefieders */
const VTZ = VTS.replace("uniform mat3 LB;uniform vec3 M0;uniform float cm;", "uniform mat3 B;uniform vec3 M0;uniform float cm,pers;").replace(/vec3 l=LB[^}]*?u=uv;/, "vec3 z=B*(q-M0);float w=1.-z.z*pers;gl_Position=vec4(z.xy*2./cm,-z.z/cm*.8*w,w);u=uv;");
const FTS = `#version 300 es
precision highp float;in vec2 u;flat in float a;void main(){float A=floor(a+.01);if(A>.5&&A<4.5&&abs(u.y)>1.2-pow(u.x,3.))discard;}`;
const klemm2 = (x, a) => Math.max(a, x), mal3 = (A, B) => { const R = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return R; }, spalten = B => new Float32Array([B[0], B[3], B[6], B[1], B[4], B[7], B[2], B[5], B[8]]), mv = (B, v) => [0, 1, 2].map(i => B[i * 3] * v[0] + B[i * 3 + 1] * v[1] + B[i * 3 + 2] * v[2]);
const blick = (gier, neig, roll, kipp = 0) => { const a = gier * Math.PI / 180, b = neig * Math.PI / 180, r = roll * Math.PI / 180; return mal3([1, 0, 0, 0, Math.cos(b), -Math.sin(b), 0, Math.sin(b), Math.cos(b)], mal3([Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)], mal3([Math.cos(kipp * Math.PI / 180), -Math.sin(kipp * Math.PI / 180), 0, Math.sin(kipp * Math.PI / 180), Math.cos(kipp * Math.PI / 180), 0, 0, 0, 1], [1, 0, 0, 0, Math.cos(r), -Math.sin(r), 0, Math.sin(r), Math.cos(r)]))); };

function neu(c, grob) {
  const g = c.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false }); if (!g) return null;
  const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); p[t] = h; } g.linkProgram(p); p.u = new Map(); return p; };
  const fertig = p => { if (p.ok === undefined) { p.ok = g.getProgramParameter(p, g.LINK_STATUS); if (!p.ok) { const t = [g.getProgramInfoLog(p), g.getShaderInfoLog(p[g.VERTEX_SHADER]), g.getShaderInfoLog(p[g.FRAGMENT_SHADER])].join(" | "); console.error("Heranzoomen:", t); throw new Error(t); } } return p; };
  let P; const nimm = p => { P = fertig(p); g.useProgram(p); }, ort = n => { if (!P.u.has(n)) P.u.set(n, g.getUniformLocation(P, n)); return P.u.get(n); };
  const u = (n, ...v) => { const o = ort(n); if (o === null) return; const w = v[0]; Array.isArray(w) ? g["uniform" + w.length + "f"](o, ...w) : g["uniform" + v.length + "f"](o, ...v); }, tx = (n, i, t) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(ort(n), i); };
  const pW = prog(VQ, FW), pAb = prog(VQ, FAB), pAuf = prog(VQ, FAUF), pF = prog(VF, FF), pH = prog(VH, FH), pP = prog(VP, FP), pS = prog(VTS, FTS), pZ = prog(VTZ, FTS), pQ = prog(VQ, FQ); let pB = null, pT = null; const pTs = new Map();   // je Shader ein Programm: Vögel und Säugetiere haben eigene
  const vaQ = g.createVertexArray(), bQ = g.createBuffer(); g.bindVertexArray(vaQ); g.bindBuffer(g.ARRAY_BUFFER, bQ); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  for (const p of [pW, pAb, pAuf, pF, pQ]) g.bindAttribLocation(p, 0, "a"); for (const p of [pH, pP]) { g.bindAttribLocation(p, 0, "a"); g.bindAttribLocation(p, 1, "i"); g.bindAttribLocation(p, 2, "j"); } for (const p of [pW, pAb, pAuf, pF, pH, pP, pQ]) g.linkProgram(p);
  /* Programme für die Unschärfe erst anlegen, wenn sie gebraucht werden */
  const blendenProgramme = () => { if (pB) return pB; pB = { fern: prog(VQ, FB), scheibe: prog(VQ, FS_), welt: prog(VQ, FWB), flocke: prog(VK, FK), licht: prog(VL, FL) }; for (const p of Object.values(pB)) { ["a", "i", "j"].forEach((n, i) => g.bindAttribLocation(p, i, n)); g.linkProgram(p); } return pB; };
  const voll = () => { g.bindVertexArray(vaQ); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
  const leer = (b, h, mip, tex) => { const t = tex || g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); if (b) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, b, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); return t; };
  const ziel = (b, h, mip) => { b = Math.max(2, Math.round(b)); h = Math.max(2, Math.round(h)); const t = leer(b, h, mip), fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); return { t, fb, b, h }; }, wegZiel = z => { if (z) { g.deleteTexture(z.t); g.deleteFramebuffer(z.fb); } };
  const MAX = g.getParameter(g.MAX_TEXTURE_SIZE);
  function bild(c, mip = true) { const t = leer(0, 0, mip); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); if (mip) g.generateMipmap(g.TEXTURE_2D); return { t, b: c.width, h: c.height }; }
  /* weich(tex, b, h, n): n mal halbiert, Ergebnis halb so groß wie die Quelle */
  function weich(t, b, h, n, alt) { g.disable(g.BLEND); const Z = []; let q = t, x = b, y = h; for (let i = 0; i < n; i++) { nimm(pAb); u("q", [.5 / x, .5 / y]); const z = alt?.[i] || ziel(x / 2, y / 2); g.bindFramebuffer(g.FRAMEBUFFER, z.fb); g.viewport(0, 0, z.b, z.h); tx("t", 0, q); voll(); Z.push(z); q = z.t; x = z.b; y = z.h; } for (let i = n - 2; i >= 0; i--) { nimm(pAuf); u("q", [.5 / Z[i + 1].b, .5 / Z[i + 1].h]); g.bindFramebuffer(g.FRAMEBUFFER, Z[i].fb); g.viewport(0, 0, Z[i].b, Z[i].h); tx("t", 0, Z[i + 1].t); voll(); } if (alt) alt.splice(0, 9, ...Z); else Z.slice(1).forEach(wegZiel); return Z[0]; }   // alt: Zwischenbilder behalten, wird je Bild gebraucht

  /* ---------- Szene ---------- */
  let S = null, W = 1, H = 1, pr = 1, bg, bg1, bg2, sitz, fern2, platte, klein, baum = null, tier = null, zT = null, halme = null, tupfer = null, mit = [], zH = null, zV = null, zahl = 0, B1 = null, flocken = null, lichter = null;
  const E = { w: [], v: [] };
  function groesse(w, h, p) { W = w; H = h; pr = p; const b = Math.round(w * p), k = Math.round(h * p); if (c.width !== b || c.height !== k) { c.width = b; c.height = k; wegZiel(zH); wegZiel(zV); zH = zV = null; weichWeg(); blendeWeg(); } }
  const blendeWeg = () => { if (B1) for (const z of [B1.l, B1.lb, B1.w, B1.wb]) wegZiel(z); B1 = null; };
  const weichWeg = () => { for (const l of [E.w, E.v]) l.splice(0).forEach(wegZiel); };
  /* s: { seite: Leinwand der Startseite in ganzer Breite, … Farben und Maße } */
  function szene(s) {
    frei(); S = s; bg = bild(s.seite); g.bindTexture(g.TEXTURE_2D, bg.t); bg1 = weich(bg.t, bg.b, bg.h, s.weich[0]); bg2 = weich(bg.t, bg.b, bg.h, s.weich[1]); if (s.halme) { halme = buesche(s.halme); tupfer = s.tupfer?.length ? punkte(s.tupfer) : null; } if (s.blende) { blendenProgramme(); if (s.lichter?.length) lichter = reihe(new Float32Array(s.lichter.flat()), [-1, -1, 1, -1, -1, 1, 1, 1], 4); if (s.flocken) flocken = reihe(new Float32Array(s.flocken.flat()), [-1, -1, 1, -1, -1, 1, 1, 1], 4); }
  }
  function reihe(D, ecken, je) { const va = g.createVertexArray(), a = g.createBuffer(), b = g.createBuffer(); g.bindVertexArray(va); g.bindBuffer(g.ARRAY_BUFFER, a); g.bufferData(g.ARRAY_BUFFER, new Float32Array(ecken), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, D, g.STATIC_DRAW); for (const i of [1, 2]) { g.enableVertexAttribArray(i); g.vertexAttribDivisor(i, 1); } return { va, a, b, je }; }
  const ab = (r, n) => { g.bindBuffer(g.ARRAY_BUFFER, r.b); for (const i of [1, 2]) g.vertexAttribPointer(i, 4, g.FLOAT, false, 32, n * 32 + (i - 1) * 16); };
  /* Halme nach Tiefe sortiert: [x, dz, Höhe, Neigung, Farbe, Zufall, Breite, Helligkeit] in Körperlängen */
  function buesche(L) { L.sort((a, b) => b[1] - a[1]); const e = []; for (let i = 0; i <= 6; i++) e.push(-1, i / 6, 1, i / 6); return { ...reihe(new Float32Array(L.flat()), e, 14), z: L.map(l => l[1]) }; }
  function punkte(L) { L.sort((a, b) => b[1] - a[1]); return { ...reihe(new Float32Array(L.flat()), [-1, -1, 1, -1, -1, 1, 1, 1], 4), z: L.map(l => l[1]) }; }
  const stelle = (z, v) => { let a = 0, b = z.length; while (a < b) { const m = a + b >> 1; z[m] > v ? a = m + 1 : b = m; } return a; };
  function gras(z, von, bis, p, al = 1) { if (!halme || z.wuchs < .02) return; g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    for (const [pr_, r] of [[pH, halme], [pP, tupfer]]) { if (!r) continue; const a = stelle(r.z, von), n = stelle(r.z, bis) - a; if (n <= 0) continue; nimm(pr_); g.bindVertexArray(r.va); ab(r, a); u("W", [W, H]); u("A", [z.ax, z.ay]); u("hy", z.hy); u("s", z.s); u("f", S.f); u("L", S.L); u("T", z.T); u("wuchs", z.wuchs); u("wind", S.wind); u("li", S.li); if (r === halme) { u("pr", p); u("al", al); u("F1", S.H1); u("F2", S.H2); u("F3", S.H3); } g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, r.je, n); } }
  /* flaches Bild: Mitte (x, y), Breite und Höhe in Seitenpunkten */
  function flach(t, x, y, b, h, o = {}) { nimm(pF); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); u("r", [x, y, b, h]); u("W", [W, H]); u("dir", o.dir || 1); u("rot", o.rot || 0); u("al", o.al ?? 1); u("um", o.um ? 1 : 0); u("lod", o.lod || 0); u("weht", o.weht || 0); u("zeit", o.zeit || 0); u("saum", o.saum || 0); u("ton", o.ton || [1, 1, 1]); tx("t", 0, t); voll(); }

  /* ---------- Tier ---------- */
  function tierProgramm(FS) { pT = pTs.get(FS); if (!pT) { let f = FS; const nA = grob ? 8 : 13, nS = grob ? 6 : 9; if (/uniform highp sampler2D tiefe/.test(f)) f = f.replace("i<20", "i<" + nA).replace("/20.", "/" + nA + ".").replace("i<16", "i<" + nS).replace("sch/=16.", "sch/=" + nS + ".").replace("void main(){", "void main(){" + VERDECKT); f = f.replace("vec2 sz=vec2(textureSize(tiefe,0))", "vec2 sz=zg").replace("uniform highp sampler2D tiefe;", "uniform highp sampler2D tiefe;uniform vec2 zg;"); const a = "void main(){", e = /o=vec4\(pow\(clamp\(f,0\.,1\.\),vec3\(1\.\)\),1\.\);/; f = f.replace(a, "in float hoeh;uniform vec3 ton,saum;\n" + a + "if(hoeh<0.)discard;"); f = e.test(f) ? f.replace(e, "float rl=pow(1.-clamp(N.z,0.,1.),2.6)*smoothstep(-.2,.8,N.y*.8-N.x*.45+.25);o=vec4(clamp(f*ton+saum*rl*(.35+c),0.,1.),1.);") : f; pT = prog(VT, f); pTs.set(FS, pT); } }
  /* Das Netz wandert in Stücken auf die Grafikkarte, eines je Bild: Alles auf einmal hält auf dem Handy die Fahrt an. Erst am Ende (return) ist das Tier da */
  function* modell(m) {
    if (m.v3d) { tierWeg(); return tier = m.bauen(g, grob); }   // lebendiger 3D-Vogel, zeichnet sich selbst (nah-vogel3d.js)
    tierWeg(); tierProgramm(m.FS); const voraus = new Map(), STUECK = grob ? 1 << 20 : 4 << 20; let gut = false;
    try {
    for (const d of [m.D, m.B, m.I, ...(m.FI ? [...m.S, m.FI] : [])]) { const b = g.createBuffer(), y = new Uint8Array(d.buffer, d.byteOffset, d.byteLength), art = d === m.I || d === m.FI ? g.ELEMENT_ARRAY_BUFFER : g.ARRAY_BUFFER, an = () => { g.bindVertexArray(null); g.bindBuffer(art, b); }; voraus.set(d, b); an(); g.bufferData(art, y.length, g.STATIC_DRAW); for (let i = 0; i < y.length; i += STUECK) { an(); g.bufferSubData(art, i, y, i, Math.min(STUECK, y.length - i)); if (i + STUECK < y.length || y.length > STUECK / 4) yield; } }
    const va = g.createVertexArray(), v = { m, va, puffer: [], n: m.I.length }, puf = (z, d) => { const b = voraus.get(d); g.bindBuffer(z, b); v.puffer.push(b); return b; };
    g.bindVertexArray(va); const D = puf(g.ARRAY_BUFFER, m.D), an = (ab0) => { g.bindBuffer(g.ARRAY_BUFFER, D); let o = 0; [3, 3, 2, 3, 4, 3, 2, 4].forEach((n, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 96, ab0 * 96 + o); o += n * 4; }); }; an(0); puf(g.ARRAY_BUFFER, m.B); g.enableVertexAttribArray(8); g.vertexAttribPointer(8, 1, g.FLOAT, false, 0, 0); puf(g.ELEMENT_ARRAY_BUFFER, m.I);
    if (m.FI) { v.S = m.S.map(s => puf(g.ARRAY_BUFFER, s)); v.vf = g.createVertexArray(); g.bindVertexArray(v.vf); an(m.fa); puf(g.ELEMENT_ARRAY_BUFFER, m.FI); v.nf = m.FI.length; for (const i of [0, 1, 9, 10]) g.enableVertexAttribArray(i); } g.bindVertexArray(null);
    m.D = m.B = m.I = m.S = m.FI = null; const G = m.grenzen; v.mitte = [(G[0] + G[3]) / 2, (G[1] + G[4]) / 2, 0]; v.weite = Math.hypot(Math.max(G[3] - G[0], (G[5] - G[2])), G[4] - G[1]) * 1.06; if (v.S) v.weite = Math.max(v.weite, m.sw * 1.12); tier = v; gut = true; return v;
    } finally { if (!gut) for (const b of voraus.values()) g.deleteBuffer(b); }
  }
  function tierWeg() { if (!tier) return; if (tier.v3d) { tier.weg(); tier = null; return; } tier.puffer.forEach(b => g.deleteBuffer(b)); g.deleteVertexArray(tier.va); if (tier.vf) g.deleteVertexArray(tier.vf); tier = null; }
  let karte = null; const K = grob ? 1024 : 2048;
  function karteBauen() { const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, K, K); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE); for (const f of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, f, g.LINEAR); const fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, t, 0); g.drawBuffers([g.NONE]); g.readBuffer(g.NONE); karte = { t, fb }; }
  function tierZiel(px) { px = Math.min(px, grob ? 1150 : 1900, MAX); px = Math.ceil(px / 128) * 128; if (zT && zT.px >= px && zT.px <= px * 1.6) return; if (zT) { wegZiel(zT); g.deleteFramebuffer(zT.ms); g.deleteRenderbuffer(zT.r1); g.deleteRenderbuffer(zT.r2); g.deleteTexture(zT.z); g.deleteFramebuffer(zT.zf); } const z = ziel(px, px, true); z.px = px; z.ms = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, z.ms); const n = Math.min(grob ? 2 : 4, g.getParameter(g.MAX_SAMPLES)); z.r1 = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, z.r1); g.renderbufferStorageMultisample(g.RENDERBUFFER, n, g.RGBA8, px, px); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.RENDERBUFFER, z.r1); z.r2 = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, z.r2); g.renderbufferStorageMultisample(g.RENDERBUFFER, n, g.DEPTH_COMPONENT24, px, px); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, z.r2);
    const q = z.zp = px / 2; z.z = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, z.z); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, q, q); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); z.zf = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, z.zf); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, z.z, 0); g.drawBuffers([g.NONE]); g.readBuffer(g.NONE); zT = z; }
  /* z: gier, neig, roll Blick · kopf [gier, nick, roll] · atem · schlag (0..1) · gleit 0..1 · linie Wasserlinie in cm */
  const aufloesen = () => { g.bindFramebuffer(g.READ_FRAMEBUFFER, zT.ms); g.bindFramebuffer(g.DRAW_FRAMEBUFFER, zT.fb); g.blitFramebuffer(0, 0, zT.px, zT.px, 0, 0, zT.px, zT.px, g.COLOR_BUFFER_BIT, g.NEAREST); g.bindFramebuffer(g.FRAMEBUFFER, null); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, zT.t); g.generateMipmap(g.TEXTURE_2D); };
  function tierMalen(z) {
    if (tier.v3d) { tierZiel(tier.cm * (z.sZiel || z.s) * pr * (grob ? 1.15 : 1.35)); const F = tier.malen(z, zT.ms, zT.px); g.disable(g.DEPTH_TEST); aufloesen(); return { ...F, cm: tier.cm }; }
    const v = tier, m = v.m, cm = v.weite, B = blick(z.gier, z.neig, z.roll || 0, z.kipp || 0), l = [-.42, .78, .52], ll = Math.hypot(...l), lz = l.map(x => x / ll), lx = (() => { const n = Math.hypot(lz[2], lz[0]); return [lz[2] / n, 0, -lz[0] / n]; })(), ly = [lz[1] * lx[2] - lz[2] * lx[1], lz[2] * lx[0] - lz[0] * lx[2], lz[0] * lx[1] - lz[1] * lx[0]], LB = mal3([...lx, ...ly, ...lz], B), b3 = spalten(B), l3 = spalten(LB), M0 = v.mitte;
    if (!karte) karteBauen(); tierZiel(cm * (z.sZiel || z.s) * pr * (grob ? 1.15 : 1.35)); const N = v.S?.length - 1, gl = z.gleit ?? 1, ph = ((z.schlag || 0) % 1 + 1) % 1 * N, i0 = Math.floor(ph), A = v.S && (gl > 0 ? 1 + (Math.round(ph) % N) : 1 + i0 % N), C = v.S && (gl > 0 ? 0 : 1 + (i0 + 1) % N), mi = gl > 0 ? gl : ph - i0;
    const teile = p => { nimm(p); u("dreh", z.kopf.map(x => x * Math.PI / 180)); u("ii", [m.i0, m.i1]); u("atem", z.atem || 0); u("fed", [z.plustern || 0, z.wind || 0, m.feder || 1, (z.schnabel || 0) * Math.PI / 180]); u("ge", [...(m.gelenk || [0, 0, 0]), z.uhr || 0]); u("cm", cm); u("M0", M0); g.uniform3fv(ort("Z[0]") ?? ort("Z"), m.achse); g.uniformMatrix3fv(ort("LB"), false, l3); };
    const zeichne = () => { u("mi", 0); g.bindVertexArray(v.va); g.drawElements(g.TRIANGLES, v.n, g.UNSIGNED_INT, 0); if (v.S) { u("mi", Math.max(mi, .0001)); g.bindVertexArray(v.vf); g.vertexAttrib1f(8, -1); g.bindBuffer(g.ARRAY_BUFFER, v.S[A]); g.vertexAttribPointer(0, 3, g.FLOAT, false, 24, 0); g.vertexAttribPointer(1, 3, g.FLOAT, false, 24, 12); g.bindBuffer(g.ARRAY_BUFFER, v.S[C]); g.vertexAttribPointer(9, 3, g.FLOAT, false, 24, 0); g.vertexAttribPointer(10, 3, g.FLOAT, false, 24, 12); g.drawElements(g.TRIANGLES, v.nf, g.UNSIGNED_INT, 0); } };
    g.disable(g.BLEND); g.enable(g.DEPTH_TEST); g.depthMask(true); /* Der Schatten wandert kaum: nur in jedem dritten Bild neu, im Flug immer */ if (karte.v !== v || v.S || ++karte.alt > 2 || Math.abs(karte.gier - z.gier) > 4) { karte.v = v; karte.alt = 0; karte.gier = z.gier; g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, null); g.bindFramebuffer(g.FRAMEBUFFER, karte.fb); g.viewport(0, 0, K, K); g.clear(g.DEPTH_BUFFER_BIT); teile(pS); zeichne(); }
    if (m.lebt) { g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, null); g.bindFramebuffer(g.FRAMEBUFFER, zT.zf); g.viewport(0, 0, zT.zp, zT.zp); g.clear(g.DEPTH_BUFFER_BIT); teile(pZ); g.uniformMatrix3fv(ort("B"), false, b3); u("pers", .16 / cm); zeichne(); }
    g.bindFramebuffer(g.FRAMEBUFFER, zT.ms); g.viewport(0, 0, zT.px, zT.px); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); teile(pT); g.uniformMatrix3fv(ort("B"), false, b3); u("L", lz); u("schatten", 1); tx("karte", 1, karte.t); if (m.lebt) { const ao = m.laenge * .085; tx("tiefe", 2, zT.z); u("zg", [zT.px, zT.px]); u("ta", [ao / cm, 2.5 * cm, cm, ao * 1.1]); u("lid", z.lid || 0); } u("linie", z.linie ?? -1e6); u("pers", .16 / cm); u("ton", S.ton); u("saum", S.saum); zeichne(); g.disable(g.DEPTH_TEST);
    aufloesen();
    /* Fuß oder Wasserlinie im Bild, von der Mitte aus in cm */
    const F = z.anker || m.fuss, o = mv(B, [F[0] - M0[0], (z.linie ?? F[1]) - M0[1], 0]), w = 1 - o[2] * .16 / cm; return { dx: o[0] / w, dy: o[1] / w, cm };
  }

  /* ---------- ein Bild ----------
     z: e Fortschritt 0..1, k und ver Landschaft, ax ay s Tier, hy Horizont, T Zeit, un Unschärfe hinten, ein Boden eingeblendet, wuchs Halme, luft, modell Anteil des räumlichen Tiers */
  function zeichne(z) {
    if (!S) return; let lage = null; if (tier && z.modell > 0) { lage = tierMalen({ ...z.tier, s: z.s, sZiel: z.sZiel }); }
    const dir = z.dir || 1, sc = Math.cos(z.steil || 0), ss = Math.sin(z.steil || 0), um = r => { if (z.steil) { const x = r[0] - z.ax, y = r[1] - z.ay; r[0] = z.ax + x * sc - y * ss; r[1] = z.ay + x * ss + y * sc; } return r; };   // steil: am Stamm, um den Fußpunkt gedreht
    const q = lage && lage.cm * z.s, tm = lage ? um([z.ax - lage.dx * z.s * dir, z.ay + lage.dy * z.s + (z.hub || 0), q, q]) : null;
    const kl = klein && um([z.ax + (S.klein.b / 2 - S.klein.ax) * z.s / S.klein.q * dir, z.ay + (S.klein.h / 2 - S.klein.ay) * z.s / S.klein.q, S.klein.b * z.s / S.klein.q, S.klein.h * z.s / S.klein.q]), spiegelt = z.modell > .5 ? tm : kl;
    const p = c.width, h = c.height, B = S.boden && z.ein > 0, fern = B && halme && !z.schlicht;
    if (fern) { if (!zH) zH = ziel(p / 2, h / 2); g.bindFramebuffer(g.FRAMEBUFFER, zH.fb); g.viewport(0, 0, zH.b, zH.h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); gras(z, 1e9, S.scharf[1], pr / 2); weich(zH.t, zH.b, zH.h, 2, E.w);
      if (!zV) zV = ziel(p / 4, h / 4); g.bindFramebuffer(g.FRAMEBUFFER, zV.fb); g.viewport(0, 0, zV.b, zV.h); g.clear(g.COLOR_BUFFER_BIT); gras(z, S.scharf[0], -1e9, pr / 4); weich(zV.t, zV.b, zV.h, 2, E.v); }
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, p, h); g.disable(g.BLEND); g.disable(g.DEPTH_TEST);
    const welt = (P, R, q) => { nimm(P); u("R", R); u("pr", q); u("seite", [S.breit, S.hoch]); u("ver", [z.ox, z.oy]); u("k", z.k); u("dehn", z.dehn ?? 1); u("wl", S.wl); u("f", S.f); u("s", z.s); u("A", [z.ax, z.ay]); u("L", S.L); u("T", z.T); u("e", z.e); u("un", z.un); u("ein", z.ein); u("art", B && z.ay > z.hy + 1 ? S.boden : 0); u("luft", z.luft || 0); u("wind", S.wind); u("glanz", S.glanz); u("uferab", S.uferab || 0); u("zug", S.schatten ?? 1); u("dir", dir); u("li", S.li); u("F1", S.F1); u("F2", S.F2); u("F3", S.F2); u("sch", S.sch); u("G", [S.G[0] * z.k + z.ox, S.G[1]]); u("T4", spiegelt || [-9e4, 0, 1, 1]); u("Tal", 1); u("Tt", tier?.v3d && z.modell > .5 ? S.ton : [1, 1, 1]); u("Tm", z.modell > .5 ? 1 : 0); tx("bg", 0, bg.t); tx("bg1", 1, bg1.t); tx("bg2", 2, bg2.t); tx("tier", 3, z.modell > .5 ? zT.t : klein ? klein.t : bg.t); };
    if (S.blende) unscharf(z, welt); else { welt(pW, [p, h], pr); voll(); }
    const eben = t => flach(t, W / 2, H / 2, W, H, { um: 1, al: 1 });
    if (fern) { eben(E.w[0].t); gras(z, S.scharf[1], 0, pr); }
    for (const m of mit) { const sy = 1 / (m.dz * S.L / S.f + 1 / z.s), x = z.ax + m.x * S.L * sy, y = z.hy + (z.ay - z.hy) / z.s * sy, q = sy / m.q; if (z.wuchs > .02) flach(m.t.t, x, y + (m.h / 2 - m.ay) * q, m.b * q, m.h * q, { dir: m.sp, al: z.wuchs, lod: klemm2(Math.log2(1 / (q * pr)), 0) + 1.1 + m.dz * .25, weht: z.weht, zeit: z.T + m.x }); }
    const legt = (o, al) => flach(o.t.t, z.ax + (o.b / 2 - o.ax) * z.s / o.q, z.ay + (o.h / 2 - o.ay) * z.s / o.q, o.b * z.s / o.q, o.h * z.s / o.q, { al });
    if (platte) platteMalen(z, 0);
    if (baum) legt(baum.fern, 1);
    if (fern2) { const f = S.fern2; flach(fern2.t, z.ax + (f.b / 2 - f.ax) * z.s / f.q, z.ay + (f.h / 2 - f.ay) * z.s / f.q, f.b * z.s / f.q, f.h * z.s / f.q, { lod: 0, al: z.fern ?? 1, ton: f.ton }); }
    if (sitz && z.sitz > 0) { const dir = z.steil ? 1 : z.dir || 1, b = S.sitz.b * z.s / S.sitz.q, hh = S.sitz.h * z.s / S.sitz.q; flach(sitz.t, z.ax + (S.sitz.b / 2 - S.sitz.ax) * z.s / S.sitz.q * dir, z.ay + (S.sitz.h / 2 - S.sitz.ay) * z.s / S.sitz.q, b, hh, { dir: S.sitz.fest ? 1 : dir, al: z.sitz, saum: z.saum, weht: S.sitz.weht || 0, zeit: z.T, lod: 0, ton: S.sitz.ton }); }
    if (klein && z.modell < 1) flach(klein.t, ...kl, { dir, rot: z.steil || (S.klein.rot || 0) * (1 - z.e), weht: z.weht || 0, zeit: z.T, ton: z.tonKlein, al: z.kleinAl ?? 1 });
    /* am dicken Stamm liegt ein weicher Schatten auf der Rinde, neben einem dünnen wäre dort Luft */
    if (lage && tier.amStamm && !sitz) for (const [q, al] of [[.010, .16], [.018, .13], [.028, .09]]) flach(zT.t, tm[0] + tm[2] * q, tm[1] + tm[3] * q * 1.3, tm[2], tm[3], { dir, al: al * z.modell, ton: [0, 0, 0], um: 1, lod: 3, rot: z.steil });
    if (flocken) schneit(z, 0);
    if (lage) flach(zT.t, ...tm, { dir, al: z.modell, ton: tier.v3d ? S.ton.map((v, i) => v * (z.tonTier?.[i] ?? 1)) : z.tonTier, um: 1, rot: z.steil || (z.kipp || 0) * dir });
    if (platte?.hn) platteMalen(z, 1);
    /* Schaut der Vogel aus dem Loch, liegt der Stamm mit ausgesparter Öffnung noch einmal davor */
    if (baum?.fernVor) { if (z.sitz < 1) legt(baum.fernVor, 1); if (z.sitz > 0) legt(baum.nahVor, z.sitz); }
    if (flocken) schneit(z, 1);
    if (z.nachher) z.nachher({ flach, lage: tm });
    if (fern) { gras(z, 0, S.scharf[0], pr); eben(E.v[0].t); }
    zahl++;
  }
  const oeffnung = z => S.blende * z.s * klemm2((z.e - .2) / .8, 0) ** 1.3;   // Durchmesser der Scheiben ganz hinten, in Seitenpunkten
  function unscharf(z, welt) {
    const d = oeffnung(z), p = c.width, h = c.height, x0 = -50, y0 = Math.min(0, z.hy - (H - z.hy) * .94 - 60), L0 = [x0, y0], L1 = [W + 100, H - y0], ql = .5;
    /* ganz am Anfang steht der Horizont tief, dann reicht die feste Größe */
    if (!B1) { const b = L1[0] * ql, k = H * 1.45 * ql; B1 = { l: ziel(b, k, true), lb: ziel(b, k), w: ziel(W, H, true), wb: ziel(W, H) }; }
    const rein = o => { g.bindFramebuffer(g.FRAMEBUFFER, o.fb); g.viewport(0, 0, o.b, o.h); }, mip = o => { g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, o.t); g.generateMipmap(g.TEXTURE_2D); }, scheibe = (von, nach, q, o) => { nimm(pB.scheibe); rein(nach); tx("t", 0, von.t); u("M", [nach.b, nach.h]); u("q", q); u("d", d); u("ay", z.ay); u("hy", z.hy); for (const k in o) u(k, o[k]); voll(); };
    /* Die Landschaft steht nach der Fahrt still, dann bleibt ihr Bild */
    const wo = [z.k, z.ox, z.oy, z.hy, d].map(v => v.toFixed(3)).join(); if (d > 1.5 && wo !== B1.wo) { B1.wo = wo; nimm(pB.fern); rein(B1.l); tx("bg", 0, bg.t); u("M", [B1.l.b, B1.l.h]); u("L0", L0); u("L1", L1); u("ver", [z.ox, z.oy]); u("k", z.k); u("seite", [S.breit, S.hoch]); voll(); mip(B1.l); scheibe(B1.l, B1.lb, B1.l.b / L1[0], { tiefe: 0, auge: .32, licht: 60, lod: 1 }); }
    const mehr = s => { u("stufe", s); u("blende", d); u("L0", L0); u("L1", L1); tx("LB", 4, B1.lb.t); tx("WB", 5, s ? B1.wb.t : bg.t); };
    if (d > 1.5) { rein(B1.w); welt(pB.welt, [B1.w.b, B1.w.h], B1.w.b / W); mehr(0); voll(); mip(B1.w); scheibe(B1.w, B1.wb, B1.w.b / W, { tiefe: 1, auge: .25, licht: 90, lod: 1.6 }); }
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, p, h); welt(pB.welt, [p, h], pr); mehr(1); voll();
    if (lichter && d > 2) { nimm(pB.licht); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_COLOR); g.bindVertexArray(lichter.va); ab(lichter, 0); u("W", [W, H]); u("A", [z.ax, z.ay]); u("ver", [z.ox, z.oy]); u("s", z.s); u("f", S.f); u("L", S.L); u("T", z.T); u("blende", d); u("k", z.k); u("hy", z.hy); u("sx", Math.max(W * .15, Math.min(W * .85, S.G[0] * z.k + z.ox))); u("pr", pr); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, S.lichter.length); }
  }
  function schneit(z, vorn) { nimm(pB.flocke); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.bindVertexArray(flocken.va); ab(flocken, 0); u("W", [W, H]); u("s", z.s); u("f", S.f); u("L", S.L); u("T", z.T); u("blende", oeffnung(z)); u("vorn", vorn); u("e", klemm2((z.e - .5) * 2, 0)); u("ton", S.li.map(v => .25 + .75 * v)); u("pr", pr); u("auge", .3); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, S.flocken.length); }
  function platteMalen(z, vor) {
    const p = S.platte, q = z.s / p.s0; nimm(pQ); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); u("R", [c.width, c.height]); u("pr", pr); u("A", [z.ax, z.ay]); u("z", q); u("F", z.F); u("G", p.G); u("ra", p.ra); u("mat", p.mat); u("sv", p.seitlich ? [p.dick * .10 * z.dicke, p.dick * .045 * z.dicke] : [0, p.dick * .5 * z.dicke]); u("seitlich", p.seitlich ? 1 : 0); u("a3", p.a3); u("ton", p.ton); u("tr", p.tr); u("L", S.L * p.s0);
    u("e", z.e); u("un", z.un); u("k", z.k); u("ver", [z.ox, z.oy]); u("seite", [S.breit, S.hoch]); u("li", S.li); u("nacht", p.nacht); u("sn", platte.hn ? 1 : 0); u("sf", p.sf || [1, 1, 1]); u("vor", vor); tx("t", 0, platte.t?.t || bg2.t); tx("hn", 1, platte.hn || bg2.t); tx("bg", 2, bg.t); tx("bg1", 3, bg1.t); tx("bg2", 4, bg2.t); voll();
  }
  const baumWeg = () => { if (baum) for (const o of Object.values(baum)) if (o) g.deleteTexture(o.t.t); baum = null; };
  const dazu = { baum: B => { baumWeg(); baum = {}; for (const [k, o] of Object.entries(B)) baum[k] = o && { ...o, t: bild(o.c), c: null }; }, fern: s => { S.fern2 = s; if (fern2) g.deleteTexture(fern2.t); fern2 = s && bild(s.c); }, platte: p => { S.platte = p; platte = { t: p.c && bild(p.c) }; if (p.schnee) { const t = platte.hn = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.R16F, p.schnee.length, 1, 0, g.RED, g.FLOAT, new Float32Array(p.schnee)); for (const [a, b] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, a, b); } }, plattenbild: k => { if (!platte) return; if (platte.t) g.deleteTexture(platte.t.t); platte.t = bild(k); }, sitz: s => { S.sitz = s; if (sitz) g.deleteTexture(sitz.t); sitz = s && bild(s.c); }, klein: s => { S.klein = s; if (klein) g.deleteTexture(klein.t); klein = s && bild(s.c); }, mit: l => { mit = l.sort((a, b) => b.dz - a.dz).map(m => ({ ...m, t: bild(m.c) })); } };
  function frei() { baumWeg(); blendeWeg(); for (const r of [flocken, lichter]) if (r) { g.deleteBuffer(r.a); g.deleteBuffer(r.b); g.deleteVertexArray(r.va); } flocken = lichter = null; for (const m of mit) g.deleteTexture(m.t.t); mit = []; for (const t of [bg, sitz, klein, fern2, platte?.t]) if (t) g.deleteTexture(t.t); if (platte?.hn) g.deleteTexture(platte.hn); fern2 = platte = null; wegZiel(bg1); wegZiel(bg2); bg = bg1 = bg2 = sitz = klein = null; for (const r of [halme, tupfer]) if (r) { g.deleteBuffer(r.a); g.deleteBuffer(r.b); g.deleteVertexArray(r.va); } halme = tupfer = null; tierWeg(); S = null; }
  /* Wartet, bis die Grafikkarte alles bisher Gezeichnete fertig hat, und nennt die Zeit in ms */
  const warte = () => new Promise(ja => { const f = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0), t = performance.now(); g.flush(); const schau = () => { const d = performance.now() - t; if (!f || d > 1500 || g.isContextLost() || g.clientWaitSync(f, 0, 0) !== g.TIMEOUT_EXPIRED) { if (f) g.deleteSync(f); ja(d); } else setTimeout(schau, 1); }; setTimeout(schau, 0); });
  return { warte, groesse, szene, tierProgramm, modell, zeichne, dazu, frei, g, c, tier: () => tier, zahl: () => zahl, warm: () => { try { [pW, pAb, pAuf, pF, pH, pP, pS, pZ, pQ].forEach(fertig); return true; } catch { return false; } } };
}
return { neu };
})();

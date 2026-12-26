/* Oberflächen von Erde, Wolken, Lufthülle, Mond und Sonne (GLSL), gemeinsam für erde-mond.js und ../magnetfeld/magnetfeld.js */
export const ECK = `varying vec2 vUv; varying vec2 vTag; varying vec3 vN; varying vec3 vP;
#ifdef KACHEL
uniform vec4 stueck;
#endif
void main(){ vUv=uv; vTag=uv;
#ifdef KACHEL
  vUv=stueck.xy+uv*stueck.zw;
#endif
 vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`;
export const GEMEINSAM = `varying vec2 vUv; varying vec2 vTag; varying vec3 vN; varying vec3 vP; uniform vec3 sonne; uniform vec3 achse; uniform float kraft;
/* Neigung des Geländes: Ost- und Nordanteil aus zwei grauen Bildern (128 = eben) */
vec3 gelaende(sampler2D o, sampler2D n, float k){
  vec3 N=normalize(vN); vec3 ost=cross(achse,N); float l=length(ost); if(l<.02) return N; ost/=l; vec3 nord=cross(N,ost);
  vec2 d=(vec2(texture2D(o,vUv).r,texture2D(n,vUv).r)-128./255.)*2.*k; return normalize(N-ost*d.x-nord*d.y); }
/* Anteil der Sonne, der bei Abstand d von der Schattenachse noch zu sehen ist */
float frei(float d, float kern, float halb){ float x=clamp((d-kern)/(halb-kern),0.,1.); return 1.-.63662*(acos(x)-x*sqrt(1.-x*x)); }
vec3 quer(vec3 p){ return p-sonne*dot(p,sonne); }
vec3 film(vec3 c){ return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); }`;
export const ERDE = GEMEINSAM + `
uniform sampler2D tag, nacht, wolken, wasser, no, nn; uniform float wAn, relief; uniform vec4 schatten; uniform vec2 kegel;
void main(){
  vec3 G=normalize(vN), N=gelaende(no,nn,relief), V=normalize(cameraPosition-vP), H=normalize(sonne+V);
  float roh=dot(G,sonne), hell=max(dot(N,sonne),0.)*smoothstep(-.06,.12,roh), w=texture2D(wasser,vUv).r;
  vec3 b=texture2D(tag,vTag).rgb; b=mix(b,mix(vec3(dot(b,vec3(.3,.59,.11))),b,.85)*vec3(1.05,1.25,1.3)+vec3(.0,.006,.016),w);
  /* Wolkenschatten: ein Stück in Richtung Sonne versetzt nachsehen */
  vec3 ost=normalize(cross(achse,G)+1e-5), nord=cross(G,ost); float c=max(sqrt(max(1.-G.y*G.y,0.)),.15);
  vec2 v=vec2(dot(sonne,ost)/(6.2832*c),dot(sonne,nord)/3.1416)*.011;
  float s=texture2D(wolken,vUv+v).r*wAn; hell*=1.-.62*s;
  vec3 licht=mix(vec3(1.,.52,.28),vec3(1.,.985,.95),smoothstep(0.,.3,roh))*kraft;
  if(schatten.w>.5) licht*=frei(length(quer(vP)-schatten.xyz),kegel.x,kegel.y);
  vec3 f=b*licht*hell*2.1;
  /* Sonnenglanz auf dem Meer: schmaler Kern, breiter Schimmer, am Rand stärker */
  float nh=max(dot(G,H),0.), fr=.04+.96*pow(1.-max(dot(V,H),0.),5.);
  f+=w*licht*(pow(nh,420.)*.55+pow(nh,70.)*.22+pow(nh,14.)*.05)*(.6+fr*3.)*smoothstep(0.,.15,roh)*(1.-.8*s);
  float dunkel=max(smoothstep(.06,-.14,roh),1.-kraft), li=texture2D(nacht,vUv).r;
  float wo=texture2D(wolken,vUv).r*wAn;
  f+=dunkel*(vec3(1.,.72,.38)*pow(li,1.7)*2.3*(1.-.75*wo)+b*vec3(.018,.026,.05));
  /* Luft vor der Oberfläche */
  float rand=pow(1.-max(dot(G,V),0.),3.2); f=mix(f,vec3(.24,.5,1.)*smoothstep(-.12,.5,roh)*1.15*kraft,rand*.72*max(kraft,.3));
  gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;
export const WOLKEN = GEMEINSAM + `
uniform sampler2D wolken; uniform float wAn; uniform vec4 schatten; uniform vec2 kegel;
void main(){
  vec3 G=normalize(vN), V=normalize(cameraPosition-vP); float roh=dot(G,sonne), d=texture2D(wolken,vUv).r;
  vec3 ost=normalize(cross(achse,G)+1e-5), nord=cross(G,ost); vec2 v=vec2(dot(sonne,ost),dot(sonne,nord))*.0016;
  float dick=d-texture2D(wolken,vUv+v).r;                       // zur Sonne hin dünner = beleuchtete Flanke
  vec3 licht=mix(vec3(1.,.46,.24),vec3(1.),smoothstep(-.02,.3,roh))*kraft; if(schatten.w>.5) licht*=frei(length(quer(vP)-schatten.xyz),kegel.x,kegel.y);
  vec3 f=licht*(max(roh,0.)*1.75+.03)*(1.+clamp(dick*1.6,-.38,.3))+vec3(.012,.018,.035);
  float rand=pow(1.-max(dot(G,V),0.),3.); f=mix(f,vec3(.3,.55,1.)*smoothstep(-.1,.5,roh)*kraft,rand*.6);
  gl_FragColor=vec4(film(f),smoothstep(.04,.85,d)*.96*wAn*mix(.35,1.,smoothstep(-.15,.1,roh)));
  #include <colorspace_fragment>
}`;
export const LUFT = GEMEINSAM + `
uniform float radius;
void main(){
  /* Weg des Blicks durch die Lufthülle: dicht am Boden hell, nach außen weich ins Schwarz */
  vec3 V=normalize(vP-cameraPosition); float b=length(cross(cameraPosition,V)), t=clamp((radius-b)/(radius-1.),0.,1.);
  vec3 q=normalize(cameraPosition+V*-dot(cameraPosition,V)); float roh=dot(q,sonne);
  float a=pow(t,2.6)*smoothstep(-.28,.45,roh)*kraft;
  vec3 f=mix(vec3(1.,.42,.16),vec3(.27,.56,1.),smoothstep(-.16,.2,roh));
  gl_FragColor=vec4(f*a*1.15,a);
  #include <colorspace_fragment>
}`;
export const MOND = GEMEINSAM + `
uniform sampler2D tag, no, nn; uniform float relief; uniform vec3 erde; uniform float schein; uniform float finster; uniform vec2 kegel;
void main(){
  vec3 G=normalize(vN), N=gelaende(no,nn,relief), V=normalize(cameraPosition-vP);
  float a=texture2D(tag,vUv).r; a=pow(a,3.)*1.25;
  /* Mondstaub streut fast gleichmäßig (Lommel-Seeliger): Der Vollmond wirkt flach wie in echt, nicht wie eine Billardkugel */
  float l=max(dot(N,sonne),0.)*smoothstep(-.01,.05,dot(G,sonne)), v=max(dot(N,V),.05), h=mix(l,l/(l+v)*1.25,.55);
  vec3 f=a*vec3(1.03,1.,.95)*h*1.75*kraft;
  if(finster>.5){                                              // im Erdschatten: rotes Restlicht, das die Lufthülle der Erde hineinlenkt
    float d=length(quer(vP)), k=smoothstep(kegel.x+.015,kegel.x-.015,d);
    f=f*frei(d,kegel.x,kegel.y)*(1.-k)+f*k*mix(mix(vec3(.3,.02,0.),vec3(.42,.105,.002),smoothstep(0.,.35,d)),vec3(.5,.33,.17),smoothstep(.3,.65,d))*1.15; }   // Farben nach modelle/mondfinsternis/licht.js
  f+=a*vec3(.5,.7,1.)*max(dot(G,erde),0.)*schein*.95*kraft;               // Erdschein auf der Nachtseite
  gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;

export const SONNE = GEMEINSAM + `
uniform sampler2D tag; uniform float gluehen;
void main(){
  vec3 G=normalize(vN), V=normalize(cameraPosition-vP); float m=max(dot(G,V),0.), a=texture2D(tag,vUv).r;
  /* Aufnahme in ultraviolettem Licht, die Farben sind gewählt: dunkles Orange bis fast Weiß */
  float h=pow(a,1.35); vec3 f=mix(vec3(.72,.13,.006),vec3(1.,.46,.045),smoothstep(0.,.38,h)); f=mix(f,vec3(1.,.93,.62),smoothstep(.3,.95,h));
  f*=mix(.72,1.22,pow(m,.55)); f+=vec3(1.,.42,.08)*pow(1.-m,3.)*.75;
  f=mix(f*1.25,vec3(1.35,1.12,.72)*(.75+.5*m),gluehen);
  gl_FragColor=vec4(mix(vec3(.03,.028,.027)*(.4+a),f,kraft),1.);
  #include <colorspace_fragment>
}`;

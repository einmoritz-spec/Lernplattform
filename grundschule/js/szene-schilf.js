/* Schilftage der Startseite: ein stiller Flachsee aus Kajakhöhe. Tausende einzelne Halme mit Blättern und Rispen rechnet die Grafikkarte (WebGL 2) im Raum,
   dazu das Wasser mit Spiegelbild, Böen, Ringen, Nebel und Eis. Der ferne Wald und der Schilfgürtel am anderen Ufer sind Leinwand (ebenen()).
   Maße in Metern: x quer, y Höhe über dem Wasser, z in die Tiefe. Perspektive und Lage der Inseln: SzGrund.schilf (szene-grund.js).
   Das Schilf ändert sich mit jedem Tag: jahrlauf(d). Wind: biegung() in JavaScript und in der Grafikkarte dieselbe Rechnung, deshalb weiß punkt(), wo ein Halm gerade ist.
   Einhängen: szene.js ruft bilder(), ebenen(), nach dem Land fertig(), dann bild() je Bild. */
window.SzSchilf = (() => {
"use strict";
const { rgb, mix, css, klemm, weich, wuerfel, leinwand, fbm, rausch } = Szene, { KLEID, HUEGEL, schilf: ORT } = SzGrund, P = ORT.P, TAU = Math.PI * 2;
const bilder = (st, dpr, dann) => ![window.SzWald ? SzWald.bilder(st, dpr, dann) : true, pflanzen(st, dann)].includes(false);   // Bäume des fernen Ufers: dieselben Bilder wie im Wald

/* ---------- Pflanzen am und auf dem Wasser: fertige Bilder aus tools/pflanze3d (bilder/schilf) ----------
   index.json je Art: b, h Zelle, u Bildpunkte unter dem Fuß, pm je Meter, s Zustände (Spalten), n Pflanzen, w Neigungen (Zeilen), m Zustand je Monat, „-“ = nicht zu sehen. Es lädt nur, was im Monat da ist. */
let kartei = null, holt = null; const PB = {};
const monatsbild = (a, d, zu) => { const z = kartei?.[a]?.m[d.getMonth()]; return !z || z === "-" ? null : z === "o" && zu && kartei[a].s.includes("z") ? "z" : z; };
function pflanzen(st, dann) {
  if (!kartei) { holt ||= fetch(BILDORT + "bilder/schilf/index.json").then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => { kartei = j; dann(); }); return false; }
  if (!Szene.E.blumen) return true; const da = Object.keys(kartei).filter(a => monatsbild(a, st.d)); let offen = 0;
  for (const a of da) if (!(PB[a] ||= SzGrund.hole(`${BILDORT}bilder/schilf/${a}.webp?v=${kartei[a].v}`, () => { if (da.every(x => PB[x]?.fertig)) dann(); })).fertig) offen++;   // kommt ein Bild erst später, baut sich das Schilf damit neu auf
  return !offen;
}
/* ---------- Das Schilfjahr ---------- */
const tagImJahr = d => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 864e5) + 1;
/* neu: so viel vom Halm dieses Jahres steht schon, gelb: Herbstfärbung von unten nach oben, stroh: alles trocken, rispe: Größe, reif: purpurbraun bis silbrig, alt: Anteil stehender Halme vom Vorjahr */
function jahrlauf(d) {
  const n = tagImJahr(d), winter = n < 98 || n >= 335; return { n, winter, neu: weich(96, 186, n) ** .85, gelb: weich(240, 288, n), stroh: winter ? 1 : weich(300, 330, n), rispe: weich(203, 232, n), reif: winter ? 1 : weich(232, 318, n),
    alt: winter ? 1 : 1 - .86 * weich(130, 200, n), blatt: winter ? (n >= 335 ? .5 : .5 - .22 * weich(10, 90, n)) : 1 - .5 * weich(296, 334, n), altRispe: n >= 335 ? 1 : 1 - .85 * weich(50, 165, n), teller: weich(122, 165, n) * (1 - weich(275, 305, n)), bluete: weich(158, 178, n) * (1 - weich(246, 266, n)) };
}
const F = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.map(rgb)]));
const FARBE = F({ jung: ["#769a56", "#648b52", "#83a85e"], gruen: ["#58804f", "#6f9155", "#4f7850", "#7c9c5a"], gelb: ["#d9ae3e", "#cda045", "#c0a248", "#e4c45c"], stroh: ["#c2ab7c", "#b09a6e", "#d2be92", "#a48f66"], rispeNeu: ["#6d4a4e", "#83605a", "#75504f"], rispeAlt: ["#cbbba4", "#e0d4c0", "#b9a68c"] });

/* ---------- Ferne: Rücken, Bruchwald, Schilfgürtel am anderen Ufer ---------- */
function* ebenen(st, neu, gebirge) {
  const { breit: B, wl, s: S, jahr } = st, K = KLEID[jahr], wi = jahr === "winter", L = [], J = jahrlauf(st.d), held = st.held;
  { const hh = Math.ceil(170 * S), k = held ? .72 : .62, c = yield* gebirge(B, hh, x => HUEGEL[1](x + 300 * S, S, B) * k, 1, wi ? .5 : 0, K.wald, S * .5); L.push({ c, h: hh, dunst: [.55, .80], tiefe: .15 }); }
  /* Bruchwald: Erlen, Birken, Weiden in zwei Reihen, mit Lücken und verschieden hoch */
  for (const [r, dunst, tiefe] of [[0, [.44, .58], .35], [1, [.20, .34], .55]]) {
    const hh = Math.ceil((held ? 120 : 150) * S), [c, x] = neu(hh), w = wuerfel(71 + r * 12), y0 = hh - 1 - (r ? 3 : 7) * S; x.translate(0, 0); const n = [];
    const hoehe = u => r ? 1.0 * weich(.36, .62, fbm(u * 5.5 + 2.1, 3.3, 3)) + .75 * weich(.30, .02, u) + .75 * weich(.70, .98, u) : .55 + .6 * fbm(u * 4 + 7, 1.2, 3);
    for (let X = -20; X < B + 20; X += S * (r ? 9 : 7) * (.5 + w())) { const g = hoehe(X / B); if (g < .2) continue; n.push({ x: X, y: y0 + w() * 3 * S, h: S * (r ? 56 : 40) * klemm(g, .3, 1.35) * (.72 + w() * .5) * (held ? .84 : 1), id: (q => q < .30 ? "birke" : q < .55 ? "buche2" : q < .74 ? "buche1" : q < .86 ? "hasel" : q < .94 ? "kiefer" : "fichte2")(w()), um: w() < .5 }); }
    /* dunkler Grund zwischen den Stämmen */
    x.fillStyle = css(mix(rgb(K.wald), wi ? [120, 124, 130] : [44, 62, 48], wi ? .4 : .5), .9); x.beginPath(); x.moveTo(0, hh); for (let X = 0; X <= B + 6; X += 6) x.lineTo(X, y0 - S * (r ? 22 : 20) * klemm(hoehe(X / B), 0, 1.2) * (.6 + .5 * rausch(X / S / 9, r))); x.lineTo(B, hh); x.fill();
    n.sort((a, b) => a.y - b.y); let i = 0; for (const b of n) { if (b.id === "hasel") b.h *= .5; window.SzWald ? SzWald.baum(x, b, w) : Szene.fichte(x, b.x, b.y, b.h, rgb(K.nadel[0]), w, wi); if (++i % 14 === 0) yield; }
    L.push({ c, h: hh, dunst, tiefe }); yield;
  }
  /* Schilfgürtel: ein heller Saum aus feinen Strichen */
  { const hh = Math.ceil(30 * S), [c, x] = neu(hh), w = wuerfel(5), N = mix(mix(FARBE.gruen[1], FARBE.gelb[0], J.gelb), FARBE.stroh[0], J.stroh), A = FARBE.stroh[1], g = J.winter ? A : mix(A, N, klemm(J.neu * 1.3)); x.lineCap = "round";
    for (let i = 0, n = B / .22; i < n; i++) { const X = w() * B, d = .35 + .75 * fbm(X / S / 46, 8, 3) + .25 * rausch(X / S / 7, 2), h = S * (held ? 11 : 14) * d * (.7 + .4 * w()), y = hh - w() * 2.5 * S, q = w(); x.strokeStyle = css(mix(g, q > .5 ? [250, 240, 205] : [54, 62, 44], q > .5 ? (q - .5) * .4 : (.5 - q) * .5), .75); x.lineWidth = .45 + w() * .4 * S; x.beginPath(); x.moveTo(X, y); x.lineTo(X + (w() - .35) * 2.6 * S, y - h); x.stroke(); if (i % 500 === 0) yield; }
    L.push({ c, h: hh, dunst: [.16, .20], tiefe: .6 }); }
  return L;
}

/* ---------- Wind: Neigung eines Halms (tan des Winkels an der Spitze). Dieselbe Formel im Shader (WIND) ---------- */
let wind = .4;
const boe = (x, z, t) => { const h = .5 + .5 * Math.sin(t * .21 - x * .11 + Math.sin(t * .083) * 1.7), g = Math.sin(t * .95 - x * .42 - z * .23) * .6 + Math.sin(t * 1.63 - x * .87 + z * .31 + 1.3) * .4; return (.30 + .70 * h) * (.55 + .45 * g); };
const biegung = (x, z, ph, t, w = wind) => w * (.07 + .30 * boe(x, z, t)) + (.010 + .020 * w) * Math.sin(t * (1.9 + .8 * (ph - Math.floor(ph))) + ph);

/* ---------- Grafikkarte ---------- */
const GEMEINSAM = `#version 300 es
precision highp float; precision highp int;
uniform vec4 K; uniform vec4 R; uniform float T,W,sp,zn,q,nebel,schein,tagl,glut; uniform vec3 li,hor,sch; uniform vec2 G; uniform vec4 last[6];`;
const PROJ = `
float hs(vec2 p){ uvec2 u=uvec2(ivec2(p)+ivec2(32768)); u=u*uvec2(1597334673u,3812015801u); uint n=(u.x^u.y)*1597334673u; return float(n>>8)*(1./16777216.); }
float n2(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return .5*n2(p)+.28*n2(p*2.07+7.3)+.15*n2(p*4.1+3.1)+.07*n2(p*8.3+1.7); }
vec2 px(vec3 p){ return vec2(K.x+p.x/p.z*K.w, K.y+(K.z-p.y*sp)*K.w/p.z); }
vec4 raum(vec2 s,float z){ return vec4(s.x/R.x*2.-1., 1.-s.y/R.y*2., 1.-2.*zn/z, 1.); }
/* Nebel: liegt auf dem Wasser und wird mit der Entfernung dichter */
float dunstig(float z,float y,float x){ float s=.55+.9*fb(vec2(x*.10+T*.022,z*.05-T*.012)+y*.25); return clamp(.13*smoothstep(8.,60.,z)+nebel*(1.-exp(-max(0.,z-2.5)*.042))*exp(-max(0.,y)/(.7+.02*z))*s,0.,.76); }
/* Halm: Punkt in der Höhe u (0 Wasser, 1 Spitze). a: x z Länge Neigung, b: Phase Zufall Dicke Nummer */
float boe(vec2 p){ float h=.5+.5*sin(T*.21-p.x*.11+sin(T*.083)*1.7), g=sin(T*.95-p.x*.42-p.y*.23)*.6+sin(T*1.63-p.x*.87+p.y*.31+1.3)*.4; return (.30+.70*h)*(.55+.45*g); }
float biegung(vec4 a,vec4 b){ return W*(.07+.30*boe(a.xy))+(.010+.020*W)*sin(T*(1.9+.8*fract(b.x))+b.x); }
float traegt(vec4 b){ for(int i=0;i<6;i++) if(last[i].x==b.w) return last[i].w; return 0.; }
float druck(vec4 b,out float wo){ wo=1.; for(int i=0;i<6;i++) if(last[i].x==b.w){ wo=last[i].y; return last[i].z; } return 0.; }
vec2 halm(float u,vec4 a,float k,float d,float wo){ float v=u-.0, s=a.w*u+k*pow(u,2.1)+d*(u<wo?pow(u/wo,1.8)*wo:wo+(u-wo)*1.8), y=u-.46*s*s/max(u,.05); return vec2(s,y)*a.z; }`;
const LICHT = `
vec3 beleuchte(vec3 f,float hell,float durch,vec3 w,vec2 s){ vec3 c=f*li*hell; float nah=exp(-pow((s.x-G.x)/(R.x*.34),2.)); c+=f*sch*durch*schein*(.25+.75*nah)*.85; c=mix(c,sch*(.55+.45*f),schein*.10*nah); float d=dunstig(w.z,w.y,w.x); return mix(c,mix(hor,sch,schein*.30*nah),d); }`;
/* Halme (Streifen), Blätter und Rispen: eine Form je Aufruf, art 0 Halm, 1 Blatt, 2 Rispe */
const VS_HALM = GEMEINSAM + PROJ + LICHT + `
in vec3 e; in vec4 a,b,c; in vec3 f; uniform int art; out vec3 vf;
void main(){
  float wo,d=druck(b,wo),k=biegung(a,b); vec3 w; vec2 t; float br,hell=1.,durch=0.,vor=0.; vec3 fa=f;
  if(art==0){ float u=e.x; vec2 p=halm(u,a,k,d,wo),p1=halm(u+.02,a,k,d,wo); t=normalize(p1-p); w=vec3(a.x+p.x,p.y,a.y); br=b.z*(1.-.62*u);
    float kn=fract(u*a.z/.14+b.y); hell=.95+.10*smoothstep(.0,.12,kn)-.20*smoothstep(.93,1.,kn); hell*=e.y>0.?1.10:.80; durch=.25; float tr=traegt(b); vor=.32*tr*smoothstep(.34,.14,abs(u-wo)); br*=1.+tr*(.75+1.1*u*u); hell*=1.+.14*tr*sign(.5-e.y); }   /* der Halm, der gerade einen Vogel trägt, hebt sich ein wenig ab, sonst scheint der Vogel zu schweben */
  else if(art==1){ /* c: Ansatz am Halm, Seite, Länge, Winkel */
    vec2 p=halm(c.x,a,k,d,wo),p1=halm(c.x+.02,a,k,d,wo),st=normalize(p1-p); float s=e.x, z=c.y, L=c.z, fl=.05*sin(T*(2.3+fract(b.x*3.7))+b.x*5.+c.x*9.)*(.4+W)*s;
    /* quer zum Wind drehen sich die Blätter auf die Leeseite */
    float lee=clamp(k*3.2,0.,1.), ho=mix(z,abs(z),lee*.85), wi=c.w, si=wi*s+(.84+k*1.0)*s*s*(.55+.45*fract(b.x*7.1+c.x*3.))+fl; float ca=cos(wi*.6+si*.5), sa=sin(wi*.6+si*.62);
    vec2 r=vec2(ho*sa,ca)*L*s; r=vec2(r.x+st.x*r.y*.6,r.y); w=vec3(a.x+p.x+r.x,p.y+r.y,a.y-(1.-abs(ho))*.12*s);
    float w1=wi*.6+(si+.08)*.56; t=normalize(vec2(ho*sin(w1+si*.3),cos(w1+si*.3)+.02)); br=.027*(.55+.45*min(1.,L/.4))*(.42+.58*abs(ho))*min(1.,s*7.+.30)*pow(max(0.,1.-s),.62); hell=mix(.84,1.14,e.y*.5+.5)*(ho>0.?1.04:.90)*(1.-.10*s); durch=.95; }
  else if(art==3){ float u=mix(c.x,c.y,e.x); vec2 p=halm(u,a,k,d,wo),p1=halm(u+.01,a,k,d,wo); t=normalize(p1-p); w=vec3(a.x+p.x,p.y,a.y-.004); br=c.z*pow(clamp(min(e.x,1.-e.x)*7.,0.,1.),.45); hell=e.y>0.?1.12:.82; durch=.1; }
  else { /* Rispe: e.x am Ästchen entlang, e.z Nummer des Ästchens. c: Länge, Öffnung, Fülle, Schnee */
    vec2 p=halm(1.,a,k,d,wo),p0=halm(.96,a,k,d,wo),st=normalize(p-p0); float n=e.z, r1=fract(n*.618+b.x), v=n/ANZ, s=e.x, L=c.x, seite=mod(n,2.)<1.?1.:-1.; float lee=.35+.65*clamp(k*3.5,0.,1.);
    float nick=(.30+k*1.3)*v*v; vec2 ac=vec2(st.x+nick,st.y-nick*.35)*v*L*.72; float bl=L*(.50-.30*v)*(.7+.6*r1)*(.5+.5*c.y); float an=(seite*(1.-lee)+lee*(r1<.22?-.6:1.))*(.16+.55*c.y)*(.6+.8*r1)+st.x;
    float dr=an*s+(.30+.75*c.y)*s*s*sign(an+.01)*.5+.04*sin(T*2.7+n+b.x*3.)*W*s; vec2 r=vec2(sin(dr),cos(dr)-.55*c.y*s)*bl*s; w=vec3(a.x+p.x+ac.x+r.x,p.y+ac.y+r.y,a.y-.01); t=normalize(vec2(sin(dr*1.7),cos(dr*1.7)));
    br=(.007+.017*c.z)*sin(3.14159*clamp(.10+s*.9,0.,1.))*(1.2-.4*v)+.002; hell=(.84+.30*r1)*(e.y>0.?1.06:.92); durch=1.; fa=mix(fa,vec3(.96,.96,.92),c.w*step(.35,r1)*.9); }
  float m=K.w/w.z, hb=max(br*m*.5,.36/q); vec2 s0=px(w); vec2 ns=normalize(vec2(t.y,t.x*sp)); s0+=ns*e.y*hb; 
  float tief=smoothstep(.0,1.55,w.y); hell*=mix(.56,1.,tief)*mix(.84,1.08,b.y); vf=beleuchte(fa,hell,durch*tief,w,s0); gl_Position=raum(s0,a.y-(art==0?vor:.02)); }`;
const FS_FEST = GEMEINSAM + `in vec3 vf; out vec4 o; void main(){ o=vec4(vf,1.); }`;
/* Dichtes Inneres der Inseln: Streifen aus vielen halb verdeckten Halmen, oben ausgefranst */
const VS_WAND = GEMEINSAM + PROJ + `
in vec3 e; in vec4 a; in vec4 b; in vec3 f,c2; out vec3 w; out vec4 vb; out vec3 vf,vg; out vec2 sc;
void main(){ float u=e.x, k=biegung(vec4(a.x,a.y,a.z,0.),vec4(b.x,0.,0.,0.)); w=vec3(a.x+e.y*a.w*.5+k*pow(u,2.1)*a.z,u*a.z,a.y); vb=vec4(e.y*a.w*.5+a.x,u,a.z,b.y); vf=f; vg=c2; sc=px(w); gl_Position=raum(sc,a.y); }`;
const FS_WAND = GEMEINSAM + PROJ + LICHT + `
in vec3 w; in vec4 vb; in vec3 vf,vg; in vec2 sc; out vec4 o;
void main(){ float x=vb.x, u=vb.y, m=K.w/w.z, g=clamp(m/70.,.35,1.4); float s1=n2(vec2(x*46.*g,3.+vb.w)), s2=n2(vec2(x*19.+u*.8,9.+vb.w)), hoch=1.-.62*n2(vec2(x*14.*g,vb.w))-.22*s1; if(u>hoch) discard;
  float l=s1*.65+s2*.35; vec3 f=mix(vf,vg,smoothstep(.50,.80,s2+.12*sin(u*9.+x*7.))); f*=.55+.75*l; float t=smoothstep(.0,.85,u*vb.z/2.6); o=vec4(beleuchte(f,mix(.34,.80,t)*(.8+.2*u/hoch),.35*t,w,sc),1.); }`;
/* Liegendes auf dem Wasser: Blätter der Seerosen, Blüten */
const VS_TELLER = GEMEINSAM + PROJ + LICHT + `
in vec3 e; in vec4 a,b; in vec3 f; uniform int art; out vec3 vf; out vec2 vq; out float va;
void main(){ float wi=e.x*6.28318+b.x, r=e.y; vec3 w; vec3 n=f; float hell=1.; float wo=.012*sin(T*.9+a.x*2.+a.y)*(.3+W);
  if(art==0){ float kerbe=smoothstep(.0,.05,abs(e.x-.5)*2.>.93?1.-abs(e.x-.5)*2.:1.); r*=mix(.12,1.,kerbe); float rand=e.y*e.y*a.w; w=vec3(a.x+cos(wi)*r*a.z,.012+rand*.05*(.5+.5*sin(wi*2.+b.y*9.))+wo*cos(wi),a.y+sin(wi)*r*a.z); hell=.86+.24*(.5+.5*cos(wi-2.))*e.y+.10*(1.-e.y); vq=vec2(e.x,e.y); }
  else { float lag=e.z, le=a.z*(1.-.20*lag), h=(.35+.30*lag)*a.z, sp2=e.x; float an=(floor(sp2*8.)+.5*lag)/8.*6.28318+b.x, br=(fract(sp2*8.)-.5)*(1.-abs(e.y*2.-1.1)*.7)*.62; vec2 dir=vec2(cos(an),sin(an)), quer=vec2(-dir.y,dir.x); vec2 g=dir*e.y*le*(1.-.45*lag)+quer*br*le; w=vec3(a.x+g.x,.02+h*pow(e.y,1.4),a.y+g.y); hell=.80+.26*e.y+.05*dir.x; n=mix(mix(f,vec3(.98,.80,.30),step(e.y,.24)),f,step(.24,e.y)); vq=vec2(0.); }
  vec2 s=px(w); vf=beleuchte(n,hell,.25,w,s); va=b.z; gl_Position=raum(s,w.z-(art==0?0.:.05)); }`;
const FS_TELLER = GEMEINSAM + `in vec3 vf; in vec2 vq; in float va; uniform int art; out vec4 o; void main(){ vec3 c=vf; if(art==0){ float ad=abs(fract(vq.x*11.)-.5); c*=1.-.10*smoothstep(.10,.0,ad)*smoothstep(1.,.2,vq.y); c*=1.-.16*smoothstep(.90,1.,vq.y); } o=vec4(c,1.); }`;
/* Wasser */
const VS_WASSER = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;
const FS_WASSER = GEMEINSAM + PROJ + `
uniform sampler2D bild,halme; uniform vec3 tief,flach; uniform vec4 ring[8]; uniform vec4 schw[6]; uniform vec2 richt[6]; uniform float eis,glanz,nacht,hoheb; out vec4 o;
void main(){
  vec2 s=vec2(gl_FragCoord.x,R.w-gl_FragCoord.y)/q; float t=s.y-K.y; if(t<0.){ /* über dem Horizont nur Nebel */ float ho=-t/K.w; float d=nebel*.80*exp(-ho*46.)*(.62+.6*fb(vec2(s.x/K.w*5.+T*.015,ho*20.-T*.01))); d=clamp(d,0.,.72); float na=exp(-pow((s.x-G.x)/(R.x*.34),2.)); o=vec4(mix(hor,sch,schein*.35*na)*d,d); return; }
  t=max(t,.4); float z=K.z*K.w/t, x=(s.x-K.x)*z/K.w, fz=z/t/q, fx=z/K.w/q; float bw=boe(vec2(x,z));
  /* Böen rauen das Wasser auf, dazwischen liegt es glatt */
  float rau=(.22+.78*W)*(.25+.95*smoothstep(.30,.72,fb(vec2(x*.13-T*.10,z*.055+T*.02)))*(.5+.7*bw));
  vec2 a1=vec2(x*2.1-T*.42,z*1.15+T*.16), a2=vec2(x*5.3-T*.9,z*2.7-T*.35), a3=vec2(x*.62-T*.10,z*.33+T*.06);
  float w1=smoothstep(.9,.15,fz*1.15), w2=smoothstep(.9,.15,fz*2.7), w3=smoothstep(1.2,.2,fz*.33);
  float hh=(n2(a1)-.5)*w1+.45*(n2(a2)-.5)*w2+.5*(n2(a3)-.5)*w3, qu=(n2(a1+31.)-.5)*w1+.45*(n2(a2+17.)-.5)*w2;
  float ri=0.; for(int i=0;i<8;i++){ if(ring[i].w<=0.) continue; float r=length(vec2(x-ring[i].x,z-ring[i].y)), al=ring[i].z, v=.42*al, d=r-v; ri+=ring[i].w*sin(d*26.)*exp(-d*d*(9./(1.+al*.7)))*exp(-al*.55)*smoothstep(0.,.25,al)*step(r,v+.6); }
  /* Kielwasser: zwei flache Wellen, die hinter dem Schwimmer auseinanderlaufen. schw: x, z, Stärke, Breite; richt: Richtung im Raum */
  for(int i=0;i<6;i++){ if(schw[i].w<=0.) continue; float k=schw[i].z; vec2 ab_=schw[i].xy-vec2(x,z); float b=dot(ab_,richt[i])+schw[i].w*.7; if(b<0.) continue; float dz=abs(ab_.x*richt[i].y-ab_.y*richt[i].x), g=dz-schw[i].w*.35-b*.30, a=exp(-b*.85)*smoothstep(0.,schw[i].w,b); ri+=k*a*(sin(g*30.)*exp(-g*g*70.)*1.1+.35*sin(b*24.)*exp(-dz*dz*9./(schw[i].w*schw[i].w+.05))); }
  /* Eis am Schilfrand: im Winter, zur offenen Mitte hin Wasser */
  float eg=0., er=0.; if(eis>0.){ float mi=abs(x*K.w/z/R.x)*2.; eg=smoothstep(.485,.515,fb(vec2(x*.34,z*.17)+3.)+.42*smoothstep(.10,.95,mi)-.60*(1.-eis)-.10); er=eg*(1.-eg)*4.; }
  float glatt=1.-eg*.86, am=(rau*.9+.10)*glatt; vec2 off=vec2(qu*am*7.+ri*3.,(hh*am*26.+ri*11.)*min(1.6,.35+t/90.)); float str=(3.+t*.10)*am+eg*6.;
  vec2 uv=vec2(s.x+off.x,K.y-t*.985+off.y); vec3 sp0=vec3(0.); vec4 ha=vec4(0.); float sm=0.;
  for(int i=-2;i<=2;i++){ float g=1.-abs(float(i))*.28; vec2 v=vec2(uv.x+float(i)*.5*am,uv.y+float(i)*str); v.y=min(v.y,K.y-1.); sp0+=g*texture(bild,vec2(v.x/R.x,(v.y+hoheb)/(K.y+hoheb))).rgb; vec2 hv=vec2(s.x+off.x+float(i)*.5*am,s.y-off.y-float(i)*str); ha+=g*texture(halme,vec2(hv.x/R.x,1.-hv.y/R.y)); sm+=g; }
  sp0/=sm; ha/=sm; vec3 sb=mix(sp0,ha.rgb/max(ha.a,.001),ha.a);
  float e0=clamp(t/K.w*1.6,0.,1.), fre=mix(.95,.60,smoothstep(0.,.42,e0))-hh*am*.5; vec3 grund=mix(tief,flach,.30+.45*fb(vec2(x*.5,z*.3)))*li; vec3 c=mix(grund,sb,clamp(fre,.2,1.)); c*=1.-.06*smoothstep(.0,.6,e0);
  c*=1.+hh*am*.30; c+=ri*.10*li;
  /* Glitzern unter Sonne und Mond */
  float gx=(s.x-G.x)/(20.+t*.42), sa=exp(-gx*gx), fu=smoothstep(.66,.92,n2(vec2(s.x/(3.+t*.05)-T*.7,log(t+2.)*30.-T*1.2))*.6+n2(vec2(s.x/(6.+t*.09)+T*.4,log(t+2.)*22.+T*.7))*.45+hh*.3); c+=sch*(sa*fu*glanz*(.35+rau)*(1.-.88*smoothstep(26.,110.,t))+exp(-gx*gx*.2)*glanz*.05)*(1.-eg)*(1.-.9*ha.a);
  if(eg>0.){ float sn=smoothstep(.44,.60,fb(vec2(x*1.1,z*.55)+8.)); vec3 ef=mix(vec3(.64,.72,.72),vec3(.93,.95,.90),sn)*li; ef*=.95+.08*n2(vec2(x*9.,z*4.)); c=mix(c,mix(ef,sb,.34*(1.-sn)),eg*.93); c=mix(c,vec3(.93,.98,.99)*li,er*.45); }
  float na=exp(-pow((s.x-G.x)/(R.x*.34),2.)), d=dunstig(z,0.,x)*smoothstep(0.,1.,1.); c=mix(c,mix(hor,sch,schein*.35*na),d); c+=(hs(gl_FragCoord.xy)-.5)*.010; o=vec4(c,1.); }`;
/* Bilder im Raum: Weidenbusch, Totholz, später die Tiere */
const VS_BILD = GEMEINSAM + PROJ + `in vec2 p; uniform vec4 ort,mass; out vec2 uv; out vec3 w; out vec2 sc; void main(){ float u=p.x*.5+.5,v=p.y*.5+.5; uv=vec2(mass.w>0.?u:1.-u,1.-v); w=vec3(ort.x+(u-.5)*mass.x+boe(ort.xy)*W*mass.z*v*v,ort.z+v*mass.y,ort.y); sc=px(w); gl_Position=raum(sc,ort.y); }`;
const FS_BILD = GEMEINSAM + PROJ + LICHT + `in vec2 uv; in vec3 w; in vec2 sc; uniform sampler2D tex; uniform float nass,tier; out vec4 o; void main(){ float da=nass<0.?1.:clamp(w.y/max(fwidth(w.y),1e-5)+.5,0.,1.); vec4 c=texture(tex,uv); if(c.a*da<.004) discard; vec3 f=c.rgb/c.a; if(tier>0.) f*=mix(.72,1.,smoothstep(.0,.05,w.y)); else if(nass>=0.) f=mix(f*.45,f,smoothstep(.0,.10+nass,w.y)); o=vec4(beleuchte(f,1.,.3,w,sc),1.)*c.a*da; }`;   // da: weiche Wasserlinie. Hart abgeschnitten sprang beim Schaukeln eine ganze Reihe an und aus, Bauch und Spiegelbild flackerten

let el = null, gl = null, kaputt = false, pr = {}, form = {}, netz = {}, fbo = null, tb = null, dinge = [], tiere = [], stamm = null, st0 = null, uhr = null, werte = null, bauKey = "", halme = [], raender = {}, ringe = [], lasten = new Map(), fein = 1, ruhig = false, last = [], letzt = 0, frei = [];
const ANZ = 22;
function programm(name, v, f) {
  const teil = (a, t) => { const s = gl.createShader(a); gl.shaderSource(s, t.replace(/ANZ/g, ANZ + ".")); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error("Schilf:", name, gl.getShaderInfoLog(s)); return s; }, p = gl.createProgram();
  gl.attachShader(p, teil(gl.VERTEX_SHADER, v)); gl.attachShader(p, teil(gl.FRAGMENT_SHADER, f)); ["e", "a", "b", "c", "f", "c2"].forEach((n, i) => gl.bindAttribLocation(p, i, n)); if (/in vec2 p;/.test(v)) gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error("Schilf " + name + ": " + gl.getProgramInfoLog(p));
  const U = new Map(); return { p, u: n => { if (!U.has(n)) U.set(n, gl.getUniformLocation(p, n)); return U.get(n); } };
}
function grafik() {
  if (gl || kaputt) return !!gl; el = document.createElement("canvas"); el.className = "sz-sf"; const aus = () => { gl = null; kaputt = true; el = null; return false; };
  gl = el.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power", preserveDrawingBuffer: true }); if (!gl) return aus();
  try { pr = { halm: programm("halm", VS_HALM, FS_FEST), wand: programm("wand", VS_WAND, FS_WAND), teller: programm("teller", VS_TELLER, FS_TELLER), wasser: programm("wasser", VS_WASSER, FS_WASSER), bild: programm("bild", VS_BILD, FS_BILD) }; } catch (e) { console.error(e.message); return aus(); }
  const puffer = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
  const streifen = (n, z = 0) => { const L = []; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; L.push(a, -1, z, a, 1, z, b, -1, z, b, -1, z, a, 1, z, b, 1, z); } return L; };
  const mach = L => ({ b: puffer(L), n: L.length / 3 }); form = { halm: mach(streifen(9)), halmFern: mach(streifen(4)), blatt: mach(streifen(6)), blattFern: mach(streifen(3)), rispe: mach(Array.from({ length: ANZ }, (_, i) => streifen(3, i)).flat()), rispeFern: mach(Array.from({ length: 8 }, (_, i) => streifen(2, i * 2.75)).flat()), wand: mach(streifen(6)) };
  const T = []; for (let i = 0; i < 28; i++) for (const [r0, r1] of [[0, .55], [.55, 1]]) { const a = i / 28, b = (i + 1) / 28; T.push(a, r0, 0, a, r1, 0, b, r1, 0, a, r0, 0, b, r1, 0, b, r0, 0); } form.teller = mach(T);
  const B = []; for (const lag of [0, 1]) for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { const a = i / 8 + .0005, b = (i + 1) / 8 - .0005, r = k / 4, s = (k + 1) / 4; B.push(a, r, lag, a, s, lag, b, s, lag, a, r, lag, b, s, lag, b, r, lag); } form.bluete = mach(B);
  form.voll = puffer([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]); tb = gl.createTexture();
  el.addEventListener("webglcontextlost", e => { e.preventDefault(); el?.remove(); el = gl = fbo = null; netz = {}; dinge = []; bauKey = ""; if (st0) setTimeout(() => st0 && Szene.zeichne(), 400); }, { once: true }); return true;
}
/* Daten je Halm auf die Grafikkarte: Felder [a 4, b 4, c 4, f 3] */
const FELD = { halm: [[1, 4], [2, 4], [4, 3]], blatt: [[1, 4], [2, 4], [3, 4], [4, 3]], rispe: [[1, 4], [2, 4], [3, 4], [4, 3]], wand: [[1, 4], [2, 4], [4, 3], [5, 3]], teller: [[1, 4], [2, 4], [4, 3]] };
function lade(name, art, f, daten) {
  const alt = netz[name]; if (alt) { gl.deleteBuffer(alt.b); gl.deleteVertexArray(alt.v); } const F = FELD[art], breite = F.reduce((s, x) => s + x[1], 0), b = gl.createBuffer(), v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, f.b); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(daten), gl.STATIC_DRAW); let o = 0; for (const [i, n] of F) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, breite * 4, o); gl.vertexAttribDivisor(i, 1); o += n * 4; } gl.bindVertexArray(null); netz[name] = { v, b, n: daten.length / breite, f };
}

/* ---------- Schilf setzen ---------- */
const wahl = (L, w) => L[Math.floor(w * L.length) % L.length], f1 = c => c.map(v => klemm(v / 255));
function* setzen(st) {
  const J = jahrlauf(st.d), zu = st.zeit && st.h.H < 4, key = [st.breit, st.hoch, J.n, zu, Szene.E.blumen, Object.values(PB).filter(e => e.img).length].join(); if (key === bauKey) return; const w = wuerfel(4242), I = st.schilfland.inseln, hd = !!st.held, wi = st.jahr === "winter", D = { hn: [], hf: [], bn: [], bf: [], rn: [], rf: [], k: [], w: [], t: [], bl: [] }; halme = []; frei = []; raender = {};
  const setze = (x, z, L, neig, neu, rand, tief, art = "") => {
    const m = P.f / z, nah = m > (hd ? 44 : 62), r = w(), nr = halme.length, ph = w() * 40, stroh = !neu || J.winter, b = [ph, r, (.0085 + .003 * w()) * (neu ? 1 : .9), nr], a = [x, z, L, neig], g = klemm(J.gelb * 1.5 - .5 * w());
    const gruen = mix(wahl(FARBE.jung, w()), wahl(FARBE.gruen, w()), klemm(J.neu * 1.4 - .2)), hf = stroh ? wahl(FARBE.stroh, w()) : mix(mix(gruen, [150, 164, 96], .25), wahl(FARBE.gelb, w()), g * (1 - J.stroh)).map((v, i) => v + (wahl(FARBE.stroh, r)[i] - v) * J.stroh);
    halme.push({ x, z, L, neig, ph, r, neu: !!neu, m, tief, art }); (nah ? D.hn : D.hf).push(...a, ...b, ...f1(hf));
    if (art === "knick") return;
    /* Blätter: unteres Viertel frei, unten weit abstehend, oben steil. Im Herbst fallen sie von unten */
    const voll = stroh ? 4 + 2 * w() : 5 + 6 * klemm(J.neu * 1.25), n = Math.round(voll * (stroh ? J.blatt * 1.5 : 1) * (nah ? 1 : .62)); let s = w() < .5 ? 1 : -1;
    for (let i = 0; i < n; i++) { const u = stroh ? .3 + .62 * w() : .24 + .72 * (i + .3 * w()) / n; s = -s; if (!stroh && J.gelb > .7 && u < .25 + .5 * (J.gelb - .7) / .3 && w() < .8) continue; const l = stroh ? .22 + .13 * w() : (.24 + .24 * Math.sin(Math.PI * klemm(.15 + u * .75))) * (.55 + .45 * J.neu) * (.85 + .3 * w()), q = s * (.45 + .55 * w());
      const von = klemm(J.gelb * 1.9 - u * .9), bf = stroh ? wahl(FARBE.stroh, w()) : mix(mix(gruen, w() > .5 ? [150, 178, 104] : [62, 98, 68], .30 * w()), wahl(FARBE.gelb, w()), von * (.75 + .25 * w())).map((v, k) => v + (FARBE.stroh[0][k] - v) * J.stroh * .8);
      (nah ? D.bn : D.bf).push(...a, ...b, u, q, l * (nah ? 1 : 1.15), stroh ? .75 + .65 * w() : .95 - .55 * u + .15 * w(), ...f1(bf)); }
    const alt = stroh && !(neu && !J.winter), gr = (alt ? J.altRispe : J.rispe) * (rand > .25 ? 1 : .8); if (gr < .08 || w() < (alt ? .18 + .5 * (1 - J.altRispe) : .14)) return; const reif = alt ? 1 : J.reif; halme[nr].rispe = true;
    (nah ? D.rn : D.rf).push(...a, ...b, (.27 + .11 * w()) * (.45 + .55 * gr), .25 + .5 * reif * (.7 + .5 * w()), .30 + .6 * reif, wi ? .55 * (w() < .7) : 0, ...f1(mix(wahl(FARBE.rispeNeu, w()), wahl(FARBE.rispeAlt, w()), klemm(reif * 1.1 - .1 * w()))));
  };
  let teile = 0;
  const strich = (x, z, L, neig, dick, f) => (P.f / z > 40 ? D.hn : D.hf).push(x, z, L, neig, w() * 40, w(), dick, -9, ...f1(f)), saft = q => J.winter ? wahl(FARBE.stroh, q) : mix(mix(wahl(FARBE.gruen, q), [120, 160, 84], .3), wahl(FARBE.gelb, q), J.gelb).map((v, k) => v + (FARBE.stroh[1][k] - v) * J.stroh);
  for (const i of I) {
    const y = P.wl + P.D * i.t, z0 = P.h * P.f / (y - P.wl), dz = z0 * i.tief, xa = (i.von * st.breit - P.xc) / P.f, xe = (i.bis * st.breit - P.xc) / P.f, vorn = /vorn/.test(i.id), li = i.von <= 0, re = i.bis >= 1, sa = i.t * 40, flaeche = (xe - xa) * z0 * dz, n = Math.round(Math.min(flaeche * 34, (vorn ? 330 : 440) * (hd ? .62 : 1) * klemm(st.breit / 1440, .55, 1.4)));
    /* Umriss: buchtige Vorderkante, die zur freien Seite hin zurückweicht. innen: 0 am Rand bis 1 im Inneren */
    const innen = u => Math.min(li ? 1 : u, re ? 1 : 1 - u) * 2, kante = u => z0 * (1 + .34 * (1 - klemm(innen(u))) ** 2.2 + .42 * (fbm(u * (xe - xa) * z0 * .55 + sa, sa, 3) - .48)), X = (u, z) => (xa + (xe - xa) * u) * (z0 * .35 + z * .65), hoch = (x, z) => .60 + .80 * fbm(x * .62 + sa, z * .5, 3); raender[i.id] = { X, kante };
    for (let k = 0; k < n; k++) { const t = w() ** 1.6, u0 = w(), ra = innen(u0); if (w() > weich(0, .30, ra)) continue; const z = kante(u0) + dz * t * (.35 + .65 * klemm(ra * 1.5)), x = X(u0, z);
      const rand = weich(-.05, .85, ra), neu = !J.winter && w() > J.alt * (.42 + .3 * (J.neu < .5)), L0 = i.h * (.46 + .54 * rand) * hoch(x, z) * (.90 + .20 * w()), L = J.winter || !neu ? L0 * (.80 + .16 * w()) : L0 * (.10 + .90 * J.neu * (.86 + .14 * w())), aussen = (li ? 1 : re ? -1 : Math.sign(u0 - .5)) * (1 - rand) * .20;
      setze(x, z, Math.max(.2, L), (w() - .5) * .12 + aussen + (neu ? 0 : (w() - .5) * .16), neu, rand, t); if (++teile % 260 === 0) yield; }
    /* Halme ohne Blätter füllen die Tiefe, am Rand stehen sie licht */
    for (let k = 0; k < n * 3; k++) { const u0 = w(), ra = innen(u0); if (w() > weich(-.02, .34, ra)) continue; const z = kante(u0) + dz * (.03 + .75 * w() ** 1.4) * (.35 + .65 * klemm(ra * 1.5)), x = X(u0, z), alt = J.winter || w() < .45 * J.alt + .12, L = i.h * (.34 + .46 * weich(0, .8, ra)) * hoch(x, z) * (alt ? .55 + .4 * w() : (.10 + .90 * J.neu) * (.7 + .3 * w())); strich(x, z, L, (w() - .5) * .16 + (li ? 1 : re ? -1 : Math.sign(u0 - .5)) * (1 - weich(0, .5, ra)) * .16, .009, mix(alt ? wahl(FARBE.stroh, w()) : saft(w()), [52, 54, 36], .10 + .30 * w())); if (++teile % 400 === 0) yield; }
    /* geknickte alte Halme schräg über dem Wasser */
    for (let k = 0; k < (vorn ? 4 : 5); k++) { const s = li ? 1 : re ? -1 : w() < .5 ? -1 : 1, u0 = s > 0 ? .72 + .16 * w() : .12 + .16 * w(), z = kante(u0) + .1 * w(); setze(X(u0, z), z, .7 + .7 * w(), s * (.45 + .55 * w()), false, 1, 0, "knick"); }
    /* Seggen am Fuß */
    for (let k = 0; k < (vorn ? 9 : 6); k++) { const u0 = li ? w() * .97 : re ? .03 + w() * .97 : .1 + w() * .8, z = kante(u0) * (.985 - .03 * w()), x0 = X(u0, z), q = w(), g = .35 + .30 * w(); for (let m = 0; m < 16; m++) { const a = (w() - .5) * 2; strich(x0 + a * .07, z + (w() - .5) * .08, g * (.7 + .5 * w()) * (J.winter ? .75 : .5 + .5 * J.neu), a * .8 + .06, .0055, mix(saft(w()), [40, 56, 36], .25 * w())); } }
    yield;
  }
  /* Rohrkolben: Gruppen mit langen schmalen Blättern, Kolben ab Juli, im Winter wattig zerfallen */
  for (const [u, t, n] of hd ? [[.155, .50, 9], [.86, .47, 7]] : [[.165, .62, 13], [.885, .66, 11], [.725, .36, 9]]) { const p = ORT.boden(u * st.breit, P.wl + P.D * t); for (let k = 0; k < n; k++) { const x = p.x + (w() - .5) * 1.1, z = p.z + (w() - .5) * .8, wu = J.winter ? .82 : .2 + .8 * J.neu; for (let m = 0; m < 5; m++) strich(x + (w() - .5) * .06, z + (w() - .5) * .05, (1.5 + .5 * w()) * wu, (w() - .5) * (J.winter ? .8 : .36) + (m - 2) * .05, .015, mix(saft(w()), [96, 132, 92], J.winter ? 0 : .35 * (1 - J.stroh)));
      if (w() < .62 && (J.winter ? J.altRispe > .3 : J.rispe > .15 || J.altRispe > .55)) { const L = (1.55 + .4 * w()) * (J.winter ? 1 : Math.max(.5, J.neu)), ne = (w() - .5) * .14, ph = w() * 40, zu = J.winter ? 1 : J.reif; D.hn.push(x, z, L, ne, ph, .5, .009, -9, ...f1(saft(.4))); D.k.push(x, z, L, ne, ph, .5 + .3 * w(), .009, -9, .83, .94, .028 + .006 * zu, 0, ...f1(mix([92, 58, 36], [138, 104, 74], J.winter ? .55 * w() + .25 : 0))); } } }
  /* niedergetretenes Altschilf: der Platz der Rohrdommel */
  { const H = st.schilfland.horst, p = ORT.boden(H.u * st.breit, P.wl + P.D * H.t); H.x = p.x; H.z = p.z; for (let k = 0; k < 150; k++) { const v = w(), vorn = v < .16; strich(p.x + (w() - .5) * (1.5 + v), p.z + (vorn ? -.38 + .1 * w() : .02 + 1.7 * v), vorn ? .16 + .16 * w() : .30 + .42 * w(), (w() < .5 ? -1 : 1) * (.65 + .6 * w()), .008, mix(wahl(FARBE.stroh, w()), [92, 78, 54], .5 * w())); } }
  /* einzelne Vorposten vor den Inseln */
  for (const i of I) for (let k = 0; k < 9; k++) { const y = P.wl + P.D * i.t * (1.03 + .10 * w()), z = P.h * P.f / (y - P.wl), u = i.von + (i.bis - i.von) * (.08 + .84 * w()), neu = !J.winter && w() > J.alt * .6; setze((u * st.breit - P.xc) / P.f * z, z, i.h * (.45 + .35 * w()) * (neu ? .15 + .85 * J.neu : .85), (w() - .5) * .3, neu, .5, 0); }
  yield;
  /* Seerosen in stillen Buchten, dicht an dicht und nach außen locker */
  if (J.teller > .02 && !PB.seerose?.img) for (const [u, t, r, n] of hd ? [[.27, .46, .10, 20], [.60, .36, .08, 14]] : [[.20, .66, .085, 34], [.70, .60, .07, 26], [.40, .40, .05, 16], [.62, .86, .05, 9]]) for (let k = 0; k < n; k++) { const a = w() * TAU, q = Math.sqrt(w()) * (.75 + .5 * w()), U = u + Math.cos(a) * q * r, Tt = t + Math.sin(a) * q * r * 1.5, y = P.wl + P.D * Tt; if (Tt > 1.1) continue; const p = ORT.boden(U * st.breit, y), g = (.10 + .055 * w()) * (.4 + .6 * J.teller), f = mix(mix([84, 124, 66], w() > .5 ? [116, 148, 78] : [62, 100, 62], w() * .8), w() < .18 ? [160, 96, 66] : [176, 160, 72], (w() < .2 ? .5 : .08) + .6 * weich(255, 295, J.n) * w()); D.t.push(p.x, p.z, g, w() < .12 ? .8 : .15, w() * TAU, w(), 1, 0, ...f1(f)); if (J.bluete > .1 && w() < .17 * J.bluete) D.bl.push(p.x + .07, p.z - .04, .075 + .02 * w(), 0, w() * 6, 0, 1, 0, ...f1([250, 249, 243])); }
  lade("hn", "halm", form.halm, D.hn); lade("hf", "halm", form.halmFern, D.hf); lade("bn", "blatt", form.blatt, D.bn); lade("bf", "blatt", form.blattFern, D.bf); lade("rn", "rispe", form.rispe, D.rn); lade("rf", "rispe", form.rispeFern, D.rf); lade("k", "rispe", form.halm, D.k); lade("w", "wand", form.wand, D.w); lade("t", "teller", form.teller, D.t); lade("bl", "teller", form.bluete, D.bl); dingeBauen(st); bauKey = key;
}

/* ---------- Werte des Augenblicks ---------- */
/* Wasserfarbe tief und flach, Wind je Jahreszeit */
const WASSER = { fruehling: ["#3d5148", "#6d7a5a", .42], sommer: ["#35503f", "#66794f", .30], herbst: ["#37505a", "#808460", .42], winter: ["#3f4c56", "#6d756f", .36] };
function* fertig(st, himmel, c) {
  st0 = st; if (!grafik()) { still(st, himmel, c); return; }
  yield* setzen(st); if (st0 !== st) return; const hi = document.getElementById("szHimmel"), h = st.h, g = st.g, J = jahrlauf(st.d), tag = Math.floor(+st.d / 864e5), [tf, fl, w0] = WASSER[st.jahr], hell = st.mondhell ?? 0, L = st.ton.L, f0 = v => v.map(x => x / 255);
  if (!el.isConnected) hi?.insertBefore(el, hi.querySelector(".sz-pf") || hi.querySelector(".sz-aus"));
  const oben = Math.max(0, Math.floor(st.wl - 1.75 * P.D * (st.held ? .62 : .9) - 20)); wind = klemm(w0 + (rausch(tag * 7.7, 5) - .5) * .5, .10, .85);
  /* Frühnebel: an kühlen, stillen Morgen, vor allem im Herbst; am Abend ein Hauch */
  const still2 = 1 - weich(.35, .7, wind), nb = { fruehling: .75, sommer: .55, herbst: 1, winter: .5 }[st.jahr] * (.35 + .65 * rausch(tag * 3.1, 9)) * (.45 + .55 * still2), nebel = !st.zeit ? .10 : klemm(nb * (h.h < h.mittag ? 1 - weich(5, 24, h.H) : .45 * (1 - weich(-3, 5, h.H))) * (.7 + .3 * weich(-14, -2, h.H)) + (st.feste.includes("halloween") ? .5 : 0));
  werte = { oben, K: [P.xc, P.wl - oben, P.h, P.f], zn: P.h * P.f / P.D * .35, W: wind, G: [g.x, 0], li: L.map(v => v * st.ton.k * (st.dunkel ? .9 : 1) * (1 + .25 * st.nacht)), hor: f0(mix(h.farben[2], h.farben[1], .25)), sch: f0(g.sonne ? h.schein : [206, 218, 246]), nebel, tagl: h.tag, nacht: st.nacht,
    schein: !st.zeit ? 0 : g.sonne ? klemm(h.tief * weich(-6, 1, h.H)) * (st.dunkel ? .35 : 1) : .22 * hell * h.nacht, glanz: !st.zeit ? .1 : g.sonne ? (st.dunkel ? .25 : 1) * (.16 * h.tag + .55 * h.tief) * weich(-1.2, 1.5, h.H) : .5 * hell * h.nacht,
    tief: f0(rgb(tf)), flach: f0(rgb(fl)), eis: st.jahr === "winter" ? .35 + .5 * weich(338, 380, J.n < 100 ? J.n + 365 : J.n) * (1 - weich(405, 424, J.n < 100 ? J.n + 365 : J.n)) : 0 };
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.bindTexture(gl.TEXTURE_2D, tb); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, himmel); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  groesse(); yield; male(uhr ?? performance.now() - Szene.versatz()); st.schilfland.halme = halme;
}
function groesse() {
  const st = st0, q = Math.min(st.held ? 2 : 1.5, devicePixelRatio || 1) * fein, b = Math.round(st.breit * q), hc = st.hoch - werte.oben, h = Math.round(hc * q); if (el.width !== b || el.height !== h) { el.width = b; el.height = h; } el.style.cssText = `top:${werte.oben}px;height:${hc}px`;
  werte.q = b / st.breit; werte.R = [st.breit, hc, b, h]; const fb = Math.max(2, Math.round(b * .6)), fh = Math.max(2, Math.round(h * .6)); if (fbo && fbo.b === fb && fbo.h === fh) return;
  if (fbo) { gl.deleteFramebuffer(fbo.f); gl.deleteFramebuffer(fbo.g); gl.deleteTexture(fbo.t); gl.deleteRenderbuffer(fbo.c); gl.deleteRenderbuffer(fbo.d); } const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, fb, fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v);
  const f = gl.createFramebuffer(), g = gl.createFramebuffer(), c = gl.createRenderbuffer(), d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA8, fb, fh); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT16, fb, fh);
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); gl.bindFramebuffer(gl.FRAMEBUFFER, g); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); fbo = { f, g, t, c, d, b: fb, h: fh };
}
const zeit = t => Szene.bewegt() ? (t / 1000) % 7200 + 40 : 47.5;
function nutze(p, sp, T) {
  gl.useProgram(p.p); const u = p.u, w = werte; gl.uniform4f(u("K"), ...w.K); gl.uniform4f(u("R"), ...w.R); for (const n of ["W", "zn", "q", "nebel", "schein", "tagl"]) gl.uniform1f(u(n), w[n]); gl.uniform1f(u("T"), T); gl.uniform1f(u("sp"), sp); for (const n of ["li", "hor", "sch"]) gl.uniform3f(u(n), ...w[n]); gl.uniform2f(u("G"), ...w.G);
  const L = new Float32Array(24).fill(-1); let i = 0; for (const [nr, l] of lasten) { if (i > 5) break; L.set([nr, l.u, l.k, l.da ?? 1], i++ * 4); } gl.uniform4fv(u("last[0]") ?? u("last"), L);
}
const instanzen = n => { const m = netz[n]; if (!m || !m.n) return; gl.bindVertexArray(m.v); gl.drawArraysInstanced(gl.TRIANGLES, 0, m.f.n, m.n); };
function gewaechs(sp, T) {
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); nutze(pr.wand, sp, T); instanzen("w"); nutze(pr.halm, sp, T); const a = pr.halm.u("art"); gl.uniform1i(a, 0); instanzen("hn"); instanzen("hf"); gl.uniform1i(a, 1); instanzen("bn"); instanzen("bf"); gl.uniform1i(a, 2); instanzen("rn"); instanzen("rf"); gl.uniform1i(a, 3); instanzen("k");
}
function male(t) {
  if (!gl || !werte) return; uhr = t; const T = zeit(t), b = el.width, h = el.height;
  /* Spiegelbild der Halme, kleiner gerechnet */
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo.f); gl.viewport(0, 0, fbo.b, fbo.h); gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gewaechs(-1, T); dingeMalen(-1, T); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fbo.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fbo.g); gl.blitFramebuffer(0, 0, fbo.b, fbo.h, 0, 0, fbo.b, fbo.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, b, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST);
  { const p = pr.wasser, w = werte; nutze(p, 1, T); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, fbo.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tb); gl.uniform1i(p.u("bild"), 0); gl.uniform1i(p.u("halme"), 1); for (const n of ["tief", "flach"]) gl.uniform3f(p.u(n), ...w[n]); for (const n of ["eis", "glanz", "nacht"]) gl.uniform1f(p.u(n), w[n]); gl.uniform1f(p.u("hoheb"), w.oben);
    const Rg = new Float32Array(32); ringe = ringe.filter(r => T - r.t < 7 && T >= r.t); ringe.slice(-8).forEach((r, i) => Rg.set([r.x, r.z, T - r.t, r.k], i * 4)); gl.uniform4fv(p.u("ring[0]") ?? p.u("ring"), Rg); const Sw = new Float32Array(24), Ri = new Float32Array(12); tiere.filter(x => x.zug).slice(0, 6).forEach((x, i) => { Sw.set([x.x, x.z, Math.abs(x.zug), x.lang * .5], i * 4); Ri.set(x.richt || [Math.sign(x.zug), 0], i * 2); }); gl.uniform4fv(p.u("schw[0]") ?? p.u("schw"), Sw); gl.uniform2fv(p.u("richt[0]") ?? p.u("richt"), Ri); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, form.voll); for (let i = 1; i < 6; i++) gl.disableVertexAttribArray(i); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 6); }
  gewaechs(1, T); nutze(pr.teller, 1, T); const a = pr.teller.u("art"); gl.uniform1i(a, 0); instanzen("t"); gl.uniform1i(a, 1); instanzen("bl"); gl.bindVertexArray(null); dingeMalen(1, T);
}
const RAND = {
  breit: [["schwertlilie", "linksM", .80], ["schwertlilie", "linksM", .86, .25], ["schwertlilie", "rechtsM", .20], ["schwertlilie", "mitteR", .42], ["blutweiderich", "linksM", .92], ["blutweiderich", "rechtsM", .10], ["blutweiderich", "rechtsM", .15, .2], ["blutweiderich", "mitteL", .30], ["blutweiderich", "vornL", .93], ["schwanenblume", "rechtsM", .04, .3], ["schwanenblume", "mitteL", .78, .2], ["schwanenblume", "vornR", .10, .2], ["pfeilkraut", "vornR", .06, .35], ["pfeilkraut", "linksM", .97, .4], ["froschloeffel", "linksM", .74, .4], ["froschloeffel", "vornL", .97, .2], ["zaunwinde", "vornL", .84, .05], ["zaunwinde", "rechtsM", .52, .08], ["zaunwinde", "linksM", .60, .08], ["sumpfdotterblume", "linksM", .84, .3], ["sumpfdotterblume", "linksM", .90, .15], ["sumpfdotterblume", "rechtsM", .14, .3], ["sumpfdotterblume", "vornR", .12, .2], ["sumpfdotterblume", "vornL", .90, .2], ["vergissmeinnicht", "linksM", .88, .35], ["vergissmeinnicht", "rechtsM", .24, .3], ["vergissmeinnicht", "vornL", .95, .15], ["vergissmeinnicht", "vornR", .08, .15]],
  schmal: [["schwertlilie", "linksM", .84], ["schwertlilie", "rechtsM", .18], ["schwertlilie", "vornR", .20], ["blutweiderich", "linksM", .93], ["blutweiderich", "rechtsM", .10], ["blutweiderich", "vornL", .86], ["schwanenblume", "rechtsM", .05, .3], ["pfeilkraut", "vornL", .95, .3], ["froschloeffel", "vornR", .10, .3], ["zaunwinde", "vornL", .70, .05], ["zaunwinde", "rechtsM", .5, .08], ["sumpfdotterblume", "linksM", .88, .3], ["sumpfdotterblume", "vornR", .12, .3], ["sumpfdotterblume", "vornL", .88, .3], ["vergissmeinnicht", "vornL", .94, .2], ["vergissmeinnicht", "vornR", .08, .2]],
}, FREI = {   /* Art, u, t, Anzahl, Streuung */
  breit: [["seerose", .205, .67, 9, .055], ["seerose", .665, .62, 8, .05], ["seerose", .60, .88, 4, .035], ["teichrose", .40, .40, 7, .04], ["teichrose", .775, .74, 5, .04], ["froschbiss", .30, .60, 7, .035], ["froschbiss", .845, .60, 6, .03], ["wasserlinse", .155, .80, 14, .05], ["wasserlinse", .80, .52, 12, .045], ["wasserlinse", .47, .235, 6, .02], ["wasserknoeterich", .52, .46, 5, .035], ["wasserknoeterich", .355, .80, 3, .03], ["teichbinse", .325, .32, 2, .012], ["teichbinse", .72, .30, 2, .012], ["schmalrohrkolben", .295, .285, 1, 0]],
  schmal: [["seerose", .27, .50, 6, .07], ["seerose", .66, .36, 6, .06], ["teichrose", .55, .27, 4, .05], ["froschbiss", .36, .38, 4, .05], ["wasserlinse", .19, .60, 8, .06], ["wasserlinse", .76, .52, 8, .05], ["wasserknoeterich", .44, .60, 3, .05], ["teichbinse", .33, .235, 1, 0]],
};
/* Weidenbüsche und Totholz als Bilder im Raum, von hinten nach vorn */
function dingeBauen(st) {
  for (const t of new Set(dinge.map(d => d.t))) gl.deleteTexture(t); dinge = []; if (!window.SzWald?.bild) return; const hd = !!st.held, w = wuerfel(3), textur = c => { const T = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return T; };
  const neu = (u, t, br, ho, tief, weht, um, mal, m = 1) => { const p = ORT.boden(u * st.breit, P.wl + P.D * t), k = Math.min(320, P.f / p.z * 2), c = leinwand(br * k, ho * k), x = c.getContext("2d"); x.setTransform(k, 0, 0, k, br * k / 2, (ho - tief) * k); mal(x); dinge.push({ t: textur(c), x: p.x, z: p.z, y: -tief, b: br, h: ho, weht, um: um ? -1 : 1 }); };
  const busch = (id, h) => x => SzWald.baum(x, { x: 0, y: 0, h, id }, w);
  for (const [u, t, h, id, um] of hd ? [[.17, .17, 4.2, "hasel"], [.86, .18, 4.6, "hasel", 1], [.95, .20, 3.4, "busch"]] : [[.135, .245, 3.9, "hasel"], [.205, .22, 3.2, "busch", 1], [.86, .235, 4.3, "hasel", 1], [.93, .25, 3.4, "busch"]]) neu(u, t, h * 1.7, h * 1.2, .1, .10, um, busch(id, h));
  /* umgestürzter Weidenstamm: ein Ende im Schilf, das andere taucht ins Wasser */
  { const [u, t] = hd ? [.315, .40] : [.272, .47]; stamm = ORT.boden(u * st.breit, P.wl + P.D * t); neu(u, t, 3.8, 1.5, .55, 0, false, x => { x.rotate(.115); x.translate(-.1, .13); SzWald.baum(x, { x: 0, y: 0, h: .50, id: "liegend" }, w); }); }
  /* Pflanzen: am Rand einer Insel [Art, Insel, Stelle 0 bis 1, davor in m] oder frei im Wasser [Art, u, t]. Was schwimmt, liegt flach: die Zeile mit der passenden Neigung, dazu auf den Blickwinkel gestaucht */
  const zu = st.zeit && st.h.H < 4, zellen = new Map(), rein = (a, x, z) => { const K = kartei?.[a], b = PB[a]?.img, c = monatsbild(a, st.d, zu); if (!c || !b || !Szene.E.blumen) return; const flach = K.w.length > 1, nr = Math.floor(w() * K.n), ze = nr + (flach && z < 4 ? K.n : 0), sp = Math.max(0, K.s.indexOf(c)), key = a + ze + sp; let t = zellen.get(key); if (!t) { const l = leinwand(K.b, K.h); l.getContext("2d").drawImage(b, sp * K.b, ze * K.h, K.b, K.h, 0, 0, K.b, K.h); zellen.set(key, t = textur(l)); }
    const g = .9 + .2 * w(), q = flach ? klemm(Math.sin(Math.atan(P.h / z)) / Math.sin(K.w[z < 4 ? 1 : 0] * Math.PI / 180), .5, 1.35) : 1, k = g / K.pm; dinge.push({ t, x, z, y: -K.u * k * q - (flach ? 0 : .035), b: K.b * k, h: K.h * k * q, weht: flach ? 0 : .05, um: w() < .5 ? -1 : 1, flach, art: a, stufe: c, zeile: nr, hoch: (K.h - K.u) * k * q }); };
  for (const [a, i, u, vor = .1] of hd ? RAND.schmal : RAND.breit) { const R = raender[i]; if (!R) continue; const z = R.kante(u) - vor; rein(a, R.X(u, z), z); }
  for (const [a, u, t, n = 1, r = 0] of hd ? FREI.schmal : FREI.breit) for (let k = 0; k < n; k++) { const e = w() * TAU, q = Math.sqrt(w()) * r, p = ORT.boden((u + Math.cos(e) * q) * st.breit, P.wl + P.D * (t + Math.sin(e) * q * 1.3)); rein(a, p.x, p.z); }
  dinge.sort((a, b) => b.z - a.z);
}
function dingeMalen(sp, T) {
  const alle = tiere.length ? [...dinge, ...tiere].sort((a, b) => b.z - a.z) : dinge; if (!alle.length) return; const p = pr.bild; nutze(p, sp, T); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindBuffer(gl.ARRAY_BUFFER, form.voll); for (let i = 1; i < 6; i++) gl.disableVertexAttribArray(i); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(p.u("tex"), 0); 
  for (const d of alle) { if (d.flach && sp < 0) continue; gl.uniform1f(p.u("tier"), d.tier ? 1 : 0); gl.uniform1f(p.u("nass"), d.flach ? -1 : .10); gl.bindTexture(gl.TEXTURE_2D, d.t); gl.uniform4f(p.u("ort"), d.x, d.z, d.y, 0); gl.uniform4f(p.u("mass"), d.b, d.h, d.weht, d.um); gl.drawArrays(gl.TRIANGLES, 0, 6); } gl.disable(gl.BLEND); gl.depthMask(true);
}
/* Ohne WebGL: der See als ruhiger Spiegel */
function still(st, himmel, c) { const { wl, hoch, breit: B } = st, D = hoch - wl; c.save(); c.translate(0, wl); c.scale(1, -1); c.drawImage(himmel, 0, wl - D, B, D, 0, -D, B, D); c.restore(); const G = c.createLinearGradient(0, wl, 0, hoch), f = rgb(WASSER[st.jahr][0]).map((v, i) => v * st.ton.L[i]); G.addColorStop(0, css(f, .05)); G.addColorStop(1, css(f, .5)); c.fillStyle = G; c.fillRect(0, wl, B, D); }

/* ---------- Für Tiere: Halm nr in der Höhe u, Ort auf der Seite, Neigung (0 = senkrecht, plus = nach rechts), Bildpunkte je Meter ---------- */
/* fest: ohne Gewicht auf dem Halm */
function punkt(nr, u, t, fest) {
  const a = halme[nr]; if (!a) return null; const T = zeit(t), k = biegung(a.x, a.z, a.ph, T), l = fest ? null : lasten.get(nr), d = l?.k || 0, wo = l?.u ?? 1, p = u => { const s = a.neig * u + k * u ** 2.1 + d * (u < wo ? (u / wo) ** 1.8 * wo : wo + (u - wo) * 1.8); return [s * a.L, (u - .46 * s * s / Math.max(u, .05)) * a.L]; }, [x, y] = p(u), [x1, y1] = p(u + .02), o = ORT.ort(a.x + x, a.z, y); return { x: o.x, y: o.y, m: o.m, z: a.z, neig: Math.atan2(x1 - x, y1 - y) };
}
/* Sitzplätze: Halme und Rispen am Rand der Inseln, geknickte Halme über dem Wasser und der liegende Stamm. zu: Kästen der Seite, hinter denen man niemanden sähe */
let platzliste = null;
function plaetze(st, zu = []) {
  if (!gl || !halme.length || st0?.breit !== st.breit) return []; const key = bauKey + zu.map(b => Math.round(b.left + b.top)).join(); if (platzliste?.key === key) return platzliste; const L = [], w = wuerfel(771), hd = !!st.held; L.key = key;
  const frei = (x, y) => x > st.breit * .03 && x < st.breit * .97 && y > 60 && !zu.some(b => x > b.left - 24 && x < b.right + 24 && y > b.top - 34 && y < b.bottom + 6) && !L.some(l => Math.hypot(l.x - x, l.y - y) < (hd ? 26 : 44));
  /* Wie viele Halme davor stehen: Wer mitten im Dickicht sitzt, scheint zu schweben */
  const dicht = (h, x, viel) => { let n = 0; for (const o of halme) if (o.z < h.z - .02 && o.L > .8 && Math.abs(P.xc + o.x / o.z * P.f - x) < .045 * h.m && ++n > viel) return true; return false; };
  const folge = halme.map((h, nr) => [w(), nr, h]).sort((a, b) => a[0] - b[0]);
  for (const [art, max, u0, u1] of [["knick", 6, .55, .85], ["rispe", hd ? 5 : 9, .84, .90], ["halm", hd ? 8 : 14, .42, .80]]) { let n = 0; for (const [q, nr, h] of folge) { if (n >= max) break; if (h.m < (hd ? 24 : 42) || h.tief > .06 || (h.art === "knick") !== (art === "knick") || art === "rispe" && !h.rispe || h.L < (art === "knick" ? .7 : 1.1)) continue; const u = u0 + (u1 - u0) * (q * 97 % 1), p = punkt(nr, u, 0, true); if (!p || !frei(p.x, p.y) || dicht(h, p.x, art === "knick" ? 3 : 1)) continue; L.push({ art, nr, u, x: p.x, y: p.y, z: h.z, m: h.m, L: h.L }); n++; } }
  if (stamm) for (const [dx, y] of [[-1.05, .30], [-.55, .22], [-.05, .15]]) { const o = ORT.ort(stamm.x + dx, stamm.z, y); if (!zu.some(b => o.x > b.left - 10 && o.x < b.right + 10 && o.y > b.top - 20 && o.y < b.bottom + 6)) L.push({ art: "totholz", x: o.x, y: o.y, z: stamm.z - .06, m: o.m }); }
  return platzliste = L;
}
/* Für die Kleinsten (szene-schilf-klein.js): nahe Halme, die keinem Vogel gehören. maus: aufrechte Halme, libelle: auch niedrige und geknickte */
function kleinplaetze(zu = []) {
  const R = { maus: [], libelle: [] }, w = wuerfel(505), vergeben = new Set((platzliste || []).map(p => p.nr)); if (!gl || !halme.length) return R;
  const folge = halme.map((h, nr) => [w(), nr, h]).filter(([, nr, h]) => h.m > (st0.held ? 40 : 75) && h.tief < .06 && !vergeben.has(nr)).sort((a, b) => a[0] - b[0]), frei = (L, x, y) => x > st0.breit * .03 && x < st0.breit * .97 && y < st0.hoch - 30 && !zu.some(b => x > b.left - 12 && x < b.right + 12 && y > b.top - 14 && y < b.bottom + 4) && !L.some(l => Math.hypot(l.x - x, l.y - y) < 30);
  const vorn = (h, x) => { let n = 0; for (const o of halme) if (o.z < h.z - .02 && o.L > .6 && Math.abs(P.xc + o.x / o.z * P.f - x) < .04 * h.m) n++; return n; };
  for (const [q, nr, h] of folge) { if (R.maus.length >= 8 && R.libelle.length >= 16) break; const maus = R.maus.length < 8 && h.art !== "knick" && h.L > 1.2 && h.m > (st0.held ? 55 : 100), u = maus ? .38 + .3 * (q * 89 % 1) : .6 + .38 * (q * 89 % 1), p = punkt(nr, u, 0, true), L = maus ? R.maus : R.libelle; if (!p || L.length >= 16 || !frei(L, p.x, p.y) || vorn(h, p.x) > 1) continue; L.push({ art: h.art, nr, u, x: p.x, y: p.y, z: h.z, m: h.m, L: h.L }); }
  return R;
}
/* Angetippte Pflanze, für SzPflanzen.treffer: Fensterkoordinaten, am Handy ist die Seite um scrollY verschoben */
function treffer(x, y, r = 8) {
  if (!gl || !werte || !st0) return null; const w = st0.held ? scrollY : 0, L = []; const A = window.SzPflanzen?.ART || {};
  for (const d of dinge) { if (!d.art || !A[d.art]) continue; const o = ORT.ort(d.x, d.z, 0), h = d.hoch * o.m, b = d.b * o.m * (d.flach ? .46 : .30), t = d.flach ? d.h * o.m * .3 : 2; if (o.y > st0.hoch) continue; const q = Math.hypot(Math.max(0, Math.abs(o.x - x) - b), Math.max(0, o.y - h - (y + w), y + w - o.y - t)); if (q < 60) L.push({ d, q, o, h, mx: Math.abs(o.x - x) }); }
  const T = L.filter(l => l.q <= r).sort((a, b) => a.q - b.q || a.d.z - b.d.z || a.mx - b.mx)[0]; if (!T) return null;
  const bau = l => { SzPflanzen.hole?.(l.d.art); return SzPflanzen.einzeln?.(l.d.art, l.d.stufe, l.d.zeile, l.o.x, l.o.y, Math.max(A[l.d.art].h, 4) / 100 * l.o.m, l.d.um); }, p = bau(T); if (!p) return null;
  const da = new Set([T.d.art]), nachbarn = []; for (const l of L.sort((a, b) => a.q - b.q)) { if (nachbarn.length > 3) break; if (l.d.flach || da.has(l.d.art)) continue; da.add(l.d.art); const n = bau(l); if (n) nachbarn.push(n); }
  return { id: T.d.art, stufe: T.d.stufe, x: T.o.x, y: T.o.y - T.h - w, d: T.q, p, nachbarn };
}
/* Tiere im Raum: L = [{ m Schlüssel, c Leinwand, x, y Mitte auf der Seite, r halbe Kantenlänge, z Entfernung, sink, zug Richtung mal Stärke, lang in m, sitz: Platz, kraft }]. Sie stehen zwischen den Halmen, haben ein Spiegelbild und drücken den Halm nieder, auf dem sie sitzen */
const felle = new Map(), gruppen = {};
/* Tierbilder gehen in jedem Bild zur Grafikkarte. Direkt aus den großen Bilderblättern gezeichnet kamen sie auf manchen Rechnern leer an, das Tier flackerte. Deshalb: jede Haltung einmal ausschneiden und prüfen (zelle), dann auf Leinwänden im Arbeitsspeicher zeichnen (tierblatt), nicht auf der Grafikkarte */
const zellen = new WeakMap(), leer = (x, b, h) => { const d = x.getImageData(0, 0, b, h).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 8) return false; return true; };
function tierblatt(k, n) { if (!k) { k = document.createElement("canvas"); k.width = 0; k.x = k.getContext("2d", { willReadFrequently: true }); } if (k.width < n || k.width > n * 1.5 + 16) k.width = k.height = Math.ceil(n * 1.12 / 8) * 8; k.x.setTransform(1, 0, 0, 1, 0, 0); k.x.globalAlpha = 1; k.x.clearRect(0, 0, k.width, k.width); return k; }
function zelle(img, f) {
  let Z = zellen.get(img); if (!Z) zellen.set(img, Z = new Map()); const key = f[0] + "," + f[1] + "," + f[2] + "," + f[3]; let c = Z.get(key); if (c) { Z.delete(key); Z.set(key, c); return c; }
  c = document.createElement("canvas"); c.width = Math.ceil(f[2]); c.height = Math.ceil(f[3]); const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3]); if (leer(x, c.width, c.height)) return null;
  Z.set(key, c); if (Z.size > 48) Z.delete(Z.keys().next().value); return c;
}
const setzeTiere = (L, gruppe) => { gruppen[gruppe] = L; };
function tiereLaden() {
  if (!gl || !werte) return; const L = Object.values(gruppen).flat(); tiere = []; const da = new Set(), voll = new Map();
  for (const t of L) { da.add(t.m); let f = felle.get(t.m); if (!f) { felle.set(t.m, f = { t: gl.createTexture() }); gl.bindTexture(gl.TEXTURE_2D, f.t); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); }
    gl.bindTexture(gl.TEXTURE_2D, f.t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, t.c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    const k = t.z / P.f; tiere.push({ tier: 1, t: f.t, x: (t.x - P.xc) * k, z: t.z, y: P.h - (t.y + t.r + (t.sink || 0) - P.wl) * k, b: 2 * t.r * k, h: 2 * t.r * k, weht: 0, um: 1, zug: t.zug || 0, richt: t.richt, lang: t.lang }); if (t.sitz?.nr !== undefined) voll.set(t.sitz.nr, t); }
  for (const [m, f] of felle) if (!da.has(m)) { gl.deleteTexture(f.t); felle.delete(m); }
  for (const [nr, t] of voll) { const l = lasten.get(nr); if (l) { l.u = t.sitz.u; l.ziel = t.kraft; } else if (lasten.size < 6) lasten.set(nr, { u: t.sitz.u, k: 0, v: 0, ziel: t.kraft }); }
  for (const [nr, l] of lasten) if (l.ziel !== undefined && !voll.has(nr)) l.ziel = 0;
}
/* Der Halm federt: gibt beim Landen nach, schwingt nach und richtet sich wieder auf */
function federn(dt) { for (const [nr, l] of lasten) { if (l.ziel === undefined) continue; l.da = klemm((l.da || 0) + (l.ziel ? 1 : -1) * dt * 3); for (let i = 0; i < 4; i++) { const h = Math.min(.1, dt) / 4; l.v += ((l.ziel - l.k) * 62 - l.v * 2.6) * h; l.k += l.v * h; } if (!l.ziel && !l.da && Math.abs(l.k) + Math.abs(l.v) < .004) lasten.delete(nr); } }
const tiefeAn = y => P.h * P.f / Math.max(1, y - P.wl);
/* Gewicht auf einem Halm: k = zusätzliche Neigung (Rohrsänger etwa .12, Rohrdommel .5), 0 nimmt es weg */
const belaste = (nr, u, k) => k ? lasten.set(nr, { u, k }) : lasten.delete(nr);
const ring = (x, z, k = 1, t = uhr ?? 0) => ringe.push({ x, z, k, t: zeit(t) });

/* Je Bild: so oft der Bildschirm zeichnet. Wird es zäh, erst 30-mal je Sekunde, dann gröber, hilft auch das nicht, steht es still */
let naechster = 0, takt = 0, dran = false;
function bild(c, t, st, B) {
  if (!B && gl && werte && !ruhig) { uhr ??= t; for (const l of lasten.values()) if (l.ziel !== undefined) l.k = l.ziel; dran = true; return; }   // wenig Bewegung: ein stehendes Bild mit allem, was gerade da ist
  if (!B || !gl || !werte || ruhig || letzt && t - letzt < takt) return; const dt = t - letzt; letzt = t; uhr = t; dran = true; federn(dt / 1000);
  /* ab und zu steigt ein Fisch */
  if (t > naechster) { if (naechster && st.jahr !== "winter") { const p = ORT.boden(st.breit * (.34 + .34 * Math.random()), P.wl + P.D * (.25 + .5 * Math.random())); ring(p.x, p.z, .5 + .5 * Math.random(), t); } naechster = t + 5000 + Math.random() * 9000; }
  if (dt < 400) { last.push(dt); if (last.length > 60) { last.sort((a, b) => a - b); if (takt < 20 && last[30] > 21) takt = 26; else if (last[30] > 39 && (fein > .5 || last[30] > 90)) { if (fein > .5) { fein *= .78; groesse(); } else { ruhig = true; for (const g in gruppen) delete gruppen[g]; lasten.clear(); dran = true; } } last = []; } }   // steht das Schilf still, zeichnet szene-voegel.js die Vögel selbst darüber
}
/* Nach den Tieren: jetzt erst zeichnen, dann stimmen Vogel und Halm im selben Bild überein */
function zeichne() { if (!dran) return; dran = false; if (st0 && gl && werte && !ruhig) window.SzSchilfKlein?.bild(st0, uhr, Szene.bewegt()); tiereLaden(); male(uhr); }
function weg() { el?.remove(); tiere = []; for (const g in gruppen) delete gruppen[g]; platzliste = null; if (gl) for (const f of felle.values()) gl.deleteTexture(f.t); felle.clear(); werte = null; st0 = null; uhr = null; letzt = 0; ringe = []; lasten.clear(); }
return { zelle, tierblatt, kleinplaetze, stand: () => bauKey, bilder, ebenen, fertig, bild, zeichne, weg, plaetze, treffer, setzeTiere, tiefeAn, jetzt: () => uhr ?? 0, raum: () => gl && werte && !ruhig && el?.isConnected ? { oben: werte.oben, f: P.f } : null, jahrlauf, punkt, belaste, ring, male, halme: () => halme, zahlen: () => Object.fromEntries(Object.entries(netz).map(([k, n]) => [k, [n.n, n.n * n.f.n]])), wind: v => v === undefined ? wind : (wind = werte.W = v) };
})();

/* Läuft im Browser von backen.js: ein Tier aus seinem 3D-Modell, freigestellt, mit Ast, Stamm oder Spiegelung im Wasser. mal(name, gruppe, wahl) → [groß, klein] als WebP */
"use strict";
const PX = 1200, KLEIN = 560, FEIN = 2, G = Math.PI / 180, klemm = (x, a, b) => Math.max(a, Math.min(b, x));
const hol = async u => { const r = await fetch(u); if (!r.ok) throw Error(u + " " + r.status); return r; };
const daten = async u => new Response((await hol(u)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
let cv, gl, federn, holz, progV, progS;
async function bereit() {
  cv = document.createElement("canvas"); gl = cv.getContext("webgl2", { antialias: true, alpha: true, preserveDrawingBuffer: true }); progV = Vogel3D.vorab(gl); progS = Saeuger3D.vorab(gl);
  federn = await createImageBitmap(await (await hol("/bilder/voegel/3d/federn.webp")).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
}
/* ---------- Ast und Stamm: ein Rundholz entlang der x-Achse des Holzes ---------- */
const RAU = `float hs(vec2 p){uvec2 u=uvec2(ivec2(p)+ivec2(32768));u=u*uvec2(1597334673u,3812015801u);uint n=(u.x^u.y)*1597334673u;return float(n>>8)/16777216.;}float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return .5*n2(p)+.26*n2(p*2.1+7.3)+.15*n2(p*4.3+3.1)+.09*n2(p*8.7+1.7);}
vec3 ton(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.86);float m=max(c.r,max(c.g,c.b));c*=(1.-exp(-m*1.15))/max(m,1e-4);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.5);}`;
const VS = `in vec2 a;uniform mat4 V;uniform vec3 O,X,Q;uniform vec2 R;out vec3 p,n;out vec2 u;void main(){vec3 Y=vec3(0,1,0);float w=a.y*6.2831853,r=R.x*(1.+.05*sin(a.x*R.y/R.x*.9+1.)*sin(w+a.x*3.)+.025*sin(w*3.+a.x*R.y/R.x*2.3));n=Y*cos(w)+Q*sin(w);p=O+X*a.x*R.y+n*r-Y*R.x;u=vec2(a.x*R.y/R.x,w);gl_Position=V*vec4(p,1.);}`;
const FS = `uniform highp sampler2DShadow uS;uniform mat4 uL;uniform vec3 uSonne,A;uniform vec2 E;uniform vec4 F[2];in vec3 p,n;in vec2 u;out vec4 o;${RAU}
float sch(vec3 p,vec3 n){vec3 s=(uL*vec4(p+n*.05,1.)).xyz*.5+.5;s.z-=.0012;if(s.z>=1.||any(lessThan(s.xy,vec2(.01)))||any(greaterThan(s.xy,vec2(.99))))return 1.;float r=0.;for(int i=0;i<8;i++){float f=float(i),k=sqrt((f+.5)/8.)*.0075;r+=texture(uS,vec3(s.xy+vec2(cos(f*2.4),sin(f*2.4))*k,s.z));}return r/8.;}
float hoehe(vec2 q){return fb(vec2(q.x*.8,q.y*5.)+3.)*.65+fb(vec2(q.x*2.6,q.y*13.))*.35;}
void main(){vec3 N=normalize(n),X=normalize(cross(N,vec3(0,0,1)+N.yzx*.01));/* Naht bei PI liegt unten */vec2 q=vec2(u.x,abs(mod(u.y+3.1416,6.2832)-3.1416)*(u.y>3.1416?1.03:1.)+(u.y>3.1416?20.:0.));float h=hoehe(q),e=.02,hx=hoehe(q+vec2(e,0.))-h,hy=hoehe(q+vec2(0.,e))-h;
vec3 c=mix(vec3(.034,.024,.017),vec3(.185,.140,.100),smoothstep(.30,.66,h));float fl=smoothstep(.55,.68,fb(q*1.6+11.))*smoothstep(.35,.75,fb(q*7.));c=mix(c,vec3(.27,.28,.21)*(.65+.6*n2(q*24.)),fl*.38);
N=normalize(N+vec3(-hx,0.,0.)*6.*(1.-abs(N.x))+cross(N,vec3(1,0,0))*hy*5.);float s=sch(p,normalize(n)),di=clamp((dot(N,uSonne)+.1)/1.1,0.,1.),k=1.;for(int i=0;i<2;i++){vec3 d=(p-F[i].xyz)/F[i].w;k*=1.-.40*exp(-dot(d,d)*2.6);}
vec3 l=vec3(1.75,1.66,1.52)*di*s+mix(vec3(.20,.19,.16),vec3(.60,.65,.66),N.y*.5+.5)*k;float a=1.-smoothstep(E.x,E.y,abs(u.x+.6*(n2(vec2(u.y*2.,3.))-.5)));o=vec4(ton(c*l)*a,a);}`;
function rundholz() {
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, "#version 300 es\nprecision highp float;precision highp int;\n" + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const P = [], D = [], nx = 160, nw = 64; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nw; j++) P.push(2 * i / nx - 1, j / nw); for (let i = 0; i < nx; i++) for (let j = 0; j < nw; j++) { const a = i * (nw + 1) + j; D.push(a, a + 1, a + nw + 1, a + 1, a + nw + 2, a + nw + 1); }
  const o = gl.createVertexArray(); gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW); const i = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(D), gl.STATIC_DRAW); gl.bindVertexArray(null);
  return { p, o, n: D.length, u: n => gl.getUniformLocation(p, n) };
}
/* H: { r Radius, l halbe Länge, o Ort der Oberkante, x Richtung, q quer dazu, ende [ab, bis] in Radien } */
function maleHolz(H, V, auge, sonne, uL, fuss) {
  holz ||= rundholz(); const h = holz; gl.useProgram(h.p); gl.uniformMatrix4fv(h.u("V"), false, V); gl.uniformMatrix4fv(h.u("uL"), false, uL); gl.uniform1i(h.u("uS"), 1); gl.uniform3fv(h.u("uSonne"), sonne); gl.uniform3fv(h.u("A"), auge); gl.uniform3fv(h.u("O"), H.o); gl.uniform3fv(h.u("X"), H.x); gl.uniform3fv(h.u("Q"), H.q); gl.uniform2f(h.u("R"), H.r, H.l); gl.uniform2fv(h.u("E"), H.ende); gl.uniform4fv(h.u("F[0]"), fuss);
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.bindVertexArray(h.o); gl.drawElements(gl.TRIANGLES, h.n, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(null);
}
/* ---------- Aufnahme: erst klein, um den Umriss zu finden, dann groß und genau zugeschnitten ---------- */
const lw = (b, h) => { const c = document.createElement("canvas"); c.width = b; c.height = h; return c; };
function umriss(c) { const w = c.width, h = c.height, k = lw(w, h).getContext("2d", { willReadFrequently: true }); k.drawImage(c, 0, 0); const D = k.getImageData(0, 0, w, h).data; let a = [w, h, -1, -1]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (D[(y * w + x) * 4 + 3] > 12) { if (x < a[0]) a[0] = x; if (x > a[2]) a[2] = x; if (y < a[1]) a[1] = y; if (y > a[3]) a[3] = y; } if (a[2] < 0) throw Error("leeres Bild"); return a; }
/* zeig(V, w, h, holz?) zeichnet. Der Ausschnitt richtet sich nach dem Tier allein. rand: Zugabe links, oben, rechts, unten als Anteil der längeren Seite */
function aufnahme(M, V, zeig, rand = [0, 0, 0, 0]) {
  cv.width = cv.height = 600; zeig(V, 600, 600, false); let [x0, y0, x1, y1] = umriss(cv); if (x0 < 1 || y0 < 1 || x1 > 598 || y1 > 598) throw Error("Tier ragt aus dem Bild"); const L = Math.max(x1 - x0, y1 - y0); x0 -= 2 + rand[0] * L; y0 -= 2 + rand[1] * L; x1 += 3 + rand[2] * L; y1 += 3 + rand[3] * L;
  const b = x1 - x0, h = y1 - y0, k = PX / Math.max(b, h), B = Math.round(b * k), H = Math.round(h * k), sx = 600 / b, sy = 600 / h, mx = (x0 + x1) / 600 - 1, my = 1 - (y0 + y1) / 600, Z = [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, 1, 0, -mx * sx, -my * sy, 0, 1], N = M.mal(Z, V);
  cv.width = B * FEIN; cv.height = H * FEIN; zeig(N, cv.width, cv.height, true); const f = gl.getError(); if (f) throw Error("WebGL " + f); const c = lw(B, H), x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(cv, 0, 0, B, H);
  return { c, x, B, H, ort: P => { const w = N[3] * P[0] + N[7] * P[1] + N[11] * P[2] + N[15]; return [(1 + (N[0] * P[0] + N[4] * P[1] + N[8] * P[2] + N[12]) / w) / 2 * B, (1 - (N[1] * P[0] + N[5] * P[1] + N[9] * P[2] + N[13]) / w) / 2 * H]; } };
}
const leer = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); };
function kamera(M, v, m, radius, gier, neig, oben) { const g = gier * G, n = neig * G, r = radius / Math.tan(.13), auge = v.p(m, oben ? [Math.sin(n), -Math.sin(g) * Math.cos(n) * oben, Math.cos(g) * Math.cos(n)] : [Math.sin(g) * Math.cos(n), Math.sin(n), Math.cos(g) * Math.cos(n)], r); return { auge, V: M.mal(M.linse(.26, 1, r * .3, r * 3), M.blick(auge, m, oben ? [oben, 0, 0] : [0, 1, 0])) }; }
/* Spiegelung unter der Wasserlinie y */
function spiegeln(a, y) {
  const h = Math.round(y), sp = Math.round(Math.min(h * .45, a.B * .2)), c = lw(a.B, h + sp), x = c.getContext("2d"), k = lw(a.B, sp), z = k.getContext("2d"); x.drawImage(a.c, 0, 0, a.B, h, 0, 0, a.B, h); z.translate(0, h * .8); z.scale(1, -.8); z.drawImage(a.c, 0, 0, a.B, h, 0, 0, a.B, h); z.setTransform(1, 0, 0, 1, 0, 0);
  const v = z.createLinearGradient(0, 0, 0, sp); v.addColorStop(0, "rgba(0,0,0,.42)"); v.addColorStop(1, "rgba(0,0,0,0)"); z.globalCompositeOperation = "destination-in"; z.fillStyle = v; z.fillRect(0, 0, a.B, sp); const s = a.B / 1000; for (let i = 0; i < sp; i++) x.drawImage(k, 0, i, a.B, 1, Math.sin(i * .3 / s) * (1 + i * .05 / s) * s * 1.6, h + i, a.B, 1); return c;
}
/* weicher Schatten am Boden, liegt hinter dem Tier */
function schatten(a, x0, x1, y) { const b = Math.max(20, (x1 - x0) / 2), h = b * .13, u = Math.ceil(Math.max(0, y + h - a.H)), c = lw(a.B, a.H + u), x = c.getContext("2d"); x.save(); x.translate((x0 + x1) / 2, y); x.scale(1, .13); const v = x.createRadialGradient(0, 0, 0, 0, 0, b); v.addColorStop(0, "rgba(20,26,34,.34)"); v.addColorStop(.55, "rgba(20,26,34,.17)"); v.addColorStop(1, "rgba(20,26,34,0)"); x.fillStyle = v; x.fillRect(-b, -b, 2 * b, 2 * b); x.restore(); x.drawImage(a.c, 0, 0); return c; }
const alsDatei = async (c, seite, g) => { const k = Math.min(1, seite / Math.max(c.width, c.height)); if (k < 1) { const d = lw(Math.round(c.width * k), Math.round(c.height * k)), x = d.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, d.width, d.height); c = d; } const b = await new Promise(r => c.toBlob(r, "image/webp", g)); return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(",")[1]); f.readAsDataURL(b); }); };
/* Alles, was für ein Tier entsteht, danach wieder freigeben */
function mitAufraeumen(tu) { const weg = [], S = ["Buffer", "VertexArray", "Texture", "Framebuffer"]; for (const s of S) gl["create" + s] = function () { const x = WebGL2RenderingContext.prototype["create" + s].call(gl); weg.push([s, x]); return x; }; const alt = holz; holz = null; try { return tu(); } finally { holz = alt; for (const s of S) delete gl["create" + s]; for (const [s, x] of weg) gl["delete" + s](x); } }

function vogel(bin, W) {
  const { M, v } = Vogel3D, art = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true)))), gross = !!art.gross, wo = W.wo, eigen = wo === "ast" && !!art.greif3d, gier = eigen && !W.fest ? 42 : W.gier, neig = eigen && !W.fest ? 8 : W.neig ?? 5, kl = wo === "stamm" ? W.kopf || 1 : 0;
  /* Arten mit eigenem Modell (tools/greif3d) haben lange Schwänze: Ast, dessen Schwanzende nach hinten wegläuft, sonst verdeckt er den Schwanz. Je Art: vh.ast = { dick (Faktor), winkel (Grad zur Bildebene) } */
  const astw = eigen ? { dick: 1.05, winkel: -9, ...art.vh?.ast } : null;
  const breit = gross ? art.box[0][1] - art.box[0][0] : 7, fz = gross ? Math.abs(art.stand?.[2] ?? .5) : .58, r = wo === "stamm" ? (gross ? breit * .17 : 1.5) : (W.dick || (gross ? Math.max(fz * 1.1, breit * .06) : .78)) * (astw ? astw.dick : 1), w = astw ? astw.winkel * G : gier * G;
  /* Ast quer zum Blick, der Vogel sitzt schräg darauf. Stamm: liegt für das Modell waagerecht, Kamera und Sonne kippen */
  const X = wo === "ast" ? [Math.cos(w), 0, -Math.sin(w)] : [1, 0, 0], Q = [-X[2], 0, X[0]], fx = gross ? art.stand?.[0] ?? 0 : .30, O = [fx, 0, 0], ab = (x, z) => (x - O[0]) * Q[0] + z * Q[2], H = wo === "ast" || kl ? { r, x: X, q: Q, o: O } : null;
  const boden = H ? (x, z) => { const d = klemm(ab(x, z), -r * .97, r * .97); return Math.sqrt(r * r - d * d) - r; } : undefined, B = Vogel3D.bild(gl, bin, federn, { boden, progs: progV, schatten: 2048 }), h = Vogel3D.haltung(), a = B.art, posen = a.posen || {};
  if (kl) B.sonne = v.e([.55 * kl, .75, .5]); /* eigene Modelle legen sich am Stamm flach an, die Haltung kommt aus ihrem Verhalten */ if (kl && a.vh?.satz === "singvogel") { const L = Vogel3D.leben(5, { art: a, ast: true, klettern: kl, still: true, boden }); let n; for (let i = 0; i < 40; i++) n = L.weiter(.05); Object.assign(h, n, { x: 0, z: 0, dreh: 0, kd: kl * -.25, kr: 0, lid: 0, schnabel: 0, fuss: null }); } if (wo === "wasser") h.wasser = 1; const pose = [wo === "ast" && "sitz", wo !== "wasser" && wo !== "flug" && "land"].find(n => n && posen[n]); if (gross && pose) h.posen = { [pose]: 1 };
  if (gross && a.bau === "schwimmer" && wo === "boden") h.y = -a.stand[1]; if (W.kd) h.kd = W.kd; if (wo === "flug" && a.greif3d) { /* eigenes Modell: gleitend, wie es auch in der Landschaft fliegt */ const F = Greif3dLeben.werte(a), H = Greif3dLeben.stelle(F, Greif3d.haltung(), Greif3dLeben.flugform(F, { T: 0 }), { g: 0, bank: 0 }); H.x = H.y = H.z = 0; Object.assign(h, Vogel3D.mass(H, a.mcm * (a.g || 1)), { greif3d: 1, bodenlos: true }); } else if (wo === "flug") { Object.assign(h, { fl: 1, fr: 1, flug: 1, faecher: .5, schwanz: 0, sl: .25, sr: .25 }); const f = Vogel3D.flugfuss(a); h.fuss = [1, -1].map(s => [f.x, f.y, s * f.z, 0, f.ein, f.hebt]); } Object.assign(h, W.haltung);
  const [[x0, x1], [y0, y1]] = gross ? a.box : [[-5, 5], [-3, 7]], sp = wo === "flug" ? a.fluegel?.spann || a.spannweite_cm / 2 * a.mcm : 0, m = sp ? [...a.mitte.slice(0, 2), 0] : [(x0 + x1) / 2, (y0 + y1) / 2 + (h.y || 0), 0], radius = Math.max(Math.hypot(x1 - x0, y1 - y0) / 2, sp) * 1.35 + 1, K = kamera(M, v, m, radius, gier, neig, kl);
  /* schräg nach hinten laufender Ast erscheint verkürzt: entsprechend länger */
  const lang = eigen ? 1 / Math.max(.55, Math.cos(gier * G - w)) : 1; if (H) { H.l = radius * 1.6 * lang; H.ende = [0, 1]; }
  /* Füße entlang des Astes, sonst hängt der vordere herunter */
  /* eigene Modelle: Beine fast wie in der Ruhehaltung, die Füße nur leicht zusammen und versetzt. Weiter verschoben verzerren die Schenkel und die Läufe kreuzen sich */
  if (wo === "ast") h.fuss = [1, -1].map(s => { let z = s * fz, x = O[0] - z * klemm(.8 / Math.tan(w), 0, .7); if (eigen) { x = O[0] - s * fz * .3; z = s * fz * .75; } return [x, boden(x, z), z, 0, 0]; });
  const fuss = [1, -1].flatMap(s => { const z = s * fz; const f = h.fuss?.[s > 0 ? 0 : 1]; return [f ? f[0] : O[0], f ? f[1] : boden ? boden(O[0], z) : 0, eigen && f ? f[2] : z, fz * 1.2]; });
  let grenze = null; const zeig = (V, b, t, mitHolz) => B.zeichne(h, { V, auge: K.auge }, { fb: null, x: 0, y: 0, w: b, h: t, klar: true, vorher(uL) { leer(); if (H && mitHolz) { if (!grenze) grenze = 1; maleHolz(H, V, K.auge, B.sonne, uL, fuss); } } });
  /* Holz reicht etwas über den Vogel hinaus und läuft weich aus */
  const rand = wo === "ast" ? [.10, 0, .10, 0] : kl ? [0, .06, .0, .06] : [0, 0, 0, 0]; if (H) { cv.width = cv.height = 600; zeig(K.V, 600, 600, false); const u = umriss(cv), px = 2 * radius / 600, mitte = P => { const N = K.V, q = N[3] * P[0] + N[7] * P[1] + N[11] * P[2] + N[15]; return [(1 + (N[0] * P[0] + N[4] * P[1] + N[8] * P[2] + N[12]) / q) * 300, (1 - (N[1] * P[0] + N[5] * P[1] + N[9] * P[2] + N[13]) / q) * 300]; }, o = mitte(O), L = Math.max(u[2] - u[0], u[3] - u[1]);
    if (kl) { const e = Math.min(o[1] - u[1], u[3] - o[1]) + L * .05, f = Math.max(o[1] - u[1], u[3] - o[1]) + L * .05; H.o = v.p(O, [kl * ((o[1] - (u[1] + u[3]) / 2) * px), 0, 0]); const g = ((u[3] - u[1]) / 2 + L * .06) * px / r; H.ende = [g * .62, g]; const s = kl > 0 ? 2 : 0, kante = o[0] + kl * r * 2.12 / px; rand[s] = Math.max(0, kl > 0 ? kante - u[2] : u[0] - kante) / L; }
    else { const g = Math.min(Math.max(o[0] - u[0], u[2] - o[0]) + L * .10, L * .62) * px / r; H.ende = [g * .60 * lang, g * lang]; rand[0] = Math.max(0, (g * r / px - (o[0] - u[0])) / L); rand[2] = Math.max(0, (g * r / px - (u[2] - o[0])) / L); rand[3] = Math.max(0, (o[1] + 2 * r / px - u[3]) / L); } }
  const A = aufnahme(M, K.V, zeig, rand); if (wo === "wasser") return spiegeln(A, A.ort([m[0], 0, 0])[1]); if (wo === "boden") { const y = A.ort([fx, 0, 0])[1], q = A.ort([m[0], 0, 0])[0], b = A.B * (gross && (y1 - y0) > (x1 - x0) * 1.2 ? .30 : .27), xf = A.ort([fx, 0, 0])[0]; return schatten(A, (xf + q) / 2 - b, (xf + q) / 2 + b, y); } return A.c;
}

function saeuger(bin, W) {
  const { M, v } = Saeuger3D, B = Saeuger3D.bild(gl, bin, { progs: progS, schatten: 2048, ohnestamm: true }), a = B.art, wal = a.bauart === "wal", gewichte = {}; for (const [n] of Saeuger3D.leben(1, { art: a, geruest: B.geruest }).taten) gewichte[n] = 0; for (const n of Object.keys(a.wesen?.gewichte || {})) gewichte[n] = 0; gewichte.schauen = 1; for (const n of [W.tat || []].flat()) gewichte[n] = 1;
  const L = Saeuger3D.leben(W.saat || 7, { art: { ...a, wesen: { ...a.wesen, gewichte } }, geruest: B.geruest, raum: { x: [-1, 1], z: [-1, 1] } }), kann = L.taten.map(x => x[0]), tat = [W.tat].flat().find(n => kann.includes(n)); if (tat) L.tu(tat); let h = L.weiter(.02); for (let t = 0; t < (W.dauer ?? (tat ? 2 : .3)); t += .05) h = L.weiter(.05); Object.assign(h, W.haltung);
  const l = a.mass * 1.05, dreh = h.dreh || 0, m = [h.x || 0, l * .4, h.z || 0], K = kamera(M, v, m, l * 1.35, W.gier + dreh / G, W.neig ?? 6, 0);
  const A = aufnahme(M, K.V, (V, b, t) => B.zeichne(h, { V, auge: K.auge }, { fb: null, x: 0, y: 0, w: b, h: t, klar: true, vorher: leer })); if (wal) return A.c;
  const g = a.gelenke, xs = [g.vorn[0][0], g.hinten[0][0]].map(x => A.ort([x + m[0], 0, m[2]])), xm = (xs[0][0] + xs[1][0]) / 2, b = Math.max(Math.abs(xs[0][0] - xs[1][0]) * .85, A.B * .26); return schatten(A, xm - b, xm + b, (xs[0][1] + xs[1][1]) / 2);
}
async function mal(gruppe, datei, W) {
  const bin = await daten(`/bilder/${gruppe}/3d/${datei}`), c = mitAufraeumen(() => (gruppe === "voegel" ? vogel : saeuger)(bin, W)); return [await alsDatei(c, PX, .90), await alsDatei(c, KLEIN, .86), c.width, c.height];
}

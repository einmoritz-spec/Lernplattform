/* Baumwerkstatt: baut Bäume, Sträucher, Totholz und Steine für die Landschaft Wald als räumliche Modelle und zeichnet sie mit Sonne, Schatten und Eigenschatten.
   Maße in Metern, Boden y = 0, Sonne von links oben vorn. Beschreibung: LIES_MICH.md */
"use strict";
const wuerfel = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misch = (a, b, t) => a + (b - a) * t;
const TAB = (() => { const w = wuerfel(77), t = new Float32Array(65536); for (let i = 0; i < 65536; i++) t[i] = w(); return t; })();
const rausch = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), h = (i, j) => TAB[((i & 255) * 73 + (j & 255) * 287 + 911) & 65535], p = h(X, Y), q = h(X + 1, Y), r = h(X, Y + 1), s = h(X + 1, Y + 1); return p + (q - p) * u + (r - p) * v + (p - q - r + s) * u * v; };
const F = h => Array.isArray(h) ? h : [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2), M = (a, b, t) => { a = F(a); b = F(b); t = klemm(t); return a.map((v, i) => v + (b[i] - v) * t); };
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], mal = (a, k) => a.map(v => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

class Baum {
  constructor(saat) { this.w = wuerfel(saat); this.D = []; this.I = []; this.n = 0; this.blatt = []; }
  punkt(p, n, c, typ, ao = 1) { this.D.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], typ, ao); return this.n++; }
  /* Ast als Rohr entlang P [[x,y,z,r], …]. farbe(u, v, n, p) */
  rohr(P, farbe, nv = 7, deckel) {
    let alt = null, q = null; P.forEach((p, i) => { const t = norm(add(P[Math.min(P.length - 1, i + 1)], P[Math.max(0, i - 1)], -1)); q = q ? norm(add(q, t, -dot(q, t))) : norm(kreuz(t, Math.abs(t[1]) > .8 ? [1, 0, .1] : [0, 1, 0])); const s = kreuz(t, q), ring = []; for (let k = 0; k <= nv; k++) { const w = k / nv * 2 * Math.PI, n = add(mal(q, Math.cos(w)), s, Math.sin(w)), r = typeof p[3] === "function" ? p[3](w) : p[3], o = add(p, n, r); ring.push(this.punkt(o, n, farbe(i / (P.length - 1), k / nv, n, o), 0, 1)); } if (alt) for (let k = 0; k < nv; k++) this.I.push(alt[k], ring[k], alt[k + 1], alt[k + 1], ring[k], ring[k + 1]); alt = ring; });
    if (deckel) { const e = P.at(-1), t = norm(add(e, P.at(-2), -1)), m = this.punkt(add(e, t, .01), t, deckel(0, 0), 0), R = alt.map((i, k) => { const p = this.D.slice(i * 11, i * 11 + 3); return p; }), ringe = 6; let vor = null; for (let j = 1; j <= ringe; j++) { const f = j / ringe, r = R.map((p, k) => this.punkt([e[0] + (p[0] - e[0]) * f, e[1] + (p[1] - e[1]) * f, e[2] + (p[2] - e[2]) * f], t, deckel(f, k / nv), 0)); for (let k = 0; k < nv; k++) vor ? this.I.push(vor[k], r[k], vor[k + 1], vor[k + 1], r[k], r[k + 1]) : this.I.push(m, r[k], r[k + 1]); vor = r; } }
  }
  /* Blatt oder Blattbüschel: Raute, in der Mitte geknickt. typ 1 lässt Licht durch, 2 nicht (Schnee, Nadeln: 1.5) */
  laub(p, d, n, l, b, c, typ = 1) { this.blatt.push([p, norm(d), norm(n), l, b, c, typ]); }
  fertig() {
    /* Dichte des Laubs in einem Gitter: innen und unten ist es dunkler */
    const B = this.blatt; if (B.length) { const a = [1e9, 1e9, 1e9], e = [-1e9, -1e9, -1e9]; for (const [p] of B) for (let i = 0; i < 3; i++) { a[i] = Math.min(a[i], p[i]); e[i] = Math.max(e[i], p[i]); } const g = Math.max(e[0] - a[0], e[1] - a[1], e[2] - a[2]) / 40, N = [0, 1, 2].map(i => Math.ceil((e[i] - a[i]) / g) + 2), G = new Float32Array(N[0] * N[1] * N[2]), ix = p => { const i = p.map((v, k) => Math.floor((v - a[k]) / g)); return i.some((v, k) => v < 0 || v >= N[k]) ? -1 : (i[2] * N[1] + i[1]) * N[0] + i[0]; };
      for (const [p, , , l, b] of B) { const i = ix(p); if (i >= 0) G[i] += l * b / (g * g); } const RI = [[0, 1, 0], [-.55, .75, .35], [.6, .7, .3], [0, .45, .9], [-.8, .35, .4], [.8, .3, .4]].map(norm), schatten = p => { let s = 0; for (const r of RI) { let t = 0; for (let k = 1; k < 9; k++) { const i = ix(add(p, r, k * g)); if (i >= 0) t += G[i]; } s += Math.exp(-t * .42); } return s / RI.length; };
      this.schatten = schatten; for (const [p, d, n, l, b, c, typ] of B) { const s = norm(kreuz(d, n)), ao = schatten(p), hoch = add(n, [0, 1, 0], .25), i = this.n; this.punkt(p, norm(add(hoch, d, -.25)), mal(c, .86), typ, ao); this.punkt(add(add(p, d, l * .45), s, b / 2), norm(add(hoch, s, .3)), c, typ, ao); this.punkt(add(add(p, d, l * .45), s, -b / 2), norm(add(hoch, s, -.3)), c, typ, ao); this.punkt(add(add(p, d, l), [0, -1, 0], l * .12), norm(add(hoch, d, .35)), mal(c, 1.08), typ, ao); this.I.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
      for (let i = 0; i < this.n; i++) if (this.D[i * 11 + 9] === 0) this.D[i * 11 + 10] = schatten(this.D.slice(i * 11, i * 11 + 3)); }
    const D = new Float32Array(this.D), a = [1e9, 1e9, 1e9], e = [-1e9, -1e9, -1e9]; for (let i = 0; i < D.length; i += 11) for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], D[i + k]); e[k] = Math.max(e[k], D[i + k]); } return { D, I: new Uint32Array(this.I), a, e };
  }
}
const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec3 c; layout(location=3) in vec2 k; uniform mat4 S, LS; out vec3 N, C, P; out vec2 K; out vec4 Q; void main(){ N=n; C=c; K=k; P=p; Q=LS*vec4(p,1.); gl_Position=S*vec4(p,1.); }`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow; in vec3 N, C, P; in vec2 K; in vec4 Q; uniform vec3 L; uniform float schnee; uniform sampler2DShadow karte; out vec4 o;
float schatten(){ vec3 q=Q.xyz/Q.w*.5+.5; float s=0.; for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) s+=texture(karte, vec3(q.xy+vec2(i,j)*.0009, q.z-.0022)); return s/9.; }
void main(){ vec3 n=normalize(N); if(!gl_FrontFacing && K.x>.5) n=mix(-n,n,.55); float d=dot(n,L), s=schatten(), blatt=step(.5,K.x)*step(K.x,1.2), ao=K.y;
  float sonne=K.x>.5? .55*max(d,0.)+.24 + .20*max(-d,0.) : max(d,0.)*.95; vec3 himmel=mix(vec3(.30,.33,.30), vec3(.70,.74,.76), n.y*.5+.5);
  vec3 f=C*(himmel*(.22+.78*ao)*.86 + vec3(1.18,1.08,.90)*sonne*s*(.35+.65*ao)*1.18); f+=C*vec3(.55,.62,.10)*blatt*max(-d,0.)*s*.35; f=f/(1.+f*.22); o=vec4(pow(f,vec3(1./2.2)),1.); }`;
const VT = `#version 300 es
layout(location=0) in vec3 p; uniform mat4 LS; void main(){ gl_Position=LS*vec4(p,1.); }`, FT = `#version 300 es
precision highp float; void main(){}`;
class Buehne {
  constructor() { const c = this.c = document.createElement("canvas"), g = this.g = c.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true }), prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); } g.linkProgram(p); return p; }; this.p = prog(VS, FS); this.t = prog(VT, FT);
    this.va = g.createVertexArray(); g.bindVertexArray(this.va); g.bindBuffer(g.ARRAY_BUFFER, this.vb = g.createBuffer()); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, this.ib = g.createBuffer()); let o = 0; [3, 3, 3, 2].forEach((n, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 44, o); o += n * 4; });
    const K = this.K = 4096, tx = this.tx = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tx); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT32F, K, K); for (const [a, b] of [[g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, a, b); this.fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, tx, 0); g.bindFramebuffer(g.FRAMEBUFFER, null); }
  /* px Bildpunkte je Meter. aus: nur dieser Ausschnitt [links, unten, rechts, oben] in Metern. Ergebnis: Leinwand, Anker (Fußpunkt x = 0, y = 0) */
  male(N, px, aus) {
    const g = this.g, { a, e } = N, B = 8 / 100, ra = 6 / px, [x0, y0, x1, y1] = aus || [a[0] - ra, a[1] - ra - Math.max(0, e[2]) * B, e[0] + ra, e[1] + ra + Math.max(0, -a[2]) * B], w = Math.ceil((x1 - x0) * px), h = Math.ceil((y1 - y0) * px), q = Math.min(2, 8000 / w); this.c.width = w * q; this.c.height = h * q; const zt = Math.max(e[2] - a[2], 1) * 2;
    const S = new Float32Array([2 / (x1 - x0), 0, 0, 0, 0, 2 / (y1 - y0), 0, 0, 0, -B * 2 / (y1 - y0), -1 / zt, 0, -(x1 + x0) / (x1 - x0), -(y1 + y0) / (y1 - y0), 0, 1]);
    const L = norm([-.52, .74, .46]), lx = norm(kreuz([0, 1, 0], L)), ly = kreuz(L, lx), m = [0, 1, 2].map(i => (a[i] + e[i]) / 2), R = Math.hypot(e[0] - a[0], e[1] - a[1], e[2] - a[2]) / 2 * 1.02, LS = new Float32Array([lx[0] / R, ly[0] / R, -L[0] / R, 0, lx[1] / R, ly[1] / R, -L[1] / R, 0, lx[2] / R, ly[2] / R, -L[2] / R, 0, -dot(lx, m) / R, -dot(ly, m) / R, dot(L, m) / R, 1]);
    g.bindVertexArray(this.va); g.bindBuffer(g.ARRAY_BUFFER, this.vb); g.bufferData(g.ARRAY_BUFFER, N.D, g.STATIC_DRAW); g.bufferData(g.ELEMENT_ARRAY_BUFFER, N.I, g.STATIC_DRAW); g.enable(g.DEPTH_TEST); g.disable(g.CULL_FACE); g.bindTexture(g.TEXTURE_2D, null);
    g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.viewport(0, 0, this.K, this.K); g.clear(g.DEPTH_BUFFER_BIT); g.useProgram(this.t); g.uniformMatrix4fv(g.getUniformLocation(this.t, "LS"), false, LS); g.drawElements(g.TRIANGLES, N.I.length, g.UNSIGNED_INT, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.bindTexture(g.TEXTURE_2D, this.tx); g.viewport(0, 0, w * q, h * q); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.useProgram(this.p); const u = n => g.getUniformLocation(this.p, n); g.uniformMatrix4fv(u("S"), false, S); g.uniformMatrix4fv(u("LS"), false, LS); g.uniform3fv(u("L"), L); g.uniform1i(u("karte"), 0); g.drawElements(g.TRIANGLES, N.I.length, g.UNSIGNED_INT, 0);
    const k = document.createElement("canvas"); k.width = w; k.height = h; const c = k.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(this.c, 0, 0, w, h); return { c: k, w, h, ax: -x0 * px, ay: h + y0 * px };
  }
}

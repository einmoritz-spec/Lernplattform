// Wellenwanne: zwei Rechenwerke mit gleicher Schnittstelle, WebGL2 und (ohne WebGL) Typed Arrays.
// Zeichnen: 'wasser' (Licht auf der Oberfläche), 'farbe' (Berg und Tal), 'staerke' (gemittelte Amplitude).
import { RAND, RANDMAX, S, DT, TAU, feld, material, schritt, einspeisen, tropfen } from './wellenwanne-physik.js';

const NQ = 10;
const ECKE = `#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

const RECHNE = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D uZ, uM; uniform ivec2 uN, uG; uniform float uK, uDaempf, uS, uAl; uniform int uAnz;
uniform vec4 uQp[${NQ}]; uniform vec2 uQa[${NQ}];
out vec4 o;
vec2 mat(ivec2 p) { return texelFetch(uM, clamp(p - ${RAND}, ivec2(0), uG - 1), 0).rg; }
float c2(vec2 m) { return m.g > 0.5 ? uK : 1.0; }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 z = texelFetch(uZ, p, 0); vec2 m = mat(p);
  if (m.r > 0.5) { o = vec4(0.0); return; }
  float u = z.r, c = c2(m), neu;
  if (p.x == 0 || p.y == 0 || p.x == uN.x - 1 || p.y == uN.y - 1) {
    ivec2 q = p;
    if (p.y == 0) q.y = 1; else if (p.y == uN.y - 1) q.y = uN.y - 2; else if (p.x == 0) q.x = 1; else q.x = uN.x - 2;
    neu = u - uS * sqrt(c) * (u - texelFetch(uZ, q, 0).r);
  } else {
    float lap = 0.0;
    for (int k = 0; k < 4; k++) {
      ivec2 q = p + (k == 0 ? ivec2(-1, 0) : k == 1 ? ivec2(1, 0) : k == 2 ? ivec2(0, -1) : ivec2(0, 1));
      vec2 n = mat(q); if (n.r > 0.5) continue;
      lap += (c + c2(n)) * (texelFetch(uZ, q, 0).r - u);
    }
    int t = max(max(${RAND} - p.x, p.x - (${RAND} + uG.x - 1)), max(${RAND} - p.y, p.y - (${RAND} + uG.y - 1)));
    float s = t <= 0 ? 0.0 : ${RANDMAX} * pow(min(1.0, float(t) / ${RAND}.0), 2.0);
    float g = uDaempf + s;
    neu = (2.0 * u - (1.0 - g) * z.g + 0.5 * uS * uS * lap) / (1.0 + g);
  }
  float e = z.b + uAl * (neu * neu - z.b);
  for (int i = 0; i < uAnz; i++) {
    vec2 a = uQp[i].xy, d = uQp[i].zw - a, x = vec2(p) - a; float l2 = dot(d, d);
    float t = l2 > 0.0 ? clamp(dot(x, d) / l2, 0.0, 1.0) : 0.0, r2 = dot(x - t * d, x - t * d), r = uQa[i].x;
    if (r2 <= 9.0 * r * r) neu += uQa[i].y * exp(-r2 / (r * r));
  }
  o = vec4(neu, u, e, 0.0);
}`;

const TROPF = `#version 300 es
precision highp float;
uniform sampler2D uZ; uniform vec4 uT; out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 z = texelFetch(uZ, p, 0); vec2 d = vec2(p) - uT.xy;
  float h = uT.z * exp(-dot(d, d) / (uT.w * uT.w));
  o = vec4(z.r + h, z.g + h, z.b, 0.0);
}`;

const BILD = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D uZ, uM; uniform ivec2 uG; uniform vec2 uC; uniform float uKw; uniform int uArt, uDunkel;
uniform vec3 uTief, uHell, uGlanz, uSand, uWand, uBerg, uTal, uNull, uS1, uS2;
out vec4 o;
vec2 mat(ivec2 p) { return texelFetch(uM, clamp(p, ivec2(0), uG - 1), 0).rg; }
// bilinear, Wandzellen zählen nicht mit (kein Sprung am Rand der Wand)
vec2 hoehe(vec2 p) {
  vec2 b = floor(p), f = p - b; ivec2 i = ivec2(b);
  float w = 0.0, h = 0.0, e = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 d = ivec2(k & 1, k >> 1);
    float g = (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y);
    if (mat(i + d).r > 0.5) continue;
    vec4 z = texelFetch(uZ, i + d + ${RAND}, 0); w += g; h += g * z.r; e += g * z.b;
  }
  return w > 0.0 ? vec2(h, e) / w : vec2(0.0);
}
// kleine Wellen anheben, große stauchen: so bleibt auch hinter einem Spalt alles sichtbar
float st(float x) { return x * 1.9 / (1.0 + 1.4 * abs(x)); }
vec2 stoff(vec2 p) {
  vec2 b = floor(p), f = p - b; ivec2 i = ivec2(b);
  return mix(mix(mat(i), mat(i + ivec2(1, 0)), f.x), mix(mat(i + ivec2(0, 1)), mat(i + ivec2(1, 1)), f.x), f.y);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uC.y - gl_FragCoord.y) / uC * vec2(uG) - 0.5;
  vec2 m = stoff(p), h = hoehe(p); vec3 f;
  if (uArt == 0) {
    float d = 1.0 / uKw;
    d = clamp(d * 0.45, 0.8, 2.0);
    float l = st(hoehe(p - vec2(d, 0)).x), r = st(hoehe(p + vec2(d, 0)).x), u = st(hoehe(p - vec2(0, d)).x), v = st(hoehe(p + vec2(0, d)).x), mi = st(h.x);
    vec2 gr = vec2(r - l, v - u) / (2.0 * d * uKw);
    float kr = -(l + r + u + v - 4.0 * mi) / (d * d * uKw * uKw);
    vec3 n = normalize(vec3(-gr * 1.1, 1.0)), L = normalize(vec3(-0.45, -0.6, 0.66));
    float licht = dot(n, L) - L.z;
    float t = clamp(0.5 + mi * 0.6, 0.0, 1.0);
    f = mix(uTief, uHell, t);
    // Boden mit 1-cm-Raster, durch die Oberfläche gebrochen
    vec2 q = (p + 0.5 - gr * 5.0) / 10.0, a = abs(fract(q + 0.5) - 0.5) * 10.0;
    float linie = 1.0 - smoothstep(0.25, 0.9, min(a.x, a.y));
    f = mix(f, uDunkel == 1 ? uHell : uTief, linie * 0.16);
    f += licht * (uDunkel == 1 ? 0.28 : 0.34);
    f = mix(f, uGlanz, clamp(kr * 0.55, 0.0, 1.0) * (uDunkel == 1 ? 0.45 : 0.6));
    f = mix(f, uTief * 0.7, clamp(-kr * 0.4, 0.0, 1.0) * 0.45);
    vec3 H = normalize(L + vec3(0, 0, 1));
    f = mix(f, vec3(1.0), pow(max(dot(n, H), 0.0), 60.0) * smoothstep(0.02, 0.25, length(gr)) * 0.75);
  } else if (uArt == 1) {
    float t = clamp(st(h.x) * 1.2, -1.0, 1.0);
    f = mix(uNull, t > 0.0 ? uBerg : uTal, pow(abs(t), 0.85));
  } else {
    float t = clamp(sqrt(2.0 * max(h.y, 0.0)) * 1.6, 0.0, 1.0);
    f = t < 0.5 ? mix(uNull, uS1, t * 2.0) : mix(uS1, uS2, t * 2.0 - 1.0);
  }
  f = mix(f, mix(uSand, uArt == 0 ? uGlanz : uNull, 0.45), smoothstep(0.3, 0.7, m.g) * (uArt == 0 ? 0.3 : 0.25));
  // Schatten und Kante der Wände
  float schatten = stoff(p - vec2(2.5, 3.0)).r * (1.0 - m.r);
  f *= 1.0 - 0.28 * schatten;
  float w = smoothstep(0.35, 0.65, m.r), oben = clamp(m.r - stoff(p - vec2(1.2, 1.5)).r, 0.0, 1.0);
  f = mix(f, uWand + oben * 0.22, w);
  o = vec4(clamp(f, 0.0, 1.0), 1.0);
}`;

/* ---------- WebGL2 ---------- */
function gpu(canvas, nx, ny) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
  const f = feld(nx, ny), { NX, NY } = f;
  const shader = (art, src) => { const s = gl.createShader(art); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = (fs) => {
    const p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, ECKE)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const orte = {}; return { p, u: (n) => (n in orte ? orte[n] : (orte[n] = gl.getUniformLocation(p, n))) };
  };
  const tex = (w, h, innen, form, typ) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, innen, w, h, 0, form, typ, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  };
  let rechne, tropf, bild;
  try { rechne = prog(RECHNE); tropf = prog(TROPF); bild = prog(BILD); } catch (e) { console.warn('Wellenwanne ohne WebGL:', e.message); return null; }
  const zustand = [0, 1].map(() => { const t = tex(NX, NY, gl.RGBA32F, gl.RGBA, gl.FLOAT), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, fb }; });
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return null;
  const mat = tex(nx, ny, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), bytes = new Uint8Array(nx * ny * 4), eins = new Float32Array(4);
  let jetzt = 0;
  const bind = (einheit, t) => { gl.activeTexture(gl.TEXTURE0 + einheit); gl.bindTexture(gl.TEXTURE_2D, t); };
  // ein Durchgang: liest den Zustand, schreibt in den anderen Puffer
  const durch = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, zustand[1 - jetzt].fb); bind(0, zustand[jetzt].t); gl.drawArrays(gl.TRIANGLES, 0, 3); jetzt = 1 - jetzt; };
  const qp = new Float32Array(NQ * 4), qa = new Float32Array(NQ * 2);
  return {
    art: 'gpu', nx, ny, f,
    material() {
      for (let i = 0; i < nx * ny; i++) { bytes[4 * i] = f.wand[i] * 255; bytes[4 * i + 1] = f.flach[i] * 255; }
      bind(1, mat); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, nx, ny, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    },
    rechne(n, { verh, daempf }, quellen) {
      gl.useProgram(rechne.p); gl.viewport(0, 0, NX, NY); bind(1, mat);
      gl.uniform1i(rechne.u('uZ'), 0); gl.uniform1i(rechne.u('uM'), 1); gl.uniform2i(rechne.u('uN'), NX, NY); gl.uniform2i(rechne.u('uG'), nx, ny);
      gl.uniform1f(rechne.u('uK'), verh * verh); gl.uniform1f(rechne.u('uDaempf'), daempf * DT); gl.uniform1f(rechne.u('uS'), S); gl.uniform1f(rechne.u('uAl'), DT / TAU);
      for (let k = 0; k < n; k++) {
        const q = quellen(k).slice(0, NQ);
        q.forEach((s, i) => { qp.set([s.x1, s.y1, s.x2, s.y2], 4 * i); qa.set([s.r, s.a], 2 * i); });
        gl.uniform1i(rechne.u('uAnz'), q.length); gl.uniform4fv(rechne.u('uQp[0]'), qp); gl.uniform2fv(rechne.u('uQa[0]'), qa);
        durch();
      }
    },
    tropfen(x, y, a, r) { gl.useProgram(tropf.p); gl.viewport(0, 0, NX, NY); gl.uniform1i(tropf.u('uZ'), 0); gl.uniform4f(tropf.u('uT'), x, y, a, r); durch(); },
    leeren() { gl.clearColor(0, 0, 0, 0); for (const z of zustand) { gl.bindFramebuffer(gl.FRAMEBUFFER, z.fb); gl.clear(gl.COLOR_BUFFER_BIT); } },
    lese(i, j) { gl.bindFramebuffer(gl.FRAMEBUFFER, zustand[jetzt].fb); gl.readPixels(i + RAND, j + RAND, 1, 1, gl.RGBA, gl.FLOAT, eins); return [eins[0], eins[2]]; },
    male({ art, dunkel, k, farben }) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(bild.p);
      bind(0, zustand[jetzt].t); bind(1, mat);
      gl.uniform1i(bild.u('uZ'), 0); gl.uniform1i(bild.u('uM'), 1); gl.uniform2i(bild.u('uG'), nx, ny); gl.uniform2f(bild.u('uC'), canvas.width, canvas.height);
      gl.uniform1f(bild.u('uKw'), k); gl.uniform1i(bild.u('uArt'), art); gl.uniform1i(bild.u('uDunkel'), dunkel ? 1 : 0);
      for (const [n, w] of Object.entries(farben)) gl.uniform3fv(bild.u(n), w);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    verloren: () => gl.isContextLost(),
    weg() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

/* ---------- ohne WebGL ---------- */
function cpu(canvas, nx, ny) {
  const f = feld(nx, ny), ctx = canvas.getContext('2d'), klein = document.createElement('canvas'), kx = klein.getContext('2d');
  klein.width = nx; klein.height = ny; const bild = kx.createImageData(nx, ny);
  const st = (x) => (x * 1.9) / (1 + 1.4 * Math.abs(x));
  return {
    art: 'cpu', nx, ny, f,
    material() {},
    rechne(n, { verh, daempf }, quellen) { material(f, verh); for (let k = 0; k < n; k++) { schritt(f, daempf); einspeisen(f, quellen(k)); } },
    tropfen(x, y, a, r) { tropfen(f, x, y, a, r); },
    leeren() { f.u.fill(0); f.v.fill(0); f.e.fill(0); },
    lese(i, j) { const p = (j + RAND) * f.NX + i + RAND; return [f.u[p], f.e[p]]; },
    male({ art, dunkel, k, farben: c }) {
      const d = bild.data, { u, e, NX } = f, W = f.wand, F = f.flach;
      const wand = (i, j) => W[Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i))];
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const q = j * nx + i, p = (j + RAND) * NX + i + RAND, h = u[p]; let r, g, b;
        if (art === 0) {
          const mi = st(h), l = wand(i - 1, j) ? mi : st(u[p - 1]), re = wand(i + 1, j) ? mi : st(u[p + 1]), o = wand(i, j - 1) ? mi : st(u[p - NX]), un = wand(i, j + 1) ? mi : st(u[p + NX]);
          const gx = (re - l) / (2 * k), gy = (un - o) / (2 * k), kr = -(l + re + o + un - 4 * mi) / (k * k);
          const nl = 1 / Math.hypot(gx * 1.1, gy * 1.1, 1), licht = (0.45 * gx * 1.1 + 0.6 * gy * 1.1 + 0.66) * nl - 0.66;
          const t = Math.min(1, Math.max(0, 0.5 + mi * 0.6)), hl = Math.min(1, Math.max(0, kr * 0.55)) * (dunkel ? 0.45 : 0.6), du = Math.min(1, Math.max(0, -kr * 0.4)) * 0.45;
          const bx = (i + 0.5 - gx * 5) / 10, by = (j + 0.5 - gy * 5) / 10, linie = Math.min(Math.abs(bx - Math.round(bx)), Math.abs(by - Math.round(by))) < 0.05 ? 0.16 : 0;
          const mix = (n) => { let v = c.uTief[n] + (c.uHell[n] - c.uTief[n]) * t; v += ((dunkel ? c.uHell[n] : c.uTief[n]) - v) * linie; v += licht * (dunkel ? 0.28 : 0.34); v += (c.uGlanz[n] - v) * hl; return v + (c.uTief[n] * 0.7 - v) * du; };
          r = mix(0); g = mix(1); b = mix(2);
        } else {
          let a, z, t;
          if (art === 1) { const v = Math.max(-1, Math.min(1, st(h) * 1.2)); a = c.uNull; z = v > 0 ? c.uBerg : c.uTal; t = Math.abs(v) ** 0.85; } else { const v = Math.min(1, Math.sqrt(2 * e[p]) * 1.6); a = v < 0.5 ? c.uNull : c.uS1; z = v < 0.5 ? c.uS1 : c.uS2; t = v < 0.5 ? v * 2 : v * 2 - 1; }
          r = a[0] + (z[0] - a[0]) * t; g = a[1] + (z[1] - a[1]) * t; b = a[2] + (z[2] - a[2]) * t;
        }
        if (F[q]) { const s = art === 0 ? 0.3 : 0.25, o = art === 0 ? c.uGlanz : c.uNull, ton = (n) => c.uSand[n] * 0.55 + o[n] * 0.45; r += (ton(0) - r) * s; g += (ton(1) - g) * s; b += (ton(2) - b) * s; }
        if (W[q]) { r = c.uWand[0]; g = c.uWand[1]; b = c.uWand[2]; } else if (wand(i - 2, j - 3)) { r *= 0.72; g *= 0.72; b *= 0.72; }
        d[4 * q] = r * 255; d[4 * q + 1] = g * 255; d[4 * q + 2] = b * 255; d[4 * q + 3] = 255;
      }
      kx.putImageData(bild, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(klein, 0, 0, canvas.width, canvas.height);
    },
    verloren: () => false,
    weg() {},
  };
}

// canvas darf noch keinen Kontext haben. nurCpu: zum Prüfen oder nach verlorenem Kontext
export function motor(canvas, nx, ny, nurCpu = false) {
  return (nurCpu ? null : gpu(canvas, nx, ny)) || cpu(canvas, nx, ny);
}

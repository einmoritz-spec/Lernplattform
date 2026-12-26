/* Schattierer-Teile für „Eine Bohne wächst“: Erde (aufgeschnitten, immer zur Kamera hin) und wachsende Wurzeln.
   Rauschen kommt aus einem kleinen Zufallsbild statt aus Formeln, das ist schneller (wie bei ../magnetfeld). */
export const STEINE = 30;
/* Höhe des Bodens, gleich für Oberfläche, Schnittkante und Krümel */
const HOEHE = `
  uniform float huegel; uniform vec2 schnitt;
  float bodenHoehe(vec2 p) { float r = length(p); return .1 * sin(p.x * 1.1 + 1.) * sin(p.y * .9) + .07 * sin(p.x * 2.7 - p.y * 1.9) + .03 * sin(p.x * 6.1 + p.y * 5.3) + huegel * exp(-r * r * .8) * (1. + .3 * sin(p.x * 7. + p.y * 4.)); }`;
const RAUSCHEN = `
  uniform sampler2D rau;
  float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 q = texture2D(rau, (i.xy + vec2(37., 17.) * i.z + f.xy + .5) / 256.).rg; return mix(q.x, q.y, f.z); }`;

/* art: "oben" und "rand" zeigen nur die hintere Hälfte, "schnitt" ist die Schnittfläche */
export function erde(stoff, U, art) {
  stoff.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWelt;" + HOEHE)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n{ vec3 w = (modelMatrix * vec4(position, 1.)).xyz; ${art === "oben" ? "transformed.y += bodenHoehe(w.xz);" : "if (position.y > -.01) transformed.y += bodenHoehe(w.xz) + .06;"} vWelt = (modelMatrix * vec4(transformed, 1.)).xyz; }`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWelt; uniform vec2 schnitt; uniform vec4 steine[" + STEINE + "];" + RAUSCHEN)
      .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>\n${art === "schnitt" ? "" : `if (dot(vWelt.xz, schnitt) > ${art === "oben" ? ".09" : "0."}) discard;`}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
      { vec3 p = vWelt; float px = length(fwidth(p)), t = clamp(-p.y / 24., 0., 1.);
        float grob = n3(p * .32 + 9.), mittel = n3(p * 1.25), klein = n3(p * 4.6) , fein = n3(p * 13.);
        float a4 = 1. - smoothstep(.06, .2, px), a13 = 1. - smoothstep(.02, .075, px);
        float relief = (klein - n3(p * 4.6 + vec3(.3, -.42, .2))) * a4 * .9 + (fein - n3(p * 13. + vec3(.35, -.45, .2))) * a13 * .55;
        vec3 humus = vec3(.075, .044, .026), unten = vec3(.23, .128, .066);
        vec3 f = mix(humus, unten, smoothstep(.12, .85, t + (grob - .5) * .42));
        f *= .72 + .42 * mittel + .3 * (klein - .5) * a4 + .28 * (fein - .5) * a13; f *= 1. + relief;
        f = mix(f, f * .38, smoothstep(.62, .8, n3(p * 1.9 + 40.) * .6 + klein * .3 + grob * .15) * .7);
        for (int i = 0; i < ${STEINE}; i++) { vec3 q = p - steine[i].xyz; q.y *= 1.5; float r = steine[i].w, d = length(q) + (mittel - .5) * r * .5; if (d < r) { float k = d / r; f = mix(vec3(.46, .41, .36) * (.75 + .5 * fract(steine[i].w * 91.7)) * (.8 + .3 * klein) * (1. + .35 * dot(normalize(q), vec3(-.4, .8, .3)) * k), humus * .55, smoothstep(.86, 1., k)); } }
        ${art === "oben" ? "f = f * vec3(1.12, .92, .74) * (.95 + .35 * smoothstep(-.12, .2, p.y));" : "f *= 1. - .35 * exp(p.y * 5.);"}
        diffuseColor.rgb = f * 1.18; }`);
  };
  stoff.customProgramCacheKey = () => "bohne-erde-" + art; return stoff;
}
/* Krümel auf der Erde heben sich mit dem Hügel, wenn die Bohne durchbricht */
export function kruemel(stoff, U) {
  stoff.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 mitte;" + HOEHE).replace("#include <begin_vertex>", "#include <begin_vertex>\nif (dot(mitte.xz, schnitt) > -mitte.y) transformed = vec3(0., -9., 0.) ; else transformed += vec3(mitte.x, bodenHoehe(mitte.xz) + mitte.y * .35, mitte.z);"); };
  return stoff;
}

const WACHSEN = `
  attribute vec4 w; uniform float tag; varying float vArt;
  float dicke() { float a = tag - w.x; if (a <= 0.) return 0.; float g = clamp(a / w.z, 0., 1.); return w.w > .5 ? w.y * smoothstep(0., 1., g) : min(1., a * 2.2) * mix(min(w.y, .055 + .15 * w.y), w.y, g * g * (3. - 2. * g)); }`;
export function wurzel(stoff, U) {
  stoff.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWelt; varying float vJung;" + WACHSEN).replace("#include <begin_vertex>", "vec3 transformed = position + normal * dicke(); vWelt = transformed; vArt = w.w; vJung = 1. - smoothstep(.0, 3., tag - w.x);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWelt; varying float vArt, vJung; uniform vec2 schnitt; uniform float tag;" + RAUSCHEN)
      .replace("#include <color_fragment>", `#include <color_fragment>
      { float n = n3(vWelt * vec3(5., 2.5, 5.)); vec3 f = mix(vec3(.78, .62, .38), vec3(.9, .82, .62), vJung); f *= .86 + .28 * n; if (vArt > .5) f = vec3(.72, .40, .30) * (.85 + .3 * n);
        f = mix(f, f * vec3(.62, .5, .4), smoothstep(74., 98., tag));
        float hinten = max(0., -dot(vWelt.xz, schnitt)); diffuseColor.rgb = mix(f, vec3(.13, .078, .045), smoothstep(.3, 9., hinten) * .8); }`); };
  return stoff;
}
/* Schatten der Wurzeln: nur Tiefe, mit demselben Wachstum */
export const wurzelTiefe = { vertexShader: WACHSEN + "void main() { vArt = 0.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * dicke(), 1.); }", fragmentShader: "varying float vArt; void main() { gl_FragColor = vec4(1.); }" };
export const haare = {
  vertexShader: "attribute vec3 weg; attribute float tg; uniform float tag; uniform vec2 schnitt; varying float vA; void main() { float a = tag - tg, l = smoothstep(0., 1.1, a) * (1. - smoothstep(4., 6.5, a)); vA = l * (length(weg) > 0. ? .1 : .6) * (1. - smoothstep(6., 9.5, tag)) * (1. - .8 * smoothstep(.1, 3., -dot(position.xz, schnitt))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position + weg * l, 1.); }",
  fragmentShader: "varying float vA; void main() { if (vA < .01) discard; gl_FragColor = vec4(vec3(1., .95, .84), vA); }",
};
/* Samenschale: reißt vom Nabel her auf */
export function schale(stoff, U) {
  stoff.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vRiss;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRiss = uv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vRiss; uniform float riss, welk;").replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
      { float u = min(vRiss.x, 1. - vRiss.x), e = length(vec2(u * 1.5 + .012 * sin(vRiss.y * 34.) + .01 * sin(vRiss.y * 71. + 1.), (vRiss.y - .16) * .62)); if (e < riss) discard; }`)
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.42, .34, .28), welk); if (!gl_FrontFacing) diffuseColor.rgb *= vec3(.62, .5, .4);"); };
  return stoff;
}

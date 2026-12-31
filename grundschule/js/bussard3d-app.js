/* Arten mit eigenem 3D-Modell in die App einhängen, bisher der Mäusebussard (js/bussard3d.js, js/bussard3d-leben.js, gebaut in tools/bussard3d).
   Danach baut Vogel3D.bild auch bussard.bin und Vogel3D.leben gibt dessen Verhalten zurück, Heranzoomen, Vogelschau und Sammlungsbilder merken keinen Unterschied.
   Der Bussard rechnet in cm, alle anderen großen Vögel in ihrem Maß (art.mcm je cm). Umgerechnet wird nur hier. Braucht vogel3d.js, dessen Verhalten und beide Bussard-Dateien. */
(() => {
"use strict";
if (Vogel3D.eigen) return; Vogel3D.eigen = true;
const { bild, leben } = Vogel3D, PROGS = new WeakMap(), kopf = bin => JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true))));
/* Haltung zwischen beiden Maßen, k Faktor */
const mass = (h, k) => ({ ...h, x: h.x * k, y: h.y * k, z: h.z * k, fuss: h.fuss && h.fuss.map(f => [f[0] * k, f[1] * k, f[2] * k, ...f.slice(3)]) });
const strecke = (V, k) => { const r = new Float32Array(V); for (let i = 0; i < 12; i++) r[i] *= k; return r; };
Vogel3D.bild = (gl, bin, federn, wahl = {}) => {
  const a = kopf(bin); if (!a.bussard) return bild(gl, bin, federn, wahl);
  if (!PROGS.has(gl)) PROGS.set(gl, Bussard3D.vorab(gl));
  const m = a.mcm, g = wahl.boden, B = Bussard3D.bild(gl, bin, null, { progs: PROGS.get(gl), schatten: wahl.schatten, boden: g && ((x, z) => g(x * m, z * m) / m) }), { zeichne } = B;
  /* einfache Haltung aus Vogel3D.haltung(): nur was der Bussard auch kennt */
  const innen = h => { if (h.bussard) return mass(h, 1 / m); const r = Bussard3D.haltung(); for (const n of ["x", "y", "z", "dreh", "kd", "kn", "kr", "lid", "linie"]) if (typeof h[n] === "number") r[n] = h[n]; r.fuss = h.fuss; return mass(r, 1 / m); };
  B.zeichne = (h, kam, ziel = {}) => { const H = innen(h); if (H.linie !== undefined) H.linie /= m; const r = zeichne(H, { V: strecke(kam.V, m), auge: kam.auge.map(x => x / m) }, { ...ziel, vorher: ziel.vorher && ((uL, t) => ziel.vorher(B.uL = strecke(uL, 1 / m), t)) }); B.uL = strecke(B.uL, ziel.vorher ? 1 : 1 / m); return r; };
  B.flug = T => ({ ...mass(BussardLeben.flug(T), m), bussard: 1, zeit: T }); return B;
};
Vogel3D.leben = (saat, o = {}) => {
  const a = o.art; if (!a?.bussard) return leben(saat, o);
  const m = a.mcm, g = o.boden, L = BussardLeben.leben(a, { saat, ast: o.ast, boden: g && ((x, z) => g(x * m, z * m) / m) }), W = L.weiter; let zeit = 0;
  L.weiter = dt => { zeit += dt; const h = W(dt); return { ...mass(h, m), bussard: 1, zeit }; }; return L;
};
})();

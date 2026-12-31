/* Arten mit eigenem 3D-Modell in die App einhängen (js/greif3d.js, js/greif3d-leben.js, gebaut in tools/greif3d, eine Datei je Art).
   Danach baut Vogel3D.bild auch die .b3d-Dateien und Vogel3D.leben gibt deren Verhalten zurück, Heranzoomen, Vogelschau und Sammlungsbilder merken keinen Unterschied.
   Die Modelle rechnen in Bauplan-cm (art.g je echtem cm), alle anderen großen Vögel in ihrem Maß (art.mcm je cm). Umgerechnet wird nur hier. Braucht vogel3d.js, dessen Verhalten und die beiden greif3d-Dateien. */
(() => {
"use strict";
if (Vogel3D.eigen) return; Vogel3D.eigen = true;
const { bild, leben } = Vogel3D, PROGS = new WeakMap(), kopf = bin => JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, new DataView(bin).getUint32(0, true))));
/* Haltung zwischen beiden Maßen, k Faktor */
const mass = (h, k) => ({ ...h, x: h.x * k, y: h.y * k, z: h.z * k, fuss: h.fuss && h.fuss.map(f => [f[0] * k, f[1] * k, f[2] * k, ...f.slice(3)]) });
const strecke = (V, k) => { const r = new Float32Array(V); for (let i = 0; i < 12; i++) r[i] *= k; return r; };
Vogel3D.bild = (gl, bin, federn, wahl = {}) => {
  const a = kopf(bin); if (!a.greif3d) return bild(gl, bin, federn, wahl);
  if (!PROGS.has(gl)) PROGS.set(gl, Greif3d.vorab(gl));
  const m = a.mcm * (a.g || 1), g = wahl.boden, B = Greif3d.bild(gl, bin, null, { progs: PROGS.get(gl), schatten: wahl.schatten, boden: g && ((x, z) => g(x * m, z * m) / m) }), { zeichne } = B;
  /* einfache Haltung aus Vogel3D.haltung(): nur was das eigene Modell auch kennt */
  const innen = h => { if (h.greif3d) return mass(h, 1 / m); const r = Greif3d.haltung(); for (const n of ["x", "y", "z", "dreh", "kd", "kn", "kr", "lid", "linie"]) if (typeof h[n] === "number") r[n] = h[n]; r.fuss = h.fuss; /* Schwimmer im Ruhebild auf dem Wasser: um die Wasserlinie tiefer */ if (h.wasser && a.wl) { r.bodenlos = true; r.y -= a.wl; r.linie = 0; r.fuss = r.fuss || [1, -1].map(s => [a.stand[0], -a.wl + .1 * a.wl, s * a.stand[2], r.dreh, .2, .8]); } return mass(r, 1 / m); };
  B.zeichne = (h, kam, ziel = {}) => { const H = innen(h); if (H.linie !== undefined) H.linie /= m; const r = zeichne(H, { V: strecke(kam.V, m), auge: kam.auge.map(x => x / m) }, { ...ziel, vorher: ziel.vorher && ((uL, t) => ziel.vorher(B.uL = strecke(uL, 1 / m), t)) }); B.uL = strecke(B.uL, ziel.vorher ? 1 : 1 / m); return r; };
  B.flug = T => ({ ...mass(Greif3dLeben.flug(T, { art: B.art }), m), greif3d: 1, zeit: T }); return B;
};
Vogel3D.leben = (saat, o = {}) => {
  const a = o.art; if (!a?.greif3d) return leben(saat, o);
  const m = a.mcm * (a.g || 1), g = o.boden, R = o.raum, je = k => [k[0] / m, k[1] / m], L = Greif3dLeben.leben(a, { saat, ast: o.ast, wasser: o.wasser, raum: R && { x: je(R.x), z: je(R.z) }, boden: g && ((x, z) => g(x * m, z * m) / m) }), W = L.weiter; let zeit = 0;
  L.weiter = dt => { zeit += dt; const h = W(dt); return { ...mass(h, m), greif3d: 1, zeit }; }; return L;
};
})();

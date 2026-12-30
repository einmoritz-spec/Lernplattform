/* Hilfe für abgeleitete Arten: masse(blatt, s) vergrößert ein fertiges Datenblatt samt Farbe, Haltungen und Schritten um s.
   Lädt nach gaemse, hase und feldhamster (Reihenfolge nach Dateiname), vor schneehase, schneemaus und steinbock. */
const masse = (A, s) => {
  const n = (l, k = 9) => l.map((v, i) => i < k && typeof v === "number" ? v * s : v), tief = v => Array.isArray(v) ? v.map(tief) : typeof v === "number" ? v * s : v, je = (o, f) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v)]));
  const glied = B => ({ ...B, p: B.p.map(p => n(p, 4)), ...(B.huf && { huf: { ...B.huf, lang: B.huf.lang * s, breit: B.huf.breit * s, hoch: B.huf.hoch * s } }), ...(B.pfote && { pfote: { ...B.pfote, lang: B.pfote.lang * s, breit: B.pfote.breit * s, hoch: B.pfote.hoch * s, kralle: B.pfote.kralle * s } }) });
  const haltung = h => { const o = { ...h }; for (const k of ["x", "y"]) if (o[k]) o[k] *= s; for (const k of ["vl", "vr", "hl", "hr"]) if (o[k]?.x) o[k] = { ...o[k], x: o[k].x * s }; return o; };
  return { ...A, laenge: A.laenge * s, hoehe: A.hoehe * s, weich: A.weich * s, kopfWeich: A.kopfWeich * s, kopfMass: A.kopfMass * s, gelenke: je(A.gelenke, tief), rumpf: A.rumpf.map(p => n(p, 3)), hals: A.hals.map(p => n(p, 3)), kopf: A.kopf.map(p => n(p, 3)), kiefer: A.kiefer.map(p => n(p, 3)),
    vorn: glied(A.vorn), hinten: glied(A.hinten), schwanz: { ...A.schwanz, p: A.schwanz.p.map(p => n(p)) }, plus: (A.plus || []).map(p => n(p)), haar: { ...A.haar, laenge: A.haar.laenge * s },
    ohr: { ...A.ohr, ort: n(A.ohr.ort), laenge: A.ohr.laenge * s, breite: A.ohr.breite * s, haar: A.ohr.haar * s }, ...(A.geweih && { geweih: A.geweih.map(g => ({ ...g, p: g.p.map(p => n(p)) })) }),
    auge: { ...A.auge, ort: n(A.auge.ort), r: A.auge.r * s, ...(A.auge.vor && { vor: A.auge.vor * s }) }, nase: { ...A.nase, ort: n(A.nase.ort), r: n(A.nase.r) }, ...(A.maul && { maul: { ...A.maul, p: A.maul.p.map(p => n(p, 2)), r: A.maul.r * s } }),
    farbe: p => A.farbe({ ...p, x: p.x / s, y: p.y / s, z: p.z / s }), ...(A.zusatz && { zusatz: t => A.zusatz({ a: A, aussen: (x, y, z) => t.aussen(x * s, y * s, z * s).map(v => v / s), rohr: (P, ...r) => t.rohr(P.map(q => n(q)), ...r) }) }),
    haltungen: je(A.haltungen, haltung), gang: je(A.gang, g => ({ ...g, schritt: g.schritt * s, hub: g.hub * s, ...(g.wippe && { wippe: g.wippe * s }), ...(g.basis && { basis: haltung(g.basis) }) })) };
};

/* Gemeinsames der Watvögel. Körper, Schnabel, Beine und Flügel kommen aus _watformen.js (Umrisse von Profilfotos), dazu Haltungen und Verhalten.
   wat(alt, X, id, { farbe(p), schwinge, art, ... }) → Änderungen für gross/<id>.js. In farbe(p) stehen zusätzlich p.X, p.Y: Lage in den Punkten des Fotos (y nach unten),
   Flecken und Bänder lassen sich dort direkt als Vielecke eintragen (feld, strich). */
const FORMEN = require("./_watformen.js"), G = Math.PI / 180;
const WESEN = { steher: { gewichte: { schreiten: 3.5, picken: 3, lauern: 0, strecken: .4 } },
  /* Regenpfeifer: kurzer Spurt, stehen, schauen, ein einzelner Pick */
  regenpfeifer: { schritt: .6, schrittdauer: .11, gewichte: { schreiten: 6, schauen: 4, picken: 1.6, lauern: 0 } },
  laeufer: { schrittdauer: .17, picktempo: 2.6, gewichte: { schreiten: 4, picken: 4, lauern: 0 } } };

module.exports = (alt, X, id, o) => {
  const f = FORMEN[id], c = f.cm * (o.mass || 1), boden = f.bein[2], bx = f.bein[0], P = q => [(q[0] - bx) * c, (boden - q[1]) * c], { flaeche, linie } = X.hilfen || X;
  const kette = f.k.map((q, i) => [...P(q), q[2] * c, i > 5 ? .92 : i === 5 ? .97 : o.breit ?? 1.02]), K7 = kette[7], kr = K7[2], relK = q => { const [x, y] = P(q); return [(x - K7[0]) / kr, (y - K7[1]) / kr]; };
  const [s0, s1, bogen] = f.schnabel, S0 = P(s0), S1 = P(s1), sl = Math.hypot(S1[0] - S0[0], S1[1] - S0[1]) * (o.schnabelLang || 1), sw = Math.atan2(S1[1] - S0[1], S1[0] - S0[0]) / G;
  /* der Schnabel beginnt etwas im Kopf, sonst klafft ein Spalt */
  const tief = kr * .22, so = [S0[0] - Math.cos(sw * G) * tief, S0[1] - Math.sin(sw * G) * tief], sd = kr * (o.schnabelDick ?? .20), sL = sl + tief;
  const form = o.schnabelForm || [[0, 1, -.92, .8, -.08], [.25, .74, -.70, .56, -.06], [.65, .46, -.46, .38, -.04], [.93, .34, -.36, .30, -.03], [1, .03, -.12, .08, -.05]];
  const A = P(f.fl[0]), B = P(f.fl[1]), hipY = P([bx, f.k[3][1]])[1] - f.k[3][2] * c * .55, lauf = (boden - f.bein[1]) * c;
  /* ---- Haltungen: Rumpf um die Hüfte kippen, Hals zum Ziel legen ---- */
  const H0 = [0, hipY], dreh = (q, w, m = H0) => { const x = q[0] - m[0], y = q[1] - m[1], a = Math.cos(w), b = Math.sin(w); return [m[0] + x * a - y * b, m[1] + x * b + y * a]; };
  const L = [4, 5, 6].map(i => Math.hypot(kette[i + 1][0] - kette[i][0], kette[i + 1][1] - kette[i][1])), Lh = (L[0] + L[1] + L[2]) * (o.streck ?? (L[0] + L[1] + L[2] < kr * 3.6 ? 1.04 : 1.2));
  const spitzeRel = [S1[0] - K7[0], S1[1] - K7[1]];
  /* Picken: Schnabelspitze am Boden (oder ziel cm darüber), der Rumpf kippt nur so weit wie nötig */
  const d67 = Math.atan2(kette[7][1] - kette[6][1], kette[7][0] - kette[6][0]), halsZu = (k4, k7, w, beule) => { /* der Hals kommt unter demselben Winkel am Kopf an wie in Ruhe, sonst reißt das Nackengefieder auf */
    const l = L[2] * 1.15, k6 = [k7[0] - Math.cos(w) * l, k7[1] - Math.sin(w) * l], n = [-(k6[1] - k4[1]), k6[0] - k4[0]]; return [k4, [k4[0] * .45 + k6[0] * .55 + n[0] * beule, k4[1] * .45 + k6[1] * .55 + n[1] * beule], k6, k7]; };
  const picken = (nick, ziel = 0) => { const sp = dreh(spitzeRel, nick * G, [0, 0]), ky = ziel - sp[1]; let k4, k7, w = 0; for (; w < 62; w++) { k4 = dreh(kette[4], -w * G); const dy = k4[1] - ky; if (dy < Lh * .80) break; } const dy = k4[1] - ky; k7 = [k4[0] + Math.sqrt(Math.max(Lh * Lh * .25, Lh * Lh - dy * dy)), ky]; return { kette: [0, 1, 2, 3].map(i => dreh(kette[i], -w * G)).concat(halsZu(k4, k7, d67 + nick * G * .95, .15)), kopf: nick }; };
  /* Bücken: Rumpf kippt, der Hals rollt sich gleichmäßig weiter ein, bis die Schnabelspitze den Boden berührt. Ohne Knick bleiben die Nackenfedern liegen */
  /* kurzhalsige Arten (Regenpfeifer und Verwandte): weniger kippen und den Hals kaum einrollen, lieber in die Knie. Sonst ragt das Hinterteil hoch und das Nackengefieder sträubt sich */
  const kurz = L[0] + L[1] + L[2] < kr * 3.6, bueck = (anteil, ziel = 0) => { const max = o.nick ?? (sl > kr * 3.4 ? 66 : kurz ? 58 : 74), stell = (t, w, hz, ab, hf = 1) => { const e = t - w, r = [0, 1, 2, 3, 4].map(i => dreh(kette[i], -w * G)); for (let i = 4; i < 7; i++) { const x = dreh([(kette[i + 1][0] - kette[i][0]) * hz, (kette[i + 1][1] - kette[i][1]) * hz], -(w + e * [.5, .9, 1][i - 4] * hf) * G, [0, 0]); r.push([r[i][0] + x[0], r[i][1] + x[1]]); } for (const q of r) q[1] -= ab; return [{ kette: r, kopf: -t }, r[7][1] + dreh(spitzeRel, -t * G, [0, 0])[1]]; };
    /* der Reihe nach: weiter bücken, Hals weiter senken als den Kopf, Rumpf steiler, zuletzt in die Knie */
    let r; for (let t = 10; t <= max; t++) if ((r = stell(t, Math.min(44, t * anteil), 1.05, 0))[1] <= ziel) return r[0];
    const w0 = Math.min(44, max * anteil); for (let k = 1; k <= 90; k++) { const f = Math.min(1, k / 60), g = Math.max(0, k / 30 - 2); if ((r = stell(max, w0 + ((o.rumpf ?? (kurz ? 40 : 46)) - w0) * f, 1.05 + (kurz ? .4 : .2) * f, hipY * (kurz ? .34 : .3) * g, 1 + f * (o.hals ?? (kurz ? .1 : .9))))[1] <= ziel) return r[0]; } return r[0]; };
  const ax = Math.atan2(kette[4][1] - kette[1][1], kette[4][0] - kette[1][0]), flugK = (() => { const r = [0, 1, 2, 3, 4].map(i => dreh(kette[i], -ax * .95)), l = (L[0] + L[1] + L[2]) * .92; const e = [r[4][0] + l * .94, r[4][1] + l * .34]; return L[0] + L[1] + L[2] < kr * 3.6 ? kette.map(q => dreh(q, -ax * .9)) : r.slice(0, 4).concat(halsZu(r[4], e, d67 * .5, -.04)); })(), flugNick = L[0] + L[1] + L[2] < kr * 3.6 ? -Math.min(ax * .9 / G * .55, 16) - Math.max(0, sw + 6) : -(sw + 6);
  /* Schlafen: Schnabel im Rückengefieder, Kopf auf den Schultern */
  const k4 = kette[4], r4 = k4[2], schlaf = (() => { const oben = [k4[0] - r4 * .10, k4[1] + r4 * .92 + kr * .35]; return [...kette.slice(0, 5).map(q => q.slice(0, 2)), [k4[0] + r4 * .52, k4[1] + r4 * .55], [k4[0] + r4 * .42, k4[1] + r4 * .95], oben]; })();
  const haltungen = { ruhe: {}, picken: o.pickAlt ? picken(o.pick, o.pickZiel ?? 0) : bueck(o.kippen ?? .36, o.pickZiel ?? 0), flug: { kette: flugK, kopf: flugNick, beine: false, faecher: 34 }, ...(o.schlaf === false ? {} : { schlaf: { kette: schlaf, gier: 165, nick: -6, beine: false } }) };
  const feld = Q => p => flaeche(Q, p.X, p.Y, o.weich ?? 3) > .5, strich = (Q, b) => p => linie(Q, p.X, p.Y, b) > .5, kopfAb = 5.3 / 7;
  const farbe = function (p) { const q = { ...p, X: p.x / c + bx, Y: boden - p.y / c }; return zFarbe(q); };
  const zonen = o.zonen({ feld, strich, id, f }), M = X.M;
  const zoneVon = p => zonen.findIndex(z => z[0] === 1 || z[0](p));
  /* Farbgrenzen: Federn, die über eine Grenze ragen würden, bleiben kurz, sonst zackt das Dunkle ins Helle */
  /* farbiger Lidring im Gefieder, breiter als der Ring am Augapfel */
  if (o.lidring) { const [ax, ay] = relK(f.auge); zonen.unshift([p => p.s > .7 && Math.hypot(p.kx - ax, p.ky - ay) < o.lidring[1], o.lidring[0]]); }
  const zFarbe = p => { const nr = zoneVon(p); if (nr < 0) return { c: "#888888" }; const [, a, b, x] = zonen[nr], e = { c: b ? M(a, b, p.w) : a, b: .36, ...(typeof x === "function" ? x(p) : x) };
    const s = p.s * 7, i = Math.min(6, Math.floor(s)), d = [kette[i][0] - kette[i + 1][0], kette[i][1] - kette[i + 1][1]]; if (s > 5) { d[0] = p.x - S1[0]; d[1] = p.y - S1[1]; } const l = Math.hypot(...d) || 1, lang = (s > 5.5 ? kr * .21 : f.k[3][2] * c * .30) * 1.45 * (o.feder ?? .92) * (e.l || 1);
    const da = r => { const x = p.x + d[0] / l * lang * r, y = p.y + d[1] / l * lang * r; return zoneVon({ ...p, x, y, X: x / c + bx, Y: boden - y / c, kx: (x - K7[0]) / kr, ky: (y - K7[1]) / kr }) === nr; };
    const g = !da(.14) ? .15 : !da(.28) ? .24 : !da(.48) ? .38 : !da(.72) ? .6 : 1; e.l = (e.l || 1) * g; return e; };
  const [ob, un] = o.schwingen, eintrag = (T, g, i, n) => { let e = T[g] ?? T.x; if (typeof e === "function") e = e(i, n); return typeof e === "string" ? { c: e } : Array.isArray(e) ? { c: M(e[0], e[1] ?? e[0], i * .37 % 1), ...e[2] } : e; };
  const T = P(f.schwanz), so2 = P([f.k[1][0], f.k[1][1]]), sLang = Math.hypot(T[0] - so2[0], T[1] - so2[1]), sWi = Math.atan2(so2[1] - T[1], so2[0] - T[0]) / G, u = { HS: "#8d877f", AS: "#8d877f", ST: "#8a857e", x: "#d2cec5", ...un };
  return {
    laenge: o.laenge ?? alt.laenge, kette, halsAb: 4.35, kopfAb: 6.35, plus: o.plus ? o.plus({ P, c, kr, K7 }) : [],
    schnabel: { ort: [(so[0] - K7[0]) / kr, (so[1] - K7[1]) / kr], winkel: sw - Math.atan(bogen || 0) / G * 1, laenge: sL, bogen: bogen || 0, unter: .97, form: form.map(q => [q[0], ...q.slice(1).map(v => v * sd)]), farbe: o.schnabel },
    auge: { ort: relK(f.auge), r: o.augeR ?? .17, farbe: o.auge || "#2a1810", ring: o.augenring || "#1b1512", pupille: o.pupille ?? .5 },
    bein: { ort: [0, hipY, f.k[3][2] * c * .36], lauf, dicke: (o.beinDick ?? .05) * lauf, zehe: (o.zehe ?? .5) * lauf, farbe: o.bein, fuss: [o.fussX ?? lauf * .12, 0], neig: o.neig ?? 7, hose: (o.hose ?? 0) * c, hoseFarbe: o.hoseFarbe },
    feder: { kopf: kr * .21, rumpf: f.k[3][2] * c * .30 },
    farbe, schwinge: (g, i, n, seite) => eintrag(seite === "u" ? u : ob, g, i, n),
    fluegel: { schulter: A, spitze: B, hoehe: f.fl[2] * c, flanke: o.flanke ?? .1, bogen: o.fluegelbogen ?? .05, schulterfedern: o.schulterfedern ?? 1.05, schirm: o.schirm ?? .84, ende: o.ende ?? .13, armEnde: o.armEnde ?? .56, gd: o.gd ?? .26, dicke: alt.fluegel.dicke },
    schwanz: { ort: so2, n: 12, laengen: [1, .99, .97, .94, .9].map(v => v * sLang * (o.schwanzLang ?? 1)), breite: kr * .82, dach: .4, ruhe: 3, winkel: sWi },
    haltungen, offen: { ...alt.offen, ort: [A[0] - r4 * .1, A[1] + r4 * .35, r4 * .62] }, /* Schritte und Picken für die Fernansicht: Beinstellung aus der Werkstatt, Haltung von hier */ bilder(l) { const k = { gier: -20, neig: 6 }, H = this.haltungen, L = (alt.bilder ? alt.bilder.call(alt, l) : []).filter(b => /^x[01]$/.test(b.id)); return [...l, ...L.map(b => ({ ...b, haltung: { ...H.ruhe, bein: b.haltung.bein } })), ...(L.length ? [{ id: "x2", haltung: H.picken, blick: k }] : [])]; }, ...(o.zusatz ? { zusatz: o.zusatz({ P, c, kr, K7 }) } : id === "kiebitz" ? {} : { zusatz: undefined }),
    d3: { feder: o.feder ?? .92, schlag: o.schlag, wesen: { ...WESEN[o.art || "steher"], flugfaecher: .3, ...o.wesen }, ...o.d3 },
  };
};
module.exports.WESEN = WESEN;
/* Federn verschiedener Zeichnung durcheinander: bunt(a, b, ...) statt gleicher Reihen, die am angelegten Flügel als Balken stünden */
module.exports.bunt = (...l) => (i, n) => { const h = Math.sin(i * 12.9898 + n * 4.137) * 43758.5453; return l[Math.floor((h - Math.floor(h)) * l.length)]; };

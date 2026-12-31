/* Gemeinsames der Schwalben und Segler, keine eigene Art. Ruft _drosseln.js und ändert danach Haltung, Flügel, Schwanz, Beine, Flugansichten.
   Stromlinie, flach, fast ohne Hals, winziger breiter Schnabel mit weitem Spalt, Beine so kurz, dass der Bauch fast aufsitzt, lange spitze Sichelflügel.
   A: { segler, hand10, zu10, flz, hand, tief, schwanzL [6 Längen von der Mitte nach außen], schwanzB, spiess {L, B}, pfeil, farben (kopffarbe ruecken unten hose steiss buerzel), S (Zusätze für _drosseln) } */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), B = require("../bau.js"), drossel = require("./_drosseln.js");
/* Körper flach: seitlich breiter als hoch. Gebaut mit 27 Grad Achswinkel und dann um die Hüfte auf 16 Grad gelegt, damit Flügel und Schwanz beim Sitzen über dem Boden bleiben.
   Im Flug waagerecht über vh.nick. Die Farbfunktionen der Arten bekommen den Ort p in der ungedrehten Lage (alt), ihre Grenzen hängen so nicht an der Haltung */
/* Die Haltung je Gruppe: Schwalben sitzen aufgerichtet wie auf dem Draht (Flügel und Schwanz hängen dann unter die Sitzstange), Segler flacher. auf = Bogenmaß gegenüber der flachen Lage */
const HX = .4, HY = 6.6;
const haltung = auf => { const DREH = .19 - auf, TIEFER = 1.0 - 4.8 * auf, DC = Math.cos(DREH), DS = Math.sin(DREH);
  const neu = p => { const x = p[0] - HX, y = p[1] - TIEFER - HY; return [HX + x * DC + y * DS, HY - x * DS + y * DC, ...p.slice(2)]; };
  const alt = p => { const x = p[0] - HX, y = p[1] - HY; return [HX + x * DC - y * DS, HY + x * DS + y * DC + TIEFER, p[2]]; };
  const richt = d => [d[0] * DC + d[1] * DS, -d[0] * DS + d[1] * DC];
  return { neu, alt, richt }; };
const ACHSE0 = [[-10.0, 4.8, 1.2, 1.3, 1.8], [-7.8, 5.7, 2.2, 2.3, 3.0], [-5.0, 6.8, 3.3, 3.5, 4.4], [-2.0, 7.9, 4.3, 4.8, 5.5], [1.2, 9.2, 5.0, 5.7, 6.2], [4.2, 10.7, 5.2, 5.8, 6.2], [6.6, 12.3, 4.8, 5.2, 5.6], [8.4, 13.8, 4.2, 4.3, 4.8]];
const DY = -8.5;
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .6, breit: .24, heb: .05, ...extra });
/* Handschwingen offen: jede so lang, dass ihre Spitze auf der glatten, leicht hohlen Hinterkante liegt (keine Zacken), die äußerste ist die Flügelspitze */
const PW = [10, 20, 29, 37, 45, 52, 58, 63, 67.5, 71];
const HAND10 = PW.map((w, i) => { if (i === 9) return 40; const f = i / 9, bx = mi(-1, .2, f), by = mi(19.9, 27, Math.pow(f, .85)), c = Math.cos(w * Math.PI / 180), s = Math.sin(w * Math.PI / 180), k = .0748, x0 = 10 - 1.3 * Math.sin(Math.PI * f); return (x0 - bx + k * (by - 22)) / (c - k * s) * 1.03; });
const schwalbe = (A, kleid) => {
  const seg = !!A.segler, FL = A.flz || 1.1, LANG = seg ? 2.0 : 2.3, SBX = seg ? 9.65 : 9.5, AUF = seg ? .17 : .46, SR = [-Math.cos(.14 + AUF), -Math.sin(.14 + AUF)], FR = [-Math.cos(.19 + AUF), -Math.sin(.19 + AUF)];
  const { neu, alt, richt } = haltung(AUF), ACHSE = ACHSE0.map(a => [...neu(a.slice(0, 2)), ...a.slice(2)]);
  const F = A.farben, KM = neu([10.8, 15.8]);
  const farben = { ...F, ruecken: a => F.ruecken(a.p ? { ...a, p: alt(a.p) } : a), unten: a => F.unten({ ...a, p: alt(a.p) }) };
  const G = drossel({
    achse: ACHSE, kopf: 1.11, kopfmitte: KM, nacken: 1.15, schnabelwurzel: seg ? .8 : .85, kopfbreit: 1.12, auge: seg ? 1.08 : 1.0, augenort: [7.55, 33.55], mundwinkel: 7.9,
    sk: { HUEFTE: neu([.4, 7.6]), KNIE: [1.6, 4.9 + 4.0 * AUF, 3.0], FERSE: [.3, 2.4 + 2.4 * AUF, 2.6], FUSS: [1.5, .5, 2.5], HALS_A: neu([5.6, 11.5]), HALS_TA: richt([.83, .56]), HALS_TH: richt([.75, .66]), SCHWANZ: neu([-9.4, 5.1]) },
    schenkel: 1.2, schwanzrichtung: SR, flrichtung: FR, bug: neu([6.2, 13.0]), flz: FL, huellkurz: .75, flbreit: .80, flschulter: [1.8, 1.9, 2.5],
    schnabelform: { x: SBX, lang: LANG, hoch: .55, tief: .38, dick: seg ? 1.3 : 1.2, first: 1.15, haken: .1, kinn: 1.1 },
    hand: A.hand || 1.12, hand10: A.hand10 || HAND10, zu10: A.zu10 || [22, 24, 26.5, 29, 32, 35, 38.5, 41.5, 44.5, 45.5],
    finger: 0, tief: A.tief || .72, spann: A.spann || 62,
    schwanz: A.schwanzL[0], schwanzbreit: A.schwanzB || 1.25, faecher: A.faecher || 42, fuss: seg ? .55 : .72, lauf: seg ? .55 : .52,
    iris: [30, 20, 18], pupille: .72, ring: [30, 28, 34], ringbreit: .24, horn: [30, 27, 30], spitz: [18, 17, 20], lippe: [50, 36, 36], beinfarbe: [96, 74, 70],
    ...farben,
    vh: { schlag: seg ? 8 : 7, schlagAbflug: seg ? 9 : 9, bremsschlag: 9, nick: -.27 - AUF, V: seg ? 1300 : 1000, V2: seg ? 1150 : 900, R: 1300,
      gleitflug: seg ? .9 : .7, bogentakt: seg ? 1.3 : .95, bogenhub: seg ? 8 : 12, flink: seg ? 1.6 : 2.2, flug: { hub: [.05, .08, .22], amp: [.55, .72, .45], hand: .06, dreh: [.02, .2], pfeil: seg ? [.95, .35] : [.66, .2], last: [.11, .06], faecher: [seg ? .18 : .30, .12, .9], bob: .5 },
      flugfuss: [[-5.5, .6, 1.0], [5.0, -6.6, 2.2]], beinMax: 6.0, bein: { rast: [1.0, 4.2, .8, .95, .55], streck: [-4.6, 1.8, -.9, .55, 1.15] }, ruettel: { anteil: 0 }, ...A.vh },
    gleiten: A.gleiten ?? (seg ? .8 : .65), saat: A.saat || 0, ...A.S
  }, kleid);
  /* Schwingen schmal und spitz: außen schmaler, keine Finger */
  for (const f of G.fl.FEDERN) {
    if (f.g === 0) { f.finger = 0; f.weit = 1.5; f.B = [1.8, 1.9, 2.0, 2.1, 2.2, 2.25, 2.25, 2.1, 1.8, 1.3][f.i] * (seg ? .97 : 1); f.o = { ...f.o, w: [8, 14, 21, 29, 37, 45, 52, 59, 65, 71][f.i] }; }
    else if (f.g === 2 && f.art === 1) f.o = { ...f.o, L: f.o.L * .9 };
  }
  /* Sichel: das Handgelenk steht vor der Schulter, die Hand schwingt von dort nach hinten (nur die offene Lage) */
  const bogenVor = A.sichel ?? (seg ? 3.8 : 2.4);
  for (const f of G.fl.FEDERN) f.o = { ...f.o, p: [f.o.p[0] - bogenVor * Math.sin(Math.PI / 2 * Math.min(1, f.o.p[1] / 19.5)), f.o.p[1]] };
  /* die Zunge des Gerüsts ist für längere Schnäbel gemacht: an der Spitze abschneiden */
  const sn = G.schnabel, spitzeX = KM[0] + 1.11 * (SBX + LANG - .15 - 6.2);
  /* Das Feld des Gerüsts beginnt erst bei y 3,5, der tiefe Schwalbenbauch wäre dort aufgeschnitten: unten neu aus Rumpf und Schenkeln */
  { const K = G.K, oben = K.feld, genau = p => { if (p[1] >= 6.5) return oben(p); let d = K.rumpf(p); for (const s of [1, -1]) d = B.weich(d, K.bein(p, s)[0], 1.3); return d; }, KISTE = [K.KISTE[0], [-.5, K.KISTE[1][1]], K.KISTE[2]];
    G.K = { ...K, ...B.feld(genau, KISTE), KISTE }; }
  /* Unterschwanzdecken kurz und anliegend */
  const rh = G.GF.reihen;
  G.GF.reihen = (f, n) => rh(f, n).map((r, i) => i < 49 ? [r[0], { ...r[1], L: r[1].L * .65 }] : r);
  G.fl.p = { ...G.fl.p, knick: seg ? [0, 44] : [14, 32], ...A.flp };
  G.schnabel = (f, n) => { const M = sn(f, n); M.P.forEach((p, i) => { const c = M.C[i], zunge = c[0] > 55 && c[0] > c[2] * 1.2; const g = zunge ? spitzeX - .9 : spitzeX; if (p[0] > g) p[0] = g; }); return M; };
  /* Schwanz: Längen einzeln, Gabel; Spieße als zusätzliche dünne Feder an den äußersten */
  const ST = G.sw.federn;
  for (const f of ST) { f.L = A.schwanzL[f.k]; }
  if (A.spiess) for (const f of ST.filter(f => f.k === 5)) ST.push({ ...f, L: A.spiess.L, B: A.spiess.B, hoch: [f.hoch[0] - .05, f.hoch[1] - .05] });
  G.sw.federn = ST;
  const lang = Math.max(...A.schwanzL, A.spiess ? A.spiess.L : 0), BUG = neu([6.2, 13.0]), SE = neu([-9.4, 5.1]);
  G.app.box = [[Math.min(SE[0] + SR[0] * lang, BUG[0] + FR[0] * 45.5 * FL) - .6, G.app.box[0][1]], [Math.min(-.8, BUG[1] + FR[1] * 45.5 * FL, SE[1] + SR[1] * lang), G.app.box[1][1]]];
  /* die Flügel hängen unter die Sitzstange: nichts am Boden tun */
  G.app.wesen.gewichte = { huepfen: 0, laufen: 0, picken: 0, ...G.app.wesen.gewichte };
  G.app.mitte = [-4, 9, 0]; G.app.schwanz = lang;
  G.bein.zehen = [[.42, 2.0], [0, 2.4], [-.42, 1.9]]; G.bein.hinten = [1.3, 1.2]; G.bein.krallen = [.8, .9, .8];
  G.haut.tief = () => -.14;
  G.schatten = { r: [32, 70], mitte: [[-6, 8], [0, 10]] };
  /* Flugansichten und Sitzansichten an die tiefere Lage angepasst; Flügel im Standbild sichelförmig */
  const A0 = G.ansichten, gesehen = new Set();
  for (const n in A0) { const a = A0[n]; if (!Array.isArray(a)) continue; const flug = a[4] && a[4].flug; a[2] = [a[2][0], a[2][1] + (n.startsWith("kopf") || n === "kinn" || n === "offen" ? 0 : DY), a[2][2]]; if (flug && !gesehen.has(a[4])) { gesehen.add(a[4]); Object.assign(a[4], { pl: seg ? .84 : .64, pr: seg ? .84 : .64, al: .08, ar: .08, hl: .04, hr: .04, faecher: A.flugfaecher ?? .55 }); } }
  for (const n of ["seite", "links", "schraeg"]) { A0[n][2] = [-9, seg ? 6 : 1, 0]; A0[n][3] = seg ? 36 : 38; }
  A0.hinten[3] = 30; A0.schulter[2] = [-9, 9, 0]; A0.schulter[3] = 31; A0.flugs[2] = [-6, 9, 0]; A0.flugs[3] = 34; A0.beine[2] = [0, 4, 0];
  return G;
};
/* Muster der Schwingen, Decken und Steuerfedern (Farben linear): hand, arm (Grund der Schwingen oben), deck (Deckfedern oben, glanz heller), unter (Unterflügeldecken), grau (Schwingen und Schwanz unten), schwanz oben, fleck (weiße Flecken im Schwanz, oder keine), saum (helle Ränder an Armschwingen 0..1) */
const lin = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
const glsl = (o) => ({
  konst: `const vec3 SW=${lin(o.schwinge)},DK=${lin(o.deck)},DH=${lin(o.deckhell)},UF=${lin(o.unter)},GR=${lin(o.grau)},SZ=${lin(o.schwanz)},WE=vec3(.82,.79,.72);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=GR*(.85+.3*h1);else c=SW*(.9+.25*h1);}
  else if(g<1.5||g>5.5){if(un)c=GR*(.9+.25*h1);else{c=mix(SW*1.15,DK,.2+.3*h1);c=mix(c,DH,smoothstep(.82,1.,y)*${(o.saum ?? .2).toFixed(2)});}}
  else if(g<2.5){if(un)c=UF;else if(ar>9.5)c=${o.buerzel ? lin(o.buerzel) + "*(.92+.12*h1)" : "DK"};else if(ar<1.5)c=SW*(.9+.3*h1);else if(ar<2.5){c=mix(SW,DK,.6);c=mix(c,DH,smoothstep(.85,1.,y)*${(o.saum ?? .2).toFixed(2)});}else c=mix(DK,DH,h1*.55+smoothstep(.55,1.,y)*.25);}
  else if(g<3.5)c=UF*(.85+.3*hs(vec2(z,5.)));
  else if(g<4.5){c=un?GR*1.1:SZ*(.9+.2*h1);${o.fleck ? `
    if(i>.5&&i<4.9){float s=smoothstep(.16,.02,abs(y-mix(.66,.50,smoothstep(2.,4.,i))))*smoothstep(.05,.2,ax+.25)*(1.-smoothstep(.62,.95,ax));c=mix(c,WE*(un?1.:.85),s);}` : ""}}
  else if(g<5.5)c=un?UF*.9:DK;
`,
  lauf: [.78, .76, .71], schaft: [.03, .03, .04], bauch: [.62, .55, .45], lid: o.lid || [[.008, .010, .022], [.02, .03, .07]], glanz: o.glanz || [.25, .28, .34], hornglanz: .3,
  rund: [.20, .28, .40, .45, .28, .40], kerbe: [.90, .85, .75, .85, .9], atem: [20, 13]
});
module.exports = Object.assign(schwalbe, { feder, glsl });

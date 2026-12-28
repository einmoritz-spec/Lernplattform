/* Arbeitsblatt – eigene Krimi-Rätsel: alles, was rechnet (kein Zugriff auf die Seite, läuft auch in Node: tools/test/krimi_test.js).
   Pläne, Hinweisarten und Sätze kommen aus krimi/js/kern.js, damit eigene und fertige Rätsel dieselben Regeln haben.

   Fall: { titel, ein, karte: ["KKW.", …], raeume: { K: { name, in, boden, ton, tapete, aussen } }, tueren, fenster, dinge: [[Name, Spalte, Reihe, {w, h, c, spiegel}]],
           personen: [id …], wer: { id: { n, r, f, … } }, hinweise: { id: [{ h: [Art, …] | null, t: "eigener Text", nur: true }] }, spuren: [{ h, t }], schilder: true|false,
           loesung: { id: [Spalte, Reihe], "?": … }, … }
   h ist die Bedeutung, mit der gerechnet wird. t ist der Text auf dem Blatt; ohne t entsteht der Satz aus h. nur: Der Satz gehört zur Geschichte und ist kein Hinweis. */
(() => {
"use strict";
const K = typeof Kern !== "undefined" ? Kern : require("../../../krimi/js/kern.js"), M = (typeof Krimi !== "undefined" ? Krimi : require("../../../krimi/js/zeichnen.js")).M, KL = (typeof Leute !== "undefined" ? Leute : require("../../../krimi/js/leute.js")).L;

const SAECHLICH = /^(Sofa|Bett|Kissen|Fass|Podest|Boot|Regal|Gerippe|Schilf|Lagerfeuer|Klo|Waschbecken|Klavier|Blumenbeet|Absperrseil)$/;
const LINKS = new Set(["bank", "sofa", "wanne", "stamm", "boot", "matte", "teppich", "decke", ...Object.keys(M).filter(k => M[k].wo && M[k].s && M[k].w > 1)]);   // breit genug für „ganz links“
const art = n => K.art(n), breite = d => d[3]?.w || M[d[0]].w || 1, hoehe = d => d[3]?.h || M[d[0]].h || 1;
const zellen = d => { const l = []; for (let j = 0; j < hoehe(d); j++) for (let i = 0; i < breite(d); i++) l.push((d[1] + i) + "," + (d[2] + j)); return l; };
const xy = k => k.split(",").map(Number), key = p => p[0] + "," + p[1];
const kind = (f, id) => !!f.wer?.[id]?.k;

/* Fassung für kern.js: Hinweise nur als [Art, …]. Jedes Mal ein neues Objekt, weil kern.js sich den Plan je Objekt merkt */
const fuerKern = f => ({ karte: f.karte, raeume: f.raeume, dinge: f.dinge, woerter: f.woerter });
const zahlen = f => { const p = K.plan(fuerKern(f)), z = {}; for (const r of raeumeDa(f)) z[r] = f.personen.filter(id => f.loesung[id] && p.raum[key(f.loesung[id])] === r).length; return z; };
const raeumeDa = f => [...new Set(f.karte.join("").replace(/\./g, ""))].sort();

/* ---------- Sätze ---------- */
/* maske: Namen maskieren (HTML oder Auszeichnung des Blatts). Liefert <b>…</b> um das Wichtige */
function satz(f, id, h, maske = t => t) {
  const wer = id ? maske(f.wer[id].n) : "", nm = q => maske(f.wer[q]?.n || "?"), r = {}; for (const k in f.raeume) r[k] = { ...f.raeume[k], in: maske(f.raeume[k].in) };
  const d = K.DING[h[1]];
  if (h[0] === "reihemit") { const e = d[3].endsWith("einer"), n = d[4] === "n" || SAECHLICH.test(d[2]); return `In der <b>Reihe</b> von ${wer} gab es ${e || d[3].endsWith("der") ? "eine" : n ? "ein" : "einen"} <b>${d[2]}</b>.`; }
  const w = f.woerter?.text; return K.satz({ ...f, raeume: r, ...(w ? { woerter: { ...f.woerter, text: Object.fromEntries(Object.entries(w).map(([k, t]) => [k, maske(t)])) } } : {}) }, wer, h, nm);
}
/* Was auf dem Blatt steht */
const text = (f, id, e, maske = t => t) => e.t ? maske(e.t) : e.h ? satz(f, id, e.h, maske) : "";

/* ---------- Stimmt ein Hinweis? ---------- */
function wahr(f, id, h, p = K.plan(fuerKern(f))) {
  const s = {}; for (const q of [...f.personen, "?"]) if (f.loesung[q]) s[q] = key(f.loesung[q]);
  const [a, ...r] = h; if (id && !s[id]) return null;
  if (K.ZWEI[a]) return s[r[0]] ? !!K.ZWEI[a](p, s[id], s[r[0]], r[1]) : null;
  if (K.EINS[a] && !K.EINS[a](p, s[id], ...r)) return false;
  if (K.ALLE[a]) return f.personen.every(q => s[q]) ? !!K.ALLE[a](p, s, id, ...r, q => kind(f, q)) : null;
  return true;
}
const SEITEN = ["oben", "unten", "links", "rechts"];
/* gibt es alles noch, worauf sich der Hinweis bezieht? */
function gueltig(f, h) {
  if (!Array.isArray(h)) return false; const r = raeumeDa(f), da = new Set(f.dinge.map(d => art(d[0]))), a = h[0];
  if (["in", "nichtin", "zahl", "kinder"].includes(a)) return r.includes(h[1]); if (a === "in2") return r.includes(h[1]) && r.includes(h[2]);
  if (["auf", "ganzlinks", "nur", "neben", "nichtneben", "reihemit", "linksneben", "rechtsneben", "ueber", "unter"].includes(a)) return da.has(h[1]); if (a === "zwischen") return da.has(h[1]) && da.has(h[2]) && h[1] !== h[2]; if (a === "ganz") return SEITEN.includes(h[1]);
  if (K.ZWEI[a]) return f.personen.includes(h[1]); if (a === "reihe" || a === "spalte") return h[1] >= 0 && h[1] < f.karte.length;
  return ["allein", "ohnewand", "aussen", "innen"].includes(a);
}

/* ---------- Alle möglichen Hinweise zu einer Figur ---------- */
const GRUPPE = { in: 0, in2: 0, nichtin: 0, allein: 0, auf: 1, nur: 1, ganzlinks: 1, neben: 1, nichtneben: 1, reihemit: 1, linksneben: 1, rechtsneben: 1, ueber: 1, unter: 1, zwischen: 1, ohnewand: 0, reihe: 2, spalte: 2, ganz: 2, aussen: 2, innen: 2, mit: 3, ohne: 3, oben: 3, unten: 3, links: 3, rechts: 3, reihen: 3, spalten: 3 };
const GRUPPEN = ["Raum", "Gegenstand", "Auf dem Plan", "Andere Figuren"];
function moegliche(f, id) {
  const n = f.karte.length, R = raeumeDa(f), D = [...new Set(f.dinge.map(d => art(d[0])))], auf = new Set(f.dinge.filter(d => M[d[0]].s).map(d => art(d[0]))), breit = new Set(f.dinge.filter(d => breite(d) > 1).map(d => art(d[0]))), l = [];
  for (const r of R) l.push(["in", r]); R.forEach((r, i) => { for (const q of R.slice(i + 1)) l.push(["in2", r, q]); }); for (const r of R) l.push(["nichtin", r]); l.push(["allein"], ["ohnewand"]);
  for (const d of D) { if (auf.has(d)) { l.push(["auf", d], ["nur", d]); if (breit.has(d) && LINKS.has(d)) l.push(["ganzlinks", d]); } l.push(["neben", d], ["linksneben", d], ["rechtsneben", d], ["ueber", d], ["unter", d], ["nichtneben", d], ["reihemit", d]); }
  D.forEach((d, i) => { for (const q of D.slice(i + 1)) l.push(["zwischen", d, q]); }); for (const s of SEITEN) l.push(["ganz", s]); l.push(["aussen"], ["innen"]);
  for (let i = 0; i < n; i++) l.push(["reihe", i], ["spalte", i]);
  for (const q of f.personen) if (q !== id) { l.push(["mit", q], ["ohne", q], ["oben", q], ["unten", q], ["links", q], ["rechts", q]); for (let d = 1; d < Math.min(5, n); d++) l.push(["reihen", q, -d], ["reihen", q, d], ["spalten", q, -d], ["spalten", q, d]); }
  return l;
}
/* Wahre Hinweise mit den eingeschalteten Wörtern. alle: auch mit den anderen */
const wahre = (f, id, alle) => { const p = K.plan(fuerKern(f)), an = new Set(K.an(f)); return moegliche(f, id).filter(h => (alle || an.has(h[0])) && wahr(f, id, h, p) === true); };
const spurenMoeglich = f => raeumeDa(f).flatMap(r => [0, 1, 2, 3, 4].flatMap(z => [["zahl", r, z], ["kinder", r, z]]));
const wahreSpuren = f => { const p = K.plan(fuerKern(f)); return spurenMoeglich(f).filter(h => wahr(f, null, h, p) === true); };

/* ---------- Eigene Sätze verstehen: Der Text wird mit allen Sätzen verglichen, die es zu dieser Figur geben kann ---------- */
const ZAHLWORT = { ein: 1, eine: 1, einen: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9 }, ORDNUNG = ["erste", "zweite", "dritte", "vierte", "fünfte", "sechste", "siebte", "achte", "neunte"];
const WEG = new Set("war waren saß sass sitzt lag liegt stand steht ist sind befand befanden hat haben sich der die das dem den ein eine einem einer einen genau direkt gerade dort da es gab zusammen gemeinsam von".split(" "));
/* namen: alle Figuren, denn „über Ben“ heißt „weiter oben als“, „über dem Tisch“ aber direkt darüber */
function normal(t, name, n, namen = []) {
  let s = " " + String(t).replace(/<\/?b>|\*\*|__|==/g, "").toLowerCase().replace(/(\d+)\.\s/g, (m, z) => ORDNUNG[z - 1] + "n ").replace(/[.,;:!?„“”"»«()]/g, " ").replace(/\s+/g, " ") + " ";
  const nm = " " + String(name || "").toLowerCase() + " "; if (nm.trim()) s = s.split(nm).join(" § ");
  s = s.replace(/^ (ich|er|sie|es) /, " § ").replace(/ (bin|habe) /g, " war ").replace(/ im /g, " in ").replace(/ am /g, " an ").replace(/ beim /g, " bei ").replace(/ (gleichen|selben|demselben|derselben) /g, " selb ")
    .replace(/ (reihe|spalte) (\d) /g, (m, w, z) => ` ${ORDNUNG[z - 1]}n ${w} `).replace(/ (\d|eine|zwei|drei|vier) (reihen?|spalten?|personen|person|figuren|figur|kinder|kind) /g, (m, z, w) => ` ${ZAHLWORT[z] || z}x${w.replace(/^person.*/, "figur").replace(/^figuren/, "figur").replace(/^kinder/, "kind").replace(/n$/, "")} `)
    .replace(/ (oberhalb|höher|über|hinter) (von |vom |als )?/g, " weiter oben als ").replace(/ (unterhalb|tiefer|unter|vor) (von |vom |als )?/g, " weiter unten als ").replace(/ links (von|vom|neben) /g, " weiter links als ").replace(/ rechts (von|vom|neben) /g, " weiter rechts als ").replace(/ weiter (direkt )?weiter /g, " weiter ")
    .replace(/ weiter (oben|unten|links|rechts) als (?=(\S+ )(\S*))/g, (m, w, a, b) => [a.trim(), b, a + b].some(q => namen.includes(q)) || a.trim() === "§" ? m : ` direkt${w} `).replace(/ am rand | an rand | an dem rand /g, " außen ")
    .replace(/ (niemand sonst|sonst keiner|kein anderer) /g, " sonst niemand ").replace(/ letzten /g, ` ${ORDNUNG[n - 1]}n `);
  return s.trim().split(" ").filter(w => !WEG.has(w)).join(" ");
}
function andere(f, id, h) {   // übliche andere Wendungen für dieselbe Bedeutung
  const w = id ? f.wer[id].n : "", q = f.wer[h[1]]?.n, r = f.raeume[h[1]], d = K.DING[h[1]];
  switch (h[0]) {
    case "mit": return [`${q} und ${w} waren im selben Raum`, `${w} war mit ${q} im selben Raum`, `${w} war mit ${q} in einem Raum`, `${w} war im selben Raum wie ${q}`];
    case "ohne": return [`${q} und ${w} waren nicht im selben Raum`, `${w} war nicht mit ${q} im selben Raum`, `${w} war nicht im selben Raum wie ${q}`, `${w} und ${q} waren in verschiedenen Räumen`];
    case "allein": return [`${w} war allein im Raum`, `${w} war allein`, `${w} war allein in einem Raum`, `${w} war ganz allein`];
    case "auf": return [`${w} war ${d[1]} ${d[2]}`, `${w} benutzte ${d[1]} ${d[2]}`];
    case "nur": return [`Nur ${w} war ${d[1]} ${d[2]}`];
    case "neben": return f.woerter?.neben === "seite" ? [`${w} war links oder rechts neben ${d[2]}`, `${w} war rechts oder links neben ${d[2]}`] : [];
    case "zwischen": { const e = K.DING[h[2]]; return [`${w} war zwischen ${e[2]} und ${d[2]}`]; }
    case "ganz": return [`${w} war ${h[1] === "links" || h[1] === "rechts" ? "ganz am " + h[1] + "en Rand" : h[1] === "oben" ? "in der obersten Reihe" : "in der untersten Reihe"}`];
    case "innen": return [`${w} war nicht am Rand`];
    case "in": return [`${w} war ${r.in}`, `${w} war im Raum ${r.name}`];
    case "in2": return [`${w} war ${f.raeume[h[2]].in} oder ${r.in}`, `${w} war entweder ${r.in} oder ${f.raeume[h[2]].in}`, `${w} war entweder ${f.raeume[h[2]].in} oder ${r.in}`];
    case "reihe": return [`${w} war in Reihe ${h[1] + 1}`, ];
    case "spalte": return [`${w} war in Spalte ${h[1] + 1}`];
    case "ohnewand": return [`${w} war an keiner Wand`, `${w} stand nicht an einer Wand`];
    case "zahl": return h[2] ? [`${r.in} waren ${h[2]} Personen`] : [`${r.in} war keiner`, `${r.in} war niemand`];
  }
  return [];
}
function verstehe(f, id, t) {
  const n = f.karte.length, name = id ? f.wer[id].n : "", namen = f.personen.map(q => f.wer[q].n.toLowerCase()), z = normal(t, name, n, namen); if (!z) return null; const treffer = new Map(), alle = id ? moegliche(f, id) : spurenMoeglich(f), glatt = s => s.replace(/<\/?b>|\*\*/g, "").replace(/\s+/g, " ").trim().replace(/\.$/, "").toLowerCase();
  const wort = alle.filter(h => glatt(satz(f, id, h)) === glatt(t)); if (wort.length === 1) return wort[0];   // Wort für Wort der eigene Satz des Programms, auch mit selbst gewählten Wörtern
  for (const h of alle) if ([satz(f, id, h), ...andere(f, id, h)].some(s => normal(s, name, n, namen) === z)) treffer.set(JSON.stringify(h), h);
  return treffer.size === 1 ? [...treffer.values()][0] : null;
}

/* ---------- Rechnen: Felder als Bitmuster in drei Zahlen zu je 27 Bit (bis 9 × 9) ---------- */
const NULL = () => [0, 0, 0], und = (a, b) => [a[0] & b[0], a[1] & b[1], a[2] & b[2]], ohne = (a, b) => [a[0] & ~b[0], a[1] & ~b[1], a[2] & ~b[2]], leer = a => !(a[0] | a[1] | a[2]);
const bits = v => { v -= v >> 1 & 0x55555555; v = (v & 0x33333333) + (v >> 2 & 0x33333333); return (v + (v >> 4) & 0xf0f0f0f) * 0x1010101 >> 24; }, zaehl = a => bits(a[0]) + bits(a[1]) + bits(a[2]);
const setz = (a, i) => { a[i / 27 | 0] |= 1 << i % 27; }, liste = a => { const l = []; for (let w = 0; w < 3; w++) for (let v = a[w]; v; v &= v - 1) l.push(w * 27 + 31 - Math.clz32(v & -v)); return l; };
const aus = l => { const a = NULL(); for (const i of l) setz(a, i); return a; }, oder = (a, b) => [a[0] | b[0], a[1] | b[1], a[2] | b[2]], gleich = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];

/* Hinweise eines Falls als Liste [Figur|null, h] */
const alleHinweise = f => [...f.personen.flatMap(id => (f.hinweise[id] || []).filter(e => e.h && gueltig(f, e.h)).map(e => [id, e.h])), ...(f.spuren || []).filter(e => e.h && gueltig(f, e.h)).map(e => [null, e.h]), ...(f.schilder ? Object.entries(zahlen(f)).map(([r, z]) => [null, ["zahl", r, z]]) : [])];

function modell(f, H = alleHinweise(f)) {
  const p = K.plan(fuerKern(f)), n = p.n, E = [...f.personen, "?"], nr = k => { const [x, y] = xy(k); return y * n + x; }, feld = i => (i % n) + "," + Math.floor(i / n), frei = p.frei.map(nr), alle = aus(frei), R = {}, L = [], q = E.length - 1;
  for (const i of frei) setz(R[p.raum[feld(i)]] ||= NULL(), i);
  for (let i = 0; i < n; i++) { L.push(aus(frei.filter(z => Math.floor(z / n) === i))); } for (let i = 0; i < n; i++) L.push(aus(frei.filter(z => z % n === i)));
  const kand = E.map(() => alle), zwei = [], zahl = [], teil = (e, g) => { kand[e] = und(kand[e], aus(frei.filter(i => g(feld(i))))); };
  for (const [id, h] of H) {
    const e = E.indexOf(id), [a, ...r] = h;
    if (K.EINS[a]) teil(e, k => K.EINS[a](p, k, ...r));
    if (a === "nur") E.forEach((_, o) => { if (o !== e && o !== q) teil(o, k => p.ding[k]?.art !== r[0]); });
    if (a === "allein") E.forEach((_, o) => { if (o !== e && o !== q) zwei.push([e, o, (k, l) => p.raum[k] !== p.raum[l], h]); });
    if (K.ZWEI[a]) zwei.push([e, E.indexOf(r[0]), (k, l) => K.ZWEI[a](p, k, l, r[1]), h]);
    if (a === "zahl" || a === "kinder") zahl.push({ r: R[r[0]] || NULL(), raum: r[0], d: r[1], S: f.personen.map((id, i) => i).filter(i => a === "zahl" || kind(f, f.personen[i])), h });
  }
  return { p, n, E, q, frei, R, L, kand, zwei, zahl, feld, raum: i => R[p.raum[feld(i)]] };
}
/* verträgliche Felder je Paar: PA[a][b][Feld von a] = Bitmuster für b */
function paare(m) {
  const { E, frei, n, feld } = m, basis = {}; for (const i of frei) basis[i] = aus(frei.filter(j => i % n !== j % n && Math.floor(i / n) !== Math.floor(j / n)));
  const PA = E.map(() => E.map(() => basis));
  for (const [a, b, g] of m.zwei) { const v = PA[a][b] = { ...PA[a][b] }, w = PA[b][a] = { ...PA[b][a] }; for (const i of frei) { v[i] = und(v[i], aus(frei.filter(j => g(feld(i), feld(j))))); w[i] = und(w[i], aus(frei.filter(j => g(feld(j), feld(i))))); } }
  return PA;
}
/* Belegungen, die zu den Hinweisen passen. regel: Genau eine Figur ist mit dem Gesuchten im Raum. voll: Alles wurde abgesucht */
function suche(f, { H, grenze = 2, regel = true, knoten = 60000 } = {}) {
  const m = modell(f, H), PA = paare(m), { E, q, zahl, L } = m, erg = []; let z = 0;
  const passt = C => {
    let u = NULL(); for (const c of C) { if (leer(c)) return false; u = oder(u, c); } for (const l of L) if (leer(und(u, l))) return false;
    for (const { r, d, S } of zahl) { let s = 0, v = 0; for (const e of S) { if (leer(ohne(C[e], r))) s++; if (!leer(und(C[e], r))) v++; } if (s > d || v < d) return false; }
    if (regel) { const g = zaehl(C[q]) === 1 && m.raum(liste(C[q])[0]); if (g) { let s = 0, v = 0; for (let e = 0; e < q; e++) { if (leer(ohne(C[e], g))) s++; if (!leer(und(C[e], g))) v++; } if (s > 1 || !v) return false; } }
    return true;
  };
  const geh = (C, rest) => {
    if (erg.length >= grenze || ++z > knoten) return; if (!rest.length) { erg.push(Object.fromEntries(E.map((id, i) => [id, m.feld(liste(C[i])[0])]))); return; }
    let e = rest[0], k = 99; for (const o of rest) { const a = zaehl(C[o]); if (a < k) { k = a; e = o; } } const weiter = rest.filter(o => o !== e);
    for (const i of liste(C[e])) { const N = [...C]; N[e] = aus([i]); for (const o of weiter) N[o] = und(C[o], PA[e][o][i]); if (passt(N)) geh(N, weiter); if (erg.length >= grenze || z > knoten) return; }
  };
  if (E.length === m.n && passt(m.kand)) geh(m.kand, E.map((_, i) => i));
  return { l: erg, voll: z <= knoten && erg.length < grenze };
}

/* ---------- Lösungsweg: immer das leichteste Vorgehen, wie ein Mensch mit Stift ----------
   1 Nur noch ein Feld passt · 2 Alle Felder einer Figur liegen in einer Reihe oder Spalte, oder dort kommt nur noch jemand infrage · 3 zwei Hinweise verbinden, Zahlen in Räumen · 4 zwei oder drei Figuren teilen sich Reihen · 5 die Regel „allein“ oder ausprobieren */
const STUFEN = ["", "Sehr leicht", "Leicht", "Mittel", "Schwer", "Knifflig"], FEIN = ["", "zum Einstieg", "zum Üben", "für Schnelle"];
/* Welche feinen Stufen es bei n × n Feldern gibt */
const feinFuer = (stufe, n) => stufe === 1 ? n < 5 ? [1, 2] : n < 6 ? [1, 2, 3] : n < 7 ? [2, 3] : [3] : stufe === 2 ? n < 8 ? [1, 2, 3] : [3] : [];
/* Hinweise, für die man nur in den Plan schauen muss, ohne an andere Figuren zu denken */
const EINFACH = new Set(["in", "auf", "neben", "reihe", "spalte", "ganzlinks", ...K.LAGE]);
/* Feine Stufe 1 bis 3 innerhalb von „Sehr leicht“ und „Leicht“.
   Sehr leicht: nur einfache Hinweise, und immer hat jemand nur noch ein Feld. Je mehr Figuren von Anfang an feststehen, desto leichter (die anderen brauchen schon eingetragene).
   Leicht: Dazu kommen ein oder zwei Hinweise mit „oder“ oder über andere Figuren (1), dann bis zu vier davon oder ein Schluss über eine ganze Reihe oder Spalte (2), dann höchstens drei solche Schlüsse oder ein ganz großer Plan (3). Was darüber hinausgeht, ist „Mittel“. */
function einstufen(f, H, stufe, S, anfang) {
  if (stufe > 2) return { stufe, fein: 0 };
  const n = f.karte.length, linien = S.filter(s => s.st === 2).length, spaeter = anfang.filter(z => z > 1);
  if (!linien && H.every(([id, h]) => id && EINFACH.has(h[0]))) return { stufe: 1, fein: n < 6 && spaeter.length < 2 && spaeter.every(z => z < 5) ? 1 : n < 7 && (n < 5 || spaeter.length * 2 <= anfang.length) ? 2 : 3 };
  const schwer = H.filter(([, h]) => !EINFACH.has(h[0])).length; return linien > 3 ? { stufe: 3, fein: 0 } : { stufe: 2, fein: n > 7 || linien > 1 || schwer > 4 ? 3 : linien || schwer > 2 ? 2 : 1 };
}
function weg(f, H = alleHinweise(f)) {
  const m = modell(f, H), anfang = m.kand.slice(0, -1).map(zaehl), PA = paare(m), { E, q, L, n } = m, C = m.kand.map(c => [...c]), da = E.map(() => false), S = []; let stufe = 1;
  const name = i => i === q ? "?" : f.wer[E[i]].n, linie = l => l < n ? `Reihe ${l + 1}` : `Spalte ${l - n + 1}`;
  const enger = (e, neu, st, t) => { if (gleich(neu, C[e])) return false; const raus = liste(ohne(C[e], neu)).map(m.feld); C[e] = neu; S.push({ st, wer: E[e], raus, text: t }); return true; };
  const eins = () => { for (let e = 0; e <= q; e++) if (!da[e] && zaehl(C[e]) === 1) { const i = liste(C[e])[0]; da[e] = true; for (let o = 0; o <= q; o++) if (o !== e) C[o] = und(C[o], PA[e][o][i]); S.push({ st: 1, wer: E[e], feld: m.feld(i), text: `Für ${name(e)} bleibt nur noch ein Feld.` }); return true; } };
  const zweit = () => { for (let l = 0; l < L.length; l++) for (let e = 0; e <= q; e++) if (!da[e] && leer(ohne(C[e], L[l]))) for (let o = 0; o <= q; o++) if (o !== e && enger(o, ohne(C[o], L[l]), 2, `${name(e)} ist sicher in ${linie(l)}. Für ${name(o)} fällt sie weg.`)) { for (let u = 0; u <= q; u++) if (u !== e) C[u] = ohne(C[u], L[l]); return true; }
    for (let l = 0; l < L.length; l++) { const w = []; for (let e = 0; e <= q; e++) if (!leer(und(C[e], L[l]))) w.push(e); if (w.length === 1 && !da[w[0]] && enger(w[0], und(C[w[0]], L[l]), 2, `In ${linie(l)} kann nur noch ${name(w[0])} sein.`)) return true; } };
  const dritt = () => {
    for (const [a, b] of m.zwei) for (const [s, o] of [[a, b], [b, a]]) { if (da[s]) continue; const neu = aus(liste(C[s]).filter(i => !leer(und(C[o], PA[s][o][i])))); if (enger(s, neu, 3, `${name(s)} und ${name(o)}: Einige Felder passen nicht zum gemeinsamen Hinweis.`)) return true; }
    for (const { r, d, S: W, raum } of m.zahl) { const s = W.filter(e => leer(ohne(C[e], r))), v = W.filter(e => !leer(und(C[e], r))), wo = f.raeume[raum].name;
      if (s.length === d) for (const e of v) if (!s.includes(e) && enger(e, ohne(C[e], r), 3, `${wo}: Dort sind schon alle gefunden, ${name(e)} war es nicht.`)) return true;
      if (v.length === d) for (const e of v) if (enger(e, und(C[e], r), 3, `${wo}: Nur wenn ${name(e)} dort war, stimmt die Zahl.`)) return true; }
  };
  const viert = () => { const U = E.map((_, i) => i).filter(e => !da[e]);
    for (const k of [2, 3]) { if (U.length <= k) continue; const wahl = (s, ab) => { if (s.length === k) { for (const o of [0, n]) { const l = []; for (let i = 0; i < n; i++) if (s.some(e => !leer(und(C[e], L[o + i])))) l.push(o + i); if (l.length !== k) continue; const z = l.reduce((a, i) => oder(a, L[i]), NULL());
        for (const e of U) if (!s.includes(e) && enger(e, ohne(C[e], z), 4, `${s.map(name).join(", ").replace(/, ([^,]*)$/, " und $1")} brauchen ${o ? "die Spalten" : "die Reihen"} ${l.map(i => i - o + 1).join(", ").replace(/, ([^,]*)$/, " und $1")}. Für ${name(e)} fallen sie weg.`)) return true; } return false; }
        for (let i = ab; i < U.length; i++) if (wahl([...s, U[i]], i + 1)) return true; return false; }; if (wahl([], 0)) return true; } };
  const regel = () => { const raeume = Object.values(m.R), ok = raeume.filter(r => { let s = 0, v = 0; for (let e = 0; e < q; e++) { if (leer(ohne(C[e], r))) s++; if (!leer(und(C[e], r))) v++; } return s <= 1 && v >= 1; });
    if (!da[q] && enger(q, und(C[q], ok.reduce(oder, NULL())), 5, "Das ? kann nur in einem Raum sein, in dem genau eine Figur war.")) return true;
    if (da[q] || raeume.some(r => leer(ohne(C[q], r)))) { const r = raeume.find(r => leer(ohne(C[q], r))), s = []; for (let e = 0; e < q; e++) if (leer(ohne(C[e], r))) s.push(e); if (s.length === 1) for (let e = 0; e < q; e++) if (e !== s[0] && enger(e, ohne(C[e], r), 5, `Beim ? war nur eine Figur, also nicht ${name(e)}.`)) return true; } };
  /* ausprobieren: Ein Feld annehmen und mit den Schritten 1 und 2 weiterdenken, bis sich etwas widerspricht */
  const probe = () => { const U = E.map((_, i) => i).filter(e => !da[e]).sort((a, b) => zaehl(C[a]) - zaehl(C[b]));
    for (const e of U) for (const i of liste(C[e])) { const N = C.map(c => c), w = da.slice(); N[e] = aus([i]); let bruch = false, los = true;
      while (los && !bruch) { los = false; for (let a = 0; a <= q && !bruch; a++) if (!w[a] && zaehl(N[a]) === 1) { const j = liste(N[a])[0]; w[a] = true; los = true; for (let o = 0; o <= q; o++) if (o !== a && leer(N[o] = und(N[o], PA[a][o][j]))) bruch = true; } if (!bruch) { const u = N.reduce(oder, NULL()); if (L.some(l => leer(und(u, l)))) bruch = true; } }
      if (bruch) { const [x, y] = xy(m.feld(i)); return enger(e, ohne(C[e], aus([i])), 5, `Ausprobieren: Wäre ${name(e)} in Reihe ${y + 1}, Spalte ${x + 1}, bliebe für jemanden kein Feld.`); } } };
  while (!da.every(Boolean)) {
    if (C.some(leer)) return { stufe: 0, schritte: S, fertig: false };
    const ok = eins() || zweit() || dritt() || viert() || regel() || probe(); if (!ok || S.length > 400) return { stufe: 5, schritte: S, fertig: false }; stufe = Math.max(stufe, S[S.length - 1].st);
  }
  const folge = S.filter(s => s.feld).map(s => s.wer); return { ...einstufen(f, H, stufe, S, anfang), schritte: S, fertig: true, zuletzt: folge[folge.length - 1] };
}

/* ---------- Wer war es? ---------- */
function taeter(f, s = f.loesung) { if (!s["?"]) return []; const p = K.plan(fuerKern(f)), k = v => Array.isArray(v) ? key(v) : v, r = p.raum[k(s["?"])]; return f.personen.filter(id => s[id] && p.raum[k(s[id])] === r); }

/* ---------- Befund: alles, was nicht stimmt ----------
   { art: "fehler" | "achtung" | "tipp", wo: Schritt 0 bis 3, text, felder: [Feld …], wer, tun: [Beschriftung, Aktion] } */
const und_ = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " und " + l[l.length - 1];
function teileVon(f, r) { const n = f.karte.length, offen = new Set(); f.karte.forEach((z, y) => [...z].forEach((k, x) => k === r && offen.add(x + "," + y))); let t = 0; while (offen.size) { t++; const st = [[...offen][0]]; offen.delete(st[0]); while (st.length) { const [x, y] = xy(st.pop()); for (const k of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].map(key)) if (offen.delete(k)) st.push(k); } } return t; }
function befund(f) {
  const B = [], n = f.karte.length, p = K.plan(fuerKern(f)), dazu = (art, wo, text, o = {}) => B.push({ art, wo, text, ...o }), R = raeumeDa(f), was = f.der ? klein(f.der) : "das Gesuchte", nm = id => id === "?" ? was : f.wer[id].n;
  /* Räume */
  if (R.length < 2) dazu("fehler", 0, "Das Rätsel braucht mindestens zwei Räume.");
  for (let i = 0; i < n; i++) for (const [w, a] of [["Reihe", 1], ["Spalte", 0]]) if (!p.frei.some(k => xy(k)[a] === i)) dazu("fehler", 0, `In ${w} ${i + 1} ist kein Platz für eine Figur.`, { felder: Array.from({ length: n }, (_, j) => a ? j + "," + i : i + "," + j) });
  const namen = {}; for (const r of R) (namen[f.raeume[r].name.trim().toLowerCase()] ||= []).push(r);
  for (const l of Object.values(namen)) if (l.length > 1) dazu("fehler", 0, `Zwei Räume heißen „${f.raeume[l[0]].name}“. Gib einem einen anderen Namen.`);
  for (const r of R) { if (!f.raeume[r].name.trim()) dazu("fehler", 0, "Ein Raum hat noch keinen Namen."); if (teileVon(f, r) > 1) dazu("achtung", 0, `„${f.raeume[r].name}“ besteht aus getrennten Teilen. Das verwirrt beim Lösen.`, { felder: Object.keys(p.raum).filter(k => p.raum[k] === r) }); }
  /* Gegenstände */
  const belegt = {}; for (const d of f.dinge) { const z = zellen(d), wo = new Set(z.map(k => p.raum[k])), name = M[d[0]].n; if (wo.has(undefined)) dazu("fehler", 1, `${name}: steht außerhalb des Plans.`, { felder: z }); else if (wo.size > 1) dazu("fehler", 1, `${name}: steht in zwei Räumen gleichzeitig.`, { felder: z }); if (z.some(k => belegt[k])) dazu("fehler", 1, `${name}: Hier steht schon etwas.`, { felder: z }); z.forEach(k => { belegt[k] = 1; }); }
  /* Figuren */
  const P = [...f.personen, "?"], ort = {}, offen = P.filter(id => !f.loesung[id]); let steht = !offen.length;
  if (f.personen.length !== n - 1) { steht = false; dazu("fehler", 2, `Ein Plan mit ${n} × ${n} Feldern braucht ${n - 1} Figuren, es sind ${f.personen.length}.`); }
  if (offen.length) dazu("fehler", 2, offen.length === P.length ? "Es ist noch niemand aufgestellt." : `Noch nicht aufgestellt: ${und_(offen.map(nm))}.`);
  for (const id of P) if (f.loesung[id]) { const k = key(f.loesung[id]); ort[id] = k; if (!p.raum[k]) { steht = false; dazu("fehler", 2, `${gross(nm(id))} steht außerhalb des Plans.`, { felder: [k], wer: id }); } else if (!p.frei.includes(k)) { steht = false; dazu("fehler", 2, `${gross(nm(id))} steht auf einem belegten Feld (${M[p.ding[k].name].n}).`, { felder: [k], wer: id }); } }
  P.forEach((a, i) => { for (const b of P.slice(i + 1)) if (ort[a] && ort[b]) { const [x, y] = xy(ort[a]), [u, v] = xy(ort[b]); if (x === u || y === v) { steht = false; dazu("fehler", 2, `${gross(nm(a))} und ${nm(b)} stehen in derselben ${y === v ? "Reihe" : "Spalte"}.`, { felder: [ort[a], ort[b]] }); } } });
  const bu = {}; for (const id of f.personen) (bu[buchstabe(f, id)] ||= []).push(f.wer[id].n);
  for (const [b, l] of Object.entries(bu)) if (!b.trim()) dazu("fehler", 2, "Eine Figur hat noch keinen Namen."); else if (l.length > 1) dazu("fehler", 2, `${und_(l)} beginnen beide mit ${b}. Jede Figur braucht einen eigenen Buchstaben.`);
  if (f.personen.length && !Object.keys(bu).sort().every((b, i) => b === "ABCDEFGHIJ"[i])) dazu("tipp", 2, "Wie im Original wäre es, wenn die Namen der Reihe nach mit A, B, C und so weiter beginnen.", { tun: ["Namen anpassen", "namenAbA"] });
  let wer = [];
  if (steht) { wer = taeter(f); const r = p.raum[ort["?"]], felder = Object.keys(p.raum).filter(k => p.raum[k] === r); if (wer.length !== 1) { dazu("fehler", 2, wer.length ? `${und_(wer.map(nm))} sind beide mit ${dem(f)} ${f.raeume[r].in}. Es darf nur eine Figur sein, sonst steht nicht fest, wer es war.`.replace(" beide", wer.length > 2 ? " alle" : " beide") : `${gross(f.raeume[r].in)} ist niemand außer ${dem(f)}. Genau eine Figur muss dort sein, sie war es.`, { felder }); steht = false; }
    else { const z = zahlen(f); if (Object.values(z).filter(v => v === 1).length < 2) dazu("tipp", 2, `Nur in einem Raum ist jemand allein. Dann lässt sich leicht erraten, wer es war.`); } }
  /* Hinweise */
  let mehrdeutig = null, L = null, W = null; const fraglich = [], stand = {};
  for (const id of [...f.personen, null]) (id ? f.hinweise[id] || [] : f.spuren || []).forEach((e, i) => { const s = stand[(id || "") + ":" + i] = { id, i }, t = ohneB(text(f, id, e));
    if (e.nur) s.art = "nur"; else if (!e.h) { s.art = "unklar"; fraglich.push(s); dazu("achtung", 3, `Nicht verstanden: „${t}“ Wähle aus, was der Satz bedeutet, sonst kann er nicht geprüft werden.`, { wer: id }); }
    else if (!gueltig(f, e.h)) { s.art = "falsch"; dazu("fehler", 3, `„${t}“ bezieht sich auf etwas, das es im Plan nicht mehr gibt.`, { wer: id }); }
    else { const w = wahr(f, id, e.h, p); s.art = w === true ? "gut" : w === false ? "falsch" : "offen"; if (w === false) dazu("fehler", 3, `Stimmt nicht: „${t}“`, { wer: id, felder: id && ort[id] ? [ort[id]] : [] }); } });
  const ohneH = f.personen.filter(id => !(f.hinweise[id] || []).some(e => e.h || e.t));
  if (ohneH.length && steht) dazu("achtung", 3, ohneH.length === f.personen.length ? "Es gibt noch keine Hinweise." : `Noch ohne Hinweis: ${und_(ohneH.map(nm))}.`);
  const falsch = Object.values(stand).some(s => s.art === "falsch");
  if (steht && !falsch && !B.some(b => b.art === "fehler")) {
    const H = alleHinweise(f), erg = suche(f, { H, grenze: 400, knoten: 40000 }); L = erg;
    if (erg.voll && erg.l.length === 1) {
      W = weg(f, H);
      const ueber = []; if (W.fertig) { for (const s of Object.values(stand)) if (s.art === "gut") { const e = (s.id ? f.hinweise[s.id] : f.spuren)[s.i], o = H.filter(([, h]) => h !== e.h), q = suche(f, { H: o, grenze: 2 }); if (q.voll && q.l.length === 1) { s.ueber = true; ueber.push(s); } }
        if (ueber.length) dazu("tipp", 3, ueber.length === 1 ? "Ein Hinweis ist nicht nötig, das Rätsel geht auch ohne ihn auf." : `${ueber.length} Hinweise sind einzeln nicht nötig. Das macht das Rätsel leichter.`); }
      if (W.fertig && W.zuletzt !== "?" && W.stufe < 5) dazu("tipp", 3, `Wo ${was} war, steht schon fest, bevor alle Figuren gefunden sind.`);
    } else if (erg.l.length) { const an = erg.l.filter(s => P.some(id => s[id] !== ort[id])); mehrdeutig = { n: erg.l.length, viele: !erg.voll, l: an, wer: P.filter(id => an.some(s => s[id] !== ort[id])) };
      dazu("fehler", 3, `Es gibt ${erg.voll ? erg.l.length : erg.l.length < 2 ? "wahrscheinlich viele" : "sehr viele"} Lösungen. Nicht eindeutig: ${mehrdeutig.wer.length > 5 ? "fast alle" : und_(mehrdeutig.wer.map(nm))}.`, { mehrdeutig: true, tun: ["Hinweise ergänzen", "ergaenzen"] }); }
    else if (erg.voll) dazu("fehler", 3, "Die Hinweise widersprechen sich, es gibt keine Lösung."); else dazu("achtung", 3, "Es gibt noch zu wenige Hinweise, um alles durchzurechnen.", { tun: ["Hinweise ergänzen", "ergaenzen"] });
  }
  const rang = { fehler: 0, achtung: 1, tipp: 2 }; B.sort((a, b) => rang[a.art] - rang[b.art] || a.wo - b.wo);
  return { liste: B, stand, steht, taeter: wer.length === 1 ? wer[0] : null, eindeutig: !!(L && L.voll && L.l.length === 1), mehrdeutig, weg: W, fertig: !!(L && L.voll && L.l.length === 1) && !B.some(b => b.art !== "tipp") };
}
const gross = t => t ? t[0].toUpperCase() + t.slice(1) : t, klein = t => /^(D(er|ie|as)|Ein|Eine) /.test(t) ? t[0].toLowerCase() + t.slice(1) : t, ohneB = t => t.replace(/<\/?b>/g, ""), dem = f => f.dem || "dem Gesuchten";
const buchstabe = (f, id) => id === "?" ? "?" : (String(f.wer[id]?.n || "").trim()[0] || " ").toUpperCase();

/* ---------- Vorschläge ---------- */
const wuerfeln = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Hinweise, die am meisten falsche Lösungen ausschließen: [{ id, h, weg: Anteil }] */
function hilft(f, falsche, max = 4) {
  const p = K.plan(fuerKern(f)), l = []; if (!falsche.length) return l;
  for (const id of f.personen) for (const h of wahre(f, id)) { if ((f.hinweise[id] || []).some(e => JSON.stringify(e.h) === JSON.stringify(h))) continue;
    let w = 0; for (const s of falsche) { const g = { ...f, loesung: Object.fromEntries(Object.entries(s).map(([k, v]) => [k, xy(v)])) }; if (wahr(g, id, h, p) === false) w++; } if (w) l.push({ id, h, weg: w / falsche.length }); }
  l.sort((a, b) => b.weg - a.weg || (f.hinweise[a.id]?.length || 0) - (f.hinweise[b.id]?.length || 0)); const da = new Set();
  return l.filter(e => { const k = e.id + GRUPPE[e.h[0]]; if (da.has(k)) return false; da.add(k); return true; }).slice(0, max);
}
/* welche Arten je Stufe vorkommen; die Zahl ist das Gewicht beim Ziehen */
const ARTEN = {
  1: { in: 4, auf: 5, neben: 4, reihe: 2, spalte: 2 },
  2: { in: 4, auf: 4, neben: 4, reihe: 1, spalte: 1, in2: 3, mit: 2, ganzlinks: 1 },
  3: { in: 2, auf: 2, neben: 3, in2: 3, mit: 2, ohne: 1, allein: 2, oben: 2, unten: 2, links: 2, rechts: 2, reihen: 3, spalten: 3 },
  4: { neben: 2, in2: 3, nichtin: 1, mit: 2, ohne: 2, allein: 2, oben: 2, unten: 2, links: 2, rechts: 2, reihen: 3, spalten: 3, nur: 1, reihemit: 2, ohnewand: 2 },
  5: { in2: 2, nichtin: 2, nichtneben: 2, mit: 2, ohne: 2, oben: 3, unten: 3, links: 3, rechts: 3, reihen: 3, spalten: 3, reihemit: 2, ohnewand: 2 },
};
/* „Sehr leicht“ und „Leicht“: Die Figuren kommen in einer gedachten Reihenfolge dran, und jede bekommt Hinweise, nach denen für sie nur noch ein Feld bleibt.
   So entsteht immer ein Rätsel, das sich Schritt für Schritt ohne Raten löst. Nur für „Leicht“ bleibt bei ein oder zwei Figuren zuerst mehr als ein Feld offen. */
const LEICHT = { 1: { in: 4, auf: 5, neben: 5, reihe: 1.2, spalte: 1.2, ganzlinks: 1 }, 2: { in: 3, auf: 4, neben: 4, reihe: .7, spalte: .7, ganzlinks: 1, in2: 4, mit: 3, ohne: .7, links: 1, rechts: 1, oben: 1, unten: 1, reihen: 1.2, spalten: 1.2 } };
/* Lagewörter kommen nur vor, wenn sie eingeschaltet sind. Dann sollen sie überwiegen und sich abwechseln */
const NAH = { linksneben: 5, rechtsneben: 5, ueber: 5, unter: 5, zwischen: 9, ganz: 1.6, aussen: .8, innen: .8 };
/* Bei den üblichen Wörtern sind „hinter“ und „vor“ zusammen etwa so häufig wie „neben“ */
function gewichte(f, basis) { const an = new Set(K.an(f)), ueblich = an.size === K.UEBLICH.an.length && K.UEBLICH.an.every(k => an.has(k)), nah = ueblich ? { ueber: (basis.neben || 0) / 2, unter: (basis.neben || 0) / 2 } : NAH, lage = [...an].filter(k => K.LAGE.has(k)).length, g = {}; for (const [k, v] of Object.entries({ ...basis, ...nah })) if (an.has(k) && v) g[k] = lage > 2 && /^(in|auf|neben)$/.test(k) ? v * .5 : v; return g; }
const flachDing = f => new Set(f.dinge.filter(d => M[d[0]].flach).map(d => art(d[0])));   // „unter einer Pfütze“ klingt falsch, „vor einer Pfütze“ nicht
/* Unter diesen Dingen kann man wirklich sein („unter einem Sonnenschirm“, „unter einem Tisch“). Im Plan ist das Feld darunter gemeint, das wäre für Kinder zweideutig */
const DARUNTER = /tisch|stuhl|hocker|bank|bett|liege|koje|matte$|baum|tanne|palme|staude|farn|pilz|schirm|lampe|laterne|scheinwerfer|dusche|schaukel|geruest|trampolin|rutsche|bruecke|tunnel|leiter|wolke|mond|stern|korb$|tor$|stand$|waeschestaender|vogelhaus|zooturm|decke$|deckenhoehle|haengesessel|sessellift/;
const klingt = (f, h, flach) => !(h[0] === "unter" && DARUNTER.test(h[1]) && /^unter\b/.test(K.wort(f, "unter"))) && !((h[0] === "ueber" || h[0] === "unter") && flach.has(h[1]) && !/^(hinter|vor|oberhalb|unterhalb)\b/.test(K.wort(f, h[0])));
const NEBEN = /^(neben|linksneben|rechtsneben)$/, schonGesagt = (l, id, h) => l.some(x => x[0] === id && NEBEN.test(h[0]) && NEBEN.test(x[1][0]) && x[1][1] === h[1] && (h[0] === "neben" || x[1][0] === "neben"));   // „links neben dem Stuhl“ und „neben dem Stuhl“ ist zweimal dasselbe
const ABSTAND = /^(reihen|spalten)$/, LINIE = /^(reihen?|spalten?|ganz|aussen|innen)$/, erstOrt = l => l.sort((a, b) => LINIE.test(a.h[0]) - LINIE.test(b.h[0]));   // Reihe und Spalte zusammen wäre nur Abzählen
const sitztNicht = (f, id, h) => (h[0] === "auf" || h[0] === "ganzlinks") && (f.wer[id].wie || KL[f.wer[id].b] || {}).kl === "rolli2" && K.DING[h[1]][0] !== "war";   // im Rollstuhl sitzt man nicht auf Stühlen
function leicht(f, stufe, fein, { behalten = true, zeit = 1500 } = {}) {
  const t0 = Date.now(), n = f.karte.length, p = K.plan(fuerKern(f)), gew = gewichte(f, LEICHT[stufe]), flach = flachDing(f), ort = Object.fromEntries([...f.personen, "?"].map(id => [id, key(f.loesung[id])])), gleichH = (a, b) => JSON.stringify(a) === JSON.stringify(b), alt = {}, eins = {}, zwei = {};
  const passt = (h, k) => K.EINS[h[0]](p, k, ...h.slice(1));
  for (const id of f.personen) {
    alt[id] = behalten ? (f.hinweise[id] || []).filter(e => e.h ? wahr(f, id, e.h) === true : e.nur || e.t) : []; const alte = alt[id].filter(e => e.h).map(e => e.h), l = wahre(f, id).filter(h => gew[h[0]] && !(ABSTAND.test(h[0]) && Math.abs(h[2]) > 2) && !sitztNicht(f, id, h) && klingt(f, h, flach) && !alte.some(a => gleichH(a, h)));
    const start = p.frei.filter(k => alte.every(h => !K.EINS[h[0]] || passt(h, k)));
    eins[id] = l.filter(h => K.EINS[h[0]]).map(h => ({ h, k: start.filter(k => passt(h, k)) })); eins[id].start = start; zwei[id] = l.filter(h => K.ZWEI[h[0]]);
  }
  const fest = [...(f.spuren || []).filter(e => e.h && gueltig(f, e.h)).map(e => [null, e.h]), ...(f.schilder ? Object.entries(zahlen(f)).map(([r, z]) => [null, ["zahl", r, z]]) : []), ...f.personen.flatMap(id => alt[id].filter(e => e.h).map(e => [id, e.h]))];
  const anteil = fein === 1 ? .15 : fein === 2 ? .45 : .8, m = f.personen.length; let best = null, treffer = 0;
  for (let t = 0; t < 4000 && Date.now() - t0 < (best && !best.fern ? zeit : zeit * 2.5); t++) {
    const folge = wuerfeln(f.personen), art = {}, was = {}, neu = [], offen = new Set(stufe === 2 && fein > 1 ? folge.slice(0, fein - 1 + Math.floor(Math.random() * 2)) : []), rx = new Set(), ry = new Set(), da = []; let ok = true;
    const nimm = (id, l) => { let s = 0; const g = l.map(q => { let w = 1; for (const h of q) w *= gew[h[0]] * (EINFACH.has(h[0]) || neu.filter(x => !EINFACH.has(x[1][0])).length < fein * 2 ? 1 : .05) / (1 + 1.6 * (art[h[0]] || 0)) / (1 + 2 * (was[h[1]] || 0)); s += w; return w; }); let z = Math.random() * s, i = 0; while (i < l.length - 1 && (z -= g[i]) > 0) i++; for (const h of l[i]) { art[h[0]] = (art[h[0]] || 0) + 1; if (typeof h[1] === "string") was[h[1]] = (was[h[1]] || 0) + 1; neu.push([id, h]); } };
    for (const id of folge) {
      const frei = k => { const [x, y] = xy(k); return !rx.has(x) && !ry.has(y); }, warten = Math.random() < anteil, start = eins[id].start.filter(frei), L = [...eins[id].map(e => ({ h: e.h, k: e.k.filter(frei), alle: e.k.length })), ...zwei[id].filter(h => da.includes(h[1])).map(h => ({ h, k: start.filter(k => K.ZWEI[h[0]](p, k, ort[h[1]], h[2])), alle: 9 }))];
      const ziel = offen.has(id) ? k => k > 1 && k < 4 : k => k === 1, gut = L.filter(e => ziel(e.k.length)), sofort = gut.filter(e => e.alle === 1), spaeter = gut.filter(e => e.alle > 1 && (e.alle < 7 || n > 6)), erst = warten ? spaeter : sofort, sonst = warten ? sofort : spaeter;
      if (alt[id].some(e => e.h) && start.length === 1); else if (erst.length) nimm(id, erst.map(e => [e.h])); else {
        const paar = []; if (!offen.has(id) && (sonst.length < 2 || Math.random() < .5)) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (a.h[0] === b.h[0] && a.h[0] !== "neben" || LINIE.test(a.h[0]) && LINIE.test(b.h[0]) || a.k.length < 2 || b.k.length < 2 || a.k.length * b.k.length > 60) continue; if (a.k.filter(k => b.k.includes(k)).length === 1) paar.push([a.h, b.h]); }
        if (paar.length && (!sonst.length || Math.random() < .5)) nimm(id, paar); else if (sonst.length) nimm(id, sonst.map(e => [e.h])); else { ok = false; break; }
      }
      const [x, y] = xy(ort[id]); rx.add(x); ry.add(y); da.push(id);
    }
    if (!ok) continue; const W = weg(f, [...fest, ...neu]); if (!W.fertig) continue;
    const fern = Math.abs(W.stufe * 3 + (W.fein || 2) - stufe * 3 - fein), note = fern * 5 + (W.zuletzt === "?" ? 0 : 3) + (neu.length - m) * .8 - Object.keys(art).length * .7 + Math.max(0, ...Object.values(was)) * .5;
    if (!best || note < best.note) best = { note, neu, fern, stufe: W.stufe, fein: W.fein }; if (!fern && ++treffer > 40) break;
  }
  if (!best) return null; const e = {}; for (const id of f.personen) e[id] = [...alt[id], ...erstOrt(best.neu.filter(x => x[0] === id).map(x => ({ h: x[1] })))]; return { hinweise: e, stufe: best.stufe, fein: best.fein, genau: !best.fern };
}
/* Hinweise so ergänzen, dass es genau eine Lösung gibt. behalten: vorhandene Hinweise bleiben. Liefert neue hinweise oder null */
function ergaenze(f, stufe = 2, { behalten = true, zeit = 1500, fein = 2 } = {}) {
  if (stufe < 3) { const l = leicht(f, stufe, fein, { behalten, zeit }); if (l) return l; }
  const t0 = Date.now(), gew = gewichte(f, ARTEN[stufe]), flach = flachDing(f), taet = taeter(f)[0], alt = {}, alle = {};
  for (const id of f.personen) { alt[id] = behalten ? (f.hinweise[id] || []).filter(e => e.h ? wahr(f, id, e.h) === true : e.nur || e.t) : []; alle[id] = wahre(f, id).filter(h => gew[h[0]] && klingt(f, h, flach) && !(h[0] === "allein" && id === taet) && !alt[id].some(e => JSON.stringify(e.h) === JSON.stringify(h))); }
  const zieh = id => { const l = alle[id], art = [...new Set(l.map(h => h[0]))]; if (!l.length) return null; let s = Math.random() * art.reduce((a, k) => a + gew[k], 0), k = art[0]; for (const q of art) { s -= gew[q]; if (s <= 0) { k = q; break; } } const g = l.filter(h => h[0] === k); return g[Math.floor(Math.random() * g.length)]; };
  const fest = [...(f.spuren || []).filter(e => e.h && gueltig(f, e.h)).map(e => [null, e.h]), ...(f.schilder ? Object.entries(zahlen(f)).map(([r, z]) => [null, ["zahl", r, z]]) : []), ...f.personen.flatMap(id => alt[id].filter(e => e.h).map(e => [id, e.h]))];
  let best = null; const eindeutig = H => { const e = suche(f, { H, grenze: 2, knoten: 6000 }); return e.voll && e.l.length === 1; }, p = K.plan(fuerKern(f)), ort = Object.fromEntries([...f.personen, "?"].map(id => [id, key(f.loesung[id])])), gleichH = (a, b) => JSON.stringify(a) === JSON.stringify(b), max = stufe > 3 ? 3 : 2;
  /* der wirksamste von einigen gezogenen Hinweisen: schließt möglichst viele der falschen Lösungen aus */
  const bester = (falsche, neu) => {
    const w = falsche.map(s => ({ ...f, loesung: Object.fromEntries(Object.entries(s).map(([k, v]) => [k, xy(v)])) })), wackel = f.personen.filter(id => falsche.some(s => s[id] !== ort[id])), hat = id => neu.concat(fest).filter(x => x[0] === id).length; let top = null;
    for (const alles of [false, true]) { for (const id of wackel) { const n = hat(id); if (n >= max && !alles) continue; const l = alles ? wahre(f, id).filter(h => !(h[0] === "allein" && id === taet)) : alle[id]; for (let i = 0; i < (alles ? l.length : 14) && l.length; i++) { const h = alles ? l[i] : zieh(id); if (schonGesagt(neu, id, h) || neu.some(x => x[0] === id && gleichH(x[1], h))) continue; let z = 0; for (const g of w) if (wahr(g, id, h, p) === false) z++; const note = z / w.length - n * .22 + Math.random() * .25; if (z && (!top || note > top.note)) top = { note, id, h }; } } if (top) return top; }
    return null;
  };
  for (let t = 0; t < 400 && (Date.now() - t0 < zeit || (!best || Math.abs(best.stufe - stufe) > 1) && Date.now() - t0 < zeit * 3); t++) {
    let neu = []; for (const id of wuerfeln(f.personen)) if (!alt[id].some(e => e.h)) { const h = zieh(id); if (h) neu.push([id, h]); }
    let ok = false;
    for (let i = 0; i < f.personen.length * 3; i++) { const e = suche(f, { H: [...fest, ...neu], grenze: 24, knoten: 4000 }), falsche = e.l.filter(s => f.personen.some(id => s[id] !== ort[id]) || s["?"] !== ort["?"]); if (!falsche.length) { ok = e.voll; if (ok) break; }
      const h = falsche.length ? bester(falsche, neu) : null; if (h) neu.push([h.id, h.h]); else { const id = wuerfeln(f.personen).find(id => alle[id].length), g = id && zieh(id); if (!g) break; if (!neu.some(x => x[0] === id && gleichH(x[1], g))) neu.push([id, g]); } }
    if (!ok) continue;
    for (const x of wuerfeln(neu)) { if (!alt[x[0]].length && neu.filter(y => y[0] === x[0]).length < 2) continue; const o = neu.filter(y => y !== x); if (eindeutig([...fest, ...o])) neu = o; }
    let W = weg(f, [...fest, ...neu]);
    /* zu schwer geraten: einzelne Hinweise dazugeben, bis die Stufe passt */
    if (W.stufe > stufe || !W.fertig) { let dazu = neu, V = W; for (let i = 0; i < 5 && (V.stufe > stufe || !V.fertig) && Date.now() - t0 < zeit * 3; i++) { const id = wuerfeln(f.personen).sort((a, b) => dazu.filter(x => x[0] === a).length + alt[a].length - dazu.filter(x => x[0] === b).length - alt[b].length)[0], g = zieh(id); if (!g || schonGesagt(dazu, id, g) || dazu.some(x => x[0] === id && gleichH(x[1], g))) continue; dazu = [...dazu, [id, g]]; V = weg(f, [...fest, ...dazu]); } if (V.fertig && V.stufe >= stufe && (!W.fertig || V.stufe < W.stufe)) { neu = dazu; W = V; } }
    const arten = new Set(neu.map(x => x[1][0])).size, viele = f.personen.reduce((a, id) => a + Math.max(0, neu.filter(x => x[0] === id).length + alt[id].length - 2), 0), note = (W.fertig ? 0 : 6) + Math.abs(W.stufe - stufe) * 4 + (W.zuletzt === "?" ? 0 : 1.5) + neu.length * .5 + viele * 2 - arten;
    if (!best || note < best.note) best = { note, neu, stufe: W.stufe, fein: W.fein }; if (best.stufe === stufe && t > 25) break;
  }
  if (!best) return null; const e = {}; for (const id of f.personen) e[id] = [...alt[id], ...best.neu.filter(x => x[0] === id).map(x => ({ h: x[1] }))]; return { hinweise: e, stufe: best.stufe, fein: best.fein, genau: best.stufe === stufe && (stufe > 2 || best.fein === fein) };
}
/* Figuren zufällig aufstellen: jede Reihe und Spalte einmal, eine Figur allein mit dem Gesuchten, nach Möglichkeit noch jemand anders allein. fest: Figuren, die stehen bleiben */
function aufstellen(f, wunsch = null) {
  const p = K.plan(fuerKern(f)), n = p.n, P = [...f.personen, "?"]; if (P.length !== n) return null; let ersatz = null;
  for (let t = 0; t < 6000; t++) { const s = wuerfeln([...Array(n).keys()]), felder = s.map((x, y) => x + "," + y); if (!felder.every(k => p.frei.includes(k))) continue; const w = wuerfeln(P), l = Object.fromEntries(w.map((id, i) => [id, xy(felder[i])])), g = { ...f, loesung: l }, T = taeter(g); if (T.length !== 1 || (wunsch && T[0] !== wunsch)) continue; ersatz ||= l; if (Object.values(zahlen(g)).filter(v => v === 1).length > 1) return l; }
  return ersatz;
}
const Pruefen = { M, art, breite, hoehe, zellen, xy, key, raeumeDa, zahlen, satz, text, wahr, gueltig, moegliche, wahre, wahreSpuren, spurenMoeglich, verstehe, suche, weg, taeter, befund, hilft, ergaenze, aufstellen, buchstabe, kind, plan: f => K.plan(fuerKern(f)), GRUPPE, GRUPPEN, STUFEN, FEIN, feinFuer, alleHinweise, DING: K.DING, KERN: K, dem, klein, gross, und: und_ };
if (typeof window !== "undefined") window.KrimiPruefen = Pruefen; if (typeof module !== "undefined") module.exports = Pruefen;
})();

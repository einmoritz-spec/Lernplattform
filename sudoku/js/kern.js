/* Sudoku-Kern: Regeln, Prüfen und Lösen wie ein Mensch (4 × 4, 6 × 6 und 9 × 9). Läuft im Browser (window.SudokuKern) und in Node (tools/).
   Ein Rätsel ist eine Liste von n·n Zahlen, 0 = leer. Kandidaten sind Bitmuster (Bit z-1 = Zahl z).
   schritt() sucht den einfachsten nächsten Schluss. Ein Schritt beschreibt sich selbst, damit js/tipp.js ihn erklären und zeigen kann:
     t        Vorgehen (siehe TECHNIK)          setzen   [Feld, Zahl] oder null       weg     [[Feld, Zahl], …] fallen weg
     z        Zahlen des Musters                muster   [[Feld, Zahl], …] tragen den Schluss
     einheit  Zeilen, Spalten, Blöcke dazu      fehlt    [[Feld, Zahl], …]: Der Schluss gilt nur, weil diese Möglichkeiten schon weg sind */
(function (raum, bauen) { if (typeof module === "object" && module.exports) module.exports = bauen(); else raum.SudokuKern = bauen(); })(typeof self !== "undefined" ? self : this, () => {
"use strict";

const BLOCK = { 4: [2, 2], 6: [2, 3], 9: [3, 3] };   // Zeilen und Spalten je Block

/* Vorgehen, vom einfachsten zum schwersten. Die Stufe eines Rätsels ist die seines schwersten nötigen Vorgehens */
const TECHNIK = {
  voll: { stufe: 1, name: "Letztes freies Feld" },
  platzBlock: { stufe: 1, name: "Nur ein Platz im Block" },
  platzReihe: { stufe: 2, name: "Nur ein Platz in der Reihe" },
  einzige: { stufe: 2, name: "Nur eine Zahl möglich" },
  blockReihe: { stufe: 3, name: "Block und Reihe" },
  paar: { stufe: 3, name: "Zahlenpaar" },
  paarVersteckt: { stufe: 3, name: "Verstecktes Paar" },
  drilling: { stufe: 4, name: "Zahlendrilling" },
  xwing: { stufe: 4, name: "X-Wing" },
  drillingVersteckt: { stufe: 4, name: "Versteckter Drilling" },
  vierling: { stufe: 4, name: "Zahlenvierling" },
  xywing: { stufe: 5, name: "XY-Wing" },
  xyzwing: { stufe: 5, name: "XYZ-Wing" },
  schwertfisch: { stufe: 5, name: "Schwertfisch" },
  ketteKurz: { stufe: 5, name: "Kurze Kette" },
  kette: { stufe: 6, name: "Kette" },
};

const zaehle = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const erste = m => 32 - Math.clz32(m & -m);                       // kleinste Zahl im Bitmuster
const zahlen = m => { const l = []; while (m) { l.push(erste(m)); m &= m - 1; } return l; };
const bit = z => 1 << (z - 1);

/* alle Auswahlen von k Einträgen */
function* auswahl(l, k, ab = 0, da = []) {
  if (da.length === k) { yield da; return; }
  for (let i = ab; i <= l.length - (k - da.length); i++) yield* auswahl(l, k, i + 1, [...da, l[i]]);
}

/* ---------- Aufbau je Größe ---------- */
const GITTER = {};
function gitter(n) {
  if (GITTER[n]) return GITTER[n];
  const [bh, bb] = BLOCK[n], zeile = i => Math.floor(i / n), spalte = i => i % n, block = i => Math.floor(zeile(i) / bh) * (n / bb) + Math.floor(spalte(i) / bb);
  const felder = [...Array(n * n).keys()], k = [...Array(n).keys()];
  const einheiten = [...k.map(q => ({ art: "zeile", nr: q, f: felder.filter(i => zeile(i) === q) })), ...k.map(q => ({ art: "spalte", nr: q, f: felder.filter(i => spalte(i) === q) })), ...k.map(q => ({ art: "block", nr: q, f: felder.filter(i => block(i) === q) }))];
  const von = felder.map(i => einheiten.filter(u => u.f.includes(i)));
  const nachbarn = felder.map(i => [...new Set(von[i].flatMap(u => u.f))].filter(j => j !== i));
  const sieht = felder.map(i => { const s = new Uint8Array(n * n); for (const j of nachbarn[i]) s[j] = 1; return s; });
  return GITTER[n] = { n, bh, bb, zeile, spalte, block, felder, einheiten, reihen: einheiten.slice(0, 2 * n), bloecke: einheiten.slice(2 * n), von, nachbarn, sieht, alle: (1 << n) - 1 };
}
const groesse = f => ({ 16: 4, 36: 6, 81: 9 })[f.length];

function kandidaten(f) {
  const G = gitter(groesse(f));
  return f.map((v, i) => { if (v) return 0; let m = G.alle; for (const j of G.nachbarn[i]) if (f[j]) m &= ~bit(f[j]); return m; });
}
/* Felder, die eine Zahl doppelt haben */
function doppelt(f) {
  const G = gitter(groesse(f)); return G.felder.filter(i => f[i] && G.nachbarn[i].some(j => f[j] === f[i]));
}

/* ---------- Rechnen: zählt Lösungen (höchstens max) und liefert die erste ---------- */
function loese(vor, max = 2, zufall = null) {
  const n = groesse(vor), G = gitter(n), f = [...vor], R = Array(n).fill(0), C = Array(n).fill(0), B = Array(n).fill(0); let anzahl = 0, loesung = null;
  for (let i = 0; i < f.length; i++) if (f[i]) { const m = bit(f[i]), r = G.zeile(i), c = G.spalte(i), b = G.block(i); if ((R[r] | C[c] | B[b]) & m) return { anzahl: 0, loesung: null }; R[r] |= m; C[c] |= m; B[b] |= m; }
  const leer = G.felder.filter(i => !f[i]).map(i => [i, G.zeile(i), G.spalte(i), G.block(i)]);
  const rek = rest => {
    if (!rest) { anzahl++; loesung ||= [...f]; return; }
    let best = -1, bm = 0, bz = 99;
    for (let q = 0; q < rest; q++) { const [, r, c, b] = leer[q], m = G.alle & ~(R[r] | C[c] | B[b]), z = zaehle(m); if (z < bz) { best = q; bm = m; bz = z; if (z < 2) break; } }
    if (!bz) return;
    const x = leer[best], [i, r, c, b] = x; leer[best] = leer[rest - 1]; leer[rest - 1] = x;
    let l = zahlen(bm); if (zufall) l = mischen(l, zufall);
    for (const z of l) { const m = bit(z); f[i] = z; R[r] |= m; C[c] |= m; B[b] |= m; rek(rest - 1); f[i] = 0; R[r] &= ~m; C[c] &= ~m; B[b] &= ~m; if (anzahl >= max) break; }
    leer[rest - 1] = leer[best]; leer[best] = x;
  };
  rek(leer.length); return { anzahl, loesung };
}

/* ---------- Schließen ---------- */
/* „In dieser Einheit hat z nur diese Plätze“ und „in diesem Feld sind nur diese Zahlen möglich“ beruhen darauf, dass anderes schon weg ist */
const nurPlatz = (f, u, z, da) => u.f.filter(j => !f[j] && !da.includes(j)).map(j => [j, z]);
const nurZahl = (G, i, m) => zahlen(G.alle & ~m).map(z => [i, z]);
const paare = (felder, z) => felder.map(i => [i, z]);

function einzelne(G, f, c, bis) {
  for (const u of G.einheiten) { const l = u.f.filter(i => !f[i]); if (l.length === 1 && c[l[0]]) { const z = erste(c[l[0]]); return { t: "voll", setzen: [l[0], z], z: [z], muster: [[l[0], z]], einheit: [u], fehlt: [] }; } }
  const platz = (t, liste) => {
    for (const u of liste) for (let z = 1; z <= G.n; z++) {
      let da = -1, mehr = false; const b = bit(z);
      for (const i of u.f) if (c[i] & b) { if (da >= 0) { mehr = true; break; } da = i; }
      if (da >= 0 && !mehr) return { t, setzen: [da, z], z: [z], muster: [[da, z]], einheit: [u], fehlt: nurPlatz(f, u, z, [da]) };
    }
    return null;
  };
  const a = platz("platzBlock", G.bloecke); if (a || bis < 2) return a;
  const b = platz("platzReihe", G.reihen); if (b) return b;
  for (const i of G.felder) if (c[i] && !(c[i] & (c[i] - 1))) { const z = erste(c[i]); return { t: "einzige", setzen: [i, z], z: [z], muster: [[i, z]], einheit: G.von[i], fehlt: nurZahl(G, i, c[i]) }; }
  return null;
}
function blockReihe(G, f, c) {
  for (const u of [...G.bloecke, ...G.reihen]) for (let z = 1; z <= G.n; z++) {
    const p = u.f.filter(i => c[i] & bit(z)); if (p.length < 2) continue;
    for (const v of G.von[p[0]]) {
      if (v === u || (v.art === "block") === (u.art === "block") || !p.every(i => v.f.includes(i))) continue;
      const weg = v.f.filter(i => c[i] & bit(z) && !p.includes(i)); if (weg.length) return { t: "blockReihe", weg: paare(weg, z), z: [z], muster: paare(p, z), einheit: [u, v], fehlt: nurPlatz(f, u, z, p) };
    }
  }
  return null;
}
/* k Felder einer Einheit mit zusammen nur k Zahlen */
function offen(G, f, c, k, t) {
  for (const u of [...G.bloecke, ...G.reihen]) {
    const leer = u.f.filter(i => c[i]); if (leer.length <= k) continue;
    for (const q of auswahl(leer.filter(i => zaehle(c[i]) <= k), k)) {
      const m = q.reduce((a, i) => a | c[i], 0); if (zaehle(m) !== k) continue;
      /* liegen die Felder auch in einer zweiten Einheit, fällt dort ebenfalls etwas weg */
      const mit = G.von[q[0]].filter(v => q.every(i => v.f.includes(i))), weg = [];
      for (const i of new Set(mit.flatMap(v => v.f))) if (!q.includes(i)) for (const z of zahlen(c[i] & m)) weg.push([i, z]);
      if (weg.length) return { t, weg, z: zahlen(m), muster: q.flatMap(i => zahlen(c[i]).map(z => [i, z])), einheit: mit.filter(v => weg.some(([i]) => v.f.includes(i))), fehlt: q.flatMap(i => nurZahl(G, i, m)) };
    }
  }
  return null;
}
/* k Zahlen haben in einer Einheit zusammen nur k Plätze */
function versteckt(G, f, c, k, t) {
  for (const u of [...G.bloecke, ...G.reihen]) {
    const plaetze = {}, da = []; for (let z = 1; z <= G.n; z++) { const p = u.f.filter(i => c[i] & bit(z)); if (p.length > 1 && p.length <= k) { plaetze[z] = p; da.push(z); } }
    for (const q of auswahl(da, k)) {
      const p = [...new Set(q.flatMap(z => plaetze[z]))]; if (p.length !== k) continue;
      const m = q.reduce((a, z) => a | bit(z), 0), weg = p.flatMap(i => zahlen(c[i] & ~m).map(z => [i, z]));
      if (weg.length) return { t, weg, z: q, muster: p.flatMap(i => zahlen(c[i] & m).map(z => [i, z])), einheit: [u], fehlt: q.flatMap(z => nurPlatz(f, u, z, p)) };
    }
  }
  return null;
}
/* X-Wing (k = 2) und Schwertfisch (k = 3): in k Zeilen nur Plätze in denselben k Spalten, oder umgekehrt */
function fisch(G, f, c, k, t) {
  for (let z = 1; z <= G.n; z++) for (const [art, quer, ort] of [["zeile", "spalte", G.spalte], ["spalte", "zeile", G.zeile]]) {
    const reihen = G.reihen.filter(u => u.art === art).map(u => ({ u, p: u.f.filter(i => c[i] & bit(z)) })).filter(x => x.p.length > 1 && x.p.length <= k);
    for (const q of auswahl(reihen, k)) {
      const p = q.flatMap(x => x.p), s = new Set(p.map(ort)); if (s.size !== k) continue;
      const deckel = G.reihen.filter(u => u.art === quer && s.has(u.nr)), weg = deckel.flatMap(u => u.f).filter(i => c[i] & bit(z) && !p.includes(i));
      if (weg.length) return { t, weg: paare(weg, z), z: [z], muster: paare(p, z), einheit: q.map(x => x.u), quer: deckel, fehlt: q.flatMap(x => nurPlatz(f, x.u, z, x.p)) };
    }
  }
  return null;
}
function fluegel(G, c, drei) {
  const zwei = G.felder.filter(i => zaehle(c[i]) === 2);
  for (const a of G.felder) {
    if (zaehle(c[a]) !== (drei ? 3 : 2)) continue;
    const nah = zwei.filter(i => G.sieht[a][i] && (drei ? !(c[i] & ~c[a]) : zaehle(c[i] & c[a]) === 1));
    for (const [p, q] of auswahl(nah, 2)) {
      const gem = c[p] & c[q]; if (zaehle(gem) !== 1 || (drei ? (c[p] | c[q]) !== c[a] : gem & c[a] || (c[p] | c[q] | c[a]) !== (c[a] | gem) || (c[p] & c[a]) === (c[q] & c[a]))) continue;
      const z = erste(gem), weg = G.felder.filter(i => c[i] & gem && i !== a && i !== p && i !== q && G.sieht[p][i] && G.sieht[q][i] && (!drei || G.sieht[a][i]));
      if (weg.length) return { t: drei ? "xyzwing" : "xywing", weg: paare(weg, z), z: [z], mitte: a, arme: [p, q], muster: [a, p, q].flatMap(i => zahlen(c[i]).map(y => [i, y])), einheit: [], fehlt: [a, p, q].flatMap(i => nurZahl(G, i, c[i])) };
    }
  }
  return null;
}
/* Ketten: „Stimmt der Anfang nicht, dann stimmt das Ende.“ Dann gilt sicher eines von beiden, und was beiden widerspricht, fällt weg.
   Abwechselnd starke Verbindung (nicht A → B, weil nur noch zwei übrig sind) und schwache (A → nicht B). Gesucht wird die kürzeste. */
function kette(G, f, c, { gleich, max }) {
  const n = G.n, K = i => z => i * n + z - 1, knoten = []; for (const i of G.felder) for (const z of zahlen(c[i])) knoten.push(K(i)(z));
  const feld = k => Math.floor(k / n), zahl = k => k % n + 1, stark = new Map(), schwach = new Map();
  const plaetze = new Map(G.einheiten.map(u => [u, Array.from({ length: n }, (_, z) => u.f.filter(i => c[i] & 1 << z))]));
  for (const k of knoten) {
    const i = feld(k), z = zahl(k), s = [], w = new Set();
    for (const u of G.von[i]) { const p = plaetze.get(u)[z - 1]; if (p.length === 2) { const j = p[0] === i ? p[1] : p[0]; if (!s.some(x => x[0] === K(j)(z))) s.push([K(j)(z), u]); } for (const j of p) if (j !== i) w.add(K(j)(z)); }
    if (!gleich) { if (zaehle(c[i]) === 2) s.push([K(i)(erste(c[i] & ~bit(z))), null]); for (const y of zahlen(c[i])) if (y !== z) w.add(K(i)(y)); }
    stark.set(k, s); schwach.set(k, [...w]);
  }
  let best = null;
  for (const a of knoten) {
    if (!stark.get(a).length) continue;
    /* Breitensuche. an: Vorgänger beim Schluss „stimmt“, aus: Vorgänger beim Schluss „stimmt nicht“ */
    const an = new Map(), aus = new Map([[a, null]]); let rand = [a], len = 1;
    while (rand.length && len < (best ? best.len : max + 1)) {
      const neu = []; len++;
      for (const k of rand) for (const [e, u] of stark.get(k)) if (!an.has(e)) { an.set(e, [k, u]); neu.push(e); }
      let fund = null;
      for (const e of neu) {
        if (e === a) continue; const i = feld(a), j = feld(e), x = zahl(a), y = zahl(e); let weg = [];
        if (x === y) { if (i !== j) weg = G.felder.filter(q => c[q] & bit(x) && q !== i && q !== j && G.sieht[i][q] && G.sieht[j][q]).map(q => [q, x]); }
        else if (i === j) weg = zahlen(c[i] & ~bit(x) & ~bit(y)).map(z => [i, z]);
        else if (G.sieht[i][j]) { if (c[j] & bit(x)) weg.push([j, x]); if (c[i] & bit(y)) weg.push([i, y]); }
        if (weg.length && len >= 4) { fund = { e, weg }; break; }
      }
      if (fund) {
        const weg = [fund.e], links = []; let k = fund.e;
        for (;;) { const [v, u] = an.get(k); links.unshift([v, k, u]); weg.unshift(v); if (v === a && aus.get(v) === null) break; const w = aus.get(v); weg.unshift(w); k = w; }
        best = { len, pfad: weg.map(k => [feld(k), zahl(k)]), weg: fund.weg, links }; break;
      }
      rand = []; len++;
      for (const e of neu) for (const k of schwach.get(e)) if (!aus.has(k)) { aus.set(k, e); rand.push(k); }
    }
  }
  if (!best || best.len > max) return null;
  const fehlt = best.links.flatMap(([v, k, u]) => u ? nurPlatz(f, u, zahl(v), [feld(v), feld(k)]) : nurZahl(G, feld(v), c[feld(v)]));
  return { t: best.len <= 4 && gleich ? "ketteKurz" : "kette", weg: best.weg, z: [...new Set(best.pfad.map(x => x[1]))], muster: best.pfad, pfad: best.pfad, einheit: [], fehlt };
}

/* der einfachste nächste Schluss, höchstens so schwer wie „bis“ */
function schritt(f, c, bis = 6) {
  const G = gitter(groesse(f));
  return einzelne(G, f, c, bis)
    || (bis >= 3 && (blockReihe(G, f, c) || offen(G, f, c, 2, "paar") || versteckt(G, f, c, 2, "paarVersteckt")))
    || (bis >= 4 && (offen(G, f, c, 3, "drilling") || fisch(G, f, c, 2, "xwing") || versteckt(G, f, c, 3, "drillingVersteckt") || offen(G, f, c, 4, "vierling")))
    || (bis >= 5 && (kette(G, f, c, { gleich: true, max: 4 }) || fluegel(G, c, false) || fluegel(G, c, true) || fisch(G, f, c, 3, "schwertfisch")))
    || (bis >= 6 && kette(G, f, c, { gleich: false, max: 14 })) || null;
}
function anwenden(f, c, s) {
  if (s.setzen) { const [i, z] = s.setzen; f[i] = z; c[i] = 0; for (const j of gitter(groesse(f)).nachbarn[i]) c[j] &= ~bit(z); }
  else for (const [i, z] of s.weg) c[i] &= ~bit(z);
}

/* ganzes Rätsel durchgehen → { geloest, stufe, schritte: { Vorgehen: Anzahl }, wert } */
function bewerte(vor, bis = 6) {
  const f = [...vor], c = kandidaten(f), schritte = {}; let stufe = 1, runden = 0;
  for (;;) {
    const s = schritt(f, c, bis); if (!s) break; anwenden(f, c, s); runden++;
    schritte[s.t] = (schritte[s.t] || 0) + 1; stufe = Math.max(stufe, TECHNIK[s.t].stufe);
  }
  return { geloest: f.every(Boolean), stufe, schritte, runden };
}

/* Tipp zum jetzigen Stand: der Weg zur nächsten sicheren Zahl, nur mit den Schlüssen, die dafür nötig sind.
   Der letzte Schritt setzt eine Zahl, davor stehen Schlüsse, die Möglichkeiten streichen. kand: Möglichkeiten aller Felder davor */
function weg(stand) {
  const f = [...stand], c = kandidaten(f), l = [];
  for (let k = 0; k < 400; k++) { const s = schritt(f, c); if (!s) return null; s.kand = [...c]; l.push(s); if (s.setzen) break; anwenden(f, c, s); }
  if (!l.length || !l[l.length - 1].setzen) return null;
  const noetig = new Set([l.length - 1]), n = gitter(groesse(f)).n, K = ([i, z]) => i * n + z, wer = new Map();
  l.forEach((s, q) => { for (const x of s.weg || []) if (!wer.has(K(x))) wer.set(K(x), q); });
  for (let q = l.length - 1; q >= 0; q--) if (noetig.has(q)) for (const x of l[q].fehlt) { const v = wer.get(K(x)); if (v !== undefined && v < q) noetig.add(v); }
  return l.filter((_, q) => noetig.has(q));
}

/* ---------- Zufall mit Startwert (Rätsel des Tages: auf jedem Gerät dasselbe) ---------- */
function zufallVon(text) {
  let h = 2166136261; for (const x of String(text)) { h ^= x.codePointAt(0); h = Math.imul(h, 16777619); }
  return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function mischen(l, zufall = Math.random) { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }

/* Aus einem Rätsel ein anderes, genauso schweres machen: Zahlen, Zeilen, Spalten und Blöcke tauschen, spiegeln */
function verwandle(f, zufall = Math.random) {
  const n = groesse(f), { bh, bb } = gitter(n), k = m => [...Array(m).keys()];
  const reihe = (anz, je) => mischen(k(anz), zufall).flatMap(b => mischen(k(je), zufall).map(i => b * je + i));
  const z = [0, ...mischen(k(n).map(i => i + 1), zufall)], r = reihe(n / bh, bh), s = reihe(n / bb, bb), dreh = bh === bb && zufall() < .5;
  return k(n * n).map(i => { const a = r[Math.floor(i / n)], b = s[i % n]; return z[dreh ? f[b * n + a] : f[a * n + b]]; });
}

/* kurze Schreibweise für Vorrat und Links: Zahlen stehen da, Buchstaben zählen leere Felder (a = 1, b = 2 …) */
const kurz = f => f.map(v => v || " ").join("").replace(/ {1,26}/g, m => String.fromCharCode(96 + m.length));
function lang(t) {
  const f = []; for (const x of String(t)) { if (/[1-9]/.test(x)) f.push(+x); else if (/[a-z]/.test(x)) for (let i = x.charCodeAt(0) - 96; i; i--) f.push(0); else return null; if (f.length > 81) return null; }
  const n = groesse(f); return n && f.every(v => v <= n) ? f : null;
}

return { BLOCK, TECHNIK, gitter, groesse, kandidaten, doppelt, loese, schritt, anwenden, bewerte, weg, zufallVon, mischen, verwandle, kurz, lang, zahlen, bit, zaehle };
});

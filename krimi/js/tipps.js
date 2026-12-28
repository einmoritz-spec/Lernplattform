// Tipps zum Krimi-Rätsel: der leichteste nächste Schritt vom jetzigen Stand aus, mit dem Gedankengang dazu. Ohne Seite, läuft auch in Node (tools/, Arbeitsblatt).
// Tipps.naechster(fall, { an: {figur: 'x,y'}, x: ['x,y'] }) → { stufen: [{ text, leute, felder, weg, linien, raeume }], setzt: { figur, feld }, falsch, nimm } oder null, wenn alles steht.
// Tipps.weg(fall) → alle Schritte von Anfang bis Ende. Felder 'x,y' ab 0, Linien 'r0' (Reihe) und 's0' (Spalte).
//
// So wird gerechnet: Jede Figur hat eine Menge möglicher Felder. Ein Schluss („op“) streicht bei genau einer Figur Felder und lässt sich jederzeit neu anwenden.
// Zuerst werden die leichtesten Schlüsse gezogen, bis für jemanden nur ein Feld bleibt. Danach fliegt jeder Schluss heraus, ohne den es auch geht. Der Rest wird erzählt.
const Tipps = (() => {
'use strict';
const K = typeof Kern != 'undefined' ? Kern : require('./kern.js'), LE = () => (typeof Leute != 'undefined' ? Leute : require('./leute.js')).L;
const xy = (k) => k.split(',').map(Number), b = (t) => `<b>${t}</b>`, gross = (t) => t[0].toUpperCase() + t.slice(1);
const und = (l, w = 'und') => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ` ${w} ` + l.at(-1);
const ZAHL = ['kein', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const GLOBAL = new Set(['zahl', 'kinder']);

/* ---------- Der Fall, einmal ausgewertet ---------- */
const merk = new WeakMap();
function modell(f) {
  if (merk.has(f)) return merk.get(f);
  const p = K.plan(f), n = p.n, E = [...f.personen, '?'], H = [];
  const name = f.name || ((id) => LE()[id].n), kind = f.kind || ((id) => !!LE()[id].k);
  const dazu = (wer, h, t) => H.push({ nr: H.length, wer, h, t });
  for (const id of f.personen) f.hinweise[id].forEach((h, i) => dazu(id, h, f.saetze?.[id]?.[i]));
  (f.spuren || []).forEach((h, i) => GLOBAL.has(h[0]) ? dazu(null, h, f.spurSaetze?.[i]) : dazu(h.at(-1), h.slice(0, -1), f.spurSaetze?.[i]));
  for (const [wer, h, t] of f.regeln || []) dazu(wer, h, t);   // feste Angaben, die auf keiner Karte stehen
  for (const r in f.schilder || {}) H.push({ nr: H.length, wer: null, h: ['zahl', r, f.schilder[r]], schild: true });
  const linien = []; for (let i = 0; i < n; i++) linien.push('r' + i); for (let i = 0; i < n; i++) linien.push('s' + i);
  const raeume = [...new Set(p.frei.map((k) => p.raum[k]))];
  const m = { f, p, n, E, H, name, kind, linien, raeume, ort: Object.fromEntries(p.frei.map((k) => [k, xy(k)])) };
  /* Einmal ausrechnen, was oft gebraucht wird: passende Felder je Hinweis, passende Paare */
  const paare = {}; m.eins = H.map(({ h }) => K.EINS[h[0]] && new Set(p.frei.filter((k) => K.EINS[h[0]](p, k, ...h.slice(1)))));
  m.zwei = (nr) => (paare[nr] ??= Object.fromEntries(p.frei.map((k) => [k, new Set(p.frei.filter((l) => K.ZWEI[H[nr].h[0]](p, k, l, ...H[nr].h.slice(2))))])));
  m.frei = Object.fromEntries(p.frei.map((k) => [k, new Set(p.frei.filter((l) => m.ort[k][0] != m.ort[l][0] && m.ort[k][1] != m.ort[l][1]))]));
  m.in = Object.fromEntries(linien.map((l) => [l, new Set(p.frei.filter((k) => m.ort[k][l[0] == 'r' ? 1 : 0] == l.slice(1)))]));
  merk.set(f, m); return m;
}
const inLinie = (m, k, l) => m.in[l].has(k), linieVon = (m, k) => ['r' + m.ort[k][1], 's' + m.ort[k][0]];
const LN = (l) => `${l[0] == 'r' ? 'Reihe' : 'Spalte'} ${+l.slice(1) + 1}`;
const frei = (m, a, c) => m.frei[a].has(c);

/* ---------- Stand: mögliche Felder je Figur, wer schon steht, bei Flunker-Fällen wer noch flunkern kann ---------- */
function anfang(m, an = {}) {
  const C = {}; for (const e of m.E) C[e] = an[e] ? [an[e]] : m.p.frei; const V = new Set(m.f.luege ? m.f.personen : []);
  return { C, da: new Set(Object.keys(an)), V };
}
const kopie = (s) => ({ C: { ...s.C }, da: s.da, V: new Set(s.V) });

/* ---------- Schlüsse. Jeder gibt die neue Feldliste für op.e zurück oder null, wenn er (noch) nicht gilt ---------- */
const alleIn = (l, g) => l.length > 0 && l.every(g), raumVon = (m, l) => { const r = new Set(l.map((k) => m.p.raum[k])); return r.size == 1 ? [...r][0] : null; };
const ehrlich = (m, s, H) => !m.f.luege || !H.wer || !m.f.hinweise[H.wer].includes(H.h) || !s.V.has(H.wer);
const sicher = (m, s, S, r) => S.filter((e) => alleIn(s.C[e], (k) => m.p.raum[k] == r)), kann = (m, s, S, r) => S.filter((e) => s.C[e].some((k) => m.p.raum[k] == r));
const leute = (m) => m.E.slice(0, -1);
const zaehlt = (m, h) => leute(m).filter((e) => h[0] == 'zahl' || m.kind(e));
const WENDE = {
  // eigener Hinweis
  hinweis(m, s, o) { return ehrlich(m, s, m.H[o.h]) ? s.C[o.e].filter((k) => m.eins[o.h].has(k)) : null; },
  // „Nur Ada saß auf einem Stuhl“: alle anderen nicht
  nur(m, s, o) { const { h } = m.H[o.h]; return ehrlich(m, s, m.H[o.h]) ? s.C[o.e].filter((k) => m.p.ding[k]?.art != h[1]) : null; },
  // o.q belegt die Linie o.l auf jeden Fall
  belegt(m, s, o) { const L = m.in[o.l], Q = s.C[o.q]; return Q.length && Q.every((k) => L.has(k)) && s.C[o.e].some((k) => L.has(k)) ? s.C[o.e].filter((k) => !L.has(k)) : null; },
  // In der Linie kann sonst niemand sein
  linie(m, s, o) { return m.E.every((q) => q == o.e || !s.C[q].some((k) => inLinie(m, k, o.l))) ? s.C[o.e].filter((k) => inLinie(m, k, o.l)) : null; },
  // Hinweis über zwei Figuren. eng: auch darauf achten, dass beide nicht in derselben Linie sind
  paar(m, s, o) { const { wer, h } = m.H[o.h], q = o.e == wer ? h[1] : wer; if (!ehrlich(m, s, m.H[o.h])) return null;
    const Z = m.zwei(o.h), vor = o.e == wer; return s.C[o.e].filter((k) => s.C[q].some((l) => (vor ? Z[k].has(l) : Z[l].has(k)) && (!o.eng || frei(m, k, l)))); },
  allein(m, s, o) { const { wer } = m.H[o.h]; if (!ehrlich(m, s, m.H[o.h])) return null; const r = raumVon(m, s.C[o.e == wer ? o.q : wer]); return r ? s.C[o.e].filter((k) => m.p.raum[k] != r) : null; },
  voll(m, s, o) { const { h } = m.H[o.h], S = zaehlt(m, h), d = sicher(m, s, S, h[1]); return d.length == h[2] && !d.includes(o.e) ? s.C[o.e].filter((k) => m.p.raum[k] != h[1]) : null; },
  noetig(m, s, o) { const { h } = m.H[o.h], v = kann(m, s, zaehlt(m, h), h[1]); return v.length == h[2] && v.includes(o.e) ? s.C[o.e].filter((k) => m.p.raum[k] == h[1]) : null; },
  // Regel: Beim Gesuchten ist genau eine Figur im Raum
  regelRaum(m, s, o) { return sicher(m, s, leute(m), o.r).length > 1 || !kann(m, s, leute(m), o.r).length ? s.C['?'].filter((k) => m.p.raum[k] != o.r) : null; },
  regelVoll(m, s, o) { const r = raumVon(m, s.C['?']), d = r ? sicher(m, s, leute(m), r) : []; return d.length == 1 && d[0] != o.e ? s.C[o.e].filter((k) => m.p.raum[k] != r) : null; },
  regelMuss(m, s, o) { const r = raumVon(m, s.C['?']), v = r ? kann(m, s, leute(m), r) : []; return v.length == 1 && v[0] == o.e ? s.C[o.e].filter((k) => m.p.raum[k] == r) : null; },
  // Zwei oder drei Figuren teilen sich genauso viele Linien
  gruppe(m, s, o) { return o.T.every((q) => alleIn(s.C[q], (k) => o.L.some((l) => inLinie(m, k, l)))) ? s.C[o.e].filter((k) => !o.L.some((l) => inLinie(m, k, l))) : null; },
  // Alle möglichen Felder einer Figur liegen so, dass jemand auf diesem Feld ihr keinen Platz ließe
  sperrt(m, s, o) { return s.C[o.e].filter((k) => k != o.k || s.C[o.q].some((l) => frei(m, k, l))); },
  // Ausprobieren: Dieses Feld führt zu einem Widerspruch
  probe(m, s, o) { return s.C[o.e].includes(o.k) && widerspruch(m, annahme(s, o), o.tief) ? s.C[o.e].filter((k) => k != o.k) : null; },
  // Flunker-Fälle: Wer flunkert, ist beim Gesuchten, und die eigene Aussage ist falsch
  dabei(m, s, o) { if (s.V.size != 1) return null; const [v] = s.V, q = o.e == v ? '?' : v; return o.e == v || o.e == '?' ? s.C[o.e].filter((k) => s.C[q].some((l) => frei(m, k, l) && m.p.raum[l] == m.p.raum[k])) : null; },
  geflunkert(m, s, o) { return s.V.size == 1 && s.V.has(o.e) ? s.C[o.e].filter((k) => !m.eins[o.h].has(k)) : null; }
};
const annahme = (s, o) => { const t = kopie(s); t.C[o.e] = [o.k]; return t; };
// Können alle Aussagen stimmen? Wenn nicht: Nur wer an dem Widerspruch beteiligt ist, kann geflunkert haben
const alleWahr = (s) => { const t = kopie(s); t.V = new Set(); return t; };
function streit(m, s, tief) { const a = alleWahr(s), w = widerspruch(m, a, tief); if (!w) return null; const ops = kuerze(m, { ...a, probe: true }, w.ops, bruch(m)); return { ops, wer: [...new Set(ops.flatMap((o) => o.h == null ? [] : [m.H[o.h]]).filter((H) => H.wer && m.f.hinweise[H.wer].includes(H.h)).map((H) => H.wer))].filter((v) => s.V.has(v)) }; }
// Verdacht: Was wäre, wenn genau diese Figur flunkert?
const verdacht = (m, s, e) => { const t = kopie(s); t.V = new Set([e]); t.tat = e; return t; };
const KOSTEN = { hinweis: 1, nur: 1.5, belegt: .5, linie: 2.5, paar: 2, allein: 2, voll: 2, noetig: 2, regelRaum: 2.5, regelVoll: 2.5, regelMuss: 2.5, gruppe: 5, sperrt: 4, probe: 8, geflunkert: 1.5, dabei: 2.5, streit: 5, unverdaechtig: 6, ehrlich: 1, ertappt: 1 };
const kosten = (m, s, o) => KOSTEN[o.t] + (o.t == 'belegt' && !s.da.has(o.q) ? 1 : 0) + (o.t == 'linie' ? .4 * m.E.filter((e) => e != o.e && !s.da.has(e)).length : 0) + (o.t == 'paar' ? (o.eng ? 3 : 0) + (s.da.has(m.H[o.h].wer) || s.da.has(m.H[o.h].h[1]) ? 0 : 1) : 0) + (o.t == 'gruppe' ? (o.T.length - 2) * 2 : 0);

/* Einen Schluss anwenden. Gibt an, ob sich etwas geändert hat */
function wende(m, s, o) {
  if (o.t == 'streit') { if (s.V.size < 2) return false; const u = streit(m, s, o.tief); if (!u || !u.wer.length || u.wer.length == s.V.size) return false; s.V = new Set(u.wer); return true; }
  if (o.t == 'ertappt') { const [h] = m.f.hinweise[o.v]; if (s.V.size < 2 || !s.V.has(o.v) || !s.da.has(o.v) || K.EINS[h[0]](m.p, s.C[o.v][0], ...h.slice(1))) return false; s.V = new Set([o.v]); return true; }
  if (o.t == 'ehrlich' || o.t == 'unverdaechtig') { if (!s.V.has(o.v) || s.V.size < 2) return false;
    if (o.t == 'ehrlich') { const [h] = m.f.hinweise[o.v]; if (!s.da.has(o.v) || !K.EINS[h[0]](m.p, s.C[o.v][0], ...h.slice(1))) return false; } else if (!widerspruch(m, verdacht(m, s, o.v), o.tief)) return false;
    s.V.delete(o.v); return true; }
  const neu = WENDE[o.t](m, s, o); if (!neu || neu.length == s.C[o.e].length) return false; s.C[o.e] = neu; return true;
}
/* Alle Schlüsse einer Klasse, die jetzt etwas bringen könnten. 1 leicht … 6 Ausprobieren */
function* schluesse(m, s, klasse) {
  const L = leute(m), offen = m.E.filter((e) => !s.da.has(e));
  if (klasse == 1) {
    for (const v of [...s.V]) if (s.da.has(v)) { yield { t: 'ehrlich', v }; yield { t: 'ertappt', v }; }
    for (const H of m.H) if (H.wer && K.EINS[H.h[0]]) { if (!s.da.has(H.wer)) { yield { t: 'hinweis', e: H.wer, h: H.nr }; if (m.f.luege && m.f.hinweise[H.wer].includes(H.h)) yield { t: 'geflunkert', e: H.wer, h: H.nr }; } if (H.h[0] == 'nur') for (const e of offen) if (e != H.wer && e != '?') yield { t: 'nur', e, h: H.nr }; }
    for (const q of s.da) for (const l of linieVon(m, s.C[q][0])) for (const e of offen) yield { t: 'belegt', e, q, l };
  }
  if (klasse == 2) {
    for (const q of offen) if (s.C[q].length) for (const l of linieVon(m, s.C[q][0])) if (alleIn(s.C[q], (k) => inLinie(m, k, l))) for (const e of offen) if (e != q) yield { t: 'belegt', e, q, l };
    for (const H of m.H) { const [a, q] = H.h;
      if (K.ZWEI[a]) for (const e of [H.wer, q]) if (!s.da.has(e)) yield { t: 'paar', e, h: H.nr };
      if (a == 'allein') for (const e of L) if (e != H.wer) { if (!s.da.has(e)) yield { t: 'allein', e, h: H.nr }; if (!s.da.has(H.wer)) yield { t: 'allein', e: H.wer, q: e, h: H.nr }; }
      if (GLOBAL.has(a)) for (const e of L) if (!s.da.has(e)) { if (zaehlt(m, H.h).includes(e)) { yield { t: 'voll', e, h: H.nr }; yield { t: 'noetig', e, h: H.nr }; } } }
  }
  if (klasse == 3) {
    if (s.V.size == 1) for (const e of [...s.V, '?']) if (!s.da.has(e)) yield { t: 'dabei', e };
    for (const l of m.linien) { const w = m.E.filter((e) => s.C[e].some((k) => inLinie(m, k, l))); if (w.length == 1 && !s.da.has(w[0])) yield { t: 'linie', e: w[0], l }; }
    if (!m.f.rest && !s.da.has('?')) for (const r of m.raeume) yield { t: 'regelRaum', e: '?', r };   // rest: gefragt ist nur, welches Feld übrig bleibt
    if (!m.f.rest) for (const e of L) if (!s.da.has(e)) { yield { t: 'regelVoll', e }; yield { t: 'regelMuss', e }; }
  }
  if (klasse == 4) {
    for (const H of m.H) if (K.ZWEI[H.h[0]]) for (const e of [H.wer, H.h[1]]) if (!s.da.has(e)) yield { t: 'paar', e, h: H.nr, eng: true };
    for (const q of offen) if (s.C[q].length < 5) for (const e of offen) if (e != q) for (const k of s.C[e]) if (!s.C[q].some((l) => frei(m, k, l))) yield { t: 'sperrt', e, q, k };
    for (const z of [2, 3]) if (offen.length > z) for (const a of ['r', 's']) for (const T of teile(offen, z)) { const g = new Set(); for (const q of T) for (const k of s.C[q]) g.add(a + m.ort[k][a == 'r' ? 1 : 0]); if (g.size == z) for (const e of offen) if (!T.includes(e)) yield { t: 'gruppe', e, T, L: [...g].sort() }; }
  }
  if (klasse >= 5) { const tief = klasse - 3;
    if (s.V.size > 1 && !s.probe) yield { t: 'streit', v: '*', tief: 2 };
    if (s.V.size > 1) for (const v of [...s.V]) yield { t: 'unverdaechtig', v, tief };
    if (!s.probe) for (const e of [...offen].sort((x, y) => s.C[x].length - s.C[y].length)) for (const k of s.C[e]) yield { t: 'probe', e, k, tief }; }
}
function* teile(l, z, ab = 0, T = []) { if (T.length == z) { yield T; return; } for (let i = ab; i < l.length; i++) yield* teile(l, z, i + 1, [...T, l[i]]); }

/* Schlüsse ziehen, leichte zuerst, bis ziel(s) etwas liefert. Nach jeder Änderung geht es wieder bei den leichten los */
function denke(m, s, ziel, max) {
  const ops = [];
  for (let k = 1; k <= max;) {
    let neu = false; for (const o of schluesse(m, s, k)) if (wende(m, s, o)) { ops.push(o); neu = true; if (k > 2) break; }
    const z = ziel(s); if (z) return { ops, z }; if (neu) k = 1; else k++;
  }
  return null;
}
const spiel = (m, s0, ops) => { const s = kopie(s0); s.tat = s0.tat; for (const o of ops) wende(m, s, o); return s; };
/* Überflüssige Schlüsse streichen, teure zuerst */
function kuerze(m, s0, ops, gilt) {
  const K0 = new Map(ops.map((o) => [o, kosten(m, s0, o)])), teuer = (l) => l.reduce((a, o) => a + K0.get(o), 0), ab = [...ops].sort((x, y) => K0.get(y) - K0.get(x)); let best = null;
  for (const reihe of ops.some((o) => o.tief) ? [ab] : [ab, [...ops].reverse(), [...ops].reverse().sort((x, y) => K0.get(y) - K0.get(x)), ops]) {
    let l = ops; for (const o of reihe) { const t = l.filter((q) => q != o); if (gilt(spiel(m, s0, t))) l = t; }
    if (!best || teuer(l) < teuer(best)) best = l;
  }
  return best;
}
/* Widerspruch: jemand hat kein Feld mehr, oder in einer Linie kann niemand sein */
const bruch = (m) => (s) => { for (const e of m.E) if (!s.C[e].length) return { e }; for (const l of m.linien) if (!m.E.some((e) => s.C[e].some((k) => inLinie(m, k, l)))) return { l };
  if (s.tat) { const r = raumVon(m, s.C['?']); if (r && !s.C[s.tat].some((k) => m.p.raum[k] == r)) return { r }; } return null; };
function widerspruch(m, s0, tief) { const s = kopie(s0); s.tat = s0.tat; s.probe = true; return denke(m, s, bruch(m), tief); }

/* ---------- Der nächste Schritt: Figur mit der leichtesten Kette ---------- */
function schritt(m, an, max = 6) {
  const s0 = anfang(m, an), da = new Set(Object.keys(an)), s = kopie(s0), offen = m.E.filter((e) => !da.has(e)), steht = (t) => offen.filter((e) => t.C[e].length == 1 && !(m.f.fahrplan && e == '?'));   // im Fahrplan setzt niemand das leere Feld
  const r = denke(m, s, (t) => steht(t).length ? steht(t) : null, max); if (!r) return null;
  /* auf derselben Klasse weiterrechnen, damit auch die anderen leichten Wege zur Wahl stehen */
  const klasse = Math.max(...r.ops.map((o) => o.t == 'probe' || o.t == 'unverdaechtig' || o.t == 'streit' ? 5 : KL[o.t] || 1), 1), ops = [...r.ops]; if (klasse < 4) for (let i = 0, neu = true; neu && i < 12; i++) { neu = false; for (let k = 1; k <= klasse; k++) for (const o of schluesse(m, s, k)) if (wende(m, s, o)) { ops.push(o); neu = true; } }
  let best = null;
  for (const e of steht(s)) { const l = kuerze(m, s0, ops, (t) => t.C[e].length == 1), k = l.reduce((a, o) => a + kosten(m, s0, o), 0) + (e == '?' ? l.every((o) => o.t == 'hinweis') ? -1 : 2 : 0); if (!best || k < best.k) best = { k, e, ops: l }; }
  return { figur: best.e, feld: spiel(m, s0, best.ops).C[best.e][0], ops: best.ops, aufwand: Math.round(best.k * 10) / 10, s0 };
}
const KL = { dabei: 3, streit: 5, belegt: 2, paar: 2, allein: 2, voll: 2, noetig: 2, linie: 3, regelRaum: 3, regelVoll: 3, regelMuss: 3, gruppe: 4, sperrt: 4 };

/* ---------- Erzählen ---------- */
function erzaehler(m) {
  const { f, name } = m, N = (e) => e == '?' ? f.fahrplan ? 'die <b>freie Fahrt</b>' : 'das <b>?</b>' : b(name(e)), NN = (e) => gross(N(e)).replace(/^<b>(.)/, (t) => t), satz = (H) => H.schild ? `Auf dem Schild „${f.raeume[H.h[1]].name}“ steht ${b(H.h[2])}.` : H.t || K.satz(f, H.wer ? name(H.wer) : '', H.h, name);
  const inR = (r) => f.raeume[r].in, felder = (n) => n == 1 ? 'ein Feld' : (ZAHL[n] || n) + ' Felder';
  const ort = (k) => { const d = m.p.ding[k], D = d && K.DING[d.art], r = f.raeume[m.p.raum[k]].in; return (D && D[1] ? `${D[1].replace('einem', 'dem').replace('einer', 'der')} ${D[2]} ` : '') + r; };
  const stelle = (k) => { const [x, y] = xy(k); return b(`Reihe ${y + 1}, Spalte ${x + 1}`); };
  const lin = (l) => { const t = l[0][0] == 'r', z = l.map((q) => +q.slice(1) + 1).sort((x, y) => x - y); return z.length > 2 && z.at(-1) - z[0] == z.length - 1 ? `${t ? 'Reihe' : 'Spalte'} ${z[0]} bis ${z.at(-1)}` : `${t ? 'Reihe' : 'Spalte'} ${und(z, 'oder')}`; };
  const wo = (s, q) => s.da.has(q) ? 'ist' : 'ist auf jeden Fall';
  return { N, NN, satz, inR, felder, ort, stelle, lin, wo };
}
const voraus = (m, s, o) => { // wessen Felder ein Schluss voraussetzt
  switch (o.t) { case 'belegt': case 'sperrt': return [o.q]; case 'linie': return m.E.filter((e) => e != o.e); case 'paar': { const { wer, h } = m.H[o.h]; return [o.e == wer ? h[1] : wer]; } case 'allein': return [o.q || m.H[o.h].wer];
    case 'voll': case 'noetig': return zaehlt(m, m.H[o.h].h); case 'regelRaum': return leute(m); case 'regelVoll': case 'regelMuss': return m.E; case 'gruppe': return o.T; case 'dabei': return ['?', ...m.f.personen]; case 'probe': case 'unverdaechtig': return m.E; } return []; };
/* Schlüsse in die Reihenfolge bringen, in der man sie erzählt: erst die Figur, um die es geht, andere erst dann, wenn man sie braucht */
function ordne(m, s0, ops, ziele) {
  const aus = [], drin = new Set(), nimm = (o) => { if (drin.has(o)) return; drin.add(o); const i = ops.indexOf(o), V = voraus(m, s0, o), v = m.f.luege ? (o.t == 'hinweis' || o.t == 'paar' || o.t == 'nur' ? [m.H[o.h].wer, '*'] : o.t == 'geflunkert' || o.t == 'dabei' ? [...m.f.personen.filter((q) => q != o.e), '*'] : []) : [];
    for (const q of ops.slice(0, i)) if (q.v ? v.includes(q.v) : V.includes(q.e) || q.e == o.e && o.t != 'linie') nimm(q); aus.push(o); };
  for (const e of ziele) { for (const o of ops) if (o.e == e && o.t == 'linie') nimm(o); for (const o of ops) if (o.e == e || o.v == e) nimm(o); } for (const o of ops) nimm(o);
  return aus;
}
/* Aus Schlüssen werden Gedanken: { text, leute, felder, weg, linien, raeume }. Was zusammengehört, steht in einem Gedanken */
function gedanken(m, s0, ops0, ziele, sag = false) {
  const T = erzaehler(m), { N, NN, satz, inR, lin, wo } = T, orte = (l) => und(l.map((k) => T.stelle(k).replace(/<.?b>/g, '')), 'oder'), ops = ordne(m, s0, ops0, ziele), s = kopie(s0), G = []; s.tat = s0.tat;
  /* Wer nur deshalb vorkommt, weil der eigene Hinweis nicht in eine Linie passt, wird dort mit einem Satz genannt */
  const still = new Set(m.E.filter((e) => !ziele.includes(e) && ops.some((o) => o.e == e) && ops.every((o) => (o.e != e || o.t == 'hinweis') && (o.e == e || o.t == 'linie' || !voraus(m, s0, o).includes(e)))));
  /* Kommt eine andere Figur neu dazu, sagt der Gedanke zuerst, dass man sie braucht */
  const kennt = new Set(ziele); let dran = null;
  const dazu = ({ papier, ...g0 }) => { let g = g0; if (sag && dran && !kennt.has(dran)) { const vorweg = `Dafür brauchst du ${kennt.size > ziele.length ? 'auch ' : ''}${N(dran)}. `; kennt.add(dran); if ((vorweg + g.text).replace(/<.?b>/g, '').length <= 200) g = { ...g, text: vorweg + g.text, ...(g.druck ? { druck: vorweg + g.druck } : {}) }; } G.push({ ...(papier ? { druck: g.text.replace(/Das geht nicht\. .*$/, 'Das geht nicht. ' + papier) } : {}), wer: null, leute: [], felder: [], weg: [], linien: [], raeume: [], ...g }); };
  const bild = (e, vor) => { const nach = s.C[e]; return { wer: e, felder: nach.length > 1 ? nach : [], weg: vor.length <= 14 || vor.length - nach.length <= 10 ? vor.filter((k) => !nach.includes(k)) : [] }; };
  for (let i = 0; i < ops.length; i++) {
    const o = ops[i], gleich = (g) => { const l = [o]; while (ops[i + 1] && g(ops[i + 1])) l.push(ops[++i]); return l; }, vor = o.e ? s.C[o.e] : null, tu = (l) => l.forEach((q) => wende(m, s, q));
    const rest = (neu) => s.C[o.e].length > 1 && s.C[o.e].length <= 12 ? ` ${neu ? 'Das passt auf' : 'Es bleiben'} ${T.felder(s.C[o.e].length)}.` : '';
    if (still.has(o.e)) { tu([o]); continue; } if (o.e && !WENDE[o.t](m, s, o) || o.e && WENDE[o.t](m, s, o).length == vor.length) continue;
    dran = o.e && o.t != 'linie' ? o.e : null;
    switch (o.t) {
      case 'hinweis': { const l = gleich((q) => q.t == 'hinweis' && q.e == o.e); tu(l); const n = s.C[o.e].length, neu = vor.length == m.p.frei.length;
        const fertig = n == 1 ? ` ${neu ? 'Das passt nur auf ein einziges Feld.' : 'Jetzt bleibt nur ein Feld.'}` : rest(neu); dazu({ text: l.map((q) => satz(m.H[q.h])).join(' ') + fertig, leute: [o.e], ...bild(o.e, vor), weg: [] }); break; }
      case 'geflunkert': tu([o]); dazu({ text: `Also hat ${N(o.e)} geflunkert. Das Gegenteil stimmt: nicht „${K.satz(m.f, 'Ich', m.H[o.h].h, m.name)}“`, leute: [o.e], ...bild(o.e, vor) }); break;
      case 'nur': tu([o]); dazu({ text: `${satz(m.H[o.h])} ${NN(o.e)} also nicht.`, leute: [m.H[o.h].wer, o.e], ...bild(o.e, vor) }); break;
      case 'belegt': { const l = gleich((q) => q.t == 'belegt' && q.e == o.e && s.da.has(q.q) == s.da.has(o.q)); const wer = [...new Set(l.map((q) => q.q))]; if (wer.length > 2 && s.da.has(o.q)) { const alle = wer.flatMap((q) => linieVon(m, s.C[q][0]).map((r) => ({ t: 'belegt', e: o.e, q, l: r }))); tu(alle); dazu({ text: `${und(wer.map((q, j) => j ? N(q) : NN(q)))} stehen schon. In ihren Reihen und Spalten kann ${N(o.e)} nicht sein.`, leute: wer.filter((q) => q != '?'), linien: alle.map((q) => q.l), ...bild(o.e, vor) }); break; }
        tu(l);
        if (wer.length == 1 && !s.da.has(o.q) && s.C[o.q].length <= 6) { const c = s.C[o.q].length;
          dazu({ text: `Für ${N(o.q)} ${c == 1 ? 'bleibt nur ein Feld. Es liegt' : `bleiben nur ${T.felder(c)}, ${c == 2 ? 'beide' : 'alle'}`} in ${und(l.map((r) => b(LN(r.l))))}. Dort kann ${N(o.e)} also nicht sein.`, leute: wer.filter((q) => q != '?'), linien: l.map((q) => q.l), ...bild(o.e, vor) }); break; }
        const teile = wer.map((q, j) => `${j ? N(q) : NN(q)} ${j ? '' : wo(s, q) + ' '}in ${und(l.filter((r) => r.q == q).map((r) => b(LN(r.l))))}`);
        dazu({ text: `${und(teile)}. Dort kann ${N(o.e)} nicht sein.`, leute: [...wer.filter((q) => q != '?')], linien: l.map((q) => q.l), ...bild(o.e, vor) }); break; }
      case 'linie': { tu([o]); const A = m.E.filter((q) => q != o.e), da = A.filter((q) => s.da.has(q)), st = A.filter((q) => still.has(q)), l = b(LN(o.l)), rei = o.l[0] == 'r';
        const sonst = A.filter((q) => !da.includes(q) && !st.includes(q)).map((q) => [q, linieVon(m, s.C[q][0]).find((r) => r[0] == o.l[0] && s.C[q].every((k) => linieVon(m, k).includes(r)))]).filter(([, r]) => r); // steht noch nicht, aber seine Reihe ist klar
        const t = [st.length ? `${und(st.map((q, j) => j ? N(q) : NN(q)))} ${st.length > 1 ? 'können laut ihren Hinweisen' : 'kann laut Hinweis'} nicht in ${l} sein.` : '', sonst.length && sonst.length < 3 ? `${und(sonst.map(([q, r], j) => `${j ? N(q) + ' ' : NN(q) + ' ist '}in ${b(LN(r))}`))}.` : '', da.length ? `${und(da.map((q, j) => j ? N(q) : NN(q)))} ${da.length > 1 ? 'stehen' : 'steht'} schon woanders.` : '', `${st.length ? 'Dort' : 'In ' + l} kann also nur ${N(o.e)} sein.`].filter(Boolean).join(' ');
        dazu({ text: t, leute: [...st, o.e], linien: [o.l], ...bild(o.e, vor), weg: [] }); break; }
      case 'paar': { const H = m.H[o.h], q = o.e == H.wer ? H.h[1] : H.wer, a = H.h[0], c = s.C[q], fest = s.da.has(q); tu([o]); let t;
        if (!s.C[o.e].length) t = `${satz(H)} Dafür gibt es kein Feld mehr, das zu ${N(q)} passt.`; else if (o.eng) t = `${satz(H)} ${NN(o.e)} braucht also ein Feld, bei dem für ${N(q)} noch ein passendes übrig ist.`;
        else if (a == 'mit') { const r = [...new Set(c.map((k) => m.p.raum[k]))]; t = r.length < 4 ? `${satz(H)} ${NN(q)} ${r.length == 1 ? wo(s, q) : 'kann nur'} ${und(r.map((z) => b(inR(z))), 'oder')}${r.length == 1 ? '' : ' sein'}, ${N(o.e)} also auch.` : `${satz(H)} Einige Räume fallen für ${N(o.e)} weg.`; }
        else if (a == 'ohne') t = `${satz(H)} ${NN(q)} ${wo(s, q)} ${b(inR(m.p.raum[c[0]]))}, ${N(o.e)} also nicht.`;
        else { const rei = a == 'oben' || a == 'unten' || a == 'reihen' || !!K.REIHE?.[a], z = rei ? 'r' : 's', L1 = [...new Set(c.map((k) => linieVon(m, k)[rei ? 0 : 1]))].sort(), L2 = [...new Set(s.C[o.e].map((k) => linieVon(m, k)[rei ? 0 : 1]))].sort(), raus = [...new Set(vor.map((k) => linieVon(m, k)[rei ? 0 : 1]))].filter((l) => !L2.includes(l)).sort();
          const auch = `also ${raus.length < 3 && L2.length > 1 ? `nicht in ${b(lin(raus).replace('oder', 'und'))}` : `in ${b(lin(L2))}`}`;
          t = !['oben', 'unten', 'links', 'rechts', 'reihen', 'spalten'].includes(a) ? `${satz(H)} Damit fallen für ${N(o.e)} Felder weg.` : L1.length < 4 && (fest || L1.length < m.n - 1) ? `${satz(H)} ${NN(q)} ${L1.length == 1 ? wo(s, q) : 'kann nur'} in ${b(lin(L1))}${L1.length == 1 ? '' : ' sein'}, ${N(o.e)} ${auch}.` : `${satz(H)} ${NN(o.e)} ist ${auch}.`; }
        dazu({ text: t, leute: [H.wer, q == H.wer ? o.e : q], ...bild(o.e, vor) }); break; }
      case 'allein': { const H = m.H[o.h], q = o.q || H.wer, r = m.p.raum[s.C[q][0]]; tu([o]); dazu({ text: `${satz(H)} ${NN(q)} ${wo(s, q)} ${b(inR(r))}, ${N(o.e)} also nicht.`, leute: [H.wer, o.e], raeume: [r], ...bild(o.e, vor) }); break; }
      case 'voll': { const l = gleich((q) => q.t == 'voll' && q.h == o.h), H = m.H[o.h], d = sicher(m, s, zaehlt(m, H.h), H.h[1]); tu(l); const es = l.map((q) => N(q.e)); dazu({ text: `${satz(H)} ${d.length ? `${und(d.map((q, j) => j ? N(q) : NN(q)))} ${d.length > 1 ? 'sind' : 'ist'} dort. ` : ''}Also ${l.length > 1 ? 'sind' : 'ist'} ${und(es)} nicht ${b(inR(H.h[1]))}.`, leute: [...d, ...l.map((q) => q.e)], raeume: [H.h[1]], ...(l.length == 1 ? bild(o.e, vor) : {}) }); break; }
      case 'noetig': { const l = gleich((q) => q.t == 'noetig' && q.h == o.h), H = m.H[o.h], v = kann(m, s, zaehlt(m, H.h), H.h[1]); tu(l); dazu({ text: `${satz(H)} ${H.h[2] == 1 ? `Nur ${N(v[0])} kann dort sein.` : `Nur ${und(v.map(N))} können dort sein.`} Also ${l.length > 1 ? 'sind' : 'ist'} ${und(l.map((q) => N(q.e)))} ${b(inR(H.h[1]))}.`, leute: v, raeume: [H.h[1]], ...(l.length == 1 ? { ...bild(o.e, vor), weg: [] } : {}) }); break; }
      case 'regelRaum': { const l = gleich((q) => q.t == 'regelRaum'), z = l.map((q) => [q.r, sicher(m, s, leute(m), q.r)]); tu(l); const viel = z.filter((q) => q[1].length > 1), nix = z.filter((q) => q[1].length < 2);
        dazu({ text: `Beim <b>?</b> war genau eine Figur im Raum. ${viel.map(([r, d]) => `${gross(inR(r))} waren ${und(d.map(N))}.`).join(' ')}${viel.length && nix.length ? ' ' : ''}${nix.length ? `${gross(und(nix.map(([r]) => inR(r))))} war niemand.` : ''} Dort ist das <b>?</b> also nicht.`, leute: [...new Set(viel.flatMap((q) => q[1]))], raeume: l.map((q) => q.r), ...bild('?', vor), weg: [] }); break; }
      case 'regelVoll': { const l = gleich((q) => q.t == 'regelVoll'), r = raumVon(m, s.C['?']), [d] = sicher(m, s, leute(m), r); tu(l); dazu({ text: `Das <b>?</b> ist ${b(inR(r))}, und ${N(d)} auch. Dort war nur eine Figur, also ${l.length > 1 ? 'sind' : 'ist'} ${und(l.map((q) => N(q.e)))} woanders.`, leute: [d], raeume: [r], ...(l.length == 1 ? bild(o.e, vor) : {}) }); break; }
      case 'regelMuss': { const r = raumVon(m, s.C['?']); tu([o]); dazu({ text: `Das <b>?</b> ist ${b(inR(r))}. Genau eine Figur war auch dort, und das kann nur ${N(o.e)} sein.`, leute: [o.e], raeume: [r], ...bild(o.e, vor), weg: [] }); break; }
      case 'gruppe': { tu([o]); const l = und(o.L.map((q) => +q.slice(1) + 1)); dazu({ text: `${und(o.T.map((q, j) => j ? N(q) : NN(q)))} können nur in ${b((o.L[0][0] == 'r' ? 'Reihe ' : 'Spalte ') + l)} sein. Damit sind diese ${ZAHL[o.L.length]} ${o.L[0][0] == 'r' ? 'Reihen' : 'Spalten'} voll. Für ${N(o.e)} fallen sie weg.`, leute: o.T.filter((q) => q != '?'), linien: o.L, ...bild(o.e, vor) }); break; }
      case 'sperrt': { const l = gleich((q) => q.t == 'sperrt' && q.e == o.e && q.q == o.q); tu(l); dazu({ druck: `Wäre ${N(o.e)} in ${orte(l.map((q) => q.k))}, hätte ${N(o.q)} keinen Platz mehr. ${NN(o.e)} ist also nicht dort.`, text: `Wäre ${N(o.e)} auf ${l.length > 1 ? 'einem der durchgestrichenen Felder' : 'dem durchgestrichenen Feld'}, hätte ${N(o.q)} keinen Platz mehr. Also ${l.length > 1 ? 'fallen sie' : 'fällt es'} weg.`, leute: [o.q, o.e].filter((q) => q != '?'), ...bild(o.e, vor), felder: s.C[o.q].length > 1 ? s.C[o.q] : [] }); break; }
      case 'dabei': { const [v] = s.V, q = o.e == '?' ? v : '?'; tu([o]); dazu({ text: `${NN(v)} hat geflunkert und war mit dem <b>?</b> in einem Raum. Prüfe jedes Feld: Bleibt dann für ${N(q)} noch eins im selben Raum?`, leute: [v], ...bild(o.e, vor) }); break; }
      case 'streit': { const V0 = [...s.V], u = streit(m, s, o.tief); if (!u || !V0.some((q) => !u.wer.includes(q))) break; dazu({ text: 'Können alle Aussagen stimmen? Tu einmal so und schau, was passiert.' }); const a = alleWahr(s), z = bruch(m)(spiel(m, a, u.ops)); G.push(...gedanken(m, a, u.ops, z.e ? [z.e] : []).map((g) => ({ ...g, probe: true }))); tu([o]);
        const gut = V0.filter((q) => !s.V.has(q)); dazu({ text: `${z.e ? `Dann bleibt für ${N(z.e)} kein Feld.` : `Dann kann in ${b(LN(z.l))} niemand sein.`} Geflunkert ${u.wer.length > 1 ? `hat also ${und(u.wer.map(N), 'oder')}` : `hat also ${N(u.wer[0])}`}. ${gross(und(gut.map(N)))} ${gut.length > 1 ? 'sagen' : 'sagt'} die Wahrheit.`, leute: u.wer }); break; }
      case 'ertappt': tu([o]); dazu({ text: `${satz(m.H.find((H) => H.wer == o.v))} Das stimmt nicht mit dem Plan überein. ${NN(o.v)} hat also geflunkert, alle anderen sagen die Wahrheit.`, leute: [o.v], felder: [...s.C[o.v]] }); break;
      case 'ehrlich': tu([o]); dazu({ text: `${satz(m.H.find((H) => H.wer == o.v))} Das stimmt, ${N(o.v)} hat also nicht geflunkert.`, leute: [o.v], felder: [...s.C[o.v]] }); break;
      case 'probe': { const viele = gleich((q) => q.t == 'probe' && q.e == o.e); if (viele.length > 1) { tu(viele); dazu({ druck: `Probiere für ${N(o.e)} nacheinander aus: ${orte(viele.map((q) => q.k)).replace(' oder ', ' und ')}. Jedes Mal bleibt am Ende für jemanden kein Feld. Dort ist ${N(o.e)} also nicht.`, text: `Probiere die durchgestrichenen Felder für ${N(o.e)} nacheinander aus. Jedes Mal bleibt am Ende für jemanden kein Feld. Dort ist ${N(o.e)} also nicht.`, leute: [o.e].filter((q) => q != '?'), ...bild(o.e, vor), probe: true }); break; } const a = annahme(s, o); dazu({ druck: `Probiere etwas aus: Was wäre, wenn ${N(o.e)} in ${orte([o.k])} ist?`, text: `Probiere etwas aus: Was wäre, wenn ${N(o.e)} auf dem markierten Feld ist? (${T.stelle(o.k).replace(/<.?b>/g, '')})`, leute: [o.e].filter((q) => q != '?'), felder: [o.k] }); falle(a, o.tief, `${NN(o.e)} ist also nicht auf diesem Feld.`, { weg: [o.k] }, `${NN(o.e)} ist dort also nicht.`); tu([o]); break; }
      case 'unverdaechtig': dazu({ text: `Probiere etwas aus: Was wäre, wenn ${N(o.v)} flunkert? Dann sagen alle anderen die Wahrheit.`, leute: [o.v] }); falle(verdacht(m, s, o.v), o.tief, `${NN(o.v)} sagt also die Wahrheit.`, {}); tu([o]); break;
    }
  }
  function falle(a, tief, schluss, wie, papier) { for (const g of sackgasse(m, a, tief, schluss, wie, papier)) G.push(g); }
  return G;
}

/* Von einer Annahme bis zum Widerspruch, als Gedanken */
function sackgasse(m, a, tief, schluss, wie, papier) {
  const { N } = erzaehler(m), G = [], dazu = ({ papier, ...g }) => G.push({ ...(papier ? { druck: g.text.replace(/Das geht nicht\. .*$/, 'Das geht nicht. ' + papier) } : {}), wer: null, leute: [], felder: [], weg: [], linien: [], raeume: [], ...g });
  const w = widerspruch(m, a, tief), l = kuerze(m, { ...a, probe: true }, w.ops, bruch(m)), z = bruch(m)(spiel(m, a, l)), g = gedanken(m, a, l, z.e ? [z.e] : []); if (g.length < 6) G.push(...g.map((q) => ({ ...q, probe: true }))); else dazu({ text: 'Denke von dort aus weiter: Wer passt jetzt noch wohin?', druck: 'Trage es mit Bleistift ein und denke von dort aus weiter: Wer passt jetzt noch wohin?', leute: [], felder: wie.weg || [], probe: true });
  dazu({ text: `${z.e ? `Dann bleibt für ${N(z.e)} kein Feld.` : z.l ? `Dann kann in ${b(LN(z.l))} niemand sein.` : `Dann ist ${N(a.tat)} nicht beim <b>?</b>. Wer flunkert, muss aber dort sein.`} Das geht nicht. ${schluss}`, papier, leute: z.e && z.e != '?' ? [z.e] : [], linien: z.l ? [z.l] : [], ...wie });
  return G;
}
/* Im Fahrplan heißen die Reihen nach ihrem Ziel und die Spalten nach der Uhrzeit: aus „Reihe 2“ wird „Reihe Sydney“, aus „Spalte 3“ wird „Fahrt um 17 Uhr“ */
function fahrwort(f, t) {
  if (!f.fahrplan) return t; const ziel = f.karte.map((z) => f.raeume[[...z].find((k) => k != '.')].name), liste = (w, g) => t = t.replace(new RegExp(w + ' (\\d(?:(?:, | und | oder | bis )\\d)*)', 'g'), (_, l) => g(l));
  liste('Reihe', (l) => (/\D/.test(l) ? 'den Reihen ' : 'Reihe ') + l.replace(/\d/g, (n) => ziel[n - 1])); liste('Spalte', (l) => 'Fahrt um ' + l.replace(/\d/g, (n) => f.fahrplan.zeiten[n - 1].replace(/^\S+ /, ''))); return t.replace(/in <b>(?=Fahrt)/g, 'in der <b>');
}
/* ---------- Ein Schritt als Tipp mit Stufen ---------- */
function tipp(m, r, x = []) {
  const { f } = m, T = erzaehler(m), { N, NN } = T, e = r.figur, k = r.feld, S = [], leer = { wer: null, leute: [], felder: [], weg: [], linien: [], raeume: [] }, li = r.ops.find((o) => o.t == 'linie' && o.e == e), rest = m.E.filter((q) => !r.s0.da.has(q));
  if (rest.length == 1) {
    const L = linieVon(m, k), wer = e == '?' ? 'das <b>?</b>' : N(e); S.push({ ...leer, text: e == '?' ? 'Alle Figuren stehen schon. Jetzt fehlt nur noch das <b>?</b>.' : `Es fehlt nur noch ${wer}.`, leute: e == '?' ? [] : [e] }, { ...leer, text: 'Eine Reihe und eine Spalte sind noch leer. Findest du sie?' }, { ...leer, text: `${b(LN(L[0]))} und ${b(LN(L[1]))} sind leer. Wo sie sich treffen, ist ${wer}: ${T.ort(k)}.`, linien: L, felder: [k] });
  } else {
    const g = gedanken(m, r.s0, r.ops, [e], !m.f.luege), eigen = r.ops.some((o) => o.t == 'hinweis' && o.e == e), H = m.H.filter((h) => h.wer == e), wie = `Schau dir ${N(e)} an.`;
    S.push(li ? { ...leer, text: `Schau dir ${b(LN(li.l))} an. Wer kann dort überhaupt sein?`, linien: [li.l] } : { ...leer, ...(H.length && !m.f.luege && e != '?' ? { druck: `${wie} ${eigen ? 'Suche alle Felder, die zum Hinweis passen.' : 'Lies den Hinweis genau.'}` } : {}),
        text: e == '?' ? eigen ? 'Schau dir zuerst das <b>?</b> an. Was weißt du darüber?' : 'Jetzt lässt sich schon finden, wo das <b>?</b> ist.' : H.length && !m.f.luege && H.map(T.satz).join(' ').replace(/<.?b>/g, '').length < 130 ? `${wie} ${H.map(T.satz).join(' ')} ${eigen ? 'Welche Felder passen dazu?' : 'Was weißt du noch?'}` : `${wie} ${H.length && !m.f.luege ? 'Lies die Hinweise genau.' : 'Was weißt du schon?'}`, leute: e == '?' ? [] : [e] });
    /* Der Hinweis stand gerade schon da: nicht wiederholen, sondern sagen, was daraus folgt. Auf der Karte bleibt der ganze Satz */
    const ganz = H.map(T.satz).join(' '), n = g[0]?.felder.length; if (eigen && !li && S[0].text.includes(ganz) && g[0]?.text.startsWith(ganz)) { const zum = `${H.length > 1 ? 'Zu den Hinweisen' : 'Zum Hinweis'} von ${N(e)}`;
      g[0] = { ...g[0], druck: g[0].druck || g[0].text, text: n > 1 ? `${zum} passen ${T.felder(n)}. Sie sind im Plan markiert.` : `${zum} passt nur ein einziges Feld. Findest du es?` }; }
    S.push(...g, { ...leer, text: f.fahrplan ? `${NN(e)} fährt ${b(f.fahrplan.nach[m.p.raum[k]])}: ${b(f.fahrplan.zeiten[xy(k)[0]])}.` : `${NN(e)} ist ${T.ort(k)}: ${T.stelle(k)}.`, leute: e == '?' ? [] : [e], felder: [k] });
  }
  if (x.includes(k)) S.at(-1).text += ' Dein Kreuz dort kannst du wegnehmen.';
  const fest = (t) => t && fahrwort(f, t).replace(/(Reihe|Spalte) (?=\d)/g, '$1\u00a0'); // „Spalte 3“ bleibt beim Umbruch zusammen
  return { stufen: S.map((q) => ({ ...q, text: fest(q.text), ...(q.druck ? { druck: fest(q.druck) } : {}), leute: [...new Set(q.leute)] })), setzt: { figur: e, feld: k }, falsch: null, nimm: null, aufwand: r.aufwand };
}
/* Etwas Falsches steht schon da: erst nur sagen, dass etwas nicht stimmt, dann den Hinweis dazu, zuletzt die Figur */
function fehler(m, an, falsch) {
  const T = erzaehler(m), leer = { wer: null, leute: [], felder: [], weg: [], linien: [], raeume: [] }, { p } = m, alle = m.H.filter((H) => H.wer && !m.f.luege);
  const verletzt = (e) => alle.find((H) => H.wer == e && K.EINS[H.h[0]] && !K.EINS[H.h[0]](p, an[e], ...H.h.slice(1))) || alle.find((H) => K.ZWEI[H.h[0]] && (H.wer == e || H.h[1] == e) && an[H.wer] && an[H.h[1]] && !K.ZWEI[H.h[0]](p, an[H.wer], an[H.h[1]], ...H.h.slice(2)));
  const e = falsch.find((q) => q != '?' && verletzt(q)) || falsch.find((q) => q != '?') || '?', H = e != '?' && verletzt(e), S = [{ ...leer, text: `${falsch.length > 1 ? 'Hier stimmen ein paar Felder' : 'Hier stimmt ein Feld'} noch nicht. Vergleiche deinen Plan mit den Hinweisen.` }];
  if (H) S.push({ ...leer, text: `${T.satz(H)} Stimmt das in deinem Plan?`, leute: [H.wer], felder: [an[e]] });
  else S.push({ ...leer, text: e == '?' ? 'Das <b>?</b> ist noch nicht richtig. Suche zuerst alle Figuren.' : `Schau dir ${T.N(e)} an. Es gibt noch ein anderes Feld, auf das der Hinweis passt.`, leute: e == '?' ? [] : [e], felder: [an[e]] });
  S.push({ ...leer, text: `Nimm ${T.N(e)} wieder heraus. Danach hilft dir der nächste Tipp weiter.`, leute: e == '?' ? [] : [e], weg: [an[e]] });
  return { stufen: S, setzt: null, falsch, nimm: e };
}
const loesung = (f, e) => f.loesung[e] + '';
/* Fälle mit zwei Lesarten (kern.js, lesarten): der Fall, wie man ihn gerade lesen darf. Ohne Klärung zählen nur die sicheren Hinweise */
const lesung = new WeakMap(), MACH = (f, q) => ({ ...f, wisch: null, kopfueber: null, hinweise: q.hinweise, saetze: Object.fromEntries(Object.entries(q.saetze || {}).map(([p, l]) => [p, l.map((t) => t?.((id) => LE()[id].n))])) });
function gelesen(f, stand) {
  const l = K.lesarten(f); if (!l) return f; if (!lesung.has(f)) lesung.set(f, { sicher: MACH(f, { hinweise: l.sicher }), alle: l.L.map((q) => MACH(f, q)) });
  const g = lesung.get(f); return stand.fest ? g.alle[l.gilt] : g.sicher;
}
/* Die falsche Lesart annehmen und zeigen, dass es nicht geht */
function lies(f, l, an) {
  const falsch = 1 - l.gilt, m = modell(lesung.get(f).alle[falsch]), s = anfang(m, an), nm = m.name, leute = f.wisch ? [f.wisch.wer] : f.kopfueber.leute, leer = { wer: null, leute: [], felder: [], weg: [], linien: [], raeume: [] };
  let tief = 1; while (tief < 6 && !widerspruch(m, s, tief)) tief++;
  const G = sackgasse(m, s, tief, l.L[l.gilt].also(nm), {});
  return { stufen: [{ ...leer, text: `${f.wisch ? `Der Zettel von ${b(nm(leute[0]))} lässt sich auf zwei Arten lesen.` : `${und(leute.map((q) => b(nm(q))), 'oder')} hing kopfüber.`} Prüfe beides nacheinander.`, leute }, { ...leer, text: `Was wäre, ${l.L[falsch].frage(nm)}?`, leute: f.wisch ? leute : [leute[falsch]], probe: true }, ...G].map((q) => ({ ...q, leute: [...new Set(q.leute)] })), setzt: null, lesart: l.gilt, falsch: null, nimm: null };
}
function naechster(f, stand = {}) {
  const m = modell(gelesen(f, stand)), an = {}; for (const e of m.E) if (stand.an?.[e]) an[e] = stand.an[e];
  const falsch = m.E.filter((e) => an[e] && an[e] != loesung(f, e)); if (falsch.length) return fehler(m, an, falsch);
  if (m.E.every((e) => an[e] || f.fahrplan && e == '?')) return null;
  const l = K.lesarten(f); if (l && !stand.fest) {   // zwei Lesarten: erst alles, was in jedem Fall gilt, dann die falsche widerlegen
    const leicht = schritt(m, an, 3); return leicht ? tipp(m, leicht, stand.x) : lies(f, l, an); }
  const r = schritt(m, an); if (r) return tipp(m, r, stand.x);
  const e = m.E.find((q) => !an[q]), T = erzaehler(m), k = loesung(f, e); // sollte nie vorkommen, tools/tipps_test.js prüft das
  return { stufen: [{ text: `Hier hilft nur Ausprobieren. ${T.NN(e)} ist ${T.ort(k)}: ${T.stelle(k)}.`, leute: [], felder: [k], weg: [], linien: [], raeume: [] }], setzt: { figur: e, feld: k }, falsch: null, nimm: null, geraten: true };
}
function weg(f) { const an = {}, l = []; for (let t, fest = 0; (t = naechster(f, { an, fest }));) { l.push(t); if (t.setzt) an[t.setzt.figur] = t.setzt.feld; else fest = 1; } return l; }
/* Tippkarten zum Ausschneiden, der Reihe nach: { nr, figur, kopf, gedanken, loesung }. Auf Papier ist nichts markiert, deshalb nennt druck die Felder */
function karten(f) { return weg(f).map((t, i) => { const T = t.stufen.map((s) => s.druck || s.text); return { nr: i + 1, figur: t.setzt?.figur, kopf: T.length > 1 ? T[0] : '', gedanken: T.slice(1, -1), loesung: T.at(-1), geraten: !!t.geraten }; }); }
/* Zahlen an den Rand eines gezeichneten Plans setzen, damit „Reihe 3, Spalte 2“ auf Papier leicht zu finden ist */
function mitZahlen(svg, reihen, spalten) {
  const z = (x, y, n) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="40" fill="#2b2030">${n}</text>`;
  return svg.replace(/viewBox="(\S+) (\S+) (\S+) ([^"]+)"/, (_, x, y, w, h) => `viewBox="${x - 44} ${y - 44} ${+w + 44} ${+h + 44}"`).replace(/<\/svg>\s*$/, () => { const [, x, y] = svg.match(/viewBox="(\S+) (\S+)/), nr = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    return nr(spalten, (i) => z(i * 100 + 50, y - 10, i + 1)) + nr(reihen, (i) => z(x - 22, i * 100 + 64, i + 1)) + '</svg>'; });
}
return { naechster, weg, karten, mitZahlen };
})();
if (typeof module != 'undefined') module.exports = Tipps;

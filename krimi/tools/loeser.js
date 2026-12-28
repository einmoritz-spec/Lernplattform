// Vollständige Suche: alle Belegungen eines Falls, die zu den Hinweisen passen (höchstens `grenze`).
const Kern = require('../js/kern.js'), Leute = require('../js/leute.js');
const kind = (p) => !!Leute.L[p].k;
function regeln(f, ohne) {
  const eins = [], zwei = [], alle = [];
  const dazu = (wer, [k, ...a]) => {
    if (Kern.EINS[k]) eins.push([wer, (p, q) => Kern.EINS[k](p, q, ...a)]);
    if (Kern.ZWEI[k]) zwei.push([wer, a[0], (p, q, r) => Kern.ZWEI[k](p, q, r, a[1])]);
    if (Kern.ALLE[k]) alle.push((p, s) => Kern.ALLE[k](p, s, wer, ...a, ...(k == 'kinder' ? [kind] : [])));
  };
  for (const p of f.personen) if (p != ohne) for (const h of f.hinweise[p]) dazu(p, h);
  for (const h of f.spuren || []) h[0] == 'zahl' || h[0] == 'kinder' ? dazu(null, h) : dazu(h.at(-1), h.slice(0, -1));
  for (const [wer, h] of f.regeln || []) dazu(wer, h);
  for (const r in f.schilder || {}) dazu(null, ['zahl', r, f.schilder[r]]);
  return { eins, zwei, alle };
}
function suche(f, { ohne, grenze = 1e6 } = {}) {
  const p = Kern.plan(f), { eins, zwei, alle } = regeln(f, ohne), wer = [...f.personen, '?'], aus = [], pos = {};
  const kand = {}; for (const w of wer) kand[w] = p.frei.filter((k) => eins.every(([a, g]) => a != w || g(p, k)));
  const passt = (a, k, b, q) => { const [x, y] = k.split(','), [u, v] = q.split(','); return x != u && y != v && zwei.every(([c, d, g]) => c == a && d == b ? g(p, k, q) : c == b && d == a ? g(p, q, k) : true); };
  (function geh(kand) {
    if (aus.length >= grenze) return;
    const rest = wer.filter((w) => !pos[w]);
    if (!rest.length) { if (alle.every((g) => g(p, pos))) aus.push({ ...pos }); return; }
    const w = rest.reduce((a, b) => kand[b].length < kand[a].length ? b : a);
    for (const k of kand[w]) { const neu = {}; let ok = true; for (const v of rest) if (v != w && !(neu[v] = kand[v].filter((q) => passt(w, k, v, q))).length) { ok = false; break; }
      if (ok) { pos[w] = k; geh(neu); delete pos[w]; } if (aus.length >= grenze) return; }
  })(kand);
  return aus;
}
// Wer war allein mit dem Gesuchten im Raum? null, wenn niemand oder mehrere
const taeter = (f, s) => { const p = Kern.plan(f), l = f.personen.filter((w) => p.raum[s[w]] == p.raum[s['?']]); return l.length == 1 ? l[0] : null; };
// Lösungen mit allen Regeln. eng = auch ohne die Regel „allein im Raum“ eindeutig
function loesungen(f, grenze) {
  if (f.luege) { // genau eine Aussage ist falsch: die der gesuchten Figur
    const p = Kern.plan(f); return f.personen.flatMap((l) => suche(f, { ohne: l }).filter((s) => taeter(f, s) == l && !Kern.EINS[f.hinweise[l][0][0]](p, s[l], ...f.hinweise[l][0].slice(1)))); }
  // zwei Lesarten: beide durchrechnen. rest: die Regel „allein im Raum“ gilt nicht
  const l = Kern.lesarten(f); return (l ? l.L.map((q) => ({ ...f, hinweise: q.hinweise })) : [f]).flatMap((g) => suche(g, { grenze })).filter((s) => f.rest || taeter(f, s));
}
module.exports = { suche, loesungen, taeter, kind };

// Auswertung der Meldungen für „Meine Schüler“ – ohne Oberfläche, geprüft in schueler/test/auswertung_test.mjs.
// Was ein Schülergerät schickt, ist fremd: sauber() lässt nur bekannte Felder mit begrenzten Werten durch, angezeigt wird es nur als Text.
const TAG = 864e5, FAECHER = ['mathe', 'englisch'];
const zahl = (v, max = 1e6) => (Number.isFinite(v) ? Math.min(Math.max(v, 0), max) : 0);
const wort = (v, n = 300) => (typeof v === 'string' ? v.slice(0, n) : typeof v === 'number' ? String(v) : '');
const liste = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []).filter((x) => x && typeof x === 'object');

export function sauber(d, jetzt = Date.now()) {
  d = d && typeof d === 'object' ? d : {};
  const kopf = (x) => ({ x: x.x, u: wort(x.u, 120), t: wort(x.t, 120) || wort(x.u, 120) || 'Übung', th: wort(x.th, 120) });
  const e = liste(d.e, 20000).filter((x) => FAECHER.includes(x.x)).map((x) => {
    const n = zahl(x.n, 1000), h = x.h && typeof x.h === 'object' ? { tipps: zahl(+x.h.tipps, 99), muster: !!x.h.muster, loesung: !!x.h.loesung } : null;
    return { ...kopf(x), i: wort(x.i, 80), st: wort(x.st, 20), art: wort(x.art, 20), z: Math.min(zahl(x.z, 1e14), jetzt), d: zahl(x.d, 4 * 3600), n, ok: Math.min(zahl(x.ok, 1000), n), fertig: !!x.fertig,
      h: h && (h.tipps || h.muster || h.loesung) ? h : null, f: liste(x.f, 8).map((y) => ({ q: wort(y.q, 420), e: wort(y.e, 320), r: wort(y.r, 320) })) };
  });
  const w = liste(d.w, 20000).filter((x) => FAECHER.includes(x.x) && /^\d{4}-\d\d-\d\d$/.test(x.wo)).map((x) => ({ ...kopf(x), wo: x.wo, a: zahl(x.a), n: zahl(x.n), ok: zahl(x.ok), d: zahl(x.d) }));
  const s = Object.fromEntries(FAECHER.filter((x) => d.s?.[x] && typeof d.s[x] === 'object').map((x) => [x, d.s[x]])); // Lernstand: roh, wird beim Öffnen vom Fach selbst gesäubert
  return { zeit: Math.min(zahl(d.zeit, 1e14), jetzt), e, w, s };
}
/* Meldungen mehrerer Geräte eines Schülers zusammen, neueste zuerst */
export function zusammen(bloecke, jetzt = Date.now()) {
  const l = bloecke.map((b) => sauber(b, jetzt)), e = new Map();
  for (const b of l) for (const x of b.e) e.set(x.i || Symbol('ohne'), x);
  // Lernstand je Fach vom Gerät, auf dem zuletzt in diesem Fach geübt wurde
  const s = {}, neu = {};
  for (const b of l) for (const [x, d] of Object.entries(b.s)) { const z = Math.max(0, ...b.e.filter((y) => y.x === x).map((y) => y.z)); if (!(x in s) || z > neu[x]) { s[x] = d; neu[x] = z; } }
  return { s, zeit: Math.max(0, ...l.map((b) => b.zeit)), e: [...e.values()].sort((a, b) => b.z - a.z), w: l.flatMap((b) => b.w) };
}
/* Anteil richtig: bei mehreren Teilaufgaben deren Quote, sonst fehlerfrei und ohne Hilfe gelöst; null = nicht beendet */
export const quote = (x) => (!x.fertig ? null : x.n ? x.ok / x.n : x.f.length || x.h ? 0 : 1);
/* Selbst gelöst: Eine nur angesehene Musterlösung zählt nicht als gelöste Aufgabe */
const geloest = (x) => x.fertig && !x.h?.muster;
const mittel = (l) => (l.length ? l.reduce((s, v) => s + v, 0) / l.length : null);
export const ampel = (q) => (q == null ? 'grau' : q >= 0.8 ? 'gruen' : q >= 0.5 ? 'gelb' : 'rot');
export const tagNr = (z) => { const d = new Date(z); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / TAG); };

function themen(e) {
  const m = new Map();
  for (const x of e) { const k = x.x + '|' + x.u, t = m.get(k) || { x: x.x, u: x.u, t: x.t, th: x.th, st: x.st, l: [] }; t.l.push(x); if (x.st !== t.st) t.st = ''; m.set(k, t); } // Stufe nur, wenn alle dieselbe haben
  return [...m.values()].map((t) => { const q = t.l.map(quote).filter((v) => v != null); return { ...t, geloest: q.length, q: mittel(q.slice(0, 10)) }; }).sort((a, b) => (a.q ?? 2) - (b.q ?? 2) || b.l.length - a.l.length);
}
export function uebersicht({ e }, jetzt = Date.now()) {
  const heute = tagNr(jetzt), tage = Array(14).fill(0);
  for (const x of e) { const i = 13 - (heute - tagNr(x.z)); if (geloest(x) && i >= 0 && i < 14) tage[i]++; }
  // „sitzt nicht“: aus den letzten vier Wochen, mindestens zwei beendete Übungen
  const hakt = themen(e.filter((x) => heute - tagNr(x.z) < 28)).filter((t) => t.geloest >= 2 && t.q < 0.8);
  return { letzte: e[0]?.z || 0, woche: tage.slice(-7).reduce((a, b) => a + b, 0), tage, hakt };
}
/* Wochensummen (Einträge, die das Schülergerät schon zusammengefasst hat) je Übung */
export function frueher({ w }) {
  const m = new Map();
  for (const x of w) { const k = x.x + '|' + x.u, t = m.get(k) || { x: x.x, t: x.t, a: 0, n: 0, ok: 0, wo: '' }; t.a += x.a; t.n += x.n; t.ok += Math.min(x.ok, x.n); if (x.wo > t.wo) t.wo = x.wo; m.set(k, t); }
  return [...m.values()].sort((a, b) => b.wo.localeCompare(a.wo));
}
/* alles seit einem Zeitpunkt (letzte Stunde) */
export function seit({ e }, ab) {
  const l = e.filter((x) => x.z >= ab), fertig = l.filter(geloest), geuebt = fertig.filter((x) => x.art !== 'arbeit'), th = themen(l);
  const hakt = th.map((t) => {
    const gruende = [], muster = t.l.filter((x) => x.h?.muster || x.h?.loesung).length, abbruch = t.l.filter((x) => !x.fertig).length, fehl = t.l.filter((x) => x.f.length || (x.fertig && x.ok < x.n)).length;
    if (t.l[0].art === 'arbeit') gruende.push(...t.l.slice(0, 3).map((x) => `${String(x.ok).replace('.', ',')} von ${x.n} Punkten`));
    else if (fehl) { // Englisch zählt einzelne Fragen, Mathe ganze Aufgaben
      const f = t.l.filter((x) => x.n && x.fertig), n = f.reduce((s, x) => s + x.n, 0);
      gruende.push(n ? `${f.reduce((s, x) => s + x.ok, 0)} von ${n} Antworten richtig` : `${fehl} von ${t.l.length} mit Fehlern`);
    }
    if (muster) gruende.push(`Lösung ${muster}-mal geöffnet`);
    if (abbruch) gruende.push(`${abbruch}-mal abgebrochen`);
    return { ...t, gruende, beispiele: [...new Map(t.l.flatMap((x) => x.f).filter((f) => f.e).map((f) => [f.q + '|' + f.e, f])).values()].sort((a, b) => (a.e === 'keine Antwort') - (b.e === 'keine Antwort')).slice(0, 3) };
  }).filter((t) => t.gruende.length && (t.q == null || t.q < 0.8));
  return { n: fertig.length, ohneHilfe: geuebt.length ? geuebt.filter((x) => !x.h).length / geuebt.length : null, sek: l.reduce((s, x) => s + x.d, 0), tage: new Set(l.map((x) => tagNr(x.z))).size, themen: th, hakt };
}

// Eingaben aus Links werden streng geprüft: nur erwartete Felder, Typen, Längen und erlaubte Werte.
// Dieselben Prüfungen gelten beim Lesen gespeicherter Texte. Ohne DOM, damit tools/links_pruefen.mjs sie direkt testen kann.

export const CATS = ['grammatik', 'rechtschreibung', 'wortwahl', 'zeichen', 'stil', 'inhalt', 'lob'];
const MAX_CODE = 2e6, MAX_BYTES = 4e6, MAX_TEXT = 2e5;

// ---------- Link-Code auspacken (mit Obergrenze für die entpackte Größe)
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export async function unpack(code){
  if(typeof code !== 'string' || code.length > MAX_CODE || !/^[A-Za-z0-9+/_-]+=*$/.test(code)) throw new Error('Ungültiger Link');
  const reader = new Blob([unb64(code)]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const chunks = []; let n = 0;
  for(;;){
    const { done, value } = await reader.read();
    if(done) break;
    n += value.length;
    if(n > MAX_BYTES){ reader.cancel().catch(() => {}); throw new Error('Link zu groß'); }
    chunks.push(value);
  }
  return JSON.parse(await new Blob(chunks).text());
}

// ---------- Bausteine
const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
const str = (v, max) => typeof v === 'string' ? v.slice(0, max) : '';
const int = (v, max = 1e9) => Number.isFinite(v) && v > 0 ? Math.min(max, Math.floor(v)) : 0;
const list = (v, max) => Array.isArray(v) ? v.slice(0, max) : [];
// Schlüssel für Objekte: keine Namen, die jedes Objekt schon mitbringt
export const safeKey = (k, max = 300) => typeof k === 'string' && k && k.length <= max && !(k in Object.prototype) && k !== 'prototype' ? k : '';
// Wörter dürfen „constructor“ heißen – nur „__proto__“ kann kein Schlüssel sein
const wordKey = k => typeof k === 'string' && k && k !== '__proto__' ? k.slice(0, 300) : '';
const map = (o, key, value, max = 20000) => {
  const out = {};
  if(isObj(o)) Object.keys(o).slice(0, max).forEach(k => {
    const nk = key(k); if(!nk) return;
    const v = value(o[k]); if(v !== null) out[nk] = v;
  });
  return out;
};

// ---------- Anmerkungen: im Link als [start, ende, art, besser, kommentar, regel], gespeichert als Objekt
export function cleanMarks(marks, textLen){
  return list(marks, 2000).map(m => {
    if(Array.isArray(m)) m = { s: m[0], e: m[1], c: m[2], fix: m[3], note: m[4], r: m[5] };
    if(!isObj(m) || !Number.isInteger(m.s) || !Number.isInteger(m.e) || m.s < 0 || m.e <= m.s || m.s >= textLen) return null;
    return { s: m.s, e: Math.min(m.e, textLen), c: CATS.includes(m.c) ? m.c : 'grammatik', fix: str(m.fix, 1000), note: str(m.note, 5000), r: safeKey(m.r, 80) };
  }).filter(Boolean);
}

// ---------- Schüler → Korrektur
export function cleanSubmission(o){
  if(!isObj(o) || o.v !== 1 || !str(o.id, 300) || typeof o.tx !== 'string') throw new Error('Unbekanntes Format');
  return { v: 1, id: str(o.id, 300), ti: str(o.ti, 300), ta: str(o.ta, 2e4), tx: str(o.tx, MAX_TEXT), n: str(o.n, 40).trim(), d: int(o.d, 8.64e15) };
}
// ---------- Korrektur → Schüler
export function cleanFeedback(o){
  if(!isObj(o) || o.v !== 1 || !str(o.id, 300) || typeof o.tx !== 'string' || !Array.isArray(o.m)) throw new Error('Unbekanntes Format');
  const tx = str(o.tx, MAX_TEXT);
  return { v: 1, id: str(o.id, 300), ti: str(o.ti, 300), ta: str(o.ta, 2e4), tx, m: cleanMarks(o.m, tx.length), c: str(o.c, 2e4), d: int(o.d, 8.64e15) };
}

// ---------- Lernstand übertragen
const answers = v => list(v, 30).filter(x => typeof x === 'string' || typeof x === 'number').map(x => String(x).slice(0, 1000));
function cleanMistake(m){
  if(!isObj(m) || !isObj(m.it) || !str(m.k, 4000) || (m.f !== 's' && m.f !== 'm')) return null;
  const it = m.it; let clean;
  if(m.f === 's'){
    if(!str(it.sentence, 4000)) return null;
    clean = { sentence: str(it.sentence, 4000) };
    if(Array.isArray(it.blanks)) clean.blanks = list(it.blanks, 30).map(answers);
    else clean.answers = answers(it.answers);
    if(clean.blanks ? !clean.blanks.length || clean.blanks.some(b => !b.length) : !clean.answers.length) return null;
  } else {
    const options = answers(it.options);
    if(!str(it.question, 4000) || options.length < 2 || !Number.isInteger(it.correctIndex) || it.correctIndex < 0 || it.correctIndex >= options.length) return null;
    clean = { question: str(it.question, 4000), options, correctIndex: it.correctIndex };
  }
  return { k: str(m.k, 4000), f: m.f, it: clean, src: str(m.src, 300), t: int(m.t, 8.64e15) };
}
const cleanRun = r => isObj(r) ? { t: int(r.t, 8.64e15), ok: int(r.ok, 1e5), bad: int(r.bad, 1e5), streak: int(r.streak, 1e5),
  parts: Array.isArray(r.parts) ? list(r.parts, 30).map(p => str(p, 100)) : null } : null;

export function cleanTransfer(o){
  if(!isObj(o) || o.v !== 1) throw new Error('Unbekanntes Format');
  return {
    v: 1,
    p: map(o.p, k => safeKey(k), x => Array.isArray(x) ? [int(x[0], 1e6), int(x[1], 1e6), x[2] ? 1 : 0] : null),
    w: list(o.w, 20000).map(w => {
      if(!Array.isArray(w) || !str(w[0], 300)) return null;
      const forms = str(w[3], 100) && str(w[4], 100) ? [str(w[3], 100), str(w[4], 100)] : [];
      return [str(w[0], 300), str(w[1], 1000), str(w[2], 300), ...forms];
    }).filter(Boolean),
    l: map(o.l, wordKey, v => Math.max(1, int(v, 5))),
    d: map(o.d, wordKey, v => str(v, 1000) || null),
    s: map(o.s, k => safeKey(k), v => int(v, 1e6)),
    b: map(o.b, k => safeKey(k), v => Array.isArray(v) ? v.slice(-200).map(cleanRun).filter(Boolean) : null, 500),
    k: Number.isInteger(o.k) && o.k >= 5 && o.k <= 12 ? o.k : null,
    x: list(o.x, 5000).map(k => safeKey(k)).filter(Boolean),
    ...(Array.isArray(o.m) ? { m: o.m.slice(0, 300).map(cleanMistake).filter(Boolean) } : {})
  };
}

// ---------- gespeicherte Texte (Schreibheft) beim Lesen
// Unbekannte Felder bleiben erhalten, damit beim nächsten Speichern nichts verloren geht.
const time = v => Number.isFinite(v) ? v : 0;
const own = v => typeof v === 'string' ? v : '';
const localHref = v => typeof v === 'string' && /^#\/[^\s"'<>`\\]*$/.test(v) ? v : '';
export function cleanEntries(all){
  return (Array.isArray(all) ? all : []).filter(e => isObj(e) && typeof e.id === 'string').map(e => ({
    ...e,
    title: own(e.title), task: own(e.task), href: localHref(e.href), draft: own(e.draft), text: own(e.text),
    created: time(e.created), updated: time(e.updated),
    versions: (Array.isArray(e.versions) ? e.versions : []).filter(isObj).map(v => ({
      ...v, t: time(v.t), text: own(v.text), words: int(v.words), errs: int(v.errs), rules: map(v.rules, k => safeKey(k, 80), n => int(n)) })),
    feedback: (Array.isArray(e.feedback) ? e.feedback : []).filter(isObj).map(f => ({
      ...f, t: time(f.t), text: own(f.text), comment: own(f.comment), seen: !!f.seen, marks: cleanMarks(f.marks, own(f.text).length) }))
  }));
}

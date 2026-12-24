// Alles, was im Browser gespeichert wird (localStorage): Fortschritt, Wortliste, Karteikarten, Einstellungen
const P = 'lae.';
const read = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
// Speicher voll oder gesperrt: Fenster-Ereignis 'speicher-voll' (höchstens alle 30 s), damit die Oberfläche warnen kann
let gemeldet = 0;
const write = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch {
  if(Date.now() - gemeldet < 30000) return;
  gemeldet = Date.now(); window.dispatchEvent(new CustomEvent('speicher-voll'));
} };
// Nachschlage-Objekte ohne geerbte Schlüssel („constructor“ ist auch nur ein Wort)
const obj = (k, v = read(k, {})) => Object.assign(Object.create(null), v && typeof v === 'object' ? v : {});
const wordList = () => [].concat(read('words', []) || []).filter(w => w && typeof w.en === 'string').map(w => ({ ...w, de: String(w.de ?? '') }));
const KEYS = ['progress', 'totals', 'words', 'leitner', 'settings', 'last', 'speed', 'drafts', 'dict', 'mistakes', 'manual', 'texts', 'blitz'];

// Zahlen aus dem Speicher (auch aus geladenen Sicherungen) sind wirklich Zahlen – sie landen in Balken und Tabellen
const zahl = (v, d = 0) => { const n = Number(v); return Number.isFinite(n) ? n : d; };
const stand = () => { const o = obj('progress'); for(const k in o){ const r = o[k]; if(!r || typeof r !== 'object'){ delete o[k]; continue; }
  o[k] = { ...r, ...(r.best == null ? {} : { best: zahl(r.best) }), ...(r.total == null ? {} : { total: zahl(r.total) }) }; } return o; };
// ok, all und streak der Trainer, auch in verschachtelten Ständen
const bilanz = o => { if(o && typeof o === 'object') for(const k in o){ if(/^(ok|all|bad|streak)$/.test(k) && typeof o[k] !== 'object') o[k] = zahl(o[k]); else bilanz(o[k]); } };
const runden = l => (Array.isArray(l) ? l : []).filter(x => x && typeof x === 'object').map(x => ({ ...x, t: zahl(x.t), ok: zahl(x.ok), bad: zahl(x.bad), streak: zahl(x.streak) }));

let progress = stand();
let totals = obj('totals');
let manual = obj('manual');   // selbst abgehakte Einträge/Runden: key → true
const covers = id => { if(manual[id]) return true; for(const k in manual) if(id.startsWith(k + '/')) return true; return false; };

const emit = () => window.dispatchEvent(new CustomEvent('progress'));

export const store = {
  // ---------- Fortschritt: id → {best, total, done}
  result: id => progress[id],
  progressAll: () => progress,
  isDone: id => !!(progress[id] && progress[id].done) || covers(id),
  isManual: key => !!manual[key],
  covered: id => covers(id),
  setManual(key, on){ if(on) manual[key] = true; else delete manual[key]; write('manual', manual); emit(); },
  save(id, correct, total){
    const prev = progress[id] || {};
    progress[id] = { best: Math.max(prev.best || 0, correct), total, done: !!prev.done || (total > 0 && correct === total), t: Date.now() };
    write('progress', progress); emit();
  },
  markDone(id, done = true){
    progress[id] = { ...(progress[id] || {}), done, t: Date.now() };
    write('progress', progress); emit();
  },
  countDone(prefix){ if(covers(prefix.replace(/\/$/, ''))) return Infinity; let n = 0; for(const k in progress) if(k.startsWith(prefix) && progress[k].done) n++; return n; },
  // Anteil erledigter Übungen über mehrere Einträge (0–1), Summen kommen aus dem Manifest
  share(list){ let n = 0, d = 0; list.forEach(e => { if(!e.n) return; n += e.n; d += Math.min(e.n, this.countDone(e.key + '/')); }); return n ? d / n : 0; },
  setTotal(prefix, n){ if(totals[prefix] !== n){ totals[prefix] = n; write('totals', totals); } },
  total: prefix => totals[prefix] || 0,
  prefixDone(prefix){ if(covers(prefix)) return true; const t = totals[prefix]; return t > 0 && this.countDone(prefix + '/') >= t; },

  // ---------- Meine Fehler: falsch beantwortete Sätze und Fragen zum Wiederholen
  mistakes: () => read('mistakes', []),
  addMistake(m){
    const list = read('mistakes', []).filter(x => x.k !== m.k);
    list.unshift({ ...m, t: Date.now() });
    write('mistakes', list.slice(0, 300));
  },
  removeMistake(k){ const list = read('mistakes', []); const n = list.filter(x => x.k !== k); if(n.length !== list.length) write('mistakes', n); },
  clearMistakes(){ write('mistakes', []); },

  // ---------- Wortliste
  words: wordList,
  // extra (z. B. forms: {past, pp} bei unregelmäßigen Verben) wird auch bei schon vorhandenen Wörtern ergänzt
  addWord(en, de, source, extra){
    const list = wordList();
    const old = list.find(w => w.en.toLowerCase() === en.toLowerCase());
    if(old){
      let changed = false, merged = false;
      if(extra) Object.keys(extra).forEach(k => { if(old[k] == null){ old[k] = extra[k]; changed = true; } });
      // weitere Bedeutung (like = mögen, später like = wie): ergänzen statt die alte stehen zu lassen
      const has = old.de.toLowerCase().split(/\s*[;,/]\s*/);
      const neu = String(de).split(/\s*;\s*/).filter(x => x && !x.toLowerCase().split(/\s*[,/]\s*/).every(y => has.includes(y)));
      if(neu.length){ old.de = [old.de, ...neu].join('; '); changed = merged = true; }
      if(changed) write('words', list);
      return merged ? 'merged' : false;
    }
    list.unshift({ en, de, source: source || '', date: new Date().toISOString().slice(0, 10), ...(extra || {}) });
    write('words', list); return true;
  },
  removeWord(en){ write('words', wordList().filter(w => w.en !== en)); },
  clearWords(){ write('words', []); },

  // ---------- eigenes Wörterbuch (Übersetzungen, die man selbst einträgt)
  dict: () => obj('dict'),
  addDict(en, de){ const d = obj('dict'); d[en] = de; write('dict', d); },

  // ---------- Karteikarten (Leitner-Fächer 1–5)
  box: en => Math.min(5, Math.max(1, Math.round(zahl(obj('leitner')[en], 1)))),
  setBox(en, b){ const l = obj('leitner'); l[en] = b; write('leitner', l); },

  // ---------- Blitzrunden-Statistik: je Runde Zeitpunkt, richtig, falsch, längste Serie
  blitzRuns: k => runden(obj('blitz')[k]),
  blitzAll: () => { const b = obj('blitz'); for(const k in b) b[k] = runden(b[k]); return b; },
  addBlitzRun(k, run){ const b = obj('blitz'); (b[k] = b[k] || []).push({ t: Date.now(), ...run }); b[k] = b[k].slice(-200); write('blitz', b); },

  // ---------- Blitzrunden-Rekorde
  best: k => zahl(obj('speed')[k]),
  setBest(k, v){ const s = obj('speed'); if(v > (s[k] || 0)){ s[k] = v; write('speed', s); return true; } return false; },

  // ---------- Entwürfe (Schreibaufgaben)
  draft: k => obj('drafts')[k] || '',
  setDraft(k, v){ const d = obj('drafts'); d[k] = v; write('drafts', d); },

  // ---------- Einstellungen
  settings(){ const s = read('settings', null); if(!s || typeof s !== 'object') return { rate: 1, voice: '', sideCollapsed: false, levels: {} };
    if(s.rate != null) s.rate = zahl(s.rate, 1); if(s.klasse != null) s.klasse = zahl(s.klasse, 0) || undefined;
    for(const k in s) bilanz(s[k]);   // Bilanzen der Trainer
    return s; },
  set(key, value){ const s = this.settings(); s[key] = value; write('settings', s); },

  // ---------- Zuletzt geöffnet
  last: () => { const l = read('last', null); return l && typeof l.title === 'string' && /^#\//.test(l.href) ? l : null; },
  setLast(v){ write('last', v); },

  // ---------- Sichern / Laden / Zurücksetzen
  exportAll(){ const o = { app: 'lernapp-englisch', version: 2, date: new Date().toISOString() }; KEYS.forEach(k => o[k] = read(k, null)); return o; },
  importAll(o){
    if(!o || typeof o !== 'object') throw new Error('Ungültige Datei');
    // Altes Format der Einzel-HTML-Version übernehmen
    if(o.wordList) write('words', o.wordList.map(w => ({ en: w.en, de: w.de, source: w.source || '', date: '' })));
    if(o.dictExtra) write('dict', o.dictExtra);
    KEYS.forEach(k => { if(o[k] != null) write(k, o[k]); });
    this.reload();
  },
  reload(){ progress = stand(); totals = obj('totals'); manual = obj('manual'); emit(); },
  // alles, was Lernstand ist; Wortliste, Karteikarten, Texte und Einstellungen bleiben
  resetProgress(){
    progress = obj('progress', {}); manual = obj('manual', {});
    ['progress', 'manual', 'speed', 'blitz'].forEach(k => write(k, {}));
    write('mistakes', []);
    // Häkchen der Checklisten gehören zum Lernstand, die Texte selbst nicht
    const d = obj('drafts'); for(const k in d) if(k.endsWith('/check')) delete d[k]; write('drafts', d);
    try { localStorage.removeItem(P + 'tagesmix'); } catch {}
    emit();
  }
};

// zweiter Tab oder Fenster: dessen Stand übernehmen, sonst überschreibt der nächste Speichervorgang ihn
window.addEventListener('storage', e => { if(e.key === null || ['progress', 'totals', 'manual'].some(k => e.key === P + k)) store.reload(); });

// Alte Wortliste aus der Einzel-HTML-Version automatisch übernehmen
try {
  const old = JSON.parse(localStorage.getItem('englishAppWordList') || 'null');
  if(old && old.length && !localStorage.getItem(P + 'words')){
    write('words', old.map(w => ({ en: w.en, de: w.de, source: w.source || '', date: '' })));
    const dictOld = JSON.parse(localStorage.getItem('englishAppDictExtra') || '{}');
    write('dict', dictOld);
  }
} catch {}

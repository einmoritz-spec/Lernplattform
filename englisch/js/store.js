// Alles, was im Browser gespeichert wird (localStorage): Fortschritt, Wortliste, Karteikarten, Einstellungen
const P = 'lae.';
const read = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch {} };
const KEYS = ['progress', 'totals', 'words', 'leitner', 'settings', 'last', 'speed', 'drafts', 'dict', 'mistakes', 'manual', 'texts', 'blitz'];

let progress = read('progress', {});
let totals = read('totals', {});
let manual = read('manual', {});   // selbst abgehakte Einträge/Runden: key → true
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
  words: () => read('words', []),
  // extra (z. B. forms: {past, pp} bei unregelmäßigen Verben) wird auch bei schon vorhandenen Wörtern ergänzt
  addWord(en, de, source, extra){
    const list = read('words', []);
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
  removeWord(en){ write('words', read('words', []).filter(w => w.en !== en)); },
  clearWords(){ write('words', []); },

  // ---------- eigenes Wörterbuch (Übersetzungen, die man selbst einträgt)
  dict: () => read('dict', {}),
  addDict(en, de){ const d = read('dict', {}); d[en] = de; write('dict', d); },

  // ---------- Karteikarten (Leitner-Fächer 1–5)
  box: en => read('leitner', {})[en] || 1,
  setBox(en, b){ const l = read('leitner', {}); l[en] = b; write('leitner', l); },

  // ---------- Blitzrunden-Statistik: je Runde Zeitpunkt, richtig, falsch, längste Serie
  blitzRuns: k => read('blitz', {})[k] || [],
  blitzAll: () => read('blitz', {}),
  addBlitzRun(k, run){ const b = read('blitz', {}); (b[k] = b[k] || []).push({ t: Date.now(), ...run }); b[k] = b[k].slice(-200); write('blitz', b); },

  // ---------- Blitzrunden-Rekorde
  best: k => read('speed', {})[k] || 0,
  setBest(k, v){ const s = read('speed', {}); if(v > (s[k] || 0)){ s[k] = v; write('speed', s); return true; } return false; },

  // ---------- Entwürfe (Schreibaufgaben)
  draft: k => read('drafts', {})[k] || '',
  setDraft(k, v){ const d = read('drafts', {}); d[k] = v; write('drafts', d); },

  // ---------- Einstellungen
  settings: () => read('settings', { rate: 1, voice: '', sideCollapsed: false, levels: {} }),
  set(key, value){ const s = this.settings(); s[key] = value; write('settings', s); },

  // ---------- Zuletzt geöffnet
  last: () => read('last', null),
  setLast(v){ write('last', v); },

  // ---------- Sichern / Laden / Zurücksetzen
  exportAll(){ const o = { app: 'lernapp-englisch', version: 2, date: new Date().toISOString() }; KEYS.forEach(k => o[k] = read(k, null)); return o; },
  importAll(o){
    if(!o || typeof o !== 'object') throw new Error('Ungültige Datei');
    // Altes Format der Einzel-HTML-Version übernehmen
    if(o.wordList) write('words', o.wordList.map(w => ({ en: w.en, de: w.de, source: w.source || '', date: '' })));
    if(o.dictExtra) write('dict', o.dictExtra);
    KEYS.forEach(k => { if(o[k] != null) write(k, o[k]); });
    progress = read('progress', {}); totals = read('totals', {}); emit();
  },
  reload(){ progress = read('progress', {}); totals = read('totals', {}); manual = read('manual', {}); emit(); },
  resetProgress(){ progress = {}; write('progress', progress); write('speed', {}); emit(); }
};

// Alte Wortliste aus der Einzel-HTML-Version automatisch übernehmen
try {
  const old = JSON.parse(localStorage.getItem('englishAppWordList') || 'null');
  if(old && old.length && !localStorage.getItem(P + 'words')){
    write('words', old.map(w => ({ en: w.en, de: w.de, source: w.source || '', date: '' })));
    const dictOld = JSON.parse(localStorage.getItem('englishAppDictExtra') || '{}');
    write('dict', dictOld);
  }
} catch {}

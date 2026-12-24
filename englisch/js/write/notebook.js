// Schreibheft: alle eigenen Texte mit Versionen, Prüfergebnissen und Rückmeldungen (localStorage „lae.texts“)
import { toast } from '../util.js';
import { cleanEntries } from './eingaben.js';

const K = 'lae.texts';
const all = () => { try { return cleanEntries(JSON.parse(localStorage.getItem(K) || '[]')); } catch { return []; } };
const save = list => { try { localStorage.setItem(K, JSON.stringify(list)); return true; } catch { window.dispatchEvent(new CustomEvent('speicher-voll')); return false; } };
// Speicher voll (auch aus store.js gemeldet): sagen statt still verlieren; verzögert, damit kein Lob-Hinweis darüberliegt
window.addEventListener('speicher-voll', () => setTimeout(() => toast('Nicht gespeichert – der Speicher ist voll. Kopier deinen Text, bevor du die Seite verlässt.'), 0));

// Bezeichnungen für die häufigsten Fehler
export const RULE_LABELS = {
  'he-she-it-s': ['-s bei he, she, it', '#/grammatik/zeiten/simple-present'], doesnt: ['Verneinung mit doesn\'t', '#/grammatik/zeiten/simple-present'],
  dont: ['Verneinung mit don\'t', '#/grammatik/zeiten/simple-present'], 'does-base': ['Grundform nach does', '#/grammatik/zeiten/simple-present'],
  'have-has': ['have oder has', '#/grammatik/zeiten/simple-present'], be: ['am, is oder are', '#/grammatik/zeiten/simple-present'],
  'was-were': ['was oder were', '#/grammatik/zeiten/simple-past'], 'tense-past': ['Vergangenheit bei yesterday, last …', '#/grammatik/zeiten/simple-past'],
  'past-irregular': ['unregelmäßige Verben', '#/wortschatz/verben/liste'], 'did-base': ['Grundform nach did', '#/grammatik/zeiten/simple-past'],
  'a-an': ['a oder an', '#/grammatik/satzbau/artikel-plural'], uncountable: ['nicht zählbare Wörter', '#/grammatik/satzbau/artikel-plural'],
  'plural-irregular': ['unregelmäßige Mehrzahl', '#/grammatik/satzbau/artikel-plural'], 'more-er': ['Steigerung', '#/grammatik/satzbau/adjektive'],
  wortstellung: ['Wortstellung (Subjekt vor Verb)', '#/grammatik/satzbau/satzbau'], 'since-for': ['since oder for', '#/grammatik/zeiten/present-perfect'],
  'listen-to': ['listen to', '#/grammatik/satzbau/praepositionen'], 'go-home': ['go home (ohne to)', '#/grammatik/satzbau/praepositionen'],
  'explain-to': ['explain to', '#/grammatik/satzbau/praepositionen'], 'make-do': ['make, do oder take', null], age: ['Alter mit „be“', null],
  agree: ['I agree (ohne am)', null], 'i-klein': ['„I“ groß schreiben', null], satzanfang: ['Satzanfang groß', null], 'eigenname-klein': ['Tage, Monate, Sprachen groß', null],
  schreibung: ['Rechtschreibung', null], doppelt: ['doppelte Wörter', null]
};
const known = r => Object.hasOwn(RULE_LABELS, r);
export const ruleLabel = r => known(r) ? RULE_LABELS[r][0] : r.startsWith('lt-') ? r.slice(3) : r.startsWith('wortfeld-') ? `abwechslungsreiche Wörter statt „${r.slice(9)}“` : r;
export const ruleLink = r => known(r) ? RULE_LABELS[r][1] : null;

export const notebook = {
  list: () => all().sort((a, b) => (b.updated || 0) - (a.updated || 0)),
  get: id => all().find(x => x.id === id) || null,
  // Text anlegen/aktualisieren (ctx: id, title, task, href, draft)
  upsert(ctx, text){
    const list = all(); let e = list.find(x => x.id === ctx.id);
    if(!e){ e = { id: ctx.id, created: Date.now(), versions: [], feedback: [] }; list.push(e); }
    Object.assign(e, { title: ctx.title || e.title, task: ctx.task ?? e.task, href: ctx.href || e.href, draft: ctx.draft || e.draft, text, updated: Date.now() });
    save(list); return e;
  },
  // Ergebnis einer Prüfung als Version ablegen
  addCheck(ctx, text, findings){
    const list = all(); let e = list.find(x => x.id === ctx.id);
    if(!e){ e = { id: ctx.id, created: Date.now(), versions: [], feedback: [] }; list.push(e); }
    const words = (text.match(/[A-Za-z][A-Za-z']*/g) || []).length;
    const rules = {}; findings.filter(f => f.cat !== 'stil').forEach(f => rules[f.rule] = (rules[f.rule] || 0) + 1);
    const last = e.versions[e.versions.length - 1];
    const v = { t: Date.now(), text, words, errs: findings.filter(f => f.src !== 'stil' && f.cat !== 'stil').length, rules };
    if(last && last.text === text) e.versions[e.versions.length - 1] = v; else e.versions.push(v);
    e.versions = e.versions.slice(-25);
    Object.assign(e, { title: ctx.title || e.title, task: ctx.task ?? e.task, href: ctx.href || e.href, draft: ctx.draft || e.draft, text, updated: Date.now() });
    save(list); return e;
  },
  addFeedback(fb){
    const list = all(); let e = list.find(x => x.id === fb.id);
    if(!e){ e = { id: fb.id, created: Date.now(), versions: [], feedback: [], title: fb.title, task: fb.task, text: fb.text }; list.push(e); }
    if(!e.feedback.some(x => x.t === fb.t)) e.feedback.push({ t: fb.t, text: fb.text, marks: fb.marks, comment: fb.comment, seen: false });
    e.updated = Date.now();
    save(list); return e;
  },
  markSeen(id){ const list = all(), e = list.find(x => x.id === id); if(e){ e.feedback.forEach(f => f.seen = true); save(list); } },
  remove(id){ save(all().filter(x => x.id !== id)); },
  // häufigste Fehler über alle Texte (jeweils letzte Version)
  topRules(){
    const c = Object.create(null);
    all().forEach(e => {
      const mine = Object.create(null), v = e.versions[e.versions.length - 1];
      if(v) for(const r in v.rules) mine[r] = v.rules[r];
      const fb = e.feedback[e.feedback.length - 1], fr = Object.create(null);
      if(fb) fb.marks.forEach(m => { if(m.r) fr[m.r] = (fr[m.r] || 0) + 1; });
      for(const r in fr) mine[r] = Math.max(mine[r] || 0, fr[r]);
      for(const r in mine) c[r] = (c[r] || 0) + mine[r];
    });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  },
  // Verlauf: Fehler je 100 Wörter pro Prüfung (erste Version jedes Textes zählt als „vorher“)
  history(){
    const pts = [];
    all().forEach(e => e.versions.forEach((v, i) => { if(v.words >= 15) pts.push({ t: v.t, rate: v.errs / v.words * 100, first: i === 0, title: e.title }); }));
    return pts.sort((a, b) => a.t - b.t);
  }
};

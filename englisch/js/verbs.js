// Verben für Blitzrunden: Grundform aus einer Aufgabe erkennen, Übersetzung und unregelmäßige Formen nachschlagen
import { load } from './data.js';
import { translate } from './dictionary.js';

let irr = null;
// Liste der unregelmäßigen Verben (base, past, pp, de) einmal laden
export async function loadVerbs(){
  if(irr) return irr;
  irr = {};
  try { (await load('wortschatz/verben/liste.json')).verbs.forEach(v => { irr[v.base] = v; }); } catch {}
  return irr;
}

// Grundform des Verbs in einer Aufgabe:
// „arise“ (plain) · „decide → Nomen“ · „she (go) to school“ · „I (never / be) to Australia“
export function verbOf(it){
  const plain = (it.plain || '').trim();
  if(/^[a-z]+$/i.test(plain)) return plain.toLowerCase();
  const p = String(it.prompt || it.question || '');
  const arrow = p.match(/^([a-z]+)\s*→/i);
  if(arrow) return arrow[1].toLowerCase();
  const par = p.match(/\(([^)]*)\)/);
  if(par){ const w = par[1].split('/').pop().trim(); if(/^[a-z]+$/i.test(w)) return w.toLowerCase(); }
  return null;
}

// Übersetzung eines Verbs – bei mehreren Bedeutungen nur die Verb-Bedeutung (vor dem Semikolon)
export function verbDe(base){
  if(!base) return '';
  if(irr && irr[base]) return irr[base].de;
  const t = translate(base);
  return t && t.lemma === base ? t.de.split(';')[0].trim() : '';
}

// unregelmäßige Formen (oder null bei regelmäßigen Verben)
export const irregular = base => (irr && irr[base]) ? { past: irr[base].past, pp: irr[base].pp } : null;

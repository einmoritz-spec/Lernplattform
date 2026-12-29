// Anschluss an „Mit Lehrer verbinden“ (gemeinsam/fortschritt.js): Übungen, Nachhilfe und Klassenarbeiten melden.
// Ohne Verbindung tut LPMelden.eintrag nichts. Texte gehen als Klartext mit Formeln in \( … \) hinaus, nie als HTML.
import { einlesen, tex } from './core/ausdruck.js';
import { alleThemen, andereThemen } from './daten.js';
import { standDaten } from './lernstand.js';
import { uebungszeit } from '../../gemeinsam/uebungszeit.js';

const X = 'mathe';
const melde = (o) => window.LPMelden?.eintrag({ x: X, ...o });
const neueId = () => `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

const FORMEL = /(\\\(.+?\\\))/s;
// Zeichnungen fallen weg, ihre Beschriftung wäre ohne Bild unlesbar. Der Anker hält Leerzeichen am Anfang eines Teils
const teilText = (t) => new DOMParser().parseFromString(`<body><i></i>${t.replace(/<\/t[dh]>/gi, ' | ').replace(/<\/?(br|p|li|div|table|tr)\b[^>]*>/gi, ' ')}`, 'text/html').body.textContent.replace(/\s+/g, ' ');
export function klartext(html) {
  return String(html ?? '').replace(/<svg[\s\S]*?<\/svg>/gi, ' ').split(FORMEL).map((t, i) => (i % 2 ? t : teilText(t))).join('').replace(/(\| )+(?=\||$)/g, '').replace(/ {2,}/g, ' ').trim();
}
// Kürzen, ohne eine Formel zu zerschneiden
const kurz = (t, n = 200) => { if (t.length <= n) return t; const k = t.slice(0, n).replace(/\s\S*$/, ''), i = k.lastIndexOf('\\('); return `${(i > k.lastIndexOf('\\)') ? k.slice(0, i) : k).trimEnd()} …`; };
const f = (t) => `\\(${t}\\)`;
const wert = (v) => { const w = String(v ?? '').trim(); if (!w) return '–'; try { return f(tex(einlesen(w))); } catch { return w; } };

// Eingabe eines Schritts lesbar machen (gleiche Fälle wie SchrittAnsicht.eingabeHtml)
export function eingabeText(s, a) {
  const e = s.eingabe;
  if (a == null) return '';
  const teile = () => {
    if (e.art === 'ziehen') return e.karten.map((k) => `${k.text} → ${e.namen?.[a[k.id]] || '–'}`);
    if (e.art === 'auswahl') { const o = e.optionen.find((x) => String(x.id) === String(a)); return [o ? klartext(o.text) || `Bild ${e.optionen.indexOf(o) + 1}` : wert(a)]; }
    if (e.art === 'felder') return e.felder.map((x) => [x.label ? f(x.label) : '', wert(a[x.name]), x.nach ? f(x.nach) : ''].filter(Boolean).join(' '));
    if (e.art === 'menge') return a.keine ? ['keine Lösung'] : a.werte.map(wert);
    if (e.art === 'punkte') return a.keine ? ['keiner'] : a.punkte.map((p) => `(${wert(p.x)} | ${wert(p.y)})`);
    if (e.art === 'reihen') return e.reihen.map((r, i) => `${r.label}: ${r.optionen.find((x) => String(x.id) === String(a[i]))?.text ?? '–'}`);
    if (e.art === 'tabelle') return e.zeilen.map((z, r) => `${z}: ${e.spalten.map((_, c) => (e.fest || {})[`r${r}c${c}`] ?? wert(a[`r${r}c${c}`])).join(' | ')}`);
    if (e.art === 'vektoren') return e.vektoren.map((v) => `${v.label ? f(v.label) : ''} (${[0, 1, 2].map((i) => wert(a[v.name + i])).join(' | ')})`);
    return [typeof a === 'object' ? JSON.stringify(a) : wert(a)];
  };
  try { return klartext(teile().join('; ')); } catch { return klartext(typeof a === 'object' ? JSON.stringify(a) : a); }
}
const aufgabeText = (a) => { const t = Array.isArray(a?.tex) ? a.tex[0] : a?.tex; return t ? f(t) : kurz(klartext(a?.text)); };
const fehlerVon = (aufgabe, s, antwort) => ({ q: `${aufgabeText(aufgabe)} · ${klartext(s.titel)}`, e: eingabeText(s, antwort), r: klartext(s.loesung) });

// Eine Aufgabe von Anfang bis Ende. merk: Stand einer angefangenen Aufgabe (i, z, d) nach dem Neuladen
export function meldeLauf({ u, t, th, st, art = 'aufgabe' }, merk = null) {
  const ab = uebungszeit() - (+merk?.d || 0) * 1000, i = merk?.i || neueId(), z = merk?.z || Date.now(), fehler = [];
  let lauf = { i, z, d: 0 };
  return {
    fehler(aufgabe, s, antwort) { try { fehler.push(fehlerVon(aufgabe, s, antwort)); } catch { /* ohne Beispiel weiter */ } },
    protokoll(p, id = i) {
      lauf = { i: id, z, d: Math.round((uebungszeit() - ab) / 1000) };
      melde({ ...lauf, u, t: klartext(t), th: klartext(th), st, art, fertig: p.fertig, f: fehler, h: { tipps: p.tipps || 0, muster: !!p.muster, loesung: !!p.aufgedeckt } });
    },
    merk: () => lauf,
  };
}

const THEMA = () => Object.fromEntries([...andereThemen(), ...alleThemen()].map((t) => [t.id, t.titel]));
export function meldeArbeit(b, erg, { eid, start, dauer }) {
  const n = THEMA(), namen = (b.themen || []).map((t) => n[t]).filter(Boolean), falsch = [];
  erg.aufgaben.forEach((a, i) => a.teile.forEach((t, j) => {
    if (t.p >= t.max) return;
    const auf = b.aufgaben[i], s = auf.teile[j].step;
    falsch.push({ q: `${b.namen?.[i] || `Aufgabe ${i + 1}`}: ${klartext(s.frage)}`, e: t.antwort == null ? 'keine Antwort' : eingabeText(s, t.antwort), r: klartext(s.loesung) });
  }));
  melde({ i: `m${eid}`, u: `arbeit:${(b.themen || []).join('+')}`, t: `${{ pr: 'Probeprüfung', pr1: 'Prüfungsteil 1', pra: 'Prüfungsaufgabe' }[b.x] || 'Klassenarbeit'}${namen.length ? ': ' + namen.join(', ') : ''}`, th: namen.join(', '), art: 'arbeit', z: start, d: dauer, n: erg.max, ok: erg.p, fertig: true, f: falsch });
}

// Verlauf von vor dem Verbinden, nur wenn der Schüler ihn mitschicken will
function frueheres(speicher) {
  const n = THEMA(), m = {};
  for (const t of [...andereThemen(), ...alleThemen()]) for (const x of t.module) if (x.id) m[x.id] = { t: x.titel, th: t.titel };
  return (speicher.verlauf || []).flatMap((e) => {
    const d = Math.min(Math.round((e.dauer ?? (e.ende - e.zeit) / 1000) || 0), 3600);
    if (e.art === 'arbeit') { const l = (e.themen || []).map((t) => n[t]).filter(Boolean); return [{ i: `m${e.eid}`, u: `arbeit:${(e.themen || []).join('+')}`, t: `Klassenarbeit${l.length ? ': ' + l.join(', ') : ''}`, th: l.join(', '), art: 'arbeit', z: e.zeit, d, n: e.max, ok: e.p, fertig: true }]; }
    if (e.art !== 'aufgabe' || !m[e.id]) return [];
    const q = Array.isArray(e.tex) ? e.tex[0] : e.tex, falsch = Object.values(e.schritte || {}).flatMap((p) => (p.fehl || []).map((a) => ({ q: `${q ? f(q) : kurz(klartext(e.text))} · ${klartext(p.titel)}`, e: typeof a === 'string' ? wert(a) : Object.values(a).flat().filter((v) => typeof v === 'string').map(wert).join('; ') })));
    return [{ i: `m${e.eid}`, u: e.id, ...m[e.id], st: e.stufe, z: e.zeit, d, fertig: !!e.fertig, f: falsch, h: { tipps: e.tipps || 0, muster: !!e.muster, loesung: !!e.aufgedeckt } }];
  });
}

export function verbindeMelden(speicher) {
  const los = () => { LPMelden.stand(X, () => standDaten(speicher)); LPMelden.fruehere(X, () => frueheres(speicher)); };
  if (window.LPMelden) los(); else addEventListener('lp-melden-bereit', los, { once: true });
}

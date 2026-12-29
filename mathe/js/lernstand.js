// Lernstand: Wiederholung falscher Aufgaben und teilbare Übersicht
import { alleThemen, andereThemen, thema, BEREICHE } from './daten.js';
import { icon } from './ui/icons.js';

const TAG = 864e5;
export const tagNr = (ts = Date.now()) => Math.floor((ts - new Date(ts).getTimezoneOffset() * 6e4) / TAG);
// Abstände in Tagen: nach einem Fehler morgen, dann 3, 7, 14 Tage – danach gilt die Übung als gefestigt
const ABSTAND = [1, 3, 7, 14];

const ohneFehler = (e) => {
  if (e.muster) return false;
  return Object.values(e.schritte || {}).every((p) => !(p.fehl?.length) && !p.tipps && !p.erklaert && !p.aufgedeckt);
};

// Ergebnis einer Trainer-Aufgabe; Rückgabe für eine kurze Meldung
export function merkeAufgabe(speicher, id, stufe, ohneHilfe) {
  const w = (speicher.wdh ||= {});
  const e = w[id], heute = tagNr();
  if (!ohneHilfe) {
    w[id] = { s: 0, f: heute + 1, st: stufe, n: (e?.n || 0) + 1, d: heute };
    return null;
  }
  if (!e || e.f > heute) return null;
  const s = e.s + 1;
  if (s >= ABSTAND.length) { delete w[id]; return 'Übung gefestigt. Sie kommt nicht mehr in der Wiederholung.'; }
  Object.assign(e, { s, f: heute + ABSTAND[s] });
  return `Wiederholung geschafft. Wieder in ${ABSTAND[s]} Tagen.`;
}

// Ergebnis einer Klassenarbeit: schwache Aufgaben kommen sofort in die Wiederholung
export function merkeArbeit(speicher, erg) {
  const w = (speicher.wdh ||= {}), heute = tagNr();
  // Abschlussprüfung: jede Teilaufgabe nennt ihre eigene Übung
  const teile = erg.aufgaben.flatMap((a) => a.teile || []).filter((t) => t.ueb).map((t) => ({ trainer: t.ueb, p: t.p, max: t.max }));
  for (const a of [...erg.aufgaben, ...teile]) {
    if (!a.trainer || !a.max || a.p / a.max >= 0.75) continue;
    const e = w[a.trainer];
    w[a.trainer] = { s: 0, f: heute, st: e?.st || a.quelle?.stufe || 'mittel', n: (e?.n || 0) + 1, d: heute, ka: 1 };
  }
}

// Übung → Titel und Thema, je nach Schulform. Mit alles: auch Übungen, die es nur in der anderen Schulform gibt
const modulKarte = (alles = false) => {
  const m = {};
  for (const t of alles ? [...alleThemen(), ...andereThemen()] : alleThemen()) for (const x of t.module) if (x.id) m[x.id] ??= { titel: x.titel, thema: t };
  return m;
};

export const VERFALL_TAGE = 21; // überfällige Wiederholungen verfallen nach drei Wochen
export function faellige(speicher) {
  const heute = tagNr(), mk = modulKarte();
  const w = speicher.wdh || {};
  for (const id of Object.keys(w)) if (w[id].f < heute - VERFALL_TAGE) delete w[id];
  return Object.entries(speicher.wdh || {}).filter(([id, e]) => e.f <= heute && mk[id]).sort((a, b) => a[1].f - b[1].f).map(([id, e]) => ({ id, ...e, ...mk[id] }));
}

// kompakte Daten für Übersicht und Link
export function standDaten(speicher) {
  const heute = tagNr();
  const f = {};
  for (const [id, x] of Object.entries(speicher.fortschritt || {})) if (x.geloest) f[id] = [x.geloest, x.ohneHilfe || 0];
  const q = {}, akt = Array(28).fill(0), a = [];
  for (const e of speicher.verlauf || []) {
    if (e.art === 'arbeit') {
      if (a.length < 10) a.push([tagNr(e.zeit), e.p, e.max, e.th || Object.fromEntries((e.themen || []).map((t) => [t, null])), Math.round((e.dauer || 0) / 60), e.modus === 'ueben' ? 1 : 0]);
      continue;
    }
    if (e.art !== 'aufgabe' || !e.fertig) continue;
    const d = heute - tagNr(e.ende || e.zeit);
    if (d >= 0 && d < 28) akt[27 - d]++;
    const z = (q[e.id] ||= [0, 0]);
    if (z[0] < 10) { z[0]++; if (ohneFehler(e)) z[1]++; }
  }
  const w = {};
  // verfallene Wiederholungen wie auf der Startseite weglassen
  for (const [id, e] of Object.entries(speicher.wdh || {})) if (e.f >= heute - VERFALL_TAGE) w[id] = [e.f, e.s, e.n, e.st];
  return { v: 1, k: speicher.klasse, h: heute, f, q, akt, a, w };
}

// Daten aus einem Link sind fremd: nur Zahlen und bekannte Wörter durchlassen (sonst ließe sich HTML einschleusen)
export function saeubern(d) {
  const z = (x) => (Number.isFinite(+x) ? +x : 0);
  const obj = (o, fn) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => /^[\w-]+$/.test(k)).map(([k, v]) => [k, fn(v)]));
  const paar = (v) => [z(v?.[0]), z(v?.[1])];
  return {
    v: 1, k: z(d.k), h: z(d.h), f: obj(d.f, paar), q: obj(d.q, paar),
    akt: Array.from({ length: 28 }, (_, i) => z(d.akt?.[i])),
    a: (Array.isArray(d.a) ? d.a : []).slice(0, 10).filter(Array.isArray).map((a) => [z(a[0]), z(a[1]), z(a[2]), obj(a[3], (p) => (p ? paar(p) : null)), z(a[4]), a[5] ? 1 : 0]),
    w: obj(d.w, (e) => [z(e?.[0]), z(e?.[1]), z(e?.[2]), ['leicht', 'mittel', 'schwer'].includes(e?.[3]) ? e[3] : 'mittel']),
  };
}

// ---------- Link ----------
const b64u = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 4096) s += String.fromCharCode(...bytes.subarray(i, i + 4096)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const ausB64u = (c) => Uint8Array.from(atob(c.replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0));
export async function kodiere(obj) {
  const roh = new TextEncoder().encode(JSON.stringify(obj));
  if (typeof CompressionStream === 'undefined') return `0${b64u(roh)}`;
  const s = new Blob([roh]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  return `1${b64u(new Uint8Array(await new Response(s).arrayBuffer()))}`;
}
export async function dekodiere(code) {
  const bytes = ausB64u(code.slice(1));
  if (code[0] === '0') return JSON.parse(new TextDecoder().decode(bytes));
  const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return JSON.parse(await new Response(s).text());
}

// ---------- Ansicht ----------
const DATUM = (tag, mitJahr = false) => new Date(tag * TAG).toLocaleDateString('de-DE', { day: 'numeric', month: mitJahr ? 'long' : 'short', ...(mitJahr ? { year: 'numeric' } : {}), timeZone: 'UTC' });
const ampel = (x) => (x == null ? 'grau' : x >= 0.8 ? 'gruen' : x >= 0.5 ? 'gelb' : 'rot');
const pz = (x) => `${Math.round(x * 100)} %`;
const STUFE = { leicht: 'leicht', mittel: 'mittel', schwer: 'schwer' };

function auswerten(d) {
  const mk = modulKarte();
  const themen = new Map();
  const th = (t) => { if (!themen.has(t.id)) themen.set(t.id, { t, module: [], arbeiten: [] }); return themen.get(t.id); };
  const ids = new Set([...Object.keys(d.f), ...Object.keys(d.q), ...Object.keys(d.w)]);
  for (const id of ids) {
    const m = mk[id]; if (!m) continue;
    const [n, p] = d.q[id] || [0, 0];
    th(m.thema).module.push({ id, titel: m.titel, geloest: d.f[id]?.[0] || 0, quote: n ? p / n : null, n, wdh: d.w[id] || null });
  }
  const tm = Object.fromEntries([...andereThemen(), ...alleThemen()].map((t) => [t.id, t]));
  for (const a of d.a) for (const [tid, pm] of Object.entries(a[3] || {})) if (tm[tid]) th(tm[tid]).arbeiten.push(pm ? pm[0] / pm[1] : a[1] / a[2]);
  const liste = [...themen.values()].map((x) => {
    const ms = x.module.filter((m) => m.quote != null);
    const n = ms.reduce((s, m) => s + m.n, 0);
    const teile = [];
    if (n) teile.push(ms.reduce((s, m) => s + m.quote * m.n, 0) / n);
    if (x.arbeiten.length) teile.push(x.arbeiten.slice(0, 3).reduce((s, v) => s + v, 0) / Math.min(3, x.arbeiten.length));
    const wert = teile.length ? teile.reduce((s, v) => s + v, 0) / teile.length : null;
    x.module.sort((a, b) => (a.quote ?? 2) - (b.quote ?? 2));
    return { ...x, wert };
  });
  liste.sort((a, b) => (a.wert ?? 2) - (b.wert ?? 2));
  return liste;
}

export function lernstandHTML(d, { geteilt = false } = {}) {
  const mk = modulKarte();
  const gel = Object.values(d.f).reduce((s, x) => s + x[0], 0);
  const oh = Object.values(d.f).reduce((s, x) => s + x[1], 0);
  // ein Tag zählt auch, wenn nur eine Klassenarbeit geschrieben wurde
  const tage14 = d.akt.slice(-14).filter((n, i) => n || d.a.some((a) => a[0] === d.h - 13 + i)).length;
  const zahl = (n) => n.toLocaleString('de-DE');
  const arb = d.a.filter((a) => a[2]);
  const arbSchnitt = arb.length ? arb.slice(0, 5).reduce((s, a) => s + a[1] / a[2], 0) / Math.min(5, arb.length) : null;
  const themen = auswerten(d);
  const wdh = Object.entries(d.w).filter(([id]) => mk[id]).map(([id, [f, s, n, st]]) => ({ id, f, s, n, st, ...mk[id] })).sort((a, b) => a.f - b.f);
  const faellig = wdh.filter((x) => x.f <= d.h), spaeter = wdh.filter((x) => x.f > d.h);
  const farbe = (t) => BEREICHE.find((b) => b.id === t.bereich)?.farbe || '#64748b';
  const link = (id, st, inhalt, cls = '') => (geteilt ? `<div class="${cls}">${inhalt}</div>` : `<a class="${cls}" href="#/ueben/${id}/${st || 'mittel'}">${inhalt}</a>`);
  const maxAkt = Math.max(1, ...d.akt);

  const wdhZeile = (x) => link(x.id, x.st, `<i style="background:${farbe(x.thema)}"></i><span><b>${x.titel}</b><small>${x.thema.titel}</small></span><em>${x.f <= d.h ? (x.f < d.h ? `seit ${DATUM(x.f)}` : 'heute') : DATUM(x.f)}</em>${geteilt ? '' : icon('pfeil')}`, `ls-wdh${x.f <= d.h ? ' faellig' : ''}`);

  return `<section class="ls${geteilt ? ' geteilt' : ''}">
    <header class="ls-kopf">
      <div><h1>Lernstand</h1><p>Klasse ${d.k} · Stand ${DATUM(d.h, true)}</p></div>
      ${geteilt ? '' : `<button class="ul-knopf haupt" id="lsTeilen">${icon('share')}<span>Teilen</span></button>`}
    </header>
    <div class="ls-kpi">
      <div><span>Aufgaben gelöst</span><b>${zahl(gel)}</b></div>
      <div><span>Ohne Hilfe</span><b>${gel ? pz(oh / gel) : '–'}</b></div>
      <div><span>Aktive Tage (14)</span><b>${tage14}</b></div>
      <div><span>Klassenarbeiten</span><b>${arbSchnitt == null ? '–' : pz(arbSchnitt)}</b>${arb.length ? `<small>${arb.length === 1 ? 'aus 1 Arbeit' : `Ø der letzten ${Math.min(5, arb.length)}`}</small>` : ''}</div>
    </div>
    <div class="ls-raster">
      <div class="ls-karte">
        <h2>Wiederholen${faellig.length ? `<span class="ls-zahl">${faellig.length} fällig</span>` : ''}</h2>
        ${faellig.length ? `<div class="ls-liste">${faellig.map(wdhZeile).join('')}</div>` : '<p class="ls-leer">Gerade nichts fällig.</p>'}
        ${spaeter.length ? `<h3>Demnächst</h3><div class="ls-liste">${spaeter.map(wdhZeile).join('')}</div>` : ''}
      </div>
      <div class="ls-karte">
        <h2>Aktivität<span class="ls-unter">letzte 4 Wochen${d.akt.some(Boolean) ? `, höchstens ${Math.max(...d.akt)} am Tag` : ''}</span></h2>
        <div class="ls-akt">${d.akt.map((n, i) => `<i style="--h:${n ? Math.max(8, (100 * n) / maxAkt) : 0}%" title="${DATUM(d.h - 27 + i)}: ${n}"></i>`).join('')}</div>
        <div class="ls-akt-achse"><span>${DATUM(d.h - 27)}</span><span>heute</span></div>
        <h2 class="ls-h2b">Klassenarbeiten</h2>
        ${arb.length ? `<div class="ls-arb">${arb.map((a) => {
          const ts = Object.keys(a[3] || {}).map((t) => thema(t)?.titel).filter(Boolean);
          const q = a[1] / a[2];
          return `<div><span class="ls-arb-d">${DATUM(a[0])}</span><span class="ls-arb-t">${ts.join(', ') || 'Klassenarbeit'}${a[5] ? ' <small>Übung</small>' : ''}</span><span class="ls-arb-p ${ampel(q)}"><b>${pz(q)}</b><small>${String(a[1]).replace('.', ',')}/${a[2]}</small></span></div>`;
        }).join('')}</div>` : '<p class="ls-leer">Noch keine Klassenarbeit geschrieben.</p>'}
      </div>
    </div>
    <h2 class="ls-h2">Themen<span class="ls-legende"><i class="rot"></i>unsicher<i class="gelb"></i>teilweise<i class="gruen"></i>sicher</span></h2>
    ${themen.length ? `<div class="ls-themen">${themen.map((x) => `<div class="ls-thema" style="--farbe:${farbe(x.t)}">
      <div class="ls-thema-kopf"><i class="ls-punkt ${ampel(x.wert)}"></i><b>${x.t.titel}</b>${x.wert == null ? '' : `<em>${pz(x.wert)}</em>`}</div>
      ${x.module.map((m) => link(m.id, m.wdh?.[3], `<span>${m.titel}</span><small>${m.geloest ? `${m.geloest} gelöst` : ''}${m.quote != null ? ` · ${pz(m.quote)} fehlerfrei` : ''}</small>${m.wdh ? `<i class="ls-wdh-mark" title="in der Wiederholung">${icon('nochmal')}</i>` : ''}`, `ls-modul ${ampel(m.quote)}`)).join('')}
      ${x.arbeiten.length ? `<div class="ls-modul ls-ka"><span>Klassenarbeiten</span><small>${x.arbeiten.slice(0, 3).map(pz).join(' · ')}</small></div>` : ''}
    </div>`).join('')}</div>` : `<p class="ls-leer">Noch keine Übungen gelöst.</p>${geteilt ? '' : '<a class="knopf haupt ls-los" href="#/">Übung auswählen</a>'}`}
    ${geteilt ? '<a class="knopf ls-zurapp" href="#/">Selbst üben</a>' : ''}
  </section>`;
}

export async function lernstandSeite(host, { speicher, flash }) {
  const d = standDaten(speicher);
  host.innerHTML = lernstandHTML(d);
  host.querySelector('#lsTeilen').onclick = async () => {
    const url = `${(window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname)}#/stand/${await kodiere(d)}`;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: 'Mathe-Lernstand', url }); return; } catch { /* abgebrochen */ } }
    try { await navigator.clipboard.writeText(url); flash('Link kopiert'); } catch { prompt('Link kopieren:', url); }
  };
}

export async function geteilteSeite(host, code) {
  try { host.innerHTML = lernstandHTML(saeubern(await dekodiere(code)), { geteilt: true }); }
  catch { host.innerHTML = '<section class="ls geteilt"><p class="ls-leer">Dieser Link ist ungültig.</p></section>'; }
}

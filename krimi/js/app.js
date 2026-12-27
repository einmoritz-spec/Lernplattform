// Krimi-Rätsel: Übersicht, Spiel und Arbeitsblatt. Adresse: #<fall>. Regeln in kern.js, Fälle in faelle.js.
(() => {
'use strict';
const $ = (s, w = document) => w.querySelector(s), LE = Leute.L, SCHLUESSEL = 'krimi.v1';
const FARBE = { A: '#c4424c', B: '#2f6ea6', C: '#3c8653', D: '#b9740f', E: '#7a56a6', F: '#26808a', G: '#a84f86', H: '#7d5a3c', '?': '#2b2030' };
const name = (p) => LE[p].n, bu = (p) => p == '?' ? '?' : name(p)[0], fa = (p) => FARBE[bu(p)], klein = (t) => /^D(er|ie|as) /.test(t) ? t[0].toLowerCase() + t.slice(1) : t;

/* ---------- Welten: Grundfarbe, Kachel und Muster hinter den Figuren ---------- */
const MUSTER = {
  karo: (c) => `<path d="M0 0h10v20H0zM0 0h20v10H0z" fill="${c}" fill-opacity=".5"/>`, raute: (c) => `<path d="M10 2l6 8-6 8-6-8z" fill="${c}" fill-opacity=".7"/>`,
  punkte: (c) => `<circle cx="5" cy="5" r="3.2" fill="${c}"/><circle cx="15" cy="15" r="3.2" fill="${c}"/>`, welle: (c) => `<path d="M0 6q5-6 10 0t10 0M0 16q5-6 10 0t10 0" stroke="${c}" stroke-width="3" fill="none"/>`,
  streifen: (c) => `<path d="M0 0h10v20H0z" fill="${c}" fill-opacity=".75"/>`, stern: (c) => `<path d="M10 3l2 5 5 .4-4 3.300 1.300 5-4.300-2.800-4.300 2.800 1.300-5-4-3.300 5-.4z" fill="${c}"/>`,
  linien: (c) => `<path d="M0 6h20M0 16h20" stroke="${c}" stroke-width="2.500"/>`, blatt: (c) => `<path d="M4 16Q2 6 14 4 16 14 4 16z" fill="${c}"/>`
};
const WELT = {
  kuchen: ['#edc4b0', '#f3d3bf', '#e9bda6', 'karo'], museum: ['#a9c6bd', '#cfe0d8', '#b5cfc6', 'raute'], baumhaus: ['#c9d6a6', '#dfe8c4', '#c6d5a0', 'blatt'], hausschuh: ['#d5bfa3', '#e8d8c2', '#d6c0a2', 'linien'],
  schule: ['#e9cf8e', '#f3e2b4', '#e6cd8c', 'linien'], nacht: ['#a9afd2', '#cdd1e8', '#b2b8d9', 'stern'], zelt: ['#a8c4a0', '#cfdfc8', '#b1cba9', 'blatt'], fest: ['#e3b7c6', '#f0d3dd', '#e2b9c8', 'punkte'],
  zirkus: ['#e2a79c', '#f3d0c6', '#e6b0a4', 'streifen'], bad: ['#9ccbd8', '#c8e3ea', '#a3d0dc', 'welle'], schiff: ['#9dbccd', '#c9dce6', '#a7c5d5', 'welle']
};
const welt = (f) => { const [grund, kachel, kachel2, muster] = WELT[f.welt]; return { grund, kachel, kachel2, muster }; };

/* ---------- Figuren und Karten ---------- */
let nr = 0;
const TUCH = `<g transform="translate(75 60)"><path d="M-50 52C-44 20-38 4-34-8-30-38 30-38 34-8 38 4 44 20 50 52 38 58 30 48 18 54 6 59-4 48-16 54-30 59-38 47-50 52Z" fill="#fffaf0"/><path d="M8-30C24-28 32-18 34-8 38 4 44 20 50 52 38 58 30 48 18 54 28 20 24-10 8-30Z" fill="#ddd0cc"/><path d="M-30 4Q-34 26-36 40M-8 26Q-10 40-8 46" stroke="#cbbbb9" stroke-width="2.500" fill="none" stroke-linecap="round"/><text y="25" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="54" fill="#2b2030">?</text></g>`;
function portrait(p, f, o = {}) {
  const w = welt(f), id = 'm' + (++nr), h = o.hoch || 124;
  const bild = p == '?' ? (o.offen ? `<g transform="translate(29 ${h / 2 - 46}) scale(.92)">${Krimi.sache(f.ding)}</g>` : `<g transform="translate(4 ${h - 116})">${TUCH}</g>`)
    : `<g transform="translate(80 ${h - (LE[p].k || LE[p].tier ? 56 : 53)}) scale(1.06)">${Leute.kopf(p, o.miene)}</g>`;
  return `<svg class="po" preserveAspectRatio="xMidYMax slice" viewBox="0 0 150 ${h}" aria-hidden="true"><defs><pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse">${MUSTER[w.muster](o.sw ? '#e6e6e6' : w.kachel2)}</pattern></defs><rect width="150" height="150" fill="${o.sw ? '#fff' : w.kachel}"/><rect width="150" height="150" fill="url(#${id})"/>${bild}</svg>`;
}
const hinweis = (f, p) => f.hinweise[p].map((h) => f.luege ? Kern.satz(f, 'Ich', h, name) : Kern.satz(f, name(p), h, name));
const hinweisText = (f, p) => f.luege ? `„${hinweis(f, p).join(' ')}“` : hinweis(f, p).join(' ');
const regel = (f) => `Wer <b>allein</b> mit ${f.dem} in einem Raum war, ${f.tat}.`;
const spuren = (f) => [
  ...(f.luege ? ['<b>Genau eine Aussage ist geflunkert.</b> Sie kommt von der Figur, die du suchst. Alle anderen sagen die Wahrheit.'] : []),
  ...(f.schilder ? [`Die <b>Zahl am Raumschild</b> sagt, wie viele Figuren in dem Raum waren. ${f.der} zählt nicht mit.`] : []),
  ...f.spuren.map((h) => h[0] == 'zahl' || h[0] == 'kinder' ? Kern.satz(f, '', h, name) : Kern.satz(f, name(h.at(-1)), h.slice(0, -1), name))
];
const rolle = (f, p) => f.rollen && p != '?' ? `<em>${f.rollen[p] || LE[p].r}</em>` : '';
const karte = (p, f, o = {}) => { const t = o.t || 'div'; return `<${t} class="ka ${o.k || ''}" style="--f:${o.sw ? '#2b2030' : fa(p)}" ${o.at || ''}>${portrait(p, f, o)}<b class="bu">${bu(p)}</b><strong>${p == '?' ? f.der : name(p)}${rolle(f, p)}</strong><span>${p == '?' ? regel(f) : hinweisText(f, p)}</span></${t}>`; };
const gilt = (f) => `In jeder Reihe und in jeder Spalte ist genau eine Figur oder ${klein(f.der)}.`;
const KREUZ = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12m0-12L4 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
const STIFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round"/></svg>';

/* ---------- Speicher: { fall: { an: {figur: 'x,y'}, x: ['x,y'], v: {'x,y': 'AB'}, fertig: 1|2 } }, 2 = Lösung angesehen ---------- */
function lade() {
  let r = {}; try { r = JSON.parse(localStorage.getItem(SCHLUESSEL)) || {}; } catch { }
  const aus = {}; for (const f of FAELLE) {
    const g = r[f.id]; if (!g || typeof g != 'object') continue;
    const p = Kern.plan(f), ok = (k) => p.frei.includes(k), s = { an: {}, x: [], v: {}, fertig: g.fertig == 1 || g.fertig == 2 ? g.fertig : 0 };
    for (const w of [...f.personen, '?']) { const k = g.an?.[w]; if (ok(k) && !Object.values(s.an).some((q) => trifft(q, k))) s.an[w] = k; }
    if (Array.isArray(g.x)) s.x = g.x.filter(ok); for (const [k, t] of Object.entries(g.v || {})) if (ok(k) && /^[A-H?]{1,9}$/.test(t)) s.v[k] = t;
    aus[f.id] = s;
  } return aus;
}
function trifft(a, b) { const [x, y] = a.split(','), [u, v] = b.split(','); return x == u || y == v; }
let stand = lade();
const sichere = () => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch { } };

/* ---------- Übersicht ---------- */
const sterne = (n) => `<span class="stufe" role="img" aria-label="Stufe ${n} von 5">${[1, 2, 3, 4, 5].map((i) => `<i${i <= n ? ' class="an"' : ''}></i>`).join('')}</span>`;
function uebersicht() {
  document.title = 'Krimi-Rätsel'; document.body.style.setProperty('--grund', '#ecdcb6');
  $('#haupt').innerHTML = `<div class="start"><header><h1>Krimi-Rätsel</h1><p>Lies die Hinweise, finde für jede Figur ihr Feld und überführe, wer es war.</p></header><ol class="faelle">${FAELLE.map((f) => {
    const s = stand[f.id], n = f.karte.length, w = welt(f), los = s && (Object.keys(s.an).length || s.x.length || Object.keys(s.v).length);
    return `<li><a href="#${f.id}" style="--g:${w.grund}"><span class="vor">${Krimi.plan(f, { schilder: false })}</span><span class="txt"><strong>${f.titel}</strong><span>${n} × ${n} Felder, ${f.art}</span><span class="fuss">${sterne(f.stufe)}${s?.fertig == 1 ? '<b class="gel">Gelöst</b>' : s?.fertig ? '<b>Lösung angesehen</b>' : los ? '<b>Angefangen</b>' : ''}</span></span></a></li>`;
  }).join('')}</ol><section class="wie"><h2>So geht es</h2>${regeln()}</section></div>`;
}
function regeln() {
  const g = (t, o = '') => `<svg viewBox="-6 -6 312 312" aria-hidden="true"><path d="M0 0h200v200H0z" fill="#f3dcc0"/><path d="M200 0h100v300H0V200h200z" fill="#cfe0e6"/><path d="M100 0v300M200 200v100M0 100h300M200 200h100" stroke="#2b2030" stroke-opacity=".5" stroke-width="3"/>${o}<path d="M0 0h300v300H0zM200 0v200H0" fill="none" stroke="#2b2030" stroke-width="10"/>${t.map(([s, x, y]) => s == 'x' ? `<path d="M${x * 100 + 33} ${y * 100 + 33}l34 34m0-34l-34 34" stroke="#2b2030" stroke-width="8" stroke-linecap="round"/>` : `<text x="${x * 100 + 50}" y="${y * 100 + 76}" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="72" fill="${FARBE[s]}">${s}</text>`).join('')}</svg>`;
  return `<div class="regeln">${[[g([['A', 0, 0]]), 'Setze den <b>Buchstaben</b> der Figur in ihr Feld.'], [g([['A', 0, 0], ['x', 1, 0], ['x', 2, 0], ['x', 0, 1], ['x', 0, 2]]), 'In ihrer <b>Reihe</b> und ihrer <b>Spalte</b> ist sonst niemand.'], [g([['A', 0, 0], ['B', 2, 1], ['?', 1, 2]], '<path d="M200 0h100v300H0V200h200z" fill="#f2c14e" opacity=".55"/>'), 'Ein Feld bleibt für das <b>?</b>. Wer im selben Raum ist, war es: hier <b>B</b>.']].map(([s, t]) => `<div>${s}<p>${t}</p></div>`).join('')}</div><p class="neben">„Neben“ heißt: direkt links, rechts, darüber oder darunter, und im selben Raum. Auf Stühle, Teppiche, Pfützen und Ähnliches kann jemand sein, auf Tische und Schränke nicht.</p>`;
}

/* ---------- Spiel ---------- */
function spiele(f) {
  const n = f.karte.length, w = welt(f), p = Kern.plan(f), P = [...f.personen, '?'], L = Object.fromEntries(P.map((q) => [q, f.loesung[q] + ''])), zu = (k) => p.ding[k] && !p.ding[k].frei ? Krimi.M[p.ding[k].name].n : '';
  const i = FAELLE.indexOf(f), folgt = FAELLE[i + 1], z = stand[f.id] ||= { an: {}, x: [], v: {}, fertig: 0 }, extra = spuren(f);
  let wahl = z.fertig ? null : P.find((q) => !z.an[q]) || null, bleistift = false, text = '';
  document.title = f.titel + ' – Krimi-Rätsel'; document.body.style.setProperty('--grund', w.grund);
  $('#haupt').innerHTML = `<div class="fall${n < 5 ? ' vier' : ''}"><header><h1>${f.titel}</h1><p>${f.ein} ${gilt(f)}</p></header>
    <div class="links">${extra.length ? `<div class="spuren"><strong>${f.luege || f.schilder ? 'Hier gilt außerdem' : 'Außerdem weißt du'}</strong><ul>${extra.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : ''}<div class="auf"></div></div>
    <div class="sp"><div class="tasten"></div><div class="melde" aria-live="polite"></div><div class="plan"></div>
      <div class="knoepfe"><button data-t="pruefen">Prüfen</button><button data-t="neu">Von vorn</button><button data-t="zeig">Lösung zeigen</button><button data-t="blatt">Drucken</button></div></div></div>`;
  const wurzel = $('.fall'), wer = (k) => P.find((q) => z.an[q] == k), q = (s) => $(s, wurzel);
  const satz = (o) => o == 'x' ? '<b>✗</b> Tippe auf Felder, in denen niemand war.' : o == '?' ? `<b>?</b> Wo war ${klein(f.der)}?` : `<b style="color:${fa(o)}">${bu(o)}</b> ${f.luege ? name(o) + ': ' : ''}${hinweisText(f, o)}`;
  text = wahl ? satz(wahl) : 'Alles ist eingetragen. Tippe auf „Prüfen“.';
  function male(fokus) {
    let felder = '', dunkel = ''; const fig = [], miene = (o) => z.fertig ? (o == f.taeter ? (f.ding == 'kuchen' ? 'ertappt' : 'ertappt0') : 'froh') : '';
    for (const k in p.raum) {
      const [x, y] = k.split(',').map(Number), s = wer(k), block = zu(k);
      if (z.fertig) { if (p.raum[k] != p.raum[L['?']]) dunkel += `<rect x="${x * 100}" y="${y * 100}" width="100.500" height="100.500" fill="#1a0f22" opacity=".58"/>`; continue; }
      if (!block && !s) { if (z.x.includes(k)) fig.push(['x', x, y, { c: '#c4424c' }]); else if (Object.values(z.an).some((a) => trifft(a, k))) fig.push(['x', x, y, { op: .42 }]);
        else if (z.v[k]) felder += [...z.v[k]].map((b, j, a) => { const sp = a.length > 4 ? 3 : 2, g = a.length > 4 ? 30 : 38; return `<text class="vl" x="${x * 100 + (j % sp + .5) * 100 / sp}" y="${y * 100 + 40 + Math.floor(j / sp) * (g + 2)}" font-size="${g}" fill="${FARBE[b]}">${b == '?' ? '?' : b.toLowerCase()}</text>`; }).join(''); }
      felder += `<rect class="feld${block ? ' zu' : ''}" ${block ? '' : 'tabindex="0" role="button"'} data-f="${k}" aria-label="Reihe ${y + 1}, Spalte ${x + 1}, ${f.raeume[p.raum[k]].name}${p.ding[k] ? ', ' + Krimi.M[p.ding[k].name].n : ''}${s ? ', ' + bu(s) : ''}" x="${x * 100 + 5}" y="${y * 100 + 5}" width="90" height="90" rx="8"/>`;
    }
    for (const o of P) if (z.an[o]) { const [x, y] = z.an[o].split(',').map(Number);
      fig.push(o == '?' ? ['ziel', x, y, z.fertig ? { c: FARBE['?'], g: w.kachel, inhalt: `<g transform="translate(-31 -33) scale(.62)">${Krimi.sache(f.ding)}</g>` } : { c: FARBE['?'] }] : [o, x, y, { c: fa(o), a: bu(o), g: w.kachel, inhalt: `<g transform="translate(0 6) scale(.68)">${Leute.kopf(o, miene(o))}</g>` }]); }
    q('.plan').innerHTML = Krimi.plan(f, { figuren: fig, unter: dunkel, extra: felder });
    q('.auf').innerHTML = P.map((o) => karte(o, f, { t: 'button', k: (wahl == o ? 'an ' : '') + (z.an[o] && !z.fertig ? 'da' : ''), at: `data-p="${o}" aria-pressed="${wahl == o}"`, miene: miene(o), offen: z.fertig })).join('');
    q('.tasten').innerHTML = [...P, 'x'].map((o) => `<button class="ta ${wahl == o ? 'an' : ''} ${z.an[o] ? 'da' : ''}" style="--f:${o == 'x' ? '#6d6270' : fa(o)}" data-p="${o}" aria-pressed="${wahl == o}" aria-label="${o == 'x' ? 'Kreuz: Hier war niemand' : o == '?' ? f.der : name(o)}">${o == 'x' ? KREUZ : bleistift && o != '?' ? bu(o).toLowerCase() : bu(o)}</button>`).join('')
      + `<button class="ta stift ${bleistift ? 'an' : ''}" style="--f:#6d6270" data-t="stift" aria-pressed="${bleistift}">${STIFT}<span>Vielleicht</span></button>`;
    const m = q('.melde'); m.classList.toggle('fertig', !!z.fertig); wurzel.classList.toggle('ende', !!z.fertig);
    m.innerHTML = z.fertig ? `<div class="wer">${portrait(f.taeter, f, { miene: miene(f.taeter) })}</div><div><strong>${name(f.taeter)} war’s!</strong><p>„${f.spruch}“</p>${folgt ? `<a class="weiter" href="#${folgt.id}">Nächster Fall</a>` : ''}</div>` : `<p>${text}</p>`;
    for (const t of ['pruefen', 'zeig']) q(`[data-t="${t}"]`).hidden = !!z.fertig;
    if (fokus) q(fokus)?.focus({ preventScroll: true });
  }
  const fertig = () => P.every((o) => z.an[o] == L[o]);
  function tippe(k) {
    const s = wer(k), hier = `[data-f="${k}"]`, block = zu(k);
    if (block) text = `Hier ist kein Platz: ${block}.`;
    else if (s) { delete z.an[s]; wahl = s; text = satz(s); }
    else if (wahl == 'x') { z.x = z.x.includes(k) ? z.x.filter((q) => q != k) : [...z.x, k]; delete z.v[k]; text = satz('x'); }
    else if (!wahl) text = 'Wähle zuerst einen Buchstaben.';
    else {
      const u = P.find((o) => o != wahl && z.an[o] && trifft(z.an[o], k));
      if (u) text = `Das geht nicht: In dieser ${z.an[u].split(',')[1] == k.split(',')[1] ? 'Reihe' : 'Spalte'} ist schon <b>${bu(u)}</b>.`;
      else if (bleistift) { const b = bu(wahl), t = z.v[k] || ''; z.x = z.x.filter((q) => q != k); z.v[k] = t.includes(b) ? t.replace(b, '') : [...t + b].sort((a, c) => (a == '?') - (c == '?') || (a < c ? -1 : 1)).join(''); if (!z.v[k]) delete z.v[k]; }
      else {
        z.an[wahl] = k; delete z.v[k]; z.x = z.x.filter((q) => q != k); const j = P.indexOf(wahl), n = [...P.slice(j), ...P.slice(0, j)].find((o) => !z.an[o]); wahl = n || null;
        if (n) text = satz(n); else if (fertig()) z.fertig = 1; else text = 'Alles ist eingetragen, aber etwas stimmt noch nicht. „Prüfen“ zeigt dir, was.';
      }
    }
    sichere(); male(hier); if (z.fertig) q('.melde').scrollIntoView({ block: 'nearest' });
  }
  const TUN = {
    stift() { bleistift = !bleistift; if (wahl == 'x') wahl = P.find((o) => !z.an[o]) || null; text = bleistift ? 'Kleine Buchstaben heißen <b>vielleicht</b>. Du kannst mehrere in ein Feld setzen.' : wahl ? satz(wahl) : text; },
    pruefen() { const l = P.filter((o) => z.an[o]), s = l.filter((o) => z.an[o] != L[o]); text = !l.length ? 'Trage zuerst etwas ein.' : s.length ? `Noch nicht richtig: ${s.map((o) => `<b style="color:${fa(o)}">${bu(o)}</b>`).join(' ')}` : 'Bis hier stimmt alles.'; },
    neu() { Object.assign(z, { an: {}, x: [], v: {}, fertig: 0 }); wahl = P[0]; bleistift = false; text = satz(wahl); },
    zeig() { z.an = { ...L }; z.fertig = 2; wahl = null; },
    blatt() { drucke(f); }
  };
  wurzel.addEventListener('click', (e) => {
    const feld = e.target.dataset?.f, t = e.target.closest('[data-t]'), b = e.target.closest('[data-p]');
    if (feld) return tippe(feld);
    if (t) { TUN[t.dataset.t](); if (t.dataset.t != 'blatt') { sichere(); male(`[data-t="${t.dataset.t}"]`); } return; }
    if (b && !z.fertig) { wahl = b.dataset.p; text = satz(wahl); if (wahl == 'x') bleistift = false; male(`.${b.classList[0]}[data-p="${wahl}"]`); }
  });
  wurzel.addEventListener('keydown', (e) => {
    const k = e.target.dataset?.f; if (!k) return;
    if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); tippe(k); return; }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
    e.preventDefault(); let [x, y] = k.split(',').map(Number); for (let i = 0; i < n; i++) { x += d[0]; y += d[1]; const r = q(`[data-f="${x},${y}"]:not(.zu)`); if (r) { r.focus(); break; } }
  });
  male();
}

/* ---------- Arbeitsblatt, A4 quer ---------- */
function blatt(f, { sw, loesung } = {}) {
  const n = f.karte.length, e = spuren(f), t = loesung ? [...f.personen, '?'].map((p) => [bu(p), ...f.loesung[p], sw ? '#2b2030' : fa(p)]) : [];
  return `<div class="blatt${sw ? ' sw' : ''}${n > 6 ? ' viel' : n < 5 ? ' vier' : ''}${e.length ? ' mitspur' : ''}"><div class="li"><div class="z"><span>Name:<i></i></span><span>Datum:<i></i></span></div><h3>${f.titel}</h3><p class="ein">${gilt(f)}</p>${e.length ? `<ul class="sps">${e.map((s) => `<li>${s}</li>`).join('')}</ul>` : ''}<div class="auf">${[...f.personen, '?'].map((p) => karte(p, f, { sw })).join('')}</div></div>
  <div class="re"><div class="pl">${Krimi.plan(f, { stil: sw ? 'sw' : 'krimi', schatten: false })}</div><div class="un"><div class="no">${Krimi.notiz(f, { sw, t })}</div><div class="ein2"><h4>Hier trägst du ein</h4><ul><li><b class="q">A</b>Hier war ${name(f.personen[0])}.</li><li><b class="q">${KREUZ}</b>Hier war niemand.</li><li><b class="q">?</b>Hier war ${klein(f.der)}.</li><li><b class="q grau"></b>Hier ist kein Platz.</li></ul><div class="lo">Es war:<i>${loesung ? name(f.taeter) : ''}</i></div></div></div></div></div>`;
}
function drucke(f) {
  const d = $('#druck'); let sw = false, loesung = false;
  const zeig = () => { d.innerHTML = `<div class="dk"><h2>Arbeitsblatt drucken</h2><button data-d="zu" aria-label="Schließen">${KREUZ}</button></div><div class="dw"><label><input type="checkbox" data-d="sw"${sw ? ' checked' : ''}> Schwarz-Weiß</label><label><input type="checkbox" data-d="loesung"${loesung ? ' checked' : ''}> Mit Lösung</label><button class="los" data-d="los">Drucken</button></div>${blatt(f, { sw, loesung })}`; };
  d.onclick = (e) => { const t = e.target.closest('[data-d]')?.dataset.d; if (t == 'zu' || e.target == d) d.close(); if (t == 'los') print(); };
  d.onchange = (e) => { const t = e.target.dataset.d; sw = $('[data-d="sw"]', d).checked; loesung = $('[data-d="loesung"]', d).checked; zeig(); $(`[data-d="${t}"]`, d).focus(); };
  zeig(); d.showModal();
}

/* ---------- Kopfleiste, Herkunft und Adresse ---------- */
const HER = { grundschule: '../grundschule/', mathe: '../mathe/' }, frage = new URLSearchParams(location.search).get('von');
if (HER[frage]) try { sessionStorage.setItem('krimi.von', frage); history.replaceState(null, '', location.pathname + location.hash); } catch { }
const von = (() => { try { return HER[sessionStorage.getItem('krimi.von')] || ''; } catch { return HER[frage] || ''; } })();
const PFEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function zeige() {
  const f = FAELLE.find((x) => '#' + x.id == location.hash);
  $('#leiste').innerHTML = f ? `<a href="#">${PFEIL}Alle Fälle</a>` : von ? `<a href="${von}">${PFEIL}Zurück</a>` : '';
  if ($('#druck').open) $('#druck').close();
  f ? spiele(f) : uebersicht(); scrollTo(0, 0);
}
addEventListener('hashchange', zeige); addEventListener('storage', (e) => { if (e.key == SCHLUESSEL) { stand = lade(); zeige(); } });
window.KrimiApp = { blatt, FAELLE, stand: () => stand };
zeige();
})();

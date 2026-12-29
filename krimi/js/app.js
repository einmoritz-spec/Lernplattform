// Krimi-Rätsel: Übersicht, Spiel und Arbeitsblatt. Adresse: #<fall>. Regeln in kern.js, Fälle in faelle.js.
(() => {
'use strict';
const $ = (s, w = document) => w.querySelector(s), LE = Leute.L, SCHLUESSEL = 'krimi.v1';
const FARBE = { A: '#c4424c', B: '#2f6ea6', C: '#3c8653', D: '#b9740f', E: '#7a56a6', F: '#26808a', G: '#a84f86', H: '#7d5a3c', '?': '#2b2030' };
// Die Kampagnen (nacht.js, fest.js): eigene Fälle (f.nacht, f.heim = Adresse der Geschichte), eigene Seiten
const GESCHICHTEN = [window.KrimiFest, window.KrimiNacht].filter(Boolean), ALLE = [...FAELLE, ...GESCHICHTEN.flatMap((g) => g.FAELLE)], heim = (f) => f.heim || 'nacht';
// Fälle in der Gegenwart (f.jetzt): „war“ wird „ist“
const HEUTE = { war: 'ist', waren: 'sind', saß: 'sitzt', stand: 'steht', lag: 'liegt', gab: 'gibt' }, zeit = (f, t) => f.jetzt ? t.replace(/(?<![\wäöüß])(war|waren|saß|stand|lag|gab)(?![\wäöüß])/g, (w) => HEUTE[w]) : t;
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
Object.assign(MUSTER, Krimi.MUSTER); for (const k in Krimi.WELTEN) WELT[k] = Krimi.WELTEN[k].slice(1);
const welt = (f) => { const [grund, kachel, kachel2, muster] = WELT[f.welt]; return { grund, kachel, kachel2, muster }; };

/* ---------- Figuren und Karten ---------- */
let nr = 0;
const TUCH = `<g transform="translate(75 60)"><path d="M-50 52C-44 20-38 4-34-8-30-38 30-38 34-8 38 4 44 20 50 52 38 58 30 48 18 54 6 59-4 48-16 54-30 59-38 47-50 52Z" fill="#fffaf0"/><path d="M8-30C24-28 32-18 34-8 38 4 44 20 50 52 38 58 30 48 18 54 28 20 24-10 8-30Z" fill="#ddd0cc"/><path d="M-30 4Q-34 26-36 40M-8 26Q-10 40-8 46" stroke="#cbbbb9" stroke-width="2.500" fill="none" stroke-linecap="round"/><text y="25" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="54" fill="#2b2030">?</text></g>`;
function portrait(p, f, o = {}) {
  const w = welt(f), id = 'm' + (++nr), h = o.hoch || 124;
  const bild = p == '?' ? (o.offen ? `<g transform="translate(29 ${h / 2 - 46}) scale(.92)">${Krimi.sache(f.ding)}</g>` : `<g transform="translate(4 ${h - 116})">${TUCH}</g>`)
    : `<g transform="translate(80 ${h - (LE[p].k || LE[p].tier ? 56 : 53)}) scale(1.06)">${Leute.kopf(p, o.miene)}</g>`;
  return `<svg class="po" preserveAspectRatio="xMidYM${o.kopf ? 'in' : 'ax'} slice" viewBox="0 0 150 ${h}" aria-hidden="true"><defs><pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse">${MUSTER[w.muster](o.sw ? '#e6e6e6' : w.kachel2)}</pattern></defs><rect width="150" height="150" fill="${o.sw ? '#fff' : w.kachel}"/><rect width="150" height="150" fill="url(#${id})"/>${o.kopf ? `<g transform="translate(0 ${h}) scale(1 -1)">${bild}</g>` : bild}</svg>`;
}
// les: welche der beiden Lesarten gerade gilt (kern.js, lesarten), ohne Angabe ist es noch offen
const lesart = (f, les) => les == null ? null : Kern.lesarten(f)?.L[les], NASS = '<i class="nass" role="img" aria-label="nicht zu lesen"></i>';
const hinweis = (f, p, les) => (lesart(f, les)?.hinweise || f.hinweise)[p].map((h, i) => {
  const w = f.wisch?.wer == p && f.wisch.nr == i && f.wisch, t = zeit(f, f.luege || f.ich ? Kern.satz(f, 'Ich', w && les == null ? w.hinweis[0] : h, name).replace(/^Ich und (\S+)/, '$1 und ich') : Kern.satz(f, name(p), h, name));
  if (w) return t.replace(w.wort[les ?? 0], les == null ? `<span class="ganz">${NASS}${w.ende}</span>` : `<mark>${w.wort[les]}</mark>`);
  return lesart(f, les)?.kopf == p && h + '' != f.hinweise[p][i] + '' ? t.replace(/<b>(.*?)<\/b>/, '<b><mark>$1</mark></b>') : t;
});
const hinweisText = (f, p, les) => f.luege || f.ich ? `„${hinweis(f, p, les).join(' ')}“` : hinweis(f, p, les).join(' ');
// Knopf an der Karte: verwischtes Wort austauschen, Figur auf den Kopf stellen
const wender = (f, p, o) => { const w = f.wisch?.wer == p, u = f.kopfueber?.leute.includes(p); if (!w && !u || o.fest) return ''; const t = w ? 'Wort tauschen' : lesart(f, o.les)?.kopf == p ? 'Zurück' : 'Umdrehen'; return `<button class="wende" data-les="${p}" aria-label="${name(p)}: ${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${w ? 'M4 8h15l-4-4M20 16H5l4 4' : 'M8 20V4L4 8M16 4v16l4-4'}" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${t}</span></button>`; };
const aufBild = (f, p) => { const b = f.daneben?.bilder?.find(([q]) => q == p); return b ? ` <i class="foto">Eigenes Paket: ${f.raeume[b[1]].name}</i>` : ''; };
const regel = (f) => f.rest || `Wer <b>allein</b> mit ${f.dem} in einem Raum ${f.jetzt ? 'ist' : 'war'}, ${f.tat}.`;
const spuren = (f) => [
  ...(f.luege ? ['<b>Genau eine Aussage ist geflunkert.</b> Sie kommt von der Figur, die du suchst. Alle anderen sagen die Wahrheit.'] : []),
  ...(f.kniff ? [f.kniff] : []),
  ...(f.schilder && !f.kniff ? [`Die <b>Zahl am Raumschild</b> sagt, wie viele Figuren in dem Raum waren. ${f.der} zählt nicht mit.`] : []),
  ...f.spuren.map((h) => zeit(f, h[0] == 'zahl' || h[0] == 'kinder' ? Kern.satz(f, '', h, name) : Kern.satz(f, name(h.at(-1)), h.slice(0, -1), name)))
];
// Beruf unter dem Namen. Mit f.rollen gehört er zum Rätsel („ein Kind“), sonst steht er nur dabei, wo Platz ist (am Handy nicht)
const beruf = (f, p) => p != '?' && !f.nacht && LE[p].r != 'Kind' ? `<em class="beruf">${LE[p].r}</em>` : '';
const rolle = (f, p) => f.rollen && p != '?' ? `<em>${f.rollen[p] || LE[p].r}</em>` : beruf(f, p);
const karte = (p, f, o = {}) => { const t = o.t || 'div'; return `<${t} class="ka ${o.k || ''}" style="--f:${o.sw ? '#2b2030' : fa(p)}" ${o.at || ''}>${portrait(p, f, o)}<b class="bu">${bu(p)}</b><strong>${p == '?' ? f.der : name(p)}${rolle(f, p)}</strong><span>${p == '?' ? regel(f) : hinweisText(f, p, o.les) + aufBild(f, p)}</span>${p == '?' ? '' : wender(f, p, o)}</${t}>`; };
const gilt = (f) => f.fahrplan ? 'Jeder fährt woandershin und zu einer anderen Zeit.' : `In jeder Reihe und in jeder Spalte ist genau eine Figur oder ${klein(f.der)}.`;
// Eigene Wörter (Lagebeziehungen): was sie in diesem Fall heißen, als Satz und mit kleinen Bildern
const wortsatz = (f) => f.woerter ? ' ' + Kern.erklaere(f, f.personen.flatMap((p) => f.hinweise[p].map((h) => h[0]))) : '';
const woerter = (f) => { if (!f.woerter) return ''; const da = new Set(f.personen.flatMap((p) => f.hinweise[p].map((h) => h[0]))); return `<div class="woerter">${['neben', 'linksneben', 'rechtsneben', 'ueber', 'unter', 'zwischen'].filter((k) => da.has(k)).map((k) => `<span><svg viewBox="0 0 60 60" aria-hidden="true">${Kern.zeichen(k, { seite: f.woerter.neben == 'seite' })}</svg>${Kern.wort(f, k) || k}</span>`).join('')}</div>`; };
const KREUZ = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12m0-12L4 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';

/* ---------- Speicher: { fall: { an: {figur: 'x,y'}, x: ['x,y'], v: {'x,y': 'AB'}, fertig: 1|2, les: 0|1, fest: 1, bsp: 1 } }, 2 = Lösung angesehen, les = gewählte Lesart, fest = Lesart durch einen Tipp geklärt, bsp = Beispiel gesehen ---------- */
function lade() {
  let r = {}; try { r = JSON.parse(localStorage.getItem(SCHLUESSEL)) || {}; } catch { }
  const aus = {}; for (const f of ALLE) {
    const g = r[f.id]; if (!g || typeof g != 'object') continue;
    const p = Kern.plan(f), ok = (k) => p.frei.includes(k), s = { an: {}, x: [], v: {}, fertig: g.fertig == 1 || g.fertig == 2 ? g.fertig : 0 };
    for (const w of [...f.personen, '?']) { const k = g.an?.[w]; if (ok(k) && !Object.values(s.an).some((q) => trifft(q, k))) s.an[w] = k; }
    if (Array.isArray(g.x)) s.x = g.x.filter(ok); for (const [k, t] of Object.entries(g.v || {})) if (ok(k) && /^[A-H?]{1,9}$/.test(t)) s.v[k] = t;
    if (Kern.lesarten(f)) { if (g.les === 0 || g.les === 1) s.les = g.les; if (g.fest) { s.fest = 1; s.les = Kern.lesarten(f).gilt; } } if (g.bsp) s.bsp = 1;
    aus[f.id] = s;
  } return aus;
}
function trifft(a, b) { const [x, y] = a.split(','), [u, v] = b.split(','); return x == u || y == v; }
let stand = lade();
const sichere = () => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch { } };

/* ---------- Übersicht: eine Stufe auf einmal, darin die feinen Stufen als Gruppen. Pläne entstehen erst, wenn sie ins Bild kommen ---------- */
const STUFE = ['', 'Sehr leicht', 'Leicht', 'Mittel', 'Schwer', 'Knifflig'], FEIN = ['', 'Zum Einstieg', 'Zum Üben', 'Für Schnelle'], WAHL = 'krimi.stufe', LAGE = 6, REISE = 7, reiter = (f) => f.lage ? LAGE : ziel(f) ? REISE : f.stufe;   // Lagebeziehungen und Weltreise haben eigene Reiter neben den fünf Stufen
// Weltreise: Orte mit reise: 1, 2, 3 … in vorrat-*.js. Ein Ort ist geschafft, wenn alle seine Fälle gelöst sind, dann ist sein Stempel im Pass
const ZIELE = Object.entries(Krimi.ORTE).filter(([, o]) => o.reise).sort((a, b) => a[1].reise - b[1].reise).map(([k, o]) => ({ k, n: o.n })), ziel = (f) => ZIELE.find((z) => z.k == f.welt);
const STEMPEL = {   // Bild im Stempel, einfarbig, im Feld -30 bis 30
  paris: '<path d="M-3-26h6Q5 4 21 24H9Q7 13 0 13T-9 24H-21Q-5 4-3-26Z"/><path d="M-10-3H10M-14 8H14"/>',
  kairo: '<path d="M-24 12Q0 20 26 10 22 24 10 24H-12Q-22 22-24 12Z"/><path d="M-20 6Q4-6 14-26 24-8 22 4Z"/>',
  nairobi: '<path d="M-27 14V-8Q-27-14-21-14H10Q18-14 21-6L26 4V14H20A7 7 0 0 0 6 14H-6A7 7 0 0 0-20 14Z"/><path class="luecke" d="M-20-7h8v7h-8zM-8-7h8v7h-8zM4-7h7l4 7H4z"/><circle cx="-13" cy="15" r="4.500"/><circle cx="13" cy="15" r="4.500"/>',
  tokio: '<path d="M1 10Q-8 2-26 2-26-14-14-20-8-24-3-18L0-8 4-18Q8-24 14-20 26-14 26 2 10 2 1 10Z"/><path d="M0 8Q2 18-4 27"/>',
  antarktis: '<path d="M-27 16L-17-8-9-3 0-25 11-10 16-14 27 16Z"/><path d="M-26 24q6-5 13 0t13 0 13 0 13 0" fill="none"/>',
};
const stempel = (z) => { const l = FAELLE.filter((f) => ziel(f) == z), g = geloest(l), da = g == l.length; return `<button data-ziel="${z.k}" class="stempel${da ? ' da' : ''}" aria-label="${z.n}: ${da ? 'Stempel geschafft' : `${g} von ${l.length} Fällen gelöst`}"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="45"/><circle r="38" class="innen"/><g>${STEMPEL[z.k]}</g></svg><b>${z.n}</b><span>${da ? 'Geschafft' : `${g} von ${l.length}`}</span></button>`; };
let stufe = 1; try { stufe = Math.min(REISE, Math.max(1, +localStorage.getItem(WAHL) || 1)); } catch { }
const merkeStufe = (n) => { stufe = n; try { localStorage.setItem(WAHL, n); } catch { } };
const geloest = (l) => l.filter((f) => stand[f.id]?.fertig == 1).length;
const punkte = (n) => `<i class="pu" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i${i <= n ? ' class="an"' : ''}></i>`).join('')}</i>`;
let schau = null, oben = 0;   // oben: Stelle in der Übersicht, zu der es nach einem Fall zurückgeht
function kachel(f) {
  const s = stand[f.id], n = f.karte.length, los = s && (Object.keys(s.an).length || s.x.length || Object.keys(s.v).length);
  return `<li><a href="#${f.id}" style="--g:${welt(f).grund}"><span class="vor" data-plan="${f.id}"></span><span class="txt"><strong>${f.titel}</strong><span class="fuss"><span>${n} × ${n}, ${f.art}</span>${s?.fertig == 1 ? '<b class="gel">Gelöst</b>' : s?.fertig ? '<b>Angesehen</b>' : los ? '<b>Angefangen</b>' : ''}</span></span></a></li>`;
}
function uebersicht() {
  document.title = 'Krimi-Rätsel'; faerbe('#ecdcb6');
  $('#haupt').innerHTML = `<div class="start"><header><h1>Krimi-Rätsel</h1><p>Lies die Hinweise, finde für jede Figur ihr Feld und überführe, wer es war.</p></header>${GESCHICHTEN.map((g) => g.banner(stand)).join('')}
    <div class="stufen" role="group" aria-label="Wie schwer?">${STUFE.slice(1).map((t, i) => `<button data-stufe="${i + 1}">${punkte(i + 1)}<span>${t}</span></button>`).join('')}<button data-stufe="${LAGE}" class="lage"><svg viewBox="0 0 60 60" aria-hidden="true">${Kern.zeichen('neben', { seite: true })}</svg><span>Lagebeziehungen</span></button><button data-stufe="${REISE}" class="lage"><svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="5"><circle cx="30" cy="30" r="25"/><path d="M5 30h50M30 5q-22 25 0 50M30 5q22 25 0 50"/></g></svg><span>Weltreise</span></button></div><div class="bilderwahl" role="group" aria-label="Bilder der Gegenstände"><span>Bilder</span><button data-bilder="neu">Detailreich</button><button data-bilder="alt">Schlicht</button></div><div id="liste"></div><section class="wie"><h2>So geht es</h2>${regeln()}</section></div>`;
  $('.stufen').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; merkeStufe(+b.dataset.stufe); liste(); if ($('#liste').getBoundingClientRect().top < 0) $('#liste').scrollIntoView(); };
  const wahl = () => document.querySelectorAll('.bilderwahl button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.bilder == Krimi.bilder.stil)); wahl();
  $('.bilderwahl').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.dataset.bilder == Krimi.bilder.stil) return; merkeBilder(b.dataset.bilder); wahl(); liste(); };
  $('#liste').onclick = (e) => { if (e.target.closest('a')) oben = scrollY; const s = e.target.closest('[data-ziel]'); if (s) $('#ziel-' + s.dataset.ziel).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  liste();
}
function liste() {
  const l = REIHE.filter((f) => reiter(f) == stufe), gruppen = (stufe == REISE ? ZIELE.map((z) => [z.n, l.filter((f) => ziel(f) == z), z.k]) : stufe == LAGE ? [4, 5, 6].map((n) => [`${n} × ${n} Felder`, l.filter((f) => f.karte.length == n)]) : [1, 2, 3].map((n) => [FEIN[n], l.filter((f) => f.fein == n)])).filter(([, g]) => g.length), rest = stufe >= LAGE ? [] : l.filter((f) => !f.fein); if (rest.length) gruppen.push(['', rest]);
  document.querySelectorAll('.stufen button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.stufe == stufe));
  $('#liste').innerHTML = (stufe == LAGE ? '<p class="lagetext">Links neben, rechts neben, über, unter, vor, hinter, zwischen: Hier zählt, wo genau jemand war. „Neben“ heißt in diesen Fällen nur links oder rechts.</p>' : stufe == REISE ? `<p class="lagetext">Eine Reisegruppe, fünf Ziele, und überall fehlt etwas. Löse alle Fälle an einem Ort, dann bekommst du seinen Stempel.</p><div class="pass">${ZIELE.map(stempel).join('')}</div>` : '') + gruppen.map(([t, g, k]) => `<section${k ? ` id="ziel-${k}"` : ''}><h2>${t || STUFE[stufe]}<small>${geloest(g) ? `${geloest(g)} von ${g.length} gelöst` : `${g.length} Fälle`}</small></h2><ol class="faelle">${g.map(kachel).join('')}</ol></section>`).join('');
  schau?.disconnect(); schau = new IntersectionObserver((e) => { for (const q of e) if (q.isIntersecting) { schau.unobserve(q.target); q.target.innerHTML = Krimi.plan(FAELLE.find((f) => f.id == q.target.dataset.plan), { schilder: false }); } }, { rootMargin: '500px 0px' });
  document.querySelectorAll('[data-plan]').forEach((q) => schau.observe(q));
}
function regeln(f) {
  const g = (t, o = '') => `<svg viewBox="-6 -6 312 312" aria-hidden="true"><path d="M0 0h200v200H0z" fill="#f3dcc0"/><path d="M200 0h100v300H0V200h200z" fill="#cfe0e6"/><path d="M100 0v300M200 200v100M0 100h300M200 200h100" stroke="#2b2030" stroke-opacity=".5" stroke-width="3"/>${o}<path d="M0 0h300v300H0zM200 0v200H0" fill="none" stroke="#2b2030" stroke-width="10"/>${t.map(([s, x, y]) => s == 'x' ? `<path d="M${x * 100 + 33} ${y * 100 + 33}l34 34m0-34l-34 34" stroke="#2b2030" stroke-width="8" stroke-linecap="round"/>` : `<text x="${x * 100 + 50}" y="${y * 100 + 76}" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="72" fill="${FARBE[s]}">${s}</text>`).join('')}</svg>`;
  return `<div class="regeln">${[[g([['A', 0, 0]]), 'Tippe auf ein Feld und wähle, welche <b>Figur</b> dort war.'], [g([['A', 0, 0], ['x', 1, 0], ['x', 2, 0], ['x', 0, 1], ['x', 0, 2]]), 'In ihrer <b>Reihe</b> und ihrer <b>Spalte</b> ist sonst niemand.'], [g([['A', 0, 0], ['B', 2, 1], ['?', 1, 2]], '<path d="M200 0h100v300H0V200h200z" fill="#f2c14e" opacity=".55"/>'), 'Ein Feld bleibt für das <b>?</b>. Wer im selben Raum ist, war es: hier <b>B</b>.']].map(([s, t]) => `<div>${s}<p>${t}</p></div>`).join('')}</div><p class="neben">${f?.woerter ? wortsatz(f) : '„Neben“ heißt: direkt links, rechts, darüber oder darunter, und im selben Raum.'} Auf Stühle, Teppiche, Pfützen und Ähnliches kann jemand sein, auf Tische und Schränke nicht.</p>`;
}

/* ---------- Spiel: Feld antippen, dann entscheiden, wer dort war ----------
   Zwei Ansichten, umgeschaltet über body.app: Am Handy und Tablet steht alles auf einem Bildschirm (Plan, Hinweise, Knöpfe ganz unten),
   die Figurenleiste kommt erst, wenn ein Feld angetippt ist. Am Computer geht dieselbe Auswahl am Feld auf. */
const HILFE = 'krimi.hilfe';   // 1 = Reihen und Spalten gesetzter Figuren von selbst ausstreichen. Von sich aus aus
let streicht = false; try { streicht = localStorage.getItem(HILFE) == '1'; } catch { }
const BILDER = 'krimi.bilder';   // alt = schlichte Gegenstände. Von sich aus detailreich
try { if (localStorage.getItem(BILDER) == 'alt') Krimi.bilder.stil = 'alt'; } catch { }
const merkeBilder = (stil) => { Krimi.bilder.stil = stil; try { localStorage.setItem(BILDER, stil); } catch { } };
const APP = matchMedia('(max-width:900px),(max-height:560px),(pointer:coarse)');
const bunt = (f) => FAELLE.indexOf(f) * 37 % 101;   // mischt die Orte, sonst kämen alle Fälle eines Orts hintereinander
const REIHE = [...FAELLE].sort((a, b) => a.stufe - b.stufe || (a.fein || 2) - (b.fein || 2) || a.karte.length - b.karte.length || bunt(a) - bunt(b));
// Nach einem Fall für Lagebeziehungen kommt wieder einer, von klein nach groß wie in der Übersicht. Sonst nie, denn „neben“ heißt nur dort links oder rechts
const danach = (f) => { if (f.nacht) return; const art = (q) => Math.max(reiter(q), LAGE - 1), l = REIHE.filter((q) => art(q) == art(f)); if (f.lage) l.sort((a, b) => a.karte.length - b.karte.length); if (ziel(f)) l.sort((a, b) => ZIELE.indexOf(ziel(a)) - ZIELE.indexOf(ziel(b))); return l[l.indexOf(f) + 1]; };
const kreuz = (k, op, art = '') => { const [x, y] = k.split(',').map((v) => v * 100 + 50); return `<path class="kreuz ${art}" d="M${x - 11} ${y - 11}l22 22m0-22l-22 22" opacity="${op}"/>`; };
const strich = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ZEICHEN = {
  vielleicht: '<svg viewBox="0 0 24 24" aria-hidden="true"><g font-family="Grandstander" font-weight="800" text-anchor="middle" fill="currentColor"><text x="7" y="13" font-size="16">a</text><text x="17" y="21" font-size="16">b</text></g></svg>',
  zurueck: strich('M8 4L4 8.500l4 4.500M4.500 8.500H14a5.500 5.500 0 0 1 0 11H8'), tipp: strich('M9 18h6M10 21.500h4M8.500 14.500a6.500 6.500 0 1 1 7 0c-.7.6-1 1.500-1 3.500h-5c0-2-.3-2.900-1-3.500z'),
  pruefen: strich('M4 12.500l5.500 5.500L20 6.500'), mehr: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="5" cy="12" r="2.400"/><circle cx="12" cy="12" r="2.400"/><circle cx="19" cy="12" r="2.400"/></g></svg>',
  blatt: strich('M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z'), neu: strich('M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5'), zeig: strich('M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12zM12 9.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600z'),
  beispiel: strich('M12 3a4 4 0 0 1 4 4v10a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4zM8 9h8M8 15h8'),
  lesen: strich('M8 6h12M8 12h12M8 18h12M3.500 6v.01M3.500 12v.01M3.500 18v.01'), regeln: strich('M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.800v.2M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19z')
};
let grundton = '#ecdcb6';
const leistenFarbe = (c = grundton) => { grundton = c; $('meta[name="theme-color"]').content = window.Dunkel?.sichtbar() && !document.body.matches('.nachtseite,.nachtspiel,.festseite,.festspiel') ? '#171022' : c; };
document.addEventListener('gs-darstellung', () => leistenFarbe());
const faerbe = (c) => { document.body.style.setProperty('--grund', c); leistenFarbe(c); };   // auch die Leiste des Handys oben
const ruhig = () => matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
let nachLesen = null, nachMale = null;   // zeichnet das offene Spiel neu, wenn das Gerät gedreht oder das Fenster umgebaut wird
APP.addEventListener('change', () => nachMale?.());

function spiele(f) {
  const n = f.karte.length, w = welt(f), p = Kern.plan(f), P = f.fahrplan ? [...f.personen] : [...f.personen, '?'], L = Object.fromEntries(P.map((q) => [q, f.loesung[q] + ''])), ding = (k) => p.ding[k] ? Krimi.M[p.ding[k].name].n : '', zu = (k) => p.ding[k] && !p.ding[k].frei ? ding(k) : '';
  const um = typeof FestBilder != 'undefined' && FestBilder?.um?.(f.id), R = { links: 0, oben: 0, rechts: 0, unten: 0, ...um }, LES = Kern.lesarten(f), PLATZ = f.tafel && Krimi.tafelPlatz(f, n > 7 ? 1.36 : n > 5 ? 1.16 : 1);   // Rand um den Plan, Lesarten, Stellen der Raumschilder
  const folgt = danach(f), z = stand[f.id] ||= { an: {}, x: [], v: {}, fertig: 0 }, extra = spuren(f), START = f.fahrplan ? 'Tippe auf ein Feld: Wer fährt dann dorthin?' : zeit(f, 'Tippe auf ein Feld: Wer war dort?'), WER = f.fahrplan ? 'Wer fährt?' : zeit(f, 'Wer war hier?');
  const kannTipps = typeof Tipps != 'undefined';
  let offen = null, vielleicht = false, text = START, falsch = [], tipp = null, grund = null;
  const vorher = [];   // für „Rückgängig“
  document.title = f.titel + ' – Krimi-Rätsel'; faerbe(w.grund);
  const knopf = (t, wort, k = '') => `<button data-t="${t}" class="${k}">${ZEICHEN[t]}<span>${wort}</span></button>`;
  $('#haupt').innerHTML = `<div class="fall${n < 5 ? ' vier' : n > 6 ? ' gross' : ''}" style="--v:${((n * 100 + 24 + R.links + R.rechts) / (n * 100 + 44 + R.oben + R.unten)).toFixed(4)}"><header><h1>${f.titel}</h1><p>${f.ein} ${gilt(f)}</p>${woerter(f)}</header>
    <div class="links"><p class="akte">${f.ein} ${gilt(f)}</p>${woerter(f)}${extra.length ? `<div class="spuren"><strong>${f.luege || f.schilder || f.kniff ? 'Hier gilt außerdem' : 'Außerdem weißt du'}</strong><ul>${extra.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : ''}${daneben(f)}<div class="auf"></div></div>
    <div class="sp"><div class="melde" aria-live="polite"></div><section class="tipp" aria-label="Tipp" aria-live="polite" hidden></section><div class="feldbox"><div class="plan"><div class="boden"></div><div class="oben"></div></div><div class="wahl" role="group"></div></div>
      <div class="knoepfe" role="toolbar" aria-label="Werkzeuge">${knopf('vielleicht', 'Vielleicht')}${knopf('zurueck', 'Rückgängig')}${kannTipps ? knopf('tipp', 'Tipp') : ''}${knopf('pruefen', 'Prüfen', 'haupt')}${knopf('mehr', 'Mehr')}</div></div></div>`;
  const wurzel = $('.fall'), wer = (k) => P.find((q) => z.an[q] == k), q = (s) => $(s, wurzel), wahl = q('.wahl'), app = () => document.body.classList.contains('app');
  const kopf = (o, m) => { const g = `<g transform="translate(0 6) scale(.68)">${Leute.kopf(o, m)}</g>`; return lesart(f, z.les)?.kopf == o ? `<g transform="scale(1 -1)">${g}</g>` : g; }, buch = (o) => `<b style="color:${fa(o)}">${bu(o)}</b>`;
  const LEER = { ...f, karte: f.karte.map((r) => '.'.repeat(r.length)), dinge: [], tueren: [], fenster: [] }, rahmen = (s) => s.replace(/viewBox="[^"]*"/, `viewBox="${-12 - R.links} ${-24 - R.oben} ${n * 100 + 24 + R.links + R.rechts} ${n * 100 + 44 + R.oben + R.unten}"`);
  const merke = () => { vorher.push(JSON.stringify([z.an, z.x, z.v])); if (vorher.length > 200) vorher.shift(); };

  /* Der Plan liegt in zwei Schichten: unten Räume und Möbel (nur einmal gezeichnet), oben alles, was sich beim Spielen ändert */
  function male(fokus) {
    document.body.classList.toggle('app', APP.matches);
    let felder = '', dunkel = ''; const fig = [], miene = (o) => z.fertig ? (o == f.taeter && f.miene ? f.miene : o == f.taeter ? (f.ding == 'kuchen' ? 'ertappt' : 'ertappt0') : 'froh') : '', T = tipp && tipp.t.stufen[tipp.i] || {};
    for (const k in p.raum) {
      const [x, y] = k.split(',').map(Number), s = wer(k), block = zu(k);
      if (z.fertig) { if (!f.fahrplan && p.raum[k] != p.raum[L['?']]) dunkel += `<rect x="${x * 100}" y="${y * 100}" width="100.500" height="100.500" fill="#1a0f22" opacity=".58"/>`; continue; }
      if (T.raeume?.includes(p.raum[k]) || T.linien?.some((l) => l == 'r' + y || l == 's' + x)) felder += `<rect class="spot" x="${x * 100}" y="${y * 100}" width="100" height="100"/>`;
      if (T.felder?.includes(k)) felder += `<rect class="spotfeld"${T.wer ? ` style="stroke:${fa(T.wer)}"` : ''} x="${x * 100 + 7}" y="${y * 100 + 7}" width="86" height="86" rx="10"/>`;
      if (!block && !s) { if (T.weg?.includes(k)) felder += kreuz(k, 1, 'gross'); else if (z.x.includes(k)) felder += kreuz(k, .62); else if (z.v[k]) felder += [...z.v[k]].map((b, j, a) => { const sp = a.length > 4 ? 3 : 2, g = a.length > 4 ? 30 : 38; return `<text class="vl" x="${x * 100 + (j % sp + .5) * 100 / sp}" y="${y * 100 + 40 + Math.floor(j / sp) * (g + 2)}" font-size="${g}" fill="${FARBE[b]}">${b == '?' ? '?' : b.toLowerCase()}</text>`; }).join('');
        else if (streicht && Object.values(z.an).some((a) => trifft(a, k))) felder += kreuz(k, .3); }
      if (s && falsch.includes(s)) felder += `<circle class="irrt" cx="${x * 100 + 50}" cy="${y * 100 + 48}" r="45"/>`;
      felder += `<rect class="feld${block ? ' zu' : ''}${offen == k ? ' offen' : ''}" ${block ? '' : 'tabindex="0" role="button"'} data-f="${k}" aria-label="Reihe ${y + 1}, Spalte ${x + 1}, ${f.raeume[p.raum[k]].name}${ding(k) ? ', ' + ding(k) : ''}${s ? ', ' + bu(s) : z.x.includes(k) ? ', niemand' : z.v[k] ? ', vielleicht ' + [...z.v[k]].join(' ') : ''}" x="${x * 100 + 5}" y="${y * 100 + 5}" width="90" height="90" rx="8"/>`;
    }
    if (f.fahrplan) f.fahrplan.zeichen.forEach((r, y) => [...r].forEach((c, x) => { if (c != '.' && !z.fertig) felder += `<rect class="feld zu" data-z="${c}" x="${x * 100 + 5}" y="${y * 100 + 5}" width="90" height="90" rx="8"/>`; }));
    if (f.fahrplan && z.fertig) felder += `<rect class="leer" x="${f.loesung['?'][0] * 100 + 9}" y="${f.loesung['?'][1] * 100 + 9}" width="82" height="82" rx="12"/>`;
    if (PLATZ && !z.fertig) for (const r in PLATZ) if (f.personen.filter((o) => z.an[o] && p.raum[z.an[o]] == r).length == f.schilder[r]) { const g = n > 7 ? 1.36 : n > 5 ? 1.16 : 1, x = PLATZ[r][0] + ((f.raeume[r].name.length * 12.6 + 62) / 2 - 19) * g, y = PLATZ[r][1]; felder += `<g class="stimmt" transform="translate(${x} ${y}) scale(${g})"><circle r="19"/><text y="9">${f.schilder[r]}</text></g>`; }
    for (const o of P) if (z.an[o]) { const [x, y] = z.an[o].split(',').map(Number);
      fig.push(o == '?' ? ['ziel', x, y, z.fertig ? { c: FARBE['?'], g: w.kachel, inhalt: `<g transform="translate(-31 -33) scale(.62)">${Krimi.sache(f.ding)}</g>` } : { c: FARBE['?'] }] : [o, x, y, { c: fa(o), a: bu(o), g: w.kachel, inhalt: kopf(o, miene(o)) }]); }
    const art = z.fertig + '|' + app() + '|' + Krimi.bilder.stil; if (grund != art) { grund = art; q('.boden').innerHTML = rahmen(Krimi.plan(f, { unter: dunkel, schatten: !app(), ...(um ? { um } : {}) })); }
    q('.oben').innerHTML = rahmen(Krimi.plan(LEER, { figuren: fig, extra: felder, schatten: false, schilder: false }));
    q('.auf').innerHTML = P.map((o) => karte(o, f, { k: `${z.an[o] && !z.fertig ? 'da' : ''}${T.leute?.includes(o) ? ' tippt' : ''}${o != '?' && !f.luege && !f.rollen ? ' kurz' : ''}${wender(f, o, z) ? ' les' : ''}`, at: `data-p="${o}"`, les: z.les, fest: z.fest || z.fertig, kopf: lesart(f, z.les)?.kopf == o, miene: miene(o), offen: z.fertig })).join('');
    wurzel.classList.toggle('ende', !!z.fertig); wurzel.classList.toggle('tippt', !!tipp);
    q('[data-t="zurueck"]').disabled = !vorher.length; q('[data-t="vielleicht"]').setAttribute('aria-pressed', vielleicht);
    fuelle(); sage(); zeigeTipp();
    if (fokus) q(fokus)?.focus({ preventScroll: true });
  }
  // Am Handy eine schmale Zeile zwischen Plan und Hinweisen. Was mehr ist als die übliche Frage, wird dunkel hinterlegt
  function sage(t) {
    if (t != null) text = t; const m = q('.melde'); m.classList.toggle('fertig', !!z.fertig); m.classList.toggle('neu', !z.fertig && text != START && !(offen && text == frage(offen)));
    m.innerHTML = z.fertig ? `<div class="wer">${portrait(f.taeter, f, { miene: f.miene || (f.ding == 'kuchen' ? 'ertappt' : 'ertappt0') })}</div><div><strong>${f.schluss || name(f.taeter) + ' war’s!'}${f.schluss ? '' : beruf(f, f.taeter)}</strong>${f.fahrplan ? `<p class="ende1">${f.fahrplan.ende}</p>` : ''}<p>„${f.spruch}“</p><div class="danach">${f.nacht ? `<a class="weiter" href="#${f.id}-nach">So geht es weiter</a>` : folgt ? `<a class="weiter" href="#${folgt.id}">Nächster Fall</a>` : ''}<button data-t="neu">Noch einmal</button>${f.ohneBlatt ? '' : '<button data-t="blatt">Drucken</button>'}</div></div>` : `<p>${text}</p>`;
  }

  /* Auswahl: wer war hier? Am Handy immer sichtbar, am Computer erst am angetippten Feld */
  const gesicht = (o) => `<svg viewBox="-36 -36 72 72" aria-hidden="true"><clipPath id="g${++nr}"><circle r="34"/></clipPath><circle r="34" fill="${o == '?' ? FARBE['?'] : w.kachel}"/>${o == '?' ? '<text y="18" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="48" fill="#fffaf0">?</text>' : `<g clip-path="url(#g${nr})">${kopf(o)}</g>`}</svg>`;
  function fuelle(hinweis = '') {
    const k = offen, s = k && wer(k), leer = !k || !s && !z.x.includes(k) && !z.v[k], an = (o) => !!k && (vielleicht ? (z.v[k] || '').includes(bu(o)) : s == o), nix = !!k && z.x.includes(k), T = tipp && tipp.t.stufen[tipp.i] || {};
    wahl.hidden = !k; wurzel.classList.toggle('waehlt', !!k); wahl.setAttribute('aria-label', WER);
    wahl.innerHTML = `<p class="ort">${k ? stelle(k) : ''}</p><div class="leute" style="--n:${[0, 0, 0, 0, 4, 5, 6, 4, 4][P.length + 1] || 5};--alle:${P.length + 1}">${P.map((o) => `<button data-o="${o}" class="${an(o) ? 'an' : ''}${z.an[o] && z.an[o] != k ? ' weg' : ''}${T.leute?.includes(o) ? ' tippt' : ''}" style="--f:${fa(o)}" aria-pressed="${an(o)}" aria-label="${o == '?' ? f.der : name(o)}${z.an[o] && z.an[o] != k ? ', schon im Plan' : ''}">${gesicht(o)}${o == '?' ? '' : `<b>${vielleicht ? bu(o).toLowerCase() : bu(o)}</b>`}</button>`).join('')}<button data-o="x" class="nix${nix ? ' an' : ''}" style="--f:#6d6270" aria-pressed="${nix}" aria-label="Niemand">${KREUZ}</button></div>
      ${hinweis ? `<p class="nein" role="alert">${hinweis}</p>` : ''}<div class="unten"><label><input type="checkbox" data-v${vielleicht ? ' checked' : ''}> Vielleicht</label>${leer ? '' : '<button data-o="leer">Leeren</button>'}</div>`;
    if (hinweis && app()) sage(hinweis);
  }
  const stelle = (k) => f.raeume[p.raum[k]].name + (f.fahrplan ? ', ' + f.fahrplan.zeiten[k.split(',')[0]] : ding(k) ? ', ' + ding(k) : ''), ort = (k) => `<span class="wo">${stelle(k)}:</span> `;
  const frage = (k) => { const s = wer(k); return ort(k) + (vielleicht ? 'Wer könnte hier sein?' : s ? `Tippe auf ${buch(s)}, um das Feld zu leeren.` : WER); };
  function oeffne(k) {
    offen = k; tipp = null; falsch = []; if (!app()) vielleicht = !!z.v[k]; male();
    if (app()) { const l = q('.links'), a = q('.auf').offsetTop; if (l.scrollTop < a) l.scrollTo({ top: a, behavior: ruhig() }); return sage(frage(k)); }   // die Geschichte ist gelesen, ab jetzt zählen die Hinweise
    const r = q(`[data-f="${k}"]`).getBoundingClientRect(), box = q('.feldbox').getBoundingClientRect(), b = wahl.offsetWidth, h = wahl.offsetHeight, unten = r.bottom + 10 + h <= innerHeight || r.top - 10 - h < 0;
    wahl.style.left = Math.max(0, Math.min(box.width - b, r.left + r.width / 2 - box.left - b / 2)) + 'px'; wahl.style.top = (unten ? r.bottom - box.top + 10 : r.top - box.top - 10 - h) + 'px';
    if (wahl.getBoundingClientRect().bottom > innerHeight) wahl.scrollIntoView({ block: 'nearest' });
    (wahl.querySelector('.an') || wahl.querySelector('button')).focus({ preventScroll: true });
  }
  // Am Handy: die Hinweise über den ganzen Platz ziehen und wieder zurück
  function lies(an) { if (wurzel.classList.contains('liest') == an) return; const l = q('.links'), oben = l.scrollTop; offen = null; tipp = null; wurzel.classList.toggle('liest', an); $('.lesen').setAttribute('aria-expanded', an); male(); l.scrollTop = an ? 0 : oben; }
  function schliesse(zurueck) { const k = offen; if (!k) return; offen = null; q('.feld.offen')?.classList.remove('offen'); fuelle(); if (app()) sage(START); if (zurueck) q(`[data-f="${k}"]`)?.focus({ preventScroll: true }); }
  const weg = (k) => { const s = wer(k); if (s) delete z.an[s]; delete z.v[k]; z.x = z.x.filter((o) => o != k); };
  function setze(o, k) {   // trägt ein und sieht nach, ob der Fall gelöst ist
    weg(k); z.an[o] = k; text = START; falsch = [];
    if (P.every((q) => z.an[q])) { if (P.every((q) => z.an[q] == L[q])) { z.fertig = 1; if (LES) z.les = LES.gilt; vorher.length = 0; vielleicht = false; } else text = 'Alles ist eingetragen, aber etwas stimmt noch nicht. „Prüfen“ zeigt dir, was.'; }
  }
  function waehle(o) {
    const k = offen, s = wer(k);
    if (vielleicht && o != 'leer' && o != 'x') {
      const b = bu(o), t = z.v[k] || ''; merke(); weg(k); const neu = t.includes(b) ? t.replace(b, '') : [...t + b].sort((a, c) => (a == '?') - (c == '?') || (a < c ? -1 : 1)).join(''); if (neu) z.v[k] = neu;
      sichere(); text = app() ? frage(k) : START; male(); wahl.querySelector(`[data-o="${o}"]`).focus({ preventScroll: true }); return;
    }
    const u = o != 'leer' && o != 'x' && o != s && P.find((q) => q != o && q != s && z.an[q] && trifft(z.an[q], k));
    if (u) { fuelle(`In dieser ${z.an[u].split(',')[1] == k.split(',')[1] ? 'Reihe' : 'Spalte'} ist schon ${buch(u)}.`); wahl.querySelector(`[data-o="${o}"]`).focus({ preventScroll: true }); return; }
    merke(); text = START; offen = null;
    if (o == 'leer' || o == s) weg(k); else if (o == 'x') { const war = z.x.includes(k); weg(k); if (!war) z.x.push(k); } else setze(o, k);
    sichere(); male(`[data-f="${k}"]`); if (z.fertig && !app()) q('.melde').scrollIntoView({ block: 'nearest' });
  }

  /* Tipp: Gedanke für Gedanke, erst am Ende steht das Feld da. Die Rechnung kommt aus tipps.js */
  function zeigeTipp() {
    const e = q('.tipp'); e.hidden = !tipp; e.classList.toggle('probe', !!tipp?.t.stufen[tipp.i].probe); if (!tipp) return;
    const S = tipp.t.stufen, i = tipp.i, letzte = i == S.length - 1, tun = tipp.t.setzt ? 'Eintragen' : tipp.t.lesart != null ? 'Merken' : tipp.t.nimm ? 'Herausnehmen' : 'Alles klar';
    e.innerHTML = `<div class="tk"><strong>${S[i].probe ? 'Was wäre, wenn …' : 'Tipp'}</strong>${(S[i].leute || []).slice(0, S[i].probe ? 2 : 4).map((o) => `<span class="tg" style="--f:${fa(o)}">${gesicht(o)}</span>`).join('')}<span class="punkte">${i + 1} von ${S.length}</span><button data-tipp="zu" aria-label="Tipp schließen">${KREUZ}</button></div><p>${zeit(f, S[i].text)}</p><div class="tu">${i ? '<button data-tipp="her">Zurück</button>' : ''}<button class="haupt" data-tipp="${letzte ? 'tu' : 'hin'}">${letzte ? tun : 'Weiter helfen'}</button></div>`;
  }
  function tippe(t) {
    if (t == 'hin') tipp.i++; if (t == 'her') tipp.i--;
    if (t == 'tu') { const { setzt, nimm, lesart: les } = tipp.t; tipp = null; if (les != null) { z.les = les; z.fest = 1; text = f.wisch ? 'Das Wort ist geklärt.' : 'Jetzt ist klar, wer kopfüber hing.'; sichere(); } if (setzt || nimm) { merke(); if (setzt) { delete z.an[setzt.figur]; setze(setzt.figur, setzt.feld); } else { delete z.an[nimm]; falsch = []; } sichere(); } }
    if (t == 'zu') tipp = null; male(tipp ? '.tipp .haupt' : z.fertig ? '.weiter' : '[data-t="tipp"]');
  }

  const TUN = {
    vielleicht() { vielleicht = !vielleicht; if (offen) text = frage(offen); else text = vielleicht ? 'Vielleicht ist an: Du notierst kleine Buchstaben.' : START; },
    zurueck() { if (vorher.length) [z.an, z.x, z.v] = JSON.parse(vorher.pop()); text = START; },
    tipp() { const t = Tipps.naechster(f, z); if (t?.stufen?.length) tipp = { t, i: 0 }; else text = 'Hier gibt es gerade keinen Tipp.'; },
    pruefen() { const l = P.filter((o) => z.an[o]); falsch = l.filter((o) => z.an[o] != L[o]); text = !l.length ? 'Trage zuerst etwas ein.' : falsch.length ? `Noch nicht richtig: ${falsch.map(buch).join(' ')}${f.hilf && !(LES && z.les === LES.gilt) ? '. ' + f.hilf : ''}` : LES && z.les != null && z.les != LES.gilt ? 'Die Figuren stimmen bis hier. ' + f.hilf : 'Bis hier stimmt alles.'; },
    neu() { if (z.fertig) vorher.length = 0; else merke(); Object.assign(z, { an: {}, x: [], v: {}, fertig: 0 }); delete z.les; delete z.fest; text = vorher.length ? 'Alles leer. „Rückgängig“ holt es wieder.' : START; },
    zeig() { z.an = { ...L }; z.fertig = 2; if (LES) z.les = LES.gilt; vorher.length = 0; },
    beispiel() { beispiel(f, () => { z.bsp = 1; sichere(); }); },
    blatt() { KrimiBlatt.oeffne(f, KREUZ); },
    mehr() { mehr(f, { tu, streicht: (an) => { streicht = an; try { localStorage.setItem(HILFE, an ? '1' : '0'); } catch { } male(); }, bilder: (an) => { merkeBilder(an ? 'neu' : 'alt'); male(); } }); }
  };
  function tu(t) {
    if (t == 'blatt' || t == 'mehr' || t == 'beispiel') return TUN[t]();
    if (t == 'tipp' && tipp) return tipp.i < tipp.t.stufen.length - 1 ? tippe('hin') : undefined;   // noch einmal „Tipp“ hilft einen Schritt weiter
    lies(false); if (t != 'vielleicht') offen = null; falsch = []; tipp = null; TUN[t](); sichere(); male(t == 'tipp' && tipp ? '.tipp .haupt' : `[data-t="${t}"]`);
  }
  function wende(o) {   // verwischtes Wort oder kopfüber: die andere Lesart ansehen
    const i = f.wisch ? (z.les == null ? 0 : 1 - z.les) : f.kopfueber.leute.indexOf(o); if (f.kopfueber && z.les === i) delete z.les; else z.les = i;
    offen = null; tipp = null; falsch = []; sichere(); male(`[data-les="${o}"]`); sage(z.les == null ? 'Beide stehen wieder richtig herum.' : f.wisch ? `Probiere es mit „${f.wisch.wort[i]}“.` : `Angenommen, ${buch(o)} hing kopfüber: Der Satz ist jetzt umgedreht.`);
  }
  wurzel.addEventListener('click', (e) => {
    const les = e.target.closest('[data-les]'); if (les) return wende(les.dataset.les);
    if (e.target.dataset?.z) { schliesse(); return sage({ s: 'Dort scheint dann die Sonne. Da kann niemand heimlich landen.', f: 'Dort ist dann noch jemand wach.', w: 'Dann ist der große Schlitten nicht zu erreichen.' }[e.target.dataset.z]); }
    const feld = e.target.dataset?.f, t = e.target.closest('[data-t]'), o = e.target.closest('[data-o]'), h = e.target.closest('[data-tipp]');
    if (h) return tippe(h.dataset.tipp); if (o) return waehle(o.dataset.o); if (wahl.contains(e.target)) return;
    if (feld) { const gleich = offen == feld; schliesse(); if (zu(feld)) { if (tipp || falsch.length) { tipp = null; falsch = []; male(); } sage(`Hier ist kein Platz: ${zu(feld)}.`); } else if (!gleich) oeffne(feld); return; }
    if (t) tu(t.dataset.t); else if (!e.target.closest('.links,.tipp')) schliesse(); else if (!app()) schliesse();
  });
  wurzel.addEventListener('change', (e) => { if ('v' in e.target.dataset) { vielleicht = e.target.checked; fuelle(); $('[data-v]', wahl).focus({ preventScroll: true }); } });
  wurzel.addEventListener('keydown', (e) => {
    if (e.key == 'Escape' && wurzel.classList.contains('liest')) return lies(false); if (e.key == 'Escape' && tipp) return tippe('zu'); if (e.key == 'Escape' && offen) { schliesse(true); return; }
    const k = e.target.dataset?.f; if (!k) return;
    if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); oeffne(k); if (app()) wahl.querySelector('button').focus(); return; }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
    e.preventDefault(); let [x, y] = k.split(',').map(Number); for (let i = 0; i < n; i++) { x += d[0]; y += d[1]; const r = q(`[data-f="${x},${y}"]:not(.zu)`); if (r) { r.focus(); break; } }
  });
  if (f.beispiel && !z.bsp && !z.fertig) TUN.beispiel();
  nachMale = () => { offen = null; male(); }; nachLesen = () => lies(!wurzel.classList.contains('liest')); male();
  if (app() && !z.fertig && (Object.keys(z.an).length || z.x.length || Object.keys(z.v).length)) q('.links').scrollTop = q('.auf').offsetTop;   // beim Weiterspielen gleich zu den Hinweisen
}

/* ---------- Alte Pläne neben dem Rätsel: ein gelöster Fall (daneben.fall) oder kleine Bilder daraus (daneben.bilder: [[Figur, Raum]]) ---------- */
function daneben(f) {
  const d = f.daneben; if (!d) return '';
  if (d.bilder) return `<div class="daneben bilder">${d.bilder.map(([o, r]) => `<figure><svg viewBox="0 0 150 92" aria-hidden="true"><rect width="150" height="92" fill="${welt(f).kachel}"/><g transform="translate(48 58) scale(.92)">${Leute.kopf(o)}</g><g transform="translate(88 38) scale(.5)">${Krimi.sache('fest_paket')}</g></svg><figcaption><b>${name(o)}</b> ${f.raeume[r].in}</figcaption></figure>`).join('')}</div>`;
  const g = ALLE.find((q) => q.id == d.fall); if (!g) return ''; const [u, v] = g.loesung['?'], w = welt(g);
  const fig = Object.entries(g.loesung).map(([o, [x, y]]) => o == '?' ? ['ziel', x, y, { c: FARBE['?'], g: w.kachel, inhalt: `<g transform="translate(-31 -33) scale(.62)">${Krimi.sache(g.ding)}</g>` }] : [o, x, y, { c: fa(o), a: bu(o), g: w.kachel, inhalt: `<g transform="translate(0 6) scale(.68)">${Leute.kopf(o)}</g>` }]);
  return `<figure class="daneben alt">${Krimi.plan(g, { figuren: fig, schilder: false, schatten: false, extra: `<circle class="hier" cx="${u * 100 + 50}" cy="${v * 100 + 50}" r="62"/>` })}<figcaption><b>Dein alter Plan.</b> Hier lag das Paket: im Kreis.</figcaption></figure>`;
}
/* ---------- Beispiel vor dem Rätsel (f.beispiel): Was heißt „kopfüber“? Eine Fledermaus zeigt es an drei Fächern, das Bild lässt sich umdrehen ---------- */
const FLEDER = '<g stroke="#2b2030" stroke-width="3" stroke-linejoin="round"><path d="M-14 0Q-46-26-58 6-46 0-40 12-30 4-24 14-16 8-12 14ZM14 0Q46-26 58 6 46 0 40 12 30 4 24 14 16 8 12 14Z" fill="#7a5a8c"/><path d="M-14-16L-17-36-4-25ZM14-16L17-36 4-25Z" fill="#a07ab0"/><ellipse cy="-2" rx="19" ry="25" fill="#a07ab0"/><path d="M-7 22v10M7 22v10" fill="none"/></g><circle cx="-7" cy="-8" r="3.500" fill="#2b2030"/><circle cx="7" cy="-8" r="3.500" fill="#2b2030"/><path d="M-6 3q6 6 12 0" fill="none" stroke="#2b2030" stroke-width="3" stroke-linecap="round"/>';
function beispiel(f, gesehen) {
  let d = $('#beispiel'); if (!d) { d = document.createElement('dialog'); d.id = 'beispiel'; d.setAttribute('aria-label', 'Ein Beispiel'); document.body.append(d); addEventListener('hashchange', () => d.close()); }
  let i = 0, falsch = false;
  const fach = (o) => { const hund = o.hund ?? 0, fl = o.fl; return `<svg viewBox="0 0 160 306" class="${o.um ? 'um' : ''}" aria-hidden="true">${[0, 1, 2].map((y) => `<rect ${o.wahl && y != hund ? `data-fach="${y}" role="button" tabindex="0" aria-label="${y ? 'Unteres' : 'Oberes'} Fach" class="fach"` : ''} x="3" y="${y * 100 + 3}" width="154" height="100" fill="${['#f7dfb4', '#cfe0e6', '#dcd0ea'][y]}" stroke="#2b2030" stroke-width="5"/>${o.wahl && y != hund ? `<text x="80" y="${y * 100 + 70}">?</text>` : ''}`).join('')}<g transform="translate(80 ${hund * 100 + 47}) scale(.72)">${Leute.kopf('caruso')}</g>${fl == null ? '' : `<g transform="translate(80 ${fl * 100 + 42}) scale(1 -1)">${FLEDER}</g>`}</svg>`; };
  const S = [
    ['Die Fledermaus Flora hängt kopfüber. Sie sagt: „Ich war <b>weiter oben</b> als Caruso.“ Komisch, oder?', { fl: 2 }, 'Bild umdrehen'],
    ['So sieht Flora es. Für sie ist sie oben und Caruso unten.', { fl: 2, um: 1 }, 'Zurückdrehen'],
    ['Für dich war Flora <b>weiter unten</b>. Wer kopfüber hängt, sagt „oben“ und meint unten.', { fl: 2 }, 'Weiter'],
    ['Jetzt sagt Flora: „Ich war <b>weiter unten</b> als Caruso.“ Wo war sie wirklich? Tippe auf ihr Fach.', { hund: 1, wahl: 1 }, ''],
    ['Genau! Sie sagt „unten“, also war sie <b>weiter oben</b>. Links und rechts bleiben gleich.', { hund: 1, fl: 0 }, 'Zum Rätsel']];
  const male = () => { const [t, bild, k] = S[i]; d.innerHTML = `<div class="dk"><h2>Ein Beispiel</h2><button data-b="zu" aria-label="Schließen">${KREUZ}</button></div><div class="bsp">${fach(bild)}<div aria-live="polite"><p>${t}</p>${falsch ? '<p class="nein">Noch nicht. Flora hängt kopfüber, bei ihr heißt „unten“ oben.</p>' : ''}</div></div>${k ? `<button class="los" data-b="hin">${k}</button>` : ''}`; $('.los', d)?.focus(); };
  const waehle = (e) => { const y = e.target.dataset?.fach; if (y == null) return false; falsch = y != 0; if (!falsch) i++; male(); return true; };
  d.onclick = (e) => { if (waehle(e)) return; const t = e.target.closest('[data-b]')?.dataset.b; if (t == 'zu' || e.target == d) return d.close(); if (t == 'hin') { falsch = false; if (++i == S.length) return d.close(); male(); } };
  d.onkeydown = (e) => { if (e.key == 'Enter' || e.key == ' ') if (waehle(e)) e.preventDefault(); };
  d.onclose = gesehen; male(); if (!d.open) d.showModal();
}

/* ---------- „Mehr“: was man selten braucht, am Handy als Blatt von unten ---------- */
function mehr(f, { tu, streicht: stelle, bilder }) {
  let d = $('#mehr'); if (!d) { d = document.createElement('dialog'); d.id = 'mehr'; d.setAttribute('aria-label', 'Mehr'); document.body.append(d); }
  const zeile = (t, wort) => `<button data-m="${t}">${ZEICHEN[t] || TEILEN}<span>${wort}</span></button>`, kopf = (t) => `<div class="dk"><h2>${t}</h2><button data-m="zu" aria-label="Schließen">${KREUZ}</button></div>`;
  let sicher = false; const liste = () => { d.innerHTML = `${kopf('Mehr')}<label class="hilfe"><span>Reihen und Spalten ausstreichen<small>Kleine Kreuze zeigen, wo niemand mehr sein kann.</small></span><input type="checkbox" role="switch"${streicht ? ' checked' : ''}></label><label class="hilfe"><span>Detailreiche Bilder<small>Aus: schlichte Gegenstände im Plan und auf dem Arbeitsblatt.</small></span><input type="checkbox" role="switch" data-bilder${Krimi.bilder.stil == 'alt' ? '' : ' checked'}></label><label class="hilfe"><span>Dunkles Design<small>Gilt auch für Grundschule, Mathe und Englisch.</small></span><input type="checkbox" role="switch" data-dunkel${window.Dunkel?.an() ? ' checked' : ''}></label>${zeile('regeln', 'So geht es')}${f.beispiel ? zeile('beispiel', 'Beispiel ansehen') : ''}${f.ohneBlatt ? '' : zeile('blatt', 'Arbeitsblatt drucken')}${zeile('teilen', 'Teilen')}${zeile('neu', 'Von vorn anfangen')}${zeile('zeig', sicher ? '<b>Wirklich zeigen? Noch einmal tippen.</b>' : 'Lösung zeigen')}`; };
  d.onclick = (e) => {
    const t = e.target.closest('[data-m]')?.dataset.m; if (e.target == d || t == 'zu') return d.close(); if (!t) return;
    if (t == 'regeln') { d.innerHTML = kopf('So geht es') + `<p class="neben">${gilt(f)} ${regel(f)}</p>${woerter(f)}` + regeln(f); d.scrollTop = 0; return; }
    if (t == 'zeig' && !sicher) { sicher = true; liste(); $('[data-m="zeig"]', d).focus(); return; }
    d.close(); if (t == 'teilen') teile(); else tu(t);
  };
  d.onchange = (e) => 'dunkel' in e.target.dataset ? null : ('bilder' in e.target.dataset ? bilder : stelle)(e.target.checked);
  liste(); d.showModal();
}

/* ---------- Kopfleiste, Herkunft und Adresse ---------- */
const HER = { grundschule: '../grundschule/', mathe: '../mathe/' }, frage = new URLSearchParams(location.search).get('von');
if (HER[frage]) try { sessionStorage.setItem('krimi.von', frage); history.replaceState(null, '', location.pathname + location.hash); } catch { }
const von = (() => { try { return HER[sessionStorage.getItem('krimi.von')] || ''; } catch { return HER[frage] || ''; } })();
const PFEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TEILEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="18" cy="5" r="2.500"/><circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M8.200 10.800l7.600-4.400M8.200 13.200l7.600 4.400"/></g></svg>';
const jetzt = () => ALLE.find((x) => '#' + x.id == location.hash);
// Außerhalb der eigenen Adresse (Windows-App, Datei) gilt die öffentliche
const adresse = () => /^https?:$/.test(location.protocol) && /\/krimi\/(index\.html)?$/.test(location.pathname) ? location.origin + location.pathname.replace(/index\.html$/, '') : 'https://einmoritz-spec.github.io/Lernplattform/krimi/';
function teile() {
  const g = GESCHICHTEN.find((q) => location.hash.startsWith('#' + q.id)), f = !g && jetzt(), wahl = [{ id: '', titel: 'Alle Fälle', klein: 'Die ganze Seite' }]; if (g) wahl.unshift({ id: g.id, titel: 'Diese Geschichte', klein: g.titel }); if (f) wahl.unshift({ id: f.id, titel: 'Nur dieser Fall', klein: f.titel });
  window.LernplattformTeilen?.werkzeug({ titel: 'Teilen', titelSenden: f ? 'Krimi-Rätsel: ' + f.titel : g ? 'Krimi-Rätsel: ' + g.titel : 'Krimi-Rätsel', akzent: 'var(--ink)', akzentText: 'var(--papier)', flaeche: '#efe6d3', wahl, start: g ? g.id : f?.id, link: async (id) => adresse() + (id ? '#' + id : '') });
}
$('#leiste').addEventListener('click', (e) => { if (e.target.closest('[data-teilen]')) teile(); if (e.target.closest('[data-lesen]')) nachLesen?.(); });
function zeige() {
  window.LernplattformTeilen?.schliessen(); document.body.classList.remove('nachtseite', 'nachtspiel', 'tag', 'festseite', 'festspiel');
  if (GESCHICHTEN.some((g) => g.zeige({ stand, haupt: $('#haupt'), leiste: $('#leiste'), faerbe, PFEIL, TEILEN, hinweis, loesche() { for (const q of g.FAELLE) delete stand[q.id]; sichere(); } }))) { nachMale = null; document.body.classList.remove('app'); schau?.disconnect(); if ($('#druck').open) $('#druck').close(); if ($('#mehr')?.open) $('#mehr').close(); return; }
  const f = jetzt(); if (f?.nacht) document.body.classList.add(heim(f) + 'spiel', ...(f.jetzt ? ['tag'] : []));
  $('#leiste').innerHTML = (f ? `<a href="#${f.nacht ? heim(f) : ''}">${PFEIL}<span>${f.nacht ? 'Zur Geschichte' : 'Alle Fälle'}</span></a><strong class="titel" aria-hidden="true">${f.titel}</strong><button class="lesen${f.karte.length > 5 ? '' : ' leer'}" data-lesen aria-expanded="false" aria-label="Alle Hinweise groß zeigen">${ZEICHEN.lesen}</button>` : von ? `<a href="${von}">${PFEIL}Zurück</a>` : '') + `<button data-teilen>${TEILEN}Teilen</button>`;
  if ($('#druck').open) $('#druck').close(); if ($('#mehr')?.open) $('#mehr').close();
  nachMale = null; document.body.classList.remove('app');
  if (f && !f.nacht && reiter(f) != stufe) { merkeStufe(reiter(f)); oben = 0; }
  f ? spiele(f) : uebersicht(); scrollTo(0, f ? 0 : oben);
}
addEventListener('hashchange', zeige); addEventListener('storage', (e) => { if (e.key == SCHLUESSEL) { stand = lade(); zeige(); } });
window.KrimiApp = { FAELLE, danach, stand: () => stand };
zeige();
})();

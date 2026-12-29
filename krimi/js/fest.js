/* Kampagne „Fünf Pakete fehlen“: Übersicht (#fest), Szenen (#fest3-vor, #fest3-nach), Notizbuch und Stand.
   Das Rätsel selbst (#fest3) spielt app.js wie jeden anderen Fall. Texte: fest-texte.js, Bilder: fest-bilder.js, Auflösung und Aufbau: FEST.md */
window.KrimiFest = (() => {
'use strict';
if (!FEST || !FestBilder || FEST_FAELLE.length < 10) return null;
const T = FEST, IDS = T.akte.flatMap(([, l]) => l), S = 'krimi.fest', { bild, klein } = FestBilder;
const FAELLE = FEST_FAELLE.map((f) => { const t = T.faelle[f.id]; return { ...f, nacht: 1, heim: 'fest', titel: `${t.wo}: ${t.titel}`, art: t.art, ein: t.ein, ich: t.ich, rest: t.rest, der: t.der, dem: t.dem, tat: t.tat, taeter: t.taeter || f.taeter, jetzt: t.jetzt, rollen: Object.fromEntries(f.personen.map((p) => [p, T.wer[p]])), schluss: t.fertig, spruch: t.spruch, miene: t.miene, ohneBlatt: 1 }; });
const fall = (id) => FAELLE.find((f) => f.id == id), nr = (id) => IDS.indexOf(id) + 1;
const FARBE = { A: '#c4424c', B: '#2f6ea6', C: '#3c8653', D: '#b9740f', E: '#7a56a6', F: '#26808a', G: '#a84f86', J: '#2f6ea6', K: '#b9740f', L: '#c4424c', T: '#7a56a6', W: '#b3343d' }, farbe = (p) => FARBE[Leute.L[p].n[0]] || '#2b2030';
let app = null, g = lies();   // g: welche Szenen schon zu Ende gesehen sind, { fest1: { vor: 1, nach: 1 }, geschenk: 'buch' }
function lies() { let r = {}; try { r = JSON.parse(localStorage.getItem(S)) || {}; } catch { } const aus = { geschenk: T.geschenk.wahl.some(([k]) => k == r.geschenk) ? r.geschenk : '' }; for (const id of IDS) aus[id] = { vor: r[id]?.vor ? 1 : 0, nach: r[id]?.nach ? 1 : 0 }; return aus; }
const merke = () => { try { localStorage.setItem(S, JSON.stringify(g)); } catch { } };
const geloest = (id, stand = app.stand) => !!stand[id]?.fertig, offen = (id, stand) => nr(id) == 1 || geloest(IDS[nr(id) - 2], stand);
const gang = (stand) => IDS.filter((id) => geloest(id, stand)).length, fertig = (stand) => geloest('fest10', stand) && g.fest10.nach, begonnen = (stand) => g.fest1.vor || geloest('fest1', stand);
// Der nächste Schritt der Geschichte: Szene davor, Rätsel oder Szene danach
function weiter(stand = app.stand) { for (const id of IDS) { if (!geloest(id, stand)) return id + (g[id].vor ? '' : '-vor'); if (!g[id].nach) return id + '-nach'; } return ''; }

/* ---------- Kleine Bauteile: Gesicht, Uhren, wie viele Pakete fehlen ---------- */
const gesicht = (p, m) => `<svg viewBox="-46 -62 92 106" aria-hidden="true">${Leute.kopf(p, m || '')}</svg>`;
const uhr = (wort, t) => { const [h, m] = t.split(':').map(Number); return `<span class="fuhr"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="45"/>${[...Array(12)].map((_, i) => `<path d="M0-40V-${i % 3 ? 36 : 32}" transform="rotate(${i * 30})"/>`).join('')}<path class="st" d="M0 5V-23" transform="rotate(${h * 30 + m / 2})"/><path class="mi" d="M0 6V-35" transform="rotate(${m * 6})"/><circle class="na" r="4"/></svg><span><small>${wort}</small><b>${t}</b></span></span>`; };
const uhren = (t) => `<div class="fuhren">${uhr('Bei dir', t.uhr[0])}${t.uhr[1] && t.uhr[1] != t.uhr[0] ? uhr('Dort', t.uhr[1]) : ''}</div>`;
// Auf der Übersicht: wie viele Pakete noch fehlen
const zaehler = () => { const n = 5 - Object.keys(T.raeume).filter((q) => g[q].nach).length; return n ? `<span class="fzaehl"><b>${n}</b>${n > 1 ? 'Pakete fehlen noch' : 'Paket fehlt noch'}</span>` : ''; };

/* ---------- Einstieg auf der Übersicht aller Fälle ---------- */
const titelbild = (stand) => bild('titel', { gang: gang(stand) });
function banner(stand) { return `<a class="nbanner fbanner" href="#fest">${titelbild(stand)}<span class="nb"><em>${T.klein}</em><strong>${T.titel}</strong><span class="nknopf">${fertig(stand) ? 'Noch einmal ansehen' : begonnen(stand) ? `Weiterspielen <small>${gang(stand)} von 10 gelöst</small>` : 'Geschichte starten'}</span></span></a>`; }

/* ---------- Übersicht der Geschichte: Packpapier, Weltkarte mit Schnur, Fälle als Briefmarken ---------- */
function weltkarte() {
  const k = FestBilder.karte({ gang: gang() }), [, , b, h] = k.match(/viewBox="([^"]*)"/)[1].split(/[ ,]+/).map(Number), da = {};
  for (const q of IDS) if (offen(q) && FestBilder.nadeln[q]) da[FestBilder.nadeln[q].join()] = q;   // liegen zwei Fälle am selben Ort, zählt der neuere
  return `<div class="fkarte">${k}${Object.entries(da).map(([o, q]) => { const [x, y] = o.split(','); return `<a href="#${q}${g[q].vor ? '' : '-vor'}" style="left:${(x / b * 100).toFixed(2)}%;top:${(y / h * 100).toFixed(2)}%" aria-label="Fall ${nr(q)}, ${T.faelle[q].ort}"></a>`; }).join('')}</div>`;
}
function briefmarke(q) {
  const f = T.faelle[q], gel = geloest(q);
  if (!offen(q)) return `<li><div class="fmarke zu"><span><b>${nr(q)}</b>Noch frei</span></div></li>`;
  return `<li><div class="fmarke${gel ? ' gel' : ' dran'}"><a href="#${q}${g[q].vor ? '' : '-vor'}"><span class="fbild">${bild(f.bild || f.vor[0].b)}${gel ? '<svg class="fstempel" viewBox="0 0 120 70" aria-hidden="true"><circle cx="35" cy="35" r="30"/><circle cx="35" cy="35" r="21"/><path d="M66 18q9-7 18 0t18 0 18 0M68 30q9-7 18 0t18 0 16 0M68 42q9-7 18 0t18 0 16 0M66 54q9-7 18 0t18 0 18 0"/></svg>' : ''}</span><span class="ntx"><small>Fall ${nr(q)}, ${f.ort}</small><strong>${f.titel}</strong></span></a>${gel ? `<span class="nszenen"><b>Gelöst</b><a href="#${q}-vor" aria-label="Fall ${nr(q)}: Anfang ansehen">Anfang</a><a href="#${q}-nach" aria-label="Fall ${nr(q)}: Ende ansehen">Ende</a></span>` : ''}</div></li>`;
}
function uebersicht() {
  const w = weiter(), id = w.split('-')[0], neu = !begonnen(), zu = fertig(), t = id && T.faelle[id];
  const text = neu ? T.worum : zu ? T.fertig : w.endsWith('-nach') ? `Fall ${nr(id)} ist gelöst. Wie geht es weiter?` : `Fall ${nr(id)}: ${t.titel}. ${t.ort}.`;
  app.haupt.innerHTML = `<div class="nhub fhub"><header class="nkopf">${titelbild(app.stand)}<div><em>${T.klein}</em><h1>${T.titel}</h1></div></header>
    <div class="nlos">${neu ? '' : zaehler()}<p>${text}</p>${zu ? '<a class="nknopf" href="#fest10-nach">Den Schluss ansehen</a>' : `<a class="nknopf" href="#${w}">${neu ? 'Geschichte starten' : 'Weiter'}</a>`}</div>
    ${neu ? '' : weltkarte()}
    ${T.akte.map(([titel, l], i) => `<section><h2>${offen(l[0]) ? titel : `Teil ${i + 1}`}</h2><ol class="nfaelle">${l.map(briefmarke).join('')}</ol></section>`).join('')}
    ${notizbuch()}<p class="nneu">${neu ? '' : '<button data-neu>Geschichte von vorn beginnen</button>'}</p></div>`;
  const b = app.haupt.querySelector('[data-neu]'); if (b) b.onclick = () => { if (!b.dataset.sicher) { b.dataset.sicher = 1; b.textContent = 'Wirklich alles vergessen? Noch einmal tippen.'; return; } g = { geschenk: '' }; for (const q of IDS) g[q] = { vor: 0, nach: 0 }; merke(); app.loesche(); scrollTo(0, 0); uebersicht(); };
}
function notizbuch() {
  const l = IDS.filter((id) => g[id].nach && T.faelle[id].spur); if (!l.length) return '';
  return `<section class="nbuch"><h2>Dein Notizbuch</h2><ul class="fspuren">${l.map((id) => { const [b, titel, text] = T.faelle[id].spur, r = T.raeume[id]; return `<li>${klein(b)}<div><strong>${titel}</strong><p>${text}</p>${r ? `<p class="fraum">Gefunden: <b>${r}</b>, ${T.faelle[id].ort}</p>` : ''}</div></li>`; }).join('')}</ul></section>`;
}

/* ---------- Szenen: ein Schritt nach dem anderen ---------- */
function szene(id, teil) {
  const t = T.faelle[id], f = fall(id), raus = teil == 'vor' ? '#' + id : nr(id) < 10 ? `#${IDS[nr(id)]}-vor` : '#fest';
  // Schritte, die vom Geschenk abhängen, zählen als einer
  const l = t[teil].filter((s, i, a) => !s.wenn || !a[i - 1]?.wenn).map((s) => s.wenn ? { ...s, jeNach: Object.fromEntries(t[teil].filter((q) => q.wenn).map((q) => [q.wenn, q.t])) } : s);
  let i = 0, jetzt = '', frei = {};   // frei: beantwortete Fragen
  app.haupt.innerHTML = `<div class="nszene"><div class="nbuehne" aria-hidden="true"></div><div class="ntext" aria-live="polite"></div><div class="nfuss"><button data-n="her">Zurück</button><span class="npunkte" aria-hidden="true">${l.map(() => '<i></i>').join('')}</span><button data-n="hin" class="nknopf">Weiter</button></div></div>`;
  const q = (s) => app.haupt.querySelector(s), W = q('.nszene'), B = q('.nbuehne'), X = q('.ntext'), hin = q('[data-n="hin"]');
  const zitat = (s) => s.w == 'caruso' ? s.t : `„${s.t.replace(/„/g, '‚').replace(/“/g, '‘')}“`;
  const fund = ([b, titel, text]) => `<div class="nzettel">${klein(b)}<div><small>In dein Notizbuch</small><strong>${titel}</strong><p>${text}</p></div></div>`;
  const rede = (s) => `<div class="nrede" style="--f:${farbe(s.w)}">${gesicht(s.w, s.m)}<div><strong>${Leute.L[s.w].n}</strong> <small>${s.funk ? 'über Funk' : T.wer[s.w]}</small><p>${zitat(s)}</p></div></div>`;
  const knopf = (j, w, da, ok) => `<button data-a="${j}" class="${da && ok ? 'ok' : ''}"${da ? ' disabled' : ''}>${w}</button>`;
  const frage = (s) => `<div class="nq"><p class="nerz">${s.frage}</p><div class="nwahl">${s.wahl.map((w, j) => knopf(j, w[0], frei[i], w[2])).join('')}</div><p class="nant" role="status">${frei[i] ? s.wahl.find((w) => w[2])[1] : ''}</p></div>`;
  function geschenk() {
    const G = T.geschenk, da = g.geschenk;
    return `<div class="nq"><p class="nerz">${G.frage}</p><div class="nwahl fgeschenk">${G.wahl.map(([k, w]) => `<button data-g="${k}" class="${k == da ? 'ok' : ''}" aria-pressed="${k == da}">${klein(k)}${w}</button>`).join('')}</div></div>`;
  }
  const ende = () => `<div class="nurkunde fende"><h1>${T.ende[0]}!</h1><p>${T.ende[1]}</p><p>${T.ende[2]}</p><ul class="${frei[i] ? 'zeigt' : ''}">${Object.entries(T.raeume).map(([k, r]) => `<li><b><i>${r[0]}</i>${r.slice(1)}</b> <small>${T.faelle[k].ort}</small></li>`).join('')}</ul>${frei[i] ? '' : '<button data-e>Buchstaben zeigen</button>'}</div>`;
  function male() {
    const s = l[i], b = s.b || [...l.slice(0, i)].reverse().find((o) => o.b)?.b || t.vor[0].b, schl = b + g.geschenk;
    if (schl != jetzt) { jetzt = schl; const neu = document.createElement('div'); neu.className = 'nbild'; neu.innerHTML = bild(b, { g: g.geschenk || 'socken' }); B.append(neu); const alt = [...B.children].slice(0, -1); setTimeout(() => alt.forEach((e) => e.remove()), 600); }
    const warten = s.frage && !frei[i] || s.geschenk && !g.geschenk;
    W.className = 'nszene' + (s.karte ? ' ntitel' : s.spur ? ' nfund' : s.brief ? ' nfund' : s.geschenk ? ' nfrage fgabe' : s.frage ? ' nfrage' : s.ende ? ' nende nbreit' : '');
    X.innerHTML = s.karte ? `<p class="nnr">Fall ${nr(id)}${t.tag ? ', ' + t.tag : ''}</p><h1>${t.titel}</h1><p>${t.ort}</p>${uhren(t)}<p class="fsatz">${s.t}</p>` : s.spur ? fund(t.spur) : s.brief ? `<div class="fbrief"><p>${s.brief}</p></div>` : s.geschenk ? geschenk() : s.frage ? frage(s) : s.ende ? ende() : s.w ? rede(s) : `${s.ort ? `<p class="fort">${s.ort}</p>` : ''}<p class="nerz">${s.jeNach ? s.jeNach[g.geschenk || 'socken'] : s.t}</p>`;
    X.scrollTop = 0; [...q('.npunkte').children].forEach((e, j) => e.className = j == i ? 'jetzt' : j < i ? 'war' : ''); q('[data-n="her"]').disabled = !i; hin.disabled = !!warten; hin.textContent = i < l.length - 1 ? 'Weiter' : teil == 'vor' ? 'Zum Rätsel' : nr(id) < 10 ? 'Nächster Fall' : 'Fertig';
    if (!warten) hin.focus({ preventScroll: true }); else X.querySelector('button')?.focus({ preventScroll: true });
  }
  function geh(d) { if (d > 0 && hin.disabled || i + d < 0) return; if (i + d >= l.length) { g[id][teil] = 1; merke(); location.hash = raus; return; } i += d; male(); }
  const sagt = (b, w) => { const a = X.querySelector('.nant'); a.textContent = w; a.scrollIntoView({ block: 'nearest' }); if (b) { b.classList.add('nein'); b.disabled = true; } };
  W.onclick = (e) => {
    const b = e.target.closest('button'), s = l[i], d = b?.dataset;
    if (!b) { if (e.target.closest('.nbuehne') || !(s.frage || s.geschenk || s.ende)) geh(1); return; }
    if (d.n) return geh(d.n == 'hin' ? 1 : -1);
    if (d.g) { g.geschenk = d.g; merke(); male(); return; }
    if ('e' in d) { frei[i] = 1; male(); return; }
    if (d.a) { const w = s.wahl[d.a]; if (!w[2]) return sagt(b, w[1]); frei[i] = 1; male(); X.querySelector('.nant').scrollIntoView({ block: 'nearest' }); }
  };
  W.onkeydown = (e) => { if (e.key == 'ArrowRight') geh(1); if (e.key == 'ArrowLeft') geh(-1); };
  male();
}

/* ---------- Adresse: gibt true zurück, wenn die Kampagne die Seite selbst zeichnet ---------- */
function zeige(a) {
  app = a; g = lies(); const [, id, teil] = location.hash.match(/^#(fest\d*)(?:-(vor|nach))?$/) || []; if (!id) return false;
  const da = IDS.includes(id), darf = da && offen(id) && (teil != 'nach' || geloest(id));
  if (da && !teil && darf) { g[id].vor = 1; merke(); return false; }   // das Rätsel selbst zeichnet app.js
  if (id != 'fest' && !darf) history.replaceState(null, '', '#fest');
  const sz = darf && teil; document.body.classList.add('festseite'); app.faerbe(sz ? '#3b2320' : '#d9b98a'); document.title = (sz ? T.faelle[id].titel + ' – ' : '') + T.titel;
  app.leiste.innerHTML = sz ? `<a href="#fest">${app.PFEIL}<span>Zur Geschichte</span></a>${teil == 'vor' ? `<a class="nskip" href="#${id}">Direkt zum Rätsel</a>` : ''}` : `<a href="#">${app.PFEIL}<span>Alle Fälle</span></a><button data-teilen>${app.TEILEN}Teilen</button>`;
  sz ? szene(id, teil) : uebersicht(); scrollTo(0, 0); return true;
}
return { id: 'fest', FAELLE, titel: T.titel, banner, zeige };
})();

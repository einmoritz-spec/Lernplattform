/* Kampagne „Die Nacht, in der die Uhr stehen blieb“: Übersicht (#nacht), Szenen (#nacht3-vor, #nacht3-nach), Notizbuch und Stand.
   Das Rätsel selbst (#nacht3) spielt app.js wie jeden anderen Fall. Texte: nacht-texte.js, Bilder: nacht-bilder.js, Auflösung und Aufbau: NACHT.md */
window.KrimiNacht = (() => {
'use strict';
const T = NACHT, IDS = T.akte.flatMap(([, l]) => l), S = 'krimi.nacht', FROH = { nacht1: '', nacht7: '', nacht9: 'froh' };
const FAELLE = NACHT_FAELLE.map((f) => { const t = T.faelle[f.id]; return { ...f, nacht: 1, titel: t.wo ? `${t.wo}: ${t.titel}` : t.titel, art: t.art, ein: t.ein, ich: t.ich, rest: t.rest, der: t.der, dem: t.dem, tat: t.tat, rollen: { ...Object.fromEntries(f.personen.map((p) => [p, Leute.L[p].r])), ...t.rollen }, schluss: t.fertig, spruch: t.spruch, miene: FROH[f.id] ?? 'froh', ohneBlatt: f.luege || f.jetzt || t.rest };   // Blatt: Flunkern, Gegenwart und „Was bleibt übrig?“ kennt der Baustein nicht
});
const fall = (id) => FAELLE.find((f) => f.id == id), nr = (id) => IDS.indexOf(id) + 1;
let app = null, g = lies();   // g: welche Szenen schon zu Ende gesehen sind, { nacht1: { vor: 1, nach: 1 } }
function lies() { let r = {}; try { r = JSON.parse(localStorage.getItem(S)) || {}; } catch { } const aus = {}; for (const id of IDS) aus[id] = { vor: r[id]?.vor ? 1 : 0, nach: r[id]?.nach ? 1 : 0 }; return aus; }
const merke = () => { try { localStorage.setItem(S, JSON.stringify(g)); } catch { } };
const geloest = (id, stand = app.stand) => !!stand[id]?.fertig, offen = (id, stand) => nr(id) == 1 || geloest(IDS[nr(id) - 2], stand);
const fertig = (stand) => geloest('nacht10', stand) && g.nacht10.nach;
// Der nächste Schritt der Geschichte: Szene davor, Rätsel oder Szene danach
function weiter(stand = app.stand) { for (const id of IDS) { if (!geloest(id, stand)) return id + (g[id].vor ? '' : '-vor'); if (!g[id].nach) return id + '-nach'; } return ''; }
const begonnen = (stand) => g.nacht1.vor || geloest('nacht1', stand);

/* ---------- Pläne im Kleinen ---------- */
const FARBE = { alma: '#c4424c', dario: '#b9740f' };
const marke = (f, p) => { const [x, y] = f.loesung[p]; return p == '?' ? ['?', x, y, { c: '#2b2030' }] : [p, x, y, { c: FARBE[p] || '#2b2030', g: '#fffaf0', inhalt: `<g transform="translate(0 6) scale(.68)">${Leute.kopf(p)}</g>` }]; };
const plan = (f, o = {}) => { const w = f.dinge.find((d) => d[0] == 'kakaowagen'); return Krimi.plan(f, { schilder: !!o.schilder, schatten: false, figuren: (o.wer || [...f.personen, '?']).map((p) => marke(f, p)), extra: o.wagen ? `<circle class="kreis" cx="${w[1] * 100 + 50}" cy="${w[2] * 100 + 48}" r="66"/>` : '' }); };
const ausschnitt = (f, p) => { const n = f.karte.length * 100, [x, y] = f.loesung[p], u = Math.max(-8, Math.min(n - 292, x * 100 - 100)), v = Math.max(-16, Math.min(n - 192, y * 100 - 50)); return plan(f, { wer: [p] }).replace(/viewBox="[^"]*"/, `viewBox="${u} ${v} 300 208"`); };

/* ---------- Einstieg auf der Übersicht aller Fälle ---------- */
function himmel(stand) { const n = IDS.filter((id) => geloest(id, stand)).length; return fertig(stand) ? 'morgen' : n >= 9 ? 'rosa' : n >= 8 ? 'frueh' : n >= 4 ? 'tief' : n ? 'nacht' : 'abend'; }
const titelbild = (stand) => { const d = new Date(); return NachtBilder.bild('titel', { himmel: himmel(stand), zeit: fertig(stand) ? [d.getHours(), d.getMinutes()] : [7, 0], an: Math.max(.1, .45 - .03 * IDS.filter((id) => geloest(id, stand)).length) }); };
function banner(stand) {
  const n = IDS.filter((id) => geloest(id, stand)).length;
  return `<a class="nbanner" href="#nacht">${titelbild(stand)}<span class="nb"><em>${T.klein}</em><strong>${T.titel}</strong><span class="nknopf">${fertig(stand) ? 'Noch einmal ansehen' : begonnen(stand) ? `Weiterspielen <small>${n} von 10 gelöst</small>` : 'Geschichte starten'}</span></span></a>`;
}

/* ---------- Übersicht der Geschichte ---------- */
const bildVon = (id) => T.faelle[id].vor[0].b;
function uebersicht() {
  const w = weiter(), id = w.split('-')[0], neu = !begonnen(), zu = fertig(), t = id && T.faelle[id];
  const text = neu ? T.worum : zu ? 'Die Uhr geht wieder. Du kannst jeden Fall noch einmal spielen oder die Szenen noch einmal ansehen.' : w.endsWith('-nach') ? `Fall ${nr(id)} ist gelöst. Wie geht es weiter?` : `Fall ${nr(id)}, ${t.uhr} Uhr, ${t.ort}.`;
  app.haupt.innerHTML = `<div class="nhub"><header class="nkopf">${titelbild(app.stand)}<div><em>${T.klein}</em><h1>${T.titel}</h1></div></header>
    <div class="nlos"><p>${text}</p>${zu ? '<a class="nknopf" href="#nacht10-nach">Den Schluss ansehen</a>' : `<a class="nknopf" href="#${w}">${neu ? 'Geschichte starten' : 'Weiter'}</a>`}</div>
    ${T.akte.map(([titel, l]) => `<section><h2>${titel}</h2><ol class="nfaelle">${l.map((q) => { const f = T.faelle[q], auf = offen(q), gel = geloest(q); return `<li>${auf ? `<div class="nfall${gel ? ' gel' : ' dran'}"><a href="#${q}${g[q].vor ? '' : '-vor'}">${NachtBilder.bild(bildVon(q))}<span class="uhrz">${f.uhr}</span><span class="ntx"><small>Fall ${nr(q)}, ${f.ort}</small><strong>${f.titel}</strong></span></a>${gel ? `<span class="nszenen"><b>Gelöst</b><a href="#${q}-vor" aria-label="Fall ${nr(q)}: Anfang ansehen">Anfang</a><a href="#${q}-nach" aria-label="Fall ${nr(q)}: Ende ansehen">Ende</a></span>` : ''}</div>` : `<div class="nfall zu"><span class="nleer"><svg viewBox="0 0 60 90" aria-hidden="true"><path d="M27 34h6v52h-6zM18 86h24M18 34L14 14h32l-4 20zM10 14L30 3l20 11z" fill="#39427a" stroke="#6a72ad" stroke-width="3" stroke-linejoin="round"/></svg></span><span class="ntx"><small>Fall ${nr(q)}</small><strong>Noch im Dunkeln</strong></span></div>`}</li>`; }).join('')}</ol></section>`).join('')}
    ${notizbuch()}<p class="nneu">${neu ? '' : '<button data-neu>Geschichte von vorn beginnen</button>'}</p></div>`;
  const b = app.haupt.querySelector('[data-neu]'); if (b) b.onclick = () => { if (!b.dataset.sicher) { b.dataset.sicher = 1; b.textContent = 'Wirklich alles vergessen? Noch einmal tippen.'; return; } g = {}; for (const q of IDS) g[q] = { vor: 0, nach: 0 }; merke(); app.loesche(); scrollTo(0, 0); uebersicht(); };
}
function notizbuch() {
  const l = IDS.filter((id) => g[id].nach); if (!l.length) return '';
  const zeile = ([bild, titel, text]) => `<li>${NachtBilder.klein(bild)}<div><strong>${titel}</strong><p>${text}</p></div></li>`, sp = l.map((id) => T.faelle[id].spur).filter(Boolean), kr = l.map((id) => T.faelle[id].kram).filter(Boolean);
  return `<section class="nbuch"><h2>Dein Notizbuch</h2><div><div><h3>Spuren</h3><ul>${sp.map(zeile).join('')}</ul></div><div><h3>Am Rand notiert</h3><ul>${kr.map((k) => zeile([k[0], k[1], g.nacht9.nach ? k[3] : k[2]])).join('')}</ul></div></div></section>`;
}

/* ---------- Szenen: ein Schritt nach dem anderen ---------- */
function szene(id, teil) {
  const t = T.faelle[id], f = fall(id), l = [...(teil == 'vor' ? [{ karte: 1, b: t.vor[0].b }] : []), ...t[teil]], raus = teil == 'vor' ? '#' + id : nr(id) < 10 ? `#${IDS[nr(id)]}-vor` : '#nacht';
  const erst = t.vor.at(-1).b; let i = 0, bild = '', frei = {};   // frei: beantwortete Fragen
  app.haupt.innerHTML = `<div class="nszene"><div class="nbuehne" aria-hidden="true"></div><div class="ntext" aria-live="polite"></div><div class="nfuss"><button data-n="her">Zurück</button><span class="npunkte" aria-hidden="true">${l.map(() => '<i></i>').join('')}</span><button data-n="hin" class="nknopf">Weiter</button></div></div>`;
  const q = (s) => app.haupt.querySelector(s), W = q('.nszene'), B = q('.nbuehne'), X = q('.ntext'), hin = q('[data-n="hin"]');
  function male() {
    const s = l[i], b = s.b || bild || erst; if (b != bild || !B.innerHTML) { bild = b; const neu = document.createElement('div'); neu.className = 'nbild'; neu.innerHTML = NachtBilder.bild(b); B.append(neu); const alt = [...B.children].slice(0, -1); setTimeout(() => alt.forEach((e) => e.remove()), 600); }
    const warten = (s.frage || s.umdrehen) && !frei[i]; W.className = 'nszene' + (s.karte ? ' ntitel' : s.spur || s.kram ? ' nfund' : s.frage ? ' nfrage' + (s.plan || s.aussagen || s.plaene ? ' nbreit' : '') : s.umdrehen ? ' nbreit' : s.ende ? ' nende nbreit' : '');
    X.innerHTML = s.karte ? `<p class="nnr">Fall ${nr(id)}</p><p class="nuhr">${t.uhr}</p><h1>${t.titel}</h1><p>${t.ort}</p>` : s.spur ? fund('Neue Spur', t.spur) : s.kram ? fund('Am Rand notiert', t.kram, 1) : s.frage ? frage(s) : s.umdrehen ? umdrehen() : s.ende ? ende() : s.w ? `<div class="nrede" style="--f:${{ A: '#c4424c', B: '#2f6ea6', C: '#3c8653', D: '#b9740f', E: '#7a56a6' }[Leute.L[s.w].n[0]] || '#2b2030'}"><svg viewBox="-46 -62 92 106" aria-hidden="true">${Leute.kopf(s.w, s.m || '')}</svg><div><strong>${Leute.L[s.w].n}</strong> <small>${T.wer[s.w]}</small><p>${s.w == 'caruso' ? s.t : `„${s.t}“`}</p></div></div>` : `<p class="nerz">${s.t}</p>`;
    X.scrollTop = 0; [...q('.npunkte').children].forEach((e, j) => e.className = j == i ? 'jetzt' : j < i ? 'war' : ''); q('[data-n="her"]').disabled = !i; hin.disabled = !!warten; hin.textContent = i < l.length - 1 ? 'Weiter' : teil == 'vor' ? 'Zum Rätsel' : nr(id) < 10 ? 'Nächster Fall' : 'Fertig';
    if (!warten) hin.focus({ preventScroll: true }); else X.querySelector('button')?.focus({ preventScroll: true });
  }
  const fund = (oben, [b, titel, text], rand) => `<div class="nzettel${rand ? ' rand' : ''}">${NachtBilder.klein(b)}<div><small>${oben}</small><strong>${titel}</strong><p>${text}</p></div></div>`;
  function frage(s) {
    const da = frei[i], knopf = ([a, , ok], j) => `<button data-a="${j}" class="${da && ok ? 'ok' : ''}"${da ? ' disabled' : ''}>`;
    const antworten = s.aussagen ? `<div class="naussagen">${s.wahl.map((w, j) => { const p = fall('nacht1').personen.find((o) => Leute.L[o].n == w[0]); return `${knopf(w, j)}<svg viewBox="-46 -62 92 106" aria-hidden="true">${Leute.kopf(p)}</svg><span><strong>${w[0]}</strong>${app.hinweis(fall('nacht1'), p).join(' ')}</span></button>`; }).join('')}</div>` : `<div class="nwahl">${s.wahl.map((w, j) => `${knopf(w, j)}${w[0]}</button>`).join('')}</div>`;
    const zeig = s.plan ? `<div class="nplan">${plan(f, { schilder: 1 })}</div>` : s.aussagen ? `<div class="nplan">${plan(fall('nacht1'), { schilder: 1 })}</div>` : s.plaene ? `<div class="nplaene">${IDS.slice(0, 9).map((q) => plan(fall(q), { wer: da ? ['alma'] : [], wagen: da })).join('')}</div>` : '';
    return `<div class="nq${s.plaene ? ' viele' : ''}">${zeig}<div><p class="nerz">${s.frage}</p>${antworten}<p class="nant" role="status">${da ? s.wahl.find((w) => w[2])[1] : ''}</p></div></div>`;
  }
  function umdrehen() {
    const k = IDS.slice(0, 8), auf = frei['k' + i] ||= []; let j = auf.at(-1);
    const tafel = j == null ? '<p class="nerz">Tippe auf eine Karte.</p>' : (() => { const c = T.faelle[k[j]].kram, p = j ? fall(k[j]) : fall('nacht9'); return `<div class="nrueck"><div class="nplan">${ausschnitt(p, j ? 'alma' : 'dario')}</div><div><strong>${c[1]}</strong><p>${c[3]}</p>${c[4] ? `<p class="nzitat">Alma sagte: „${c[4]}“</p>` : ''}</div></div>`; })();
    return `<div class="nkram"><div class="nkarten">${k.map((q, n) => `<button data-k="${n}" class="${auf.includes(n) ? 'um' : ''}${n == j ? ' da' : ''}" aria-label="${T.faelle[q].kram[1]}">${NachtBilder.klein(T.faelle[q].kram[0])}</button>`).join('')}</div>${tafel}${auf.length > 7 ? '<p class="nerz nklar">Alma stand jedes Mal direkt daneben.</p>' : ''}</div>`;
  }
  const ende = () => `<div class="nurkunde">${NachtBilder.bild('neufoto')}<h1>${T.ende[0]}!</h1><p>${T.ende[1]}</p><p class="nbande">${T.ende[2]}</p><button data-schlag>Die Turmuhr schlagen lassen</button></div>`;
  function geh(d) { if (d > 0 && hin.disabled) return; if (i + d < 0) return; if (i + d >= l.length) { g[id][teil] = 1; merke(); location.hash = raus; return; } i += d; male(); }
  W.onclick = (e) => {
    const b = e.target.closest('button'), s = l[i];
    if (!b) { if (e.target.closest('.nbuehne') || !s.frage && !s.umdrehen && !s.ende) geh(1); return; }
    if (b.dataset.n) return geh(b.dataset.n == 'hin' ? 1 : -1); if ('schlag' in b.dataset) return schlage();
    if (b.dataset.a) { const w = s.wahl[b.dataset.a]; if (w[2]) { frei[i] = 1; male(); X.querySelector('.nant').scrollIntoView({ block: 'nearest' }); } else { X.querySelector('.nant').textContent = w[1]; X.querySelector('.nant').scrollIntoView({ block: 'nearest' }); b.classList.add('nein'); b.disabled = true; } }
    if (b.dataset.k) { const a = frei['k' + i], n = +b.dataset.k, p = a.indexOf(n); if (p >= 0) a.splice(p, 1); a.push(n); if (a.length > 7) frei[i] = 1; male(); X.querySelector(`[data-k="${n}"]`).focus({ preventScroll: true }); }
  };
  W.onkeydown = (e) => { if (e.key == 'ArrowRight') geh(1); if (e.key == 'ArrowLeft') geh(-1); };
  male();
}
// Sieben Glockenschläge, nur auf Knopfdruck
let ton = null;
function schlage() {
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ton?.close(); ton = new A();
  for (let i = 0; i < 7; i++) for (const [h, laut, lang] of [[1, .32, 2.6], [2, .18, 1.9], [2.4, .12, 1.4], [3, .08, 1], [4.2, .05, .6]]) { const o = ton.createOscillator(), v = ton.createGain(), t = ton.currentTime + .05 + i * 1.15; o.frequency.value = 196 * h; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(laut, t + .012); v.gain.exponentialRampToValueAtTime(.0008, t + lang); o.connect(v).connect(ton.destination); o.start(t); o.stop(t + lang); }
}

/* ---------- Adresse: gibt true zurück, wenn die Kampagne die Seite selbst zeichnet ---------- */
function zeige(a) {
  app = a; g = lies(); ton?.close(); ton = null; const [, id, teil] = location.hash.match(/^#(nacht\d*)(?:-(vor|nach))?$/) || []; if (!id) return false;
  const da = IDS.includes(id), darf = da && offen(id) && (teil != 'nach' || geloest(id));
  if (da && !teil && darf) { g[id].vor = 1; merke(); return false; }   // das Rätsel selbst zeichnet app.js
  if (id != 'nacht' && !darf) history.replaceState(null, '', '#nacht');
  const sz = darf && teil; document.body.classList.add('nachtseite'); app.faerbe('#14183a'); document.title = (sz ? T.faelle[id].titel + ' – ' : '') + T.titel;
  app.leiste.innerHTML = sz ? `<a href="#nacht">${app.PFEIL}<span>Zur Geschichte</span></a>${teil == 'vor' ? `<a class="nskip" href="#${id}">Direkt zum Rätsel</a>` : ''}` : `<a href="#">${app.PFEIL}<span>Alle Fälle</span></a><button data-teilen>${app.TEILEN}Teilen</button>`;
  sz ? szene(id, teil) : uebersicht(); scrollTo(0, 0); return true;
}
return { id: 'nacht', FAELLE, titel: T.titel, banner, zeige };
})();

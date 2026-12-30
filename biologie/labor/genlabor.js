// Genlabor: DNA umschreiben, ablesen und schneiden. Rechnung in genlabor-rechnen.js, Zeichnung in genlabor-bild.js. Hier: Bedienung
import { labor, icon, $, $$, vollKnopf, knopf, seg, setzeSeg, chips, setzeChip, setze, leinwand, aufgaben } from './rahmen.js';
import { partner, NAMEN } from '../erbgut.js';
import { MAX, BEISPIELE, ENZYME, ablesen, bewerte, pruefe, schnitte, stuecke, eigenschaft, anticodon } from './genlabor-rechnen.js';
import { W, HOCH, HOCH_SCHNITT, malStrang, malGel, faltung } from './genlabor-bild.js';

const CSS = `
.gl-fenster, .gl-leiste, .gl-unten, .lb-haupt .lb-kopf { flex: none; }
.gl-fenster { overflow-x: auto; overflow-y: hidden; position: relative; outline: none; scrollbar-width: thin; scrollbar-color: var(--linie-stark) transparent; overscroll-behavior-x: contain; }
.gl-fenster:focus-visible { outline: 2px solid var(--fach); outline-offset: -2px; }
.lb .gl-fenster canvas { position: sticky; left: 0; cursor: pointer; }
.gl-leiste { min-height: 61px; }
.gl-leiste .lb-klein { margin: 0; }
.gl-basen { display: inline-flex; gap: 6px; }
.lb .gl-los { background: var(--text); color: var(--flaeche); } .lb .gl-los:disabled { opacity: .4; cursor: default; }
.gl-basen button, .gl-weg { display: inline-grid; place-items: center; min-width: 44px; height: 44px; padding: 0; border: 0; border-radius: 11px; background: var(--f, var(--hell)); color: var(--flaeche); font-weight: 750; font-size: 16px; }
.gl-basen button[data-b="G"] { color: var(--text); } html.gs-dunkel .gl-basen button[data-b="G"] { color: var(--flaeche); }
.lb .gl-weg { display: inline-flex; align-items: center; gap: 6px; padding: 0 14px; color: var(--text); font-size: 14px; }
.lb .lb-seg button, .lb .lb-chips button { min-height: 44px; }
.gl-unten { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); border-top: 1px solid var(--linie); }
.gl-modell { padding: 12px 14px; min-width: 0; }
.lb .gl-modell canvas { height: 250px; touch-action: pan-y; cursor: grab; }
.lb .gl-modell canvas.gl-gel { cursor: default; }
.gl-modell h3, .gl-befund h3 { margin: 0; font-size: 16.5px; }
.gl-befund { padding: 14px 18px; border-left: 1px solid var(--linie); min-width: 0; }
.gl-befund h3 { font-size: 20px; line-height: 1.25; }
.gl-befund h3.neu { color: var(--z-violett); }
.gl-befund p { margin: 6px 0 0; }
.gl-tausch { display: grid; grid-template-columns: auto auto auto; justify-content: start; align-items: center; gap: 6px 14px; margin: 14px 0 0; }
.gl-tausch > * { font-variant-numeric: tabular-nums; }
.gl-tausch code { font: 750 19px Inter, sans-serif; letter-spacing: .06em; } .gl-tausch code u { text-decoration: none; color: var(--z-violett); }
.gl-as { display: inline-flex; align-items: center; gap: 8px; font-weight: 650; }
.gl-as::before, .gl-farben span::before { content: ""; flex: none; width: 14px; height: 14px; border-radius: 50%; background: var(--f, var(--grau)); }
.gl-farben { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 6px 0 0; font-size: 13.5px; font-weight: 600; }
.gl-farben span { display: inline-flex; align-items: center; gap: 6px; }
.gl-eigen textarea { display: block; width: 100%; min-height: 92px; box-sizing: border-box; padding: 10px 12px; border: 1.5px solid var(--linie-stark); border-radius: 12px; background: var(--flaeche); color: var(--text); font: 600 16px/1.5 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .04em; resize: vertical; overflow-wrap: anywhere; }
.gl-eigen .gl-zeile { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
.gl-fehler { color: var(--z-rot); font-weight: 600; font-size: 14px; }
.gl-leise { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 700px) {
  .gl-unten { grid-template-columns: minmax(0, 1fr); } .gl-befund { order: -1; border-left: 0; border-bottom: 1px solid var(--linie); padding: 12px 14px; }
  .lb-kopf:has([data-a="spiel"]) { gap: 8px 4px; } .lb-kopf .lb-platz { flex: 1 0 0; } .lb-kopf [data-seg="Fassung"] { order: 2; } .lb-kopf [data-a="spiel"] { order: 3; flex: 1; }
  .gl-basen { gap: 4px; } .gl-leiste .lb-seg button { padding: 0 9px; } .gl-text { display: none; } .lb .gl-weg { padding: 0; justify-content: center; }
}
`;
const FARBE = { A: '--z-gruen', T: '--z-rot', G: '--z-gelb', C: '--z-blau' }, EIGF = { unpolar: '--z-gelb', polar: '--z-tuerkis', sauer: '--z-rot', basisch: '--z-blau' };
const ZURUECK = icon('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'), LOESCH = icon('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>');
const SCHERE = icon('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.100 15.900M14.500 14.500 20 20M8.100 8.100 12 12"/>');

export default (el) => labor(el, CSS, (box, ctx) => {
  const { F } = ctx;
  let id = 'klein', bsp, orig = '', s = '', wahl = null, modus = 'lesen', art = 'ersatz', gewaehlt = null, enzym = 'EcoRI', zu = true, offen = 0, zurueck = [];
  let urteil, lese, marken, neueAS = new Map(), anim = null, spiel = null, schmutzig = true, rand = 40, breite = 0, modellNeu = true, ziehen = null;
  const falt = faltung();

  box.innerHTML = `${chips(BEISPIELE, id)}
    <div class="lb-haupt">
      <div class="lb-kopf">${seg('Ansicht', { lesen: 'Ablesen', schneiden: 'Schneiden' }, modus)}<div class="lb-seg" role="radiogroup" aria-label="Fassung" data-seg="Fassung" hidden><button type="button" role="radio" data-k="0"></button><button type="button" role="radio" data-k="1"></button></div>
        <span class="lb-platz"></span>${knopf('spiel', `${icon('play')}<span>Abspielen</span>`)}
        <button type="button" class="lb-rund" data-a="zurueck" aria-label="Rückgängig" title="Rückgängig">${ZURUECK}</button><button type="button" class="lb-rund" data-a="neu" aria-label="Original wiederherstellen" title="Original wiederherstellen">${icon('nochmal')}</button>${vollKnopf()}</div>
      <div class="gl-fenster" tabindex="0" role="group" aria-roledescription="DNA-Strang" aria-label="DNA-Strang. Pfeiltasten wählen eine Base, A, C, G und T ersetzen sie, Entfernen löscht sie."><div class="gl-lang"><canvas data-c="strang" aria-hidden="true"></canvas></div></div>
      <div class="lb-leiste gl-leiste" data-t="leiste"></div>
      <div class="gl-unten">
        <div class="gl-modell"><h3 data-t="mtitel"></h3><canvas data-c="modell" role="img"></canvas><div data-t="mtext"></div></div>
        <div class="gl-befund" data-t="befund"></div>
      </div>
    </div>
    <p class="gl-leise" role="status" data-t="ansage"></p>
    <div class="lb-zwei">
      <div class="lb-karte gl-eigen"><h3>Eigene Sequenz</h3><textarea maxlength="700" spellcheck="false" autocapitalize="characters" autocomplete="off" aria-label="Eigene Basenfolge des Gegenstrangs von 5 Strich nach 3 Strich" aria-describedby="gl-hilfe"></textarea>
        <p class="lb-klein" id="gl-hilfe">Gegenstrang von 5' nach 3', 9 bis ${MAX} Basen.</p><div class="gl-zeile">${knopf('eigen', 'Einsetzen')}<span class="gl-fehler" data-t="fehler" role="alert"></span></div></div>
      <div data-t="aufgaben"></div>
    </div>
    <p class="lb-quelle">Beta-Globin: Anfang der codierenden Sequenz von HBB, <a href="https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5" target="_blank" rel="noopener">NCBI RefSeq NM_000518.5</a>. Die anderen Folgen sind ausgedacht.</p>`;
  const teil = (n) => $(`[data-t="${n}"]`, box), fenster = $('.gl-fenster', box), lang = $('.gl-lang', box), cS = $('[data-c="strang"]', box), cM = $('[data-c="modell"]', box), feld = $('textarea', box);
  const malS = leinwand(cS), malM = leinwand(cM);
  const geloest = aufgaben(teil('aufgaben'), [
    { id: 'gl-stumm', text: 'Tausche eine Base aus, ohne das Protein zu verändern.', nach: 'Mehrere Codons stehen für dieselbe Aminosäure. Der genetische Code ist degeneriert.' },
    { id: 'gl-nonsense', text: 'Kürze ein Protein, indem du nur eine einzige Base austauschst.', nach: 'Aus einem Aminosäure-Codon ist UAA, UAG oder UGA geworden.' },
    { id: 'gl-raster', text: 'Repariere im Beispiel Rasterschub das Leseraster mit einer Änderung.', nach: 'Insertion und Deletion gleichen sich aus.' },
    { id: 'gl-drei', text: 'Finde im Beispiel Genschere das Enzym, das genau drei Stücke liefert.', nach: 'Ein lineares Stück mit zwei Schnittstellen zerfällt in drei Stücke.' },
  ]);
  const zeigSchnitt = (sanft) => { const c = cuts()[0]; if (c) fenster.scrollTo({ left: rand + (c.i + 3) * W + (zu ? 0 : spalt() / 2) - fenster.clientWidth / 2, behavior: sanft && !ctx.ruhig ? 'smooth' : 'auto' }); };
  const spalt = () => (ENZYME[enzym].nach === 3 ? 46 : 4 * W + 14);              // Überhänge sollen frei stehen
  const sage = (t) => { teil('ansage').textContent = t; };
  const cuts = () => schnitte(s, enzym), aktuell = () => (modus === 'schneiden' && !zu ? stuecke(s, enzym) : [{ von: 0, bis: s.length, n: s.length }]);

  function messen() {
    const b = fenster.clientWidth, extra = modus === 'schneiden' ? cuts().length * spalt() * offen : 0, voll = s.length * W + extra;
    rand = Math.max(modus === 'lesen' ? 40 : 34, (b - voll) / 2); breite = voll + rand + Math.max(rand, modus === 'lesen' && lese.stopp < 0 ? 124 : 0);
    lang.style.width = `${Math.max(b, breite)}px`; cS.style.width = `${b}px`; cS.style.height = `${modus === 'lesen' ? HOCH : HOCH_SCHNITT}px`; schmutzig = modellNeu = true;
  }
  const hin = (i, sanft = true) => { const x = rand + (i + 0.5) * W, b = fenster.clientWidth; if (x < fenster.scrollLeft + 60 || x > fenster.scrollLeft + b - 60) fenster.scrollTo({ left: x - b / 2, behavior: sanft && !ctx.ruhig ? 'smooth' : 'auto' }); };

  function rechne(frisch) {
    urteil = bewerte(orig, s); lese = urteil.jetzt;
    marken = { ersatz: new Set(), einschub: new Set(), luecken: [] };
    for (const x of urteil.liste) x.art === 'verlust' ? marken.luecken.push(x.n) : marken[x.art].add(x.n);
    neueAS = new Map(); if (urteil.liste.length) lese.kette.forEach((a, k) => { const v = urteil.alt.kette[k]; if (v !== a) neueAS.set(k, v || 'neu'); });
    if (!spiel) falt.setz(lese.kette, frisch); if (ctx.ruhig || frisch === 'fertig') falt.sofort();
    $('[data-a="zurueck"]', box).disabled = !zurueck.length; $('[data-a="neu"]', box).disabled = s === orig;
    messen(); zeigText();
  }
  const merk = () => { zurueck.push([s, gewaehlt]); if (zurueck.length > 80) zurueck.shift(); };
  function aendern(was, b) {
    if (gewaehlt == null || modus !== 'lesen') return;
    if (was === 'ersatz' && s[gewaehlt] === b) return;
    if (was === 'einschub' && s.length >= MAX) return sage(`Mehr als ${MAX} Basen passen nicht.`);
    if (was === 'verlust' && s.length <= 9) return sage('Mindestens 9 Basen bleiben stehen.');
    stoppe(); merk(); let i = gewaehlt;
    if (was === 'ersatz') s = s.slice(0, i) + b + s.slice(i + 1);
    if (was === 'einschub') { i++; s = s.slice(0, i) + b + s.slice(i); gewaehlt = i; }
    if (was === 'verlust') { s = s.slice(0, i) + s.slice(i + 1); gewaehlt = Math.min(i, s.length - 1); }
    anim = ctx.ruhig ? null : { i, art: was, p: 0 }; nachWahl(); rechne(); hin(gewaehlt);
    sage(`${urteil.titel}. ${urteil.satz}`);
    if (urteil.art === 'stumm' && urteil.liste.length === 1 && urteil.liste[0].art === 'ersatz') geloest('gl-stumm');
    if (urteil.art === 'nonsense' && urteil.liste.length === 1) geloest('gl-nonsense');
    if (id === 'schub' && ['ausgleich', 'original', 'missense', 'stumm', 'imraster'].includes(urteil.art) && zurueck.length === 1 && zurueck[0][0] === bsp.neu) geloest('gl-raster');
  }
  // Passt die Folge zu einer der beiden Fassungen, zeigt der Umschalter das
  function nachWahl() { wahl = bsp?.neu ? (s === bsp.orig ? '0' : s === bsp.neu ? '1' : '') : null; setzeSeg(box, 'Fassung', wahl); }

  const as = (a) => `<span class="gl-as" style="--f:var(${EIGF[eigenschaft(a)] || '--z-rot'})">${a === 'Stopp' ? 'Stopp' : NAMEN[a]}</span>`;
  const farben = `<div class="gl-farben">${Object.entries(EIGF).map(([k, v]) => `<span style="--f:var(${v})">${k}</span>`).join('')}</div>`;
  const plural = (n, e, m) => `${n} ${n === 1 ? e : m}`;
  function zeigText() {
    const schneid = modus === 'schneiden';
    $('.gl-befund', box).toggleAttribute('data-schnitt', schneid); cM.classList.toggle('gl-gel', schneid);
    setze(teil('mtitel'), schneid ? 'Gelbild' : 'Gefaltete Kette');
    setze(teil('mtext'), schneid ? '<p class="lb-klein">Kurze Stücke wandern weiter. Zahlen in Basenpaaren.</p>' : `${farben}<p class="lb-klein">Einfaches Modell, keine echte Proteinstruktur. Zum Drehen ziehen.</p>`);
    cM.setAttribute('aria-label', schneid ? `Gelbild mit ${plural(aktuell().length, 'Bande', 'Banden')} nach dem Schnitt` : `Modell der gefalteten Kette aus ${plural(lese.kette.length, 'Aminosäure', 'Aminosäuren')}`);
    leiste(); befund();
    const k = $('[data-a="spiel"]', box); k.hidden = $('[data-a="zurueck"]', box).hidden = $('[data-a="neu"]', box).hidden = schneid; setze(k, spiel ? `${icon('pause')}<span>Anhalten</span>` : `${icon('play')}<span>Abspielen</span>`);
  }
  function leiste() {
    const l = teil('leiste');
    if (modus === 'schneiden') return setze(l, `${seg('Enzym', Object.fromEntries(Object.keys(ENZYME).map((e) => [e, e])), enzym)}${knopf('schnitt', `${SCHERE}${zu ? 'Schneiden' : 'Zusammenfügen'}`, zu ? 'gl-los' : 'leise', cuts().length ? '' : 'disabled')}`);
    if (spiel) return setze(l, `<p class="lb-klein" data-t="satz">${spiel.satz || ''}</p>`);
    if (gewaehlt == null) return setze(l, '<p class="lb-klein">Tippe eine Base an und schreibe die DNA um.</p>');
    setze(l, `${seg('Bearbeiten', { ersatz: 'Ersetzen', einschub: 'Einfügen' }, art)}<div class="gl-basen" role="group" aria-label="${art === 'ersatz' ? 'Ersetzen durch' : 'Rechts daneben einfügen'}">${[...'ATGC'].map((b) => `<button type="button" data-b="${b}" style="--f:var(${FARBE[b]})" aria-label="${b} ${art === 'ersatz' ? 'einsetzen' : 'einfügen'}">${b}</button>`).join('')}</div><button type="button" class="gl-weg" data-a="loesch" aria-label="Base löschen">${LOESCH}<span class="gl-text">Löschen</span></button><span class="lb-klein gl-text">Base ${gewaehlt + 1}, ${art === 'ersatz' ? `Paar ${s[gewaehlt]} und ${partner(s[gewaehlt])}` : 'neue Base kommt rechts daneben'}</span>`);
  }
  function befund() {
    if (modus === 'schneiden') {
      const c = cuts(), { stelle, nach } = ENZYME[enzym], g = partner(stelle), t = stuecke(s, enzym), glatt = nach === 3;
      return setze(teil('befund'), `<h3>${enzym}</h3><p>${c.length ? `Das Enzym findet ${c.length === 1 ? 'eine Schnittstelle' : `${c.length} Schnittstellen`}.` : 'Das Enzym findet hier keine Schnittstelle.'}</p>
        <div class="gl-tausch" style="grid-template-columns:auto auto auto;column-gap:8px"><b>5'</b><code>${stelle.slice(0, nach)}<u>│</u>${stelle.slice(nach)}</code><b>3'</b><b>3'</b><code>${g.slice(0, 6 - nach)}<u>│</u>${g.slice(6 - nach)}</code><b>5'</b></div>
        <p>${glatt ? 'Beide Stränge werden gerade getrennt. Es entstehen glatte Enden.' : `Der Schnitt ist versetzt. Es entstehen klebrige Enden mit dem Überhang ${stelle.slice(nach, 6 - nach)}.`}</p>
        ${!zu && c.length ? `<p><b>${plural(t.length, 'Stück', 'Stücke')}:</b> ${t.map((x) => x.n).join(', ')} Basenpaare</p>` : ''}`);
    }
    const u = urteil, k = u.codon, p = lese.kette.length, d = k && k.alt !== k.neu ? [...k.neu].map((b, i) => (b === k.alt[i] ? b : `<u>${b}</u>`)).join('') : '';
    let h = `<h3 class="${u.liste.length ? 'neu' : ''}">${u.titel}</h3><p>${u.satz || `${plural(p, 'Aminosäure', 'Aminosäuren')} aus ${plural(lese.codons.length, 'Codon', 'Codons')}${lese.stopp >= 0 ? '. Das Stoppcodon beendet die Kette.' : bsp?.offen ? '. Das ist nur der Anfang des Gens.' : '. Ein Stoppcodon fehlt.'}`}</p>`;
    if (k) h += `<div class="gl-tausch"><code>${k.alt}</code>${icon('<path d="M4 12h15M13 6l6 6-6 6"/>')}<code>${d}</code>${as(k.asAlt)}<i></i>${as(k.asNeu)}</div>`;
    else if (gewaehlt != null) {
      const n = lese.codons.findIndex((c) => gewaehlt >= c.i && gewaehlt < c.i + 3), c = lese.codons[n];
      if (c) h += `<div class="gl-tausch"><code>${[...c.codon].map((b, i) => (c.i + i === gewaehlt ? `<u>${b}</u>` : b)).join('')}</code>${icon('<path d="M4 12h15M13 6l6 6-6 6"/>')}${as(c.as)}</div><p class="lb-klein">Codon ${n + 1}${eigenschaft(c.as) ? `, Aminosäure ${eigenschaft(c.as)}` : ''}</p>`;
    }
    if (bsp?.offen && s === bsp.neu) h += '<p class="lb-klein">Im fertigen Protein ist es Aminosäure 6, weil das erste Methionin abgespalten wird. Bei Sauerstoffmangel verklebt das Hämoglobin zu Fasern. Rote Blutzellen werden sichelförmig.</p>';
    if (u.liste.length > 1) h += `<p class="lb-klein">${u.liste.length} Änderungen gegenüber dem Original</p>`;
    setze(teil('befund'), h);
  }

  function lade(k) {
    stoppe(); id = k; bsp = BEISPIELE[k]; orig = bsp.orig; s = bsp.neu || bsp.orig; zurueck = []; gewaehlt = bsp.blick ?? null; anim = null; modus = bsp.schnitt ? 'schneiden' : 'lesen'; zu = true; offen = 0; if (bsp.schnitt) enzym = 'EcoRI';
    fertigLaden(); if (gewaehlt != null) hin(gewaehlt, false); if (bsp.schnitt) zeigSchnitt(false);
  }
  function fertigLaden() {
    setzeChip(box, id); setzeSeg(box, 'Ansicht', modus);
    const g = $('[data-seg="Fassung"]', box); g.hidden = !bsp?.wahl; if (bsp?.wahl) $$('button', g).forEach((b, i) => { b.textContent = bsp.wahl[i]; });
    nachWahl(); rechne('fertig'); fenster.scrollLeft = 0; feld.value = s; teil('fehler').textContent = '';
  }

  // Abspielen: erst Transkription (Stelle in Basen), dann Translation (Stelle in Codons)
  function starte() {
    if (gewaehlt != null) gewaehlt = null;
    spiel = { phase: 'schreiben', p: 0 }; fenster.scrollLeft = 0; falt.setz([], true); satz(); zeigText(); schmutzig = modellNeu = true;
  }
  function stoppe() { if (!spiel) return; spiel = null; falt.setz(lese.kette); if (ctx.ruhig) falt.sofort(); zeigText(); schmutzig = modellNeu = true; }
  function satz() {
    const c = lese.codons[Math.floor(spiel.p)];
    const t = spiel.phase === 'schreiben' ? "<b>Transkription</b><br>Die RNA-Polymerase liest den codogenen Strang von 3' nach 5'." : !c ? '' : c.as === 'Stopp' ? `<b>Translation</b><br>Zum Stoppcodon ${c.codon} passt keine tRNA. Die Kette löst sich.` : `<b>Translation</b><br>Codon ${c.codon}, Anticodon 3'-${anticodon(c.codon)}-5': Die tRNA bringt ${NAMEN[c.as]}.`;
    if (t !== spiel.satz) { spiel.satz = t; const e = teil('satz'); if (e) e.innerHTML = t; }
  }
  function spielTakt(dt) {
    const lesen = spiel.phase === 'lesen', n = lesen ? lese.codons.length : s.length, tempo = lesen ? Math.max(0.75, n / 28) : Math.max(4.5, n / 13);
    spiel.zeit = (spiel.zeit || 0) + dt * tempo; spiel.p = ctx.ruhig ? Math.floor(spiel.zeit) + (lesen ? 0.6 : 0) : spiel.zeit;
    if (lesen) { const k = Math.min(lese.kette.length, Math.floor(spiel.p + 0.35)); if (k !== spiel.k) { spiel.k = k; falt.setz(lese.kette.slice(0, k)); if (ctx.ruhig) falt.sofort(); modellNeu = true; } }
    if (spiel.zeit > n + (lesen ? 0.5 : 4)) { if (!lesen && lese.codons.length) { spiel = { phase: 'lesen', p: 0 }; zeigText(); } else return stoppe(); }
    satz();
    const b = fenster.clientWidth, x = rand + (spiel.phase === 'lesen' ? lese.codons[0].i + spiel.p * 3 + 1.5 : spiel.p) * W, soll = Math.max(0, x - b * 0.5);
    fenster.scrollLeft = ctx.ruhig ? soll : fenster.scrollLeft + (soll - fenster.scrollLeft) * Math.min(1, dt * 5); schmutzig = true;
  }

  function waehle(i, sanft) { stoppe(); gewaehlt = i; leiste(); befund(); hin(i, sanft); schmutzig = true; sage(`Base ${i + 1}: ${s[i]}, Partner ${partner(s[i])}, mRNA ${lese.m[i]}`); }
  function setzModus(k) { stoppe(); modus = k; zu = true; offen = 0; gewaehlt = null; setzeSeg(box, 'Ansicht', k); messen(); zeigText(); }
  const undo = () => { if (!zurueck.length) return; stoppe(); [s, gewaehlt] = zurueck.pop(); anim = null; nachWahl(); rechne(); sage('Rückgängig gemacht'); };

  const klick = (e) => {
    const k = e.target.closest('button'); if (!k) return; const d = k.dataset, g = k.closest('[data-seg]')?.dataset.seg;
    if (d.bsp) lade(d.bsp);
    if (g === 'Ansicht') setzModus(d.k);
    if (g === 'Fassung') { const z = d.k === '1' ? bsp.neu : bsp.orig; if (z !== s) { stoppe(); merk(); s = z; gewaehlt = bsp.blick; anim = ctx.ruhig || urteil.liste.length > 1 ? null : { i: gewaehlt, art: bsp.neu.length === bsp.orig.length ? 'ersatz' : d.k === '1' ? 'einschub' : 'verlust', p: 0 }; nachWahl(); rechne(); hin(gewaehlt); sage(`${bsp.wahl[d.k]}. ${urteil.titel}`); } }
    if (g === 'Bearbeiten') { art = d.k; leiste(); $(`[data-seg="Bearbeiten"] [data-k="${art}"]`, box)?.focus({ preventScroll: true }); }
    if (g === 'Enzym') { enzym = d.k; zu = true; offen = 0; messen(); zeigText(); $(`[data-seg="Enzym"] [data-k="${enzym}"]`, box)?.focus({ preventScroll: true }); zeigSchnitt(true); sage(`${enzym}: ${cuts().length} Schnittstellen`); }
    if (d.b) { aendern(art, d.b); $(`.gl-basen [data-b="${d.b}"]`, box)?.focus({ preventScroll: true }); }
    if (d.a === 'loesch') aendern('verlust');
    if (d.a === 'zurueck') undo();
    if (d.a === 'neu' && s !== orig) { stoppe(); merk(); s = orig; gewaehlt = null; anim = null; nachWahl(); rechne(); sage('Original wiederhergestellt'); }
    if (d.a === 'spiel') spiel ? stoppe() : starte();
    if (d.a === 'schnitt') { zu = !zu; if (ctx.ruhig) offen = zu ? 0 : 1; const n = aktuell(); messen(); zeigSchnitt(true); zeigText(); $('[data-a="schnitt"]', box)?.focus({ preventScroll: true }); if (!zu) { sage(`${n.length} Stücke: ${n.map((x) => x.n).join(', ')} Basenpaare`); if (id === 'schere' && n.length === 3) geloest('gl-drei'); } }
    if (d.a === 'eigen') { const r = pruefe(feld.value); teil('fehler').textContent = r.fehler; if (r.fehler) return feld.focus(); stoppe(); id = ''; bsp = null; orig = s = r.s; zurueck = []; gewaehlt = null; anim = null; modus = 'lesen'; fertigLaden(); sage(`${s.length} Basen eingesetzt`); $('.lb-haupt', box).scrollIntoView({ block: 'start', behavior: ctx.ruhig ? 'auto' : 'smooth' }); }
  };
  const tipp = (e) => {
    if (modus !== 'lesen') return; const r = cS.getBoundingClientRect(), i = Math.floor((e.clientX - r.left + fenster.scrollLeft - rand) / W);
    if (i >= 0 && i < s.length && e.clientY - r.top < 242) waehle(i, true);
  };
  const greif = (e) => { if (modus === 'lesen') { ziehen = [e.clientX, e.clientY]; cM.setPointerCapture(e.pointerId); } };
  const zieh = (e) => { if (!ziehen) return; falt.dreh((e.clientX - ziehen[0]) * 0.012, (e.clientY - ziehen[1]) * 0.012); ziehen = [e.clientX, e.clientY]; modellNeu = true; };
  const los = () => { ziehen = null; };
  box.addEventListener('click', klick); cS.addEventListener('click', tipp); fenster.addEventListener('scroll', () => { schmutzig = true; }, { passive: true });
  cM.addEventListener('pointerdown', greif); cM.addEventListener('pointermove', zieh); cM.addEventListener('pointerup', los); cM.addEventListener('pointercancel', los);
  const beob = new ResizeObserver(() => messen()); beob.observe(fenster); beob.observe(cM);

  lade(id);
  return {
    takt(t, dt) {
      if (anim) { anim.p += dt / 0.42; if (anim.p >= 1) anim = null; schmutzig = true; }
      if (spiel) spielTakt(dt);
      const soll = zu ? 0 : 1; if (offen !== soll) { offen = Math.abs(soll - offen) < 0.01 ? soll : offen + (soll - offen) * Math.min(1, dt * 6); messen(); }
      if (modus === 'lesen' && falt.takt(dt)) modellNeu = true;
      if (schmutzig) { schmutzig = false; malStrang(malS(), F, { s, partner: partner(s), m: lese.m, lese, gewaehlt, rand, marken, neueAS, anim, spiel, schnitt: modus === 'schneiden', spalt: spalt(), schnitte: modus === 'schneiden' ? cuts() : [], stuecke: aktuell(), offen, weiter: bsp?.offen }, fenster.scrollLeft); }
      if (modellNeu) { modellNeu = false; const g = malM(); if (modus === 'schneiden') malGel(g, F, aktuell(), s.length); else falt.mal(g, F, neueAS); }
    },
    taste(e) {
      if (modus !== 'lesen') return false;
      // Pfeile in einem Umschalter bleiben beim Umschalter
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if (e.target.closest?.('[role="radiogroup"]')) return false; const d = e.key === 'ArrowRight' ? 1 : -1; waehle(gewaehlt == null ? Math.max(0, lese.start) : Math.max(0, Math.min(s.length - 1, gewaehlt + d)), false); return true; }
      if (gewaehlt == null) return false;
      const b = e.key.toUpperCase();
      if ('ACGT'.includes(b) && b.length === 1) { aendern(art, b); return true; }
      if (e.key === 'Delete' || e.key === 'Backspace') { aendern('verlust'); return true; }
      return false;
    },
    groesse: messen, farben() { schmutzig = modellNeu = true; },
    weg() { beob.disconnect(); box.removeEventListener('click', klick); },
  };
});

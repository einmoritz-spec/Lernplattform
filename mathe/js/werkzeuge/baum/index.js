// Werkzeug: Baumdiagramm – mehrstufige Zufallsversuche mit Pfadregeln und Ereignissen

import { Bruch } from '../../core/bruch.js';
import { icon } from '../../ui/icons.js';
import { lies, esc, dezTex, dezText, schritteHtml, ergebnisHtml } from '../gemeinsam.js';

const MODI = [['mit', 'Gleiche Wahrscheinlichkeiten je Stufe'], ['ohne', 'Ziehen ohne Zurücklegen (Urne)']];
const MAX_BLAETTER = 64;
const farben = ['#2563eb', '#e11d48', '#059669', '#d97706'];

// Alle Pfade (Blätter) eines Baums; Rückgabe { wurzel, blaetter } oder { fehler }
export function baum(modus, stufen, aeste, urne) {
  const bl = [];
  const bau = (tiefe, pfad, p, zaehler) => {
    const knoten = { tiefe, kinder: [] };
    if (tiefe === stufen) { knoten.blatt = bl.length; bl.push({ pfad, p, key: pfad.map((x) => x.i).join('-') }); return knoten; }
    if (modus === 'mit') aeste.forEach((a, i) => knoten.kinder.push({ i, name: a.name, p: a.p, knoten: bau(tiefe + 1, [...pfad, { i, name: a.name, p: a.p }], p.mul(a.p), null) }));
    else {
      const gesamt = zaehler.reduce((s, c) => s + c, 0);
      zaehler.forEach((c, i) => { if (!c) return; const pe = new Bruch(c, gesamt), z2 = zaehler.slice(); z2[i]--; knoten.kinder.push({ i, name: urne[i].name, p: pe, knoten: bau(tiefe + 1, [...pfad, { i, name: urne[i].name, p: pe }], p.mul(pe), z2) }); });
    }
    return knoten;
  };
  const w = bau(0, [], new Bruch(1), modus === 'ohne' ? urne.map((u) => u.n) : null);
  return { wurzel: w, blaetter: bl };
}

export function ereignis(blaetter, gewaehlt) {
  const drin = blaetter.filter((b) => gewaehlt.has(b.key)), draussen = blaetter.filter((b) => !gewaehlt.has(b.key));
  const sum = (l) => l.reduce((s, b) => s.add(b.p), new Bruch(0));
  return { drin, draussen, p: sum(drin), pGegen: sum(draussen) };
}

const pfadTex = (b) => b.pfad.map((x) => x.p.tex()).join(' \\cdot ');
const pfadName = (b) => b.pfad.map((x) => x.name).join(' – ');
// Namen dürfen Zeichen enthalten, die in Formeln etwas anderes bedeuten
const texName = (b) => pfadName(b).replace(/[\\{}]/g, ' ').replace(/[#$%&_]/g, '\\$&').replace(/[\^~]/g, ' ');
const proz = (x) => `${dezTex(x * 100, 2)}\\,\\%`;

function zeichne(wurzel, blaetter, stufen, gewaehlt, breite = 700) {
  const n = blaetter.length, rowH = n <= 8 ? 46 : n <= 16 ? 34 : n <= 27 ? 26 : 20;
  // auf dem Handy enger zeichnen, damit die Ergebnisse am rechten Rand sichtbar bleiben
  const eng = breite < 560;
  const laengste = Math.max(...blaetter.map((b) => b.pfad.at(-1).name.length * 7.6 + b.p.text().length * 7));
  const dW = eng ? (stufen > 2 ? 70 : 96) : stufen > 3 ? 120 : 150, L = eng ? 12 : 24, H = n * rowH + 24;
  const W = L + stufen * dW + (eng ? Math.min(220, Math.max(96, laengste + 26)) : 170);
  const X = (t) => L + t * dW;
  let kanten = '', knoten = '', texte = '';
  const platz = (k) => {
    if (k.blatt !== undefined) { k.y = 12 + (k.blatt + 0.5) * rowH; return k.y; }
    const ys = k.kinder.map((c) => platz(c.knoten)); k.y = (ys[0] + ys[ys.length - 1]) / 2; return k.y;
  };
  platz(wurzel);
  const gehe = (k) => k.kinder.forEach((c) => {
    const x0 = X(k.tiefe), x1 = X(k.tiefe + 1), y0 = k.y, y1 = c.knoten.y, ist = c.knoten.blatt !== undefined;
    kanten += `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${farben[c.i % 4]}" stroke-width="1.8" opacity=".85"/>`;
    const tt = 0.55; texte += `<text x="${x0 + (x1 - x0) * tt}" y="${y0 + (y1 - y0) * tt - 6}" text-anchor="middle" class="kp">${c.p.text()}</text>`;
    knoten += `<circle cx="${x1}" cy="${y1}" r="${ist ? 5 : 4}" fill="${ist && gewaehlt.has(blaetter[c.knoten.blatt].key) ? '#2563eb' : '#fff'}" stroke="${farben[c.i % 4]}" stroke-width="2"/>`;
    if (ist) { const b = blaetter[c.knoten.blatt]; texte += `<text x="${x1 + 11}" y="${y1 + 4}" class="kb${gewaehlt.has(b.key) ? ' an' : ''}"><tspan fill="${farben[c.i % 4]}" class="kn">${esc(c.name)}</tspan>  ${b.p.text()}</text>`; }
    else texte += `<text x="${x1 + 2}" y="${y1 - 9}" class="kn" fill="${farben[c.i % 4]}">${esc(c.name)}</text>`;
    gehe(c.knoten);
  });
  gehe(wurzel);
  knoten += `<circle cx="${X(0)}" cy="${wurzel.y}" r="5" fill="#334155"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" style="min-width:${W}px;max-width:${Math.round(W * 1.4)}px" class="rw-baum" role="img" aria-label="Baumdiagramm">${kanten}${knoten}${texte}</svg>`;
}

export function baumWerkzeug(huelle, { speicher, sichern }) {
  const zu = speicher.baumZustand || (speicher.baumZustand = {
    modus: 'mit', stufen: 2, aeste: [{ name: 'Treffer', p: '1/3' }, { name: 'Niete', p: '2/3' }], urne: [{ name: 'rot', n: '3' }, { name: 'blau', n: '2' }], gewaehlt: [],
  });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Baumdiagramm</h1>
        <button class="ul-knopf" id="tBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="tLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <label class="rw-auswahl"><span>Versuch</span><select id="tModus">${MODI.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      <div class="rw-feld"><span>Stufen</span><div class="segment" id="tSt">${[2, 3, 4].map((s) => `<button data-s="${s}">${s}</button>`).join('')}</div></div>
      <div class="rw-aeste" id="tAeste"></div>
      <p class="rw-hinweis" id="tHinweis"></p>
    </div>
    <div class="rw-weg" id="tWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s), weg = q('#tWeg'), aeste = q('#tAeste');
  const baueFelder = () => {
    q('#tModus').value = zu.modus;
    q('#tSt').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', +b.dataset.s === zu.stufen));
    const liste = zu.modus === 'mit' ? zu.aeste : zu.urne, wert = zu.modus === 'mit' ? 'p' : 'n';
    aeste.innerHTML = `<div class="rw-aeste-kopf"><span>Name</span><span>${zu.modus === 'mit' ? 'Wahrscheinlichkeit' : 'Anzahl Kugeln'}</span></div>${liste.map((a, i) => `<div class="rw-ast"><i style="background:${farben[i % 4]}"></i><input data-i="${i}" data-f="name" data-tastatur="de" value="${esc(a.name)}" autocomplete="off" aria-label="Name"><input data-i="${i}" data-f="${wert}" value="${esc(a[wert])}" inputmode="decimal" autocomplete="off" aria-label="Wert">${liste.length > 2 ? `<button class="symbol" data-weg="${i}" aria-label="Entfernen">${icon('close')}</button>` : ''}</div>`).join('')}${liste.length < 4 ? `<button class="rw-chip" id="tPlus">+ ${zu.modus === 'mit' ? 'Ausgang' : 'Farbe'} hinzufügen</button>` : ''}`;
    q('#tHinweis').textContent = zu.modus === 'mit' ? 'Brüche (1/3), Dezimalzahlen (0,25) oder Prozent (25 %). Die Summe muss 1 ergeben.' : 'Es wird ohne Zurücklegen gezogen – die Wahrscheinlichkeiten ändern sich nach jedem Zug.';
    aus();
  };
  const aus = () => {
    sichern();
    let aest = null, urne = null, meldung = null;
    if (zu.modus === 'mit') {
      aest = zu.aeste.map((a) => ({ name: a.name || '?', p: lies(a.p) }));
      aeste.querySelectorAll('[data-f="p"]').forEach((el, i) => el.classList.toggle('fehler', !aest[i].p));
      if (aest.some((a) => !a.p || a.p.vz < 0)) meldung = 'Bitte Wahrscheinlichkeiten als Zahl eingeben.';
      else { const s = aest.reduce((x, a) => x.add(a.p), new Bruch(0)); if (!s.eq(1)) meldung = `Die Wahrscheinlichkeiten ergeben ${dezText(s.wert, 4)} – sie müssen zusammen 1 ergeben.`; }
    } else {
      urne = zu.urne.map((u) => ({ name: u.name || '?', n: /^\d+$/.test(u.n.trim()) ? parseInt(u.n, 10) : null }));
      aeste.querySelectorAll('[data-f="n"]').forEach((el, i) => el.classList.toggle('fehler', urne[i].n == null));
      const g = urne.reduce((s, u) => s + (u.n || 0), 0);
      if (urne.some((u) => u.n == null)) meldung = 'Bitte ganze Zahlen als Anzahl eingeben.';
      else if (g < zu.stufen) meldung = `Es sind nur ${g} Kugeln in der Urne – für ${zu.stufen} Züge zu wenig.`;
      else if (g > 40) meldung = 'Bis 40 Kugeln insgesamt.';
    }
    if (meldung) { weg.innerHTML = `<p class="rw-leer">${meldung}</p>`; return; }
    const anz = zu.modus === 'mit' ? zu.aeste.length ** zu.stufen : null;
    if (anz && anz > MAX_BLAETTER) { weg.innerHTML = `<p class="rw-leer">Das wären ${anz} Pfade – bitte weniger Stufen oder Ausgänge (höchstens ${MAX_BLAETTER}).</p>`; return; }
    const t = baum(zu.modus, zu.stufen, aest, urne);
    if (t.blaetter.length > MAX_BLAETTER) { weg.innerHTML = `<p class="rw-leer">Das wären ${t.blaetter.length} Pfade – bitte weniger Züge oder Farben.</p>`; return; }
    const keys = new Set(t.blaetter.map((b) => b.key));
    zu.gewaehlt = zu.gewaehlt.filter((k) => keys.has(k));
    const gw = new Set(zu.gewaehlt);
    const namen = (zu.modus === 'mit' ? zu.aeste : zu.urne).map((a) => a.name || '?');
    const summeAlle = t.blaetter.reduce((s, b) => s.add(b.p), new Bruch(0));
    const e = ereignis(t.blaetter, gw);
    let ergebnis = '';
    if (gw.size) {
      const sc = [{ titel: 'Pfadregel (Produkt)', text: 'Entlang eines Pfades werden die Wahrscheinlichkeiten multipliziert.', tex: `\\begin{aligned}${e.drin.slice(0, 12).map((b) => `&P(\\text{${texName(b)}})\\\\ &\\quad = ${pfadTex(b)} = ${b.p.tex()}`).join('\\\\[4pt]')}${e.drin.length > 12 ? '\\\\ &\\dots' : ''}\\end{aligned}` }];
      sc.push({ titel: 'Summenregel', text: 'Gehören mehrere Pfade zum Ereignis, werden ihre Wahrscheinlichkeiten addiert.', tex: `P(E) = ${e.drin.length > 8 ? `${e.drin.slice(0, 4).map((b) => b.p.tex()).join(' + ')} + \\dots + ${e.drin[e.drin.length - 1].p.tex()}` : e.drin.map((b) => b.p.tex()).join(' + ')} = ${e.p.tex()}` });
      if (e.draussen.length && e.draussen.length < e.drin.length) sc.push({ titel: 'Kürzer über das Gegenereignis', text: 'Weniger Pfade gehören nicht zum Ereignis – dann ist 1 minus deren Summe einfacher.', tex: `P(E) = 1 - P(\\overline{E}) = 1 - ${e.pGegen.tex()} = ${e.p.tex()}` });
      ergebnis = `${ergebnisHtml('eindeutig', 'Ereignis E', `P(E) = ${e.p.tex()} \\approx ${dezTex(e.p.wert, 4)} \\approx ${proz(e.p.wert)}`)}${schritteHtml(sc)}`;
    }
    const schnell = namen.map((n, i) => `<button class="rw-chip" data-min="${i}">mindestens 1× ${esc(n)}</button>`).join('');
    const zeilen = t.blaetter.map((b) => `<label class="rw-pfad${gw.has(b.key) ? ' an' : ''}"><input type="checkbox" data-k="${b.key}" ${gw.has(b.key) ? 'checked' : ''}><span class="n">${esc(pfadName(b))}</span><span class="p">${b.p.text()}</span><span class="d">${dezText(b.p.wert, 4)}</span></label>`).join('');
    weg.innerHTML = `<div class="rw-bild"><div class="rw-baumrahmen">${zeichne(t.wurzel, t.blaetter, zu.stufen, gw, weg.clientWidth || 700)}</div></div>
      <div class="rw-bild"><b class="rw-bt">Ereignis wählen</b><div class="rw-schnell">${schnell}<button class="rw-chip" data-alle="1">alle Pfade</button><button class="rw-chip" data-alle="0">keine</button></div><div class="rw-pfade">${zeilen}</div><p class="rw-hinweis">Summe aller Pfade: ${dezText(summeAlle.wert, 4)} (Probe)</p></div>${ergebnis}`;
    const rahmen = weg.querySelector('.rw-baumrahmen');
    if (rahmen.scrollWidth > rahmen.clientWidth + 2) rahmen.insertAdjacentHTML('afterend', '<p class="rw-hinweis">Schiebe den Baum zur Seite, um alles zu sehen.</p>');
    sichern();
  };
  weg.addEventListener('change', (e) => { const k = e.target.dataset?.k; if (k == null) return; const s = new Set(zu.gewaehlt); e.target.checked ? s.add(k) : s.delete(k); zu.gewaehlt = [...s]; aus(); });
  weg.addEventListener('click', (e) => {
    const m = e.target.closest('[data-min]'), a = e.target.closest('[data-alle]');
    if (!m && !a) return;
    const alle = [...weg.querySelectorAll('[data-k]')].map((x) => x.dataset.k);
    if (m) zu.gewaehlt = alle.filter((k) => k.split('-').includes(m.dataset.min));
    else zu.gewaehlt = a.dataset.alle === '1' ? alle : [];
    aus();
  });
  q('#tModus').addEventListener('change', (e) => { zu.modus = e.target.value; zu.gewaehlt = []; baueFelder(); });
  q('#tSt').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) { zu.stufen = +b.dataset.s; zu.gewaehlt = []; baueFelder(); } });
  aeste.addEventListener('input', (e) => {
    const t = e.target, i = t.dataset.i; if (i == null) return;
    (zu.modus === 'mit' ? zu.aeste : zu.urne)[+i][t.dataset.f] = t.value; zu.gewaehlt = []; aus();
  });
  aeste.addEventListener('click', (e) => {
    const l = zu.modus === 'mit' ? zu.aeste : zu.urne;
    if (e.target.closest('#tPlus')) { l.push(zu.modus === 'mit' ? { name: `Ausgang ${l.length + 1}`, p: '0' } : { name: `Farbe ${l.length + 1}`, n: '1' }); zu.gewaehlt = []; baueFelder(); }
    const w = e.target.closest('[data-weg]'); if (w) { l.splice(+w.dataset.weg, 1); zu.gewaehlt = []; baueFelder(); }
  });
  q('#tLeer').onclick = () => { zu.gewaehlt = []; (zu.modus === 'mit' ? zu.aeste : zu.urne).forEach((a) => { a.name = ''; if ('p' in a) a.p = ''; else a.n = ''; }); baueFelder(); };
  q('#tBsp').onclick = () => {
    const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    zu.gewaehlt = [];
    if (zu.modus === 'mit') { const z = r(1, 4); zu.aeste = [{ name: 'Treffer', p: `${z}/5` }, { name: 'Niete', p: `${5 - z}/5` }]; zu.stufen = r(2, 3); }
    else { zu.urne = [{ name: 'rot', n: String(r(2, 5)) }, { name: 'blau', n: String(r(2, 4)) }]; zu.stufen = r(2, 3); }
    baueFelder();
  };
  baueFelder();
  return () => {};
}

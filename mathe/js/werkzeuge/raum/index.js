// Werkzeug 3D: Punkte, Vektoren, Geraden, Ebenen im Raum – mit Lagebeziehungen

import { KATEGORIEN_3D, namenGeber } from '../zufall.js';
import { zufallsMenue } from '../../ui/zufallsmenue.js';
import { icon } from '../../ui/icons.js';
import { formel } from '../../ui/formel.js';
import { feld } from '../../ui/eingabe.js';
import { Raum3D } from '../../ui/raum.js';
import { auswerte } from './sprache.js';
import * as R from '../../core/raum.js';
import { listenSchalter, hinweisLeiste } from '../grafik/liste.js';

const BEISPIEL = ['A = (4|0|2)', 'B = (0|3|1)', 'C = (1|−2|4)', 'ABC', 'g: X = A + t·AB', 'E: x + y + 2z = 2'];
const RF = ['#2563eb', '#e11d48', '#0d9488', '#7c3aed', '#d97706', '#0891b2', '#65a30d', '#db2777'];
let zaehler = 1;
const neueZeile = (i, text = '') => ({ id: `r${Date.now().toString(36)}${zaehler++}`, text, farbe: RF[i % RF.length], an: true });
const leer = () => ({ zeilen: BEISPIEL.map((t, i) => neueZeile(i, t)) });

const b64 = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (s) => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
const ausLink = (h) => {
  const m = /[?&]d=([^&]+)/.exec(h);
  if (!m) return null;
  try {
    const l = JSON.parse(unb64(m[1]));
    if (!Array.isArray(l) || !l.every((t) => typeof t === 'string')) return null;
    return { zeilen: l.slice(0, 60).map((t, i) => neueZeile(i, t.slice(0, 200))) };
  } catch { return null; }
};
// Fehlertexte enthalten die Eingabe (auch aus Links): nie als HTML lesen
const sicher = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const z2 = (v) => R.zahl(v);
const wt = (v) => `${R.ungefaehr(v)} ${z2(v).replace('−', '-').replace(',', '{,}')}`;
const nameTex = (e) => (e.name || e.anzeige || '').replace(/^([A-Za-z])(\d+)$/, '$1_{$2}');

function info(e) {
  if (!e || e.fehler) return '';
  if (e.art === 'vektor') return `|\\vec{${e.anzeige || e.name}}| ${wt(R.betrag(e.w))}${e.von ? `,\\quad \\vec{${e.anzeige || e.name}} = ${R.vektorTex(e.w)}` : ''}`;
  if (e.art === 'gerade') return R.geradeTex(e, nameTex(e));
  if (e.art === 'ebene') return `${e.form === 'param' ? `${nameTex(e)}\\colon\\ ${R.koordTex(e)},\\quad ` : ''}\\vec{n} = ${R.vektorTex(e.n)}`;
  if (e.art === 'dreieck') { const [A, B, C] = e.ecken; return `\\text{Fläche} ${wt(R.betrag(R.kreuz(R.sub(B, A), R.sub(C, A))) / 2)},\\quad \\text{Umfang} ${wt(R.betrag(R.sub(B, A)) + R.betrag(R.sub(C, B)) + R.betrag(R.sub(A, C)))}`; }
  if (e.art === 'strecke') return `\\text{Länge} ${wt(e.laenge)}`;
  if (e.art === 'punkt') return e.berechnet ? `${nameTex(e)} = ${R.punktTex(e.w)}` : '';
  if (e.art === 'zahl') return `\\text{Ergebnis} ${wt(e.wert)}`;
  return '';
}

// Lagebeziehungen aller Paare
function analyse(liste) {
  const zeilen = [], marken = [];
  const gs = liste.filter((e) => e.art === 'gerade'), es = liste.filter((e) => e.art === 'ebene'), ps = liste.filter((e) => e.art === 'punkt' && e.name);
  const nT = nameTex;
  for (let i = 0; i < gs.length; i++) for (let j = i + 1; j < gs.length; j++) {
    const g = gs[i], h = gs[j], l = R.geradeGerade(g, h);
    const kopf = `${nT(g)},\\ ${nT(h)}`;
    if (l.art === 'schneiden') { zeilen.push([kopf, `\\text{schneiden sich in } ${R.punktTex(l.punkt, 'S')},\\ \\ \\alpha ${wt(l.winkel)}^\\circ`]); marken.push({ art: 'punkt', p: l.punkt, farbe: '#0f172a', klein: true, name: 'S', lot: false, hilfe: true }); }
    if (l.art === 'parallel') zeilen.push([kopf, `\\text{echt parallel},\\ \\ d ${wt(l.abstand)}`]);
    if (l.art === 'identisch') zeilen.push([kopf, '\\text{identisch}']);
    if (l.art === 'windschief') zeilen.push([kopf, `\\text{windschief},\\ \\ d ${wt(l.abstand)}`]);
  }
  for (const g of gs) for (const e of es) {
    const l = R.geradeEbene(g, e), kopf = `${nT(g)},\\ ${nT(e)}`;
    if (l.art === 'schneiden') { zeilen.push([kopf, `\\text{Durchstoßpunkt } ${R.punktTex(l.punkt, 'S')},\\ \\ \\alpha ${wt(l.winkel)}^\\circ`]); marken.push({ art: 'punkt', p: l.punkt, farbe: '#0f172a', klein: true, name: 'S', lot: false, hilfe: true }); }
    if (l.art === 'parallel') zeilen.push([kopf, `\\text{parallel},\\ \\ d ${wt(l.abstand)}`]);
    if (l.art === 'liegt') zeilen.push([kopf, `${nT(g)} \\text{ liegt in } ${nT(e)}`]);
  }
  for (let i = 0; i < es.length; i++) for (let j = i + 1; j < es.length; j++) {
    const e = es[i], f = es[j], l = R.ebeneEbene(e, f), kopf = `${nT(e)},\\ ${nT(f)}`;
    if (l.art === 'schneiden') { zeilen.push([kopf, `\\text{Schnittgerade } \\vec{x} = ${R.vektorTex(l.gerade.p)} + t \\cdot ${R.vektorTex(l.gerade.v)},\\ \\ \\alpha ${wt(l.winkel)}^\\circ`]); marken.push({ art: 'gerade', p: l.gerade.p, v: l.gerade.v, farbe: '#0f172a', hilfe: true }); }
    if (l.art === 'parallel') zeilen.push([kopf, `\\text{parallel},\\ \\ d ${wt(l.abstand)}`]);
    if (l.art === 'identisch') zeilen.push([kopf, '\\text{identisch}']);
  }
  for (const p of ps) {
    for (const e of es) {
      const a = R.punktEbene(p.w, e);
      zeilen.push([`${nT(p)},\\ ${nT(e)}`, a.abstand < 1e-9 ? `${nT(p)} \\in ${nT(e)}` : `d ${wt(a.abstand)},\\ \\ \\text{Lotfußpunkt } ${R.punktTex(a.fusspunkt, 'F')}`]);
    }
    for (const g of gs) {
      const a = R.punktGerade(p.w, g);
      if (a.abstand < 1e-9) zeilen.push([`${nT(p)},\\ ${nT(g)}`, `${nT(p)} \\in ${nT(g)}`]);
      else zeilen.push([`${nT(p)},\\ ${nT(g)}`, `d ${wt(a.abstand)}`]);
    }
  }
  return { zeilen: zeilen.slice(0, 24), mehr: Math.max(0, zeilen.length - 24), marken };
}

export function raumWerkzeug(huelle, { speicher, sichern, flash }) {
  const ausgeteilt = ausLink(location.hash);
  const eigener = speicher.raumZustand ? { zeilen: speicher.raumZustand.zeilen.map((x) => ({ ...x })) } : null;
  let z = ausgeteilt || speicher.raumZustand || leer();
  let erg = [];

  huelle.innerHTML = `<section class="werkzeug raum-werkzeug">
    <aside class="werkzeug-liste">
      <div class="g-kopf">
        <div class="gitter-wahl" role="group" aria-label="Gitter">${['xy', 'xz', 'yz'].map((e) => `<button data-gitter="${e}" data-tip="Karos in der ${e}-Ebene">${e}</button>`).join('')}</div>
        <button class="symbol" data-g="ansicht" data-tip="Ansicht zurücksetzen" aria-label="Ansicht zurücksetzen">${icon('raum3d')}</button>
        <button class="symbol" data-g="teilen" data-tip="Als Link teilen" aria-label="Teilen">${icon('share')}</button>
        <button class="symbol" data-g="neu" data-tip="Alles leeren" aria-label="Leeren">${icon('reset')}</button>
      </div>
      <div class="g-funktionen r-zeilen"></div>
      <div class="g-plus-zeile"><button class="knopf leise g-plus" data-g="plus">${icon('plus')}<span>Objekt</span></button><button class="knopf leise g-plus" data-g="zufall" data-tip="Zufällige Objekte einer Kategorie">${icon('zufall')}<span>Zufall</span></button></div>
      <div class="r-lage"></div>
    </aside>
    <div class="werkzeug-flaeche"><div class="g-flaeche r-flaeche"></div></div>
  </section>`;
  const $ = (s) => huelle.querySelector(s);
  const raum = new Raum3D($('.r-flaeche'));
  const gitter = speicher.raumGitter || { xy: true, xz: false, yz: false };
  const zeigeGitter = () => { raum.setzeGitter(gitter); huelle.querySelectorAll('[data-gitter]').forEach((b) => b.classList.toggle('an', !!gitter[b.dataset.gitter])); };
  zeigeGitter();
  huelle.querySelector('.gitter-wahl').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gitter]'); if (!b) return;
    gitter[b.dataset.gitter] = !gitter[b.dataset.gitter];
    speicher.raumGitter = gitter; sichern(); zeigeGitter();
  });

  function zeichne() {
    erg = auswerte(z.zeilen);
    const objekte = [];
    const gueltig = [];
    erg.forEach((e, i) => {
      const zeile = z.zeilen[i];
      if (!e || e.fehler) return;
      gueltig.push(e);
      if (!zeile.an) return;
      const f = zeile.farbe, name = e.name || e.anzeige;
      e.berechnet = e.art === 'punkt' && !/[=(]\s*[([]?\s*[-−]?[\d.,/]+\s*[|]/.test(zeile.text);
      if (e.art === 'punkt') objekte.push({ art: 'punkt', p: e.w, farbe: f, name });
      if (e.art === 'vektor') objekte.push({ art: 'vektor', v: e.w, von: e.von, farbe: f, name: e.anzeige ? `${e.anzeige}` : name });
      if (e.art === 'gerade') objekte.push({ art: 'gerade', p: e.p, v: e.v, farbe: f, name });
      if (e.art === 'ebene') objekte.push({ art: 'ebene', n: e.n, d: e.d, farbe: f, name });
      if (e.art === 'dreieck') objekte.push({ art: 'dreieck', ecken: e.ecken, farbe: f });
      if (e.art === 'strecke') objekte.push({ art: 'strecke', a: e.a, b: e.b, farbe: f });
    });
    const { zeilen, mehr, marken } = analyse(gueltig);
    raum.setze([...objekte, ...marken]);
    // Info- und Fehlerzeilen
    huelle.querySelectorAll('.g-f').forEach((el, i) => {
      const e = erg[i];
      el.classList.toggle('fehler', !!e?.fehler);
      const inf = el.querySelector('.r-info');
      const doppelt = e?.name && erg.slice(0, i).some((v) => v?.name === e.name);
      inf.innerHTML = e?.fehler ? `<span class="r-fehler">${sicher(e.fehler)}</span>` : `${info(e) ? formel(info(e)) : ''}${doppelt ? `<span class="r-fehler">Den Namen ${sicher(e.name)} gibt es weiter oben schon.</span>` : ''}`;
    });
    $('.r-lage').innerHTML = zeilen.length ? `<h3>Lage</h3>${zeilen.map(([k, t]) => `<div class="r-lage-zeile"><span>${formel(k)}</span><span>${formel(t)}</span></div>`).join('')}${mehr ? `<div class="r-lage-zeile">Noch ${mehr} weitere. Blende Objekte aus, um sie zu sehen.</div>` : ''}` : '';
    speichern();
  }

  function lade(neu) { z = neu; baueListe(); zeichne(); }
  // freie Farbe für eine neue Zeile
  const frischeZeile = (text = '') => {
    const zl = neueZeile(z.zeilen.length, text);
    zl.farbe = RF.find((c) => !z.zeilen.some((x) => x.farbe === c)) || zl.farbe;
    return zl;
  };

  function baueListe() {
    const box = $('.r-zeilen');
    box.innerHTML = '';
    z.zeilen.forEach((zl) => {
      const el = document.createElement('div');
      el.className = 'g-f' + (zl.an ? '' : ' aus');
      el.style.setProperty('--farbe', zl.farbe);
      el.dataset.id = zl.id;
      const fe = feld({ name: 'r', breit: true, vorschau: false, platzhalter: 'A = (1|2|3)', extra: 'A B C D E X | : r s' });
      fe.querySelector('input').value = zl.text;
      if (!/^#[0-9a-f]{6}$/i.test(zl.farbe)) zl.farbe = RF[0];
      el.innerHTML = '<div class="g-f-zeile"><button class="f-punkt" data-r="an" aria-label="ein/aus"></button><div class="g-f-feld"></div><button class="f-weg" data-r="weg" aria-label="Entfernen" data-tip="Entfernen"></button></div><div class="r-info"></div>';
      el.querySelector('.g-f-feld').append(fe);
      el.querySelector('.f-weg').innerHTML = icon('close');
      fe.querySelector('input').addEventListener('input', (ev) => { zl.text = ev.target.value; zeichne(); });
      box.append(el);
    });
  }

  let timer = 0;
  function speichern() { clearTimeout(timer); timer = setTimeout(() => { speicher.raumZustand = { zeilen: z.zeilen }; sichern(); }, 300); }

  huelle.querySelector('.werkzeug-liste').addEventListener('click', async (e) => {
    const r = e.target.closest('[data-r]');
    if (r) {
      const id = r.closest('.g-f').dataset.id, i = z.zeilen.findIndex((x) => x.id === id);
      if (r.dataset.r === 'weg') z.zeilen.splice(i, 1);
      if (r.dataset.r === 'an') z.zeilen[i].an = !z.zeilen[i].an;
      baueListe(); zeichne(); return;
    }
    const a = e.target.closest('[data-g]')?.dataset.g;
    if (a === 'plus') { z.zeilen.push(frischeZeile()); baueListe(); zeichne(); huelle.querySelector('.g-f:last-child input').focus(); }
    if (a === 'neu') {
      const vorher = z;
      lade({ zeilen: [neueZeile(0)] });
      leiste.zeige('Alles geleert.', 'Rückgängig', () => lade(vorher));
    }
    if (a === 'zufall') {
      zufallsMenue(e.target.closest('[data-g]'), KATEGORIEN_3D, (id) => {
        const k = KATEGORIEN_3D.find((x) => x.id === id);
        const neu = k.erzeuge(namenGeber(z.zeilen.map((x) => x.text)));
        z.zeilen = z.zeilen.filter((x) => x.text.trim());
        for (const text of neu) z.zeilen.push(frischeZeile(text));
        baueListe(); zeichne();
      });
    }
    if (a === 'ansicht') raum.zuruecksetzen();
    if (a === 'teilen') {
      const link = `${location.origin}${location.pathname}#/werkzeug/3d?d=${b64(JSON.stringify(z.zeilen.map((x) => x.text)))}`;
      try {
        if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: '3D', url: link });
        else { await navigator.clipboard.writeText(link); flash('Link kopiert'); }
      } catch { /* abgebrochen */ }
    }
  });

  listenSchalter($('.werkzeug'), $('.werkzeug-liste'));
  const leiste = hinweisLeiste($('.werkzeug-liste'));
  baueListe();
  zeichne();
  if (ausgeteilt && eigener) leiste.zeige('Geteilte Objekte geöffnet.', 'Meine zurückholen', () => lade(eigener));
  else if (!ausgeteilt && /[?&]d=/.test(location.hash)) leiste.zeige('Der Link ist unvollständig und ließ sich nicht öffnen.');
  if (/[?&]d=/.test(location.hash)) history.replaceState(null, '', '#/werkzeug/3d');
  return () => { raum.zerstoeren(); if (timer) { clearTimeout(timer); speicher.raumZustand = { zeilen: z.zeilen }; sichern(); } };
}

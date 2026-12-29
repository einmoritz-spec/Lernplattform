// Übungsarten. Jede Art: { baue(el, a, melde) → { bereit(), pruefe() → { ok, hinweis?, halb? }, zeige(), sperre() }, druck(a), loesung(a) }
//   melde() rufen, sobald sich die Eingabe ändert (schaltet „Prüfen“ frei). zeige() trägt die richtige Lösung ein.
//   Eigene Arten eines Fachs: fach.arten = { name: { … } }, gleicher Aufbau.
import { $, $$, txt, esc, de, mische, icon } from './kern.js';
import { bildHtml } from './bild.js';
import { rechne, zahlOderRechnung, istRechnung, ergebnis, schoen } from './rechnen.js';
import { trenne, umgerechnet, ebeneFuer, vorfaktor } from './einheiten.js';

const reihe = (a) => (a.fest ? a._opt || [...a.richtig, ...a.falsch] : a._opt ||= mische([...a.richtig, ...a.falsch]));
const liste = (x) => (Array.isArray(x) ? x : [x]);

/* Auswahl: richtig: 'x' | ['x','y'], falsch: ['…'], warum: { 'falsche Antwort': 'Hinweis' }, reihenfolge: ['…'] für feste Reihenfolge */
const wahl = {
  vor(a) { a.richtig = liste(a.richtig); a.falsch = liste(a.falsch || []); if (a.reihenfolge) a._opt = a.reihenfolge; },
  baue(el, a, melde) {
    const opt = reihe(a), viele = a.richtig.length > 1 || a.mehrere;
    el.innerHTML = `${viele ? '<p class="ue-hinweis">Mehrere Antworten können richtig sein.</p>' : ''}<div class="ue-wahl${opt.every((o) => String(o).length < 22) ? ' kurz' : ''}">${opt.map((o, i) => `<button type="button" data-i="${i}" role="${viele ? 'checkbox' : 'radio'}" aria-checked="false"><i></i><span>${txt(o)}</span></button>`).join('')}</div>`;
    const kn = $$('.ue-wahl button', el), an = new Set();
    const zeig = () => kn.forEach((k, i) => { k.classList.toggle('an', an.has(i)); k.setAttribute('aria-checked', an.has(i)); });
    kn.forEach((k, i) => { k.onclick = () => { if (viele) { if (!an.delete(i)) an.add(i); } else { an.clear(); an.add(i); } k.classList.remove('falsch'); zeig(); melde(); }; });
    const richtig = (i) => a.richtig.includes(opt[i]);
    return {
      bereit: () => an.size > 0,
      pruefe() {
        const f = [...an].filter((i) => !richtig(i)), ok = !f.length && an.size === a.richtig.length;
        f.forEach((i) => kn[i].classList.add('falsch'));
        return { ok, hinweis: ok ? '' : f.map((i) => a.warum?.[opt[i]]).filter(Boolean)[0] || (!f.length ? 'Es fehlt noch mindestens eine Antwort.' : ''), halb: !f.length };
      },
      zeige() { an.clear(); opt.forEach((_, i) => { if (richtig(i)) an.add(i); }); zeig(); kn.forEach((k, i) => k.classList.toggle('richtig', richtig(i))); },
      sperre() { kn.forEach((k) => { k.disabled = true; }); },
    };
  },
  druck: (a) => `<ul class="bl-kreuz${reihe(a).every((o) => String(o).length < 22) ? ' kurz' : ''}">${reihe(a).map((o) => `<li>${txt(o)}</li>`).join('')}</ul>`,
  loesung: (a) => a.richtig.map(txt).join('; '),
};

/* Zahl: wert, einheit, tol (relativ, sonst 0.02), einheiten: ['m/s','km/h'] zum Wählen, fallen: [{ wert, hinweis }], sym: 'v' */
const nah = (x, w, tol) => (w === 0 ? Math.abs(x) <= tol : Math.abs(x - w) <= Math.abs(w) * tol + 1e-12);
const zahl = {
  baue(el, a, melde) {
    const tol = a.tol ?? 0.02, text = `${a.frage || ''} ${JSON.stringify(a.gegeben || '')}`;
    el.innerHTML = `${gegeben(a)}<div class="ue-zahl">${a.sym ? `<label for="ueZahl">${txt(`$${a.sym} =$`)}</label>` : ''}<input id="ueZahl" type="text" inputmode="decimal" autocomplete="off" data-tastatur="${esc(ebeneFuer(a, text))}" aria-label="Ergebnis"${a.sym ? '' : ' placeholder="Ergebnis"'}>${a.einheiten ? `<select aria-label="Einheit"><option value="">Einheit</option>${a.einheiten.map((e) => `<option>${esc(e)}</option>`).join('')}</select>` : a.einheit ? `<span>${txt(a.einheit)}</span>` : ''}<output class="ue-rechnung" aria-live="polite"></output></div>`;
    const f = $('input', el), s = $('select', el), aus = $('.ue-rechnung', el);
    const zwischen = () => { const x = istRechnung(f.value) ? rechne(f.value) : NaN; aus.textContent = Number.isNaN(x) ? '' : `= ${ergebnis(x)}`; };
    f.oninput = (e) => {
      if (!e?.isComposing) { const n = schoen(f.value); if (n !== f.value) { const p = schoen(f.value.slice(0, f.selectionStart)).length; f.value = n; f.setSelectionRange(p, p); } }
      f.classList.remove('falsch'); zwischen(); melde();
    }; if (s) s.onchange = () => { s.classList.remove('falsch'); melde(); };
    return {
      feld: f,
      bereit: () => f.value.trim() !== '' && (!s || s.value !== ''),
      pruefe() {
        let x = zahlOderRechnung(f.value), fremd = '';
        if (Number.isNaN(x)) { // „72 km/h“: Zahl mit Einheit
          const q = trenne(f.value); x = q.einheit ? zahlOderRechnung(q.zahl) : NaN;
          if (!Number.isNaN(x)) { const soll = a.einheit || '', u = umgerechnet(x, q.einheit, soll, text); if (u.hinweis) fremd = u.hinweis; else x = u.x; if (s && !s.value && a.einheiten.includes(q.einheit)) s.value = q.einheit; }
        }
        if (fremd) { f.classList.add('falsch'); return { ok: false, unlesbar: true, hinweis: fremd }; }
        const k = vorfaktor(a.einheit || '').f; if (k !== 1 && nah(x / k, a.wert, tol)) x /= k; // Zehnerpotenz mitgeschrieben
        if (Number.isNaN(x)) { f.classList.add('falsch'); return { ok: false, unlesbar: true, hinweis: 'Das lässt sich nicht lesen. Gib eine Zahl wie 12,5 oder eine Rechnung wie 12,5 : 4 ein.' }; }
        const zOk = nah(x, a.wert, tol), eOk = !s || s.value === a.einheit;
        f.classList.toggle('falsch', !zOk); s?.classList.toggle('falsch', !eOk);
        if (zOk && eOk) return { ok: true };
        if (zOk) return { ok: false, halb: true, hinweis: 'Die Zahl stimmt. Prüfe noch die Einheit.' };
        const falle = (a.fallen || []).find((q) => nah(x, q.wert, tol));
        const zehner = a.wert && x / a.wert > 0 ? Math.log10(x / a.wert) : NaN;
        return { ok: false, hinweis: falle?.hinweis || (Math.abs(zehner - Math.round(zehner)) < 0.006 && Math.abs(zehner) > 0.5 ? 'Die Ziffern stimmen, aber das Komma sitzt falsch. Prüfe die Umrechnung der Einheiten.' : '') };
      },
      zeige() { f.value = de(a.wert, a.st ?? (Math.abs(a.wert) < 1 ? 4 : 2)); aus.textContent = ''; f.classList.remove('falsch'); if (s) { s.value = a.einheit; s.classList.remove('falsch'); } },
      sperre() { f.disabled = true; if (s) s.disabled = true; },
    };
  },
  druck: (a) => `${gegeben(a)}<div class="bl-rechnen"></div><p class="bl-antwort">${a.sym ? txt(`$${a.sym} =$`) : 'Ergebnis:'} <i></i> ${a.einheiten ? '' : txt(a.einheit || '')}</p>`,
  loesung: (a) => `${a.sym ? txt(`$${a.sym} =$ `) : ''}${de(a.wert, a.st ?? (Math.abs(a.wert) < 1 ? 4 : 2))} ${txt(a.einheit || '')}`,
};
const gegeben = (a) => (a.gegeben ? `<dl class="ue-gegeben"><dt>Gegeben</dt><dd>${a.gegeben.map((g) => `<span>${txt(Array.isArray(g) ? `$${g[0]} =$ ${g[1]}` : g)}</span>`).join('')}</dd></dl>` : '');

/* Lücken: text: 'Licht breitet sich {geradlinig} aus.', dazu: ['falsche Wörter']. {a|b}: a ist richtig, b gilt auch. Gewählt wird aus allen Wörtern. */
const teileLuecken = (a) => a.text.split(/(\{[^{}]+\})/).map((t, i) => (i % 2 ? { l: t.slice(1, -1).split('|') } : { t }));
const luecken = {
  vor(a) { a._woerter ||= mische([...new Set([...teileLuecken(a).filter((t) => t.l).map((t) => t.l[0]), ...(a.dazu || [])])]); },
  baue(el, a, melde) {
    const T = teileLuecken(a), L = T.filter((t) => t.l);
    let n = -1;
    el.innerHTML = `<p class="ue-luecken">${T.map((t) => (t.l ? `<select data-n="${++n}" aria-label="Lücke ${n + 1}"><option value="">…</option>${a._woerter.map((w) => `<option>${esc(w)}</option>`).join('')}</select>` : txt(t.t))).join('')}</p>`;
    const s = $$('select', el); s.forEach((x) => { x.onchange = () => { x.classList.remove('falsch'); x.classList.toggle('an', !!x.value); melde(); }; });
    return {
      bereit: () => s.every((x) => x.value),
      pruefe() { let f = 0; s.forEach((x, i) => { const ok = L[i].l.includes(x.value); x.classList.toggle('falsch', !ok); if (!ok) f++; }); return { ok: !f, hinweis: f ? `${f} von ${s.length} Lücken ${f === 1 ? 'passt' : 'passen'} noch nicht.` : '' }; },
      zeige() { s.forEach((x, i) => { x.value = L[i].l[0]; x.classList.remove('falsch'); x.classList.add('an'); }); },
      sperre() { s.forEach((x) => { x.disabled = true; }); },
    };
  },
  druck: (a) => `<p class="bl-woerter">${a._woerter.map(txt).join(' · ')}</p><p class="bl-luecken">${teileLuecken(a).map((t) => (t.l ? '<i></i>' : txt(t.t))).join('')}</p>`,
  loesung: (a) => teileLuecken(a).filter((t) => t.l).map((t) => txt(t.l[0])).join(', '),
};

/* Zuordnen: paare: [['links','rechts'], …], dazu: ['überzählige rechte Seite'] */
const zuordnen = {
  vor(a) { a._links ||= mische(a.paare); a._rechts ||= mische([...new Set([...a.paare.map((p) => p[1]), ...(a.dazu || [])])]); },
  baue(el, a, melde) {
    const rein = a._rechts.every((r) => !/[$<]/.test(r));
    let offen = null; const wahlen = Array(a._links.length).fill(-1);
    el.innerHTML = `<div class="ue-zuordnen"><div class="zu-links">${a._links.map((p, i) => `<button type="button" data-l="${i}"><span>${txt(p[0])}</span><em></em></button>`).join('')}</div><div class="zu-rechts" aria-label="Antworten">${a._rechts.map((r, i) => `<button type="button" data-r="${i}">${rein ? esc(r) : txt(r)}</button>`).join('')}</div></div>`;
    const l = $$('[data-l]', el), r = $$('[data-r]', el);
    const zeig = () => { l.forEach((k, i) => { k.classList.toggle('offen', offen === i); k.classList.toggle('an', wahlen[i] >= 0); $('em', k).innerHTML = wahlen[i] >= 0 ? txt(a._rechts[wahlen[i]]) : 'antippen'; }); r.forEach((k, i) => k.classList.toggle('weg', wahlen.includes(i))); };
    const naechste = () => { const i = wahlen.indexOf(-1); offen = i < 0 ? null : i; };
    l.forEach((k, i) => { k.onclick = () => { offen = i; k.classList.remove('falsch'); zeig(); }; });
    r.forEach((k, i) => { k.onclick = () => { if (offen == null) return; wahlen[offen] = i; l[offen].classList.remove('falsch'); naechste(); zeig(); melde(); }; });
    offen = 0; zeig();
    return {
      bereit: () => !wahlen.includes(-1),
      pruefe() { let f = 0; wahlen.forEach((w, i) => { const ok = a._rechts[w] === a._links[i][1]; l[i].classList.toggle('falsch', !ok); if (!ok) f++; }); return { ok: !f, hinweis: f ? `${f} ${f === 1 ? 'Zuordnung stimmt' : 'Zuordnungen stimmen'} noch nicht. Tippe sie links an, um sie zu ändern.` : '' }; },
      zeige() { a._links.forEach((p, i) => { wahlen[i] = a._rechts.indexOf(p[1]); l[i].classList.remove('falsch'); }); offen = null; zeig(); },
      sperre() { offen = null; zeig(); [...l, ...r].forEach((k) => { k.disabled = true; }); $('.zu-rechts', el).hidden = true; },
    };
  },
  druck: (a) => `<table class="bl-zu"><tbody>${a._links.map((p, i) => `<tr><td>${i + 1}. ${txt(p[0])}</td><td><i></i></td></tr>`).join('')}</tbody></table><p class="bl-woerter">${a._rechts.map(txt).join(' · ')}</p>`,
  loesung: (a) => a._links.map((p, i) => `${i + 1}. ${txt(p[1])}`).join(', '),
};

/* Sortieren in Gruppen: gruppen: { 'Name': ['…'], 'Name 2': ['…'] } */
const sortieren = {
  vor(a) { a._dinge ||= mische(Object.entries(a.gruppen).flatMap(([g, d]) => d.map((x) => [x, g]))); },
  baue(el, a, melde) {
    const G = Object.keys(a.gruppen), wo = Array(a._dinge.length).fill(-1);
    el.innerHTML = `<div class="ue-sortieren">${a._dinge.map((d, i) => `<div class="so-zeile" data-i="${i}"><span>${txt(d[0])}</span><div class="so-gruppen" role="radiogroup">${G.map((g, j) => `<button type="button" role="radio" aria-checked="false" data-j="${j}">${txt(g)}</button>`).join('')}</div></div>`).join('')}</div>`;
    const zl = $$('.so-zeile', el);
    const zeig = () => zl.forEach((q, i) => $$('button', q).forEach((k, j) => { k.classList.toggle('an', wo[i] === j); k.setAttribute('aria-checked', wo[i] === j); }));
    zl.forEach((q, i) => $$('button', q).forEach((k, j) => { k.onclick = () => { wo[i] = j; q.classList.remove('falsch'); zeig(); melde(); }; }));
    return {
      bereit: () => !wo.includes(-1),
      pruefe() { let f = 0; wo.forEach((w, i) => { const ok = G[w] === a._dinge[i][1]; zl[i].classList.toggle('falsch', !ok); if (!ok) f++; }); return { ok: !f, hinweis: f ? `${f} ${f === 1 ? 'Eintrag steht' : 'Einträge stehen'} noch in der falschen Gruppe.` : '' }; },
      zeige() { a._dinge.forEach((d, i) => { wo[i] = G.indexOf(d[1]); zl[i].classList.remove('falsch'); }); zeig(); },
      sperre() { $$('button', el).forEach((k) => { k.disabled = true; }); },
    };
  },
  druck: (a) => `<p class="bl-woerter">${a._dinge.map((d) => txt(d[0])).join(' · ')}</p><table class="bl-gruppen"><thead><tr>${Object.keys(a.gruppen).map((g) => `<th>${txt(g)}</th>`).join('')}</tr></thead><tbody><tr>${Object.keys(a.gruppen).map(() => '<td></td>').join('')}</tr></tbody></table>`,
  loesung: (a) => Object.entries(a.gruppen).map(([g, d]) => `${txt(g)}: ${d.map(txt).join(', ')}`).join('; '),
};

/* Reihenfolge: folge: ['zuerst', 'dann', …] */
const reihenfolge = {
  vor(a) { if (!a._start) { do a._start = mische(a.folge); while (a.folge.length > 1 && a._start.every((x, i) => x === a.folge[i])); } },
  baue(el, a, melde) {
    let l = [...a._start], beruehrt = false, gesperrt = false, falsch = [];
    const zeig = () => {
      el.innerHTML = `<ol class="ue-folge">${l.map((x, i) => `<li class="${falsch.includes(i) ? 'falsch' : ''}"><b>${i + 1}</b><span>${txt(x)}</span>${gesperrt ? '' : `<button type="button" data-d="-1" data-i="${i}" aria-label="Nach oben"${i ? '' : ' disabled'}>${icon('hoch')}</button><button type="button" data-d="1" data-i="${i}" aria-label="Nach unten"${i < l.length - 1 ? '' : ' disabled'}>${icon('runter')}</button>`}</li>`).join('')}</ol>`;
      $$('button', el).forEach((k) => { k.onclick = () => { const i = +k.dataset.i, d = +k.dataset.d; [l[i], l[i + d]] = [l[i + d], l[i]]; beruehrt = true; falsch = []; zeig(); $(`[data-i="${i + d}"][data-d="${d}"]:not(:disabled)`, el)?.focus(); melde(); }; });
    };
    zeig();
    return {
      bereit: () => beruehrt,
      pruefe() { falsch = l.flatMap((x, i) => (x === a.folge[i] ? [] : [i])); zeig(); return { ok: !falsch.length, hinweis: falsch.length ? 'Die rot markierten Schritte stehen noch an der falschen Stelle.' : '' }; },
      zeige() { l = [...a.folge]; falsch = []; zeig(); }, sperre() { gesperrt = true; zeig(); },
    };
  },
  druck: (a) => `<table class="bl-folge"><tbody>${a._start.map((x) => `<tr><td><i></i></td><td>${txt(x)}</td></tr>`).join('')}</tbody></table>`,
  loesung: (a) => a.folge.map((x, i) => `${i + 1}. ${txt(x)}`).join(' '),
};

/* Beschriften: bild (wie im Text), punkte: [{ x, y, name }] in Prozent, dazu: ['falsche Begriffe'], hoechstens: Zahl */
const beschriften = {
  vor(a) {
    a._punkte ||= (a.hoechstens && a.punkte.length > a.hoechstens ? mische(a.punkte).slice(0, a.hoechstens) : [...a.punkte]).sort((p, q) => p.y - q.y || p.x - q.x);
    a._namen ||= mische([...new Set([...a._punkte.map((p) => p.name), ...(a.dazu || [])])]);
  },
  baue(el, a, melde) {
    const w = Array(a._punkte.length).fill(''); let offen = 0;
    el.innerHTML = `${bildHtml(a.beschriftung || a.bild, { punkte: a._punkte.map((p, i) => ({ ...p, nr: i + 1 })) })}<ol class="be-liste">${w.map((_, i) => `<li><button type="button" data-p="${i}"><b>${i + 1}</b><em></em></button></li>`).join('')}</ol><div class="zu-rechts">${a._namen.map((n) => `<button type="button" data-n="${esc(n)}">${txt(n)}</button>`).join('')}</div>`;
    const pk = $$('.bild-punkt', el), li = $$('[data-p]', el), nm = $$('[data-n]', el);
    const zeig = () => { [pk, li].forEach((q) => q.forEach((k, i) => { k.classList.toggle('offen', i === offen); k.classList.toggle('an', !!w[i]); })); li.forEach((k, i) => { $('em', k).innerHTML = w[i] ? txt(w[i]) : 'antippen'; }); nm.forEach((k) => k.classList.toggle('weg', w.includes(k.dataset.n))); };
    const waehle = (i) => { offen = i; li[i].classList.remove('falsch'); pk[i].classList.remove('falsch'); zeig(); };
    pk.forEach((k, i) => { k.onclick = () => waehle(i); }); li.forEach((k, i) => { k.onclick = () => waehle(i); });
    nm.forEach((k) => { k.onclick = () => { if (offen == null) return; const alt = w.indexOf(k.dataset.n); if (alt >= 0) w[alt] = ''; w[offen] = k.dataset.n; const i = w.indexOf(''); offen = i < 0 ? null : i; zeig(); melde(); }; });
    zeig();
    return {
      bereit: () => w.every(Boolean),
      pruefe() { let f = 0; w.forEach((n, i) => { const ok = n === a._punkte[i].name; [pk, li].forEach((q) => q[i].classList.toggle('falsch', !ok)); if (!ok) f++; }); return { ok: !f, hinweis: f ? `${f} ${f === 1 ? 'Begriff stimmt' : 'Begriffe stimmen'} noch nicht.` : '' }; },
      zeige() { a._punkte.forEach((p, i) => { w[i] = p.name; [pk, li].forEach((q) => q[i].classList.remove('falsch')); }); offen = null; zeig(); },
      sperre() { offen = null; zeig(); $$('button', el).forEach((k) => { k.disabled = true; }); $('.zu-rechts', el).hidden = true; },
    };
  },
  druck: (a) => `${bildHtml(a.beschriftung || a.bild, { punkte: a._punkte.map((p, i) => ({ ...p, nr: i + 1 })), druck: true })}<p class="bl-woerter">${a._namen.map(txt).join(' · ')}</p><ol class="bl-beschriften">${a._punkte.map(() => '<li><i></i></li>').join('')}</ol>`,
  loesung: (a) => a._punkte.map((p, i) => `${i + 1} ${txt(p.name)}`).join(', '),
};

/* Offen: muster: 'Musterlösung', punkte: ['Das sollte vorkommen', …]; das Kind vergleicht selbst */
const offen = {
  selbst: true,
  baue(el, a, melde) {
    el.innerHTML = `<textarea class="ue-offen" rows="4" placeholder="Schreibe deine Antwort hier oder ins Heft." aria-label="Deine Antwort"></textarea><div class="ue-muster" hidden><h4>Musterlösung</h4><p>${txt(a.muster)}</p>${a.punkte?.length ? `<h4>Kommt das bei dir vor?</h4><div class="ue-haken">${a.punkte.map((p) => `<label><input type="checkbox"><span>${txt(p)}</span></label>`).join('')}</div>` : ''}</div>`;
    const m = $('.ue-muster', el);
    return {
      bereit: () => true, muster() { m.hidden = false; $('textarea', el).readOnly = true; melde(); },
      pruefe() { const h = $$('input', m), n = h.filter((x) => x.checked).length; return { ok: h.length ? n >= Math.ceil(h.length * 0.7) : true }; },
      zeige() { m.hidden = false; }, sperre() { $$('input,textarea', el).forEach((x) => { x.disabled = true; }); },
    };
  },
  druck: (a) => `<div class="bl-zeilen">${'<i></i>'.repeat(a.zeilen || 4)}</div>`,
  loesung: (a) => txt(a.muster),
};

export const ARTEN = { wahl, zahl, luecken, zuordnen, sortieren, reihenfolge, beschriften, offen };
// Aufgabe fertig machen: Generator ausführen, Art bestimmen, Zufallsreihenfolgen festlegen
export function fertig(a, arten) {
  const b = { ...(typeof a === 'function' ? a() : a) };
  b.art ||= 'wahl';
  const A = arten[b.art]; if (!A) throw new Error(`Unbekannte Übungsart: ${b.art}`);
  A.vor?.(b); return b;
}

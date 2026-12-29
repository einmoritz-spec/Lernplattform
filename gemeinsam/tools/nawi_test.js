/* Prüft alle Themen und Aufgaben von Physik, Biologie und Chemie.
     node gemeinsam/tools/nawi_test.js [physik|biologie|chemie …]             Daten: Aufbau, Formeln, Bilder mit Quelle, Aufgaben, Generatoren
     node gemeinsam/tools/nawi_test.js --browser [fach …]                      zusätzlich jede Seite bei 390 px und 1280 px (Webserver auf Port 8765)
     NUR=<thema> …                                                             nur diese Themen (genaue ids, mit Komma getrennt), NUR=seiten nur Start, Werkzeuge, Simulationen und Probearbeit */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const WURZEL = join(dirname(fileURLToPath(import.meta.url)), '../..'), holen = createRequire(import.meta.url);
// klassische Skripte wie im Browser laden
const lade = (d, req) => { const mod = { exports: {} }; new Function('module', 'exports', 'require', readFileSync(join(WURZEL, d), 'utf8'))(mod, mod.exports, req); return mod.exports; };
const katex = lade('mathe/vendor/katex/katex.min.js');
globalThis.window = globalThis; globalThis.katex = katex;
lade('gemeinsam/nawi/vendor/mhchem.min.js', () => katex);
const { ARTEN, fertig } = await import('../nawi/js/arten.js'), { teilHtml, versuchHtml, flach, MODELL_NAMEN } = await import('../nawi/js/teile.js'), { txt } = await import('../nawi/js/kern.js');

const args = process.argv.slice(2), browser = args.includes('--browser'), nur = (process.env.NUR || '').split(',').filter(Boolean), dran = (id) => !nur.length || nur.includes(id);
const faecher = args.filter((a) => a[0] !== '-').length ? args.filter((a) => a[0] !== '-') : ['physik', 'biologie', 'chemie'].filter((f) => existsSync(join(WURZEL, f, 'fach.js')));
let fehler = 0, zahl = { themen: 0, aufgaben: 0, module: 0 };
const nein = (wo, was) => { fehler++; console.log(`✗ ${wo}: ${was}`); };

function texte(x, f, wo) { // jeden Text prüfen: Formeln, Gedankenstriche, übrig gebliebene Zeichen
  if (typeof x === 'string') {
    if ((x.match(/\$/g) || []).length % 2) nein(wo, `einzelnes $ in „${x.slice(0, 60)}“`);
    for (const m of x.matchAll(/\$([^$]+)\$/g)) try { katex.renderToString(m[1], { strict: false }); } catch (e) { nein(wo, `Formel ${m[0]}: ${e.message.slice(0, 90)}`); }
    const t = x.replace(/\$[^$]+\$/g, '');
    if (/undefined|NaN|\[object/.test(t)) nein(wo, `kaputter Text „${t.slice(0, 80)}“`);
    if (/ [–—] |—/.test(t)) nein(wo, `Gedankenstrich in „${t.slice(0, 60)}“`);
    if ((t.match(/\*\*/g) || []).length % 2) nein(wo, `** nicht geschlossen in „${t.slice(0, 60)}“`);
  } else if (Array.isArray(x)) x.forEach((y) => texte(y, f, wo));
  else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) { if (!['svg', 'src', 'tex', 'art', 'id', 'url', 'quelle'].includes(k) && k[0] !== '_') texte(y, f, wo); }
}
function bild(b, f, wo) {
  if (!b || typeof b === 'string') return;
  if (b.svg) { if (/<text[^>]*font-size="([0-9.]+)/.test(b.svg) && !/viewBox/.test(b.svg)) nein(wo, 'SVG ohne viewBox'); if (!b.alt && !/aria-label|<title/.test(b.svg)) nein(wo, 'SVG ohne alt'); return; }
  if (!b.src) return nein(wo, 'Bild ohne svg oder src');
  if (/^https?:/.test(b.src)) return nein(wo, `Bild von fremder Adresse: ${b.src}`);
  if (!existsSync(normalize(join(WURZEL, f.id, b.src)))) nein(wo, `Bild fehlt: ${b.src}`);
  if (!b.alt) nein(wo, `Bild ohne alt: ${b.src}`);
  if (!b.quelle?.titel || !b.quelle?.lizenz) nein(wo, `Bild ohne Quelle (titel, lizenz): ${b.src}`);
}
function aufgabe(roh, f, arten, wo) {
  zahl.aufgaben++;
  const n = typeof roh === 'function' ? 60 : 1, gesehen = new Set();
  for (let i = 0; i < n; i++) {
    let a; const vor = fehler;
    try { a = fertig(roh, arten); } catch (e) { return nein(wo, `läuft nicht: ${e.message}`); }
    const q = `${wo} „${String(a.frage).slice(0, 50)}“`; gesehen.add(JSON.stringify([a.frage, a.gegeben, a.richtig, a.wert, a.text, a.paare, a.gruppen, a.folge, a.punkte]));
    if (!a.frage) nein(q, 'ohne frage');
    texte(a, f, q); bild(a.bild, f, q); bild(a.beschriftung, f, q);
    if (a.art === 'wahl') { if (!a.falsch.length) nein(q, 'keine falsche Antwort'); const alle = [...a.richtig, ...a.falsch].map(String); if (new Set(alle).size !== alle.length) nein(q, `doppelte Antwort: ${alle.join(' | ')}`); if (a.reihenfolge && (a.reihenfolge.length !== alle.length || alle.some((x) => !a.reihenfolge.includes(x)))) nein(q, 'reihenfolge passt nicht zu den Antworten'); for (const k of Object.keys(a.warum || {})) if (!alle.includes(k)) nein(q, `warum zu unbekannter Antwort „${k}“`); }
    if (a.art === 'zahl') { if (!Number.isFinite(a.wert)) nein(q, `wert ist ${a.wert}`); if (a.einheiten && !a.einheiten.includes(a.einheit)) nein(q, 'einheit fehlt in einheiten'); const tol = a.tol ?? 0.02; for (const x of a.fallen || []) if (!Number.isFinite(x.wert) || (n === 1 && Math.abs(x.wert - a.wert) <= Math.abs(a.wert) * tol)) nein(q, `Falle gleich Lösung oder keine Zahl (${x.wert})`); const g = arten.zahl.loesung(a).replace(/<[^>]*>/g, ''); if (a.wert && !a.sym && !/[1-9]/.test(g)) nein(q, `Lösung wird als „${g}“ gezeigt, st erhöhen`); }
    if (a.art === 'luecken' && !/\{[^{}]+\}/.test(a.text)) nein(q, 'keine Lücke');
    if (a.art === 'zuordnen' && new Set(a.paare.map((p) => p[0])).size !== a.paare.length) nein(q, 'doppelte linke Seite');
    if (a.art === 'sortieren') { const d = Object.values(a.gruppen).flat(); if (new Set(d).size !== d.length) nein(q, 'Eintrag doppelt'); }
    if (a.art === 'reihenfolge' && new Set(a.folge).size !== a.folge.length) nein(q, 'Schritt doppelt');
    if (a.art === 'beschriften') { if (!a.bild && !a.beschriftung) nein(q, 'ohne bild'); if (a.punkte.some((p) => !(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100 && p.name))) nein(q, 'Punkt ohne x, y (0 bis 100) oder name'); }
    if (a.art === 'offen' && !a.muster) nein(q, 'ohne muster');
    try { arten[a.art].druck(a); arten[a.art].loesung(a); } catch (e) { nein(q, `Druck: ${e.message}`); }
    if (fehler > vor) return;
  }
  if (n > 1 && gesehen.size < 4) nein(wo, `Generator liefert nur ${gesehen.size} verschiedene Aufgaben`);
}
// Zahl mit Einheit und Rechnen im Antwortfeld
{
  const { trenne, umgerechnet } = await import('../nawi/js/einheiten.js'), { zahlOderRechnung, schoen } = await import('../nawi/js/rechnen.js');
  const wert = (t, soll, text) => { t = schoen(t); const x = zahlOderRechnung(t); if (!Number.isNaN(x)) return x; const q = trenne(t), u = umgerechnet(zahlOderRechnung(q.zahl), q.einheit, soll, text); return u.hinweis ? 'Hinweis' : u.x; };
  for (const [t, soll, text, w] of [['72 km/h', 'm/s', '', 20], ['72 km/h', 'm/s', 'Das Auto fährt 72 km/h', 'Hinweis'], ['5 N', 'kg', '', 'Hinweis'], ['3·10^8 m/s', 'km/s', '', 3e5], ['12:4 m', 'cm', '', 300], ['1,67·10^-27 kg', '· 10⁻²⁷ kg', '', 1.67], ['20 cm3', 'l', '', 0.02], ['30°', '°', '', 30], ['sin⁻¹(0,5)', '°', '', 30], ['5 %', '%', '', 5], ['5 xy', 'm', '', 'Hinweis'], ['2 m', 'm', 'Seil 3 m', 2]]) {
    const x = wert(t, soll, text); if (typeof w === 'number' ? !(Math.abs(x - w) <= 1e-9 * Math.abs(w)) : x !== w) nein('Einheiten', `„${t}“ gesucht in ${soll}: ${x} statt ${w}`);
  }
}
const FACHLISTE = [];
for (const id of faecher) {
  const f = (await import(join(WURZEL, id, 'fach.js'))).default, arten = { ...ARTEN, ...(f.arten || {}) }; FACHLISTE.push(f);
  const doppelt = f.themen.map((t) => t.id).filter((x, i, l) => l.indexOf(x) !== i); if (doppelt.length) nein(id, `Thema doppelt: ${doppelt}`);
  for (const [n, lade] of Object.entries(f.module || {})) { zahl.module++; try { if (typeof (await lade()).default !== 'function') nein(`${id} Modul ${n}`, 'kein default export'); } catch (e) { nein(`${id} Modul ${n}`, e.message); } }
  for (const w of f.werkzeuge || []) { if (w.bild && !existsSync(join(WURZEL, id, w.bild))) nein(`${id} ${w.id}`, `Bild fehlt: ${w.bild}`); for (const t of Object.keys(w.themen || {})) if (!f.themen.some((x) => x.id === t)) nein(`${id} ${w.id}`, `Thema ${t} gibt es nicht`); }
  if (f.simulationen && !nur.length) { // Liste noch aktuell? (gemeinsam/tools/sim_liste.js)
    const l = (await f.simulationen.laden()).default; for (const x of l) if (!f.themen.some((t) => t.id === x.t) || !existsSync(join(WURZEL, id, `bilder/sim/${x.t}-${x.n}.webp`))) nein(`${id} Simulationen`, `${x.t} ${x.n}: Thema oder Bild fehlt`);
  }
  for (const t of f.themen) {
    if (!dran(t.id)) continue;
    const wo = `${id}/${t.id}`; zahl.themen++; if (t.bild && !existsSync(join(WURZEL, id, t.bild))) nein(wo, `Kartenbild fehlt: ${t.bild}`);
    if (!f.stufen.some((s) => s.id === t.stufe)) nein(wo, `unbekannte stufe ${t.stufe}`); if (!f.bereiche.some((b) => b.id === t.bereich)) nein(wo, `unbekannter bereich ${t.bereich}`);
    if (!/^[a-z0-9-]+$/.test(t.id)) nein(wo, 'id nur aus a bis z, Ziffern und -');
    let I; try { I = (await t.laden()).default; } catch (e) { nein(wo, `lädt nicht: ${e.message}`); continue; }
    if (!I.abschnitte?.length) nein(wo, 'keine abschnitte'); if (!I.uebungen?.length) nein(wo, 'keine uebungen'); if (!I.merken?.length) nein(wo, 'kein merken');
    texte([I.einstieg, I.abschnitte, I.versuche, I.merken], f, wo);
    const teile = flach([...(I.abschnitte || []).flatMap((a) => a.teile), ...(I.versuche || []).flatMap((v) => [...(v.teile || []), ...[v.auswertung || []].flat()]), ...(I.merken || []).flatMap((m) => m.teile || [])]);
    for (const x of teile) {
      try { teilHtml(x); } catch (e) { nein(wo, `Baustein ${x.art || x}: ${e.message}`); }
      if (x.art === 'formel') try { katex.renderToString(x.tex, { strict: false }); } catch (e) { nein(wo, `Formel ${x.tex}: ${e.message}`); }
      if (x.art === 'bild' || x.art === 'punkte') bild(x, f, wo);
      if (x.art === 'modul') { if (x.laden) { zahl.module++; try { if (typeof (await x.laden()).default !== 'function') nein(wo, 'Modul ohne default export'); } catch (e) { nein(wo, `Modul: ${e.message}`); } } else if (!f.module?.[x.id]) nein(wo, `Modul ${x.id}: laden fehlt (oder Eintrag in fach.js)`); }
      if (x.art === 'modell' && !MODELL_NAMEN.includes(x.id)) nein(wo, `3D-Modell ${x.id} gibt es nicht`);
      if (x.art === 'frage') aufgabe(x.aufgabe, f, arten, `${wo} Frage`);
    }
    for (const v of I.versuche || []) { if (!v.titel || !v.material || !v.schritte) nein(wo, 'Versuch ohne titel, material oder schritte'); else try { versuchHtml(v, 0); bild(v.bild, f, wo); } catch (e) { nein(wo, `Versuch ${v.titel}: ${e.message}`); } }
    const ids = (I.uebungen || []).map((u) => u.id); if (new Set(ids).size !== ids.length || ids.some((x) => !/^[a-z0-9-]+$/.test(x || ''))) nein(wo, `Übungs-ids doppelt oder ungültig: ${ids}`);
    for (const u of I.uebungen || []) for (const s of ['leicht', 'mittel', 'schwer']) { if (!u[s]?.length) { nein(`${wo}/${u.id}`, `Stufe ${s} leer`); continue; } u[s].forEach((a, i) => aufgabe(a, f, arten, `${wo}/${u.id}/${s}[${i}]`)); if (u[s].length < 3 && !u[s].some((a) => typeof a === 'function')) nein(`${wo}/${u.id}/${s}`, 'weniger als drei Aufgaben und kein Generator'); }
  }
}
console.log(`${zahl.themen} Themen, ${zahl.aufgaben} Aufgaben, ${zahl.module} Module geprüft, ${fehler} Fehler`);

if (browser) {
  const pw = await import('playwright').catch(() => { const w = holen('node:child_process').execSync('npm root -g').toString().trim(); return holen(join(w, 'playwright')); });
  const b = await (pw.chromium || pw.default.chromium).launch(), seiten = [];
  for (const f of FACHLISTE) { if (!nur.length || nur.includes('seiten')) seiten.push([f.id, '#/'], [f.id, '#/lernstand'], [f.id, '#/fit'], ...f.stufen.map((s) => [f.id, `#/k/${s.id}`]), [f.id, '#/arbeit'], ...(f.werkzeuge?.length ? [[f.id, '#/werkzeuge']] : []), ...(f.werkzeuge || []).flatMap((w) => [[f.id, `#/werkzeug/${w.id}`], ...[...new Set(Object.values(w.themen || {}).filter(Boolean))].map((x) => [f.id, `#/werkzeug/${w.id}/${encodeURIComponent(x)}`])]), ...(f.simulationen ? [[f.id, '#/simulationen'], ...(await f.simulationen.laden()).default.map((x) => [f.id, `#/sim/${x.t}/${x.n}`])] : [])); for (const t of f.themen) { if (!dran(t.id)) continue; const I = (await t.laden()).default; seiten.push(...['', '/versuche', '/ueben', '/merken'].map((x) => [f.id, `#/t/${t.id}${x}`]), [f.id, `#/blatt/${t.id}`], ...I.uebungen.flatMap((u) => ['leicht', 'mittel', 'schwer'].map((s) => [f.id, `#/ueben/${t.id}/${u.id}/${s}`]))); } }
  let i = 0, alt = fehler;
  // Jede Aufgabe bauen, Lösung eintragen lassen und prüfen: muss als richtig gelten
  for (const f of FACHLISTE) {
    const p = await b.newPage(); p.on('pageerror', (e) => nein(f.id, e.message)); await p.goto(`http://localhost:8765/${f.id}/`);
    const l = await p.evaluate(async ([id, nur]) => {
      const F = (await import(`/${id}/fach.js`)).default, { ARTEN, fertig } = await import('/gemeinsam/nawi/js/arten.js'), A = { ...ARTEN, ...(F.arten || {}) }, aus = [], el = document.createElement('div'); document.body.append(el);
      for (const t of F.themen) { if (nur.length && !nur.includes(t.id)) continue; const I = (await t.laden()).default; for (const u of I.uebungen) for (const s of ['leicht', 'mittel', 'schwer']) for (const [n, roh] of (u[s] || []).entries()) for (let k = 0; k < (typeof roh === 'function' ? 15 : 1); k++) {
        const wo = `${id}/${t.id}/${u.id}/${s}[${n}]`; try { const a = fertig(roh, A); if (A[a.art].selbst) continue; el.innerHTML = ''; const x = A[a.art].baue(el, a, () => {}); x.zeige(); if (a.art !== 'reihenfolge' && !x.bereit()) aus.push(`${wo}: Lösung nicht vollständig`); const r = x.pruefe(); if (!r.ok) { aus.push(`${wo}: eigene Lösung gilt als falsch (${el.querySelector('input')?.value ?? ''}, wert ${a.wert}, ${r.hinweis})`); break; } } catch (e) { aus.push(`${wo}: ${e.message}`); break; }
      } }
      return aus;
    }, [f.id, nur]);
    l.forEach((x) => nein('Lösung', x)); await p.close();
  }
  const arbeiter = async (breit) => {
    const p = await b.newPage({ viewport: { width: breit, height: 850 }, serviceWorkers: 'block' }); let wo = '', fach = '';
    await p.addInitScript(() => { const f = window.fetch; window.fetch = (u, o) => (/^https:/.test(u?.url || u) ? Promise.reject(new Error('Test ohne Netz')) : f(u, o)); }); // nichts von außen (offline.js fragt GitHub)
    p.on('pageerror', (e) => nein(`${wo} (${breit})`, e.message)); p.on('console', (m) => m.type() === 'error' && nein(`${wo} (${breit})`, `${m.text().slice(0, 200)} ${m.location()?.url || ''}`));
    for (let n; (n = i++) < seiten.length;) {
      const [f, h] = seiten[n]; wo = f + h;
      if (f !== fach) { await p.goto(`http://localhost:8765/${f}/${h}`); fach = f; } else await p.evaluate((x) => { location.hash = x; }, h);
      await p.waitForTimeout(350);
      if (h.startsWith('#/werkzeug/') && h.split('/')[3] && !await p.locator('.werkzeug-feld button').evaluateAll((l, x) => l.some((k) => k.textContent.trim() === x), decodeURIComponent(h.split('/')[3]))) nein(wo, 'diesen Knopf gibt es im Werkzeug nicht');
      if (await p.locator('h1:text("Das hat nicht geklappt")').count()) nein(wo, 'Seite lädt nicht');
      for (const w of [breit, breit === 390 ? 1280 : 390]) {
        await p.setViewportSize({ width: w, height: 850 }); await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } });
        const z = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (z > 0) nein(`${wo} bei ${w} px`, `${z} px zu breit`);
      }
      await p.setViewportSize({ width: breit, height: 850 });
      if (h.startsWith('#/ueben/')) for (let k = 0; k < 6; k++) { // Lösung eintragen lassen, weiter
        const l = p.locator('[data-u="loesung"]'), v = p.locator('[data-u="pruefen"]');
        if (await l.count()) await l.click(); else { await v.click(); await v.click(); }
        const br = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (br > 0) nein(`${wo} Lösung ${k + 1}`, `${br} px zu breit`);
        await v.click();
        if (k === 5 && !await p.locator('.ue-ende').count()) { const n2 = await p.locator('.ue-stand i').count(); if (n2 === 6) nein(wo, 'Runde endet nicht'); }
        if (await p.locator('.ue-ende').count()) break;
      }
    }
  };
  await Promise.all([390, 1280, 390, 1280].map(arbeiter)); await b.close();
  console.log(`${seiten.length} Seiten im Browser geprüft, ${fehler - alt} Fehler`);
}
process.exitCode = fehler ? 1 : 0;

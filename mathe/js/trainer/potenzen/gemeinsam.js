// Teilaufgaben-Trainer: eine Aufgabe besteht aus mehreren kurzen Teilaufgaben

import { zahlWert, termGleich, dezTex } from '../gemeinsam.js';

// Teilaufgabe mit Zahl als Ergebnis
export function zahlTeil({ titel, frage = '', einheit = '', tex, label = '=', soll, tol = 1e-9, runden = false, tipps = [], loesung, falsch = [] }) {
  return {
    art: 'zahl', tex, _wert: soll, frage, titel,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} ${runden ? '\\approx' : label}`, nach: einheit, vorschau: false }] },
    pruefe: (w) => {
      const v = zahlWert(w.v);
      if (!Number.isFinite(v)) return { ok: false, hinweis: 'Bitte eine Zahl eingeben.' };
      if (Math.abs(v - soll) <= (runden ? 0.006 + Math.abs(soll) * 1e-4 : tol)) return { ok: true };
      for (const f of falsch) if (Math.abs(v - f.wert) <= 0.006) return { ok: false, hinweis: f.hinweis };
      return { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' };
    },
    // Lösungstexte mit eigenen Formeln (\( … \)) bleiben, wie sie sind; reines TeX wird gesetzt
    tipps, loesung: loesung?.includes('\\(') ? loesung : `\\(${loesung ? (!frage && label === '=' && !loesung.includes(tex) ? `${tex} = ${loesung}` : loesung) : `${tex} ${runden ? '\\approx' : '='} ${runden ? dezTex(soll, 2) : dezTex(soll, 6)}`}\\)`,
  };
}

// Teilaufgabe mit Term als Ergebnis; jede Variable darf nur einmal vorkommen (zusammengefasst)
export function termTeil({ tex, soll, vars = ['a', 'b'], tipps = [], loesung, falsch = [] }) {
  return {
    art: 'term', tex, _soll: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} =`, breit: true }] },
    pruefe: (w) => {
      const e = w.v.replace(/\s/g, '');
      if (!termGleich(e, soll, vars)) {
        for (const f of falsch) if (termGleich(e, f.term, vars)) return { ok: false, hinweis: f.hinweis };
        return { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' };
      }
      const mehrfach = vars.filter((v) => (e.match(new RegExp(v, 'g')) || []).length > 1);
      if (mehrfach.length) return { ok: false, hinweis: `Richtig umgeformt – fasse \\(${mehrfach[0]}\\) noch zu einer Potenz zusammen.` };
      if (/[√∛]|sqrt|root/.test(e)) return { ok: false, hinweis: 'Schreibe das Ergebnis als Potenz (z. B. \\(a^{\\frac{3}{2}}\\)).' };
      return { ok: true };
    },
    tipps, loesung: `\\(${tex} = ${loesung}\\)`,
  };
}

// Aufgabe aus Teilen bauen
export function teilAufgabe(text, teile) {
  const fertig = [];
  const S = teile.map((t, i) => ({
    id: `t${i}`, titel: t.titel || `Teilaufgabe ${String.fromCharCode(97 + i)}`,
    frage: t.frage || '', eingabe: t.eingabe, pruefe: t.pruefe, tipps: t.tipps,
    loesung: t.loesung, loesungWert: t.loesungWert ?? true, zusammenfassung: () => t.loesung,
  }));
  return {
    text, tex: null, grafik: null, werte: { teile },
    naechster() {
      const s = S.find((x) => !fertig.includes(x.id));
      if (!s) return null;
      fertig.push(s.id);
      return s;
    },
  };
}

// Teilaufgabe mit Term in vorgegebener Form: 'summe' (ausmultipliziert, zusammengefasst) oder 'produkt' (faktorisiert)
export function formTeil({ tex, soll, vars = ['x'], form = 'summe', tipps = [], loesung, falsch = [] }) {
  const zaehle = (s, v) => (s.match(new RegExp(v, 'g')) || []).length;
  return {
    art: 'term', tex, _soll: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} =`, breit: true }] },
    pruefe: (w) => {
      const e = w.v.replace(/\s/g, '').replace(/·/g, '*');
      if (!termGleich(e, soll, vars)) {
        for (const f of falsch) if (termGleich(e, f.term, vars)) return { ok: false, hinweis: f.hinweis };
        return { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' };
      }
      if (form === 'bruch') {
        if ((e.match(/\//g) || []).length > 1) return { ok: false, hinweis: 'Richtig – fasse alles auf einen gemeinsamen Bruchstrich zusammen.' };
      } else if (form === 'summe') {
        if (/[()]/.test(e)) return { ok: false, hinweis: 'Richtig – jetzt noch die Klammern auflösen.' };
        const zuViel = vars.find((v) => zaehle(e, v) > zaehle(soll, v));
        if (zuViel) return { ok: false, hinweis: `Richtig – fasse die Terme mit \\(${zuViel}\\) noch zusammen.` };
        const mehrZahlen = e.replace(/\^\d+/g, '').replace(/\d+(?:[.,]\d+)?\/\d+/g, 'N').split(/(?<!^)[+-]/).some((g) => (g.match(/\d+(?:[.,]\d+)?|N/g) || []).length > 1);
        if (mehrZahlen) return { ok: false, hinweis: 'Richtig – rechne die Zahlen in jedem Summanden noch zusammen.' };
      } else {
        let aussen = e; while (/\([^()]*\)/.test(aussen)) aussen = aussen.replace(/\([^()]*\)/g, 'K');
        if (!/K/.test(aussen) || /.[+-]/.test(aussen.replace(/\^-/g, '^'))) return { ok: false, hinweis: 'Richtig umgeformt – gesucht ist aber ein Produkt (Klammern).' };
      }
      return { ok: true };
    },
    tipps, loesung: `\\(${tex} = ${loesung}\\)`,
  };
}

// Teilaufgabe mit Auswahl
export function auswahlTeil({ titel, frage, optionen, soll, tipps = [], loesung }) {
  return {
    art: 'auswahl', titel, frage, _soll: soll,
    eingabe: { art: 'auswahl', optionen },
    pruefe: (w) => (w === soll ? { ok: true, wert: w } : { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' }),
    tipps, loesung, loesungWert: soll,
  };
}

// ---------- Aufgabenarten für Teilaufgaben-Trainer ----------
// Generator mit seiner Aufgabenart markieren
export const als = (art, g) => Object.assign(g, { art });

const NACHBARN = { leicht: ['leicht', 'mittel', 'schwer'], mittel: ['mittel', 'leicht', 'schwer'], schwer: ['schwer', 'mittel', 'leicht'] };
const zufallsReihe = (l) => l.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);

// Teile einer Aufgabenart ziehen: zuerst Generatoren der eigenen Stufe, dann der Nachbarstufen;
// reicht das nicht, werden Generatoren mit neuen Zahlen wiederholt (ohne doppelte Teilaufgaben)
export function artTeile(vorrat, stufe, art, n = 4) {
  const reihen = (NACHBARN[stufe] || NACHBARN.mittel).map((s) => zufallsReihe((vorrat[s] || []).filter((g) => g.art === art)));
  const eigene = reihen[0];
  // eigene Stufe, dann die direkte Nachbarstufe; die entfernte Stufe nur, wenn sonst nichts da ist
  const kand = [...reihen[0], ...reihen[1], ...(reihen[0].length + reihen[1].length ? [] : reihen[2])];
  if (!kand.length && !reihen[2].length) return null;
  const teile = [], gesehen = new Set();
  const nimm = (g) => { const t = g(); const k = `${t.tex}|${t.frage || ''}`; if (gesehen.has(k)) return false; gesehen.add(k); teile.push(t); return true; };
  for (const g of kand) { if (teile.length >= n) break; nimm(g); }
  // lieber eigene Stufe wiederholen als fehlen
  const wdh = eigene.length ? eigene : kand.length ? kand : reihen[2];
  for (let v = 0; teile.length < n && v < 40; v++) nimm(wdh[v % wdh.length]);
  return teile;
}

// Aufgabenarten aus einem markierten Vorrat ableiten (Reihenfolge wie in titel)
export function artenAus(titelListe) { return titelListe.map(([id, titel]) => ({ id, titel })); }

// Teilaufgabe mit mehreren Zahlenfeldern
export function felderTeil({ titel, frage = '', felder, tipps = [], loesung, tol = 1e-9, tex = '', falsch = [] }) {
  return {
    art: 'zahl', tex: tex || frage, titel, frage, _werte: felder.map((f) => f.soll),
    eingabe: { art: 'felder', kompakt: felder.length > 2, felder: felder.map((f, i) => ({ name: `v${i}`, label: f.label, nach: f.nach || '', vorschau: false })) },
    pruefe: (w) => {
      const v = felder.map((f, i) => zahlWert(w[`v${i}`]));
      if (v.some((x) => !Number.isFinite(x))) return { ok: false, hinweis: 'Bitte in jedes Feld eine Zahl eingeben.' };
      if (felder.every((f, i) => Math.abs(v[i] - f.soll) <= tol + Math.abs(f.soll) * 1e-9)) return { ok: true };
      for (const fa of falsch) if (fa.werte.every((x, i) => Math.abs(v[i] - x) <= tol + 1e-9)) return { ok: false, hinweis: fa.hinweis };
      return { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' };
    },
    loesungWert: true, tipps, loesung,
  };
}

// Zahl in wissenschaftlicher Schreibweise a · 10^k (1 ≤ |a| < 10)
export function wiss(v) {
  if (v === 0) return { a: 0, k: 0 };
  let k = Math.floor(Math.log10(Math.abs(v)));
  let a = +(v / 10 ** k).toPrecision(10);
  if (Math.abs(a) >= 10) { a = +(a / 10).toPrecision(10); k++; }
  return { a, k };
}
export const wissTex = (v) => { const { a, k } = wiss(v); return `${String(a).replace('.', '{,}')} \\cdot 10^{${k}}`; };

export function wissTeil({ titel, frage, wert, einheit = '', tipps = [], loesung }) {
  const { a, k } = wiss(wert);
  return {
    art: 'zahl', tex: frage, titel, frage: `${frage} Gib das Ergebnis in der Form \\(a \\cdot 10^k\\) mit \\(1 \\le a < 10\\) an.`, _werte: [a, k],
    eingabe: { art: 'felder', felder: [{ name: 'v0', label: 'a =', vorschau: false }, { name: 'v1', label: 'k =', nach: einheit ? `\\quad(${einheit})` : '', vorschau: false }] },
    pruefe: (w) => {
      const x = zahlWert(w.v0), y = zahlWert(w.v1);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false, hinweis: 'Bitte \\(a\\) und \\(k\\) als Zahlen eingeben.' };
      if (!Number.isInteger(y)) return { ok: false, hinweis: 'Der Exponent \\(k\\) ist eine ganze Zahl.' };
      const gleich = Math.abs(x * 10 ** y - wert) <= Math.abs(wert) * 1e-9;
      if (gleich && Math.abs(x - a) < 1e-9) return { ok: true };
      if (gleich) return { ok: false, hinweis: 'Der Wert stimmt – aber \\(a\\) muss zwischen 1 und 10 liegen. Verschiebe das Komma und passe \\(k\\) an.' };
      if (Math.abs(x - a) < 1e-9) return { ok: false, hinweis: 'Die Ziffern stimmen, der Exponent nicht: Zähle, um wie viele Stellen das Komma wandert.' };
      return { ok: false, hinweis: tipps[0] || 'Noch nicht richtig.' };
    },
    loesungWert: true, tipps, loesung: loesung || `\\(${wissTex(wert)}${einheit ? `\\ \\text{${einheit}}` : ''}\\)`,
  };
}

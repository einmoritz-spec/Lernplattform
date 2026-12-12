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
    tipps, loesung: `\\(${loesung ? (!frage && label === '=' && !loesung.includes(tex) ? `${tex} = ${loesung}` : loesung) : `${tex} ${runden ? '\\approx' : '='} ${runden ? dezTex(soll, 2) : dezTex(soll, 6)}`}\\)`,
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

// Bausteine für Nachhilfe-Aufgaben (fertige Aufgaben aus dem Buch o. Ä., siehe docs/NACHHILFE.md)
//
//   Z  – eine oder mehrere Zahlen        Z({ titel, frage, felder: [{ label: 'x =', soll: 2.5, nach: '\\text{ cm}' }], tipps, loesung })
//   T  – ein Term                        T({ titel, frage, label: 'f(x) =', f: (x) => …, plain: '2*x^2-3', tipps, loesung })
//   A  – Auswahl (eine Antwort)          A({ titel, frage, optionen: [{ id, text }], soll: 'id', tipps, loesung })
//   R  – mehrere Zeilen mit Auswahl      R({ titel, frage, reihen: [{ label, optionen, soll }], tipps, loesung })
//   M  – Lösungsmenge                    M({ titel, frage, soll: [-2, 3], tex: ['-2', '3'], v: 'x', tipps, loesung })
//   S  – selbst lösen und vergleichen    S({ titel, frage, tipps, loesung })   (Begründen, Zeichnen, Konstruieren …)

import { zahlSchritt, termSchritt, auswahlSchritt, reihenSchritt, folge, stellen } from '../trainer/funktionsklassen/gemeinsam.js';
import { pruefeMenge } from '../trainer/gemeinsam.js';
import { FARBEN } from '../ui/grafik.js';

export { stellen };
export { zt, zk, kontextGrafik } from '../trainer/textaufgaben/gemeinsam.js';
export const Z = zahlSchritt, A = auswahlSchritt, R = reihenSchritt;
// Term: ohne xs an Stellen zwischen −5 und 5 vergleichen
export const T = (o) => termSchritt({ xs: stellen(-5, 5, 30), ...o });

export function M({ titel, frage, soll, tex, v = 'x', tipps = [], loesung }) {
  const loes = soll.map((w) => ({ wert: w }));
  const mtex = tex || soll.map((w) => String(w).replace('.', '{,}'));
  loesung ||= `\\(\\mathbb{L} = \\{${mtex.join(';\\ ')}\\}\\)`;
  return {
    titel, frage, _menge: soll,
    eingabe: { art: 'menge', v },
    pruefe: (w) => pruefeMenge(w, loes),
    tipps, loesung, loesungWert: true, zusammenfassung: () => loesung,
  };
}

export function S({ titel, frage, tipps = [], loesung }) {
  return {
    titel, frage, _selbst: true,
    eingabe: { art: 'auswahl', optionen: [{ id: 'ok', text: 'Erledigt – Lösung zeigen' }] },
    pruefe: () => ({ ok: true, wert: 'ok' }),
    tipps, loesung, loesungWert: 'ok', zusammenfassung: () => loesung,
  };
}

// Aufgabe → Objekt für die Schritt-Ansicht (bei jedem Start neu, damit nichts hängen bleibt)
// Funktionen dürfen als reine (x) => … angegeben werden
const fn = (l, ab = 0) => (l || []).map((f, i) => (typeof f === 'function' ? { f, farbe: FARBEN[(ab + i) % FARBEN.length] } : f));
export function baue(roh) {
  const def = { ...roh };
  if (def.grafik) def.grafik = { ...def.grafik, funktionen: fn(def.grafik.funktionen) };
  if (def.grafikNachher) def.grafikNachher = { ...def.grafikNachher, funktionen: fn(def.grafikNachher.funktionen, def.grafik?.funktionen?.length || 0) };
  const buchst = 'abcdefghijklmnop';
  // buchstaben: false → Schritte einer einzelnen Buch-Teilaufgabe (z. B. „8a“), dann keine a), b) davor
  const mehrere = def.teile.length > 1 && def.buchstaben !== false;
  const teile = def.teile.map((t, i) => ({ ...t, id: `t${i}`, titel: mehrere ? `${buchst[i]}) ${t.titel}` : t.titel }));
  const a = folge({ text: def.text, tex: def.tex || null, grafik: def.grafik || null, schritte: teile });
  // Grafik mit der Lösung erst, wenn alle Teile gelöst sind – vorher würde sie verraten, wonach gefragt ist
  if (def.grafikNachher) {
    const geloest = new Set();
    a.nachSchritt = (sid) => {
      geloest.add(sid);
      if (!teile.every((t) => geloest.has(t.id))) return null;
      const g = def.grafikNachher, v = def.grafik || {};
      return { funktionen: [...(v.funktionen || []), ...(g.funktionen || [])], punkte: [...(v.punkte || []), ...(g.punkte || [])], flaechen: g.flaechen || v.flaechen || [], texte: [...(v.texte || []), ...(g.texte || [])] };
    };
    if (!def.grafik) a.grafik = { ...def.grafikNachher, funktionen: [], punkte: [], flaechen: [], texte: [] };
  }
  return a;
}

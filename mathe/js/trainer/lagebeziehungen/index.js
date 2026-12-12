// Trainer: Lagebeziehungen Gerade–Gerade und Gerade–Ebene

import { zahlWert, zahlGleich, dezTex, mischen } from '../gemeinsam.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, gTex, koordTex, punktFeld, liesPunkt, gleich, jaNein } from '../raum-gemeinsam.js';

export const titel = 'Lagebeziehungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const BLAU = '#2563eb', ROT = '#e11d48', TUERKIS = '#0891b2', DUNKEL = '#0f172a';

function geradeGerade() {
  const art = wahl(['schneiden', 'schneiden', 'windschief', 'windschief', 'parallel', 'identisch']);
  for (;;) {
    const v = zvNicht0(-3, 3);
    let w, p, q, S = null, t0, s0;
    if (art === 'schneiden' || art === 'windschief') {
      w = zvNicht0(-3, 3);
      if (parallel(v, w)) continue;
      S = zv(-3, 3); t0 = wahl([-2, -1, 1, 2]); s0 = wahl([-2, -1, 1, 2]);
      p = R.sub(S, R.mal(v, t0)); q = R.sub(S, R.mal(w, s0));
      if (art === 'windschief') {
        q = R.add(q, zvNicht0(-2, 2));
        if (Math.abs(R.skalar(R.sub(q, p), R.kreuz(v, w))) < 1e-9) continue;
        S = null;
      }
    } else {
      w = R.mal(v, wahl([-2, -1, 2]));
      p = zv(-3, 3);
      q = R.add(p, R.mal(v, wahl([-2, -1, 1, 2])));
      if (art === 'parallel') { const o = zvNicht0(-2, 2); if (parallel(o, v)) continue; q = R.add(q, o); }
    }
    if ([...p, ...q].some((x) => Math.abs(x) > 8)) continue;
    return { art, g: { p, v }, h: { p: q, v: w }, S, t0, s0 };
  }
}

function geradeEbene() {
  const art = wahl(['schneiden', 'schneiden', 'schneiden', 'parallel', 'liegt']);
  for (;;) {
    const n = zvNicht0(-3, 3);
    if (n.filter((x) => x).length < 2) continue;
    let v, p, d, S = null, t0 = null;
    if (art === 'schneiden') {
      v = zvNicht0(-3, 3);
      if (Math.abs(R.skalar(n, v)) < 1e-9) continue;
      S = zv(-3, 3); t0 = wahl([-2, -1, 1, 2, 3]);
      p = R.sub(S, R.mal(v, t0)); d = R.skalar(n, S);
    } else {
      v = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2)));
      if (R.istNull(v) || v.some((x) => Math.abs(x) > 5)) continue;
      p = zv(-3, 3); d = R.skalar(n, p) + (art === 'parallel' ? wahl([-3, -2, 2, 3, 4]) : 0);
    }
    if (p.some((x) => Math.abs(x) > 8) || Math.abs(d) > 20) continue;
    return { art, g: { p, v }, n, d, S, t0 };
  }
}

export function neueAufgabe(stufe) {
  const typ = stufe === 'leicht' ? 'gg' : stufe === 'mittel' ? 'ge' : wahl(['gg', 'ge']);
  return typ === 'gg' ? aufgabeGG(stufe) : aufgabeGE(stufe);
}

function lageSchritt(optionen, soll, loesText) {
  return {
    id: 'lage', titel: 'Ergebnis',
    frage: 'Wie liegen die Objekte zueinander?',
    eingabe: { art: 'auswahl', optionen },
    pruefe: (w) => (w === soll ? { ok: true, wert: w } : { ok: false, hinweis: 'Fasse deine Ergebnisse zusammen.' }),
    tipps: ['Schau auf die Schritte davor.'],
    loesung: loesText, loesungWert: soll, zusammenfassung: () => loesText,
  };
}

function winkelSchritt(soll, formelTex) {
  return {
    id: 'winkel', titel: 'Schnittwinkel',
    frage: 'Berechne den Schnittwinkel (in Grad).',
    eingabe: { art: 'felder', felder: [{ name: 'w', label: '\\alpha \\approx' }] },
    pruefe: (w) => {
      const v = zahlWert(w.w);
      if (Math.abs(v - soll) <= 0.11) return { ok: true };
      if (Math.abs(v - (90 - soll)) <= 0.11) return { ok: false, hinweis: 'Bei Gerade und Ebene: \\(\\sin\\), nicht \\(\\cos\\) – der Normalenvektor steht senkrecht auf der Ebene.' };
      if (Math.abs(v - (180 - soll)) <= 0.11) return { ok: false, hinweis: 'Betrag im Zähler – der Schnittwinkel ist höchstens 90°.' };
      return { ok: false, hinweis: `\\(${formelTex}\\)` };
    },
    tipps: [`\\(${formelTex}\\)`],
    loesung: `\\(\\alpha \\approx ${dezTex(soll, 1)}^\\circ\\)`, loesungWert: true, zusammenfassung: () => `\\(\\alpha \\approx ${dezTex(soll, 1)}^\\circ\\)`,
  };
}

function aufgabeGG(stufe) {
  const A = geradeGerade(), { g, h, art } = A;
  const fertig = [], gezeigt = new Set();
  const LAGEN = { schneiden: 'schneiden sich', windschief: 'windschief', parallel: 'echt parallel', identisch: 'identisch' };
  const winkel = art === 'schneiden' ? R.winkel(g.v, h.v) > 90 ? 180 - R.winkel(g.v, h.v) : R.winkel(g.v, h.v) : 0;

  const S = {
    par: () => ({
      id: 'par', titel: 'Richtungsvektoren',
      frage: 'Sind die Richtungsvektoren Vielfache voneinander?',
      eingabe: { art: 'auswahl', optionen: jaNein },
      pruefe: (w) => {
        const soll = parallel(g.v, h.v) ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: soll === 'ja' ? 'Prüfe, ob es ein \\(k\\) gibt mit \\(\\vec{v} = k \\cdot \\vec{w}\\) – für alle drei Koordinaten.' : 'Das \\(k\\) müsste für alle drei Koordinaten gleich sein.' };
      },
      tipps: ['Teile die Koordinaten durcheinander: Kommt jedes Mal dieselbe Zahl heraus?'],
      loesung: parallel(g.v, h.v) ? `ja: \\(${vTex(h.v)} = ${R.zahl(h.v.find((x) => x) / g.v[h.v.findIndex((x) => x)]).replace('−', '-')} \\cdot ${vTex(g.v)}\\)` : 'nein – die Geraden sind nicht parallel',
      loesungWert: parallel(g.v, h.v) ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? 'Richtungsvektoren sind Vielfache → parallel oder identisch' : 'nicht parallel → schneiden oder windschief'),
    }),
    probe: () => ({
      id: 'probe', titel: 'Punktprobe',
      frage: `Liegt der Stützpunkt \\(${pTex(h.p, 'Q')}\\) von \\(h\\) auf \\(g\\)?`,
      eingabe: { art: 'auswahl', optionen: jaNein },
      pruefe: (w) => {
        const soll = art === 'identisch' ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: 'Setze \\(Q\\) in \\(g\\) ein: Ergibt sich in allen drei Zeilen dasselbe \\(t\\)?' };
      },
      tipps: [`\\(${vTex(h.p)} = ${vTex(g.p)} + t \\cdot ${vTex(g.v)}\\)`],
      loesung: art === 'identisch' ? 'ja – in allen Zeilen dasselbe \\(t\\)' : 'nein – Widerspruch', loesungWert: art === 'identisch' ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? '\\(Q \\in g\\)' : '\\(Q \\notin g\\)'),
    }),
    lgs: () => ({
      id: 'lgs', titel: 'Gleichsetzen',
      frage: 'Setze \\(g\\) und \\(h\\) gleich. Hat das Gleichungssystem für \\(t\\) und \\(s\\) eine Lösung?',
      eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: 'ja, eine Lösung' }, { id: 'nein', text: 'nein, Widerspruch' }] },
      pruefe: (w) => {
        const soll = art === 'schneiden' ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: 'Löse zwei Zeilen nach \\(t\\) und \\(s\\) und mach die Probe in der dritten.' };
      },
      tipps: [`\\(${vTex(g.p)} + t \\cdot ${vTex(g.v)} = ${vTex(h.p)} + s \\cdot ${vTex(h.v)}\\)`, 'Zwei Zeilen lösen, dritte Zeile zur Probe.'],
      loesung: art === 'schneiden' ? `ja: \\(t = ${A.t0},\\ s = ${A.s0}\\)` : 'nein – die dritte Zeile ergibt einen Widerspruch', loesungWert: art === 'schneiden' ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? 'LGS lösbar → Schnittpunkt' : 'LGS unlösbar → windschief'),
    }),
    ts: () => ({
      id: 'ts', titel: 'Parameter',
      frage: 'Gib die Lösung des Gleichungssystems an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', vorschau: false }, { name: 's', label: 's =', vorschau: false }] },
      pruefe: (w) => (zahlGleich(w.t, A.t0) && zahlGleich(w.s, A.s0) ? { ok: true } : zahlGleich(w.t, A.s0) && zahlGleich(w.s, A.t0) ? { ok: false, hinweis: '\\(t\\) gehört zu \\(g\\), \\(s\\) zu \\(h\\).' } : { ok: false, hinweis: 'Zwei Zeilen nach \\(t\\) und \\(s\\) auflösen.' }),
      tipps: ['Additionsverfahren mit zwei Zeilen.'],
      loesung: `\\(t = ${A.t0},\\ s = ${A.s0}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${A.t0},\\ s = ${A.s0}\\)`,
    }),
    S: () => ({
      id: 'S', titel: 'Schnittpunkt',
      frage: 'Setze \\(t\\) in \\(g\\) ein.',
      eingabe: punktFeld('S'),
      pruefe: (w) => (gleich(liesPunkt(w), A.S) ? { ok: true } : { ok: false, hinweis: `\\(\\vec{OS} = ${vTex(g.p)} + ${A.t0} \\cdot ${vTex(g.v)}\\)` }),
      tipps: [`\\(t = ${A.t0}\\) in \\(g\\) einsetzen.`],
      loesung: `\\(${pTex(A.S, 'S')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pTex(A.S, 'S')}\\)`,
    }),
    winkel: () => winkelSchritt(winkel, '\\cos\\alpha = \\frac{|\\vec{v} \\cdot \\vec{w}|}{|\\vec{v}| \\cdot |\\vec{w}|}'),
    lage: () => lageSchritt(Object.entries(LAGEN).map(([id, text]) => ({ id, text })), art, `\\(g\\) und \\(h\\) sind ${LAGEN[art]}.`),
  };

  const reihe = (c) => {
    const r = ['par'];
    const a = c.antworten;
    if (!a.par) return r;
    if (a.par === 'ja') r.push('probe');
    else { r.push('lgs'); if (a.lgs === 'ja') r.push('ts', 'S', ...(stufe === 'schwer' ? ['winkel'] : [])); }
    if (a.par === 'ja' ? a.probe : a.lgs) r.push('lage');
    return r;
  };

  const bild = () => [
    { art: 'gerade', ...g, farbe: BLAU, name: 'g' },
    { art: 'gerade', ...h, farbe: ROT, name: 'h' },
    ...(gezeigt.has('S') && A.S ? [{ art: 'punkt', p: A.S, farbe: DUNKEL, name: 'S' }] : []),
    ...(gezeigt.has('probe') ? [{ art: 'punkt', p: h.p, farbe: ROT, name: 'Q' }] : []),
  ];

  return {
    text: 'Untersuche die gegenseitige Lage der Geraden.',
    tex: [gTex(g, 'g', 't'), gTex(h, 'h', 's')],
    grafik: null, werte: { typ: 'gg', ...A, winkel },
    raum: { objekte: bild(), bereich: 6 },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster(c) {
      const id = reihe(c).find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

function aufgabeGE(stufe) {
  const A = geradeEbene(), { g, n, d, art } = A;
  const nv = R.skalar(n, g.v), np = R.skalar(n, g.p);
  const fertig = [], gezeigt = new Set();
  const LAGEN = { schneiden: 'schneidet die Ebene', parallel: 'ist echt parallel zur Ebene', liegt: 'liegt in der Ebene' };
  const winkel = art === 'schneiden' ? (Math.asin(Math.min(1, Math.abs(nv) / (R.betrag(n) * R.betrag(g.v)))) * 180) / Math.PI : 0;

  const S = {
    nv: () => ({
      id: 'nv', titel: 'Normalenvektor mal Richtungsvektor',
      frage: 'Berechne \\(\\vec{n} \\cdot \\vec{v}\\). Ist es 0, steht \\(\\vec{v}\\) senkrecht auf \\(\\vec{n}\\) – die Gerade ist dann parallel zur Ebene.',
      eingabe: { art: 'felder', felder: [{ name: 's', label: '\\vec{n} \\cdot \\vec{v} =', vorschau: false }] },
      pruefe: (w) => (zahlGleich(w.s, nv) ? { ok: true } : { ok: false, hinweis: `Der Normalenvektor ist \\(${vTex(n)}\\) – die Zahlen vor \\(x, y, z\\).` }),
      tipps: [`\\(\\vec{n} = ${vTex(n)}\\) (Koeffizienten der Koordinatenform)`, '\\(n_1 v_1 + n_2 v_2 + n_3 v_3\\)'],
      loesung: `\\(${vTex(n)} \\cdot ${vTex(g.v)} = ${nv}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\vec{n} \\cdot \\vec{v} = ${nv}\\)`,
    }),
    probe: () => ({
      id: 'probe', titel: 'Punktprobe',
      frage: `Liegt der Stützpunkt \\(${pTex(g.p, 'P')}\\) in \\(E\\)?`,
      eingabe: { art: 'auswahl', optionen: jaNein },
      pruefe: (w) => {
        const soll = art === 'liegt' ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: `Setze \\(P\\) in die Ebenengleichung ein: links kommt \\(${np}\\) heraus.` };
      },
      tipps: ['Koordinaten von \\(P\\) in die Ebenengleichung einsetzen.'],
      loesung: `\\(${np} ${np === d ? '=' : '\\neq'} ${d}\\) – ${art === 'liegt' ? 'ja' : 'nein'}`, loesungWert: art === 'liegt' ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? '\\(P \\in E\\)' : '\\(P \\notin E\\)'),
    }),
    t: () => ({
      id: 't', titel: 'Einsetzen',
      frage: 'Setze die Gerade in die Ebenengleichung ein und löse nach \\(t\\).',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', vorschau: false }] },
      pruefe: (w) => (zahlGleich(w.t, A.t0) ? { ok: true } : { ok: false, hinweis: `Du erhältst \\(${np} + ${nv}t = ${d}\\).` }),
      tipps: [`\\(x = ${g.p[0]} + ${g.v[0]}t\\) usw. in \\(${koordTex(n, d)}\\) einsetzen.`, `\\(${np} + ${nv}t = ${d}\\)`],
      loesung: `\\(${np} + ${nv}t = ${d} \\Rightarrow t = ${A.t0}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${A.t0}\\)`,
    }),
    S: () => ({
      id: 'S', titel: 'Durchstoßpunkt',
      frage: 'Setze \\(t\\) in die Gerade ein.',
      eingabe: punktFeld('S'),
      pruefe: (w) => (gleich(liesPunkt(w), A.S) ? { ok: true } : { ok: false, hinweis: `\\(\\vec{OS} = ${vTex(g.p)} + ${A.t0} \\cdot ${vTex(g.v)}\\)` }),
      tipps: [`\\(t = ${A.t0}\\) einsetzen.`],
      loesung: `\\(${pTex(A.S, 'S')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pTex(A.S, 'S')}\\)`,
    }),
    winkel: () => winkelSchritt(winkel, '\\sin\\alpha = \\frac{|\\vec{n} \\cdot \\vec{v}|}{|\\vec{n}| \\cdot |\\vec{v}|}'),
    lage: () => lageSchritt(Object.entries(LAGEN).map(([id, text]) => ({ id, text: `\\(g\\) ${text}` })), art, `\\(g\\) ${LAGEN[art]}.`),
  };

  const reihe = (c) => {
    const a = c.antworten;
    const r = ['nv'];
    if (!('nv' in a)) return r;
    if (Math.abs(nv) < 1e-9) { r.push('probe'); if (a.probe) r.push('lage'); }
    else r.push('t', 'S', ...(stufe === 'schwer' ? ['winkel'] : []), 'lage');
    return r;
  };

  const bild = () => [
    { art: 'ebene', n, d, farbe: TUERKIS, name: 'E' },
    { art: 'gerade', ...g, farbe: BLAU, name: 'g' },
    ...(gezeigt.has('S') && A.S ? [{ art: 'punkt', p: A.S, farbe: DUNKEL, name: 'S' }] : []),
    ...(gezeigt.has('probe') ? [{ art: 'punkt', p: g.p, farbe: BLAU, name: 'P' }] : []),
  ];

  return {
    text: 'Untersuche die Lage der Geraden zur Ebene.',
    tex: [gTex(g), `E\\colon\\ ${koordTex(n, d)}`],
    grafik: null, werte: { typ: 'ge', ...A, nv, winkel },
    raum: { objekte: bild(), bereich: 6 },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster(c) {
      const id = reihe(c).find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

export { mischen, zufall };

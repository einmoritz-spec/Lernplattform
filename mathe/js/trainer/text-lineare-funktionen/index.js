// Textaufgaben: lineare Funktionen im Alltag

import { zahlSchritt as Z, auswahlSchritt as A, termSchritt as T, stellen, wahl, zufall, zt, zk, kontextGrafik, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const lin = (m, n, v = 'x') => `${m === 1 ? '' : m === -1 ? '-' : zt(m)}${v === 't' ? '\\,t' : v}${n ? ` ${n < 0 ? '-' : '+'} ${zt(Math.abs(n))}` : ''}`;
const vonStart = (n, m, v) => `${zt(n)} ${m < 0 ? '-' : '+'} ${zt(Math.abs(m))}\\,${v}`;
const term = (name, v, m, n, satz, tipps, loesung) => T({ titel: 'Funktionsterm', frage: satz, label: `${name}(${v}) =`, v, f: (x) => m * x + n, xs: stellen(0, 40), plain: `(${n})+(${m})*${v}`, tipps, loesung: `\\(${name}(${v}) = ${loesung || lin(m, n, v)}\\)` });
const wert = (name, x, f, einheit, frage, titelT = 'Wert berechnen') => Z({ titel: titelT, frage, felder: [{ label: `${name}(${zt(x)}) =`, soll: f(x), nach: einheit }], tipps: [`Setze \\(${zt(x)}\\) in den Funktionsterm ein.`], loesung: `\\(${name}(${zt(x)}) = ${zt(f(x))}\\)` });

// ---------- Tarife ----------
const TARIFE = [
  { was: 'Ein Handytarif', fest: 'Grundgebühr im Monat', je: 'Gesprächsminute', viele: 'Gesprächsminuten', nom: 'Gesprächsminuten', e: 'min', zeit: 'Ein Monat mit', g: [4.99, 7.5, 9.95, 12], p: [0.09, 0.12, 0.15, 0.19], x: [60, 100, 150, 200] },
  { was: 'Ein Stromtarif', fest: 'Grundpreis im Monat', je: 'Kilowattstunde', viele: 'Kilowattstunden', nom: 'Kilowattstunden', e: 'kWh', zeit: 'Ein Monat mit', g: [8, 9.5, 12, 14], p: [0.3, 0.32, 0.35, 0.4], x: [150, 200, 250, 300] },
  { was: 'Ein Carsharing-Angebot', fest: 'Monatsgebühr', je: 'Kilometer', viele: 'Kilometern', nom: 'Kilometer', e: 'km', zeit: 'Ein Monat mit', g: [5, 9, 10, 15], p: [0.25, 0.3, 0.35, 0.4], x: [40, 80, 120, 200] },
  { was: 'Ein Kletterverein', fest: 'Monatsbeitrag', je: 'Hallenbesuch', viele: 'Besuchen', nom: 'Besuche', e: 'Besuche', zeit: 'Ein Monat mit', g: [6, 8, 10], p: [2.5, 3, 3.5], x: [4, 6, 8, 12] },
];
function tarif(stufe) {
  const K = wahl(TARIFE), g = wahl(K.g), p = wahl(K.p), x1 = wahl(K.x), f = (x) => g + p * x;
  const text = `${K.was} kostet ${zk(g)} € ${K.fest} und ${zk(p)} € pro ${K.je}.`;
  const fn = term('K', 'x', p, g, `Stelle einen Term für die monatlichen Kosten \\(K(x)\\) in € bei \\(x\\) ${K.viele} auf.`, ['Fester Betrag plus Preis pro Einheit mal Anzahl.']);
  const kosten = wert('K', x1, f, '\\text{ €}', `${K.zeit} ${x1} ${K.viele}: Wie viel kostet er?`, 'Kosten');
  const grafik = kontextGrafik({ funktionen: [f], x: [0, 2 * x1], y: [0, f(2 * x1)] });
  if (stufe === 'leicht') return { text, teile: [fn, kosten], grafik };
  if (stufe === 'mittel') {
    const n = x1 + wahl([10, 20, 30]) / (x1 < 20 ? 10 : 1), betrag = Math.ceil(f(n)), xz = (betrag - g) / p, ganz = Math.floor(xz + 1e-9);
    return { text, teile: [fn, kosten,
      Z({ titel: 'Menge bei festem Betrag', frage: `Wie viele ${K.nom} sind für ${betrag} € höchstens möglich? (ganze Zahl)`, felder: [{ label: 'x =', soll: ganz }], tipps: [`\\(${lin(p, g)} = ${betrag}\\)`, 'Nach \\(x\\) auflösen und abrunden.'], loesung: `\\(x = \\dfrac{${betrag} - ${zt(g)}}{${zt(p)}} \\approx ${zt(xz)}\\), also höchstens ${ganz}` }),
    ], grafik };
  }
  // schwer: zweiter Tarif, Gleichstand bei einer glatten Menge
  const xs = wahl(K.x), p2 = +(p * wahl([0.4, 0.5, 0.6])).toFixed(2), g2 = +(g + (p - p2) * xs).toFixed(2), f2 = (x) => g2 + p2 * x;
  const d = xs < 20 ? wahl([2, 3]) : wahl([10, 20]), viel = xs + (Math.random() < 0.5 ? d : -d), zweit = viel > xs;
  return { text: `${text} Ein zweiter Anbieter verlangt ${zk(g2)} € ${K.fest} und ${zk(p2)} € pro ${K.je}.`, teile: [
    fn,
    term('L', 'x', p2, g2, 'Stelle den Term \\(L(x)\\) für den zweiten Anbieter auf.', ['Wie beim ersten Anbieter: fester Betrag plus Preis mal Anzahl.']),
    Z({ titel: 'Gleiche Kosten', frage: 'Bei welchem \\(x\\) kosten beide Angebote gleich viel?', felder: [{ label: 'x =', soll: xs }], tipps: ['Setze \\(K(x) = L(x)\\).', 'Bringe die \\(x\\)-Glieder auf eine Seite.'], loesung: `\\(${lin(p, g)} = ${lin(p2, g2)} \\Rightarrow ${lin(+(p - p2).toFixed(2), 0)} = ${zt(g2 - g)} \\Rightarrow x = ${xs}\\)` }),
    A({ titel: 'Entscheiden', frage: `Welches Angebot ist bei \\(x = ${viel}\\) günstiger?`, optionen: [{ id: '1', text: 'das erste' }, { id: '2', text: 'das zweite' }, { id: 'g', text: 'beide kosten gleich viel' }], soll: zweit ? '2' : '1', tipps: ['Welches Angebot hat den kleineren Preis pro Einheit?', 'Setze den Wert in beide Terme ein.'], loesung: `\\(K(${viel}) = ${zt(f(viel))}\\), \\(L(${viel}) = ${zt(f2(viel))}\\): ${zweit ? 'das zweite' : 'das erste'}.` }),
  ], grafik: kontextGrafik({ funktionen: [f, f2], x: [0, 2 * xs], y: [0, f(2 * xs)] }) };
}

// ---------- gleichmäßig abnehmen ----------
const ABBRENNEN = [
  { was: 'Eine Kerze', nom: 'die Kerze', art: 'hoch', brennt: 'brennt gleichmäßig ab', zeit: 'Stunde', z: 'h', zs: 'Stunden', h0: [20, 24, 30], v: [0.8, 1.2, 1.5, 2], leer: 'Nach wie vielen Stunden ist die Kerze abgebrannt?' },
  { was: 'Ein Räucherstäbchen', nom: 'das Räucherstäbchen', art: 'lang', brennt: 'brennt gleichmäßig ab', zeit: 'Minute', z: 'min', zs: 'Minuten', h0: [18, 24, 27], v: [0.3, 0.4, 0.5, 0.6], leer: 'Nach wie vielen Minuten ist es abgebrannt?' },
  { was: 'Ein Eiszapfen', nom: 'der Eiszapfen', art: 'lang', brennt: 'schmilzt in der Sonne gleichmäßig', zeit: 'Stunde', z: 'h', zs: 'Stunden', h0: [30, 36, 45], v: [2.5, 3, 4, 5], leer: 'Nach wie vielen Stunden ist er ganz geschmolzen?' },
];
function kerze(stufe) {
  const K = wahl(ABBRENNEN), v = wahl(K.v), h0 = wahl(K.h0), h = (t) => h0 - v * t;
  const dauer = h0 / v, t1 = zufall(2, Math.floor(dauer) - 2);
  const fn = term('h', 't', -v, h0, `Gib die ${K.art === 'hoch' ? 'Höhe' : 'Länge'} \\(h(t)\\) in cm nach \\(t\\) ${K.zs} an.`, ['Anfangswert minus Abnahme pro Zeit mal Zeit.'], vonStart(h0, -v, 't'));
  const ende = Z({ titel: 'Dauer', frage: `${K.leer}${Number.isInteger(dauer) ? '' : ' (zwei Nachkommastellen)'}`, felder: [{ label: Number.isInteger(dauer) ? 't =' : 't \\approx', soll: dauer, nach: `\\text{ ${K.z}}` }], tipps: ['Am Ende ist \\(h(t) = 0\\).', 'Löse die Gleichung nach \\(t\\) auf.'], loesung: `\\(0 = ${vonStart(h0, -v, 't')} \\Rightarrow t = \\dfrac{${h0}}{${zt(v)}} ${Number.isInteger(dauer) ? '=' : '\\approx'} ${zt(dauer)}\\)` });
  const grafik = kontextGrafik({ funktionen: [h], x: [0, dauer], y: [0, h0] });
  if (stufe !== 'schwer') {
    const text = `${K.was}, anfangs ${h0} cm ${K.art}, ${K.brennt}: pro ${K.zeit} um ${zk(v)} cm.`;
    const w = wert('h', t1, h, '\\text{ cm}', `Wie ${K.art} ist ${K.nom} nach ${t1} ${K.zs}?`, K.art === 'hoch' ? 'Höhe' : 'Länge');
    return { text, teile: stufe === 'leicht' ? [fn, w] : [fn, w, ende], grafik };
  }
  const t2 = t1 + zufall(1, 2);
  return { text: `${K.was} ${K.brennt}. Nach ${t1} ${K.zs} misst man ${zk(h(t1))} cm, nach ${t2} ${K.zs} noch ${zk(h(t2))} cm.`, teile: [
    Z({ titel: 'Abnahme', frage: `Um wie viele cm nimmt die ${K.art === 'hoch' ? 'Höhe' : 'Länge'} pro ${K.zeit} ab?`, felder: [{ label: '\\text{Abnahme} =', soll: v, nach: '\\text{ cm}' }], tipps: ['Wie viel fehlt zwischen den beiden Messungen?', 'Teile durch die vergangene Zeit.'], loesung: `\\(\\dfrac{${zt(h(t1))} - ${zt(h(t2))}}{${t2} - ${t1}} = ${zt(v)}\\)` }),
    Z({ titel: 'Anfang', frage: `Wie ${K.art} war ${K.nom} zu Beginn?`, felder: [{ label: 'h(0) =', soll: h0, nach: '\\text{ cm}' }], tipps: ['Rechne von der ersten Messung aus zurück.'], loesung: `\\(h(0) = ${zt(h(t1))} + ${t1} \\cdot ${zt(v)} = ${h0}\\)` }),
    fn, ende,
  ], grafik };
}

// ---------- füllen und leeren ----------
const BECKEN = [
  { was: 'In einem Schwimmbecken', V: 'Das Becken', q: [15, 20, 25, 40], v0: [200, 500, 800] },
  { was: 'In einer Regentonne', V: 'Die Tonne', q: [2, 3, 4, 5], v0: [30, 40, 60] },
  { was: 'In einem Aquarium', V: 'Das Aquarium', q: [6, 8, 10, 12], v0: [50, 80, 120] },
];
function tank(stufe) {
  const K = wahl(BECKEN), q = wahl(K.q), v0 = wahl(K.v0), dauer = zufall(12, 36);
  const voll = v0 + q * dauer;
  if (stufe === 'schwer') {
    // ein Behälter wird voller, ein anderer leerer
    const q2 = wahl([1, 2, 3]) * q, ts = zufall(5, 20), w0 = v0 + (q + q2) * ts, f = (t) => v0 + q * t, g = (t) => w0 - q2 * t;
    return { text: `${K.was} sind ${v0} Liter Wasser, pro Minute fließen ${q} Liter hinzu. In einem zweiten Behälter sind ${w0} Liter, er verliert pro Minute ${q2} Liter.`, teile: [
      term('W', 't', q, v0, 'Gib die Wassermenge \\(W(t)\\) im ersten Behälter nach \\(t\\) Minuten an.', ['Anfangsmenge plus Zufluss mal Zeit.']),
      term('R', 't', -q2, w0, 'Gib die Menge \\(R(t)\\) im zweiten Behälter an.', ['Hier wird etwas abgezogen.'], vonStart(w0, -q2, 't')),
      Z({ titel: 'Gleich viel', frage: 'Nach wie vielen Minuten ist in beiden gleich viel Wasser?', felder: [{ label: 't =', soll: ts, nach: '\\text{ min}' }], tipps: ['Setze \\(W(t) = R(t)\\).'], loesung: `\\(${lin(q, v0, 't')} = ${vonStart(w0, -q2, 't')} \\Rightarrow ${q + q2}\\,t = ${w0 - v0} \\Rightarrow t = ${ts}\\)` }),
      Z({ titel: 'Leer', frage: 'Nach wie vielen Minuten ist der zweite Behälter leer? (zwei Nachkommastellen, falls nötig)', felder: [{ label: 't =', soll: w0 / q2, nach: '\\text{ min}' }], tipps: ['\\(R(t) = 0\\)'], loesung: `\\(t = \\dfrac{${w0}}{${q2}} ${Number.isInteger(+(w0 / q2).toFixed(2)) || Number.isInteger(w0 * 100 / q2) ? '=' : '\\approx'} ${zt(w0 / q2)}\\)` }),
    ], grafik: kontextGrafik({ funktionen: [f, g], x: [0, w0 / q2], y: [0, Math.max(w0, f(w0 / q2))] }) };
  }
  const leeren = Math.random() < 0.5;
  const start = leeren ? voll : v0, m = leeren ? -q : q, f = (t) => start + m * t, t1 = zufall(3, 10);
  const text = leeren ? `${K.was} sind ${start} Liter Wasser. Beim Abpumpen fließen pro Minute ${q} Liter ab.` : `${K.was} sind ${v0} Liter Wasser. Pro Minute werden ${q} Liter nachgefüllt. ${K.V} fasst ${voll} Liter.`;
  const fn = term('W', 't', m, start, 'Gib die Wassermenge \\(W(t)\\) in Litern nach \\(t\\) Minuten an.', ['Anfangsmenge und Änderung pro Minute.', leeren ? 'Beim Abpumpen wird abgezogen.' : 'Beim Nachfüllen wird addiert.'], leeren ? vonStart(start, m, 't') : undefined);
  const grafik = kontextGrafik({ funktionen: [f], x: [0, leeren ? start / q : dauer], y: [0, leeren ? start : voll] });
  if (stufe === 'leicht') return { text, teile: [fn, wert('W', t1, f, '\\text{ l}', `Wie viel Wasser ist es nach ${t1} Minuten?`, 'Menge')], grafik };
  const ziel = leeren ? v0 : voll, t = (ziel - start) / m;
  return { text, teile: [fn,
    Z({ titel: leeren ? 'Restmenge erreicht' : 'Füllzeit', frage: leeren ? `Nach wie vielen Minuten sind noch ${ziel} Liter übrig?` : `Nach wie vielen Minuten ist ${K.V.charAt(0).toLowerCase() + K.V.slice(1)} voll?`, felder: [{ label: 't =', soll: t, nach: '\\text{ min}' }], tipps: [`\\(W(t) = ${ziel}\\)`, 'Nach \\(t\\) auflösen.'], loesung: `\\(${leeren ? vonStart(start, m, 't') : lin(m, start, 't')} = ${ziel} \\Rightarrow t = ${zt(t)}\\)` }),
    Z({ titel: 'Steigung deuten', frage: `Um wie viele Liter ${leeren ? 'nimmt die Menge in einer Viertelstunde ab' : 'nimmt die Menge in einer Viertelstunde zu'}?`, felder: [{ label: '\\text{Änderung} =', soll: 15 * q, nach: '\\text{ l}' }], tipps: ['Die Steigung gibt die Änderung pro Minute an.'], loesung: `\\(15 \\cdot ${q} = ${15 * q}\\)` }),
  ], grafik };
}

// ---------- Grundpreis und Preis je Einheit ----------
const DIENSTE = [
  { was: 'Eine Taxifahrt', uber: 'über', je: 'Kilometer', viele: 'km', fahrt: 'eine Fahrt', g: [3.5, 4, 4.5], p: [2, 2.2, 2.5], grund: 'Grundpreis', der: 'der Grundpreis', den: 'den Grundpreis' },
  { was: 'Ein Handwerkereinsatz', uber: 'mit', je: 'Arbeitsstunde', viele: 'Stunden', fahrt: 'ein Einsatz', g: [25, 30, 45], p: [42, 48, 56], grund: 'Anfahrtspauschale', der: 'die Anfahrtspauschale', den: 'die Anfahrtspauschale' },
  { was: 'Eine Bootsmiete', uber: 'für', je: 'Stunde', viele: 'Stunden', fahrt: 'eine Miete', g: [4, 5, 8], p: [6, 7.5, 9], grund: 'Grundgebühr', der: 'die Grundgebühr', den: 'die Grundgebühr' },
];
function taxi(stufe) {
  const K = wahl(DIENSTE), g = wahl(K.g), p = wahl(K.p), f = (x) => g + p * x;
  const x1 = zufall(2, 4), x2 = x1 + zufall(2, 6), x3 = x2 + zufall(1, 4);
  const grafik = kontextGrafik({ funktionen: [f], x: [0, x3 + 2], y: [0, f(x3 + 2)] });
  const fn = (tipps) => term('P', 'x', p, g, `Gib den Preis \\(P(x)\\) in € für \\(x\\) ${K.viele} an.`, tipps);
  if (stufe === 'leicht') {
    return { text: `${K.was}: ${K.der[0].toUpperCase() + K.der.slice(1)} beträgt ${zk(g)} €, dazu kommen ${zk(p)} € pro ${K.je}.`, teile: [fn(['Fester Betrag plus Preis mal Anzahl.']), wert('P', x2, f, '\\text{ €}', `Was kostet es bei ${x2} ${K.viele}?`, 'Preis'),
      Z({ titel: 'Rückwärts', frage: `Bezahlt werden ${zk(f(x3))} €. Für wie viele ${K.viele} war das?`, felder: [{ label: 'x =', soll: x3 }], tipps: [`Ziehe zuerst ${K.den} ab.`], loesung: `\\(x = \\dfrac{${zt(f(x3))} - ${zt(g)}}{${zt(p)}} = ${x3}\\)` })], grafik };
  }
  const punkte = `${K.was} ${K.uber} ${x1} ${K.viele} kostet ${zk(f(x1))} €, ${K.fahrt} ${K.uber} ${x2} ${K.viele} kostet ${zk(f(x2))} €. Der Preis hängt linear von der Anzahl ab.`;
  const mS = Z({ titel: 'Preis je Einheit', frage: `Wie viel kostet jede weitere Einheit (${K.je})?`, felder: [{ label: 'm =', soll: p, nach: '\\text{ €}' }], tipps: ['Steigung aus zwei Punkten: \\(m = \\frac{\\Delta y}{\\Delta x}\\).'], loesung: `\\(m = \\dfrac{${zt(f(x2))} - ${zt(f(x1))}}{${x2} - ${x1}} = ${zt(p)}\\)` });
  const nS = Z({ titel: K.grund, frage: `Wie hoch ist ${K.der}?`, felder: [{ label: 'n =', soll: g, nach: '\\text{ €}' }], tipps: ['Setze einen Punkt in \\(y = mx + n\\) ein.'], loesung: `\\(n = ${zt(f(x1))} - ${zt(p)} \\cdot ${x1} = ${zt(g)}\\)` });
  if (stufe === 'mittel') return { text: punkte, teile: [mS, nS, fn(['\\(P(x) = mx + n\\)'])], grafik };
  // schwer: Vergleich mit einem Angebot ohne festen Anteil
  const xs = wahl([4, 5, 8, 10].filter((n) => Math.abs(g * 100 / n - Math.round(g * 100 / n)) < 1e-9)), p2 = +(p + g / xs).toFixed(4), f2 = (x) => p2 * x;
  return { text: `${punkte} Ein zweiter Anbieter verlangt keinen festen Betrag, dafür ${zk(p2)} € pro ${K.je}.`, teile: [mS, nS, fn(['\\(P(x) = mx + n\\)']),
    Z({ titel: 'Vergleich', frage: 'Bei welcher Anzahl \\(x\\) kosten beide Anbieter gleich viel?', felder: [{ label: 'x =', soll: xs }], tipps: [`Der zweite Anbieter: \\(Q(x) = ${zt(p2)}x\\).`, 'Setze \\(P(x) = Q(x)\\).'], loesung: `\\(${lin(p, g)} = ${zt(p2)}x \\Rightarrow ${zt(g)} = ${lin(+(p2 - p).toFixed(4), 0)} \\Rightarrow x = ${xs}\\)` }),
  ], grafik: kontextGrafik({ funktionen: [f, f2], x: [0, 2 * xs], y: [0, f2(2 * xs)] }) };
}

const VORLAGEN = { leicht: [() => kerze('leicht'), () => tank('leicht'), () => tarif('leicht'), () => taxi('leicht')], mittel: [() => taxi('mittel'), () => tarif('mittel'), () => tank('mittel'), () => kerze('mittel')], schwer: [() => tarif('schwer'), () => taxi('schwer'), () => kerze('schwer'), () => tank('schwer')] };
const KARTE = artenAusKarte([{ id: 'tarif', titel: 'Tarife vergleichen', g: tarif }, { id: 'kerze', titel: 'Abbrennen und Schmelzen', g: kerze }, { id: 'tank', titel: 'Tank füllen und leeren', g: tank }, { id: 'taxi', titel: 'Grundpreis und Preis je Einheit', g: taxi }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;

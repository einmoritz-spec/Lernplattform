// Baut die zehn Fälle der Kampagne (NACHT.md) und schreibt sie nach js/nacht-faelle.js.
// Aufruf: node krimi/tools/nacht_bauen.js            ergänzt, was fehlt
//         node krimi/tools/nacht_bauen.js nacht4     würfelt diesen Fall neu (nacht1 und nacht9 immer zusammen)
// Die Pläne sind von Hand gezeichnet. Gewürfelt werden Aufstellung und Hinweise, und zwar nur so, dass sie zur Geschichte passen:
// Alma steht direkt neben dem Ding, das danach fehlt, und der Raum mit dem Gesuchten ist der, den die Geschichte braucht.
// Danach: node krimi/tools/nacht_test.js
const fs = require('fs'), path = require('path'), Krimi = require('../js/zeichnen.js'), Leute = require('../js/leute.js'); require('../js/nacht-vorrat.js');
const Kern = require('../js/kern.js'), Tipps = require('../js/tipps.js'), { loesungen } = require('./loeser.js'), P = require('../../grundschule/js/blatt/krimi-pruefen.js'), V = require('../../grundschule/js/blatt/krimi-vorlagen.js');
const DATEI = process.env.ZIEL || path.join(__dirname, '../js/nacht-faelle.js'), alt = fs.existsSync(DATEI) ? require(DATEI) : [], neu = process.argv.slice(2), nur = process.env.NUR;   // NUR=nacht4 ZIEL=/tmp/x.js: nur diesen Fall, in eine andere Datei
const misch = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const raum = (z) => { const [name, i, boden, ton, tapete] = z.split('|'); return { name, in: i, boden, ton, ...(tapete ? { tapete } : { aussen: 1 }) }; };
const ORT = { U: raum('Uhrwerk|beim Uhrwerk|dielen|#8a6a3f|#d9b070'), G: raum('Glockenstube|in der Glockenstube|holz|#7a6a9a|#a9a0d0'), T: raum('Turmstube|in der Turmstube|teppichboden|#8f5f78|#e0b0b8'), S: raum('Treppenhaus|im Treppenhaus|hof|#5f7a94|#a8bcd0') };

const PLAENE = {
  nacht2: { karte: ['BBBMM', 'BBBMM', 'BBMMM', 'PPSSS', 'PPSSS'], n: 5, stufe: 2, fein: 1, personen: ['alma', 'berta', 'caruso', 'dario'], taeter: 'dario', wo: 'SMP', neben: 'backofen', ding: 'sternkarte', fest: { caruso: [['mit', 'alma']] }, welt: 'stadt',
    raeume: { B: raum('Bäckerei|in der Bäckerei|kacheln|#c98a4e|#ffd9a0'), M: raum('Marktplatz|auf dem Marktplatz|kopfstein|#7f7396'), P: raum('Post|in der Post|dielen|#b8863c|#ffe08f'), S: raum('Straße|auf der Straße|asphalt|#5f6388') },
    dinge: [['backofen', 0, 0], ['brotregal', 2, 0], ['kakaowagen', 0, 2], ['cafestuhl', 2, 1], ['stadtbrunnen', 3, 1], ['bank1', 4, 0], ['strassenlaterne', 4, 2], ['stadtpost', 0, 3], ['paketkarre', 1, 4], ['zebrastreifen', 2, 4], ['tretroller', 4, 4]] },
  nacht3: { karte: ['BBBBSS', 'BBBBSS', 'BBZZSS', 'ZZZZKK', 'ZZZZKK', 'ZZZKKK'], n: 6, stufe: 2, fein: 1, personen: ['alma', 'bruno', 'carla', 'doris', 'elif'], taeter: 'elif', wo: 'K', neben: 'schminktisch', ding: 'samtkasten', welt: 'theater',
    raeume: { B: raum('Bühne|auf der Bühne|buehnenbretter|#d9a066|#8d63c4'), Z: raum('Zuschauerraum|im Zuschauerraum|theaterteppich|#a85060|#d98a80'), S: raum('Schminkraum|im Schminkraum|kacheln|#e09aa8|#f7c6d2'), K: raum('Garderobe 13|in der Garderobe 13|teppichboden|#7a68b0|#b9a8e4') },
    dinge: [['vorhang', 0, 0], ['pappmond', 3, 0], ['scheinwerfer', 0, 2], ['souffleurkasten', 2, 1], ['schminktisch', 5, 0], ['regiestuhl', 4, 1], ['theatersessel', 3, 3], ['theatersessel', 1, 4], ['theatersessel', 0, 5], ['kakaowagen', 2, 5], ['kostuempuppe', 4, 3], ['drachenkostuem', 5, 4], ['garderobe', 4, 4], ['hocker', 5, 5]] },
  nacht4: { karte: ['RRRKKK', 'RRRKKK', 'RRNNKK', 'SSNNKK', 'SSNNNN', 'SSSNNN'], n: 6, stufe: 2, fein: 2, personen: ['alma', 'bruno', 'caruso', 'dario', 'esra'], taeter: 'caruso', wo: 'K', neben: 'lukas', ding: 'zauberer', welt: 'rummel',
    raeume: { R: raum('Riesenrad|beim Riesenrad|festwiese|#5f8f6a'), K: raum('Karussell|beim Karussell|stahlplatten|#c0708a'), N: raum('Naschgasse|in der Naschgasse|hof|#b08470'), S: raum('Spielbuden|bei den Spielbuden|festwiese|#a89a50') },
    dinge: [['riesenradgondel', 0, 0], ['ballonstand', 2, 0], ['riesenradgondel', 1, 2], ['karussellpferd', 4, 0], ['drehtasse', 3, 1], ['leuchtstern', 5, 0], ['karussellpferd', 5, 3], ['zuckerwattestand', 3, 2], ['popcorn', 2, 4], ['bank1', 4, 5], ['herzstaender', 5, 4], ['lukas', 0, 3], ['strohballen', 1, 4], ['kakaowagen', 2, 5]] },
  nacht5: { karte: ['LLLBBB', 'LLLBBB', 'LLBBBB', 'GGGBBB', 'GGGAAA', 'GGAAAA'], n: 6, stufe: 2, fein: 3, personen: ['alma', 'berta', 'carla', 'doris', 'emil'], taeter: 'carla', wo: 'B', neben: 'dampflok', ding: 'zauberer', welt: 'bahn',
    raeume: { L: raum('Lokschuppen|im Lokschuppen|gleise|#7a6a70|#c98f74'), B: raum('Bahnsteig|auf dem Bahnsteig|bahnsteig|#8a80a0'), G: raum('Gepäckraum|im Gepäckraum|dielen|#a07a4c|#c9b08a'), A: raum('Abstellgleis|auf dem Abstellgleis|gleise|#6f7388') },
    dinge: [['dampflok', 0, 0], ['fass', 2, 1], ['kakaowagen', 0, 2], ['wartebank', 4, 0], ['bahnhofsuhr', 3, 1], ['reisekoffer', 5, 2], ['fahrkartenautomat', 2, 2], ['reisekoffer', 0, 3], ['gepaeckwagen', 2, 3], ['regal', 0, 5], ['prellbock', 5, 4], ['draisine', 2, 5], ['signal', 3, 4]] },
  nacht6: { karte: ['GGGAAA', 'GGGAAA', 'SSSSSS', 'SSSSSS', 'WWWWWW', 'WWWWWW'], n: 6, stufe: 3, fein: 0, personen: ['alma', 'bruno', 'caruso', 'dario', 'edda'], taeter: 'edda', wo: 'W', neben: 'gepaeckwaage', ding: 'zauberer', welt: 'bahn',
    raeume: { A: raum('Abteilwagen|im Abteilwagen|teppichboden|#8c4a5c|#e0b070'), S: raum('Speisewagen|im Speisewagen|holz|#b5652f|#d98f7a'), G: raum('Gepäckwagen|im Gepäckwagen|dielen|#8a7a5c|#c9b08a'), W: raum('Schlafwagen|im Schlafwagen|teppichboden|#4a5a98|#9fb0dc') },
    dinge: [['gepaeckwaage', 0, 0], ['kakaowagen', 2, 0], ['kiste', 1, 1], ['abteilsitz', 3, 0], ['abteilsitz', 5, 1], ['stehlampe', 5, 0], ['reisekoffer', 3, 1], ['speisetisch', 1, 2], ['stuhl', 0, 2], ['speisetisch', 4, 2], ['stuhl', 5, 3], ['hocker', 2, 3], ['schlafwagenbett', 0, 4], ['waschbecken', 3, 4], ['schlafwagenbett', 4, 5], ['teppich', 2, 5], ['reisekoffer', 5, 4]] },
  nacht8: { karte: ['LLLLKKK', 'LLLLKKK', 'LLLLKKK', 'MMMLLKK', 'MMMSSSS', 'MMMSSSS', 'MMMSSSS'], n: 7, stufe: 3, fein: 0, personen: ['alma', 'berta', 'caruso', 'doris', 'edda', 'fred'], taeter: 'edda', wo: 'M', neben: 'lesetisch', ding: 'altesfoto', schilder: 1, welt: 'museum',
    raeume: { L: raum('Lesesaal|im Lesesaal|holz|#9a6a4a|#c9a070'), K: raum('Kartenraum|im Kartenraum|teppichboden|#5f7fa0|#a9c4dc'), M: raum('Magazin|im Magazin|steinplatten|#6f7488|#a8a8c0'), S: raum('Stadtgeschichte|bei der Stadtgeschichte|mosaik|#8a6a90|#d0a8c8') },
    dinge: [['regal', 0, 0], ['lesetisch', 2, 0], ['sessel', 3, 1], ['kakaowagen', 0, 2], ['stuhl', 2, 2], ['teppich', 1, 1], ['globus', 4, 0], ['kartenstaender', 6, 0], ['hocker', 5, 1], ['sessel', 6, 3], ['karteischrank', 0, 3], ['karteischrank', 2, 3], ['leiter', 1, 4], ['kiste', 0, 6], ['buecherstapel', 2, 5], ['ruestung', 6, 4], ['vitrine', 3, 5], ['standuhr', 5, 4], ['bank', 5, 6]] },
  nacht10: { karte: ['GGGGUUUU', 'GGGGUUUU', 'GGGGUUUU', 'TTTTTSSS', 'TTTTTSSS', 'PPPPPSSS', 'PPPPPPPP', 'PPPPPPPP'], n: 8, stufe: 3, fein: 0, personen: ['alma', 'bartolo', 'conrad', 'dario', 'edda', 'fred', 'goldi'], taeter: 'alma', wo: 'U', ding: 'zahnrad', welt: 'laternaumorgen', jetzt: 1,
    raeume: { ...ORT, P: raum('Marktplatz|auf dem Marktplatz|kopfstein|#c08a70') },
    loesung: { bartolo: [2, 1], edda: [5, 3], dario: [3, 4], conrad: [7, 5], '?': [4, 0], alma: [6, 2], goldi: [0, 6], fred: [1, 7] }, fest: { dario: [['auf', 'kurbel']] },
    dinge: [['uhrwerk', 5, 0], ['zifferblatt', 7, 0], ['werkbank', 4, 2], ['hocker', 6, 2], ['turmglocke', 0, 0], ['glockenseil', 2, 1], ['pendel', 3, 0], ['hocker', 0, 2], ['farbeimer', 2, 3], ['turmbank', 0, 3], ['kurbel', 3, 4], ['teppich', 1, 4], ['wendeltreppe', 5, 3], ['kiste', 7, 3], ['hebel', 7, 5], ['kakaowagen', 0, 5], ['bank1', 1, 7], ['stadtbrunnen', 2, 6], ['strassenlaterne', 5, 6], ['stadtrad', 7, 7], ['baum', 4, 7]] }
};
const wer = (l) => Object.fromEntries(l.map((q) => [q, { n: Leute.L[q].n, r: Leute.L[q].r, b: q, k: Leute.L[q].r == 'Kind' ? 1 : 0 }])), key = String;
const reich = (f) => { const p = Kern.plan(P.plan ? { karte: f.karte, raeume: f.raeume, dinge: f.dinge } : f); return p; };
const imRaum = (f, k) => f.karte[k[1]][k[0]];
// Aufstellungen, die zur Geschichte passen
function stelle(d) {
  const p = reich(d), rn = (k) => p.raum[k], Q = [...d.personen, '?'].sort((a, b) => (b == '?' || b == d.taeter || b == 'alma') - (a == '?' || a == d.taeter || a == 'alma')), feld = {};
  for (const q of Q) feld[q] = p.frei.filter((k) => (q == '?' || q == d.taeter ? d.wo.includes(rn(k)) : true) && (q != 'alma' || !d.neben || p.neben(k, d.neben) && p.ding[k]?.art != d.neben));
  const geh = (i, l) => { if (i == Q.length) return l; const q = Q[i]; for (const k of misch(feld[q])) {
    const [x, y] = k.split(',').map(Number); if (Object.values(l).some(([u, v]) => u == x || v == y)) continue; const R = (o) => rn(key(l[o]));
    if (Object.keys(l).some((o) => (R(o) == rn(k)) && ((o == '?' && q != d.taeter) || (q == '?' && o != d.taeter)) || (o == '?' && q == d.taeter || q == '?' && o == d.taeter) && R(o) != rn(k))) continue;
    if (d.fest?.caruso && (q == 'caruso' && l.alma && R('alma') != rn(k) || q == 'alma' && l.caruso && R('caruso') != rn(k))) continue;
    const e = geh(i + 1, { ...l, [q]: [x, y] }); if (e) return e; } return null; };
  const l = geh(0, {}); if (!l) throw Error('keine Aufstellung'); return l;
}
// Sagt ein Hinweis nichts, was der andere nicht schon sagt?
const doppelt = (g, H) => { const p = reich(g), S = (h) => p.frei.filter((k) => Kern.EINS[h[0]](p, k, ...h.slice(1))); return Object.values(H).some((l) => { const e = l.filter((h) => Kern.EINS[h[0]]).map(S); return e.length == 2 && [[0, 1], [1, 0]].some(([a, b]) => e[a].every((k) => e[b].includes(k))); }); };
function baue(id, d, zeit = 25000) {
  let best = null; const t0 = Date.now(), tueren = V.tuerenSetzen(d.karte);
  while (Date.now() - t0 < zeit) {
    const l = d.loesung || stelle(d), hin = Object.fromEntries(d.personen.map((q) => [q, (d.fest?.[q] || []).map((h) => ({ h }))])); if (d.neben) hin.alma.push({ h: ['neben', d.neben] });
    const f = { karte: d.karte, raeume: d.raeume, dinge: d.dinge, personen: d.personen, wer: wer(d.personen), hinweise: hin, spuren: [], schilder: !!d.schilder, loesung: l, der: 'x' }, e = P.ergaenze(f, d.stufe, { fein: d.fein || 2, behalten: true, zeit: d.stufe < 3 ? 400 : 1200 }); if (!e) continue;
    const h = d.personen.flatMap((q) => e.hinweise[q].map((x) => x.h)), je = d.personen.map((q) => e.hinweise[q].length); if (Math.max(...je) > 2 || Math.min(...je) < 1 || e.stufe > d.stufe || doppelt(d, Object.fromEntries(d.personen.map((q) => [q, e.hinweise[q].map((x) => x.h)])))) continue; if (h.some((x) => /^(reihen|spalten)$/.test(x[0]) && Math.abs(x[2]) > 2)) continue;
    const g = { ...f, hinweise: e.hinweise }, W = P.weg(g); if (!W.fertig || W.zuletzt != '?') continue;
    const note = new Set(h.map((x) => x[0])).size * 1.2 - h.filter((x) => /^(reihe|spalte)$/.test(x[0])).length * .9 - h.length * .4 - (h.length - new Set(h.map(String)).size) - Math.abs(e.stufe * 3 + (e.fein || 2) - d.stufe * 3 - (d.fein || 2)) * 2 - h.filter((x) => x[1] == 'kakaowagen').length * 2;
    if (!best || note > best.note) best = { note, stufe: e.stufe, fein: e.fein, l, hinweise: Object.fromEntries(d.personen.map((q) => [q, e.hinweise[q].map((x) => x.h)])), schilder: d.schilder && P.zahlen(g) };
  }
  if (!best) return null;
  return { id, stufe: best.stufe, fein: best.fein, welt: d.welt, ding: d.ding, taeter: d.taeter, ...(d.jetzt ? { jetzt: 1 } : {}), karte: d.karte, raeume: d.raeume, tueren, fenster: [], dinge: d.dinge, personen: d.personen, hinweise: best.hinweise, spuren: [], ...(d.schilder ? { schilder: best.schilder } : {}), loesung: best.l };
}

/* Fall 1 und 9: ein Plan, zwei Lösungen. Die Aussagen von Bartolo, Conrad und Dario gelten in beiden, nur Almas ändert sich */
function zwilling(zeit = 50000) {
  const karte = ['GGUUU', 'GGUUU', 'GGGUU', 'TTTSS', 'TTTSS'], personen = ['alma', 'bartolo', 'conrad', 'dario'], Q = [...personen, '?'], t0 = Date.now(); let best = null;
  while (Date.now() - t0 < zeit) {
    const fest = [['turmglocke', 0, 0], ['uhrwerk', 2, 0], ['farbeimer', 2, 3], ['turmbank', 0, 3]], frei = misch(['1,0', '4,0', '0,1', '1,1', '2,1', '3,1', '4,1', '0,2', '1,2', '2,2', '3,2', '4,2', '3,3', '4,3', '0,4', '1,4', '2,4', '3,4', '4,4']), dinge = [...fest], nimm = (n, rs) => { const i = frei.findIndex((k) => rs.includes(karte[k[2]][k[0]])); if (i >= 0) { const [k] = frei.splice(i, 1); dinge.push([n, +k[0], +k[2]]); } };
    nimm('kakaowagen', 'TS'); nimm('wendeltreppe', 'S'); nimm('glockenseil', 'G'); nimm('zifferblatt', 'U'); nimm('pendel', 'GS'); nimm('kiste', 'S'); nimm('hocker', 'U'); nimm('hocker', 'GTS');
    const f = { karte, raeume: ORT, dinge }, p = Kern.plan({ ...f }), L = [];
    for (let t = 0; t < 1500; t++) { const s = misch([0, 1, 2, 3, 4]), k = s.map((x, y) => [x, y]); if (k.every((q) => p.frei.includes(key(q)))) L.push(Object.fromEntries(misch(Q).map((q, i) => [q, k[i]]))); }
    const R = (l, q) => karte[l[q][1]][l[q][0]], allein = (l, w) => R(l, '?') == 'U' && personen.every((q) => (R(l, q) == 'U') == (q == w)), E = L.filter((l) => allein(l, 'bartolo') && p.ding[key(l.alma)]?.art == 'bank'), Z = L.filter((l) => allein(l, 'alma') );
    for (const a of misch(E).slice(0, 12)) for (const b of misch(Z.filter((z) => key(z['?']) == key(a['?']))).slice(0, 25)) {
      const F = (l) => ({ ...f, personen, wer: wer(personen), loesung: l, spuren: [] }), gut = /^(in|in2|auf|neben|nichtin|mit|ohne|links|rechts|oben|unten)$/, beide = Object.fromEntries(['bartolo', 'conrad', 'dario'].map((q) => { const w = new Set(P.wahre(F(b), q).map((h) => JSON.stringify(h))); return [q, P.wahre(F(a), q).filter((h) => gut.test(h[0]) && w.has(JSON.stringify(h)) && h[1] != 'alma' && !(h[0] == 'in' && h[1] == 'U') && !(h[0] == 'nichtin' && q == 'bartolo'))]; })); if (Object.values(beide).some((l) => !l.length)) continue;
      const almaNeu = P.wahre(F(b), 'alma').filter((h) => /^(ohne|mit|links|rechts|oben|unten)$/.test(h[0]) && P.wahr(F(a), 'alma', h) === false || h[0] == 'neben' && h[1] == 'hocker'); if (!almaNeu.length) continue;
      for (let v = 0; v < 25; v++) {
        const H = Object.fromEntries(['bartolo', 'conrad', 'dario'].map((q) => [q, misch(beide[q]).slice(0, Math.random() < .7 ? 1 : 2)])); if (Object.values(H).some((l) => l.length == 2 && l[0][0] == l[1][0]) || doppelt(f, H)) continue;
        const eins = { karte, raeume: ORT, dinge, personen, hinweise: { alma: [['auf', 'bank']], ...H }, spuren: [], loesung: a }, l1 = loesungen(eins, 3); if (l1.length != 1 || key(l1[0].alma) != key(a.alma)) continue;
        const an = misch(almaNeu)[0], neun = { ...eins, hinweise: { alma: [an], ...H }, loesung: b }, l9 = loesungen(neun, 3); if (l9.length != 1) continue; if (Q.some((q) => l1[0][q] != key(a[q]) || l9[0][q] != key(b[q]))) continue;
        const w1 = P.weg({ ...F(a), hinweise: Object.fromEntries(personen.map((q) => [q, eins.hinweise[q].map((h) => ({ h }))])) }), w9 = P.weg({ ...F(b), hinweise: Object.fromEntries(personen.map((q) => [q, neun.hinweise[q].map((h) => ({ h }))])) }); if (!w1.fertig || !w9.fertig) continue;
        if ([eins, neun].some((g) => Tipps.weg(g).some((t) => t.geraten))) continue;
        const arten = new Set(Object.values(eins.hinweise).flat().map((h) => h[0])).size, zahl = Object.values(H).flat().length, weit = ['bartolo', 'conrad', 'dario'].filter((q) => key(a[q]) != key(b[q])).length;
        const note = -w1.stufe * 4 - Math.max(0, w9.stufe - 3) * 3 - zahl * .8 + arten + weit * 1.5 - (w1.zuletzt == '?' ? 0 : 2) - (w9.zuletzt == '?' ? 0 : 3) + (R(b, 'bartolo') != 'U' ? 1 : 0); if (!best || note > best.note) { best = { note, eins, neun, s1: w1, s9: w9 }; console.log('  Zwilling', note.toFixed(1), 'Stufen', w1.stufe, w9.stufe, JSON.stringify(eins.hinweise), JSON.stringify(an)); }
      }
    }
  }
  const tueren = V.tuerenSetzen(karte), k = (id, g, w, t) => ({ id, stufe: w.stufe, fein: w.fein, welt: id == 'nacht1' ? 'nacht' : 'nacht', ding: 'zahnrad', taeter: t, ...g, tueren, fenster: [] });
  return best && [k('nacht1', best.eins, best.s1, 'bartolo'), k('nacht9', best.neun, best.s9, 'alma')];
}

/* Fall 7: genau eine Aussage ist geflunkert, die von Conrad. Alle anderen stimmen */
function flunker(zeit = 40000) {
  const d = { karte: ['SSSSS', 'SSSSS', 'AAAKK', 'AAAKK', 'AAAKK'], personen: ['alma', 'bartolo', 'conrad', 'dario'], raeume: { S: PLAENE.nacht6.raeume.S, A: { ...PLAENE.nacht6.raeume.A, name: 'Abteil', in: 'im Abteil' }, K: raum('Küche|in der Küche|kacheln|#5f8f8a|#a9d8cc') },
    dinge: [['speisetisch', 1, 0], ['stuhl', 0, 1], ['kakaowagen', 4, 0], ['hocker', 3, 1], ['abteilsitz', 0, 2], ['reisekoffer', 1, 4], ['abteilsitz', 2, 3], ['stehlampe', 0, 4], ['herd', 4, 2], ['kiste', 3, 4], ['stuhl', 4, 4]] };
  const p = Kern.plan({ karte: d.karte, raeume: d.raeume, dinge: d.dinge }), Q = [...d.personen, '?'], t0 = Date.now(); let best = null;
  const alleEins = [...Object.keys(d.raeume).map((r) => ['in', r]), ...['stuhl', 'hocker', 'abteilsitz', 'reisekoffer'].map((x) => ['auf', x]), ...[...new Set(d.dinge.map((x) => x[0] == 'speisetisch' ? 'speisetisch' : x[0]))].map((x) => ['neben', x])];
  while (Date.now() - t0 < zeit) {
    const s = misch([0, 1, 2, 3, 4]), k = s.map((x, y) => [x, y]); if (!k.every((q) => p.frei.includes(key(q)))) continue; const l = Object.fromEntries(misch(Q).map((q, i) => [q, k[i]])), R = (q) => imRaum(d, l[q]);
    if (d.personen.some((q) => (R(q) == R('?')) != (q == 'conrad')) || !p.neben(key(l.alma), 'speisetisch')) continue;
    for (let v = 0; v < 30; v++) {
      const wahr = (q, w) => misch(alleEins.filter((h) => !!Kern.EINS[h[0]](p, key(l[q]), h[1]) == w))[0], h = { alma: [['neben', 'speisetisch']], bartolo: [wahr('bartolo', true)], conrad: [wahr('conrad', false)], dario: [wahr('dario', true)] }; if (Object.values(h).some((x) => !x[0])) continue;
      const g0 = { ...d, wer: wer(d.personen), loesung: l, spuren: [] }, sp = misch(d.personen.flatMap((q) => P.wahre(g0, q).filter((x) => /^(links|rechts|oben|unten|ohne|spalten|reihen|nichtin)$/.test(x[0]) && !(Math.abs(x[2]) > 2)).map((x) => [...x, q]))).slice(0, 1 + Math.floor(Math.random() * 2));
      const g = { karte: d.karte, raeume: d.raeume, dinge: d.dinge, personen: d.personen, hinweise: h, spuren: sp, luege: true, loesung: l }, L = loesungen(g); if (L.length != 1) continue; let t; try { t = Tipps.weg(g); } catch { continue; } if (t.length != 5 || t.some((x) => x.geraten || x.stufen.some((q) => q.text.replace(/<.?b>/g, '').length > 200))) continue;
      const note = -t.reduce((a, x) => a + x.aufwand, 0) - sp.length * 3 + new Set(Object.values(h).flat().map((x) => x[0])).size * 2; if (!best || note > best.note) { best = { note, g }; console.log('  Flunkern', note.toFixed(1), JSON.stringify(h), JSON.stringify(sp)); }
    }
  }
  return best && { id: 'nacht7', stufe: 4, welt: 'bahn', ding: 'wegzettel', taeter: 'conrad', ...best.g, tueren: V.tuerenSetzen(d.karte), fenster: [] };
}

const JS = (v) => JSON.stringify(v).replace(/"((?:[^"\\]|\\.)*)"/g, (g, t) => `'${t.replace(/\\"/g, '"').replace(/'/g, "\\'")}'`).replace(/'([A-Za-z]\w*)':/g, '$1:');
const erg = Object.fromEntries(alt.map((f) => [f.id, Object.fromEntries(Object.entries(f).filter(([k]) => k != 'nacht'))])), will = (id) => nur ? nur == id : !erg[id] || neu.includes(id);
const schreibe = () => fs.writeFileSync(DATEI, `// Die zehn Fälle der Kampagne. Geschrieben von krimi/tools/nacht_bauen.js, Titel und Texte stehen in nacht-texte.js.\nconst NACHT_FAELLE = [\n${Object.values(erg).sort((a, b) => a.id.slice(5) - b.id.slice(5)).map((f) => ` { ${Object.entries(f).map(([k, v]) => `${k}: ${JS(v)}`).join(',\n   ')} }`).join(',\n')}\n];\nif (typeof module != 'undefined') module.exports = NACHT_FAELLE;\n`);
if (will('nacht1') || will('nacht9')) { const z = zwilling(); if (z) { [erg.nacht1, erg.nacht9] = z; schreibe(); console.log('✓ nacht1 und nacht9'); } else console.log('✗ nacht1'); }
if (will('nacht7')) { const f = flunker(); if (f) { erg.nacht7 = f; schreibe(); console.log('✓ nacht7'); } else console.log('✗ nacht7'); }
for (const id in PLAENE) if (will(id)) { let f; try { f = baue(id, PLAENE[id]); } catch (e) { console.log(id, e.message); } if (f) { erg[id] = f; schreibe(); console.log('✓', id, f.stufe, f.fein, JSON.stringify(f.hinweise)); } else console.log('✗', id); }

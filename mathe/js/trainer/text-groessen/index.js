// Textaufgaben zu Größen: Zeitspannen, Fahrpläne, Einkauf und Rückgeld, gemischte Einheiten
import { zahlSchritt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { d, dt, geld, wahl, zufall, mischen, tabelleHtml, exaktSchritt } from '../bruchrechnen/teile.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const zs = exaktSchritt;
const zahl = (id, titel_, frage, soll, tipps, loesung, nach = '', extra = {}) => zs({ id, titel: titel_, frage, felder: [{ label: '=', soll, nach: nach ? `\\text{ ${nach}}` : '' }], tipps, loesung, ...extra });
const r = (v) => +v.toFixed(6);
const NAME = () => wahl(['Mira', 'Deniz', 'Luca', 'Ronja', 'Samuel', 'Zeynep']);
const uhr = (m) => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`;
const hm = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
const uhrzeit = (id, titel_, frage, t, tipps, loesung) => zs({ id, titel: titel_, frage, felder: [{ label: '\\text{Stunde} =', soll: Math.floor(t / 60) % 24 }, { label: '\\text{Minute} =', soll: t % 60 }], tipps, loesung });
const dauer = (id, titel_, frage, t, tipps, loesung) => zs({ id, titel: titel_, frage, felder: [{ label: '', soll: Math.floor(t / 60), nach: '\\text{ h}' }, { label: '', soll: t % 60, nach: '\\text{ min}' }], tipps, loesung });

// ---------- Zeitspannen ----------
function schultag(stufe) {
  const start = wahl([7 * 60 + 45, 7 * 60 + 50, 8 * 60, 8 * 60 + 5]), st = 45, p = wahl([5, 10]), gp = wahl([15, 20]);
  const basis = `Der Unterricht beginnt um ${uhr(start)} Uhr. Eine Stunde dauert ${st} Minuten.`;
  if (stufe === 'leicht') {
    const n = 2;
    return { text: `${basis} Nach der ersten Stunde sind ${p} Minuten Wechselpause, dann kommt die zweite Stunde.`, teile: [
      uhrzeit('a', 'Ende der ersten Stunde', 'Wann endet die erste Stunde?', start + st, ['Zähle 45 Minuten dazu.', 'Gehe zuerst bis zur vollen Stunde.'], `${uhr(start)} Uhr + 45 min = ${uhr(start + st)} Uhr`),
      uhrzeit('b', 'Ende der zweiten Stunde', 'Wann endet die zweite Stunde?', start + n * st + p, ['Erst die Pause, dann wieder 45 Minuten.'], `${uhr(start + st)} Uhr + ${p} min + 45 min = ${uhr(start + n * st + p)} Uhr`),
    ] };
  }
  const n = stufe === 'mittel' ? 4 : 6, pausen = stufe === 'mittel' ? p * 2 + gp : p * 3 + gp * 2, ende = start + n * st + pausen;
  const pausText = stufe === 'mittel' ? `Es gibt zwei Pausen zu ${p} Minuten und eine große Pause von ${gp} Minuten.` : `Es gibt drei Pausen zu ${p} Minuten und zwei große Pausen zu ${gp} Minuten.`;
  if (stufe === 'mittel') {
    return { text: `${basis} ${pausText}`, teile: [
      dauer('a', 'Unterricht und Pausen', `Wie lange dauern ${n} Stunden und alle Pausen zusammen?`, ende - start, ['Rechne die Stunden und die Pausen getrennt.', `\\(${n} \\cdot 45 = ${n * st}\\) Minuten Unterricht`], `${n * st} min + ${pausen} min = ${hm(ende - start)}`),
      uhrzeit('b', 'Schulschluss', `Wann ist nach der ${n}. Stunde Schluss?`, ende, ['Zähle die Gesamtdauer zum Beginn dazu.'], `${uhr(start)} Uhr + ${hm(ende - start)} = ${uhr(ende)} Uhr`),
    ] };
  }
  const weg = zufall(12, 35), wochen = 5;
  return { text: `${basis} ${pausText} Nach ${n} Stunden ist Schluss. Für den Heimweg braucht man ${weg} Minuten.`, teile: [
    uhrzeit('a', 'Zu Hause', 'Wann ist man zu Hause?', ende + weg, ['Bestimme zuerst den Schulschluss.', `Unterricht und Pausen dauern ${hm(ende - start)}.`], `${uhr(start)} Uhr + ${hm(ende - start)} + ${weg} min = ${uhr(ende + weg)} Uhr`),
    dauer('b', 'Heimwege in der Woche', `Wie lange ist man in ${wochen} Tagen insgesamt auf dem Heimweg?`, weg * wochen, ['Nimm den Weg mal die Anzahl der Tage.', '60 Minuten sind 1 Stunde.'], `${wochen} · ${weg} min = ${hm(weg * wochen)}`),
  ] };
}
function backen(stufe) {
  const was = wahl(['Ein Hefezopf', 'Ein Brot', 'Eine Lasagne']), vor = wahl([20, 25, 35]), ruh = wahl([30, 45, 50]), back = wahl([35, 40, 55]);
  const ganz = vor + ruh + back, essen = zufall(12, 18) * 60 + wahl([0, 15, 30]);
  const ablauf = `${was}: ${vor} Minuten Vorbereitung, ${ruh} Minuten Ruhezeit und ${back} Minuten im Ofen.`;
  if (stufe === 'leicht') {
    const s = zufall(9, 15) * 60 + wahl([0, 10, 20]);
    return { text: `${ablauf} Die Arbeit beginnt um ${uhr(s)} Uhr.`, teile: [
      uhrzeit('a', 'Vorbereitung fertig', 'Wann ist die Vorbereitung fertig?', s + vor, ['Zähle die Vorbereitungszeit dazu.'], `${uhr(s)} Uhr + ${vor} min = ${uhr(s + vor)} Uhr`),
      uhrzeit('b', 'Ruhezeit vorbei', 'Wann ist die Ruhezeit vorbei?', s + vor + ruh, ['Beginne beim Ende der Vorbereitung.'], `${uhr(s + vor)} Uhr + ${ruh} min = ${uhr(s + vor + ruh)} Uhr`),
    ] };
  }
  if (stufe === 'mittel') {
    const s = zufall(9, 15) * 60 + wahl([35, 40, 50]);
    return { text: `${ablauf} Die Arbeit beginnt um ${uhr(s)} Uhr.`, teile: [
      dauer('a', 'Gesamtdauer', 'Wie lange dauert alles zusammen?', ganz, ['Addiere die drei Zeiten.', 'Wandle in Stunden und Minuten um.'], `${vor} + ${ruh} + ${back} = ${ganz} min = ${hm(ganz)}`),
      uhrzeit('b', 'Fertig', 'Wann ist alles fertig?', s + ganz, ['Zähle die Gesamtdauer zum Beginn dazu.'], `${uhr(s)} Uhr + ${hm(ganz)} = ${uhr(s + ganz)} Uhr`),
    ] };
  }
  const puffer = wahl([10, 15]);
  return { text: `${ablauf} Um ${uhr(essen)} Uhr soll gegessen werden. Davor muss alles noch ${puffer} Minuten abkühlen.`, teile: [
    uhrzeit('a', 'Aus dem Ofen', 'Wann muss es spätestens aus dem Ofen?', essen - puffer, ['Rechne von der Essenszeit rückwärts.'], `${uhr(essen)} Uhr − ${puffer} min = ${uhr(essen - puffer)} Uhr`),
    uhrzeit('b', 'Spätester Beginn', 'Wann muss man spätestens anfangen?', essen - puffer - ganz, ['Ziehe Backzeit, Ruhezeit und Vorbereitung ab.', `Zusammen sind das ${hm(ganz)}.`], `${uhr(essen - puffer)} Uhr − ${hm(ganz)} = ${uhr(essen - puffer - ganz)} Uhr`),
  ] };
}

// ---------- Fahrpläne ----------
function bus(stufe) {
  const [linie, orte] = wahl([['Linie 4', ['Gymnasium', 'Rathaus', 'Bahnhof', 'Freibad']], ['Linie 7', ['Waldsiedlung', 'Marktplatz', 'Bibliothek', 'Sportpark']]]);
  const start = zufall(13, 16) * 60 + wahl([3, 6, 8, 11]), takt = wahl([15, 20, 30]), ab = [0, zufall(5, 8), zufall(12, 17), zufall(21, 27)];
  const z = (i, k) => start + k * takt + ab[i];
  const tab = tabelleHtml([['Haltestelle', 'Fahrt 1', 'Fahrt 2', 'Fahrt 3', 'Fahrt 4'], ...orte.map((o, i) => [o, ...[0, 1, 2, 3].map((k) => uhr(z(i, k)))])]);
  const wer = NAME(), kopf = `Fahrplan der ${linie}:${tab}`;
  if (stufe === 'leicht') {
    const k = zufall(0, 3);
    return { text: `${kopf}${wer} steigt bei Fahrt ${k + 1} an der Haltestelle „${orte[0]}“ ein und fährt bis „${orte[3]}“.`, teile: [
      zahl('a', 'Fahrzeit', 'Wie viele Minuten dauert die Fahrt?', ab[3], ['Lies Abfahrt und Ankunft in derselben Spalte ab.'], `Von ${uhr(z(0, k))} Uhr bis ${uhr(z(3, k))} Uhr sind es ${ab[3]} Minuten.`, 'min'),
      zahl('b', 'Takt', 'In welchem Abstand fahren die Busse?', takt, ['Vergleiche zwei Fahrten nebeneinander.'], `${uhr(z(0, 1))} − ${uhr(z(0, 0))}: alle ${takt} Minuten`, 'min'),
    ] };
  }
  const k = zufall(1, 3), bis = z(2, k) + zufall(2, takt - 3);
  if (stufe === 'mittel') {
    const da = z(1, k) - zufall(3, takt - 3);
    return { text: `${kopf}${wer} will spätestens um ${uhr(bis)} Uhr am „${orte[2]}“ sein und steht um ${uhr(da)} Uhr an der Haltestelle „${orte[1]}“.`, teile: [
      uhrzeit('a', 'Letzte passende Abfahrt', `Wann fährt der späteste passende Bus an „${orte[1]}“ ab?`, z(1, k), [`Suche in der Zeile „${orte[2]}“ die letzte Ankunft, die noch passt.`, 'Gehe in derselben Spalte nach oben.'], `Fahrt ${k + 1}: ab ${uhr(z(1, k))} Uhr, an ${uhr(z(2, k))} Uhr`),
      zahl('b', 'Wartezeit', `Wie viele Minuten muss ${wer} darauf warten?`, z(1, k) - da, ['Abfahrt minus Ankunft an der Haltestelle.'], `${uhr(z(1, k))} − ${uhr(da)} = ${z(1, k) - da} Minuten`, 'min'),
    ] };
  }
  const umstieg = wahl([4, 6]), zugTakt = 30, zugStart = z(2, 0) + umstieg + zufall(1, 7), dauerZug = wahl([18, 24, 33]);
  const zuege = [0, 1, 2, 3, 4, 5].map((i) => zugStart + i * zugTakt);
  const ziel = z(2, k) + umstieg, zug = zuege.find((x) => x >= ziel);
  return { text: `${kopf}Am „${orte[2]}“ steigt ${wer} in den Zug um. Züge nach Neustadt fahren dort ab ${uhr(zugStart)} Uhr alle ${zugTakt} Minuten und brauchen ${dauerZug} Minuten. Zum Umsteigen braucht man ${umstieg} Minuten. ${wer} nimmt Fahrt ${k + 1} ab „${orte[0]}“.`, teile: [
    uhrzeit('a', 'Welcher Zug?', 'Wann fährt der erste Zug ab, den man erreicht?', zug, ['Wann kommt der Bus an? Zähle die Umsteigezeit dazu.', `Frühestens um ${uhr(ziel)} Uhr kann man in den Zug steigen.`], `Bus an ${uhr(z(2, k))} Uhr, bereit um ${uhr(ziel)} Uhr, Zug um ${uhr(zug)} Uhr`),
    dauer('b', 'Ganze Reise', `Wie lange dauert die Reise von „${orte[0]}“ bis Neustadt insgesamt?`, zug + dauerZug - z(0, k), ['Von der Abfahrt des Busses bis zur Ankunft des Zuges.', `Ankunft in Neustadt: ${uhr(zug + dauerZug)} Uhr`], `${uhr(z(0, k))} Uhr bis ${uhr(zug + dauerZug)} Uhr sind ${hm(zug + dauerZug - z(0, k))}`),
  ] };
}
function faehre(stufe) {
  const insel = wahl(['Möweninsel', 'Schilfinsel']), fahr = wahl([25, 35, 40]);
  const hin = [9 * 60 + wahl([0, 15]), 10 * 60 + wahl([30, 45]), 12 * 60 + wahl([10, 20]), 14 * 60 + wahl([0, 30])];
  const zur = [11 * 60 + wahl([30, 45]), 13 * 60 + wahl([15, 30]), 15 * 60 + wahl([40, 50]), 17 * 60 + wahl([5, 20])];
  const tab = tabelleHtml([['', '1', '2', '3', '4'], ['Hin: ab Festland', ...hin.map(uhr)], [`Zurück: ab ${insel}`, ...zur.map(uhr)]]);
  const text = `Fähre zur ${insel}. Die Überfahrt dauert in jeder Richtung ${fahr} Minuten.${tab}`;
  const i = zufall(0, 2);
  if (stufe === 'leicht') {
    return { text, teile: [
      uhrzeit('a', 'Ankunft', `Wann kommt die Fähre, die um ${uhr(hin[i])} Uhr abfährt, auf der Insel an?`, hin[i] + fahr, ['Zähle die Fahrzeit dazu.'], `${uhr(hin[i])} Uhr + ${fahr} min = ${uhr(hin[i] + fahr)} Uhr`),
      dauer('b', 'Zwischen zwei Fahrten', `Wie viel Zeit liegt zwischen den Abfahrten um ${uhr(hin[i])} Uhr und ${uhr(hin[i + 1])} Uhr?`, hin[i + 1] - hin[i], ['Zähle erst bis zur vollen Stunde.'], `${hm(hin[i + 1] - hin[i])}`),
    ] };
  }
  const an = hin[i] + fahr, rueck = zur.find((x) => x >= an + 60) ?? zur[3], letzte = zur[3];
  if (stufe === 'mittel') {
    return { text: `${text}Familie Kaya nimmt die Fähre um ${uhr(hin[i])} Uhr und fährt mit der letzten Fähre zurück.`, teile: [
      dauer('a', 'Zeit auf der Insel', 'Wie lange ist die Familie auf der Insel?', letzte - an, ['Wann kommt sie auf der Insel an?', `Ankunft um ${uhr(an)} Uhr.`], `Von ${uhr(an)} Uhr bis ${uhr(letzte)} Uhr: ${hm(letzte - an)}`),
      uhrzeit('b', 'Wieder am Festland', 'Wann ist die Familie wieder am Festland?', letzte + fahr, ['Letzte Abfahrt plus Fahrzeit.'], `${uhr(letzte)} Uhr + ${fahr} min = ${uhr(letzte + fahr)} Uhr`),
    ] };
  }
  // mindestens 5 min Reserve, damit man die letzte Fähre nicht auf die Minute erreicht
  let bedarf, spaet;
  do { bedarf = zufall(2, 3) * 60 + wahl([0, 15, 30]); spaet = [...hin].reverse().find((h) => h + fahr + bedarf <= letzte); } while (letzte - spaet - fahr - bedarf < 5);
  return { text: `${text}Auf der Insel dauert der Rundweg ${hm(bedarf)}. Danach soll noch eine Fähre zurück erreicht werden.`, teile: [
    uhrzeit('a', 'Spätester Start', 'Welche ist die späteste Hinfahrt, nach der man den ganzen Rundweg noch schafft? Gib die Abfahrtszeit an.', spaet, ['Die letzte Rückfahrt ist die Grenze. Rechne rückwärts.', `Spätestens um ${uhr(letzte - bedarf)} Uhr muss man auf der Insel sein.`], `${uhr(spaet)} Uhr, denn ${uhr(spaet)} Uhr + ${fahr} min + ${hm(bedarf)} = ${uhr(spaet + fahr + bedarf)} Uhr`),
    dauer('b', 'Reserve', `Wie viel Zeit bleibt dann bis zur letzten Rückfahrt noch übrig?`, letzte - spaet - fahr - bedarf, ['Letzte Rückfahrt minus Ende des Rundwegs.'], `${uhr(letzte)} Uhr − ${uhr(spaet + fahr + bedarf)} Uhr = ${hm(letzte - spaet - fahr - bedarf)}`),
  ] };
}

// ---------- Einkauf und Rückgeld ----------
function baecker(stufe) {
  const wer = NAME(), br = wahl([0.45, 0.55, 0.65]), bz = wahl([0.9, 1.1, 1.2]), brot = wahl([3.2, 3.8, 4.4]);
  const preise = `Beim Bäcker kostet ein Brötchen ${geld(br)} €, eine Brezel ${geld(bz)} € und ein Brot ${geld(brot)} €.`;
  if (stufe === 'leicht') {
    const n = zufall(3, 8), s = r(n * br);
    return { text: `${preise} ${wer} kauft ${n} Brötchen und bezahlt mit 10 €.`, teile: [
      zahl('a', 'Preis', 'Wie viel kosten die Brötchen?', s, ['Preis für eines mal Anzahl.'], `${n} · ${geld(br)} € = ${geld(s)} €`, '€'),
      zahl('b', 'Rückgeld', 'Wie viel Geld bekommt man zurück?', r(10 - s), ['Bezahlten Betrag minus Preis.'], `10 € − ${geld(s)} € = ${geld(r(10 - s))} €`, '€'),
    ] };
  }
  if (stufe === 'mittel') {
    const n = zufall(4, 9), m = zufall(2, 4), s = r(n * br + m * bz + brot);
    return { text: `${preise} ${wer} kauft ${n} Brötchen, ${m} Brezeln und ein Brot und bezahlt mit 20 €.`, teile: [
      zahl('a', 'Gesamtpreis', 'Wie viel kostet der Einkauf?', s, ['Berechne jede Sorte einzeln und addiere dann.'], `${n} · ${geld(br)} € + ${m} · ${geld(bz)} € + ${geld(brot)} € = ${geld(s)} €`, '€'),
      zahl('b', 'Rückgeld', 'Wie viel Geld bekommt man zurück?', r(20 - s), ['20 € minus Gesamtpreis.'], `20 € − ${geld(s)} € = ${geld(r(20 - s))} €`, '€'),
    ] };
  }
  const n = wahl([10, 12, 15]), paket = 5, pp = r(br * 4), pakete = Math.floor(n / paket), einzel = n % paket, mit = r(pakete * pp + einzel * br), ohne = r(n * br);
  return { text: `${preise} Im Angebot: 5 Brötchen für ${geld(pp)} €. ${wer} braucht ${n} Brötchen.`, teile: [
    zahl('a', 'Mit Angebot', 'Wie viel kosten die Brötchen, wenn man das Angebot so oft wie möglich nutzt?', mit, ['Wie viele Fünferpakete passen hinein?', 'Den Rest kauft man einzeln.'], `${pakete} · ${geld(pp)} €${einzel ? ` + ${einzel} · ${geld(br)} €` : ''} = ${geld(mit)} €`, '€'),
    zahl('b', 'Ersparnis', 'Wie viel spart man gegenüber dem Einzelkauf?', r(ohne - mit), ['Berechne den Preis ohne Angebot.'], `${geld(ohne)} € − ${geld(mit)} € = ${geld(r(ohne - mit))} €`, '€'),
  ] };
}
function schreibwaren(stufe) {
  const wer = NAME(), heft = wahl([0.65, 0.85, 0.95]), stift = wahl([1.25, 1.4, 1.75]), block = wahl([2.3, 2.6, 2.9]);
  const preise = `Im Schreibwarenladen kostet ein Heft ${geld(heft)} €, ein Stift ${geld(stift)} € und ein Zeichenblock ${geld(block)} €.`;
  if (stufe === 'leicht') {
    const s = r(heft + stift + block);
    return { text: `${preise} ${wer} kauft von jedem eins. Im Geldbeutel sind 10 €.`, teile: [
      zahl('a', 'Preis', 'Wie viel kostet alles zusammen?', s, ['Addiere Komma unter Komma.'], `${geld(heft)} + ${geld(stift)} + ${geld(block)} = ${geld(s)} €`, '€'),
      zahl('b', 'Übrig', 'Wie viel Geld bleibt übrig?', r(10 - s), ['10 € minus Preis.'], `10 € − ${geld(s)} € = ${geld(r(10 - s))} €`, '€'),
    ] };
  }
  const geldb = wahl([10, 15]), fix = stufe === 'mittel' ? block : r(block + 2 * stift), rest = r(geldb - fix), n = Math.floor(rest / heft + 1e-9), ue = r(rest - n * heft);
  const kauft = stufe === 'mittel' ? 'einen Zeichenblock' : 'einen Zeichenblock und zwei Stifte';
  return { text: `${preise} ${wer} hat ${geldb} €, kauft ${kauft} und vom Rest so viele Hefte wie möglich.`, teile: [
    zahl('a', 'Rest für Hefte', 'Wie viel Geld bleibt für Hefte?', rest, ['Ziehe zuerst die festen Einkäufe ab.'], `${geldb} € − ${geld(fix)} € = ${geld(rest)} €`, '€'),
    zahl('b', 'Anzahl der Hefte', 'Wie viele Hefte kann man kaufen?', n, ['Wie oft passt der Preis eines Hefts in den Rest?', 'Runde ab: Ein halbes Heft gibt es nicht.'], `${n} · ${geld(heft)} € = ${geld(r(n * heft))} €, ein weiteres Heft wäre zu teuer.`, 'Hefte'),
    zahl('c', 'Rückgeld', 'Wie viel Geld bleibt am Ende?', ue, ['Rest minus Preis aller Hefte.'], `${geld(rest)} € − ${geld(r(n * heft))} € = ${geld(ue)} €`, '€'),
  ] };
}

// ---------- Gewichte und Längen ----------
const kgg = (g) => (g % 1000 ? `${Math.floor(g / 1000) ? `${Math.floor(g / 1000)} kg ` : ''}${g % 1000} g` : `${g / 1000} kg`);
const mcm = (cm) => (cm % 100 ? `${Math.floor(cm / 100) ? `${Math.floor(cm / 100)} m ` : ''}${cm % 100} cm` : `${cm / 100} m`);
const zweiFelder = (id, titel_, frage, wert, basis, g, k, tipps, loesung) => zs({ id, titel: titel_, frage, felder: [{ label: '', soll: Math.floor(wert / basis), nach: `\\text{ ${g}}` }, { label: '', soll: wert % basis, nach: `\\text{ ${k}}` }], tipps, loesung });
function rucksack(stufe) {
  const wer = NAME(), teile_ = mischen([['die Flasche', zufall(11, 16) * 100], ['die Brotdose', zufall(7, 12) * 50], ['die Jacke', zufall(12, 19) * 50], ['die Bücher', zufall(25, 48) * 50], ['das Mäppchen', zufall(5, 9) * 50]]).slice(0, 3);
  const leer = zufall(9, 14) * 100, summe = leer + teile_.reduce((s, t) => s + t[1], 0);
  const liste = teile_.map(([n, g]) => `${n} ${kgg(g)}`).join(', ');
  const text = `Der leere Rucksack von ${wer} wiegt ${kgg(leer)}. Hinein kommen: ${liste}.`;
  const gesamt = zweiFelder('a', 'Gesamtgewicht', 'Wie schwer ist der gepackte Rucksack?', summe, 1000, 'kg', 'g', ['Rechne alles in Gramm um und addiere.', 'Vergiss den leeren Rucksack nicht.'], `${[leer, ...teile_.map((t) => t[1])].join(' g + ')} g = ${summe} g = ${kgg(summe)}`);
  if (stufe === 'leicht') {
    return { text, teile: [
      zahl('g', 'In Gramm', `Wie viel Gramm wiegen ${teile_[0][0]} und ${teile_[1][0]} zusammen?`, teile_[0][1] + teile_[1][1], ['1 kg sind 1000 g.'], `${teile_[0][1]} g + ${teile_[1][1]} g = ${teile_[0][1] + teile_[1][1]} g`, 'g'),
      { ...gesamt, id: 'b' },
    ] };
  }
  if (stufe === 'mittel') {
    const max = Math.ceil((summe + 300) / 500) * 500;
    return { text: `${text} Höchstens ${kgg(max)} sollen es sein.`, teile: [gesamt, zahl('b', 'Spielraum', 'Wie viel Gramm dürfen noch dazukommen?', max - summe, ['Höchstgewicht minus Rucksackgewicht.'], `${max} g − ${summe} g = ${max - summe} g`, 'g')] };
  }
  const zuviel = zufall(1, 4) * 50, max = summe - zuviel, [n, g] = wahl(teile_);
  const schritte = [gesamt, zahl('b', 'Zu viel', `Höchstens ${kgg(max)} sind erlaubt. Wie viel Gramm sind zu viel?`, zuviel, ['Rucksackgewicht minus Höchstgewicht.'], `${summe} g − ${max} g = ${zuviel} g`, 'g'),
    zahl('c', 'Ohne ein Teil', `${n.charAt(0).toUpperCase()}${n.slice(1)} bleibt zu Hause. Wie viel Gramm sind jetzt noch bis zum Höchstgewicht frei?`, max - (summe - g), ['Berechne zuerst das neue Gewicht.', `Der Rucksack wiegt dann \\(${summe} - ${g}\\) Gramm.`], `${max} g − ${summe - g} g = ${max - summe + g} g`, 'g')];
  return { text, teile: schritte };
}
function bretter(stufe) {
  const wer = NAME(), was = wahl([['ein Regal', 'Brett', 'Bretter'], ['ein Vogelhaus', 'Leiste', 'Leisten'], ['einen Rahmen', 'Leiste', 'Leisten']]);
  let stueck, n, lang;
  // schwer: Die Stange darf nicht restlos aufgehen, sonst geht es in Wirklichkeit wegen der Sägeschnitte nicht
  do { stueck = zufall(7, 17) * 5; n = zufall(3, 6); lang = wahl([300, 360, 400, 450].filter((x) => x > n * stueck)) ?? 600; } while (stufe === 'schwer' && lang % stueck === 0);
  const gesamt = n * stueck, rest = lang - gesamt;
  const text = `${wer} baut ${was[0]} und braucht ${n} Stücke zu je ${mcm(stueck)}. Gesägt wird aus einer ${mcm(lang)} langen ${was[1] === 'Brett' ? 'Latte' : 'Leiste'}.`;
  const a = zweiFelder('a', 'Benötigte Länge', 'Wie lang sind alle Stücke zusammen?', gesamt, 100, 'm', 'cm', ['Rechne in cm: Anzahl mal Länge.', '100 cm sind 1 m.'], `${n} · ${stueck} cm = ${gesamt} cm = ${mcm(gesamt)}`);
  if (stufe === 'leicht') return { text, teile: [a, zahl('b', 'Rest', 'Wie viele Zentimeter bleiben übrig?', rest, ['Ganze Länge minus gebrauchte Länge.'], `${lang} cm − ${gesamt} cm = ${rest} cm`, 'cm')] };
  if (stufe === 'mittel') {
    const s = wahl([3, 4, 5]), verschnitt = n * s / 10;
    return { text: `${text} Bei jedem der ${n} Schnitte gehen ${s} mm als Sägespäne verloren.`, teile: [a, zahl('b', 'Rest', 'Wie lang ist der Rest? Gib ihn in cm an.', r(rest - verschnitt), ['Berechne zuerst, was durch das Sägen verloren geht.', `\\(${n} \\cdot ${s}\\) mm \\(= ${d(verschnitt)}\\) cm`], `${lang} cm − ${gesamt} cm − ${d(verschnitt).replace('{,}', ',')} cm = ${dt(r(rest - verschnitt))} cm`, 'cm')] };
  }
  const k = zufall(3, 8), alle = k * n, pro = Math.floor(lang / stueck), latten = Math.ceil(alle / pro);
  return { text: `${wer} leitet eine Werk-AG. ${k} Kinder bauen ${was[0]}, jedes braucht ${n} Stücke zu je ${mcm(stueck)}. Gekauft werden Stangen von ${mcm(lang)} Länge. Stücke dürfen nicht zusammengeklebt werden. Rechne ohne Verlust durch das Sägen.`, teile: [
    zahl('a', 'Stücke je Stange', 'Wie viele Stücke kann man aus einer Stange sägen?', pro, ['Wie oft passt ein Stück in die Stange?', 'Runde ab.'], `${lang} : ${stueck} ergibt ${pro} ganze Stücke`),
    zahl('b', 'Anzahl der Stangen', 'Wie viele Stangen müssen gekauft werden?', latten, [`Wie viele Stücke braucht man insgesamt?`, 'Hier musst du aufrunden.'], `${k} · ${n} = ${alle} Stücke, ${alle} : ${pro} aufgerundet: ${latten}`),
    zweiFelder('c', 'Gesamter Verschnitt', 'Wie viel Holz bleibt insgesamt übrig?', latten * lang - alle * stueck, 100, 'm', 'cm', ['Gekaufte Länge minus gebrauchte Länge.'], `${latten * lang} cm − ${alle * stueck} cm = ${mcm(latten * lang - alle * stueck)}`),
  ] };
}

const KARTE = [
  { id: 'zeit', titel: 'Zeitspannen', g: [schultag, backen] },
  { id: 'fahrplan', titel: 'Fahrpläne', g: [bus, faehre] },
  { id: 'einkauf', titel: 'Einkauf und Rückgeld', g: [baecker, schreibwaren] },
  { id: 'masse', titel: 'Gewichte und Längen', g: [rucksack, bretter] },
];
const VORLAGEN = Object.fromEntries(stufen.map((s) => [s, KARTE.flatMap((k) => k.g.map((g) => () => g(s)))]));
export const { arten, neueAufgabe } = artenAusKarte(KARTE, VORLAGEN, ausVorlagen);

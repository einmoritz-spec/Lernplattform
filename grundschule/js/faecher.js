/* Fächer des Portals – die eine Liste, aus der sich alle Seiten bedienen (Startseite, Suche, Planung, Arbeitsblatt, Tafel, Beobachtungen …).
   Neues Fach: hier eine Zeile, dazu die Farbe in css/app.css und css/dunkel.css, FAECHER und REIHE in tools/build.py, das Symbol
   bilder/symbol-<fach>.svg (und -dunkel.svg) und die Themen unter inhalte/<fach>/. Ablauf: plan/MUSIK_PLAN.md.
   Abschalten: Einstellungen → „Meine Fächer“ (gsp.faecherAus). Aus heißt: nichts vom Fach ist zu sehen, auch keine Bausteine.
   Fächer mit „spaeter“ oder „anfangsAus“ sind anfangs aus (Moritz, 29.12.2026 und 2.1.2027) und werden dort eingeschaltet (gsp.faecherAn).
   Felder: name, kurz (enge Stellen), kuerzel (Stundenplan am Handy), nur (Länder, in denen es das Fach gibt), editor (Schlüssel im Arbeitsblatt-Editor),
   bald: noch ohne Themen, das Fach gibt es in der App noch nicht (Zeile löschen, sobald Themen da sind),
   spaeter: kam nach dem Stundenplan dazu – abgeschaltet bleibt der Name dort als einfaches Unterrichtsfach stehen,
   anfangsAus: gab es schon immer, ist aber nur auf Wunsch zu sehen; sonst wie ein selbst abgeschaltetes Fach. */
(() => {
  const ALLE = {
    mathe: { name: "Mathematik", kurz: "Mathe", kuerzel: "Ma", editor: "mathe", bereiche: [
      ["zahl", "Zahl und Operation"], ["raum", "Raum und Form"], ["groessen", "Größen und Messen"],
      ["muster", "Muster und Strukturen"], ["daten", "Daten und Zufall"]] },
    deutsch: { name: "Deutsch", kuerzel: "De", editor: "deutsch", bereiche: [
      ["sprechen", "Sprechen und Zuhören"], ["schreiben", "Schreiben"], ["rechtschreibung", "Rechtschreibung"],
      ["lesen", "Lesen"], ["literatur", "Literatur"], ["texte", "Sachtexte und Medien"], ["sprache", "Sprache untersuchen"]] },
    sachunterricht: { name: "Sachunterricht", nameTh: "Heimat- und Sachkunde", kuerzel: "HSK", editor: "sache", bereiche: [
      ["natur", "Tiere und Pflanzen"], ["mensch", "Mensch und Gesundheit"], ["phaenomene", "Natur und Technik"],
      ["raum", "Raum und Mobilität"], ["zeit", "Zeit und Wandel"], ["gesellschaft", "Zusammenleben"], ["medien", "Medien"]] },
    schulgarten: { name: "Schulgarten", kuerzel: "SG", editor: "f:schulgarten", nur: ["th"], bereiche: [
      ["gestalten", "Garten gestalten"], ["anbau", "Anbau und Pflege"], ["ernte", "Ernte und Verwertung"], ["natur", "Natur erleben und schützen"]] },
    werken: { name: "Werken", kuerzel: "We", editor: "f:werken", nur: ["th"], anfangsAus: true, bereiche: [
      ["werkraum", "Werkraum und Planung"], ["papier", "Papier"], ["textil", "Textil"], ["holz", "Holz"],
      ["modelle", "Modelle und Fahrzeuge"], ["strom", "Strom und Getriebe"], ["programmieren", "Programmieren"]] },
    musik: { name: "Musik", kuerzel: "Mu", editor: "f:musik", spaeter: true, bereiche: [
      ["singen", "Singen und Sprechen"], ["musizieren", "Musizieren"], ["hoeren", "Musik hören"],
      ["bewegen", "Musik und Bewegung"], ["zeichen", "Noten und Zeichen"], ["kultur", "Musik in unserer Welt"]] },
    kunst: { name: "Kunst", nameLsa: "Gestalten", kuerzel: "Ku", editor: "f:kunst", spaeter: true, bereiche: [
      ["farbe", "Farbe"], ["grafik", "Grafik, Druck, Schrift"], ["raum", "Fläche, Körper, Raum"],
      ["spiel", "Spiel"], ["kunst", "Kunst begegnen"], ["medien", "Foto und Film"]] },
    englisch: { name: "Englisch", kuerzel: "En", editor: "f:englisch", spaeter: true, bereiche: [
      ["ich", "Ich und andere"], ["alltag", "Schule und Alltag"], ["natur", "Tiere und Natur"],
      ["kultur", "Feste und Länder"], ["texte", "Geschichten und Reime"], ["sprache", "Sprache lernen"]] },
  };
  const F = Object.fromEntries(Object.entries(ALLE).filter(([, x]) => !x.bald));
  const lies = k => { try { const a = JSON.parse(localStorage.getItem(k)); return Array.isArray(a) ? a : []; } catch { return []; } };
  const ids = Object.keys(F), zuerstAus = f => !!(F[f]?.spaeter || F[f]?.anfangsAus);
  const aus = () => { const a = lies("gsp.faecherAus").filter(f => F[f] && !zuerstAus(f)), n = lies("gsp.faecherAn"); return [...a, ...ids.filter(f => zuerstAus(f) && !n.includes(f))]; };
  const an = f => !aus().includes(f);
  const setze = (f, ein) => { const s = zuerstAus(f), k = s ? "gsp.faecherAn" : "gsp.faecherAus", l = lies(k).filter(x => x !== f); if (ein === s) l.push(f); localStorage.setItem(k, JSON.stringify(l)); };
  window.Faecher = {
    F, ids, aus, an, setze,
    sichtbar: () => { const a = aus(); return ids.filter(f => !a.includes(f)); },
    /* Name im gewählten Bundesland: Heimat- und Sachkunde (Thüringen), Gestalten (Sachsen-Anhalt) */
    name: (f, land) => (land === "th" && F[f].nameTh) || (land === "lsa" && F[f].nameLsa) || F[f].name,
    /* { mathe: "Mathematik", … } – alle, auch abgeschaltete: Schon Geplantes behält seinen Namen */
    namen: () => Object.fromEntries(ids.map(f => [f, F[f].name])),
    kurznamen: () => Object.fromEntries(ids.map(f => [f, F[f].kurz || F[f].name])),
    /* Fächer, die im Stundenplan als Portal-Fach gelten (mit Themen planbar) */
    planbar: () => ids.filter(f => !F[f].spaeter || an(f)),
    /* Schlüssel im Arbeitsblatt-Editor ↔ Fach */
    ausEditor: k => ids.find(f => F[f].editor === k),
    /* Adresse oder Themenschlüssel („musik/orff“, „#/thema/musik/orff“) gehört zu einem abgeschalteten Fach */
    verborgen: k => { const m = String(k || "").match(/^(?:#\/)?(?:thema\/)?([a-z]+)(?:\/|$|\?)/); return !!m && !!F[m[1]] && !an(m[1]); },
  };
})();

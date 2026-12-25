/* Bilder aus fremden Sammlungen (Pflanzenfotos usw.) aufs Arbeitsblatt und an die Tafel bringen, immer eingebettet und mit Quelle.
   Eine Sammlung beschreibt ein Bild als
     f = { id: feste Adresse des Bilds, titel, bq: { a: "netz", w: Urheber, l: Lizenz, u: Adresse }, hole: async () => Blob, gross?: true, breite?: Prozent, ton?: { src: https-Adresse, bq }, video?: { id, titel } }
   (bq wie in plan/BILDQUELLEN.md; gross = volle Blattbreite, z. B. für Karten; ton = Aufnahme dazu, an der Tafel mit Abspielknopf;
    video = Film: aufs Arbeitsblatt kommt statt des Bilds ein fertiger Video-QR-Code, frei auf der Seite, siehe AB.videoQr) und ruft damit auf:
     Fremdbild.aufsBlatt(f)   legt es als Baustein „Bild“ auf das aktuelle Arbeitsblatt
     Fremdbild.istDrauf(f)    liegt es dort schon?
     Fremdbild.anDieTafel(f)  öffnet das Tafeltool mit dem Bild
     Fremdbild.reiheAufsBlatt(l, anw), reiheIstDrauf(l), reiheFuerTafel(l) und reiheSenden(b, quelle)
                              mehrere Bilder in fester Reihenfolge, je mit f.wort (z. B. „Raupe“): auf dem Blatt eine Aufgabe zum Ordnen (anw = eigene Anweisung), an der Tafel zum Blättern
     Fremdbild.alsBild(f)     nur einbetten → { src: data-Adresse, ratio, titel, bq }
   hole() muss die Bilddaten selbst liefern: Erlaubt die fremde Seite das Auslesen nicht (CORS), über den Worker im privaten Repo.
   Meldet sich die Sammlung einmal an, steht sie beim Bildeinfügen im Arbeitsblatt und in der Tafelkarte „Bild“ von selbst zur Wahl:
     Fremdbild.anmelden({ id, name, ic: SVG, da: () => bool, waehlen: () => Promise<f | null> })
   drin: () => bool (freiwillig) = steht im Bildbrowser schon als Ordner, dort also kein eigener Knopf
   Plan und Beispiel: plan/FREMDBILDER.md, js/pflanzenfotos.js */
window.Fremdbild = (() => {
"use strict";
const BLATT = 1400, TAFEL = 1920;   // längste Seite in Pixeln
async function alsBild(f, max = BLATT) {
  const blob = await f.hole(), url = URL.createObjectURL(blob);
  try {
    const i = new Image(); await new Promise((ok, nein) => { i.onload = ok; i.onerror = () => nein(new Error("kein Bild")); i.src = url; });
    const b = i.naturalWidth || 1200, h = i.naturalHeight || 900, svg = /svg/.test(blob.type), s = svg ? max / Math.max(b, h) : Math.min(1, max / Math.max(b, h));
    const c = document.createElement("canvas"); c.width = Math.round(b * s); c.height = Math.round(h * s);
    const g = c.getContext("2d"), png = svg || /png|gif/.test(blob.type);   // Zeichnungen scharf und durchsichtig lassen
    if (!png) { g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); }
    g.drawImage(i, 0, 0, c.width, c.height);
    return { src: c.toDataURL(png ? "image/png" : "image/jpeg", .85), ratio: c.height / c.width, titel: f.titel || "", bq: f.bq };
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- Arbeitsblatt ---------- */
const drauf = new Map();   // Bild → Baustein, der daraus entstanden ist
const istDrauf = f => f.video ? !!window.ABSpeicher?.aktuell()?.bs.some(x => x.typ === "qr" && String(x.url || "").endsWith("/f/#" + f.video.id)) : drauf.has(f.id) && !!window.ABSpeicher?.aktuell()?.bs.some(x => x.id === drauf.get(f.id));
async function aufsBlatt(f) {
  if (f.video) { await window.Portal.blattKern(); const doc = ABSpeicher.aktuell(), b = AB.videoQr(f.video); AB.freierPlatz(doc, b); doc.bs.push(b); ABSpeicher.speichere(doc); window.Portal.zaehler(); return; }
  const [{ src, ratio, bq }] = await Promise.all([alsBild(f), window.Portal.blattKern()]);
  const doc = ABSpeicher.aktuell(), neu = AB.vorschlagBaustein({ typ: "bild", d: { src, ratio, bq, breite: f.breite || (f.gross ? 100 : ratio > 1 ? 45 : 70) } });
  doc.bs.push(neu); ABSpeicher.speichere(doc); window.Portal.zaehler(); drauf.set(f.id, neu.id);
}

/* Reihe als Baustein „Bildergeschichte“: gemischt, zum Nummerieren und Beschriften. Die Wörter stehen nach dem Alphabet, damit sie nichts verraten */
const reihenId = l => "reihe:" + l.map(f => f.id).join("|"), reiheIstDrauf = l => istDrauf({ id: reihenId(l) });
async function reiheAufsBlatt(l, anw) {
  const [bilder] = await Promise.all([Promise.all(l.map(f => alsBild(f, 1000))), window.Portal.blattKern()]);
  const doc = ABSpeicher.aktuell(), neu = AB.vorschlagBaustein({ typ: "bildergeschichte", d: { modus: "ordnen", anzahl: l.length, sp: l.length % 3 ? 2 : 3, zl: 1, ueber: false,
    bilder: bilder.map(({ src, ratio, bq }) => ({ src, ratio, bq })), wortspeicher: l.map(f => f.wort).sort((a, b) => a.localeCompare(b, "de")).join(", "),
    anw: anw || "Nummeriere die Bilder in der richtigen Reihenfolge. Schreibe das passende Wort darunter." } });
  doc.bs.push(neu); ABSpeicher.speichere(doc); window.Portal.zaehler(); drauf.set(reihenId(l), neu.id);
}

/* ---------- Tafel ---------- */
/* gleiches Bild, gleicher Name: es liegt nur einmal in der Bildablage des Geräts */
const kurz = t => { let a = 5381, b = 52711; for (const z of t) { const c = z.codePointAt(0); a = (a * 33 ^ c) >>> 0; b = (b * 31 + c) >>> 0; } return "f" + a.toString(36) + b.toString(36); };
/* → { src: "idb:…", titel, bq, ton }, wie die Tafelkarte „Bild“ es speichert */
async function fuerTafel(f) {
  const { src, titel, bq } = await alsBild(f, TAFEL);
  return { src: await window.TafelBild.ablegen("idb:" + kurz(f.id), src), titel, bq, ton: f.ton || null };
}
async function anDieTafel(f) { const quelle = location.hash; window.TafelBild.senden({ ...await fuerTafel(f), quelle }); }
/* Reihe an die Tafel: Das erste Bild ist offen, die Pfeile führen durch „Zuletzt an der Tafel“ zu den nächsten */
const reiheFuerTafel = l => Promise.all(l.map(fuerTafel));
function reiheSenden(l, quelle) { [...l].reverse().forEach(b => window.TafelBild.aufnehmen({ ...b, quelle })); window.TafelBild.senden({ ...l[0], quelle }); }

/* Bildnachweis als Text: „Uwe Lochstampfer, botanikus.de“ */
function nachweis(q) {
  if (!q || q.a !== "netz") return "";
  const ort = /^https?:\/\/(?:www\.)?([^/?#\s]+)/i.exec(String(q.u || ""))?.[1];
  return [q.w, q.l, ort].map(x => String(x || "").trim()).filter(Boolean).join(", ");
}

/* ---------- Sammlungen ---------- */
const alle = [];
const anmelden = s => { const i = alle.findIndex(x => x.id === s.id); i < 0 ? alle.push(s) : alle[i] = s; };
const sammlungen = () => alle.filter(s => { try { return s.da(); } catch { return false; } });
return { alsBild, aufsBlatt, istDrauf, anDieTafel, fuerTafel, reiheAufsBlatt, reiheIstDrauf, reiheFuerTafel, reiheSenden, nachweis, anmelden, sammlungen };
})();

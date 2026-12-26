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

/* ---------- Symbole „Tafel“ und „Blatt“ oben rechts auf den Bildern ---------- */
/* knoepfe(name, { tafel, blatt, an, text }) → HTML für <span class="bild-kn">. tafel und blatt sind die Attribute, an denen die Sammlung den Klick erkennt, leer = kein Knopf;
   an = liegt schon auf dem Blatt, text = anderer Hinweis als „Aufs Arbeitsblatt“. Aussehen: css/pflanzenfotos.css */
const sicher = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* Filter für die Farbe der Zeichen (css/pflanzenfotos.css): Safari und Firefox können SVG-Filter hier nicht und nehmen die einfache Fassung */
if (navigator.userAgentData || /Chrome\//.test(navigator.userAgent)) {
  document.documentElement.classList.add("bk-ganz");
  const setze = () => document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="bk-deckend" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="44" height="44"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 255 0" x="22" y="22" width="1" height="1"/><feTile x="0" y="0" width="44" height="44"/></filter></svg>');
  document.body ? setze() : addEventListener("DOMContentLoaded", setze);
}
const DRAUF = "Auf dem Arbeitsblatt";
function knoepfe(name, { tafel, blatt, an, text = "Aufs Arbeitsblatt" }) {
  const k = (attr, tip, ic, kl = "") => `<button type="button" class="pfo-plus${kl}" ${attr} data-tip="${tip}" aria-label="${sicher(name ? name + ": " : "")}${tip}"><i class="${ic}"></i></button>`;
  return (tafel ? k(tafel, "An die Tafel", "z-tafel") : "") + (blatt ? k(blatt, an ? DRAUF : text, an ? "z-haken" : "z-blatt", an ? " an" : "") : "");
}
/* Knopf auf „liegt auf dem Blatt“ stellen */
function knopfDrauf(k) { if (!k) return; k.setAttribute("aria-label", k.getAttribute("aria-label").replace(k.dataset.tip, DRAUF)); k.dataset.tip = DRAUF; k.classList.add("an"); k.firstElementChild.className = "z-haken"; }
/* Knopf sperren, solange tun() läuft; bei einem Fehler bleibt er nutzbar */
async function knopfTut(k, tun) {
  const aktiv = document.activeElement === k; k.disabled = true; k.classList.add("laeuft");
  try { await tun(); } catch (e) { console.error(e); k.dataset.tip = "Hat nicht geklappt, noch einmal versuchen"; }
  k.disabled = false; k.classList.remove("laeuft"); if (aktiv && k.isConnected && document.activeElement === document.body) k.focus({ preventScroll: true });
}
/* Knöpfe in die Ecke des sichtbaren Bilds setzen, wenn es seine Fläche nicht ausfüllt (object-fit: contain). Die Abstände zum Rand stehen als --bo, --br, --bu, --bl am Kasten;
   in der Großansicht richten sich danach auch Pfeile, Zähler und Quelle. kn darf fehlen */
function anBild(img, kn) {
  const setze = () => {
    const w = img.naturalWidth, h = img.naturalHeight, ort = (kn || img).offsetParent; if (!w || !h || !ort || !img.clientWidth) return;
    const s = getComputedStyle(img), z = x => parseFloat(s[x]) || 0, r = img.getBoundingClientRect(), o = ort.getBoundingClientRect();
    const b = r.width - z("paddingLeft") - z("paddingRight"), hh = r.height - z("paddingTop") - z("paddingBottom"), m = Math.min(b / w, hh / h);
    const lage = s.objectPosition.split(" ").map(x => /%$/.test(x) ? parseFloat(x) / 100 : .5), fx = b - w * m, fy = hh - h * m, dx = fx * lage[0], dy = fy * lage[1], setz = (n, x) => ort.style.setProperty(n, Math.max(0, x) + "px");
    setz("--br", o.right - r.right + z("paddingRight") + fx - dx); setz("--bu", o.bottom - r.bottom + z("paddingBottom") + fy - dy); setz("--bl", r.left - o.left + z("paddingLeft") + dx); setz("--bo", r.top - o.top + z("paddingTop") + dy);
    const e = fx < 2 && fy < 2 ? Math.max(...[img, img.parentElement].map(x => parseFloat(getComputedStyle(x).borderTopLeftRadius) || 0)) : 0; ort.style.setProperty("--be", `${e}px ${e}px 0 0`);
  };
  img.addEventListener("load", setze); const b = new ResizeObserver(setze); b.observe(img); b.observe((kn || img).parentElement);
}

/* ---------- Sammlungen ---------- */
const alle = [];
const anmelden = s => { const i = alle.findIndex(x => x.id === s.id); i < 0 ? alle.push(s) : alle[i] = s; };
const sammlungen = () => alle.filter(s => { try { return s.da(); } catch { return false; } });
return { alsBild, aufsBlatt, istDrauf, anDieTafel, fuerTafel, reiheAufsBlatt, reiheIstDrauf, reiheFuerTafel, reiheSenden, nachweis, knoepfe, knopfDrauf, knopfTut, anBild, anmelden, sammlungen };
})();

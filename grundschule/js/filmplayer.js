/* Player für die Filme von Terra X: Fassungen, Untertitel, Nachweis. Gemeinsam für die App (js/filme.js) und die Filmseite hinter den QR-Codes (f/index.html) */
window.Filmplayer = (() => {
"use strict";
const ORDNER = document.currentScript.getAttribute("src").replace(/js\/filmplayer\.js.*$/, "");   // Weg zum Ordner grundschule/
const ORT = "https://upload.wikimedia.org/wikipedia/commons/";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const seite = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.datei.replace(/ /g, "_")).replace(/%2C/g, ",");
const poster = f => `${ORDNER}daten/filme/${f.id}.webp`;
const dauer = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const lizenz = f => f.sa ? "CC BY-SA 4.0" : "CC BY 4.0";
const lizenzUrl = f => `https://creativecommons.org/licenses/${f.sa ? "by-sa" : "by"}/4.0/deed.de`;

/* Fassungen eines Films: Chrome, Firefox und neue Safari nehmen WebM, ältere iPhones und iPads HLS oder MOV. Der Browser nimmt die erste, die er kann. */
function quellen(f, gross) {
  const n = encodeURIComponent(f.datei.replace(/ /g, "_")).replace(/[!'()*]/g, c => "%" + c.charCodeAt(0).toString(16).toUpperCase()), t = `${ORT}transcoded/${f.pfad}/${n}/${n}.`;
  const webm = x => [t + x + "p.vp9.webm", 'video/webm; codecs="vp9, opus"'], l = [];
  for (const x of gross ? ["1080", "720", "480"] : ["480", "720", "1080"]) if (f.f.includes(x)) l.push(webm(x));
  l.push([`${ORT}${f.pfad}/${n}`, "video/webm"]);
  if (f.f.includes("hls")) l.push([t + "3x1080p.vp9.fmp4.m3u8", "application/vnd.apple.mpegurl"]);
  if (f.f.includes("mov")) l.push([t + "360p.mpeg4.mov", "video/quicktime"]);
  return l;
}
/* o: { gross: beste Fassung zuerst, stumm } */
function video(f, o = {}) {
  const v = document.createElement("video");
  v.crossOrigin = "anonymous"; v.playsInline = true; v.preload = "metadata"; v.controls = !o.stumm; v.muted = !!o.stumm;   // crossOrigin: sonst lässt sich kein Standbild entnehmen
  v.setAttribute("controlslist", "nodownload noremoteplayback"); v.setAttribute("aria-label", f.t);
  if (!o.stumm) v.poster = poster(f);
  v.innerHTML = quellen(f, o.gross).map(([u, t]) => `<source src="${esc(u)}" type="${esc(t)}">`).join("") + (f.ut && !o.stumm ? `<track kind="subtitles" srclang="de" label="Deutsch" src="${ORDNER}daten/filme/${f.id}.vtt">` : "");
  return v;
}
/* tu() einmal, sobald sich keine Fassung laden lässt: Fehler melden die einzelnen <source>, daher erst nachsehen, ob noch eine übrig ist */
const beiFehler = (v, tu) => { let t = 0; const sehen = () => { clearTimeout(t); t = setTimeout(() => { if (v.error || v.networkState === 3) { v.removeEventListener("error", sehen, true); tu(); } }, 60); }; v.addEventListener("error", sehen, true); };
return { ORDNER, esc, seite, poster, dauer, lizenz, lizenzUrl, video, beiFehler };
})();

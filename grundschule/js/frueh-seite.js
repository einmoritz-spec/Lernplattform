/* Sofort beim Start, sobald es <body> gibt */
if(document.documentElement.classList.contains("gs-dunkel"))document.body.classList.add("ab-dunkel");
/* Startseite: Himmel und Landschaft stehen vor dem ersten Bild (js/start-vorab.js) */
StartVorab.anfang();
/* Touch-Geräte: Textfelder nie von selbst öffnen (Tastatur) – erst nach eigenem Antippen.
   Erlaubt bleibt Fokus, solange schon getippt wird (Enter → nächste Zeile, Neuzeichnen beim Tippen),
   und wenn gerade direkt daneben getippt wurde (z. B. „Inhalt“-Platzhalter, „+ Teilziel“). Neu geöffnete Fenster fokussieren nichts. */
(function(){const fein=matchMedia("(pointer:fine)");let zuletzt=0,tipp=null,tippZeit=0;
const tf=e=>e&&(e.isContentEditable||e.tagName==="TEXTAREA"||(e.tagName==="INPUT"&&!/^(button|checkbox|radio|range|color|file|submit|reset|image|hidden)$/i.test(e.type)));
addEventListener("focusout",e=>{if(tf(e.target))zuletzt=Date.now()},true);
addEventListener("pointerdown",e=>{tipp=e.target;tippZeit=Date.now()},true);
const nah=f=>{if(!tipp||!tipp.isConnected||Date.now()-tippZeit>1000)return false;for(let x=f,i=0;x&&i<5;x=x.parentElement,i++)if(x.contains(tipp))return true;return false};
const orig=HTMLElement.prototype.focus;
HTMLElement.prototype.focus=function(o){if(!fein.matches&&tf(this)&&!tf(document.activeElement)&&Date.now()-zuletzt>1500&&!nah(this))return;return orig.call(this,o)};})();
/* Bilder mit data-ohne-bild-weg verschwinden, wenn es die Datei nicht gibt */
document.addEventListener("error",e=>{if(e.target.matches?.("img[data-ohne-bild-weg]"))e.target.remove()},true);

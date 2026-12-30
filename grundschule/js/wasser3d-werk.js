/* Rechnet die Netze für js/wasser3d.js abseits der Seite, gerufen von Wasser3D.lade() */
"use strict";
importScripts("wasser3d.js", "wasser3d-arten.js");
onmessage = e => { const { k, id, st } = e.data, Q = Wasser3D.netz(id, st); postMessage({ k, n: id + st, Q }, [Q.V.buffer, Q.I.buffer]); };

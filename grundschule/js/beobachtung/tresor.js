/* Tresor für Beobachtungen zu Kindern: alles liegt verschlüsselt im Browser dieses Geräts, lesbar nur nach Eingabe des Passworts.
   - Ein zufälliger Datenschlüssel (AES-GCM, 256 Bit) verschlüsselt jeden Eintrag einzeln; er selbst liegt nur mit dem Passwort verschlossen da
     (PBKDF2-SHA-256). Offen ist er nur im Arbeitsspeicher und verfällt nach RUHE Minuten ohne Bedienung, beim Öffnen der Tafel und beim Schließen.
   - localStorage: gsp.beob.k = { v, kid, salz, iv, dk } und je Eintrag gsp.beob.e.<id> = "iv.geheimtext". Weder Kind noch Fach oder Datum sind lesbar.
   - Nie im Sync (gemeinsam/sync.js), nie in Teilen-Links (gemeinsam/sicherung.js), nie an der Tafel, nie in der Suche.
     Die Sicherungsdatei enthält die Einträge nur verschlüsselt. Aufs andere Gerät: exportieren() / importieren().
   - Ohne Passwort gibt es keinen Weg zu den Einträgen. */
window.BeobTresor = (() => {
  "use strict";
  const K = "gsp.beob.k", E = "gsp.beob.e.", RUNDEN = 600000, RUHE = 10;
  const b64 = u => { let t = ""; u.forEach(b => t += String.fromCharCode(b)); return btoa(t); }, von = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  /* direkt schreiben: ein Fehler (Speicher voll) geht an die Oberfläche; die Speicherwache soll verschlüsselte Einträge nicht später doppelt nachtragen */
  const setze = (k, v) => window.Zusammen ? Zusammen.setRoh(k, v) : localStorage.setItem(k, v);
  const zufall = n => crypto.getRandomValues(new Uint8Array(n)), text = new TextEncoder(), klar = new TextDecoder();
  const kopf = () => { try { return JSON.parse(localStorage.getItem(K)); } catch { return null; } };
  const kann = () => !!window.crypto?.subtle;
  let dk = null, L = null, frist = 0, hoerer = null;

  async function ausPasswort(pw, salz) {
    const roh = await crypto.subtle.importKey("raw", text.encode(pw.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salz, iterations: RUNDEN, hash: "SHA-256" }, roh, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  const alsSchluessel = roh => crypto.subtle.importKey("raw", roh, "AES-GCM", false, ["encrypt", "decrypt"]);
  async function verschliessen(roh, pw, kid) { const salz = zufall(16), iv = zufall(12); return { v: 1, kid, salz: b64(salz), iv: b64(iv), dk: b64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await ausPasswort(pw, salz), roh))) }; }
  /* wirft bei falschem Passwort */
  const aufschliessen = async (k, pw) => new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: von(k.iv) }, await ausPasswort(pw, von(k.salz)), von(k.dk)));
  async function geheim(o, s = dk) { const iv = zufall(12); return b64(iv) + "." + b64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, s, text.encode(JSON.stringify(o))))); }
  async function lesen(t, s = dk) { const [iv, g] = t.split("."); return JSON.parse(klar.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: von(iv) }, s, von(g)))); }
  const schluessel = () => { const l = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(E)) l.push(k); } return l; };

  /* ---------- Schloss ---------- */
  const regen = () => { if (dk) frist = Date.now() + RUHE * 60e3; };
  function schliessen(still) { if (!dk) return; dk = null; L = null; if (!still) hoerer?.(); }
  ["pointerdown", "keydown"].forEach(e => addEventListener(e, () => { if (dk && Date.now() > frist) schliessen(); else regen(); }, { capture: true, passive: true }));
  setInterval(() => { if (dk && Date.now() > frist) schliessen(); }, 15e3);
  document.addEventListener("visibilitychange", () => { if (dk && Date.now() > frist) schliessen(); });
  addEventListener("hashchange", () => { if (/^#\/klasse/.test(location.hash)) schliessen(true); }); // gleich sehen alle mit
  addEventListener("pagehide", () => schliessen(true));

  async function anlegen(pw) {
    if (kopf()) throw new Error("schon da");
    const roh = zufall(32), k = await verschliessen(roh, pw, b64(zufall(6)));
    setze(K, JSON.stringify(k)); dk = await alsSchluessel(roh); roh.fill(0); L = []; regen();
    navigator.storage?.persist?.().catch(() => { }); // Browser soll die Einträge nicht von sich aus aufräumen
  }
  async function oeffnen(pw) {
    const roh = await aufschliessen(kopf(), pw), s = await alsSchluessel(roh); roh.fill(0);
    const l = []; for (const k of schluessel()) try { l.push({ ...await lesen(localStorage.getItem(k), s), id: k.slice(E.length) }); } catch { }
    dk = s; L = l; regen();
  }
  async function speichern(e) {
    if (!dk) throw new Error("zu");
    e.id ||= Date.now().toString(36) + b64(zufall(5)).replace(/\W/g, ""); e.t = Date.now();
    const { id, ...o } = e; setze(E + id, await geheim(o)); // voll → Fehler geht an die Oberfläche
    L = L.filter(x => x.id !== id).concat(e); return e;
  }
  function loeschen(ids) { ids = new Set([].concat(ids)); ids.forEach(id => localStorage.removeItem(E + id)); if (L) L = L.filter(x => !ids.has(x.id)); }
  async function passwortAendern(alt, neu) { const k = kopf(), roh = await aufschliessen(k, alt); setze(K, JSON.stringify(await verschliessen(roh, neu, k.kid))); roh.fill(0); }
  function allesLoeschen() { schluessel().forEach(k => localStorage.removeItem(k)); localStorage.removeItem(K); schliessen(); }

  /* ---------- auf ein anderes Gerät mitnehmen: Datei, weiter verschlüsselt ---------- */
  const exportieren = () => ({ art: "beobachtungen", v: 1, k: kopf(), e: Object.fromEntries(schluessel().map(k => [k.slice(E.length), localStorage.getItem(k)])) });
  /* fügt hinzu, was hier fehlt oder älter ist; pw = Passwort der Datei. abgleich(eintrag) darf die Kennung des Kindes anpassen */
  async function importieren(d, pw, abgleich) {
    if (d?.art !== "beobachtungen" || !d.k || !d.e) throw Object.assign(new Error("Datei"), { datei: true });
    const roh = await aufschliessen(d.k, pw), s = await alsSchluessel(roh), da = new Map((L || []).map(x => [x.id, x.t || 0])); let n = 0;
    if (!kopf()) { setze(K, JSON.stringify(await verschliessen(roh, pw, d.k.kid))); dk = s; L = []; regen(); }
    roh.fill(0); if (!dk) throw new Error("zu");
    for (const [id, t] of Object.entries(d.e)) {
      if (!/^\w+$/.test(id)) continue; let e; try { e = await lesen(t, s); } catch { continue; }
      if (da.has(id) && da.get(id) >= (e.t || 0)) continue;
      abgleich?.(e); setze(E + id, await geheim(e)); L = L.filter(x => x.id !== id).concat({ ...e, id }); n++;
    }
    return n;
  }
  return { kann, stand: () => !kopf() ? "neu" : dk ? "offen" : "zu", anlegen, oeffnen, schliessen, speichern, loeschen, passwortAendern, allesLoeschen, exportieren, importieren,
    alle: () => L || [], anzahlVerschlossen: () => schluessel().length, beiSchloss: f => { hoerer = f; } };
})();

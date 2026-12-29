// Mikrofon, Tonausgabe und Bewegungssensor. Nichts wird gespeichert oder gesendet.
let ac = null;
export function audio() {
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
  if (!ac || ac.state === 'closed') ac = new A({ latencyHint: 'interactive' });
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
}
export function audioZu() { if (ac && ac.state !== 'closed') ac.close().catch(() => {}); ac = null; }

export const MIKRO_FEHLER = {
  abgelehnt: 'Das Mikrofon ist gesperrt. Erlaube es in den Einstellungen des Browsers, oder arbeite mit dem Beispiel.',
  keins: 'Hier ist kein Mikrofon. Du kannst mit dem Beispiel arbeiten.',
  geht: 'Das Mikrofon lässt sich hier nicht öffnen. Du kannst mit dem Beispiel arbeiten.',
};
// ohne Echo- und Rauschunterdrückung, sonst verfälscht das Gerät das Signal
export async function mikrofon() {
  const a = audio();
  if (!a || !navigator.mediaDevices?.getUserMedia) return { fehler: 'geht' };
  let strom;
  try { strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
  catch (e) { return { fehler: /NotAllowed|Security/.test(e.name) ? 'abgelehnt' : /NotFound|Overconstrained/.test(e.name) ? 'keins' : 'geht' }; }
  const quelle = a.createMediaStreamSource(strom), analyse = a.createAnalyser();
  analyse.fftSize = 32768; analyse.smoothingTimeConstant = 0; quelle.connect(analyse);
  let zu = false; const extra = [];
  return {
    a, sr: a.sampleRate, quelle, analyse, extra,
    lies(out) { analyse.getFloatTimeDomainData(out); return out; },
    lebt: () => !zu && strom.getAudioTracks().some((t) => t.readyState === 'live'),
    zu() { if (zu) return; zu = true; strom.getTracks().forEach((t) => t.stop()); try { quelle.disconnect(); extra.forEach((n) => n.disconnect()); } catch {} },
  };
}
// Liefert die Abtastwerte in Blöcken mit genauer Zeit (Sekunden der Audio-Uhr)
export async function bloecke(m, rueck) {
  const a = m.a, stumm = a.createGain(); stumm.gain.value = 0; stumm.connect(a.destination); m.extra.push(stumm);
  if (a.audioWorklet) {
    const code = `registerProcessor('sn-strom', class extends AudioWorkletProcessor {
      constructor() { super(); this.b = new Float32Array(1024); this.n = 0; this.f = 0; }
      process(ein) { const x = ein[0] && ein[0][0]; if (x) { if (!this.n) this.f = currentFrame; this.b.set(x, this.n); this.n += x.length; if (this.n >= 1024) { this.port.postMessage({ f: this.f, x: this.b.slice() }); this.n = 0; } } return true; }
    });`;
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    try {
      await a.audioWorklet.addModule(url);
      const k = new AudioWorkletNode(a, 'sn-strom'); k.port.onmessage = (e) => rueck(e.data.x, e.data.f / a.sampleRate);
      m.quelle.connect(k); k.connect(stumm); m.extra.push(k); return;
    } catch {} finally { URL.revokeObjectURL(url); }
  }
  const k = a.createScriptProcessor(1024, 1, 1); k.onaudioprocess = (e) => rueck(Float32Array.from(e.inputBuffer.getChannelData(0)), e.playbackTime);
  m.quelle.connect(k); k.connect(stumm); m.extra.push(k);
}

export const SENSOR_FEHLER = {
  abgelehnt: 'Der Zugriff auf den Bewegungssensor wurde abgelehnt. Lade die Seite neu, um noch einmal gefragt zu werden.',
  keins: 'Dieses Gerät liefert keine Bewegungsdaten. Öffne die Seite auf einem Handy, oder arbeite mit den Beispielen.',
};
const ios = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// rueck({ t, ax, ay, az, rx, ry, rz }) mit Erdanziehung: ruhig auf dem Tisch ist az = +9,81
export async function bewegung(rueck) {
  const D = window.DeviceMotionEvent;
  if (!D) return { fehler: 'keins' };
  if (typeof D.requestPermission === 'function') {
    try { if ((await D.requestPermission()) !== 'granted') return { fehler: 'abgelehnt' }; } catch { return { fehler: 'abgelehnt' }; }
  }
  const vz = ios() ? -1 : 1; // Safari zählt die Achsen andersherum
  let da = null; const erst = new Promise((r) => { da = r; });
  const hoer = (e) => {
    const g = e.accelerationIncludingGravity; if (!g || g.x == null) return;
    da(true);
    const r = e.rotationRate || {};
    rueck({ t: e.timeStamp / 1000, ax: vz * g.x, ay: vz * g.y, az: vz * g.z, rx: r.alpha ?? NaN, ry: r.beta ?? NaN, rz: r.gamma ?? NaN });
  };
  addEventListener('devicemotion', hoer);
  const zu = () => removeEventListener('devicemotion', hoer);
  const ok = await Promise.race([erst, new Promise((r) => setTimeout(() => r(false), 1800))]);
  if (!ok) { zu(); return { fehler: 'keins' }; }
  return { zu };
}

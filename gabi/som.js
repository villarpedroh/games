// Som do jogo: narração, música e sininhos. Tudo passa por aqui para a música abaixar quando alguém fala.
let ac, mus, fala, atual = null, falando = null;
const cache = {};
export function acorda() {
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); mus = ac.createGain(); mus.gain.value = .5; mus.connect(ac.destination); fala = ac.createGain(); fala.gain.value = 1.15; fala.connect(ac.destination); }
  if (ac.state !== 'running') ac.resume();
  return ac;
}
export const baixa = url => cache[url] ||= fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }).catch(e => { delete cache[url]; throw e; });
export const abreSom = ab => new Promise((ok, no) => ac.decodeAudioData(ab, ok, no));
const som = async url => { const b = (await baixa(url)).slice(0); return new Promise((ok, no) => ac.decodeAudioData(b, ok, no)); };
export const volume = (v, s = .4) => { if (mus) { mus.gain.cancelScheduledValues(ac.currentTime); mus.gain.setTargetAtTime(v, ac.currentTime, s); } };
export async function musica(url, v = .5) {
  if (!ac || atual?.url === url) return; const antes = atual; atual = { url };
  if (antes?.s) { antes.g.gain.setTargetAtTime(0, ac.currentTime, .5); antes.s.stop(ac.currentTime + 2.5); }
  if (!url) { atual = null; return; }
  try { const b = await som(url); if (atual?.url !== url) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(1, ac.currentTime, .6); s.connect(g).connect(mus); s.start(); atual = { url, s, g }; volume(v); } catch { atual = null; }
}
// toca uma fala; devolve { dura, fim } com fim = promessa
export const narra = async url => toca(await som(url));
export function toca(b) {
  cala(); const s = ac.createBufferSource(); s.buffer = b; s.connect(fala);
  const fim = new Promise(ok => { s.onended = ok; }); s.start(); falando = s; return { dura: b.duration, fim };
}
export function cala() { try { falando?.stop(); } catch { /* já parou */ } falando = null; }
const ESC = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
export function nota(i, v = .2) { if (!ac) return; const t = ac.currentTime; for (const [m, k] of [[1, 1], [2.01, .35], [3.9, .12]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = ESC[i] * m; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v * k, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + 1.5 / m + .2); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 2); } }
export function some(i) { if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(ESC[i], t); o.frequency.exponentialRampToValueAtTime(ESC[i] / 5, t + .7); g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.0001, t + .8); o.connect(g).connect(ac.destination); o.start(); o.stop(t + .9); }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

// batidas: tambor da invocação, pancada macia da luta, acorde de festa
export function tambor(v = .3, f = 90) { if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f * .6, t + .18); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .28); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .3); }
export function festa() { [0, 2, 4, 7].forEach((i, k) => setTimeout(() => nota(i, .22), k * 90)); setTimeout(() => [0, 2, 4, 7].forEach(i => nota(i, .13)), 420); }

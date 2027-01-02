// O microfone. O som vira texto no servidor e não fica guardado em lugar nenhum.
let fluxo = null, ac = null, no = null, fonte = null, pedacos = null, nivel = 0, pico = 0, taxa = 48000, fica = false;
const sessao = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch { /* só no Safari */ } };
export const tem = () => !!navigator.mediaDevices?.getUserMedia;
export const agora = () => nivel;
export const maximo = () => pico;
// aberto = true deixa o microfone ligado entre uma fala e outra (página do controle)
export async function liga(aberto = false) { fica = aberto; await abre(); if (!aberto) solta(); }
async function abre() {
  if (fluxo?.active && no) { if (ac.state !== 'running') await ac.resume(); return; }
  if (!tem()) throw new Error('sem microfone'); sessao('play-and-record');
  fluxo = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: false } });
  ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') await ac.resume(); taxa = ac.sampleRate; await ac.audioWorklet.addModule('/gabi/mic-onda.js');
  fonte = ac.createMediaStreamSource(fluxo); no = new AudioWorkletNode(ac, 'onda', { numberOfOutputs: 1 });
  no.port.onmessage = e => { if (!pedacos) return; const c = e.data; let s = 0; for (const x of c) s += x * x; const db = 10 * Math.log10(s / c.length + 1e-9); nivel = nivel * .8 + .2 * Math.max(0, Math.min(1, (db + 50) / 40)); pico = Math.max(pico, nivel); pedacos.push(c); };
  const mudo = ac.createGain(); mudo.gain.value = 0; fonte.connect(no).connect(mudo).connect(ac.destination);
}
function solta() { if (fica) return; fluxo?.getTracks().forEach(t => t.stop()); ac?.close().catch(() => {}); fluxo = ac = no = fonte = null; sessao('playback'); }
export async function comeca() { await abre(); nivel = pico = 0; pedacos = []; }
// para e devolve { seg, pico, audio() } com audio() = WAV 16 kHz em base64
export function para() {
  const ps = pedacos || [], p = pico; pedacos = null; nivel = 0; const n = ps.reduce((a, c) => a + c.length, 0), sr = taxa; solta();
  return { seg: n / sr, pico: p, audio() {
    const t = new Float32Array(n); let o = 0; for (const c of ps) { t.set(c, o); o += c.length; }
    const k = sr / 16000, m = Math.floor(n / k), b = new DataView(new ArrayBuffer(44 + m * 2)), w = (i, s) => [...s].forEach((c, j) => b.setUint8(i + j, c.charCodeAt(0)));
    let mx = .02; for (const x of t) mx = Math.max(mx, Math.abs(x)); const g = Math.min(8, .9 / mx);
    w(0, 'RIFF'); b.setUint32(4, 36 + m * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 16000, true); b.setUint32(28, 32000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, m * 2, true);
    for (let i = 0; i < m; i++) { const a = Math.floor(i * k), z = Math.max(a + 1, Math.floor((i + 1) * k)); let s = 0; for (let j = a; j < z; j++) s += t[j] || 0; b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s / (z - a) * g)) * 32767, true); }
    const u = new Uint8Array(b.buffer); let r = ''; for (let i = 0; i < u.length; i += 8190) r += String.fromCharCode(...u.subarray(i, i + 8190)); return btoa(r);
  } };
}

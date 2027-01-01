// A voz do Mestre neste celular: busca os áudios antes da hora e toca um de cada vez.
import { ligado, abaixa } from './som.js';
let au = null, cache = new Map(), quer = true, atual = null;
try { quer = localStorage.getItem('fudeu.voz') !== 'nao'; } catch { /* ok */ }
export const vozLigada = () => quer, ouvindo = () => quer && ligado();
export function trocaVoz(v = !quer) { quer = v; try { localStorage.setItem('fudeu.voz', v ? 'sim' : 'nao'); } catch { /* ok */ } if (!v) cala(); return quer; }
// o iPhone só deixa tocar depois de um toque na tela: o mesmo <audio> é liberado uma vez e reaproveitado
const MUDO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let solto = false; export function libera() { if (solto || !quer) return; au ||= new Audio(); au.src = MUDO; au.play().then(() => { solto = true; }).catch(() => {}); }
addEventListener('pointerup', libera); addEventListener('keyup', libera);
export function busca(k, pede) { if (!ouvindo()) return null; if (!cache.has(k)) { const p = pede().then(b => b && b.size > 200 ? URL.createObjectURL(b) : null).catch(() => null); cache.set(k, p); p.then(u => { if (!u) setTimeout(() => cache.delete(k), 4000); }); if (cache.size > 60) { const [v, q] = cache.entries().next().value; cache.delete(v); q.then(u => u && URL.revokeObjectURL(u)); } } return cache.get(k); }
// espera o áudio ficar pronto por até "max" ms; devolve null se não der
export const pronto = (p, max) => p ? Promise.race([p, new Promise(o => setTimeout(() => o(null), max))]) : Promise.resolve(null);
export function fala(url) { cala(); au ||= new Audio(); const me = atual = { fim: null }; abaixa(true); const acabou = new Promise(o => { me.fim = v => { if (atual === me || !atual) abaixa(false); o(v); }; }); au.onended = au.onerror = () => me.fim(true); au.src = url;
  const comecou = au.play().then(() => true).catch(() => { me.fim(false); return false; }); return { comecou, acabou, parte: () => atual === me && au.duration > 0 ? Math.min(1, au.currentTime / Math.max(.3, au.duration - .35)) : null }; }
export function cala() { if (!atual) return; const a = atual; atual = null; au?.pause(); a.fim(false); }
document.addEventListener('visibilitychange', () => { if (!au || !atual) return; document.hidden ? au.pause() : au.play().catch(() => atual?.fim(false)); });

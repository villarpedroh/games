// A abertura: dez páginas de livro, narradas. Cada página: imagem, movimento de câmera e o que acontece em cada segundo.
import * as som from './som.js';
const V = n => `voz/p${n}.mp3`, I = n => `intro/p${n}.webp`;
// câmera: [zoom, x%, y%] do começo ao fim da página
const P = [
  { n: 1, img: I(1), de: [1.25, 50, 20], ate: [1, 50, 50], mus: 'musica/canto.mp3' },
  { n: 2, img: I(2), de: [1.12, 20, 60], ate: [1.12, 85, 60], cues: [0, 1, 2, 3, 4, 5, 6].map(i => [1.6 + i * .75, () => som.nota(i)]) },
  { n: 3, img: I(3), de: [1, 50, 50], ate: [1.45, 88, 50] },
  { n: 4, img: I(4), de: [1.7, 50, 100], ate: [1, 50, 50], escuro: 11.6, cues: [[0, () => som.volume(.28, 1)], [15, () => som.volume(.1, .8)], [18.2, () => som.volume(0, .3)]] },
  { n: 5, img: I(2), de: [1.05, 50, 50], ate: [1.15, 50, 60], cues: [[0, () => som.volume(.22)], [3.5, (g) => { g.cinza(.3); som.some(6); som.volume(.13); }], [5.8, (g) => { g.cinza(.6); som.some(4); som.volume(.06); }], [7.1, (g) => { g.cinza(1); som.some(1); som.volume(0, .2); }], [11.6, g => g.troca(I(5), [1.05, 70, 50], [1.5, 88, 58], 8)]] },
  { n: 6, img: I(6), de: [1.2, 30, 90], ate: [1, 50, 40] },
  { n: 7, img: I(7), de: [1, 50, 50], ate: [1.3, 50, 62], mus: 'musica/carrossel.mp3' },
  { n: 8, img: I(7), de: [1.9, 66, 66], ate: [2.2, 70, 64], cues: [[0, () => som.volume(.25)], [6.5, () => som.volume(0, .3)], [7.9, g => { g.troca(I(8), [1.12, 50, 50], [1, 50, 50], 15, .25); som.nota(6, .15); som.nota(2, .12); }], [17, () => som.volume(.22, 1)]] },
  { n: 9, img: I(9), de: [1.25, 15, 70], ate: [1, 60, 40], cues: [[2, () => [0, 2, 4, 6].forEach((i, k) => setTimeout(() => som.nota(i, .12), k * 140))], [5, () => som.volume(.4, 1)]] },
  { n: 10, poster: true, cues: [[0, () => som.volume(.45)], [2.6, () => som.volume(0, .25)]] },
];
const pinta = async u => { const i = new Image(); i.src = u; try { await i.decode(); } catch { /* segue sem ela */ } return i; };
export function prepara() { P.slice(0, 3).forEach(p => { pinta(p.img); som.baixa(V(p.n)).catch(() => {}); }); }
export async function passa(el) {
  let fora = false, pula, timers = []; const pulou = new Promise(ok => { pula = () => { fora = true; ok(); }; });
  el.replaceChildren(); el.hidden = false; el.classList.remove('sai');
  const b = document.createElement('button'); b.className = 'pular'; b.textContent = 'Pular'; b.onclick = e => { e.stopPropagation(); pula(); }; el.append(b);
  const tecla = e => { if (e.key === 'Escape') pula(); }; addEventListener('keydown', tecla);
  const anda = (i, de, ate, s) => { const k = ([z, x, y]) => ({ transform: `scale(${z})`, transformOrigin: `${x}% ${y}%` }); i.style.transformOrigin = `${ate[1]}% ${ate[2]}%`; i.animate([k(de), k(ate)], { duration: s * 1000, easing: 'cubic-bezier(.35,0,.5,1)', fill: 'forwards' }); };
  let img; const g = {
    async troca(u, de, ate, s, f = .9) { const i = await pinta(u); if (fora) return; i.alt = ''; i.className = 'pag'; const a = img; img = i; el.insertBefore(i, b); i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: f * 1000, fill: 'forwards' }); anda(i, de, ate, s); setTimeout(() => a?.remove(), f * 1000 + 80); },
    cinza(v) { img.style.transition = 'filter 1.1s'; img.style.filter = `grayscale(${v}) brightness(${1 - v * .06})`; },
  };
  const espera = ms => Promise.race([new Promise(o => timers.push(setTimeout(o, ms))), pulou]);
  for (const [k, p] of P.entries()) {
    if (fora) break; P.slice(k + 1, k + 3).forEach(q => { if (q.img) pinta(q.img); som.baixa(V(q.n)).catch(() => {}); });
    if (p.n === 8) pinta(I(8)); if (p.n === 4) pinta(I(5));
    await som.baixa(V(p.n)).catch(() => {}); if (fora) break;
    if (p.mus) som.musica(p.mus, .42);
    if (p.poster) { el.classList.add('sai'); b.remove(); } else await g.troca(p.img, p.de, p.ate, 24, k ? .9 : 1.4);
    if (fora) break; if (p.escuro) img.animate([{ filter: 'brightness(.38)' }, { filter: 'brightness(.5)', offset: .9 }, { filter: 'brightness(1)' }], { duration: p.escuro * 1000, fill: 'forwards' });
    let f = null; try { f = await som.narra(V(p.n)); } catch { /* sem som: a página fica um tempo na tela */ }
    (p.cues || []).forEach(([t, faz]) => timers.push(setTimeout(() => { if (!fora) faz(g); }, t * 1000)));
    await Promise.race([f ? f.fim : espera(9000), pulou]); if (!fora) await espera(p.poster ? 300 : 650);
  }
  timers.forEach(clearTimeout); removeEventListener('keydown', tecla); som.cala(); if (fora) som.musica(null);
  el.classList.add('sai'); setTimeout(() => { el.hidden = true; el.replaceChildren(); }, 900);
}

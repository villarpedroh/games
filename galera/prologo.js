// Prólogo: o que é O Avesso, contado pelo Mestre. Fica por cima de qualquer tela, e dá para pular.
import { el, folha, IC } from './luta.js';
import { som, acorda, ligado, alterna, musica, abaixa } from './som.js';
// Cada página: [texto, som, imagem, áudio, movimento]
const PROLOGO = [
  ['Este é o Rio de Janeiro, a Cidade Maravilhosa. Aqui tem praia, montanha, samba, e gente que aplaude o pôr do sol.', 'agua', 'rio', 'p1'],
  ['Nós amamos sair. Praia, cinema, um bar com os amigos até tarde.', '', 'amigos', 'p2'],
  ['Mas tem uma coisa que todo carioca faz. Alguém diz: “Vamos à praia semana que vem?” Todos respondem: “Vamos marcar!” E ninguém marca nada.', '', 'tchau', 'p3'],
  ['Cada vez que isso acontece, um restinho de magia sobra no ar. Ninguém percebe.', 'luz', 'cadeiras', 'p4'],
  ['Com o tempo, todos esses restinhos se juntaram. E criaram O Avesso.', 'sombra', 'dois', 'p5', 'sobe'],
  ['É o mesmo Rio, com as mesmas ruas e as mesmas praias. Só que mágico. O mar pode estar no céu, os pombos usam colete, e uma promessa vale mais que dinheiro.', 'luz', 'avesso', 'p6', 'vira'],
  ['Hoje é Réveillon. Vocês estão em Copacabana, de branco, com o pé na água. E estão prestes a fazer uma promessa.', 'agua', 'reveillon', 'p7'],
];
// Entra mais tarde na história, quando um personagem explica por que as coisas estão sumindo.
const PROBLEMA = [
  ['No Avesso, nenhuma promessa quebrada desaparece. Elas ficam guardadas por toda parte, como fitas de luz.', 'luz', 'avesso', 'q1'],
  ['Mas alguém começou a levar essas promessas embora. Uma por uma.', 'sombra', 'levadas', 'q2', 'alto'],
  ['E a cada promessa que some, o Rio esquece alguma coisa. Um bar. Uma música. Um amigo.', 'sumiu', 'levadas', 'q3', 'baixo'],
];
export const visto = () => { try { return localStorage.getItem('fudeu.prologo2') === 'sim'; } catch { return false; } };
export const prologo = depois => cutscene(PROLOGO, 'Prólogo', 'tema', 'Vamos', () => { try { localStorage.setItem('fudeu.prologo2', 'sim'); } catch { /* ok */ } depois?.(); });
export const problema = depois => cutscene(PROBLEMA, 'O problema', 'misterio', 'Continuar', depois);
function cutscene(PAG, titulo, trilha, ultimo, depois = () => {}) {
  if (document.querySelector('.pro')) return; acorda();
  const T = el('div', 'pro'), bg = el('div', 'pbg'), fo = el('div', 'pfo'), cx = el('div', 'ptx'), tx = el('p'), pe = el('div', 'ppe'), pts = el('div', 'pts'), topo = el('div', 'ptopo');
  T.setAttribute('role', 'dialog'); T.setAttribute('aria-label', titulo); tx.setAttribute('aria-live', 'polite'); PAG.forEach(() => pts.append(el('i')));
  const pular = el('button', 'pular', 'Pular'), mudo = el('button', 'ic'), vai = el('button', 'pular vai', 'Continuar'); pe.append(pts, vai); cx.append(tx, pe); topo.append(mudo, pular); T.append(bg, fo, cx, topo); document.body.append(T);
  const icone = () => { mudo.innerHTML = ligado() ? IC.som : IC.mudo; mudo.setAttribute('aria-label', ligado() ? 'Desligar o som' : 'Ligar o som'); };
  const voz = new Audio(); voz.preload = 'auto'; let n = -1, raf = 0, espera = 0, t0 = 0, morto = false, cheio = false, falando = false, pal = [];
  for (const p of PAG) { const x = new Image(); x.src = `img/cut_${p[2]}.webp`; }
  const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function pagina(k) {
    if (morto) return; if (k >= PAG.length) return fim(true); n = k; clearTimeout(espera); cancelAnimationFrame(raf); cheio = falando = false; T.dataset.p = k + 1; [...pts.children].forEach((p, i) => p.classList.toggle('on', i <= k));
    const f = el('div', 'pq ' + (PAG[k][4] || (k % 2 ? 'sai' : ''))); f.style.backgroundImage = `url(img/cut_${PAG[k][2]}.webp)`; const v = [...fo.children]; fo.append(f); setTimeout(() => v.forEach(x => x.remove()), 1100); bg.style.backgroundImage = f.style.backgroundImage;
    tx.replaceChildren(); let soma = 0; pal = PAG[k][0].split(' ').map(w => { const s = el('span', '', w); tx.append(s, ' '); const a = soma; soma += w.length + 1 + (/[.!?]”?$/.test(w) ? 8 : /[,:]$/.test(w) ? 3 : 0); return [s, a]; }); pal.forEach(p => p[1] /= soma); vai.textContent = k === PAG.length - 1 ? ultimo : 'Continuar'; if (PAG[k][1]) som(PAG[k][1]);
    const fala = () => { if (morto || n !== k) return; t0 = performance.now(); raf = requestAnimationFrame(anda); if (!ligado()) return; voz.src = `voz/${PAG[k][3]}.mp3`; voz.play().then(() => { falando = true; abaixa(true); }).catch(() => { falando = false; }); }; espera = setTimeout(fala, k ? 750 : 900);
  }
  function anda() { if (morto) return; const d = falando && voz.duration ? voz.currentTime / (voz.duration - .5) : (performance.now() - t0) / (PAG[n][0].length * 62); for (const [s, a] of pal) if (a <= d) s.classList.add('on'); if (d >= 1) return mostra(); raf = requestAnimationFrame(anda); }
  const mostra = () => { cheio = true; cancelAnimationFrame(raf); pal.forEach(p => p[0].classList.add('on')); };
  voz.onended = () => { if (!falando || morto) return; falando = false; abaixa(false); mostra(); if (n < PAG.length - 1) { const k = n; espera = setTimeout(() => n === k && pagina(k + 1), 1300); } };
  const calaBoca = () => { falando = false; abaixa(false); voz.pause(); };
  const avanca = () => { if (!cheio) return mostra(); calaBoca(); som('toque'); pagina(n + 1); };
  function fim(tudo) { if (morto) return; morto = true; clearTimeout(espera); cancelAnimationFrame(raf); calaBoca(); removeEventListener('keydown', tecla, true); document.removeEventListener('visibilitychange', some); T.classList.add('foi'); musica(null); setTimeout(() => T.remove(), parado ? 0 : 450); if (tudo) som('luz'); depois(); }
  const tecla = e => { if (e.key === 'Escape') { e.stopPropagation(); fim(); } else if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); e.stopPropagation(); avanca(); } };
  const some = () => { if (document.hidden) { if (falando) voz.pause(); } else if (falando) voz.play().catch(() => {}); };
  addEventListener('keydown', tecla, true); document.addEventListener('visibilitychange', some); document.activeElement?.blur();
  T.onclick = e => { if (!e.target.closest('button')) avanca(); }; vai.onclick = () => { mostra(); avanca(); }; pular.onclick = () => fim(); mudo.onclick = () => { if (!alterna()) { t0 = performance.now() - (voz.duration ? voz.currentTime / voz.duration : 0) * PAG[n][0].length * 62; calaBoca(); } icone(); }; icone(); musica(trilha); pagina(0);
}
export function sobreAvesso() { folha((d, f) => { const h = el('h2', '', 'O que é O Avesso?'); h.style.fontSize = '38px'; d.append(h); const l = el('ul', 'ls sob'); for (const [a, b] of [
  ['O mesmo Rio, do outro lado', 'As mesmas ruas e a mesma praia, mas feitas de magia. Quase ninguém sabe que existe.'],
  ['Como ele nasceu', 'Cada “vamos marcar” que não acontece deixa um restinho de magia no ar. Com o tempo, esses restinhos criaram O Avesso.'],
  ['Promessas têm poder', 'No Avesso, uma promessa vale mais que dinheiro. Cumprir uma é a magia mais forte que existe.'],
  ['Lá vocês aparecem como são', 'Orelha pontuda, chifre, barba de anão. O rosto continua o mesmo.']]) { const i = el('li'); i.append(el('b', '', a), b); l.append(i); } const v = el('button', 'b o', 'Ver o prólogo'), x = el('button', 'b s', 'Fechar'); v.onclick = () => { f(); prologo(); }; x.onclick = f; d.append(l, v, x); }); }

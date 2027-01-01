// Prólogo: o que é O Avesso, contado pelo Mestre. Fica por cima de qualquer tela, e dá para pular.
import { el, folha, IC } from './luta.js';
import { som, acorda, ligado, alterna, musica, abaixa } from './som.js';
const PAG = [
  ['O Rio tem um lado de dentro e um lado do avesso.', 'agua'],
  ['Toda vez que alguém aqui diz “vamos marcar!” e não marca, sobra um restinho de magia. Um “aparece lá em casa”. Um “te ligo amanhã”. Ninguém percebe. Mas ela vai pra algum lugar.', 'luz'],
  ['Vai pro Avesso: o mesmo Rio, as mesmas ruas, só que lá as promessas têm peso. E numa cidade que promete tanto, imagina o tamanho da bagunça.', 'sombra'],
  ['Só que agora alguém está recolhendo as promessas quebradas. Uma por uma. E a cada promessa que some, a cidade esquece alguma coisa. Um bar. Uma música. Um amigo.', 'sumiu'],
  ['Hoje é Réveillon. Vocês estão em Copacabana, de branco, com o pé na água. E estão prestes a prometer uma coisa.', 'agua'],
];
export const visto = () => { try { return localStorage.getItem('fudeu.prologo') === 'sim'; } catch { return false; } };
export function prologo(depois = () => {}) {
  if (document.querySelector('.pro')) return; acorda();
  const T = el('div', 'pro'), bg = el('div', 'pbg'), fo = el('div', 'pfo'), cx = el('div', 'ptx'), tx = el('p'), pe = el('div', 'ppe'), pts = el('div', 'pts'), topo = el('div', 'ptopo');
  T.setAttribute('role', 'dialog'); T.setAttribute('aria-label', 'Prólogo'); tx.setAttribute('aria-live', 'polite'); PAG.forEach(() => pts.append(el('i')));
  const pular = el('button', 'pular', 'Pular'), mudo = el('button', 'ic'), vai = el('button', 'pular vai', 'Continuar'); pe.append(pts, vai); cx.append(tx, pe); topo.append(mudo, pular); T.append(bg, fo, cx, topo); document.body.append(T);
  const icone = () => { mudo.innerHTML = ligado() ? IC.som : IC.mudo; mudo.setAttribute('aria-label', ligado() ? 'Desligar o som' : 'Ligar o som'); };
  const voz = new Audio(); voz.preload = 'auto'; let n = -1, raf = 0, espera = 0, t0 = 0, morto = false, cheio = false, falando = false, pal = [];
  for (let i = 1; i <= PAG.length; i++) { const x = new Image(); x.src = `img/prologo_${i}.webp`; }
  const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function pagina(k) {
    if (morto) return; if (k >= PAG.length) return fim(true); n = k; clearTimeout(espera); cancelAnimationFrame(raf); cheio = falando = false; T.dataset.p = k + 1; [...pts.children].forEach((p, i) => p.classList.toggle('on', i <= k));
    const f = el('div', 'pq'); f.style.backgroundImage = `url(img/prologo_${k + 1}.webp)`; const v = [...fo.children]; fo.append(f); setTimeout(() => v.forEach(x => x.remove()), 1100); bg.style.backgroundImage = f.style.backgroundImage;
    tx.replaceChildren(); let soma = 0; pal = PAG[k][0].split(' ').map(w => { const s = el('span', '', w); tx.append(s, ' '); const a = soma; soma += w.length + 1 + (/[.!?]”?$/.test(w) ? 8 : /[,:]$/.test(w) ? 3 : 0); return [s, a]; }); pal.forEach(p => p[1] /= soma); vai.textContent = k === PAG.length - 1 ? 'Vamos' : 'Continuar'; som(PAG[k][1]);
    const fala = () => { if (morto || n !== k) return; t0 = performance.now(); raf = requestAnimationFrame(anda); if (!ligado()) return; voz.src = `voz/prologo_${k + 1}.mp3`; voz.play().then(() => { falando = true; abaixa(true); }).catch(() => { falando = false; }); }; espera = setTimeout(fala, k ? 750 : 900);
  }
  function anda() { if (morto) return; const d = falando && voz.duration ? voz.currentTime / (voz.duration - .5) : (performance.now() - t0) / (PAG[n][0].length * 62); for (const [s, a] of pal) if (a <= d) s.classList.add('on'); if (d >= 1) return mostra(); raf = requestAnimationFrame(anda); }
  const mostra = () => { cheio = true; cancelAnimationFrame(raf); pal.forEach(p => p[0].classList.add('on')); };
  voz.onended = () => { if (!falando || morto) return; falando = false; abaixa(false); mostra(); if (n < PAG.length - 1) { const k = n; espera = setTimeout(() => n === k && pagina(k + 1), 1300); } };
  const calaBoca = () => { falando = false; abaixa(false); voz.pause(); };
  const avanca = () => { if (!cheio) return mostra(); calaBoca(); som('toque'); pagina(n + 1); };
  function fim(tudo) { if (morto) return; morto = true; clearTimeout(espera); cancelAnimationFrame(raf); calaBoca(); removeEventListener('keydown', tecla, true); document.removeEventListener('visibilitychange', some); try { localStorage.setItem('fudeu.prologo', 'sim'); } catch { /* ok */ } T.classList.add('foi'); musica(null); setTimeout(() => T.remove(), parado ? 0 : 450); if (tudo) som('luz'); depois(); }
  const tecla = e => { if (e.key === 'Escape') { e.stopPropagation(); fim(); } else if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); e.stopPropagation(); avanca(); } };
  const some = () => { if (document.hidden) { if (falando) voz.pause(); } else if (falando) voz.play().catch(() => {}); };
  addEventListener('keydown', tecla, true); document.addEventListener('visibilitychange', some); document.activeElement?.blur();
  T.onclick = e => { if (!e.target.closest('button')) avanca(); }; vai.onclick = () => { mostra(); avanca(); }; pular.onclick = () => fim(); mudo.onclick = () => { if (!alterna()) { t0 = performance.now() - (voz.duration ? voz.currentTime / voz.duration : 0) * PAG[n][0].length * 62; calaBoca(); } icone(); }; icone(); musica('tema'); pagina(0);
}
export function sobreAvesso() { folha((d, f) => { const h = el('h2', '', 'O que é O Avesso?'); h.style.fontSize = '38px'; d.append(h); const l = el('ul', 'ls sob'); for (const [a, b] of [
  ['O mesmo Rio, do outro lado', 'As mesmas ruas e a mesma praia, mas feitas de magia. Quase ninguém sabe que existe.'],
  ['A magia vem das promessas', 'Todo “vamos marcar” que não acontece deixa um restinho de magia, e ela vai parar lá.'],
  ['Cumprir é mais forte que quebrar', 'Uma promessa cumprida é a magia mais poderosa que existe.'],
  ['Lá vocês aparecem como são', 'Orelha pontuda, chifre, barba de anão. O rosto continua o mesmo.'],
  ['O problema', 'Alguém está recolhendo as promessas quebradas. Quanto mais some, mais a cidade esquece.'],
  ['O objetivo', 'Descobrir quem está fazendo isso, antes que a cidade esqueça vocês.']]) { const i = el('li'); i.append(el('b', '', a), b); l.append(i); } const v = el('button', 'b o', 'Ver o prólogo'), x = el('button', 'b s', 'Fechar'); v.onclick = () => { f(); prologo(); }; x.onclick = f; d.append(l, v, x); }); }

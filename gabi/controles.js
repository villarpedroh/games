// Os controles da Gabi: falar, escolher uma figura, jogar o dado e lutar. Servem na própria tela e no celular.
import * as mic from './mic.js';
const $ = (t, c, h = '') => { const e = document.createElement(t); if (c) e.className = c; if (t === 'button') e.type = 'button'; e.innerHTML = h; return e; };
const MIC = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="22" y="6" width="20" height="34" rx="10"/><path d="M13 30c0 11 8 19 19 19s19-8 19-19M32 49v9M22 58h20" fill="none" stroke-width="5" stroke-linecap="round"/></svg>';
const LAPIS = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="14" width="52" height="36" rx="7" fill="none" stroke-width="5"/><path d="M15 25h3M25 25h3M36 25h3M46 25h3M15 33h3M25 33h3M36 33h3M46 33h3M20 42h24" stroke-width="5" stroke-linecap="round"/></svg>';
const DE_NOVO = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M50 22A21 21 0 1 0 53 36M52 9v14H38" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// dado de 20 lados, com o número no triângulo da frente
export const D20 = '<svg viewBox="-104 -112 208 224" aria-hidden="true"><g stroke="#352a5c" stroke-width="5" stroke-linejoin="round"><path d="M0-100L87-50V50L0 100L-87 50V-50Z" fill="#f0258c"/><path d="M0-100L-52 30L-87-50Z" fill="#ff5fae"/><path d="M0-100L52 30L87-50Z" fill="#d81a7b"/><path d="M-87-50L-52 30L-87 50Z" fill="#e8409a"/><path d="M87-50L52 30L87 50Z" fill="#b81268"/><path d="M-52 30L-87 50L0 100Z" fill="#c9176f"/><path d="M52 30L87 50L0 100Z" fill="#a5105b"/><path d="M-52 30H52L0 100Z" fill="#d81a7b"/><path d="M0-100L52 30H-52Z" fill="#ff7cc0"/></g><text x="0" y="17" text-anchor="middle" font-size="46" fill="#fff" stroke="#352a5c" stroke-width="9" stroke-linejoin="round" paint-order="stroke">20</text></svg>';
export function controles(el, { manda, repete, falhou, comeca, acabou, local }) {
  let chave = '', gravando = null, ocupado = false, E = null, preso = false, tMax, quadro;
  const limpa = () => { clearTimeout(tMax); cancelAnimationFrame(quadro); if (gravando) { gravando = null; mic.para(); acabou?.(); } };
  const aviso = t => { const a = el.querySelector('.recado'); if (a) { a.textContent = t; a.hidden = !t; } };
  async function envia(op, d) {
    if (ocupado) return; ocupado = true; el.classList.add('indo'); aviso('');
    try { const r = await manda(op, d); if (r?.vazio) surdo(); }
    catch (x) { nega(); if (x.message === 'ouvido' || x.message === 'som') surdo(); else aviso('A internet tropeçou. Tenta de novo?'); el.classList.remove('espera'); }
    ocupado = false; el.classList.remove('indo');
  }
  const surdo = () => { nega(); if (falhou) falhou(); else aviso('Não ouvi direito. Fala de novo?'); };
  const nega = () => { el.classList.remove('nega'); void el.offsetWidth; el.classList.add('nega'); };
  // botão de falar: segurar e soltar, ou um toque para abrir e outro para fechar
  function fala(b, { maxi, silencio, pronto, erro }) {
    let desde = 0, seg = false, aperta = false;
    const medidor = () => { const n = mic.agora(); b.style.setProperty('--n', n.toFixed(2)); if (gravando === b) { const t = performance.now(); if (n > .3) { b.falou = true; b.ult = t; } if (!seg && b.falou && t - b.ult > silencio) return fecha(); quadro = requestAnimationFrame(medidor); } };
    const abre = async () => {
      if (ocupado || gravando || preso) return; preso = true; b.classList.add('ligando'); b.falou = false; b.ult = 0; comeca?.();
      try { await mic.comeca(); } catch { preso = false; b.classList.remove('ligando'); acabou?.(); erro?.(); return; }
      preso = false; if (!b.isConnected) { mic.para(); acabou?.(); return; }
      gravando = b; desde = performance.now(); b.classList.remove('ligando'); b.classList.add('ouvindo'); if (!aperta) seg = false; medidor(); clearTimeout(tMax); tMax = setTimeout(fecha, maxi);
    };
    const fecha = () => { if (gravando !== b) return; gravando = null; clearTimeout(tMax); cancelAnimationFrame(quadro); b.classList.remove('ouvindo'); b.style.setProperty('--n', 0); const r = mic.para(); acabou?.(); pronto(r); };
    b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch { /* sem captura */ } aperta = true; seg = true; if (gravando === b) { seg = false; aperta = false; fecha(); } else { b.t0 = performance.now(); abre(); } };
    const sobe = () => { if (!aperta) return; aperta = false; if (gravando === b && performance.now() - b.t0 > 500 && performance.now() - desde > 250) fecha(); else seg = false; };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = sobe; b.oncontextmenu = e => e.preventDefault();
    b.onkeydown = e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (e.repeat) return; seg = false; gravando === b ? fecha() : abre(); };
  }
  const microfone = op => {
    const b = $('button', 'mic', MIC); b.setAttribute('aria-label', 'Falar');
    fala(b, { maxi: 20000, silencio: 2300, erro: () => aviso('O microfone não abriu. Dá para usar o teclado.'), pronto: r => { if (r.seg < .35 || r.pico < .06) { surdo(); return; } envia(op, { audio: r.audio() }); } }); return b;
  };
  const teclado = op => {
    const b = $('button', 'mini tecla', LAPIS); b.setAttribute('aria-label', 'Escrever');
    b.onclick = () => { limpa(); if (el.querySelector('form')) { el.querySelector('form').remove(); return; } const f = $('form', 'escreve', '<input maxlength="300" autocomplete="off" enterkeyhint="send" aria-label="O que a Gabi disse" placeholder="O que a Gabi disse?"><button type="submit">Pronto</button>'), i = f.firstChild; f.onsubmit = e => { e.preventDefault(); if (i.value.trim()) { envia(op, { txt: i.value.trim() }); i.blur(); } }; el.append(f); i.focus(); }; return b;
  };
  const monta = e => {
    limpa(); el.replaceChildren(); el.classList.remove('indo'); ocupado = false; const k = e?.etapa; el.dataset.etapa = k || ''; if (!k) return;
    const r = $('p', 'recado'); r.hidden = true; el.append(r); if (e.erro && k === 'ouvindo') aviso(e.erro);
    if (k === 'ouvindo') {
      const l = $('div', 'linha'); l.append(teclado('fala'), microfone('fala')); if (repete) { const b = $('button', 'mini', DE_NOVO); b.setAttribute('aria-label', 'Ouvir de novo'); b.onclick = repete; l.append(b); } else l.append($('span', 'mini vago'));
      const o = $('div', 'opcoes'); (e.opcoes || []).forEach(x => { const b = $('button', 'carta', '<i></i><span></span>'); b.firstChild.textContent = x.icone; b.lastChild.textContent = x.txt; b.onclick = () => envia('fala', { txt: x.txt }); o.append(b); }); el.append(l, o);
    } else if (k === 'dado') {
      const b = $('button', 'joga', `<i class="d20">${D20}</i><span>Joga o dado!</span>`); b.onclick = () => envia('dado', {}); el.append(b);
    } else if (k === 'invocando' && e.invoca && e.invoca.q < 3) {
      const l = $('div', 'linha'); l.append(teclado('responde'), microfone('responde'), $('span', 'mini vago')); el.append(l, $('p', 'dica', ['Como se chama?', 'Que barulho faz?', 'Do que tem medo?'][e.invoca.q]));
    } else if (k === 'luta') {
      const l = $('div', 'golpes'), bate = (d) => { if (ocupado) return; el.classList.add('espera'); envia('golpe', d); if (!local) setTimeout(() => el.classList.remove('espera'), 5200); };
      const v = $('button', 'golpe grita', '<i>📣</i><span>GRITA!</span>'); fala(v, { maxi: 3200, silencio: 700, erro: () => bate({ tipo: 'voz', forca: .75 }), pronto: r => bate({ tipo: 'voz', forca: r.pico }) });
      const d = $('button', 'golpe', '<img src="/gabi/gente/dahu.webp" alt=""><span>Dahu!</span>'), f = $('button', 'golpe', '<i>💛</i><span>Família!</span>'); d.onclick = () => bate({ tipo: 'dahu' }); f.onclick = () => bate({ tipo: 'familia' }); l.append(v, d, f); el.append(l);
    } else if (!local) el.append($('p', 'olha', `<i>${k === 'fim' ? '🌟' : '📺'}</i><span>${k === 'fim' ? 'Até amanhã, Gabi!' : k === 'inicio' ? 'Comecem pela TV' : 'Olha para a TV'}</span>`));
  };
  return {
    mostra(e) { E = e; const c = e ? [e.etapa, e.rodada, e.invoca?.q, e.erro, e.etapa === 'luta' ? 0 : ''].join() : ''; if (c === chave) return; chave = c; monta(e); },
    solta() { el.classList.remove('espera'); }, trava() { el.classList.add('espera'); },
  };
}

// Páginas de ajuda: como jogar e como lutar.
import { el, folha } from './luta.js';
const ler = k => { try { return localStorage.getItem('fudeu.' + k) === 'sim'; } catch { return true; } }, marca = k => { try { localStorage.setItem('fudeu.' + k, 'sim'); } catch { /* ok */ } };
function pagina(titulo, itens, botoes = []) { folha((d, f) => { const h = el('h2', '', titulo); h.style.fontSize = '38px'; d.append(h); const l = el('ol', 'ls passos'); for (const [a, b] of itens) { const i = el('li'); i.append(el('b', '', a), b); l.append(i); } d.append(l); for (const [t, c, g] of botoes) { const b = el('button', 'b ' + c, t); b.onclick = () => { f(); g?.(); }; d.append(b); } }); }
export const comoJogar = (avesso) => pagina('Como jogar', [
  ['Junte o grupo', 'Uma pessoa cria a mesa e convida os outros. Cada um entra com o próprio celular ou computador e escolhe um herói.'],
  ['Ouça o Mestre', 'O Mestre é uma IA. Ele conta a história, faz as vozes dos personagens e pergunta o que vocês fazem.'],
  ['Escreva qualquer coisa', 'Não existe resposta certa. Diga o que o seu herói faz ou fala. Vocês também podem agir juntos.'],
  ['Role o dado', 'Quando a ação pode dar errado, você rola um dado de 20 lados. Quanto maior o número, melhor.'],
  ['Viva o resultado', 'Errar não trava a história. Ela só segue por outro caminho.']], [['O que é O Avesso?', 'o', avesso], ['Fechar', 's']]);
export const comoLutar = () => { marca('lutou'); pagina('Como lutar', [
  ['Ande', 'Toque em um quadrado amarelo. Cada herói anda até 6 quadrados por rodada, ou mais.'],
  ['Use a sua ação', 'Toque em um golpe e depois no alvo. Você tem uma ação por rodada.'],
  ['Use o bônus', 'Golpes com borda verde usam o bônus. É um extra, além da ação.'],
  ['Ou escreva uma ideia', 'Jogar areia nos olhos, negociar, derrubar o guarda-sol: o Mestre decide o teste.'],
  ['Termine a vez', 'Quando todos tocarem em Terminar, os inimigos agem.']], [['Entendi', '']]); };
export const primeiraLuta = () => { if (!ler('lutou')) comoLutar(); };

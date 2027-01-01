// A cena: conversa, exploração e escolhas. Cada pessoa escreve a própria ação; o Mestre junta tudo.
// Fases: 'agir' (todo mundo escreve) -> 'mestre' (pensa) -> 'rolar' (cada um rola o seu) -> 'mestre' -> 'agir'...
import { ficha, HEROIS, PERICIAS } from './regras.js';
import { adivinhar } from './motor.js';
import { jeitoOk } from './vozes.js';
export const DIA = 864e5;
export const PESSOAS = { murillo: ['Murillo', '#c8742f'], paula: ['Paula', '#c23b3b'], gr: ['GR', '#5a8f4a'], leo: ['Leo', '#3f6fae'], enzo: ['Enzo', '#8a8f9c'], barbosa: ['Barbosa', '#5d4a86'], sindico: ['O Síndico', '#c9b48a'], flanelinha: ['Flanelinha', '#3fb8b0'], barraqueiro: ['Barraqueiro', '#d8503f'], pombos: ['Pombos', '#8b90a3'] };
export const FUNDOS = { boteco: 'O boteco do Murillo', rua: 'Rua', praia: 'Praia de Copacabana' };
const txt = (t, n) => String(t ?? '').replace(/[\u0000-\u0009\u000b-\u001f<>]/g, '').trim().slice(0, n);
const tem = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
export const regra = m => { throw Object.assign(new Error(m), { regra: true }); };
// O que o Mestre devolve passa por aqui: nada estranho entra no jogo.
export function limpar(r, c) {
  const quem = q => q === 'mestre' || c.herois.includes(q) || tem(PESSOAS, q) ? q : 'mestre';
  const blocos = (Array.isArray(r?.blocos) ? r.blocos : []).slice(0, 14).map(b => ({ quem: quem(b?.quem), txt: txt(b?.txt, 700), ...(jeitoOk(b?.jeito) ? { jeito: jeitoOk(b.jeito) } : {}) })).filter(b => b.txt);
  const testes = (Array.isArray(r?.testes) ? r.testes : []).slice(0, 6).map((t, i) => ({ id: 't' + i, herois: [...new Set((Array.isArray(t?.herois) ? t.herois : []).filter(h => c.herois.includes(h)))].slice(0, 3), pericia: tem(PERICIAS, t?.pericia) ? t.pericia : 'percepcao', cd: Math.min(20, Math.max(8, Number(t?.cd) | 0 || 12)), motivo: txt(t?.motivo, 120), modo: [1, -1].includes(t?.modo) ? t.modo : 0 })).filter(t => t.herois.length);
  const usados = new Set(); const ok = testes.filter(t => { if (t.herois.some(h => usados.has(h))) return false; t.herois.forEach(h => usados.add(h)); return true; });
  return { blocos, testes: ok, npcs: Array.isArray(r?.npcs) ? r.npcs.filter(n => tem(PESSOAS, n)).slice(0, 3) : null, fundo: tem(FUNDOS, r?.fundo) ? r.fundo : null, local: txt(r?.local, 60) || null, objetivo: txt(r?.objetivo, 90) || null, pergunta: txt(r?.pergunta, 220) || null, para: c.herois.includes(r?.para) ? r.para : null, ideias: (Array.isArray(r?.ideias) ? r.ideias : []).map(i => txt(i, 70)).filter(Boolean).slice(0, 3), luta: txt(r?.luta, 30) || null, clima: ['conversa', 'misterio', 'emocao'].includes(r?.clima) ? r.clima : null, fim: !!r?.fim, notas: (Array.isArray(r?.notas) ? r.notas : []).map(n => txt(n, 160)).filter(Boolean).slice(0, 4) };
}
export function novaCena(herois, roteiro, { modo = 'aovivo', agora = Date.now() } = {}) {
  return { roteiro, herois, modo, n: 0, seq: 0, fase: 'mestre', etapa: 'abrir', desde: agora, prazo: null, fundo: 'rua', local: '', npcs: [], blocos: [], historia: [], pergunta: null, para: null, ideias: [], acoes: {}, testes: [], rolagens: {}, notas: [], luta: null, clima: 'conversa', objetivo: null, fim: false };
}
const diz = (c, b) => { c.blocos.push({ n: ++c.seq, ...b }); };
// junta quem escolheu "junto com": A junto de B vira um grupo só
export function grupos(c) { const pai = {}, raiz = h => pai[h] === h ? h : raiz(pai[h]); for (const h of Object.keys(c.acoes)) pai[h] = h; for (const h of Object.keys(c.acoes)) { const j = c.acoes[h].junto; if (j && pai[j]) pai[raiz(h)] = raiz(j); } const g = {}; for (const h of Object.keys(c.acoes)) (g[raiz(h)] ||= []).push(h); return Object.values(g); }
export function agir(c, h, a) { if (c.fase !== 'agir') regra('Espere o Mestre terminar.'); if (!c.herois.includes(h)) regra('Esse herói não está na cena.'); const t = txt(a.texto, 400); if (!t) { delete c.acoes[h]; return; } c.acoes[h] = { txt: t, junto: c.herois.includes(a.junto) && a.junto !== h ? a.junto : null }; }
export const faltam = (c, presentes) => presentes.filter(h => c.herois.includes(h) && !c.acoes[h]);
export function fechar(c, agora = Date.now()) { if (c.fase !== 'agir') regra('O Mestre já está pensando.'); if (!Object.keys(c.acoes).length) regra('Alguém precisa fazer alguma coisa.'); c.fase = 'mestre'; c.etapa = 'julgar'; c.desde = agora; }
export function rolarTeste(c, h, r = Math.random, nivel = 1) {
  if (c.fase !== 'rolar') regra('Nada para rolar agora.'); const t = c.testes.find(t => t.herois.includes(h)); if (!t) regra('Esse teste não é seu.'); if (c.rolagens[t.id]) return c.rolagens[t.id];
  const fs = t.herois.map(id => ficha(id, nivel)), f = fs.sort((a, b) => b.pericias[t.pericia] - a.pericias[t.pericia])[0], d = () => 1 + Math.floor(r() * 20), modo = t.herois.length > 1 ? 1 : t.modo; let a = d(), b = modo ? d() : null, n = b === null ? a : modo > 0 ? Math.max(a, b) : Math.min(a, b), sorte = false; if (n === 1 && f.sorte) { n = d(); sorte = true; }
  const bonus = f.pericias[t.pericia], tot = n + bonus; return c.rolagens[t.id] = { id: f.id, quem: h, n, par: b === null ? null : [a, b], modo, bonus, ex: [], tot, vs: t.cd, ok: n === 20 || (n !== 1 && tot >= t.cd), crit: n === 20, falha: n === 1, motivo: PERICIAS[t.pericia][0], tipo: 'pericia', sorte };
}
export function rolouTudo(c, agora = Date.now()) { if (c.fase === 'rolar' && c.testes.every(t => c.rolagens[t.id])) { c.fase = 'mestre'; c.etapa = 'contar'; c.desde = agora; return true; } return false; }
// aplica a resposta do Mestre
export function resposta(c, bruto, agora = Date.now()) {
  const r = limpar(bruto, c), julgando = c.etapa === 'julgar';
  if (julgando && r.testes.length) { c.testes = r.testes; c.rolagens = {}; c.fase = 'rolar'; c.desde = agora; return c; }
  if (!r.blocos.length) throw new Error('resposta vazia do Mestre');
  const feito = Object.entries(c.acoes).map(([h, a]) => ({ quem: h, txt: a.txt, acao: true })); c.historia = c.historia.concat(c.blocos.map(({ quem, txt }) => ({ quem, txt })), feito).slice(-90); c.blocos = []; c.n++; for (const b of r.blocos) diz(c, b);
  if (r.npcs) c.npcs = r.npcs; if (r.fundo) c.fundo = r.fundo; if (r.local) c.local = r.local; if (r.clima) c.clima = r.clima; if (r.objetivo) c.objetivo = r.objetivo; c.pergunta = r.pergunta; c.para = r.para; c.ideias = r.ideias; c.notas = c.notas.concat(r.notas).slice(-40); c.luta = r.luta; c.fim = r.fim;
  c.ultimas = Object.values(c.rolagens); c.acoes = {}; c.testes = []; c.rolagens = {}; c.fase = r.fim ? 'fim' : 'agir'; c.desde = agora; c.prazo = c.modo === 'aberta' && !r.fim ? agora + DIA : null; return c;
}
// ---------- o Mestre de mentira: só para testar a tela sem a IA ----------
const p = (a, r) => a[Math.floor(r() * a.length)], N = h => HEROIS[h].nome;
const BEM = { persuasao: ['A conversa vai tão bem que dá até para desconfiar.', 'Funciona. Nem parece que foi de improviso.'], enganacao: ['É mentira do começo ao fim, e cola do começo ao fim.'], intimidacao: ['O boteco inteiro fica em silêncio por três segundos.'], atuacao: ['Alguém no fundo aplaude. Alguém no fundo chora.'], acrobacia: ['Ninguém entendeu como, mas deu certo.'], atletismo: ['Uma cadeira não sobrevive. O plano, sim.'], percepcao: ['Ali, atrás das garrafas: alguma coisa pisca de volta.'], x: ['E não é que dá certo?'] };
const MAL = { persuasao: ['A frase começou bem. O meio foi o problema.'], enganacao: ['O nariz não cresce, mas foi por pouco.'], intimidacao: ['A voz falha bem no pedaço que era para dar medo.'], atuacao: ['O silêncio depois dura mais que a apresentação.'], acrobacia: ['O chão do boteco é liso. Agora todo mundo sabe.'], atletismo: ['A porta ganhou.'], percepcao: ['Nada suspeito. E isso já é suspeito.'], x: ['Não funciona. Todos fingem que não viram.'] };
export const ROTEIROS = { boteco: { nome: 'A senha do boteco', texto: 'Uma cena curta no Leblon, para conhecer o Mestre. Cerca de 15 minutos.', fundo: 'boteco', passos: [
  { local: 'O boteco do Murillo', objetivo: 'Entrar e descobrir por que o Murillo chamou vocês', fundo: 'boteco', npcs: ['murillo'], blocos: [['mestre', 'Leblon, quase meia-noite. O Murillo mandou a mesma mensagem para todos: “Venham para o boteco agora. E não falem de peixe perto do aquário.”'], ['mestre', 'A porta de ferro está fechada até a metade. Vocês batem, e uma barba muito satisfeita aparece na fresta.'], ['murillo', 'Senha?'], ['mestre', 'Ninguém combinou senha nenhuma.'], ['murillo', 'A senha é um trocadilho. Tem que ser novo, e tem que doer.'], ['paula', 'MURILLO, DEIXA ELES ENTRAREM!']], pergunta: 'Como vocês entram?', ideias: ['Fazer o pior trocadilho possível', 'Pedir ajuda à Paula', 'Passar por baixo da porta'] },
  { bom: [['murillo', 'Essa foi horrível. Horrível! Podem entrar.']], ruim: [['mestre', 'O Murillo balança a cabeça, decepcionado. Então uma frigideira aparece atrás dele.'], ['paula', 'Eu abro. Mas agora vocês me devem um favor, e eu anoto.']], objetivo: 'Fazer o peixe contar quem apagou o cardápio', npcs: ['paula', 'murillo', 'gr'], blocos: [['mestre', 'Lá dentro, o ar cheira a fritura e a mar. No espelho atrás do bar, a cidade aparece de cabeça para baixo.'], ['gr', 'Super! Senta aí. Hoje aconteceu uma coisa estranha.'], ['paula', 'O cardápio se apagou sozinho. Só sobrou o peixe do dia.'], ['mestre', 'No aquário do balcão, um peixe laranja encara vocês. Ele está sozinho, sem cardume.'], ['gr', 'Ele viu quem foi. Mas só fala com quem acredita que peixe tem alma.']], pergunta: 'O que vocês dizem ao peixe?', ideias: ['Jurar que peixe tem alma', 'Perguntar quem apagou o cardápio', 'Pedir o peixe do dia na frente dele'] },
  { bom: [['mestre', 'O peixe solta uma bolha. Dentro dela aparece uma palavra, bem pequena: “obrigado”.'], ['murillo', 'Ele nunca falou comigo. Em três anos!']], ruim: [['mestre', 'O peixe vira de costas, bem devagar, para vocês perceberem a ofensa.'], ['paula', 'Parabéns. Vocês magoaram o peixe.']], npcs: ['murillo', 'paula', 'gr'], blocos: [['mestre', 'Aos poucos, as letras voltam ao cardápio. Só a última linha continua apagada, com o preço riscado até rasgar o papel.'], ['gr', 'Alguém levou essa. E não pagou com dinheiro.'], ['mestre', 'A cena de treino termina aqui. Em uma mesa de verdade, o Mestre continua a história, e ela nunca é igual.']], fim: true }] } };
export async function mestreFalso(c, r = Math.random) {
  const R = ROTEIROS[c.roteiro] || ROTEIROS.boteco, P = R.passos[Math.min(c.n, R.passos.length - 1)], B = a => a.map(([quem, txt]) => ({ quem, txt }));
  if (c.etapa === 'julgar') return { testes: grupos(c).slice(0, 6).map(g => { const a = adivinhar(g.map(h => c.acoes[h].txt).join(' ')); return { herois: g, pericia: a.pericia, cd: a.cd - 1, motivo: c.acoes[g[0]].txt.slice(0, 90) }; }) };
  const bl = []; let bons = 0; if (c.etapa === 'contar') { for (const t of c.testes) { const q = c.rolagens[t.id]; for (const h of t.herois) bl.push({ quem: h, txt: c.acoes[h]?.txt || '…' }); if (q.ok) bons++; bl.push({ quem: 'mestre', txt: (q.crit ? 'Perfeito. Do tipo que vira história. ' : q.falha ? 'Coisa de Caio. ' : t.herois.length > 1 ? `${t.herois.map(N).join(' e ')}, na mesma sintonia. ` : '') + p((q.ok ? BEM : MAL)[t.pericia] || (q.ok ? BEM : MAL).x, r) }); } bl.push(...B(bons * 2 >= c.testes.length ? P.bom || [] : P.ruim || [])); }
  return { ...P, blocos: bl.slice(0, 14 - P.blocos.length).concat(B(P.blocos)) };
}
